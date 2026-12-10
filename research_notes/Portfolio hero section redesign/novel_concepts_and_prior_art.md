# Novel Hero Concepts for a Mobile-App Developer Portfolio, with Prior-Art and Novelty Checks

Research date: 2026-10-28. Method: about 40 web searches and fetches (WebSearch summaries plus direct fetches of GitHub and portfolio pages). Novelty ratings use four levels: **Not found** (I found no prior art in my searches; this does not prove none exists), **Rare** (only experiments, net art, demos or single templates), **Done by a few notable sites**, and **Common**. Concept IDs (C1–C24) and baseline IDs (B1–B13) are shared across sections so the writer can cross-reference them.

Caveat on method: the search tool returns model-written summaries of result pages. Where a claim rests only on a summary and the page was not opened, I say so. X/Twitter, Bluesky, CodePen trending and Shadertoy could not be searched directly (see Gaps), so "not found" ratings are weaker for small creative-coding demos posted only on social media.

---

## Q1. For each concept: what is the core idea, what interaction does it create, why would recruiters and clients remember it, and what is the prior art?

### Takeaway
Most "bold" hero ideas already exist, usually as Framer marketplace components or open-source templates. That covers live cursors, time-of-day heroes, physics text, ASCII and terminal heroes, OS desktops, chat-with-my-résumé bots, GitHub skylines and 3D phone heroes. The open space is in **using the developer's real shipped-app data, the site's own build history, and asynchronous traces left by visitors**. None of the searches found a portfolio hero built from a developer's App Store release history, live app telemetry, or a scrubbable replay of the site's own commits.

### Cited Findings (prior art, grouped by concept)

#### C1. "Release Train": the hero is a live departures board of the developer's real app releases (versions, dates, release notes)
- Adjacent live-data portfolio widgets are common. Lanyard exposes a developer's live Discord presence as an API and WebSocket and is used on personal sites to show Spotify listening — [phineas/lanyard](https://github.com/phineas/lanyard); [dev.to: adding Discord status to a website](https://www.dev.to/posandu/adding-your-discord-status-to-a-website-44lg)
- Lanyard's activity payload can include "Visual Studio Code" alongside Spotify, so "currently coding" presence is already a known widget — [CesiumLabs/lanyard-graphql](https://github.com/CesiumLabs/lanyard-graphql)
- A "now playing" Spotify widget for a React portfolio is a published tutorial pattern — [dev.to: Now Playing Spotify widget](https://dev.to/jefino9488/how-i-built-a-now-playing-spotify-widget-for-my-react-portfolio-kbd)
- No search result showed a portfolio hero built from App Store or Play Store release history. Searches for live coding activity, GitHub-driven heroes and live data returned only GitHub, Discord, Spotify or WakaTime-style widgets.

#### C2. Contribution history grown into a city or terrain
- GitHub's own "Skyline" turned a year of contributions into a 3D model (2021) — [GitHub on DEV: Get your 2021 year of contributions in 3D](https://dev.to/github/get-your-github-2021-year-of-contributions-in-3d-30pk)
- "Git City" (srizzon) turns each GitHub profile into a pixel-art building, with height tied to contributions and width to repo count, plus free flight. It is built with Next.js 15, React Three Fiber and Supabase — [Git City README](https://cdn.jsdelivr.net/gh/srizzon/git-city@main/README.md); [Duke DDMC, Apr 2026](https://sites.duke.edu/ddmc/2026/04/13/we-built-this-github-city-on-rock-and-roll/)
- "GitCity" renders contribution history as an isometric 3D skyline with a driveable mode and six themes — [chatgate.ai GitCity writeup](https://chatgate.ai/fr/post/gitcity)
- "GithubCity" (honzaap) is an open-source Three.js generator of a city from a contribution graph, with about 1,077 stars per the summary — [awesome.ecosyste.ms](https://awesome.ecosyste.ms/projects/1049621)

#### C3. "Ops console": the hero shows live, anonymized telemetry from the developer's shipped apps (active users right now, crash-free rate, latest review)
- No portfolio example found. The nearest are the presence widgets above (C1) and GitHub visualizations (C2).

#### C4. "Watch this hero being built": the hero replays or scrubs the site's own git history, rebuilding itself commit by commit
- STRML.net (Samuel Reed) "codes itself" live. CSS is typed out with narration, with pause and skip controls. It was covered as early as May 2015 — [WWWhatsnew, 2015](https://wwwhatsnew.com/2015/05/16/strml-una-web-que-se-construye-sola/); [Think Big](https://blogthinkbig.com/aprender-crear-webs-una-web-se-va-creando-directo-ante-ti). The typing is scripted, not drawn from real history.
- Lynn Fisher has rebuilt her site every year for about a decade, always from a blank CSS file, and keeps per-year archives — [web.dev community highlight](https://web.dev/community-highlight-lynn-fisher/); [Adobe XD interview](https://xd.adobe.com/ideas/perspectives/interviews/lynn-fishers-annual-portfolio-redesign-skills-sharp); [2023 archive](https://lynnandtonic.com/archive/2023/about)
- Tools exist but are not used as heroes. git-read generates a website from a repo's history, with commits and diffs — [seanpdoyle/git-read](https://github.com/seanpdoyle/git-read). Gizual visualizes git repos in the browser with WebAssembly — [GLT24 talk](https://api.media.ccc.de/v/glt24-423-gizual-browser-based-git-repository-visualisation-with-webassembly-and-web-workers). Gource draws repos as animated trees on the desktop — [Gource man page](https://www.mankier.com/package/gource). git-history is a web viewer for a file's history — [dev.to: git-history](https://dev.to/nickytonline/git-history-20nh)
- My search found no live site whose homepage visualizes its own source history.

#### C5. "Developer-state mirror": the hero reflects the owner's real state (local time, awake or asleep, what is building or shipping now)
- Time-of-day portfolio heroes already sell as templates. PortfolioMaxxx changes dawn, midday, evening and night palettes and greetings from the visitor's clock — [Framer: PortfolioMaxxx](https://www.framer.com/marketplace/templates/portfoliomaxxx/). TimeBased Background swaps hero images by visitor time — [Framer: TimeBased Background](https://www.framer.com/marketplace/components/timebasedbg/)
- Lanyard and Spotify presence (see C1) cover "what I'm doing now" as a widget.
- Bruno Simon's folio-2025 has day and year cycles and weather (wind, rain, snow, lightning, fog) inside its 3D world — [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025)

#### C6. "Visitor-forged app icon": the visitor shapes an icon, which becomes their personal shareable card or home-screen icon
- Supabase Launch Week tickets are personalized, shareable tickets. Each one gets its own Open Graph image from an Edge Function, sharing turns the ticket "golden" in real time, and a ticket wall shows everyone's tickets. The system dates to Launch Week 5, and Launch Week 7 experimented with Midjourney-generated art — [Supabase Beta March 2023](https://supabase.com/blog/supabase-beta-update-march-2023); [Launch Week 5 Community Day](https://supabase.com/blog/launch-week-5-community-day); [plushcap summary of "Designing with AI"](https://plushcap.com/analysis/supabase/supabase-designing-with-ai-midjourney)
- No portfolio example found where the visitor's artifact is an app icon or home-screen icon.

#### C7. Home screen with real icon physics and "jiggle mode", where icons are the developer's shipped apps
- An iPhone-screen portfolio component with app icons for Resume, Projects and About, plus a dock, exists on PureCode — [PureCode iPhone portfolio interface](https://purecode.ai/community/digitalportfolioiphoneinterface-tailwind-portfolioscreen)
- Desktop-OS portfolios are a template genre. Framer CentralOS uses draggable icons that open windows — [Framer CentralOS](https://www.framer.com/community/marketplace/templates/centralos/). Vintage OS is a retro desktop with Pong — [Framer Vintage OS](https://www.framer.com/marketplace/templates/vintage-os/). Bolt published a tutorial for a macOS-style portfolio (Dec 2025) — [Bolt](https://bolt.new/blog/bolt-rebuilds-macos-style-portfolio-website)
- PostHog rebuilt its marketing site as an OS in 2025, with window snapping, keyboard shortcuts and a bookmark app, to fix tab overload — [PostHog: Why our website looks like an operating system](https://posthog.com/blog/why-os)
- Physics on home-screen icons exists natively. The "Graviboard" Cydia tweak freed iOS icons from the grid with gravity, touch and tilt — [iThinkDiff](https://www.ithinkdiff.com/graviboard-crazy-tweak-frees-your-iphoneipad-homescreen-icons-from-gravity-cydia/). A web drag-and-throw physics demo with accelerometer support exists, but it uses blocks, not icons — [Zachstronaut lab demo](https://www.zachstronaut.com/lab/3d-css3-physics/demo-accelerometer.html)
- No web portfolio with physics-driven app icons and jiggle mode was found. The search summary said: "I didn't find existing code for the jiggle animation itself."

#### C8. A 3D phone that morphs into case studies on scroll
- A tutorial renders an iPhone 13 Pro Max model in React Three Fiber plus Drei, with GSAP scroll animation — [HackerNoon](https://hackernoon.com/lang/es/how-to-render-3d-model-in-a-react-js-application)
- A Builder.io guide covers scroll-scrubbed WebGL hero models — [Builder.io: WebGL scroll animation](https://www.builder.io/blog/webgl-scroll-animation)
- Several GitHub portfolio templates ship 3D hero models with scroll-driven cameras (for example [syedahmedullah14/My-Portfolio](https://github.com/syedahmedullah14/My-Portfolio) and [salahbm/3d-web-portfolio](https://github.com/salahbm/3d-web-portfolio))

#### C9. "Desire paths": asynchronous ghost traces, where past visitors' paths and touches persist and wear the hero over time
- "NOT FOUND", a 2015 net-art Chrome extension, replayed saved cursor movements from past users at random times — [Chrome Web Store listing](https://chrome.google.com/webstore/detail/not-found/deigneohddgilekagppfbninocicdjhp)
- A Rhizome ArtBase work's "paths become more overgrown the less they are chosen, and become more built up the more they are chosen" — [Rhizome ArtBase Q11160](https://artbase.rhizome.org/wiki/Document:Q11160). A related ArtBase piece shows images that keep changing from visitor data — [Rhizome ArtBase Q11081](https://artbase.rhizome.org/wiki/Document:Q11081)
- A portfolio built as a blacksmith's workshop has a shield where visitors leave a mark, stored in Supabase and shown to everyone (attribution per search summary) — [luccahp1/portfolio](https://github.com/luccahp1/portfolio)
- Shared drawing walls exist as plugins: [Memora Board (WordPress)](https://wordpress.org/plugins/memora-board/), [Drupal Scribble](https://www.drupal.org/project/scribble), and [Framer Visitor Sign Wall](https://www.framer.com/community/marketplace/components/visitor-sign-wall/) (localStorage only)

#### C10. Live multiplayer presence (cursors, shared canvas)
- Off-the-shelf components exist. Framer Cursor Crowd needs a free Cloudflare relay, rooms hold 10 visitors by default, and touch devices "stay silent" — [Framer Cursor Crowd](https://www.framer.com/marketplace/components/cursor-crowd/). Framer Live Cursor runs on a shared public Supabase instance — [Framer Live Cursor](https://www.framer.com/marketplace/components/live-cursor/). Cord LiveCursors is a React component — [Cord docs](https://docs.comment.workcanvas.com/components/cord-live-cursors). Upstash has a Next.js tutorial — [Upstash realtime cursors](https://upstash.com/blog/realtime-cursors-next-16)
- Viral precedent: One Million Checkboxes (June 2024, Nolen Royalty). It was built in two days and drew more than 650 million check actions before shutting down two weeks later, with bots a major issue. A successor, One Million Chessboards, followed in 2025 — [Wikipedia](https://en.wikipedia.org/wiki/One_Million_Checkboxes); [Mozilla blog interview](https://blog.mozilla.org/en/internet-culture/eieio-games-nolen-royalty/)

#### C11. Intent-reshaped page: the site restructures for a recruiter, client or developer
- A designer's portfolio claims it "rewrites itself for the recruiter, collaborator or peer" who visits (self-promotional; unverified) — [shawnvandaele.lovable.app](https://shawnvandaele.lovable.app/work/shawnvandaele-app-ai-portfolio)
- A developer describes an AI layer that adapts by company and role, plus a Gemini "profile matcher" that scores visitor fit — [Peerlist: Fahim Montasir](https://peerlist.io/fahimsium/articles/i-built-an-aipowered-portfolio-heres-what-nobody-tells-you-a)
- A hackathon project (Flowly) builds landing-page modules by visitor role (CEO, CTO, CMO, CFO) as structured UI schemas, using Next.js and CopilotKit — [AI Tinkerers Generative UI Hackathon entry](https://seattle.aitinkerers.org/hackathons/h_xLdCApQ9Tu0/entries/ht_Vv7a2pDMkn4)
- Google Research frames "generative UI" as a model generating an entire user experience, tested in the Gemini app's "dynamic view" — [Google Research blog](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/) (read through an aggregator summary)
- A commercial product, "Persona", claims real-time per-user interface adaptation — [Product Hunt: Persona](https://www.producthunt.com/products/persona-11/reviews)

#### C12. "Chat with my portfolio" AI agent
- Published how-tos cover a Next.js RAG "chat with my resume" bot — [dev.to](https://dev.to/okasputra/stop-sending-static-resumes-how-i-built-a-chat-with-my-resume-bot-nextjs-rag-4kdm), an n8n plus Pinecone plus Claude portfolio assistant that emails your CV — [GrowwStacks](https://growwstacks.com/workflows/turn-your-portfolio-into-an-ai-assistant-with-openai-claude-pinecone-and-gmail), and a Streamlit plus LlamaIndex bio bot — [Streamlit blog](https://blog.streamlit.io/land-your-dream-job-build-your-portfolio-with-streamlit)
- Hosted products also exist: [Prezumi on Product Hunt](https://www.producthunt.com/posts/prezumi-4) and [ResumeChat (Trustpilot)](https://ch.trustpilot.com/review/resumechat.ai)
- A 2026 career post says "every developer has a ChatGPT wrapper, a RAG-based Q&A tool" (sponsored content) — [CoderCops blog](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026)

#### C13. "Sketch-to-app": the visitor draws an app screen and it becomes a working mini-app inside the hero's phone frame
- tldraw "Make Real" turns a drawn UI into a working HTML, CSS and JS site with a vision model. It launched after GPT-4 with Vision and required the user's own OpenAI key — [tldraw blog: Make Real, the story so far](https://tldraw.dev/blog/make-real-the-story-so-far)
- No portfolio-hero use found. The summary noted results "only cover the creator-side workflow."

#### C14. "Memory and aging": the site remembers returning visitors and/or ages over its lifetime
- Net-art precedents: The Multi-Cultural Recycler deletes the oldest image whenever a new one is posted — [Werkleitz](https://werkleitz.de/en/werke-veranstaltungen/the-multi-cultural-recycler); see also the Rhizome visitor-evolving works under C9.
- The search summary said: "I didn't find a project that explicitly remembers a returning visitor and alters the site for that person."

#### C15. Environment-state hero (visitor's weather, time, or the server's own energy state)
- Time-of-day templates exist (see C5). A live-weather hero widget exists for local businesses, not portfolios — [CI Web Group](https://ciwebgroup.com/build/live-weather-hero-widget). A time-and-weather display component also exists — [Framer Time & Weather](https://www.framer.com/marketplace/components/time-weather/)
- Low-tech Magazine's solar-powered site changes background color with battery voltage (yellow above 13V, blue as it drains) and goes offline below 12V. It reported 95.26% uptime from Dec 2018 to Nov 2019 — [Low-tech Magazine: Power supply](https://www.lowtechmagazine.com/power.html); [New Atlas](https://newatlas.com/solar-powered-website/56517)

#### C16. The hero as a game or puzzle that unlocks content
- Robby Leonardi's game résumé is Mario-like, with levels navigated by mouse or keyboard. A 2024 academic paper treats it as the canonical 2013 game résumé — [HC Magazine](https://www.hcamag.com/ca/archived/cool-cv-you-need-to-play-with-now/121644); [Play My Resume paper](https://core.ac.uk/works/289544147)
- Bruno Simon's driving portfolio (see B1). The puzzle-gated portfolio search found nothing relevant, only itch.io puzzle games used as portfolio pieces — [Puzzle Portfolio, itch.io](https://grimnek.itch.io/puzzle-portfolio)

#### C17. Camera or gesture mirror (webcam hand tracking)
- "Folded Minds", a Framer portfolio, uses MediaPipe hand tracking. A fist folds an origami face and an open hand unfolds it, with a draggable webcam panel. Camera permission is required — Framer community listing (exact URL among the Framer results is unconfirmed; likely [framer.com/@heyyashwant](https://www.framer.com/@heyyashwant/))
- Libraries: Handible (MediaPipe plus Three.js, pinch helpers) — [npm handible](https://npmjs.com/package/handible). say-hi (MediaPipe hand-framing gesture, no backend) — [ngxtm/say-hi](https://awesome.ecosyste.ms/projects/github.com%2Fngxtm%2Fsay-hi)

#### C18. Sound-reactive or instrument hero
- Piago is a Framer two-octave live-synth hero component pitched for portfolios — [Framer Piago](https://www.framer.com/marketplace/components/piago/). Synth Universe is a browser synth with audio-reactive visuals — [Val Town](https://www.val.town/x/agg/synth-universe). There is also a Webflow Tone.js keyboard cloneable — [Webflow](https://webflow.com/made-in-webflow/website/synth-sounds-with-keyboard)
- Codrops ran a portfolio case study titled "When a Website Becomes a Melody: Inside Maria Vasilyeva's Portfolio" (listing only; hero details in the summary were low-confidence) — [Codrops portfolio tag](https://tympanus.net/codrops/tag/portfolio)

#### C19. Physically simulated typography
- These are commodity components: Framer Text Pile Scatter (Matter.js) — [Framer](https://www.framer.com/marketplace/components/text-pile-scatter/); Shadcn.io Falling Text, "for chaotic hero sections" — [shadcn.io](https://www.shadcn.io/text/falling-text); Framer TextGravity — [Framer](https://www.framer.com/marketplace/components/textgravity/); a DIY Matter.js tutorial — [dev.to Thormeier](https://dev.to/thormeier/throwing-around-text-kinetic-typography-part-2-it-defies-gravity-itself-thanks-to-matterjs-239e)

#### C20. ASCII or terminal-native hero
- Terminal portfolios include a Show HN post on a terminal-style portfolio — [HN thread](https://hn.nuxt.dev/item/47205127), CmdFolio — [GitHub](https://github.com/Sigmakib2/CmdFolio), Termfolio (xterm.js plus React, Jan 2026) — [solomonneas.dev](https://solomonneas.dev/projects/termfolio), and a Peerlist Vue terminal portfolio — [Peerlist](https://peerlist.io/xqsit94/project/terminal-portfolio)
- ASCII heroes include a Codrops shape-aware GPU ASCII renderer (Sept 2026) — [Codrops](https://tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/), an R3F ASCII hero guide — [Medium](https://medium.com/@egorshesternin/how-to-add-a-cool-ascii-animated-hero-section-to-your-website-step-by-step-guide-d4070e45e2c8), the built-in Three.js AsciiEffect — [threejs.org](https://threejs.org/docs/pages/AsciiEffect.html), and a paid Framer ASCII component — [Framer](https://www.framer.com/marketplace/components/animated-ascii-text)

#### C21. Spatial or visionOS-style depth hero
- visionOS 26 "spatial scenes" add depth to photos as the viewer moves their head, and work in Safari — [MacStories visionOS 26 overview](https://www.macstories.net/news/visionos-26-the-macstories-overview/)
- A "visionOS Spatial Style" generator skill exists for glassmorphism UIs, which suggests the look is commoditized — [MockFlow](https://mockflow.com/skills/visionos-spatial-style). A developer recreated the spatial-photo look on the web with a CSS blur vignette but no depth — [lachlanjc/edu](https://github.com/lachlanjc/edu/blob/glitch/sheets/2024-02-15_shm_week_3_draggable.mdx)

#### C22. "Anti-hero": radically minimal or text-only
- A 21st.dev guide (Aug 2026) argues a hero should convey "name, discipline, and the next action, within a second." It says a six-second full-screen-video load "says more about judgement than the case study does" — [21st.dev](https://21st.dev/blog/react-portfolio-site-components)
- I did not run a dedicated prior-art search for minimal portfolios (see Gaps).

#### C23. "The site watches you back": a narrator describes the visitor's behavior and browser
- clickclickclick.click (VPRO plus Moniker, Nov 2016) narrates your cursor speed, browser and clicks in a sarcastic voice, awards "achievements", and begs you not to leave — [It's Nice That](https://www.itsnicethat.com/news/moniker-vpro-clickclickclick-browser-game-181116); [The Next Web](https://thenextweb.com/news/click-web-experiment); [Inverse](https://inverse.com/article/24020-clickclickclick-website-information-advertising)

#### C24. "Visitor-authored evolution": visitors request a change, an AI agent opens a real PR on the portfolio repo, and the hero shows merged requests
- No prior art found in my searches. The closest are tldraw Make Real (C13) and generative-UI work (C11).

### Inferences (concept cards: core idea, interaction, memorability, novelty rating, fresh twist)

The ratings below combine the cited findings with judgment. "Not found" means my searches returned nothing, not that nothing exists.

**C1. Release Train.** *Idea:* The hero is a split-flap departures board (or a living changelog) driven by the developer's real App Store and Play Store data: app name, current version, release date and the first line of the release notes. "Departing" means the next release in TestFlight. *Interaction:* Clicking a row "boards" that app, so the board flips into its case study. *Memorable because:* it proves shipping cadence with verifiable real data. A recruiter sees "v4.2.1, shipped 9 days ago" instead of adjectives. *Novelty:* **Not found** as a portfolio hero. Its commodity cousins (Discord, Spotify and VS Code presence) are common. *Twist that keeps it original:* use release data, not activity data, and make it the navigation itself. *Feasibility note:* Apple's public iTunes Lookup endpoint can return version, release notes and release date. That comes from prior knowledge and was not verified in this session.

**C2. Grown city or terrain.** *Novelty:* **Common** (GitHub Skyline 2021, Git City 2026, GitCity, GithubCity). *Possible twist:* grow terrain from shipped-app milestones (launches, version bumps, ratings) instead of commits. Even so, it reads as derivative of Skyline. Not recommended as the core idea.

**C3. Ops console.** *Idea:* the hero is a calm, real-time "mission control" for the developer's apps: "37 people are using my apps right now · 99.8% crash-free this week · latest review: '…'". *Memorable because:* clients see production ownership, not just UI skill. *Novelty:* **Not found.** *Risks:* needs server-side access to analytics or crash APIs, low numbers can look weak, and it raises user-privacy questions. Aggregate and anonymize, and degrade gracefully to "last 30 days."

**C4. Watch this hero being built.** *Idea:* at build time, the Next.js site reads its own `git log`. The hero offers a scrubber that rebuilds the hero commit by commit: layout, tokens, then motion. The site becomes a living case study of the developer's process. *Memorable because:* it shows how the developer thinks, which a 2026 hiring guide says stands out over decorative AI (see Q3). *Novelty:* **Rare.** STRML (2015) did scripted self-typing CSS, Lynn Fisher keeps yearly archives, and git-history tools exist, but I found no hero that replays its own real repository history. *Twist:* real commits, real messages, and "scrub to any point in time" instead of a scripted typing animation.

**C5. Developer-state mirror.** *Idea:* the hero reflects the owner's real state: their timezone and daylight, "currently building X", "last deployed 3h ago", "asleep, replies tomorrow". *Novelty:* **Done by a few / common as parts** (time-of-day templates, Lanyard, Bruno's in-world day cycle). The unified "state of the developer" scene is less common, but the parts are recognizable. Best as a layer on another concept.

**C6. Visitor-forged app icon.** *Idea:* the visitor squishes, tints and stamps a jelly-physics squircle. It "compiles" into their own app icon plus a share card (OG image) and appears on a shared "App Library" wall. *Memorable because:* it ties directly to an app-developer identity and leaves the visitor with a souvenir. *Novelty:* **Done by a few notable sites** for the general mechanic (Supabase Launch Week tickets with OG images and a ticket wall). **Not found** for the icon or home-screen form in portfolios. *Twist:* the artifact is an app icon in the developer's craft language, not a ticket.

**C7. Physics home screen.** *Idea:* the hero is a phone home screen whose icons are the developer's actual shipped apps, with real mass and spring physics. Long-press enters jiggle mode, flicking throws an icon, and dropping it on the dock opens its case study. Tilting a phone (DeviceOrientation) makes icons slide. *Novelty:* **Done by a few** for the static home-screen and OS metaphor (PureCode iPhone UI; CentralOS, Vintage OS and PostHog desktops; Henry Heffernan's inner OS). **Not found** for web icon physics with jiggle mode; the only precedent is native and jailbroken (Graviboard). *Risk:* the metaphor is familiar, so the physics and real-app data must carry the originality.

**C8. Morphing 3D phone.** *Novelty:* **Common** (tutorials and templates in R3F plus GSAP). Avoid it as the core concept.

**C9. Desire paths (asynchronous visitor traces).** *Idea:* each visit leaves a sparse, anonymized trace, such as a path, a dwell point or a tap. Over months the hero's surface "wears in" where people go, the way grass shows desire paths. The hero visibly records the site's history of attention. *Memorable because:* it is quiet, poetic and different on every visit, and it doesn't need anyone else to be online at the same time, unlike live cursors. *Novelty:* **Rare.** Net-art precedents exist (NOT FOUND 2015; Rhizome's overgrowing paths), but I found no portfolio doing it. Live cursors (C10) are common, while async wear-in is not. *Twist:* the traces could also wear the navigation, so the most-trodden case study path becomes visibly the "main road."

**C10. Live cursors or shared canvas.** *Novelty:* **Common** as components. One Million Checkboxes (2024) set the viral bar. Low traffic makes it feel empty, and it does nothing on touch devices.

**C11. Intent-reshaped page.** *Novelty:* **Done by a few** (2025–26 portfolios, a hackathon project, a commercial product, Google research). *Twist that may still be original:* show the change as a **diff or pull request**. "For a hiring manager I'd change 4 things: [view diff] [merge]." The visitor sees the page restructure as a code review, which is on-brand for a developer, and they keep control. No prior art found for the diff framing.

**C12. Chat with my portfolio.** *Novelty:* **Common** and already described as saturated. Not recommended as the hero.

**C13. Sketch-to-app.** *Novelty:* **Done notably as a tool** (tldraw Make Real, 2023). **Not found** as a portfolio hero. *Risks:* per-visitor LLM cost, latency (seconds), abuse and moderation, and output that may look broken. Feasibility is medium to low.

**C14. Memory and aging.** *Idea:* the hero knows how many times you've returned (localStorage) and progresses: first visit gets the overview, the third visit gets "welcome back, here's what shipped since you were here" (diffed against your last visit date). Separately, the site ages over its lifetime, gaining "patina" or new rooms each release. *Novelty:* **Rare** (net art only; no portfolio found). *Twist:* "since you last visited" release diffs connect it to C1. *Caveat:* browser storage can be blocked or cleared, so the first-visit state must stand on its own.

**C15. Environment-state hero.** *Novelty:* time of day is **common**. A weather-driven portfolio hero is **rare** (only a business widget found). Server-energy state is **done by a notable site** (Low-tech Magazine). Weak alone; fine as a secondary layer.

**C16. Game or puzzle gate.** *Novelty:* the game résumé is **done by notable sites** (Robby Leonardi 2013, Bruno Simon 2019 and 2025). Puzzle-gating was **not found**, likely because it hides content (see Q3). Not recommended.

**C17. Camera or gesture mirror.** *Novelty:* **Rare / done by a few** (Folded Minds on Framer, plus libraries). It needs a permission prompt, so it can only be an optional mode.

**C18. Sound or instrument.** *Novelty:* **Done by a few** (Piago, Synth Universe, a Codrops "melody" portfolio). *Twist:* sonify real work, for example a year of releases played as a melody, or each app's version history as a motif. No prior art found for sonified release history.

**C19. Physics typography.** **Common.** Avoid as the core idea.

**C20. ASCII or terminal.** **Common.** Avoid as the core idea.

**C21. Spatial or visionOS glass.** The look is **common and trending**. True depth reacting to gyroscope or head motion on the web was **not verified**. Treat it as styling, not a concept.

**C22. Anti-hero minimal.** **Common** among craft-focused developers (not searched in depth). Its value is as a fallback layer: the text-only first second that every concept above should render before any interactivity.

**C23. The site watches you back.** **Done by a notable site** (clickclickclick 2016). **Not found** in portfolios. *Twist:* narrate what the site could know, then show the privacy-respecting engineering choice ("I'm not storing this"). It demonstrates values as well as skill.

**C24. Visitor-authored evolution.** **Not found.** Highest novelty, but also the highest security, moderation and cost risk. More suitable as a lab page than as the hero.

### Gaps
- I could not search X/Twitter, Bluesky, CodePen trending, Shadertoy, Chrome Experiments or Experiments with Google directly. Small creative-coding demos of C4, C7, C9 or C14 may exist there unseen.
- I did not verify that public App Store and Play Store endpoints return release notes and version dates (C1), or which analytics APIs could power C3. These are feasibility assumptions from prior knowledge.
- A search surfaced "temporary.cc" (a page that removes one character per visit) as a precedent for C14, but I could not tie it to a primary source URL, so it is not cited.
- The exact Framer URL for "Folded Minds" (C17) could not be confirmed from the results.
- No dedicated searches were run for "anti-hero" minimal portfolios (C22), Vercel or Next.js Conf ticket generators (C6 adjacent), or phone-as-controller cross-device experiments.

---

## Q2. Which concepts have high novelty AND are feasible for a solo developer in a React/Next.js stack within a few weeks?

### Takeaway
The best novelty-to-feasibility ratio comes from concepts powered by data the owner already has: shipped-app release history (C1), the site's own git history (C4), and visitor traces (C9) or visit memory (C14). Each can be built with standard Next.js, a small database and existing physics or animation libraries in about 1–3 weeks. Their originality lies in the data and framing, not in new rendering tech.

### Cited Findings
- Similar portfolio-scale tools are built on Next.js plus React Three Fiber plus Supabase (Git City) — [Git City README](https://cdn.jsdelivr.net/gh/srizzon/git-city@main/README.md)
- Shared-trace guestbooks in portfolios are done with "a small free database (Supabase)" — [luccahp1/portfolio](https://github.com/luccahp1/portfolio) (per search summary)
- Real-time presence in Next.js can use a hosted realtime service with batched cursor positions — [Upstash](https://upstash.com/blog/realtime-cursors-next-16)
- Personalized share cards with per-user OG images were built by Supabase with Edge Functions plus Storage caching — [Supabase Beta March 2023](https://supabase.com/blog/supabase-beta-update-march-2023)
- Ready-made Matter.js components and tutorials exist for physics bodies in React — [shadcn.io Falling Text](https://www.shadcn.io/text/falling-text); [dev.to Matter.js tutorial](https://dev.to/thormeier/throwing-around-text-kinetic-typography-part-2-it-defies-gravity-itself-thanks-to-matterjs-239e)
- Web implementation guidance for physical drag uses Pointer Events with pointer capture, release velocity, and springs that retarget from current velocity (an Apple-design skill doc, per search summary) — [mcpservers.org: emilkowalski apple-design](https://mcpservers.org/vi/agent-skills/emilkowalski/apple-design)
- Supabase Realtime can provide live feedback, as in golden-ticket updates — [Supabase Beta March 2023](https://supabase.com/blog/supabase-beta-update-march-2023)
- Generative-UI agents return structured UI schemas that the frontend renders as components (Next.js plus CopilotKit hackathon project) — [AI Tinkerers entry](https://seattle.aitinkerers.org/hackathons/h_xLdCApQ9Tu0/entries/ht_Vv7a2pDMkn4)
- 3D model heroes need Draco or texture compression and DPR 1 on mobile, and OrbitControls can capture scroll — [tessl.io 3D web experience skill](https://tessl.io/registry/skills/github/sickn33/agentic-awesome-skills/3d-web-experience)

### Inferences
Ranking by **novelty × feasibility** (solo developer, Next.js, a few weeks; estimates are judgment, not measured):

| Rank | Concept | Novelty | Effort estimate | Key dependency |
|---|---|---|---|---|
| 1 | C1 Release Train | Not found | ~1–2 weeks | Store lookup data at build or ISR time; split-flap animation (CSS/Framer Motion) |
| 2 | C4 Self-building hero from own git history | Rare | ~2–3 weeks | Build-time `git log` and diff snapshots in JSON; a scrubber component |
| 3 | C9 Desire paths | Rare | ~1–2 weeks | Supabase (or similar) storing sparse, downsampled traces; canvas or shader to render wear |
| 4 | C14 Memory and "since you last visited" | Rare | ~1 week (layer) | localStorage plus C1 data; graceful first visit |
| 5 | C6 Visitor-forged app icon | Not found (in this form) | ~2 weeks | Matter.js or spring squircle; `@vercel/og`-style image route; wall in a database |
| 6 | C7 Physics home screen of real apps | Not found (physics form) | ~2–3 weeks | Matter.js or Rapier; pointer capture; DeviceOrientation (iOS permission) |
| 7 | C11 with PR/diff framing | Not found (diff framing) | ~2–3 weeks | LLM call with a structured layout schema; diff view; static fallback |
| 8 | C3 Ops console | Not found | ~2–3 weeks + data access | Server-side analytics or crash API; aggregation; privacy |

- **Strongest synthesis (inference):** a phone home screen (C7) whose icons are the real shipped apps, each badged with its live version and "shipped N days ago" (C1). It greets returning visitors with "2 releases since your last visit" (C14) and carries faint wear from past visitors' paths (C9). Each layer degrades to plain text. The whole concept rests on real artifacts of the owner's work, which a template seller cannot replicate.
- **Lower feasibility despite high novelty:** C24 (visitor-requested PRs) and C13 (sketch-to-app). Both add per-visitor LLM cost, moderation and security exposure that is hard to manage alone in a few weeks.
- **Feasible but not novel:** C8, C10, C12, C19, C20, C21. These could work as supporting details, not as the headline concept.

### Gaps
- No primary data on actual build times for comparable projects. Effort estimates are judgment.
- App Store or Play Store data access and rate limits for C1 and C3 were not verified in this session.
- I did not confirm whether a dynamic per-visitor PWA manifest icon (C6's "add to home screen with your icon") is technically reliable on iOS Safari.

---

## Q3. What are the known pitfalls of each (gimmick fatigue, accessibility, load time, unclear navigation, content hidden behind interaction)?

### Takeaway
The recurring failures are slow first paint (3D or video), content hidden behind a mechanic, interactions that do nothing on touch devices or need permissions, and AI features that read as commodity or hallucinate. Every concept should show the owner's name, role and a next action instantly as plain HTML, with the novel layer progressively enhanced on top.

### Cited Findings
- **Load time and judgment:** a hero should convey "name, discipline, and the next action, within a second." A six-second full-screen-video load "says more about judgement than the case study does" — [21st.dev, Aug 2026](https://21st.dev/blog/react-portfolio-site-components)
- **3D loading:** a reviewer of a Jesse Zhou-inspired Three.js portfolio reported slow loading, with one browser stalling at 94% — [three.js forum thread](https://discourse.threejs.org/t/my-3d-developer-portfolio-built-with-three-js-vite/82753)
- **3D performance and scroll capture:** compress models (Draco and textures), cap DPR at 1 on mobile, and beware OrbitControls capturing scroll — [tessl.io skill](https://tessl.io/registry/skills/github/sickn33/agentic-awesome-skills/3d-web-experience). With ASCII shaders, keep models small because the shader hides detail — [Medium ASCII hero guide](https://medium.com/@egorshesternin/how-to-add-a-cool-ascii-animated-hero-section-to-your-website-step-by-step-guide-d4070e45e2c8)
- **Terminal portfolios:** Show HN commenters reported a mobile bug (black screen after the fifth project) and asked for a `cd ~` reset and an HTML or PDF CV fallback — [HN thread](https://hn.nuxt.dev/item/47205127)
- **OS metaphors:** reactions to PostHog's OS site were mixed. Some found it less disorienting, while others said it recreates windows that get in the way of native browser features — [Newslepear #131](https://newslepear.beehiiv.com/p/131-what-do-people-think-about-the-new-posthog-website-and-a-fun-announcement-stunt-from-recall-ai)
- **Multiplayer:** One Million Checkboxes was overrun by bots and scripts — [Wikipedia](https://en.wikipedia.org/wiki/One_Million_Checkboxes). Cursor Crowd caps rooms at 10 and touch devices see no cursors — [Framer Cursor Crowd](https://www.framer.com/marketplace/components/cursor-crowd/). Framer Live Cursor's shared public Supabase instance "isn't the most secure approach" — [Framer Live Cursor](https://www.framer.com/marketplace/components/live-cursor/)
- **Privacy of presence:** sharing live cursors exposes visitors' mouse movement, so consider disclosure (search-summary caution, drawn from the same listings) — [Framer Live Cursor](https://www.framer.com/marketplace/components/live-cursor/)
- **AI chat:** hallucination is the main risk, and grounding plus testing against likely recruiter questions are the safeguards — [dev.to RAG resume bot](https://dev.to/okasputra/stop-sending-static-resumes-how-i-built-a-chat-with-my-resume-bot-nextjs-rag-4kdm). A 2026 interview guide says AI must be essential, not decorative: "if you could swap it for a regex or a lookup table and nothing changes, it does not count" — [techinterview.org](https://www.techinterview.org/post/3233475399/ai-portfolio-built-with-ai-2026-interviews/). Saturation: "every developer has a ChatGPT wrapper, a RAG-based Q&A tool" — [CoderCops (sponsored)](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026)
- **What stands out instead:** "a clear story about how they think, what they prioritized, and what they learned" — [CoderCops](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026). Also, candor about failure cases rather than only the happy path — [techinterview.org](https://www.techinterview.org/post/3233475399/ai-portfolio-built-with-ai-2026-interviews/)
- **Camera:** webcam tracking will not start without permission, and good lighting is needed — Folded Minds Framer listing (see C17; URL unconfirmed)
- **Audio:** browsers typically need a user gesture before audio starts, and sample-based instruments add file weight (search-summary guidance) — [Framer Piago](https://www.framer.com/marketplace/components/piago/); [Tuts+ Web Audio synth](https://webdesign.tutsplus.com/the-web-audio-api-make-your-own-web-synthesizer--cms-23887t)
- **Energy-state heroes:** Low-tech Magazine accepts real downtime (95.26% uptime) as a design consequence — [Low-tech Magazine](https://www.lowtechmagazine.com/power.html)
- **Sketch-to-app:** tldraw Make Real required the user's own OpenAI API key, so it carries per-use cost — [tldraw blog](https://tldraw.dev/blog/make-real-the-story-so-far)
- **Local-only storage:** a localStorage-based visitor wall shows each visitor only their own entry — [Framer Visitor Sign Wall](https://www.framer.com/community/marketplace/components/visitor-sign-wall/)

### Inferences (pitfall per concept, with mitigation)
- **C1 Release Train:** stale data if the owner stops shipping (the board shows "last departure 8 months ago"). Mitigate by showing the longest streak or total releases, and by caching data at build time so the hero never waits on an API. Split-flap motion should honor `prefers-reduced-motion`.
- **C3 Ops console:** small numbers look weak, and user data needs care. Show only aggregated metrics with time windows, never per-user data.
- **C4 Self-building hero:** risks reading as navel-gazing, and the git history may contain secrets or embarrassing messages. Curate the snapshots, and default to the finished state with the scrubber as an opt-in.
- **C6, C7 physics concepts:** need keyboard and screen-reader equivalents (icons as a real list of links), touch versus mouse parity, and iOS DeviceOrientation permission prompts. Gimmick fatigue sets in after the second flick, so the physics must lead to content within one interaction.
- **C9 Desire paths:** a new site starts empty (cold start), traces need privacy disclosure, and spam or bot traces are possible. Seed it with the owner's own traces, downsample heavily, store no IP or identity, and rate-limit.
- **C10 Live cursors:** empty rooms, nothing on touch devices, bots, and privacy concerns (cited above).
- **C11, C12 AI:** hallucination, cost, latency, and commodity perception. The page must be complete without the AI, and the AI's output must be grounded and reviewable (the diff framing helps).
- **C13, C24 visitor-generated code or PRs:** abuse, moderation, and supply-chain or security exposure. Sandbox in an iframe and never auto-merge.
- **C14 Memory:** blocked or cleared storage, and the "creepy" factor. Keep it to visit counts and dates and explain them.
- **C16 Game or puzzle gate:** content hidden behind skill. Recruiters skimming many portfolios may never reach the work. This inference is consistent with the "within a second" guidance.
- **C17 Camera:** permission friction, privacy distrust, and failure in poor lighting. Make it opt-in only.
- **C18 Sound:** autoplay is blocked, and visitors may be in public or open-plan offices. Keep it muted by default.
- **C20, C22 Terminal or minimal:** discoverability. Visitors who don't know commands get lost, so always offer clickable fallbacks (HN feedback).
- **All 3D and WebGL concepts:** load time, battery and heat on mobile, and scroll capture.

### Gaps
- No quantitative data (bounce rates, recruiter time-on-page) for interactive versus static portfolio heroes was found.
- No accessibility audits of the cited baseline sites were found. The accessibility points above are inferences from standard practice.

---

## Q4. Which award-winning or viral portfolio heroes define the "already done" baseline to avoid copying?

### Takeaway
The baseline is the explorable 3D world (Bruno Simon, Jesse Zhou), the 3D computer with an inner OS (Henry Heffernan), the playable game résumé (Robby Leonardi), the annual reinvention (Lynn Fisher), the self-coding page (STRML), the terminal portfolio genre, the OS-desktop site (now mainstream through PostHog), and the commoditized widgets: chat bots, cursors, time-of-day, ASCII and physics text. A redesign should avoid all of these as headline concepts.

### Cited Findings
- **B1. Bruno Simon (bruno-simon.com).** You drive a car through a 3D world. The 2019 version (Three.js plus Blender) passed 400,000 visits and won Awwwards Site of the Year 2020 — [Creative Bloq](https://www.creativebloq.com/news/3d-car-portfolio); [Awwwards inspiration](https://www.awwwards.com/inspiration/3d-game-project-navigation-bruno-simon). The 2025 version is open source (MIT, with Blender files), uses WebGL and WebGPU per one aggregator, and includes a physical vehicle, day and year cycles, weather, a tornado, destructible objects and audio — [GeekNews (news.hada.io)](https://news.hada.io/topic?id=24963); [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025)
- **B2. Henry Heffernan (henryheffernan.com, "Portfolio 2022").** The project is split into a 3D site and a separate "2D OS repository" (portfolio-inner-site), with about 2.6k stars and 362 forks, MIT licensed — [henryjeff/portfolio-website](https://github.com/henryjeff/portfolio-website); [henryheffernan.com](https://henryheffernan.com). (The "3D computer whose screen runs an inner OS" description is inferred from the repo structure. The live page could not be read as text.)
- **B3. Jesse Zhou (jesse-zhou.com).** An immersive 3D ramen shop built with Three.js and Blender. He says the portfolio got him from management consulting into software engineering, and it has spawned derivatives and clones — [Codrops Collective #701](https://tympanus.net/codrops/collective/collective-701/); [Zero to Mastery bio](https://zerotomastery.io/about/instructor/jesse-zhou); [Weekend Web Dev](https://weekendwebdev.substack.com/p/48-build-a-3d-website-with-threejs); [three.js forum derivative](https://discourse.threejs.org/t/my-3d-developer-portfolio-built-with-three-js-vite/82753)
- **B4. Robby Leonardi.** A Mario-style game résumé (2013) that is still cited in 2024 research — [HC Magazine](https://www.hcamag.com/ca/archived/cool-cv-you-need-to-play-with-now/121644); [Play My Resume (core.ac.uk)](https://core.ac.uk/works/289544147)
- **B5. Lynn Fisher (lynnandtonic.com).** An annual from-scratch redesign for about a decade, famous for responsive-design surprises. Her audience is "web designers, developers, and tech recruiters" — [web.dev](https://web.dev/community-highlight-lynn-fisher/); [And Co. case study (2017 refresh)](https://blog.andyet.com/2018/01/09/case-study-lynnandtonic-refresh/)
- **B6. STRML.net (Samuel Reed).** A site that writes its own CSS live with narration (coverage from 2015) — [WWWhatsnew](https://wwwhatsnew.com/2015/05/16/strml-una-web-que-se-construye-sola/)
- **B7. Terminal portfolio genre.** Show HN posts, CmdFolio, Termfolio (2026) and others — [HN](https://hn.nuxt.dev/item/47205127); [CmdFolio](https://github.com/Sigmakib2/CmdFolio); [Termfolio](https://solomonneas.dev/projects/termfolio)
- **B8. OS-desktop sites.** PostHog (2025), Framer CentralOS and Vintage OS, and a Bolt macOS tutorial — [PostHog](https://posthog.com/blog/why-os); [CentralOS](https://www.framer.com/community/marketplace/templates/centralos/); [Vintage OS](https://www.framer.com/marketplace/templates/vintage-os/); [Bolt](https://bolt.new/blog/bolt-rebuilds-macos-style-portfolio-website)
- **B9. AI chat or adaptive portfolios.** See C11 and C12 citations; described as saturated by 2026 — [CoderCops](https://blog.codercops.com/blog/developer-portfolio-ai-projects-2026)
- **B10. Multiplayer viral benchmark.** One Million Checkboxes (2024) — [Wikipedia](https://en.wikipedia.org/wiki/One_Million_Checkboxes)
- **B11. "Site watches you" benchmark.** clickclickclick.click (2016) — [It's Nice That](https://www.itsnicethat.com/news/moniker-vpro-clickclickclick-browser-game-181116)
- **B12. Commodity hero widgets.** Physics text ([shadcn.io](https://www.shadcn.io/text/falling-text)), ASCII heroes ([Codrops 2026](https://tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/)), time-of-day templates ([PortfolioMaxxx](https://www.framer.com/marketplace/templates/portfoliomaxxx/)), live cursors ([Cursor Crowd](https://www.framer.com/marketplace/components/cursor-crowd/)), synth heroes ([Piago](https://www.framer.com/marketplace/components/piago/)), and GitHub cities ([Git City](https://cdn.jsdelivr.net/gh/srizzon/git-city@main/README.md))
- **B13. Awwwards 2025 context (low confidence).** Listing pages show "Messenger" by abeto with Developer Award and Site of the Year 2025 badges, and Lando Norris (OFF+BRAND.) also with a SOTY 2025 badge. The attribution came from listing-page layout, not an official announcement — [Awwwards listing](https://www.awwwards.com/websites/%23e2de00/?page=5)

### Inferences
- The "explorable 3D world" (B1, B3) and "3D computer or OS" (B2, B8) families have been copied enough, including open-sourced code (folio-2025 under MIT, Heffernan's repo with 362 forks, ramen-shop clones), that any new 3D room, vehicle or desktop will read as derivative regardless of execution quality.
- The baseline's common thread is **spectacle about the medium** (3D, games, terminals). The gap is **evidence about the person's real output**: release cadence, process history, production ownership. That gap is where C1, C3 and C4 sit, and it plays to a mobile-app developer's verifiable track record.
- Lynn Fisher (B5) is the closest precedent for "the site itself as the ongoing work." C4 (replaying real git history) and C14 (aging with releases) should explicitly differ from her approach. She redesigns annually and archives versions, whereas these concepts show the continuous build process.

### Gaps
- Awwwards Site of the Year 2025 and 2026 winners and recent portfolio SOTDs could not be confirmed from official pages. The listing-based attribution in B13 is low confidence.
- The live henryheffernan.com and jesse-zhou.com pages could not be read directly (JS and WebGL). Descriptions rely on the repo README and on Codrops and tutorial coverage.
- No 2026 viral portfolio comparable to Bruno Simon's was identified through these searches. Social platforms (X, Bluesky) where such launches spread were not searchable.
