# Make Your Shipped Work the Hero

Replace the distorted-blob-and-starfield hero with **"Departures": a two-sided release board built from Karam's real shipped products**. Every row links to a case study. Flipping the site's existing PM/Dev toggle turns each row from what was built (stack, version, release date) to what it moved (team, users, the 32% engagement lift). This is the strongest option because the prior-art search found **no portfolio hero built from a developer's own release history**. Almost every other "bold" idea already ships as a template or marketplace component: chat-with-my-résumé, 3D phones, GitHub cities, terminals, ASCII, physics text, live cursors and OS desktops. It also matches where the 2027–2028 forecasts point. Once AI makes polish cheap, proof of real human work becomes the premium signal. Content starts acting as its own material instead of sitting over a decorative backdrop, and heroes adapt to the visitor. The canvas stops being a backdrop and becomes the material. It is a single `aria-hidden` layer that lights and shades the flaps and **renders zero frames at rest**. That removes the current hero's biggest performance cost: a physical-material shader on a continuous loop that is never paused, even after the visitor scrolls away. Reduced-motion users, weak GPUs and screen readers get a plain HTML list instead. Recruiters therefore get name, role, proof and CTA in under ten seconds without WebGL. Two caveats apply. "Not found" comes from searches that could not reach X, CodePen or Shadertoy. And only one product (Sama BTU) has a public App Store listing, so most rows must come from hand-curated data backed by links. The alternates are a hero that replays its own git history, a physics home screen of the real apps, and asynchronous visitor "desire paths".

## Today's hero is a stock drei demo running on broken tokens

The current hero is a centered text block over a full-bleed React Three Fiber canvas. The canvas holds one 64×64 sphere using drei's `MeshDistortMaterial`, wrapped in `<Float>`, lit by four lights, inside a 1,500-point `<Stars>` field, with auto-rotating `OrbitControls` ([HeroCanvas.tsx](../src/components/canvas/HeroCanvas.tsx)). That combination is **drei's canonical demo scene**, and the README itself calls it a "blob". The copy follows the same template logic. A "Welcome to my portfolio" kicker is set as an `<h2>` before the `<h1>`, followed by a blue→purple gradient surname, seven tech chips, two pill CTAs and an arrow that bounces forever ([Hero.tsx](../src/components/sections/Hero.tsx)). In light mode the blob cycles through **a full rainbow every ten seconds**, which has nothing to do with the brand palette. Nothing in the hero shows that this person has an app on the App Store, manages a six-person product team, or lifted engagement 32%. Those proof points sit deep in the Experience and Projects sections ([Experience.tsx](../src/components/sections/Experience.tsx), [Projects.tsx](../src/components/sections/Projects.tsx)).

The rendered hero also looks worse than its code suggests:

- **Missing styles.** Compiling `globals.css` with the installed Tailwind 4.1.18 produces **no CSS for `bg-foreground`, `text-background`, `text-muted-foreground`, `text-primary/80` or `to-background`**, because the `@theme` block defines no `--color-*` variables ([globals.css](../src/app/globals.css)). The primary "View Work" button loses its fill and the muted-text hierarchy disappears.
- **Theme split.** `dark:` utilities compile to `prefers-color-scheme` media queries, while next-themes switches a `.dark` class. The canvas and the CSS can disagree about which theme is active.
- **Canvas never stops.** The canvas mounts through `InViewport` with `once` and is never unmounted ([InViewport.tsx](../src/components/canvas/InViewport.tsx)). It runs R3F's default continuous loop at up to 1.75 DPR, with no adaptive quality and no mobile branch. A physical-material shader is never paused, even while the visitor reads later sections next to other live WebGL contexts.
- **Touch capture.** `OrbitControls` sets `touch-action: none` on a full-viewport wrapper, so vertical swipes on phones probably orbit the sphere instead of scrolling.
- **Reduced motion is half-handled.** Reduced-motion users get an empty background because no fallback is passed. They still see every Framer Motion animation, including the infinite bounce, because nothing uses `MotionConfig` or `useReducedMotion`.
- **Delayed LCP.** The `<h1>` wrapper starts at `opacity: 0, scale: 0.9` and reaches full opacity about 1.2 s after hydration. Chromium ignores opacity-0 elements as LCP candidates ([web.dev](https://web.dev/articles/lcp)), so the entrance animation delays the page's most important paint.
- **Likely mobile clipping.** `h-screen`, `overflow-hidden` and a paragraph forced to `h-[60px]` on mobile will probably clip content on short phones. This has not been checked on a device.

The build caches show a second hero. On 27 Oct 2026 the owner built, then removed before committing, a **650svh scroll-scrubbed graduation reel**. It used 120 WebP frames in two resolution tiers (about 14 MB in `out/images/graduation/`), a keyframed virtual camera, annotation cards pinned to optical-flow-tracked points, and seeded confetti. Until the finale's CTAs, the only heading was an `sr-only` `<h1>`. The instinct was right: personal, cinematic, real footage. The placement was wrong. NN/g found that scrolljacking disorients most users and makes long sequences feel broken, and recommends keeping it below the fold and off mobile ([NN/g](https://www.nngroup.com/articles/scrolljacking-101/)). The reel's coarse-to-fine frame loader, Save-Data branch and reduced-motion handling are worth salvaging. Nothing records why it was pulled. The owner should settle that before committing to a new direction.

Two assets survive the audit. The first is the **"PM vs Dev" perspective toggle**, the site's most distinctive mechanic. The hero copy is already split by mode ([PerspectiveProvider.tsx](../src/components/PerspectiveProvider.tsx)), although returning PM-mode visitors see a flash of dev copy because the provider always renders "dev" first. The second is that the content is real: Sama BTU on the App Store, Tariquk with a team of six, Paws Pal Connect's 32% engagement lift with an Android version "coming soon", and the Cosmic Journey Three.js simulation.

Two constraints shape everything else. Every other section (Projects, Skills, Courses, Education, Contact) already renders its own WebGL backdrop in a separate context, so **a 3D-heavy hero cannot stand out from the rest of its own page**. And the site is a static export to GitHub Pages under `/Karam_Portiofolio` with no server runtime, so the hero can only use build-time or client-side data ([next.config.ts](../next.config.ts)).

## The 2026 hero kit is now a default, and this site uses most of it

The clearest evidence of what has become generic is Adrian Krebs's audit of **1,590 Show HN landing pages**. It found 16 repeatable "AI slop" patterns:

- Inter, or one of the same few font pairings (Space Grotesk, Instrument Serif, Geist)
- a centered hero in a generic sans, with a badge above the H1
- "VibeCode Purple", gradients everywhere and large colored glows
- permanent dark mode with grey body text
- shadcn/ui defaults and glassmorphism as giveaways

**22% of pages showed four or more patterns** ([DevelopersDigest](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)). A dataset mined from 3.2M Reddit posts ranks shadcn/Tailwind defaults and the "AI purple" gradient as the top signs of an AI-built site ([GitHub: vibecoded-design-tells](https://github.com/JCarterJohnson/vibecoded-design-tells)).

The current hero scores high on that list: Geist type, a centered headline, an uppercase kicker where the badge would go, a blue→purple gradient, glow-tinted chips, glass pills and shadcn zinc tokens. The audit covered SaaS pages, not designer portfolios, but it is the baseline visitors will compare against. **The redesign has to change things at the token level** (layout symmetry, accent color, type and surfaces), not just swap the 3D object.

| Pattern to avoid | Present in this site? | Status by late 2026 | Evidence |
|---|---|---|---|
| Distorted blob, starfield, auto-rotate | Current hero | A 2024 trend still being recycled; blobs "almost never ship" on flows where conversion matters | [StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8) |
| Centered generic-sans H1, badge above it, purple gradient, glows | Current hero | Top signs of an AI-default page | [DevelopersDigest](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it) |
| Glassmorphism / liquid glass | CV pill, site cards | On creatives' "so over" list; 15–30% FPS drops on real devices; breaks in Safari | [Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/), [Grafit](https://www.grafit.agency/blog/why-you-shouldnt-use-the-liquid-glass-effect-on-your-website-yet) |
| Dithering, ASCII, halftone shaders | No | Peaked; "no longer novel"; one-line components | [Icons8](https://icons8.com/blog/articles/design-trends-for-2027/), [Paper Shaders](https://www.mintlify.com/paper-design/shaders/shaders/overview) |
| Chat-with-my-portfolio hero | An AI assistant overlay already exists | Forkable templates and one-minute generators | [Blink](https://blink.new/p/ai-portfolio-chat-dgywsxw3), [CoderCops](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026) |
| Typewriter role line, particle field, Spline/R3F scene, skill chips | Chips in hero; particle canvases below | Standard template parts | [Naresh-Khatri/3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio), [Strike2Verse PR](https://github.com/Strike2Verse/dev-portfolio-template/pull/6) |
| Explorable 3D world, OS desktop, terminal, game résumé | No | The award-winner baseline, open-sourced and cloned | [Bruno Simon case study](https://www.awwwards.com/brunos-portfolio-case-study.html), [PostHog](https://posthog.com/blog/why-os), [Termfolio](https://solomonneas.dev/projects/termfolio) |
| Physics text, live cursors, time-of-day palettes | No | Marketplace components | [shadcn.io](https://www.shadcn.io/text/falling-text), [Framer Cursor Crowd](https://www.framer.com/marketplace/components/cursor-crowd/), [PortfolioMaxxx](https://www.framer.com/marketplace/templates/portfoliomaxxx/) |
| Long intros, preloaders, scroll-jacked reels | The deleted graduation reel | Users get disoriented; "motion for motion's sake" fatigue | [NN/g](https://www.nngroup.com/articles/scrolljacking-101/), [Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/) |

Dithering shows how fast effects now go stale. Codrops published a real-time ASCII and dithering shader tutorial on 4 Jan 2026 ([Codrops](https://tympanus.net/codrops/2026/01/04/efecto-building-real-time-ascii-and-dithering-effects-with-webgl-shaders/)). By September, a vendor said the dithered look "went viral in 2026", with tutorials "everywhere" ([Effect.Labs](https://effect-labs.com/en/pages/blog/dither-effect-website.html)). Paper Shaders now ships 28 open-source WebGL2 shaders, plus a Framer plugin, and a 2026–2027 trend review already calls dithering "no longer novel". **It went from tutorial to cliché in under a year.** Shader heroes are also becoming an AI commodity: an open-source directory of Claude-built interfaces ships hero sections and GLSL shaders ready to "plug into your AI agent and ship faster" ([GitHub: claude-directory](https://github.com/pulkitxm/claude-directory)). The working rule for 2027–2028: **any effect you can install as a component will look like a template within about a year.** An effect only lasts if it is tied to something a template seller cannot copy.

The forward-looking signals share that property. Award-winning portfolios in 2025–2026 are built by developers: nearly every Awwwards Portfolio Honors winner also won a Developer Award ([Awwwards](https://www.awwwards.com/websites/winner_category_portfolio/)). The new move among them is making **the content itself the material**. Jesper Landberg's PaperDrops demo (Codrops, 19 Oct 2026; read through a search summary) lets the cursor crease the page like paper. It uses his WebGPU library "domgl", which draws DOM elements as planes on one shared canvas. The DOM still handles layout, accessibility and text selection, and the article describes this as "taking Paper shaders off the background" ([Codrops](https://tympanus.net/codrops/?p=124140)). Site of the Year went to Lando Norris's site ([Awwwards](https://www.awwwards.com/annual-awards/winners)), which uses just two colors: acid lime #D2FF00 on near-black #111112 ([Awwwards](https://www.awwwards.com/sites/lando-norris)).

The forecasts are all agency-blog projections, and they converge on a few ideas:

- **"Radical proof" and "proof of personhood".** Polish is now cheap enough that it reads as artificial, so raw, verifiable content builds trust.
- **The end of the static homepage.**
- **"Spatial UI without the headsets"**, built on layered depth and cursor-reactive lighting ([Graticle](https://graticle.com/blog/way-too-early-2027-web-design-predictions/)).

Active Theory's Louis Ansa makes the same point from the studio side: AI gets you 80% of the work, and the human-crafted last 20% is what sets work apart ([Top Interactive Agencies](https://www.topinteractiveagencies.com/digital/agency/leaders/ai-gets-you-to-80-of-the-work-weve-always-been-interested-in-the-magic-of-the-remaining-20-louis-ansa-on-active-theory-fueled-by-curiosity/)). And sites that skipped a machine-readable layer (schema, llms.txt) "fell out of AI Overviews on Google" in 2026 ([StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8)). The research found no primary 2027–2028 forecast from studios such as Lusion, Locomotive or Pentagram, so these signals show a direction rather than settled fact.

## Only concepts built on the owner's own data came back unclaimed

The concept research tested 24 hero ideas against prior art in about 40 searches. It used four ratings:

- **Not found:** no prior art surfaced. This does not prove none exists.
- **Rare:** only experiments, net art or single templates.
- **Done by a few notable sites.**
- **Common.**

The searches could not reach X, Bluesky, CodePen trending or Shadertoy, so "Not found" is weakest for small creative-coding demos posted only on social media. The table below keeps the concepts that survived. Effort figures are judgment for a solo developer, not measurements.

| Concept | Core mechanic | Novelty | Closest prior art | Fit for static GitHub Pages | Verdict |
|---|---|---|---|---|---|
| **Departures board of real releases** (C1) | The hero is a live list of shipped apps and products, and its rows are the navigation | Not found as a hero | Presence widgets: Lanyard's Discord and VS Code status, Spotify "now playing" ([Lanyard](https://github.com/phineas/lanyard)) | Build-time data; fully static | **Lead** |
| Hero that rebuilds itself from its own git history (C4) | A scrubber replays the hero commit by commit | Rare | STRML's scripted self-typing CSS (2015), Lynn Fisher's annual redesigns, git-read ([STRML](https://wwwhatsnew.com/2015/05/16/strml-una-web-que-se-construye-sola/), [web.dev](https://web.dev/community-highlight-lynn-fisher/), [git-read](https://github.com/seanpdoyle/git-read)) | Build-time `git log`; CI needs the full history | Alternate 1 |
| Physics home screen of the real apps (C7) | Icons with mass and springs, a jiggle mode, flick an icon to the dock to open it | Not found for icon physics on the web; the home-screen metaphor is done by a few | PureCode iPhone UI, PostHog OS, the Graviboard jailbreak tweak ([PureCode](https://purecode.ai/community/digitalportfolioiphoneinterface-tailwind-portfolioscreen), [Graviboard](https://www.ithinkdiff.com/graviboard-crazy-tweak-frees-your-iphoneipad-homescreen-icons-from-gravity-cydia/)) | Client-only | Alternate 2 |
| Desire paths (C9) | Anonymized traces from past visitors gradually "wear in" the hero | Rare | NOT FOUND browser extension (2015), Rhizome's overgrowing paths, a Supabase-backed portfolio shield ([Rhizome](https://artbase.rhizome.org/wiki/Document:Q11160), [luccahp1](https://github.com/luccahp1/portfolio)) | Needs an external database | Alternate 3 / later layer |
| "Since you last visited" memory (C14) | Returning visitors see what shipped since their last visit | Rare (net art only) | Net-art works that change with visitors ([Rhizome](https://artbase.rhizome.org/wiki/Document:Q11081)) | localStorage | Layer on the lead |
| Perspective as a diff (C11 variant) | The PM/Dev switch shown as a code-review diff | Not found in diff form; adaptive portfolios done by a few | AI portfolios that adapt to recruiters ([shawnvandaele](https://shawnvandaele.lovable.app/work/shawnvandaele-app-ai-portfolio)) | Deterministic, no LLM needed | Optional layer |
| Visitor-made app icon (C6) | The visitor squishes a squircle into a shareable icon and card | Not found as an icon; the mechanic is done by a few | Supabase Launch Week tickets with per-ticket OG images ([Supabase](https://supabase.com/blog/supabase-beta-update-march-2023)) | Per-visitor OG images need a server | Park |
| Ops console of live app telemetry (C3) | "37 people are using my apps right now" | Not found | Presence widgets | Needs server-side access to analytics | Park |

The rejected ideas share a pattern. The baseline everyone copies is **spectacle about the medium**:

- Bruno Simon's driveable world, now open source under MIT ([Creative Bloq](https://www.creativebloq.com/news/3d-car-portfolio))
- Jesse Zhou's ramen shop and its clones
- Henry Heffernan's 3D-computer portfolio, whose repo has 362 forks ([henryjeff/portfolio-website](https://github.com/henryjeff/portfolio-website))
- Robby Leonardi's 2013 game résumé
- terminal portfolios and OS desktops

Chat-with-my-résumé is saturated. A sponsored 2026 career post says "every developer has a ChatGPT wrapper, a RAG-based Q&A tool" ([CoderCops](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026)), and this site already has an AI assistant overlay. Scroll-morphing 3D phones, GitHub contribution cities, physics text, ASCII heroes, live cursors and time-of-day palettes all exist as tutorials or marketplace components ([HackerNoon](https://hackernoon.com/lang/es/how-to-render-3d-model-in-a-react-js-application), [Git City](https://cdn.jsdelivr.net/gh/srizzon/git-city@main/README.md), [Codrops](https://tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/)).

The open space is **evidence about the person's real output**: how often they ship, how their process unfolded, what they run in production. That suits a mobile developer with dated, linkable releases, and a template cannot fake it.

One spectacle option deserves an honest note. Gaussian splatting became production-grade in 2026. Spark 2.0 streams splats at varying detail levels, with budgets of 500K–2.5M splats per device, and three.js r186 added a splat addon. A volumetric portrait is therefore technically feasible ([World Labs](https://www.worldlabs.ai/blog/spark-2.0)). But no capture of Karam exists, nobody searched for prior art, and it would be one more 3D object on a page already full of them.

## Lead concept: a departures board that flips between engineer and product manager

### What a recruiter sees in the first ten seconds

"Departures" splits the first viewport asymmetrically, which breaks away from the centered-hero default.

One side holds the text:

- the name, as a real `<h1>`
- a role line written like a job title ("Full-stack engineer who also runs product")
- one line of value proposition
- a primary "View work" link and the CV download
- a quiet status line with the city and the date of the last deploy

The other side holds the board: four to six rows on desktop, three on phones. Each row is a real link with fixed columns for product, platform, version or milestone, date and status. **The statuses come from real states.** Sama BTU reads LIVE, with its App Store version ([App Store](https://apps.apple.com/sa/app/sama-btu/id6819293132)). Paws Pal Connect's Android build, which the site lists as "coming soon", becomes BOARDING. A header counts total departures, reusing the hero's existing "10+ products to production" claim.

The board is the proof. The first viewport now answers "should I keep reading?" with dated, clickable facts instead of a list of chips.

Keep the palette tight: near-neutral flaps and one solid accent per perspective instead of a gradient, following the two-color discipline of the year's Site of the Year. If the owner is willing, move the PM accent off purple, which the slop audits single out. Consider a display face for the name with more character than Geist; the board's table-like cells suit a monospace.

### How the perspective toggle becomes the signature motion

Every flap has two faces:

- **Engineering face:** stack, platform, version and release date.
- **Product face:** role, team and outcome, such as "PM · team of 6" for Tariquk or "+32% engagement" for Paws Pal Connect.

Flipping the existing PM/Dev toggle flips the board row by row from one face to the other, and the role line flips with it. The site's most distinctive mechanic becomes the hero's signature animation, and a control that currently sits in the navbar now shows up where visitors look first.

Rows respond to the visitor in three more ways:

- **Hover or focus** briefly flips a row to show the first line of its release notes.
- **Clicking or tapping** a row "boards" it: a same-document View Transition morphs the row into the matching project card further down the page.
- **Returning visitors** see a header that reads "2 departures since your last visit", with those rows marked. This uses a date stored in localStorage, and the first visit works fully without it.

The same release data is also published as JSON-LD and an `llms.txt` entry, so recruiters' AI tools read the same proof a person sees.

### Where the canvas earns its place

The canvas becomes the board's material, built in three tiers that each fall back cleanly to the one before:

| Tier | What it adds | Who gets it |
|---|---|---|
| **0: static HTML board** | Correct text, no motion. A complete hero on its own. | Reduced-motion users, screen readers, Save-Data visitors, weak GPUs |
| **1: CSS flaps** | 3D flaps: each face's halves rotate on `rotateX`, and the letters stay as DOM text | Everyone else |
| **2: material canvas** | One `aria-hidden`, `pointer-events: none` canvas, lined up with the DOM rows, that draws only the physical layer: shadows at the hinge, a sheen across each flap, a slight curl mid-flip, and a soft light that follows the cursor | Capable devices |

Tier 2 applies Landberg's principle: the DOM keeps text, layout and accessibility, and the GPU supplies the material. Its cursor-following light is the kind of lighting Graticle predicts for 2027. Flips are triggered by events, not run on a loop, so **the canvas renders zero frames at rest**. That one property removes the current hero's biggest performance cost and most of its accessibility exposure.

### Why it wins, and where it is weak

Four findings support it:

1. **It is in open space.** The prior-art search found no portfolio hero built from release history. Its nearest relatives are presence widgets.
2. **It fits 2027–2028 better than any visual effect could.** It is "radical proof" in practice, built from content only Karam has.
3. **It serves recruiters, which award-style heroes often fail to do.** Visitors decide whether to stay within roughly 10 seconds ([NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)), 57% of viewing time is spent above the fold ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)), and a recruiter's first look at a résumé averages 7.4 s ([HR Dive](https://www.hrdive.com/news/recruiters-spend-74-seconds-looking-at-your-resume/541582/)). The board puts title, proof and CTA inside that window.
4. **It gives the technology a story.** Ansa argues that "strong storytelling gives the technology a reason to exist."

There are two strong objections. The first is that juries reward worlds and spectacle. But Awwwards gives Usability 30% of the score without defining it ([Awwwards](https://www.awwwards.com/about-evaluation/)), and a copy of a driveable world now reads as derivative. The second is that a radically minimal "anti-hero" would be safer. That version is already built in: it is Tier 0.

The weaknesses are real:

- **Thin store data.** Only one product has a public App Store listing. Most rows must come from hand-curated data backed by links, and the board is only as credible as that data.
- **Contradictions in the content.** The site disagrees with itself on location (Riyadh in Contact, an onsite Damascus role in Experience), on graduation ("2020 – Present" against the reel's class of 2025) and on dates ("© 2027" in the footer). A hero that claims to be proof makes cleaning these up the first deliverable.
- **Going stale.** "Last departure 8 months ago" hurts. Show totals and streaks, render absolute dates, and schedule rebuilds.
- **A familiar retro object.** Rendered as an airport-yellow imitation, the split-flap board would fall into the nostalgia fatigue Creative Boom's respondents describe. Draw it in the site's own palette as a physical material, not a costume.
- **Flashing.** A whole-board flip can cross WCAG's flash threshold (covered in the requirements section).
- **An unverified data source.** The assumption that Apple's public iTunes Lookup endpoint returns version, release notes and date comes from prior knowledge, not from this research. Test it before building on it.

### Three alternates and when to choose them

**Alternate 1: "Rebuild" (rated Rare).** Choose this if the main audience is creative clients who care about process. A scrubber replays the site's own history, from the January 2026 blob (`cf3c8d6`) to today, so the page becomes a live case study of how the owner thinks. Hiring guidance values "a clear story about how they think, what they prioritized" ([CoderCops](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026)). Three conditions apply:

- Snapshots must be curated, because real commit messages like "fixed" and "removed made with ...." are not hero material.
- The workflow needs `fetch-depth: 0`, because `actions/checkout@v4` in the deploy workflow currently makes a shallow clone with only the latest commit ([deploy.yml](../.github/workflows/deploy.yml)).
- It must open on the finished state.

It also works as a "how this was built" control on the lead.

**Alternate 2: physics home screen (rated Not found for icon physics on the web).** Choose this if mobile craft is the whole pitch. It runs on Pointer Events with pointer capture, release velocity and springs, and needs a keyboard-accessible list of links alongside. Its risk is closeness to the OS-desktop baseline, so the physics and the real-app data must carry all the originality. Expect novelty to wear off after the second flick.

**Alternate 3: desire paths (rated Rare).** The most poetic option and the least ready. GitHub Pages has no backend, so it needs Supabase or similar. It starts empty, attracts bots and needs a privacy notice. Seeded with the owner's own traces and heavily downsampled, it would make a good second-year layer.

**Do not restore the graduation reel as the hero.** Its footage could return as a short moment with normal scrolling in the Education section.

## Building it inside the current Next 16 static export

### Fix the foundations first

Without these fixes, the new hero inherits the old one's silent failures:

- **Tokens:** add `--color-background: hsl(var(--background))` and the matching variables to `@theme`.
- **Dark mode:** declare `@custom-variant dark (&:where(.dark, .dark *))` so `dark:` follows the toggle.
- **Reduced motion:** wrap the app in `MotionConfig reducedMotion="user"`.
- **Perspective flash:** add a small inline script that reads `localStorage` before hydration and sets a `data-perspective` attribute on `<html>`. This is the same pattern next-themes uses for the theme class, and it lets CSS show the correct flap face on first paint.
- **Mobile layout:** replace `h-screen overflow-hidden` and the `h-[60px]` paragraph with `min-height: 100svh` and normal flow.
- **CV link:** swap the hard-coded `/Karam_Portiofolio/Cv/CV10.pdf` for `NEXT_PUBLIC_BASE_PATH`.
- **Remove** `OrbitControls`, the blob and the bouncing arrow.

The arrow is a compliance problem, not just a matter of taste. It is motion that starts on its own and runs for more than five seconds alongside other content, which WCAG 2.2.2 says needs a way to pause it ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)).

### Data and DOM layers

The data is produced at build time; no service is needed:

- A script in the empty `scripts/` folder runs as `prebuild`. It fetches the Sama BTU listing once (verify the endpoint first), merges it with a hand-written `src/data/ships.ts` for products without store listings, and writes a typed JSON file that the hero imports.
- A `schedule:` cron trigger on the deploy workflow keeps dates current without a server.
- The hero renders absolute dates in HTML and works out "N days ago" in the browser, which avoids hydration mismatches.

The DOM layer is an ordered list of links. Their final text is in the prerendered HTML at full opacity, and only transforms animate. The animated flap letters are an `aria-hidden` overlay, so screen readers hear each row once. The cells are fixed-width monospace, so the two faces can differ in length without shifting the layout; the board cannot cause layout shift by design.

Recent browser features support this approach:

- **CSS scroll-driven animations** became on by default in Firefox 159 on 27 Oct 2026, so all three browser engines now support them ([MDN](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159)). Rows can "depart" as the hero scrolls away, reacting to the scroll rather than taking it over.
- **Same-document View Transitions** have been Baseline since Firefox 144 ([web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)).
- **`sibling-index()`** has been Baseline since August 2026, which allows the row stagger in pure CSS ([web.dev](https://web.dev/blog/web-platform-08-2026)).

Wrap each of these in `@supports`. Keep Motion v12, which is already installed, for the toggle's small animations, and use `LazyMotion` with `m` to cut the initial component cost from about 34 KB to about 4.6 KB ([motion.dev](https://motion.dev/docs/react-reduce-bundle-size)).

### Choosing a renderer for the Tier 2 canvas

This is the main technical decision:

| Path | Stack | Upside | Risk |
|---|---|---|---|
| Safe | three r182 `WebGLRenderer`, GLSL `ShaderMaterial`, R3F 9.5 | No upgrade; matches the other five canvases | The shader code will need porting later |
| **Forward (recommended)** | `WebGPURenderer` from `three/webgpu`, with TSL materials, on R3F 9.5, for the hero canvas only | One shader definition compiles to both WGSL and GLSL, with automatic WebGL2 fallback; ready for 2027–2028 | How R3F v9 sets up a custom renderer asynchronously was not verified, so build a quick prototype first |
| Not yet | R3F v10 alpha | A `<Canvas>` built for WebGPU first, plus `@react-three/tsl` hooks | Still alpha; drei support for fiber@^10 is pending |

Three facts support the forward path:

- three r182, which is already installed, ships the `three/webgpu` and `three/tsl` entry points (they arrived in r171).
- TSL compiles one shader definition to either backend, and r184 made these TSL materials run on `WebGLRenderer` too ([Utsubo](https://www.utsubo.com/blog/threejs-2026-what-changed)).
- WebGPU is on by default in Chrome and Edge desktop, in Safari 26 on every Apple platform including iOS, and in Firefox on Windows and macOS. Support on Linux, Firefox Android and some Android GPUs is still partial ([gpuweb](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)).

Keep WebGPU limited to the hero, because **`WebGPURenderer` cannot compile GLSL**: a `ShaderMaterial` renders blank ([R3F docs](https://r3f.docs.pmnd.rs/next/webgpu/overview)), and the other sections use drei materials that modify GLSL shaders. Upgrading to r186 is optional. It brings real breaking changes (cube render targets, premultiplied alpha, removed TSL exports) that affect all six canvases, so retest the rest of the page if you upgrade.

A scene this small does not strictly need WebGPU. The reason to choose it is that three.js is heading there; Bruno Simon rebuilt his portfolio in TSL partly as practice ([Awwwards](https://www.awwwards.com/brunos-portfolio-case-study.html)).

### Loading and running the canvas

Loading follows the pattern from the performance research:

1. **Gate.** A small client component decides whether the canvas loads at all. It skips the canvas when `prefers-reduced-motion` or Save-Data is set, or when detect-gpu reports tier 0. Treat GPUs that detect-gpu cannot match with caution, because its benchmark data stopped updating in December 2025 ([detect-gpu](https://cdn.jsdelivr.net/npm/@pmndrs/detect-gpu@6.0.15/README.md)).
2. **Defer.** When the gate allows it, wait for `window.load` and then `requestIdleCallback` (with a `setTimeout` fallback) before a `next/dynamic` import with `ssr: false` ([Next.js](https://nextjs.org/docs/app/guides/lazy-loading)).
3. **Reveal.** Fade the canvas in only after its first frame has rendered.
4. **Render on demand.** Use `frameloop="demand"` and call `invalidate()` on flips and pointer moves ([R3F](https://r3f.docs.pmnd.rs/advanced/scaling-performance)).
5. **Pause when hidden.** Remove `once` from `InViewport` so the hero unmounts or pauses when it is off-screen, and on `visibilitychange`.
6. **Touch.** On touch screens, drop the cursor light and keep `touch-action: pan-y`.

Plan on roughly two to three weeks in total for the foundations, the data, the DOM board and the canvas tier. That figure is a judgment, not a measurement.

## Requirements: proof by 2.5 seconds, zero frames at rest, no 3 Hz flicker

### Content and timing

The attention data sets the order:

- Name and role are visible as HTML text by first contentful paint.
- The value proposition, primary CTA and CV link are visible by LCP.
- The board's proof sits inside the first viewport.
- No preloader goes in front of any of it.

Any headline animation finishes within NN/g's one-second limit for keeping the user's flow of thought ([NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/)), and it animates transforms, not opacity. A `<canvas>` is never an LCP candidate, and full-viewport and opacity-0 elements are excluded ([web.dev](https://web.dev/articles/lcp)). The hero's LCP will therefore be the headline or the board text, so that text has to be painted immediately. A 21st.dev guide from August 2026 says a hero should convey "name, discipline, and the next action, within a second", and that a slow cinematic load "says more about judgement than the case study does" ([21st.dev](https://21st.dev/blog/react-portfolio-site-components)).

### Performance budgets

The official Core Web Vitals "good" limits have not changed since INP replaced FID in March 2024: LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1, measured at the 75th percentile of real visits, separately for mobile and desktop ([web.dev](https://web.dev/articles/vitals)). The targets below leave a margin under those limits. They are the research team's proposals, not standards.

| Item | Target | Reference |
|---|---|---|
| LCP, 75th percentile, mobile | ≤2.0 s | ≤2.5 s is "good" ([web.dev](https://web.dev/articles/lcp)) |
| INP, 75th percentile | ≤150 ms | ≤200 ms is "good"; hover and scroll are not counted ([web.dev](https://web.dev/articles/inp)) |
| CLS | 0 when the board flips or the canvas mounts | ≤0.1 is "good" |
| Initial JS before the canvas | ≤150 KB gzipped | About 300–350 KiB total for a typical (75th-percentile) device worldwide ([Russell](https://infrequently.org/2022/12/)) |
| Deferred canvas chunk | ≤250–300 KB gzipped, capable devices only | Measure with a bundle analyzer |
| Frames rendered at rest | 0 | `frameloop="demand"` |
| Frame time during flips | ≤16.7 ms; reduce quality below 30 fps | detect-gpu tiers 2 and 3 |
| DPR | 1–2 on desktop, ≤1.5 on mobile, adaptive | `PerformanceMonitor` |
| Draw calls | ≤100 | R3F: "a few hundred or less" |

### Accessibility

The standard to meet is WCAG 2.2 AA. WCAG 3.0 is still a Working Draft, and the W3C says it "is inappropriate to cite" for conformance ([W3C](https://www.w3.org/TR/2026/WD-wcag-3.0-20260303/)); a Candidate Recommendation is expected no earlier than Q4 2027 ([AbilityNet](https://abilitynet.org.uk/resources/digital-accessibility/what-expect-wcag-30-web-content-accessibility-guidelines)).

**Flashing is the risk specific to this concept.** A split-flap flip is a burst of light-dark reversals. Success criterion 2.3.1 fails content that flashes more than three times in any one second over a combined area larger than about 341×256 px at 1024×768 ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)). A whole board flipping high-contrast faces quickly can cross that line. To stay under it:

- Keep the two faces close in brightness.
- Stagger the rows so only a small area flips at once.
- Keep each region below three reversals per second.
- Check a screen recording with PEAT, a free photosensitivity analysis tool.

For the other criteria:

- **2.2.2 (pause, stop, hide).** The cleanest design never auto-cycles: one settle of under a second on load, and every other flip triggered by the user. If any ambient motion lasts past five seconds, add a visible, keyboard-operable pause button (`<button aria-pressed>`).
- **Reduced motion.** Flips become crossfades and the cursor light stops. Crossfades are allowed because 2.3.3 does not count color and opacity changes as "motion animation" ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)).
- **Contrast.** Solid flap faces make contrast controllable, unlike today's text over a moving blob. Still check 4.5:1 against the brightest frame of the sheen.
- **Focus and targets.** Rows need a visible focus indicator at 3:1 contrast and a minimum target of 24×24 px ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)).
- **Hover.** Any information shown on hover must also be available on focus and tap.
- **Transparency.** `prefers-reduced-transparency` is not supported in Safari ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency)), so text must stay legible without it.

### Testing

Testing should match how Google judges the site: real-user data at the 75th percentile, by device class ([web.dev](https://web.dev/articles/vitals)).

- **On every PR:** run Lighthouse in mobile mode and a DevTools performance trace with the CPU slowed 4–6×. Confirm that the LCP element is hero text, that no long task over 50 ms overlaps the first input, and that CLS stays at zero through a perspective flip.
- **On real devices:** flip the board for 60 seconds on a mid-range Android phone that is two to three years old and on an iPhone, and check for heat. Forum reports describe "simple" three.js scenes spinning laptop fans to 6,800 rpm ([three.js forum](https://discourse.threejs.org/t/macbook-cpu-going-warpspeed-while-windows-pc-does-not-even-notice/28434)).
- **Accessibility:** navigate with the keyboard only, do a screen-reader pass, and turn on the OS reduced-motion setting to confirm no animation loop starts.
- **In production:** send a `web-vitals` beacon that records how often the GPU gate fell back.

No rigorous study of how people read developer portfolios exists; the attention figures come from research on general web pages and résumés. Watching real recruiters use the site would be the best evidence available.

## Conclusion

The research shifts where novelty comes from: away from rendering technique and toward where the content comes from. WebGPU, TSL and drop-in shader libraries are doing to visual spectacle what AI did to polish. They make it cheap, and so generic within about a year. What stays scarce in 2027–2028 is evidence that only one person could put on the page. That reverses the usual order of work. Accurate content and a build-time data pipeline become the hard creative problem. The canvas becomes a finishing material, judged by how little it renders when nobody is touching it. The same choice that makes "Departures" original, a hero made of real dated releases, also produces its performance, accessibility and recruiter benefits. That rarely happens, and it is the strongest reason to choose it over a more visually ambitious world.

Two decisions belong to the owner before any code is written. The first is whether the graduation reel was rejected or only set aside; the answer shows how much cinematic personality the owner wants on the page. The second is whether the site should become bilingual. The site already targets Arabic-speaking markets (it lists Riyadh and Damascus), and Tariquk | طريقك already uses both scripts, so a board that flips between Arabic and English as well as between engineer and product manager is a plausible extension. No research checked its prior art or its right-to-left implications, so treat it as an open lead, not a finding.
