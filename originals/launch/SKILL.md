---
name: launch
description: Turn anything worth sharing into ready-to-paste X posts, sized to what it is. It covers a one-line fix, a single post with an image or video, a post with a "try it" reply, a roundup of small ships, a demo of something cool, a teaser, news on an earlier post, a thread, or a full release with a video, a quote post and a thread. Gathers the story and the media, checks the posts and opens a page with copy buttons. Use when the user types /launch or says "launch it", "I'll post that", "write the tweets", "tweet this", "share this demo", "release and tweet", or asks for a launch thread. The user always does the posting.
argument-hint: "[what to share] [link] [shape]"
---

# launch

The work is done; this gets the posts ready to paste. It covers releases, small fixes, and things built just to show. Pick the shape yourself from the work and say which in one line. Never ask the user to describe the format.

`launch` below means `node <this skill>/scripts/launch.mjs`. It needs Node 20 or later and nothing else; `ffprobe`, if installed, also checks video length.

## Pick the shape

| Shape | Use it when | Posts |
|---|---|---|
| `note` | a small fix, a number, a thought; words are enough | one, text only |
| `post` | one thing you can show in one picture or clip | one, with media |
| `roundup` | several small ships that are thin alone | one, a line per change; up to 4 images |
| `demo` | something cool that got built, usable or not | one, with the clip; repo link if it is public |
| `teaser` | it isn't out yet | one, with media; no date, no link to a dead page |
| `reply` | the post should stand alone, and people can try it | a post, then a reply with the link |
| `update` | news on something already posted: shipped, fixed, hit a number | a quote of that post |
| `thread` | one feature with a real story behind it | a post and 2 to 5 replies |
| `launch` | a big release | a post with the video, a quote of it, and up to 8 replies |

How to choose:
1. **Would someone who doesn't use it care?** No: `note` or wait and `roundup`. Yes: carry on.
2. **Can one clip tell all of it?** Yes: `post`, `demo` or `reply`. No: `thread` or `launch`.
3. **Is there a story?** Count the true, specific things worth saying (the problem, a surprise, a failure, a number). Under three is never a thread.
4. **Torn between two?** Take the smaller. A thread padded to look big reads worse than one good post.

If the user names a shape, use it. Shapes mix: add or cut sections in `posts.md` and the check treats odd ones as notes, not failures. A `post` that does well can get an `update` later.

## What goes in

- **The first post** does the work alone: the moment it's for, what it does, the media. Write two versions, A and B (shorter).
- **A quote post** opens the "how it got made" story with one surprising, true fact.
- **A thread** covers what applies, one idea per post: `idea` (the problem and the thought that cracked it), `workflow`, `tools` (and credits), `went` (what broke or got binned, with real numbers), `next`, `link`. Cut any with nothing to say.
- **The link** goes straight to the thing itself, never only the homepage.
- **Media:** in threads, on 40 to 70% of the posts. Elsewhere, whenever a picture says it faster. Match it to the story: a clip for motion, before and after for a fix, a screenshot for a screen, a chart for a number.

## Steps

1. **Check it's real.** For anything people can use, open the public link and try it. If it isn't deployed, release it the way the repo does, if you were asked to, or use `teaser` or `demo` and don't say it's live.
2. **Gather the story** from this session, the PRs, the commits and earlier mockups. Don't interview the user. Never invent a number, a reaction or a struggle.
3. **Make the kit:** `launch new <slug> --shape <shape> --link <direct url> --title "<name>"`. The link is optional except for `reply`, `thread` and `launch`; `update` also takes `--quote <url of the earlier post>`. It writes `posts.md` in `~/Videos/<project> promo/renders/<slug>-post/`, where the project is the repo you're in (`--project` changes it; `LAUNCH_ROOT` moves the whole folder).
4. **Make the media**, numbered in the order it's attached: `1-main.mp4`, `2-before-after.png`. Use the repo's video tooling when it has some, otherwise record the real thing. Show the real product, never faked results. Under 140 seconds, readable with the sound off. Watch it before calling it done. Only use music you have a licence for, and credit it. A small fix needs a screenshot at most, not a production.
5. **Write the posts** over the template. In a thread, label each with what it covers: `**3 workflow (attach 2-real-screens.png)**`.
6. **Check:** `launch check <slug>`. It covers length, placeholders, media, links and what each shape needs. Fix everything marked `fix`; judge each `note`. `--long` is for Premium accounts.
7. **Hand over.** For `note` and other single posts without media, put the text in the closing message. For the rest, `launch open <slug>` opens the page with copy buttons. Give the full folder path and say what's still missing.

## Voice

- First person, short sentences, plain words. Start with the moment it's for ("Three friends. One group chat. Nobody can pick a film."), not "Excited to announce".
- One idea per post. Specific beats impressive: "photographs the page 1,422 times", not "a powerful pipeline".
- A fix says what was wrong and what happens now. No drama about a small one.
- No hashtags, no emoji strings, no em dashes, no "game-changer".
- Match how the user writes; read a few of their earlier posts if they share some.
- Don't reveal unreleased plans, private repos, keys, or other people's names without the user's word.

## Rules

- The user posts. Never post, schedule or reply for them, and never sign in to X.
- Words that must never appear in a post go in `scripts/launch.avoid.json`, as a list: `["codename"]`. The check then refuses them.
- Without Node, skip the commands and put the posts in the closing message in the same format.
