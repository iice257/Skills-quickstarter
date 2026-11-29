# motion-design

The motion design pack I use to make launch films, product promos, reels, explainers and animated UI demos with an agent. Fifteen skills that work as one pipeline: you describe the video (or paste a URL, a script or a reference clip), the agent writes it as HTML on a paused timeline, renders it frame by frame to MP4, and checks the result against the brief before handing it over. Every render is deterministic, so a re-render is always the same film.

Install the whole pack (the skills link to each other, so install them together):

```
$skill-starter install https://github.com/iice257/Skills-quickstarter/tree/main/all/motion-design
```

Needs Node 22+ and FFmpeg. The HyperFrames CLI runs through `npx hyperframes`, no global install.

## The workflow

```
brief / URL / script / reference video
        │
        ▼
hyperframes ─────────── entry point: reads the brief, picks the workflow
        │
        ├─ product-launch-video   URL or brief → launch / promo film
        ├─ general-video          reels, montages, title cards, anything custom
        ├─ reverse-any-video      rebuild an existing video as an editable project
        ├─ style-sampling         a new episode in a proven explainer style
        └─ stageshow              faux product UI: stills or cursor walkthroughs
        │
        ▼
build ── hyperframes-core       composition contract, timing, tracks
         hyperframes-creative   palette, type, pacing, narration, beat plan
         hyperframes-animation  motion rules, scene blueprints, transitions
         hyperframes-keyframes  punch-ins, camera moves, Ken Burns, morphs
         hyperframes-registry   ~400 ready blocks: grain, glitch, charts, maps
         media-use              music, SFX, images, logos, voiceover, grades
         hyperframes-audio      fades, ducking, EQ, the voiceover carve
        │
        ▼
ship ─── hyperframes-cli        lint, check, preview, snapshot, render
         hyperframes-studio     plan, storyboard and timeline layout in Studio
```

## Skills

| Skill | What it does |
| --- | --- |
| [`hyperframes`](hyperframes) | Start here for any video. Holds the render contract and the work loop, and routes to the right workflow. |
| [`product-launch-video`](product-launch-video) | Turns a product URL, script or brief into a launch or promo film: SaaS promos, feature reveals, site tours. |
| [`general-video`](general-video) | Custom compositions when nothing more specific fits: brand reels, montages, loops, title cards, footage remixes. |
| [`reverse-any-video`](reverse-any-video) | Rebuilds a video file as an editable project, checked against the original frame by frame. |
| [`style-sampling`](style-sampling) | A new episode in a proven style (collage, finance, science, 3D brand explainers) on your topic. |
| [`stageshow`](stageshow) | Believable faux product UI, as a still or a short cursor walkthrough, in React or plain CSS. |
| [`hyperframes-core`](hyperframes-core) | The composition contract: `data-*` timing, clips, tracks, sub-compositions, deterministic-render rules. |
| [`hyperframes-creative`](hyperframes-creative) | Creative direction: design spec, palettes, typography, narration, beat planning, audio-reactive visuals. |
| [`hyperframes-animation`](hyperframes-animation) | Motion rules, multi-phase scene blueprints, transitions, text effects; GSAP plus six other runtimes. |
| [`hyperframes-keyframes`](hyperframes-keyframes) | Seek-safe punch-ins, zooms, reframes, camera moves, masks, SVG draw and 3D depth. |
| [`hyperframes-registry`](hyperframes-registry) | Searches and wires in ready-made blocks before anything is hand-built. |
| [`media-use`](media-use) | Finds or makes every asset: music, SFX, images, icons, logos, voiceover, transcripts, cutouts, colour grades. |
| [`hyperframes-audio`](hyperframes-audio) | Mixes placed audio: fades, crossfades, ducking under voiceover, effects and automation. |
| [`hyperframes-cli`](hyperframes-cli) | The CLI loop: init, check, preview, snapshot, compare, render locally or in the cloud. |
| [`hyperframes-studio`](hyperframes-studio) | Working with you in Studio: plan and storyboard first, a timeline that reads well, caption safe zones. |

## How I run it

1. Give the agent the brief: what it is, who it is for, the length and aspect ratio (16:9, 9:16, 1:1), and any URL, script or footage.
2. It asks only what it can't infer, then writes a storyboard before any animation.
3. It builds scene by scene, runs `npx hyperframes check` and snapshots key frames, and fixes what it sees.
4. It renders the MP4 and tells you what to look at. Edit in Studio or ask for changes; the next render picks them up.

Examples of what came out of this pipeline: [kingsley-motion.vercel.app](https://kingsley-motion.vercel.app).

## Credits and licences

- HyperFrames skills (`hyperframes*`, `media-use`, `general-video`, `product-launch-video`, `reverse-any-video`, `style-sampling`) are from [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes), Apache-2.0; see [`LICENSE-hyperframes`](LICENSE-hyperframes). Some of them run `npx hyperframes events` once per skill, which sends the skill name with the CLI's usual telemetry and honours its opt-out.
- `stageshow` is from [benjitaylor/skills](https://github.com/benjitaylor/skills), MIT; see [`stageshow/LICENSE`](stageshow/LICENSE) and [`stageshow/NOTICE.md`](stageshow/NOTICE.md).
- The bundle, ordering and workflow notes are mine.
