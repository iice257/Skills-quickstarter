#!/usr/bin/env node
// launch: posts for anything worth sharing, from a one-line fix to a full release thread.
// It scaffolds the folder, checks the posts for every platform, builds a page with copy buttons,
// and prints the steps for an agent to post them, minus the ones that already went out.
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export const LIMIT = 280
export const MIN_MEDIA = 0.4
export const COVERS = ['idea', 'workflow', 'tools', 'went', 'next', 'link']
const MB = 1024 * 1024
const MEDIA = { '.png': 5, '.jpg': 5, '.jpeg': 5, '.webp': 5, '.gif': 15, '.mp4': 512, '.mov': 512 }
const LINK = /https?:\/\/[^\s<>()]+|\b(?:[a-z0-9-]+\.)+(?:com|app|org|net|io|dev|ai|co|tv|gg|xyz|me)\b(?:\/[^\s<>()]*)?/gi

// media and link: 'need' fails the check, 'nice' is a note, absent is never mentioned.
// floor: threads of three posts or more need media on 40% of them.
export const SHAPES = {
  note: { about: 'one text post: a small fix, a number, a thought', parts: ['tweet'] },
  post: { about: 'one post with an image or a video', parts: ['tweet'], media: 'need', link: 'nice' },
  roundup: { about: 'several small ships in one post', parts: ['tweet'], media: 'nice', link: 'nice' },
  demo: { about: 'something cool you built, whether or not anyone can use it yet', parts: ['tweet'], media: 'need' },
  teaser: { about: 'a look at something that is not out', parts: ['tweet'], media: 'need' },
  reply: { about: 'one post, then a reply with the link to try it', parts: ['tweet', 'reply'], media: 'nice', link: 'need' },
  update: { about: 'news on something you already posted: quote that post', parts: ['quote'], media: 'nice', link: 'nice' },
  thread: { about: 'one post and replies under it', parts: ['tweet', 'thread'], media: 'need', link: 'need', floor: true },
  launch: { about: 'the big one: a post, a quote of it, and a thread', parts: ['tweet', 'quote', 'thread'], media: 'need', link: 'need', floor: true },
}

// Text and media each platform takes. The first post is reused where a platform has no "## Name" section.
export const PLATFORMS = {
  x: { name: 'X', limit: LIMIT },
  threads: { name: 'Threads', limit: 500 },
  bluesky: { name: 'Bluesky', limit: 300 },
  linkedin: { name: 'LinkedIn', limit: 3000 },
  facebook: { name: 'Facebook', limit: 5000 },
  instagram: { name: 'Instagram', limit: 2200, media: 'any', deadLinks: true },
  tiktok: { name: 'TikTok', limit: 2200, media: 'any', deadLinks: true },
  youtube: { name: 'YouTube', limit: 5000, media: 'video', title: 100 },
}
const isVideo = (f) => /\.(mp4|mov)$/i.test(f)
const platformNamed = (s) => Object.keys(PLATFORMS).find((k) => k !== 'x' && k === s.trim().toLowerCase())
export const platformsIn = (md) => { const m = md.match(/^post to:\s*(.+)/im); return m ? [...new Set(m[1].toLowerCase().split(/[,\s]+/).filter(Boolean))] : ['x'] }
// What goes on a platform other than X: its own section, or the first post as it stands.
export const versionFor = (platform, posts) => {
  const own = posts.find((p) => p.kind === platform), first = posts.find((p) => !PLATFORMS[p.kind])
  return own ? { ...own, files: own.files.length ? own.files : first?.files ?? [], own: true } : first && { ...first, own: false }
}

// Words that must never appear in a post: a JSON list in launch.avoid.json beside this file.
const avoidFile = new URL('./launch.avoid.json', import.meta.url)
const AVOID = fs.existsSync(avoidFile) ? JSON.parse(fs.readFileSync(avoidFile, 'utf8')) : []

// X counts a link as 23, plain Latin text as 1 and everything else (emoji, CJK) as 2.
export const weigh = (text) => {
  const plain = text.normalize('NFC').replace(LINK, 'x'.repeat(23))
  let n = 0
  for (const { segment } of new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(plain)) {
    if (/\p{Extended_Pictographic}/u.test(segment)) { n += 2; continue }
    for (const ch of segment) {
      const c = ch.codePointAt(0)
      n += c <= 4351 || (c >= 8192 && c <= 8205) || (c >= 8208 && c <= 8223) || (c >= 8242 && c <= 8247) ? 1 : 2
    }
  }
  return n
}

// posts.md: a "Shape: name" line, "## section" headings, "**label**" lines, and the post itself as a "> " quote.
// "(attach a.mp4, b.png)" on the label, or on the tweet's heading, names its media.
export const parse = (md) => {
  const posts = []
  let kind = null, headFiles = [], cur = null, quotes = null
  const files = (s) => { const m = s.match(/\(attach ([^)]+)\)/i); return m ? m[1].split(',').map((f) => f.trim()) : [] }
  for (const line of md.replace(/\r/g, '').split('\n')) {
    if (line.startsWith('## ')) {
      kind = platformNamed(line.slice(3).replace(/\(.*/, '')) ?? (/quote/i.test(line) && !/thread/i.test(line) ? 'quote' : /thread/i.test(line) ? 'thread' : /reply/i.test(line) ? 'reply' : /tweet|post/i.test(line) ? 'tweet' : null)
      headFiles = files(line); cur = null; quotes = kind === 'quote' ? line.match(/https?:\/\/[^\s)]+/)?.[0] ?? null : null
    } else if (kind && /^\*\*.+\*\*/.test(line)) {
      const label = line.replace(/\*\*/g, '').trim(), own = files(label)
      cur = { kind, label, quotes, version: kind !== 'thread' && /^[A-Z](?![a-z0-9])/.test(label), files: own.length ? own : kind === 'thread' ? [] : headFiles, covers: COVERS.filter((c) => new RegExp(`\\b${c}\\b`, 'i').test(label.replace(/\(.*?\)/g, ''))), text: '' }
      posts.push(cur)
    } else if (cur && line.startsWith('>')) cur.text += line.replace(/^> ?/, '') + '\n'
  }
  for (const p of posts) p.text = p.text.trim()
  return posts
}

// Kits without a Shape line (or with one nobody knows) are read from their sections.
export const shapeOf = (md, posts) => {
  const named = md.match(/^shape:\s*([a-z]+)/im)?.[1]?.toLowerCase()
  if (named) return named
  const has = (k) => posts.some((p) => p.kind === k)
  if (!has('tweet') && has('quote')) return 'update'
  if (has('quote')) return 'launch'
  return has('thread') ? 'thread' : has('reply') ? 'reply' : posts.some((p) => p.files.length) ? 'post' : 'note'
}

// Versions A and B of the same post are one post: only the first counts.
export const onePerVersion = (posts) => posts.filter((p, i) => !p.version || !posts.slice(0, i).some((q) => q.version && q.kind === p.kind))

const seconds = (file) => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' })
  return r.status === 0 ? Number(r.stdout) : null
}

export const check = (posts, { dir, long = false, shape = shapeOf('', posts), to = ['x'] } = {}) => {
  const errors = [], warnings = [], rule = SHAPES[shape]
  if (!rule) return { errors: [`no shape called ${shape}: ${Object.keys(SHAPES).join(', ')}`], warnings, total: 0, media: 0, share: 0, shape }
  const all = posts, onX = to.includes('x')
  posts = all.filter((p) => !PLATFORMS[p.kind])
  const counted = onePerVersion(posts), rest = counted.slice(1)
  const say = (level, text) => level === 'need' ? errors.push(text) : level === 'nice' && warnings.push(text)
  for (const part of rule.parts) if (!posts.some((p) => p.kind === part)) errors.push(`no ${part}: a ${shape} has ${rule.parts.join(', ')}`)
  const extra = [...new Set(posts.map((p) => p.kind))].filter((k) => !rule.parts.includes(k))
  if (extra.length) warnings.push(`a ${shape} does not usually have a ${extra.join(' or ')}`)
  for (const p of all) {
    const at = `${p.kind} ${p.label}`, n = weigh(p.text)
    if (!p.text) { errors.push(`${at}: empty`); continue }
    if (/TODO|\[[^\]]*\.\.\.\]/.test(p.text)) errors.push(`${at}: still has a placeholder`)
    if (n > LIMIT && !long && onX && !PLATFORMS[p.kind]) errors.push(`${at}: ${n} characters, the limit is ${LIMIT} (--long if the account has Premium)`)
    if (/—/.test(p.text)) warnings.push(`${at}: has an em dash`)
    for (const word of AVOID) if (new RegExp(`\\b${word}\\b`, 'i').test(p.text)) errors.push(`${at}: says "${word}", which is on the avoid list`)
    for (const f of p.files) {
      const ext = path.extname(f).toLowerCase(), full = dir && path.join(dir, f)
      if (!MEDIA[ext]) { errors.push(`${at}: X does not take ${ext || f}`); continue }
      if (!full) continue
      if (!fs.existsSync(full)) { errors.push(`${at}: ${f} is not in the folder`); continue }
      const size = fs.statSync(full).size / MB
      if (size > MEDIA[ext]) errors.push(`${at}: ${f} is ${size.toFixed(1)} MB, the limit is ${MEDIA[ext]}`)
      if (['.mp4', '.mov'].includes(ext)) { const s = seconds(full); if (s > 140 && !long) errors.push(`${at}: ${f} runs ${Math.round(s)}s, the limit is 140`) }
    }
    if (p.files.length > 4) errors.push(`${at}: ${p.files.length} files, the limit is 4`)
  }
  const media = counted.filter((p) => p.files.length).length, share = counted.length ? media / counted.length : 0
  if (counted.length && !counted[0].files.length) say(rule.media, 'the first post has no video or image')
  if (rule.floor && counted.length > 2 && share < MIN_MEDIA) errors.push(`only ${media} of ${counted.length} posts have media (${Math.round(share * 100)}%), the floor is ${MIN_MEDIA * 100}%`)
  if (!posts.some((p) => p.text.match(LINK))) say(rule.link, 'no link to the thing itself')
  if (shape === 'update' && !posts.some((p) => p.quotes)) warnings.push('the quote heading does not say which post it quotes')
  if (rule.floor && rest.length > 2) {
    const missing = COVERS.filter((c) => !rest.some((p) => p.covers.includes(c)))
    if (missing.length) warnings.push(`no post is labelled: ${missing.join(', ')}`)
  }
  for (const name of to) {
    const rule = PLATFORMS[name]
    if (!rule) { errors.push(`no platform called ${name}: ${Object.keys(PLATFORMS).join(', ')}`); continue }
    const v = name !== 'x' && versionFor(name, all)
    if (!v) continue
    if (!v.own) warnings.push(`${name}: no "## ${rule.name}" section, so it gets the first post word for word`)
    if (v.text.length > rule.limit) errors.push(`${name}: ${v.text.length} characters, the limit is ${rule.limit}`)
    if (rule.title && v.text.split('\n')[0].length > rule.title) errors.push(`${name}: the first line is the title, and it is over ${rule.title} characters`)
    if (rule.media === 'any' && !v.files.length) errors.push(`${name}: needs an image or a video`)
    if (rule.media === 'video' && !v.files.some(isVideo)) errors.push(`${name}: needs a video`)
    if (rule.deadLinks && v.text.match(LINK)) warnings.push(`${name}: links in captions can't be tapped there`)
  }
  for (const p of all) if (PLATFORMS[p.kind] && !to.includes(p.kind)) warnings.push(`${p.kind}: has a section but is not in "Post to"`)
  return { errors, warnings, total: counted.length, media, share, shape }
}

// The posting steps in order. A step is what gets sent in one go, so it is also what can be done or not done.
export const steps = (posts, { to = ['x'], dir = '', done = {}, version = 'A' } = {}) => {
  const pick = (kind) => { const all = posts.filter((p) => p.kind === kind); return kind === 'thread' ? all : [all.find((p) => p.version && p.label.startsWith(version)) ?? all[0]].filter(Boolean) }
  const send = (p) => ({ text: p.text, files: p.files.map((f) => path.resolve(dir, f)) }), out = []
  for (const name of to) {
    if (name !== 'x') { const v = versionFor(name, version === 'A' ? posts : [...pick('tweet'), ...posts]); if (v) out.push({ id: name, action: 'post', posts: [send(v)] }); continue }
    let parent = null
    for (const kind of ['tweet', 'reply', 'quote', 'thread']) {
      const list = pick(kind); if (!list.length) continue
      const target = kind === 'quote' ? list[0].quotes ?? (parent && 'x/tweet') : kind === 'tweet' ? null : parent
      out.push({ id: `x/${kind}`, action: { tweet: 'post', reply: 'reply', quote: 'quote', thread: 'reply in order' }[kind], ...(target && { target: done[target] ?? target }), posts: list.map(send) })
      if (kind !== 'reply') parent = `x/${kind}`
    }
  }
  return out.filter((s) => !done[s.id])
}

export const linksIn = (posts) => [...new Set(posts.flatMap((p) => p.text.match(LINK) ?? []))].map((l) => (/^https?:/i.test(l) ? l : `https://${l}`))

const deadLinks = async (posts) => {
  const out = await Promise.all(linksIn(posts).map(async (url) => {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'Mozilla/5.0' } })
      return [404, 410].includes(r.status) || r.status >= 500 ? `${url} answered ${r.status}` : null
    } catch { return `${url} did not answer` }
  }))
  return out.filter(Boolean)
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
export const page = (title, posts) => {
  const media = (f) => { const src = f.split('/').map(encodeURIComponent).join('/'); return /\.(mp4|mov)$/i.test(f) ? `<video src="${src}" controls preload="metadata"></video>` : `<img src="${src}" alt="">` }
  const names = { tweet: 'The tweet', reply: 'Reply to it', quote: 'Quote tweet', thread: 'Thread', ...Object.fromEntries(Object.entries(PLATFORMS).map(([k, v]) => [k, v.name])) }
  let last = ''
  const body = posts.map((p, i) => {
    const h = p.kind !== last ? `<h2>${names[p.kind]}</h2>${p.quotes ? `<a href="${esc(p.quotes)}">Quote this post</a>` : ''}` : ''; last = p.kind
    return `${h}<article data-i="${i}"><header><b>${esc(p.label)}</b><span>${PLATFORMS[p.kind] ? p.text.length : weigh(p.text)}/${PLATFORMS[p.kind]?.limit ?? LIMIT}</span></header><p>${esc(p.text)}</p>${p.files.map((f) => `<figure>${media(f)}<figcaption>Attach ${esc(f)}</figcaption></figure>`).join('')}<footer><button data-copy>Copy</button><label><input type="checkbox"> Posted</label></footer></article>`
  }).join('')
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><style>
body{margin:0 auto;max-width:640px;padding:48px 20px 96px;background:#000;color:#fff;font:500 17px/1.5 system-ui,sans-serif}h1{font-size:38px;line-height:1.05;letter-spacing:-.04em;margin:0}h2{font-size:22px;margin:52px 0 0}a{color:#fff}article{padding:22px 0;border-bottom:1px solid #2a2a2a}article.done{opacity:.4}header,footer{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:#9a9a9a}p{white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0 16px}figure{margin:0 0 16px}img,video{display:block;width:100%;max-height:420px;object-fit:contain;background:#111;border-radius:12px}figcaption{font-size:14px;color:#9a9a9a;margin-top:6px}button{font:700 15px system-ui;padding:11px 22px;border:0;border-radius:99px;background:#fff;color:#000;cursor:pointer}input{width:18px;height:18px;vertical-align:-4px}</style>
<h1>${esc(title)}</h1>${body}<script>{
const key='launch:'+document.title+':',texts=${JSON.stringify(posts.map((p) => p.text)).replace(/</g, '\\u003c')}
document.querySelectorAll('article').forEach((a)=>{const i=a.dataset.i,b=a.querySelector('button'),c=a.querySelector('input'),set=()=>a.classList.toggle('done',c.checked)
c.checked=localStorage.getItem(key+i)==='1';set();c.onchange=()=>{localStorage.setItem(key+i,c.checked?'1':'0');set()}
b.onclick=async()=>{await navigator.clipboard.writeText(texts[i]);b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400)}})}</script></html>`
}

const THREAD = (n, link) => `**${n} idea (attach 2-idea.png)**

> TODO the problem and the thought that cracked it.

**${n + 1} went (attach 3-before-after.png)**

> TODO what broke or got binned on the way, with the real number.

**${n + 2} tools**

> TODO what it's made with, and any credits.

**${n + 3} next, link**

> TODO where it goes from here.
>
> ${link}
`
const LEAD = {
  note: 'TODO what changed, and what it means for whoever hit it.',
  roundup: 'TODO what these add up to.\n>\n> TODO one short line per change.',
  demo: 'TODO what it does, said like you are showing a friend.',
  teaser: 'TODO what they are looking at. Do not promise a date.',
}
const lead = (shape, link) => `> ${LEAD[shape] ?? "TODO the moment it's for, then what it does."}${link ? `\n>\n> ${link}` : ''}\n`

export const template = (title, link = '', shape = 'launch', quote = '', to = ['x']) => {
  const rule = SHAPES[shape], attach = rule.media === 'need' ? ' (attach 1-main.mp4)' : '', out = [`# ${title}\n\nShape: ${shape}\nPost to: ${to.join(', ')}\n`]
  if (rule.parts.includes('tweet')) {
    const l = lead(shape, shape === 'reply' ? '' : link)
    out.push(`## The tweet${attach}\n\n**A**\n\n${l}\n**B (shorter)**\n\n${l}`)
  }
  if (shape === 'reply') out.push(`## The reply\n\n**link**\n\n> TODO how to try it, in one line.\n>\n> ${link}\n`)
  if (shape === 'update') out.push(`## The quote tweet (quote ${quote || 'the earlier post'})\n\n**A**\n\n${lead(shape, link)}`)
  if (shape === 'launch') out.push('## The quote tweet (quote your own tweet)\n\n**1 workflow**\n\n> TODO how it got made, in one surprising fact.\n')
  if (rule.floor) out.push(`## The thread (reply in order)\n\n${THREAD(shape === 'launch' ? 2 : 1, link)}`)
  for (const k of to) if (k !== 'x' && PLATFORMS[k]) {
    const v = PLATFORMS[k], shot = v.media ? ` (attach 1-main.${v.media === 'video' ? 'mp4' : 'png'})` : attach
    out.push(`## ${v.name}${shot}\n\n**${k}**\n\n> TODO ${v.title ? 'title on this line' : `the same news, said the way people talk on ${v.name}`}.${v.deadLinks || !link ? '' : `\n>\n> ${link}`}\n`)
  }
  return out.join('\n')
}

// The project is the repo you are in; every project's kits are searched when you name one.
const videos = () => path.join(os.homedir(), 'Videos')
const roots = () => process.env.LAUNCH_ROOT ? [process.env.LAUNCH_ROOT] : fs.existsSync(videos()) ? fs.readdirSync(videos()).filter((d) => d.endsWith(' promo')).map((d) => path.join(videos(), d, 'renders')) : []
const here = () => { const r = spawnSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { encoding: 'utf8' }); return path.basename(r.status === 0 ? path.dirname(r.stdout.trim()) : process.cwd()) }
const findKits = (slug) => {
  const direct = path.resolve(slug)
  if (fs.existsSync(path.join(direct, 'posts.md'))) return [direct]
  return roots().map((r) => path.join(r, `${slug}-post`)).filter((d) => fs.existsSync(path.join(d, 'posts.md')))
}
const postedIn = (dir) => { const f = path.join(dir, 'posted.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {} }
const HELP = `launch new <slug> [--shape post] [--to x,linkedin|all] [--link <url>] [--title "..."] [--quote <url>] [--project <name>]
launch check <slug|folder> [--long] [--offline]   check it and build posts.html
launch open <slug|folder>                         check it, then open the copy page
launch steps <slug|folder> [--version B]          what is left to post, as JSON for an agent
launch posted <slug|folder> <step> <url>          record a step that went out, so it is never sent twice
launch list                                       kits so far
launch shapes                                     what a kit can be, and where it can go

Kits live in ~/Videos/<project> promo/renders/<slug>-post, or in LAUNCH_ROOT`

export const main = async (argv) => {
  const flag = (n) => { const i = argv.indexOf(`--${n}`), v = argv[i + 1]; return i < 0 || !v || v.startsWith('--') ? undefined : v }
  const [cmd, slug] = argv
  if (cmd === 'shapes') { for (const [n, s] of Object.entries(SHAPES)) console.log(`${n.padEnd(9)}${s.about}`); console.log(`\nplatforms: ${Object.keys(PLATFORMS).join(', ')}`); return 0 }
  if (cmd === 'list') {
    for (const r of roots()) for (const d of fs.existsSync(r) ? fs.readdirSync(r) : []) if (fs.existsSync(path.join(r, d, 'posts.md'))) console.log(path.join(r, d))
    return 0
  }
  if (cmd === 'new' && slug && !slug.startsWith('--')) {
    const stop = (m) => { console.error(`launch: ${m}`); return 1 }
    if (!/^[a-z0-9-]+$/.test(slug)) return stop('the slug is lowercase words and dashes')
    const shape = flag('shape') ?? 'post', link = flag('link')
    if (!SHAPES[shape]) return stop(`no shape called ${shape}. Pick one of: ${Object.keys(SHAPES).join(', ')}`)
    const wanted = flag('to') ?? 'x', to = wanted === 'all' ? Object.keys(PLATFORMS) : wanted.toLowerCase().split(',').map((s) => s.trim()).filter(Boolean), odd = to.find((k) => !PLATFORMS[k])
    if (odd) return stop(`no platform called ${odd}. Pick from: ${Object.keys(PLATFORMS).join(', ')}`)
    if (!link && SHAPES[shape].link === 'need') return stop(`a ${shape} needs --link <url>, straight to the thing you built`)
    const root = process.env.LAUNCH_ROOT ?? path.join(videos(), `${flag('project') ?? here()} promo`, 'renders')
    const dir = path.join(root, `${slug}-post`), file = path.join(dir, 'posts.md')
    if (fs.existsSync(file)) return stop(`${file} is already there`)
    const title = flag('title') ?? slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())
    fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(file, template(title, link, shape, flag('quote'), to)); console.log(file); return 0
  }
  if (['check', 'open', 'steps', 'posted'].includes(cmd) && slug) {
    const kits = findKits(slug)
    if (kits.length !== 1) { console.error(kits.length ? `launch: more than one kit is called ${slug}, give the folder:\n${kits.join('\n')}` : `launch: no kit called ${slug}`); return 1 }
    const dir = kits[0], md = fs.readFileSync(path.join(dir, 'posts.md'), 'utf8'), posts = parse(md), to = platformsIn(md), done = postedIn(dir)
    if (cmd === 'posted') {
      const [, , id, url] = argv, known = steps(posts, { to }).map((s) => s.id)
      if (!known.includes(id)) { console.error(`launch: no step called ${id}. This kit has: ${known.join(', ')}`); return 1 }
      if (!/^https?:\/\//.test(url ?? '')) { console.error('launch: give the link to the live post'); return 1 }
      fs.writeFileSync(path.join(dir, 'posted.json'), JSON.stringify({ ...done, [id]: url }, null, 2) + '\n')
      const left = known.filter((k) => k !== id && !done[k]); console.log(left.length ? `left: ${left.join(', ')}` : 'all posted'); return 0
    }
    const r = check(posts, { dir, long: argv.includes('--long'), shape: shapeOf(md, posts), to })
    if (cmd === 'steps') {
      if (r.errors.length) { for (const e of r.errors) console.error(`fix   ${e}`); return 1 }
      console.log(JSON.stringify(steps(posts, { to, dir, done, version: flag('version')?.toUpperCase() }), null, 2)); return 0
    }
    if (!argv.includes('--offline')) r.errors.push(...(await deadLinks(posts)))
    for (const e of r.errors) console.log(`fix   ${e}`)
    for (const w of r.warnings) console.log(`note  ${w}`)
    const out = path.join(dir, 'posts.html')
    fs.writeFileSync(out, page(md.match(/^# (.+)/m)?.[1] ?? slug, posts))
    console.log(`${r.errors.length ? 'not ready' : 'ready'} · ${r.shape} · ${r.total} ${r.total === 1 ? 'post' : 'posts'}, ${r.media} with media · for ${to.join(', ')} · ${out}`)
    if (cmd === 'open' && !r.errors.length) spawn(process.platform === 'win32' ? 'explorer.exe' : process.platform === 'darwin' ? 'open' : 'xdg-open', [out], { detached: true, stdio: 'ignore' }).unref()
    return r.errors.length ? 1 : 0
  }
  console.log(HELP); return cmd && !['help', '--help'].includes(cmd) ? 1 : 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) process.exitCode = await main(process.argv.slice(2))
