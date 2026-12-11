# Awesome Motion Design Agent Skills [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<!-- fleet:hero:start -->
<p align="center"><img src="assets/banner.png" width="100%" alt="Awesome Motion Design Agent Skills — Interface motion, cinematic web and programmatic video — installable in one line."></p>
<!-- fleet:hero:end -->

[![Stars](https://img.shields.io/github/stars/frankxai/awesome-motion-design-agent-skills?style=flat)](https://github.com/frankxai/awesome-motion-design-agent-skills) [![Last commit](https://img.shields.io/github/last-commit/frankxai/awesome-motion-design-agent-skills?style=flat)](https://github.com/frankxai/awesome-motion-design-agent-skills/commits/main) [![License: CC0](https://img.shields.io/badge/license-CC0--1.0-lightgrey?style=flat)](LICENSE)

<!-- fleet:install-badges:start -->

![Install: any agent](https://img.shields.io/badge/npx%20skills%20add-any%20agent-000000?style=for-the-badge&logo=npm) ![skills.sh](https://img.shields.io/badge/skills.sh-frankxai-06b6d4?style=for-the-badge) [![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://code.claude.com/docs/en/discover-plugins) [![Download for Claude.ai](https://img.shields.io/badge/Claude.ai%20%2F%20Cowork-download%20.zip-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://github.com/frankxai/awesome-motion-design-agent-skills/releases)

<!-- fleet:install-badges:end -->

> Five installable `SKILL.md` workflows and a curated catalog of GSAP, Motion, Remotion, Rive, Lottie, and 3D tools for AI coding agents in Claude Code, Codex, Cursor, and Copilot.

Every entry links to its primary source and carries a dated pulse. Companion FrankX lists sit at the end, never in front.

**Doctrine:** static hierarchy first. Animate only to clarify state or narrative. Design the reduced-motion path — don't just disable it. Verify on real devices.

<!-- fleet:install:start -->

## Install

Five skills ship in [`skills/`](skills) as open-standard `SKILL.md` folders, verified on fresh checkouts for **Claude Code** and **Codex**.

| Surface                                                                                           | Verified install command                                                                                                                                              | Target path                                    |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Claude Code** (project-local, all 5 skills)                                                     | `npx --yes skills add frankxai/awesome-motion-design-agent-skills -a claude-code -y`                                                                                  | `./.claude/skills/<name>/SKILL.md`             |
| **Claude Code** plugin (auto-updating)                                                            | `/plugin marketplace add frankxai/awesome-motion-design-agent-skills` then `/plugin install motion-design-studio@frankx-motion`                                       | Claude Code plugin cache                       |
| **Codex** (project-local, all 5 skills)                                                           | `npx --yes skills add frankxai/awesome-motion-design-agent-skills -a codex -y`                                                                                        | `./.agents/skills/<name>/SKILL.md`             |
| **One skill** (`claude-code`, `codex`, `cursor`, `github-copilot`, `gemini-cli`; `-g` for global) | `npx --yes skills add frankxai/awesome-motion-design-agent-skills --skill web-motion-auditor -a claude-code -y`                                                       | `./.claude/skills/web-motion-auditor/SKILL.md` |
| **Claude.ai · Claude Desktop · Cowork**                                                           | Download a `.zip` from the [rolling release](https://github.com/frankxai/awesome-motion-design-agent-skills/releases/tag/skills-latest) and upload in Skills settings | Uploaded workspace skill                       |
| **GitHub Copilot** (cloud agent, CLI, VS Code)                                                    | `npx --yes skills add frankxai/awesome-motion-design-agent-skills -a github-copilot -y` (or copy `skills/<name>/` into `.github/skills/`)                             | `./.github/skills/<name>/SKILL.md`             |

Verify on a fresh checkout:

```bash
npx --yes skills add frankxai/awesome-motion-design-agent-skills --list
npx --yes skills add frankxai/awesome-motion-design-agent-skills -a claude-code -y
npx --yes skills add frankxai/awesome-motion-design-agent-skills -a codex -y
npx --yes skills list
```

Browse all five skills and live install counts on [skills.sh](https://skills.sh/frankxai/awesome-motion-design-agent-skills).

Scan any third-party pack with `NVIDIA/SkillSpector` before it reaches a live profile.

<!-- fleet:install:end -->

Explore the interactive easing study · [Inspect the measured skill evidence](docs/skill-verification.md#november-19-verification)

<!-- door:start -->

> **Free starter atlas & evals (Whop):** The five motion skills here stay free under CC0-1.0. For the companion starter architecture atlas, eval rubric templates, and release notes across the broader skills catalog, claim the free **AI Builder Atlas & Eval Starter** (€0) at [Starlight Intelligence on Whop](https://whop.com/starlight-intelligence/). You can also [join the evaluated-pack waitlist](https://www.frankx.ai/waitlist?intent=motion-design-skills&utm_source=github&utm_medium=readme&utm_campaign=awesome-motion-design-agent-skills) to vote on which motion skill gets a full benchmarked pack next.

<!-- door:end -->

## Choose your workflow

Five first-party skills, one per job. Read the `SKILL.md`, then install only what the work needs.

| Job                                               | Skill                                                                                | Companion spec / rubric                                                                                                           | Zip                                                                                                                                     |
| ------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Product UI motion, stack choice, vector/3D assets | [`motion-director`](skills/motion-director/SKILL.md)                                 | [motion quality rubric](rubrics/motion-quality-rubric.md)                                                                         | [↓](https://github.com/frankxai/awesome-motion-design-agent-skills/releases/download/skills-latest/motion-director.zip)                 |
| Cinematic site choreography                       | [`site-motion-excellence-director`](skills/site-motion-excellence-director/SKILL.md) | [site motion spec](templates/site-motion/SITE_MOTION_SPEC.md) · [excellence gate](rubrics/site-motion-excellence-gate.md)         | [↓](https://github.com/frankxai/awesome-motion-design-agent-skills/releases/download/skills-latest/site-motion-excellence-director.zip) |
| Deterministic video in React                      | [`remotion-video-agent`](skills/remotion-video-agent/SKILL.md)                       | [GIF/video pipeline](playbooks/gif-video-pipeline.md)                                                                             | [↓](https://github.com/frankxai/awesome-motion-design-agent-skills/releases/download/skills-latest/remotion-video-agent.zip)            |
| Generative media routing and finishing            | [`generative-media-director`](skills/generative-media-director/SKILL.md)             | [production workflow](playbooks/image-video-gif-production-workflow.md) · [provider routing](playbooks/video-provider-routing.md) | [↓](https://github.com/frankxai/awesome-motion-design-agent-skills/releases/download/skills-latest/generative-media-director.zip)       |
| Review, capture, motion QA                        | [`web-motion-auditor`](skills/web-motion-auditor/SKILL.md)                           | [site motion rollout](playbooks/site-motion-rollout.md)                                                                           | [↓](https://github.com/frankxai/awesome-motion-design-agent-skills/releases/download/skills-latest/web-motion-auditor.zip)              |

New here? [GETTING_STARTED](GETTING_STARTED.md) walks discovery → read → install → verify.

<details>
<summary>Everything else in the repo</summary>

| Layer     | Files                                                                                                                                                                                                                                                                                   |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Templates | [`MOTION.md` brand motion](templates/brand-motion/MOTION.md) · [media brief](templates/creative-briefs/motion-media-brief.md)                                                                                                                                                           |
| Playbooks | [recommended installs](playbooks/recommended-installs.md)                                                                                                                                                                                                                               |
| Contracts | [media job schema](schemas/media-job.schema.json) · [provider routing config](configs/provider-routing.default.json) · [motion pattern registry](patterns/motion-pattern-registry.json)                                                                                                 |
| Maps      | [motion capability matrix](capabilities/motion-capability-matrix.md) · [generative media provider matrix](capabilities/generative-media-provider-matrix-2026-06-22.md) · [Motion Designer MCP spec](mcp/motion-designer-mcp.md) · [stack ranking](rankings/best-motion-design-stack.md) |

</details>

<!-- earned-skill-index:2026-09-28 -->

## Earned third-party skill packs

Operators get leverage from **about 5–7 named workflows**, not bulk dumps. Method: [earned-skills index](https://github.com/frankxai/awesome-hermes-agent-skills/blob/main/docs/EARNED-SKILLS.md) · [safety gate](https://github.com/frankxai/awesome-hermes-agent-skills/blob/main/docs/QUALITY-AND-SAFETY.md).

| Pack                                                                                  | Pulse (2026-11-29)   | Job                                                          | Install                                          |
| ------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------ | ------------------------------------------------ |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills)                     | MIT · 19.3k★         | Official GSAP agent skills — timelines, ScrollTrigger, React | `npx skills add greensock/gsap-skills`           |
| [remotion-dev/skills](https://github.com/remotion-dev/skills)                         | 8.4k★                | Official Remotion agent skills                               | `npx skills add remotion-dev/skills`             |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | MIT · 3.9k★          | Motion-design principles for Lottie / dotLottie output       | `npx skills add LottieFiles/motion-design-skill` |
| [Orkas-AI/Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio)           | MIT · 416★           | 14-skill video pack driven by `plan.json`                    | see repo                                         |
| [klingai-tech/claude-plugin](https://github.com/klingai-tech/claude-plugin)           | MIT · 8★             | Official Kling AI motion-control & video MCP skills (OAuth)  | `npx skills add klingai-tech/skills`             |
| [garrytan/gstack](https://github.com/garrytan/gstack)                                 | MIT · 143k★          | Design / motion QA passes                                    | see repo                                         |
| [nexu-io/open-design](https://github.com/nexu-io/open-design)                         | Apache-2.0 · 110.2k★ | Design + media workflows, Hermes via ACP                     | see repo                                         |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector)                         | Apache-2.0 · 28.2k★  | Scan skill packs before install                              | see repo                                         |

Do not install unsigned ZIP/S3 skill blobs or mass-dump skill collections into a live profile.

## Curated catalog

| Project                                                                                                         | Pulse snapshot (stars measured 2026-11-29)                    | Why it is here                                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [GSAP](https://github.com/greensock/GSAP)                                                                       | Custom license · 31.5k★                                       | Timeline-grade JavaScript animation; ScrollTrigger for narrative scroll.                                                                                                                                                                                                                                                                                            |
| [Motion](https://github.com/motiondivision/motion)                                                              | MIT · 35.8k★                                                  | React/JavaScript animation with layout and gesture primitives.                                                                                                                                                                                                                                                                                                      |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber)                                                | MIT · 34k★                                                    | Three.js as a React renderer for 3D scenes with fallbacks.                                                                                                                                                                                                                                                                                                          |
| [Remotion](https://github.com/remotion-dev/remotion)                                                            | Custom license · 76.5k★                                       | Programmatic video rendered from React.                                                                                                                                                                                                                                                                                                                             |
| HyperFrames                                                                                                     | Apache-2.0 · 92.6k★                                           | Open-source AI video editor and Remotion alternative for when the agent writes the video: plain HTML, CSS and seekable GSAP, Lottie or Three.js to a deterministic MP4, no React or build step, ports Remotion projects, skills for Claude Code, Codex, Cursor, Gemini CLI. Needs Node 22+, headless Chrome, ffmpeg.                                                |
| [Anime.js](https://github.com/juliangarnier/anime)                                                              | MIT · 75.3k★                                                  | Lightweight timeline animation for DOM, SVG and CSS.                                                                                                                                                                                                                                                                                                                |
| [Effect Atlas](https://effectatlas.com)                                                                         | Custom license · checked 2026-11-03                           | A free library of 50+ web motion effects (cursor, hover, scroll, transitions) in plain HTML/CSS/JS, each with AI-readable notes so coding agents can drop them into a project.                                                                                                                                                                                      |
| [Rive WebAssembly](https://github.com/rive-app/rive-wasm)                                                       | MIT · 1k★                                                     | State-machine interactive vector animation runtime.                                                                                                                                                                                                                                                                                                                 |
| [dotLottie web](https://github.com/LottieFiles/dotlottie-web)                                                   | MIT · 965★                                                    | Modern Lottie player for web UI motion assets.                                                                                                                                                                                                                                                                                                                      |
| [SpriteStudio Player for Web](https://github.com/cri-middleware/SSPlayerForWeb)                                 | BSD-3-Clause · checked 2026-12-03                             | [SpriteStudio](https://www.webtech.co.jp/eng/spritestudio/) is a 2D animation tool: an artist adds bones, mesh deformation and effects to their own illustrations. Reach for this player when the art is PNG or WebP rather than vector: it plays as a `<ss-player>` element or in PixiJS v8, and each npm package ships its docs as an Agent Skill.                |
| [Phaser](https://github.com/phaserjs/phaser)                                                                    | MIT · 40.8k★                                                  | Real-time web interaction and game-feel patterns.                                                                                                                                                                                                                                                                                                                   |
| [1human reference client](https://github.com/mdagnolops/1human-reels)                                           | MIT client · checked 2026-10-10                               | Discover attributed motion references and retrieve recipes with owner-authorized agent access.                                                                                                                                                                                                                                                                      |
| [Agent Skills](https://github.com/agentskills/agentskills)                                                      | Apache-2.0 · 27.7k★                                           | The open `SKILL.md` standard these skills follow.                                                                                                                                                                                                                                                                                                                   |
| [skills CLI](https://github.com/vercel-labs/skills)                                                             | MIT · 41.4k★                                                  | Cross-agent installer behind `npx skills add`.                                                                                                                                                                                                                                                                                                                      |
| [product-launch-motion](https://github.com/AbubakrChan/product-launch-motion)                                   | MIT · 557★                                                    | Claude Code skill: website URL to a 60 fps launch video with music, SFX and motion blur. Needs local Playwright and ffmpeg.                                                                                                                                                                                                                                         |
| [launch-film](https://github.com/EminBudak/launch-film)                                                         | MIT · 1★                                                      | Agent skill: a website or App Store link to a 20 to 40 second launch film made from the site's own logo files, colors and headline. Needs local Chrome and ffmpeg.                                                                                                                                                                                                  |
| [lookbk-skills](https://github.com/SHARPLEE00/lookbk-skills)                                                    | MIT · checked 2026-11-05                                      | Eight `SKILL.md` skills that render locally, including a kinetic title video and an 8-bit promo built on HyperFrames and GSAP. No AI model or API key needed.                                                                                                                                                                                                       |
| [DESIGN:OS SVG Animation](https://github.com/jangtrinh/design-os-svg-animation)                                 | PolyForm Shield 1.0.0 (source-available) · checked 2026-11-08 | Free agent skill + CLI for deterministic SVG motion on an integer-frame virtual clock, compiled to 1080p 60 fps video and checked by a 10-gate verifier. Runs locally, zero telemetry.                                                                                                                                                                              |
| [vawe](https://github.com/Vandit1604/vawe)                                                                      | Apache-2.0 · 26★                                              | Render one HTML page (CSS, Web Animations, SVG, canvas, three.js) to a deterministic MP4 in headless Chrome. Ships agent skills.                                                                                                                                                                                                                                    |
| [AgentsUses: Motion Graphics](https://agentsuses.com/c/motion-graphics/)                                        | Free website · entries re-checked on a schedule               | Picks a motion skill before you install it: each entry links the source repo and shows its licence, install path, a starter prompt, an automated safety-scan note and, where available, credited result videos.                                                                                                                                                     |
| [pro-motion](https://github.com/jack-reson8/pro-motion)                                                         | MIT · 1★                                                      | Audio-first skill that plans the music, then renders a motion-graphics launch or brand film in code (canvas to MP4) cut to the track. Needs local Node, Chrome and ffmpeg.                                                                                                                                                                                          |
| [Launchscene MCP](https://launchscene.app/mcp)                                                                  | Hosted MCP · checked 2026-10-28                               | Search 1,100+ tech launch videos scene by scene with measured timing, on-screen text, camera and sound, then export Remotion or HyperFrames starters. OAuth account, free in beta; references stay their brands’ property.                                                                                                                                          |
| [Comment-to-DM box](https://github.com/commentkeyword/instagram-mcp-server/tree/main/integrations/remotion)     | MIT · checked 2026-11-02                                      | Remotion end card for Reels: an Instagram comment box types the keyword, shows the reply, then swipes to the DM. Plain props, no account.                                                                                                                                                                                                                           |
| [Valmera MCP](https://github.com/ABO3SKRALMASAOODI/valmera-mcp)                                                 | MIT · checked 2026-11-06                                      | Three agent skills for footage edits, shorts and recorded website demos through a hosted MCP service. Review a rendered preview before export.                                                                                                                                                                                                                      |
| [Motion Agent](https://github.com/itswenxin/motion-agent)                                                       | MIT · checked 2026-11-06                                      | Drives Adobe After Effects from Claude Code or Codex through a local file bridge: native editable layers, Bézier-eased keyframes, recreate-from-link with frame-by-frame checks, 12 verified recipes. Needs macOS and After Effects.                                                                                                                                |
| [tech-to-motion](https://github.com/georgesmomo/tech-to-motion)                                                 | MIT · 2★                                                      | Agent skill: real technical sources (docker-compose, Kubernetes, Terraform, CI workflows, postmortems) to a ByteByteGo-style explainer video with animated architecture diagrams and synthesised SFX, checked by safe-area and still-frame QA before render. Built on HyperFrames and GSAP; needs Node 22 and local Chrome.                                         |
| [idea-to-motion](https://github.com/georgesmomo/idea-to-motion)                                                 | MIT · 3★                                                      | Agent skill: any idea to a motion-design MP4. Asks up to 3 questions only when the brief is incomplete, 14 styles with their own motion character, procedural music on a beat grid, synthesised SFX, local voice-over with captions. Built on HyperFrames and GSAP; needs Node 22 and local Chrome.                                                                 |
| [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | MIT · 1.8k★ · checked 2026-11-17 | Index of 19 installable `SKILL.md` packs (56 skills) by audience: kinetic typography, data charts, explainers, Reels, transparent lower thirds (WebM alpha / ProRes 4444), b-roll, Manim and WebGL; each pack renders a frame and checks it before the final export. Rendering packs need Node 18+, `playwright-core`, ffmpeg and local Chrome; talking-head-skills calls fal and ElevenLabs APIs with your keys. |
| [Struq skill](https://github.com/struqapp/struq-design)                                                         | MIT · checked 2026-11-20                                      | Agent skill for cinematic websites: the agent writes a plan first (one motion language, a storyboard of scenes), then builds from GSAP and Lenis blocks shipped as files (preloaders, page transitions, pinned showpieces, WebGL backgrounds) and runs a local check. Each block has a still version for reduced motion.                                            |
| [ultrafast](https://github.com/ultrafastmov/ultrafast)                                                          | Apache-2.0 or MIT · checked 2026-11-23                        | Agent skill and 20-tool MCP server for video that renders on the local GPU (Metal or Vulkan) with no browser: the agent writes one JSON document with type, footage, 3D, particles and shaders, checks it, reviews every frame for clipped or unreadable text, then exports. Needs the `uf` binary; without a GPU it renders much more slowly on the CPU in Docker. |
| [Scenes MCP](https://scenes.design/docs)                                                                        | Hosted MCP · checked 2026-11-24                               | Search 300+ finished HyperFrames motion graphics scenes from Claude and copy each scene's code with the prompt that made it, then render the MP4 locally. OAuth account, free to try, paid plans.                                                                                                                                                                   |
| [Elementum Motion (`elementum-motion`)](https://github.com/pinguxx/Elementum/tree/main/skills/elementum-motion) | MIT · checked 2026-11-28                                      | Zero-dependency Web Component motion skill + native CSS/WAAPI helpers (`createSpringEasing`, `createFlipBehavior`, `createInViewBehavior`, `createPointerTracker`) with origin-aware overlays, tooltip warm-up, intentional still-frame `prefers-reduced-motion` parity, and deterministic CLI/MCP anti-slop checks.                                                |
| [Mint Three.js Skills](https://github.com/mintdotgg/mint-threejs-skills)                                        | MIT · checked 2026-12-04                                      | Agent skills for building and verifying Three.js apps, games, asset viewers and animated-model viewers, with Mint MCP as the 3D asset pipeline. Generating models through Mint MCP needs a Mint account (OAuth) and uses paid Mint Credits.                                                                                                                         |
| [Motionboard](https://github.com/krisyangdev/motionboard)                                                       | MIT · checked 2026-12-06                                      | Agent skill with 100+ launch-film shot recipes (match cut, logo reveal, kinetic type) recreated as HyperFrames HTML and GSAP compositions and rendered to MP4, each shown next to its reference. Needs Node 22+, headless Chrome and FFmpeg through HyperFrames.                                                                                                    |
| [TabRetake](https://github.com/gnawbit/tabretake)                                                               | MIT · 86★                                                     | Agent skill and local CLI: records real web app flows with Playwright and turns them into repeatable README GIFs and 9:16 vertical demo videos from editable JSON steps or screen recordings — re-render after UI changes instead of re-recording. Needs local Playwright and ffmpeg.                                                                               |
| [Movoa Video Skill & Shot Studio MCP](https://github.com/abirhasan7636/movoa-video-skill) | MIT · checked 2026-12-11 | Unlimited AI video generator with sound: on paid plans the tenth take of a shot costs what the first did, and your first clip is free to make right now. Installable `SKILL.md` (`npx skills add abirhasan7636/movoa-video-skill`) and hosted Streamable HTTP MCP prompt workbench (`https://movoa-shot-studio.bd-pages.workers.dev/mcp`, MIT source at [movoa-shot-studio-mcp](https://github.com/abirhasan7636/movoa-shot-studio-mcp)) for planning multi-shot storyboards, camera motion cues, and native audio specs on Movoa's [free unlimited AI video generator](https://movoa.ai/video/free-unlimited-ai-video-generator). |

The 1human client serves reference discovery rather than rendering: [public previews](https://reels.1human.tech/) need no account, while recipes, publication and private preferences require owner-approved credentials. The client/examples are MIT; the hosted service, brand and private data are not. Reference licenses remain per creation. Basic participation is free, with a capped beta; this is not a universal importer or evidence of adoption.

Valmera’s [website-demo skill](https://github.com/ABO3SKRALMASAOODI/valmera-mcp/blob/main/skills/website-demo-video/SKILL.md) covers public visitor flows or approved screen recordings. Editing runs on the hosted service and requires authentication and a paid plan; the MIT license covers the plugin and skill source, not the hosted editor. The skills require an approved scope before billable work and a reviewed preview before final export. [Worked trim-and-reframe export](https://valmera.io/examples/trim-and-reframe) · [current release](https://github.com/ABO3SKRALMASAOODI/valmera-mcp/releases/tag/claude-v1.0.2).

<details>
<summary>Editorial curation lens (optional)</summary>

```mermaid
mindmap
  root((Curated agent capability))
    Strategy
      fit and scope
    Governance
      provenance and license
    Talent
      human review
    Technology
      tools and integration
    Data
      evidence and memory
    Ethics
      safety and disclosure
```

This lens is editorial, not an endorsement or a claim that a project satisfies every pillar.

</details>

<!-- fleet:ecosystem:start -->

## Explore the FrankX Awesome Ecosystem

Companion catalogs. The third-party projects above are this list's primary value.

**Agents & systems** — [agent operating systems](https://github.com/frankxai/awesome-agent-operating-systems) · [hermes agents](https://github.com/frankxai/awesome-hermes-agents) · [hermes agent skills](https://github.com/frankxai/awesome-hermes-agent-skills) · [automation](https://github.com/frankxai/awesome-automation-agent-skills) · [AI CoE](https://github.com/frankxai/awesome-ai-coe)

**Create** — [design](https://github.com/frankxai/awesome-design-agent-skills) · **motion design** · [music](https://github.com/frankxai/awesome-music-agent-skills) · [gamification](https://github.com/frankxai/awesome-gamification-agent-skills)

**Capital** — [agentic income](https://github.com/frankxai/awesome-agentic-income) · [investor](https://github.com/frankxai/awesome-investor-agent-skills) · [wealth](https://github.com/frankxai/awesome-wealth-agent-skills) · [payments](https://github.com/frankxai/awesome-payment-agent-skills)

**Mind & cosmos** — [mind](https://github.com/frankxai/awesome-mind-agent-skills) · [manifestation](https://github.com/frankxai/awesome-manifestation-skills) · [cosmos](https://github.com/frankxai/awesome-cosmos-ai-agents)

<!-- fleet:ecosystem:end -->

## Contribution standard

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full pull-request checklist. Open a PR with a primary URL, one-sentence distinct value, current maintenance evidence, license posture, and relevant safety or reduced-motion caveat. New skills must pass `skills-validate` (frontmatter `name` matches folder, `description` ≤ 1024 chars, no private paths) and fresh-checkout installation in Claude Code and Codex.

## Research method

Repository metadata (stars, SPDX license, archived state, last push) was pulled from the GitHub API on **2026-10-24**. "Custom license" means GitHub returned no standard SPDX identifier — read the license before adoption. Counts are dated discovery signals, not rankings. Links are checked on every PR and monthly by [Lychee](.github/workflows/link-checker.yml). Nothing here is financial, legal, medical, or safety advice.

