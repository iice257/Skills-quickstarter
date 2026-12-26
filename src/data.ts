import {
  Blocks,
  Bot,
  Box,
  Braces,
  Brush,
  Bug,
  CheckCircle2,
  FileText,
  FlaskConical,
  Gem,
  GitPullRequest,
  Globe2,
  Layers3,
  Lightbulb,
  MonitorSmartphone,
  PackageCheck,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TerminalSquare,
  TestTube2,
  WandSparkles,
  Workflow,
  Network,
  Ship,
  Brain,
  AudioWaveform,
  Clapperboard,
  Milestone,
  Tag,
  Megaphone
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const repoUrl = "https://github.com/iice257/Skills-quickstarter";
export const commandRepoBase = "https://github.com/iice257/Skills-quickstarter";
export const githubProfileUrl = "https://github.com/iice257";
export const xProfileUrl = "https://x.com/iice257";

const installCommand = (path: string) => `$skill-starter install ${commandRepoBase}/${path}`;

export type NavItem = {
  label: string;
  href: string;
  section: SectionKey;
};

export type SectionKey = "home" | "categories" | "scenarios" | "providers" | "favorites" | "about";

export const navItems: NavItem[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "Categories", href: "/categories", section: "categories" },
  { label: "Scenarios", href: "/scenarios", section: "scenarios" },
  { label: "Providers", href: "/providers", section: "providers" },
  { label: "Favorites", href: "/favorites", section: "favorites" },
  { label: "About", href: "/about", section: "about" }
];

export type CommandRow = {
  label: string;
  description: string;
  command: string;
  icon: LucideIcon;
};

export const commands: CommandRow[] = [
  {
    label: "Guided setup",
    description: "Starts from the README so the agent asks what you need.",
    command: `$skill-starter install ${commandRepoBase}/readme.md`,
    icon: Sparkles
  },
  {
    label: "Lightweight quickstart",
    description: "Small starter setup without installing everything.",
    command: `$skill-starter install ${commandRepoBase}/tree/main/categories/lightweight-quickstart`,
    icon: PackageCheck
  },
  {
    label: "Web development setup",
    description: "Frontend, design, browser testing, CI, and deployment.",
    command: `$skill-starter install ${commandRepoBase}/tree/main/categories/web-development-setup`,
    icon: Globe2
  },
  {
    label: "Full startup",
    description: "Installs the full skill catalog.",
    command: `$skill-starter install ${commandRepoBase}/tree/main/categories/full-startup`,
    icon: Blocks
  },
  {
    label: "Favourites",
    description: "Installs the current capped shortlist.",
    command: `$skill-starter install ${commandRepoBase}/tree/main/favourites`,
    icon: CheckCircle2
  }
];

export const needCards = [
  {
    title: "Categories",
    text: "Install paths grouped by the kind of work you do.",
    href: `${repoUrl}/tree/main/categories`,
    action: "Browse categories",
    icon: Layers3,
    command: installCommand("tree/main/categories"),
    summary: "Installs from the category index so your agent can pick focused work bundles.",
    includes: ["Scenario folders", "Provider packs", "Focused setup paths"]
  },
  {
    title: "Scenarios",
    text: "Use-case bundles for different setups.",
    href: "#scenarios",
    action: "View bundles",
    icon: Workflow,
    command: installCommand("tree/main/categories/web-development-setup"),
    summary: "Starts with practical setup bundles grouped by workflow.",
    includes: ["Web development setup", "Debugging", "Deployment"]
  },
  {
    title: "Favourites",
    text: "The capped shortlist for a fast high-value setup.",
    href: `${repoUrl}/tree/main/favourites`,
    action: "Install shortlist",
    icon: Star,
    command: installCommand("tree/main/favourites"),
    summary: "Installs the current high-value shortlist for quick agent setup.",
    includes: ["Handoff", "Publishing", "Research", "Skill updates"]
  },
  {
    title: "Providers",
    text: "OpenAI, Claude, Gemini, and Cursor packs.",
    href: "#providers",
    action: "Explore packs",
    icon: Workflow,
    command: installCommand("tree/main/categories/openai-official"),
    summary: "Installs provider-specific packs separately from originals and favourites.",
    includes: ["OpenAI", "Claude Code", "Gemini", "Cursor"]
  },
  {
    title: "Originals",
    text: "My originals and custom additions.",
    href: `${repoUrl}/tree/main/originals`,
    action: "See originals",
    icon: WandSparkles,
    command: installCommand("tree/main/originals"),
    summary: "Installs my originals and custom additions from the dedicated folder.",
    includes: ["Idea launcher", "Handoff", "Publishing", "Orchestrate", "Ship"]
  }
];

export type Scenario = {
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
  command: string;
  summary: string;
  includes: string[];
};

export const scenarios: Scenario[] = [
  {
    name: "Web development setup",
    description: "Frontend, design, testing, CI, and deploy workflows.",
    href: `${repoUrl}/tree/main/categories/web-development-setup`,
    icon: Globe2,
    command: installCommand("tree/main/categories/web-development-setup"),
    summary: "Installs the core frontend workflow for building, testing, and shipping web apps.",
    includes: ["frontend-skill", "playwright", "gh-fix-ci", "vercel-deploy"]
  },
  {
    name: "Design UI",
    description: "Premium interface design and redesign work.",
    href: `${repoUrl}/tree/main/categories/design-ui`,
    icon: Brush,
    command: installCommand("tree/main/categories/design-ui"),
    summary: "Adds UI taste, redesign, and frontend visual direction skills.",
    includes: ["frontend-skill", "design-taste-frontend", "redesign-existing-projects"]
  },
  {
    name: "Browser testing",
    description: "Browser automation, screenshots, and verification.",
    href: `${repoUrl}/tree/main/categories/browser-testing`,
    icon: TestTube2,
    command: installCommand("tree/main/categories/browser-testing"),
    summary: "Adds browser automation and visual verification support for agent workflows.",
    includes: ["playwright", "playwright-interactive", "screenshot"]
  },
  {
    name: "Debugging",
    description: "Browser, screenshot, PR checks, and review fixes.",
    href: `${repoUrl}/tree/main/categories/debugging`,
    icon: Bug,
    command: installCommand("tree/main/categories/debugging"),
    summary: "Installs skills for investigating failures, checks, screenshots, and PR comments.",
    includes: ["gh-fix-ci", "gh-address-comments", "playwright"]
  },
  {
    name: "GitHub CI",
    description: "GitHub Actions and PR review workflow.",
    href: `${repoUrl}/tree/main/categories/github-ci`,
    icon: GitPullRequest,
    command: installCommand("tree/main/categories/github-ci"),
    summary: "Adds GitHub Actions and PR review workflows for failing checks and review comments.",
    includes: ["gh-fix-ci", "gh-address-comments", "github"]
  },
  {
    name: "Deployment",
    description: "Vercel, Netlify, and deploy-readiness workflows.",
    href: `${repoUrl}/tree/main/categories/deployment`,
    icon: Rocket,
    command: installCommand("tree/main/categories/deployment"),
    summary: "Installs deploy-focused skills for getting apps online and checking readiness.",
    includes: ["vercel-deploy", "netlify-deploy", "verification"]
  },
  {
    name: "Cybersec",
    description: "Security review, ownership mapping, and CI checks.",
    href: `${repoUrl}/tree/main/categories/cybersec`,
    icon: ShieldCheck,
    command: installCommand("tree/main/categories/cybersec"),
    summary: "Adds security review and ownership-mapping workflows for codebases.",
    includes: ["security-best-practices", "security-ownership-map", "gh-fix-ci"]
  },
  {
    name: "Content media",
    description: "Images, speech, transcription, screenshots, publishing.",
    href: `${repoUrl}/tree/main/categories/content-media`,
    icon: FileText,
    command: installCommand("tree/main/categories/content-media"),
    summary: "Installs media and publishing helpers for screenshots, speech, image, and post work.",
    includes: ["imagegen", "speech", "transcribe", "x-publisher"]
  },
  {
    name: "Motion design",
    description: "Launch films, promos, reels, explainers and UI demos.",
    href: `${repoUrl}/tree/main/categories/motion-design`,
    icon: Clapperboard,
    command: installCommand("tree/main/categories/motion-design"),
    summary: "Installs the HyperFrames motion pipeline: storyboard, animate, score and render videos to MP4.",
    includes: ["hyperframes", "product-launch-video", "media-use", "stageshow"]
  },
  {
    name: "Documents office",
    description: "Documents, PDFs, and transcription-heavy work.",
    href: `${repoUrl}/tree/main/categories/documents-office`,
    icon: Braces,
    command: installCommand("tree/main/categories/documents-office"),
    summary: "Adds document, PDF, and transcription workflows for office-heavy tasks.",
    includes: ["doc", "pdf", "transcribe"]
  },
  {
    name: "AI / API",
    description: "Gemini, image generation, speech, and transcription APIs.",
    href: `${repoUrl}/tree/main/categories/ai-api`,
    icon: FlaskConical,
    command: installCommand("tree/main/categories/ai-api"),
    summary: "Installs API-oriented skills for AI, image, speech, and multimodal work.",
    includes: ["gemini-api-dev", "imagegen", "speech", "transcribe"]
  },
  {
    name: "Mobile desktop",
    description: "WinUI, iOS-adjacent references, and app workflows.",
    href: `${repoUrl}/tree/main/categories/mobile-desktop`,
    icon: MonitorSmartphone,
    command: installCommand("tree/main/categories/mobile-desktop"),
    summary: "Adds desktop and mobile app workflow helpers for Windows and app-adjacent work.",
    includes: ["winui-app", "screenshot", "ios workflow refs"]
  },
  {
    name: "Planning productivity",
    description: "Idea shaping, skill discovery, handoff, and complete output.",
    href: `${repoUrl}/tree/main/categories/planning-productivity`,
    icon: Lightbulb,
    command: installCommand("tree/main/categories/planning-productivity"),
    summary: "Installs planning and productivity workflows for shaping ideas and handing off work.",
    includes: ["idea-launcher", "find-skills", "orchestrate", "ship", "imessage-handoff", "full-output-enforcement"]
  }
];

export const providers = [
  {
    name: "OpenAI",
    description: "Official OpenAI skills from GitHub, including the Codex OpenAI skills.",
    href: `${repoUrl}/tree/main/categories/openai-official`,
    icon: Bot,
    logoSrc: "/provider-logos/openai.svg",
    command: installCommand("tree/main/categories/openai-official"),
    summary: "Installs the OpenAI provider pack from official and Codex entries.",
    includes: ["openai-docs", "imagegen", "Codex OpenAI skills"]
  },
  {
    name: "Claude Code",
    description: "Anthropic GitHub skills plus Claude Code-style skills.",
    href: `${repoUrl}/tree/main/categories/claude-code`,
    icon: Box,
    logoSrc: "/provider-logos/claude.svg",
    command: installCommand("tree/main/categories/claude-code"),
    summary: "Installs Claude Code-style provider skills and Anthropic source entries.",
    includes: ["Anthropic skills", "Claude Code-style skills", "provider references"]
  },
  {
    name: "Gemini",
    description: "Gemini CLI GitHub skills plus Gemini-related skills.",
    href: `${repoUrl}/tree/main/categories/gemini`,
    icon: Gem,
    logoSrc: "/provider-logos/gemini.svg",
    command: installCommand("tree/main/categories/gemini"),
    summary: "Installs Gemini-related skills for Gemini CLI and API development workflows.",
    includes: ["gemini-api-dev", "Gemini CLI skills", "Gemini entries"]
  },
  {
    name: "Cursor",
    description: "Cursor rules and skill locations checked; no installable SKILL.md pack found yet.",
    href: `${repoUrl}/tree/main/categories/cursor`,
    icon: TerminalSquare,
    logoSrc: "/provider-logos/cursor.svg",
    command: installCommand("tree/main/categories/cursor"),
    summary: "Opens the Cursor pack area and installs any tracked Cursor-compatible entries.",
    includes: ["Cursor rules notes", "provider check notes", "future pack path"]
  }
];

export const favorites = [
  {
    name: "iMessage handoff",
    description: "Move active Codex work into an iMessage handoff flow when you need continuity.",
    href: `${repoUrl}/tree/main/favourites/imessage-handoff`,
    icon: Bot,
    command: installCommand("tree/main/favourites/imessage-handoff"),
    summary: "Installs the handoff workflow from the favourites shortlist.",
    includes: ["thread handoff", "continuity prompts", "Codex workflow support"]
  },
  {
    name: "X publisher",
    description: "Draft, validate, split, and prepare X posts or threads from agent output.",
    href: `${repoUrl}/tree/main/favourites/x-publisher`,
    icon: Sparkles,
    command: installCommand("tree/main/favourites/x-publisher"),
    summary: "Adds the publishing helper used for turning repo updates into concise X posts.",
    includes: ["tweet drafts", "thread splitting", "dry-run publishing flow"]
  },
  {
    name: "Autoresearch",
    description: "Run focused research passes with structured notes and result templates.",
    href: `${repoUrl}/tree/main/favourites/autoresearch`,
    icon: FlaskConical,
    command: installCommand("tree/main/favourites/autoresearch"),
    summary: "Installs the research workflow for comparing sources, notes, and implementation options.",
    includes: ["research plans", "result templates", "source synthesis"]
  },
  {
    name: "Idea launcher",
    description: "Turn rough ideas into scoped projects with useful first build plans.",
    href: `${repoUrl}/tree/main/favourites/idea-launcher`,
    icon: Lightbulb,
    command: installCommand("tree/main/favourites/idea-launcher"),
    summary: "Adds the product-shaping workflow for converting a loose idea into buildable next steps.",
    includes: ["project framing", "blueprints", "implementation briefs"]
  },
  {
    name: "MVP skill",
    description: "Keep new projects focused on the smallest useful working version.",
    href: `${repoUrl}/tree/main/favourites/minimum-viable-parser`,
    icon: PackageCheck,
    command: installCommand("tree/main/favourites/minimum-viable-parser"),
    summary: "Installs the MVP-oriented skill currently tracked in the favourites slot.",
    includes: ["scope trimming", "parser-first planning", "minimum viable output"]
  },
  {
    name: "Skill updater",
    description: "Refresh installed skills when the starter pack changes.",
    href: `${repoUrl}/tree/main/favourites/skills-update`,
    icon: Workflow,
    command: installCommand("tree/main/favourites/skills-update"),
    summary: "Adds the updater workflow for keeping installed starter-pack skills current.",
    includes: ["skill refresh", "path checks", "update workflow"]
  }
];

export const releaseNote = {
  id: "2026-11-29-motion-design",
  date: "29 Nov 2026",
  title: "New pack: motion design",
  text: "The 15-skill pipeline I use to make launch films, promos, reels and animated UI demos. Brief, URL or reference clip in; storyboard, HTML timeline and a frame-perfect MP4 out."
};

export const orchestrateV2 = {
  command: "/orchestrate --v2",
  install: installCommand("tree/main/all/orchestrate"),
  intro:
    "Version 2 splits the work across two subscriptions. Claude Pro is the scarcer pool, so the frontier model stays lean and only thinks: it plans, writes the specs, reviews and merges. The build work runs on ChatGPT Plus through Codex, and a different model family reviewing each branch catches more mistakes than one model checking itself.",
  changes: [
    {
      title: "Codex builds, Claude reviews",
      text: "Builders run as GPT-6.1 Sol in Codex by default. Sonnet takes over only when Codex is rate-limited or the task needs Claude-only tools."
    },
    {
      title: "Briefs that don't pay twice",
      text: "Briefs state the goal, constraints and checks, never the finished code. Deterministic work ships as a script or patch the builder runs, so nobody re-types what was already written."
    },
    {
      title: "codex-worker runner",
      text: "One command starts a builder in its own git worktree and branch, runs in the background, and prints a JSON status line plus the builder's report."
    },
    {
      title: "Resume, don't redo",
      text: "A stopped builder picks up in the same Codex thread and worktree with codex-worker resume, so no work or context is thrown away."
    },
    {
      title: "Honest status",
      text: "A run counts as done only when the exit code, the completion event and the report file all agree. Rate limits exit with code 3 so the fallback can kick in."
    },
    {
      title: "Lean worker profile",
      text: "worker.config.toml turns off plugins, MCP servers and reasoning summaries for builder runs, which cuts the base context resent on every model call."
    },
    {
      title: "Cross-family review",
      text: "Claude reviews what Codex built. When Sonnet built it, Codex reviews it. Every line manager still inspects its subagents' work before accepting it."
    }
  ],
  tiers: [
    { tier: "Frontier", role: "Plans, reviews, merges. Builds nothing.", model: "Opus 5.5", account: "Claude Pro" },
    { tier: "Medium", role: "Default builder", model: "GPT-6.1 Sol in Codex", account: "ChatGPT Plus" },
    { tier: "Medium fallback", role: "When Codex is rate-limited", model: "Sonnet 5.5", account: "Claude Pro" },
    { tier: "Small", role: "Tiny, well-defined tasks", model: "Codex low effort or Haiku 5.5", account: "Either" }
  ]
};

export const orchestrationCopy =
  "Motion design is the new pack: brief in, frame-perfect film out. Alongside it, seven originals for how I run agents: sensory mocks up visuals and sounds to pick from before anything gets built, deep-think pressure-tests a design before you commit to it, orchestrate splits the work across model tiers with line-manager review, ship commits, merges and deploys in one step, milestones keeps the ideas worth remembering, convo-auto-title keeps conversation titles accurate across harnesses with zero extra API calls, and launch turns what you built into posts and puts them on every platform.";

export const newSkills = [
  {
    name: "Motion design",
    description: "Brief in, film out: launch films, promos, reels and animated UI demos, rendered to MP4.",
    href: `${repoUrl}/tree/main/all/motion-design`,
    icon: Clapperboard,
    command: installCommand("tree/main/all/motion-design"),
    summary:
      "Fifteen skills that run as one pipeline. Hand the agent a brief, a product URL, a script or a reference clip: it storyboards first, builds each scene as HTML on a paused timeline with real motion rules, camera moves, music, voiceover and grades, checks key frames, then renders a deterministic MP4. Covers launch films, custom reels, rebuilding an existing video, new episodes in a proven explainer style, and faux product UI walkthroughs. Built on HyperFrames plus stageshow.",
    includes: ["product-launch-video", "general-video", "reverse-any-video", "stageshow", "storyboard-first", "deterministic renders"]
  },
  {
    name: "Sensory",
    description: "See it and hear it before it's built: visual and sound brainstorming in one pack.",
    href: `${repoUrl}/tree/main/originals/sensory`,
    icon: AudioWaveform,
    command: installCommand("tree/main/all/sensory"),
    summary:
      "Two skills that prototype first. Visual brainstorming lays out 3-5 side-by-side mockups on one page, built from your project's real fonts, tokens, images and components. Sound brainstorming synthesises 3-5 Web Audio candidates with play buttons on your project's own sound helpers, with an ambient bed and a progress slider so you hear them in context. Pick or remix, then the agent builds the winner. Nothing touches your code until you choose.",
    includes: ["visual-brainstorming", "sound-brainstorming", "reuses your real assets", "pick, remix, then build"]
  },
  {
    name: "Deep think",
    description: "Pressure-test a design or plan from first principles before you commit to it.",
    href: `${repoUrl}/tree/main/originals/deep-think`,
    icon: Brain,
    command: installCommand("tree/main/all/deep-think"),
    summary:
      "Five lenses in order: the irreducible constraints, a rebuild from zero, what a principal architect would rewrite first, the one test that breaks it on day one, and the abstraction that makes the problem disappear. A strict gate keeps it out of everyday edits: it runs on request, or in planning for decisions that are expensive to reverse. Includes an audit mode that finds the implicit state machines in an app.",
    includes: ["five-lens review", "well-defined trigger gate", "day-one breaking test", "implicit state machine audit"]
  },
  {
    name: "Orchestrate",
    description:
      "Run a session as the orchestrator: a frontier model plans, medium agents build, small agents take tiny tasks.",
    href: `${repoUrl}/tree/main/originals/orchestrate`,
    icon: Network,
    command: installCommand("tree/main/all/orchestrate"),
    summary:
      "Works in model tiers, not fixed model names. The frontier model researches, plans, reviews and merges but builds nothing. Medium agents execute relentlessly, small agents take only tiny well-defined tasks, and every agent with subagents inspects their work before accepting it.",
    includes: [
      "frontier / medium / small tiers",
      "line-manager review",
      "worktree per parallel builder",
      "resume a stopped builder"
    ]
  },
  {
    name: "Ship",
    description: "Commit, push, merge and deploy finished work in one step.",
    href: `${repoUrl}/tree/main/originals/ship`,
    icon: Ship,
    command: installCommand("tree/main/all/ship"),
    summary:
      "Wraps the ship CLI: picks a commit type from the work, writes a one-sentence summary, then commits, pushes, merges and deploys, and reports a single summary line.",
    includes: ["typed commits", "push and merge", "deploy", "dry-run mode"]
  },
  {
    name: "Milestones",
    description: "Catches the ideas worth keeping while you build and drafts them for your portfolio.",
    href: `${repoUrl}/tree/main/originals/milestones`,
    icon: Milestone,
    command: installCommand("tree/main/all/milestones"),
    summary:
      "When you invent something, reason past a wall or hit a first, the agent finishes the task, notes the moment and shows you a short dated draft in your own voice. Approve the words and it goes into the Milestones section of that project's portfolio page. It also brings the changelog up to date across all your projects.",
    includes: ["notes moments as they happen", "you approve the words", "dated portfolio entries", "changelog sync"]
  },
  {
    name: "Convo auto-title",
    description: "Keeps sidebar chat titles accurate across Antigravity, Claude Code, and Codex with zero extra API calls.",
    href: `${repoUrl}/tree/main/originals/convo-auto-title`,
    icon: Tag,
    command: installCommand("tree/main/all/convo-auto-title"),
    summary:
      "Built-in namers only read your first message. This installs one stdlib Python hook that checks on turns 2, 5, 10, then every 10 (and catches up old chats), only fixing titles that are vague or stale after a topic pivot. Piggybacks on your active turn, skips subagents, and locks out if you rename a chat manually.",
    includes: ["Antigravity / Claude Code / Codex", "zero extra API calls", "manual-rename lock", "catches up old chats"]
  },
  {
    name: "Launch",
    description: "Turns what you built into posts, sized to what it is, and puts them on every platform after one yes.",
    href: `${repoUrl}/tree/main/originals/launch`,
    icon: Megaphone,
    command: installCommand("tree/main/all/launch"),
    summary:
      "It picks the shape from the work: a one-line note, one post with an image or video, a post with a try-it reply, a roundup of small ships, a demo, a teaser, an update on an earlier post, a thread, or a full release with a video, a quote post and a thread. It gathers the true story, makes the media, and checks length, media and links. You approve the words once, then it posts to X, Threads, Bluesky, LinkedIn, Facebook, Instagram, TikTok and YouTube through the browser you are signed in to, or gives you a page with copy buttons.",
    includes: ["nine post shapes", "small fixes to big releases", "a version for each platform", "one yes, posted everywhere"]
  }
];

export const trustItems = [
  "Install only what you need",
  "One-command setup",
  "Works across agent workflows"
];

export const stats = [
  { value: "100+", label: "Skills" },
  { value: "20+", label: "Bundles" },
  { value: "4", label: "Provider packs" },
  { value: "1 command", label: "Setup time" }
];
