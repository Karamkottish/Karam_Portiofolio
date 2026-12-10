# Hero Section and Portfolio Landing Design Trends (late 2026) and Where They Are Heading (2027-2028)

Research date: 2026-10-28. Codrops (tympanus.net) returned HTTP 403 to direct fetches, so Codrops claims below come from search-result summaries of the articles, not full reads. Several trend sources are agency or vendor blogs and are flagged where relevant.

## Q1. What do recent award-winning and featured heroes (2025-2026) have in common, and which are genuinely novel?

### Takeaway
The 2025-2026 award winners lean heavily on real-time WebGL/WebGPU, built by developers (almost every recent Awwwards Portfolio Honors winner also took a Developer Award). The ones that feel new treat the hero as a playable world or a material that responds to you: a driveable car world, a browser game, a page you can crease, music-reactive goo. Decorative 3D that you only look at is not what stands out.

### Cited Findings
**Awwwards annual winners (the page shows no year; it reads as the 2025 cycle, since the Lando Norris site was Site of the Day on 17 Nov 2025):**
- Site of the Year: Lando Norris (43 votes). Developer Site of the Year: Messenger (54 votes). E-commerce of the Year: Scout Motors. Agency of the Year: Immersive Garden. Studio of the Year: Malvah. Independent of the Year: Louis Paquet. Users' Choice: Lando Norris (596 votes). — [Awwwards Annual Awards Winners](https://www.awwwards.com/annual-awards/winners)
- Lando Norris (https://landonorris.com/), by OFF+BRAND, was Site of the Day on 17 Nov 2025 with a score of 8.18. Creativity scored 8.71 and Animations/Transitions 8.60 in the Dev Award. Tags: 3D, Gestures / Interaction, WebGL, GSAP, Webflow. The palette is two colors, #D2FF00 (acid lime) and #111112 (near-black). Awwwards describes it as "A high-performance platform for F1 driver Lando Norris, capturing his energy and racing passion through dynamic interactions, bold visuals." — [Awwwards: Lando Norris](https://www.awwwards.com/sites/lando-norris)
- The Envato trends piece also cites Lando Norris's site as a leading example of 3D/immersive work. — [Envato Elements, Adi Purdila, 30 Mar 2026](https://elements.envato.com/learn/web-design-trends)
- Messenger is a 2025 browser game by Vicente Lucendo and Michael Sungaila, published by Abeto, in which you play a mail carrier making deliveries on a small alien world. — [Wikipedia: Messenger (video game)](https://en.wikipedia.org/wiki/Messenger_(video_game)). Abeto's Awwwards profile lists Messenger alongside Igloo Inc. — [Awwwards: Abeto](https://www.awwwards.com/abeto/)
- One design blog contradicts itself on Site of the Year 2025, crediting both Messenger and Lando Norris. The Awwwards page lists Lando Norris for SOTY and Messenger for Developer SOTY. — [search summary incl. SpinX Digital](https://www.spinxdigital.com/blog/best-website-design/); [Awwwards winners](https://www.awwwards.com/annual-awards/winners)

**Awwwards Portfolio Honors, 2025-2026. Nearly all also won a Developer Award. These are personal or small-studio portfolios to study:**
| Site | Designer/Studio | URL | Award(s) |
|---|---|---|---|
| Jesper Landberg | Jesper Landberg | jesperlandberg.com | Portfolio Honors Aug 2026; SOTD 29 Sep 2026 |
| NOTHIN' | Thomas Carré | noth.in | Portfolio Honors Jul 2026; SOTD 10 Aug 2026 |
| Lama Lama | Lama Lama | lamalama.com | Portfolio Honors Jun 2026; Site of the Month Jul 2026 |
| Podium | San Rita | podium.global | SOTD 27 Jun 2026 |
| Pacôme Pertant | Louis Bocquet | pacomepertant.com | SOTD 9 Jun 2026 |
| Adcker | Emele Collab | adcker.com | SOTD 1 May 2026 |
| MERSI | FLOT NOIR | mersi-architecture.com | SOTD 10 Apr 2026 |
| Gavin Schneider Productions | DashDigital | gsproductions.co.za | SOTD 4 Mar 2026 |
| Bruno's Portfolio | Bruno Simon | bruno-simon.com | Portfolio Honors Dec 2025; Site of the Month Jan 2026 |
| Artiom Yakushev | Artiom Yakushev | art-yakushev.com | SOTD 27 Dec 2025 |
| Elliott Mangham | Elliott Mangham | elliott.mangham.dev | SOTD 2 Dec 2025 |
| Olha Lazarieva | Olha Lazarieva | olhalazarieva.com | SOTD 2 Oct 2025 |
| Form&Fun Studio | Form&Fun | formandfun.co | SOTD 30 Aug 2025 |
| Phantom.Land | Phantom | phantom.land | SOTD 2 Jun 2025 |
| Studio Null | Studio Null | madebynull.com | SOTD 2 May 2025 |
| Gianluca Gradogna | Gianluca Gradogna | gianlucagradogna.com | SOTD 23 Jan 2025 |
— [Awwwards: Best Web Portfolios](https://www.awwwards.com/websites/winner_category_portfolio/)

**Concrete hero examples from case studies:**
- **Bruno Simon (bruno-simon.com).** He kept his original concept, a car you drive around a 3D world, and rebuilt it for the WebGPU era. Shaders are written in TSL (Three.js Shading Language, in JavaScript), partly as practice. — [Awwwards: Bruno's Portfolio case study](https://www.awwwards.com/brunos-portfolio-case-study.html). CSS Design Awards named it Best Portfolio Site of 2025. — [CSSDA WOTY 2025](https://www.cssdesignawards.com/woty2025). Reportedly MIT-licensed on GitHub; this is unverified. — [GeekNews](https://news.hada.io/topic?id=24963)
- **Jesper Landberg, "PaperDrops" demo (Codrops, 19 Oct 2026).** A made-up studio page built around a large wordmark. **The cursor creases the page like paper**, scrolling expands a featured section, and torn edges separate the sections. Each effect began as a shader from the Paper library. He ported them to run on the page's own DOM elements through his WebGPU library "domgl", which draws DOM elements as planes on one shared canvas, so the DOM still handles layout, accessibility and text selection. The article frames this as "taking Paper shaders off the background." — [Codrops: Designing in Paper as a Developer](https://tympanus.net/codrops/?p=124140) (search summary)
- **"Run Rob Run" (Codrops, 20 Aug 2026).** A one-page portfolio whose hero is a custom 3D goo. It idles, reacts to music, responds to hover and changes shape through scroll. Built with Three.js and WebGPU. — [Codrops: Run Rob Run](https://tympanus.net/codrops/2026/08/20/run-rob-run-building-a-music-reactive-goo-with-three-js-and-webgpu/) (search summary)
- **R—K '26 by Ravi Klaassens (Codrops, 7 Apr 2026).** Billed as "a portfolio led by presence." The hero background was made in Unicorn Studio, a no-code WebGL motion tool. — [Codrops: R—K '26](https://tympanus.net/codrops/2026/04/07/r-k-26-the-thinking-and-code-behind-a-portfolio-led-by-presence/) (search summary)
- **Codrops, 6 Oct 2025:** "Self Doubt and the Quest for Fun: How I Ended up Turning my Portfolio into a Game" is another portfolio-as-game case. — [Codrops](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/) (title and summary only)
- **Codrops, 6 May 2026:** "From Shader Uniforms to Clip-Path Wipes: How GSAP Drives My Portfolio" pairs shader uniforms with CSS clip-path transitions. — [Codrops](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/) (title only)
- **"False Earth" (Codrops, 21 Apr 2026).** An infinite procedural landscape built with WebGPU and Three.js, framed as going "from WebGL limits to a WebGPU-driven world." — [Codrops: False Earth](https://tympanus.net/codrops/2026/04/21/false-earth-from-webgl-limits-to-a-webgpu-driven-world/) (search summary)
- **Active Theory, "The Notturno Experience" (Santioni Spirits, 2026).** A launch experience with a custom WebGL shader and a **scroll-driven, comic-panel rendering system**, which the team says it hadn't seen done that way before, plus a human narrator. They had generated an AI narrator first and it "sounded hollow the moment we heard it in context." — [Top Interactive Agencies interview with Louis Ansa, 12 Aug 2026](https://www.topinteractiveagencies.com/digital/agency/leaders/ai-gets-you-to-80-of-the-work-weve-always-been-interested-in-the-magic-of-the-remaining-20-louis-ansa-on-active-theory-fueled-by-curiosity/)
- **Studio profiles:** Lusion (Bristol, founded 2017) is described as a studio whose work "other developers take apart in devtools" to learn the techniques. Locomotive (Montreal) is described as typography-led with little 3D, and its smooth-scroll library "shaped how half the industry does scroll animation." — [mdx.so 3D agency ranking 2026](https://mdx.so/blog/top-3d-web-design-agencies-2026) (search summary; secondary source). Codrops ran a Lusion profile on 13 Apr 2026, "Where Digital Craft Meets Ambitious Experimentation." It was not readable (403). — [Codrops: Lusion](https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/)
- **Community:** The first Three.js Conference was held in Paris in September 2026, with Bruno Simon among the speakers. — [Codrops: Meet the Speakers of the First Three.js Conference](https://tympanus.net/codrops/2026/07/16/meet-the-speakers-of-the-first-three-js-conference/) (search summary)
- **Share of 3D winners:** An unverified claim says immersive 3D sites were 61% of Q1 2026 Site of the Day winners. It came from an embedded data blob, so treat it with caution. — [Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/)
- **Hero video and type:** A scan of 137 sites found hero video on 37% of award-site homepages and 30% of SaaS homepages. It lists "oversized type as the hero" among top trends. — [Webyansh: Top 19 Web Design Trends for 2027](https://webyansh.com/post/top-web-design-trends) (seen via search summary only)

### Inferences
- What the winners share is **developer craft** (Developer Awards are almost universal on the portfolio list), **real-time GPU rendering** (with WebGPU/TSL now the "new" stack), **tight, often two-color palettes** (Lando Norris), and **interaction as identity** rather than decoration.
- The genuinely novel direction in 2026 is **shaders applied to the DOM and to type**, instead of a canvas sitting behind the content (Landberg's domgl and creased paper), and **heroes that are worlds or games** (Bruno Simon, Messenger). Treating the hero as a **responsive material** (paper that creases, goo that reacts to music) is a step past "3D object on a gradient."
- Bruno Simon's driveable car is famous enough (open source, SOTM twice, years apart) that copying a "drive around my portfolio" concept would read as derivative.

### Gaps
- I could not get concrete hero descriptions for noth.in, jesperlandberg.com (the portfolio itself), lamalama.com, podium.global, pacomepertant.com, phantom.land or madebynull.com. Awwwards pages list the awards but not the hero mechanics, and I did not fetch the live sites. The report writer should treat these as "inspect directly" leads.
- I found no OFF+BRAND case study describing the Lando Norris hero mechanics (load sequence, helmet, cursor behavior).
- FWA, Godly.website, Lapa Ninja and Siteinspire 2025-2026 features were not reached in this pass. No evidence was collected from them.
- I found no Codrops "Inspirational Websites Roundup" newer than #65 (Sep 2024) in search results. The series may have continued unindexed.

## Q2. Which visual aesthetics are rising, which are peaking, and which are early?

### Takeaway
Dithering/ASCII/halftone shaders peaked in 2026 and are already called "no longer novel." Liquid glass is both spreading and drawing a backlash. Kinetic/variable type and broken or anti-grid layouts are widely forecast but rarely shipped. The earliest-stage signals point toward "proof of human" rawness, tactile/material shaders on DOM content, and a "futuristic hopeful" turn away from nostalgic Y2K.

### Cited Findings
**Dithering / ASCII / halftone (peaking in 2026):**
- The Codrops "Efecto" tutorial (4 Jan 2026) showed how to build real-time ASCII and dithering effects with WebGL shaders. — [Codrops: Efecto](https://tympanus.net/codrops/2026/01/04/efecto-building-real-time-ascii-and-dithering-effects-with-webgl-shaders/)
- "The dithered look went viral in 2026." By summer, tutorials were "everywhere": dithered portraits, "breathing ASCII logos," and hero images that sharpen under the cursor. The author calls it a reaction to "four years of glass cards, gradient mesh and rounded-corner SaaS heroes" and says "low fidelity became a signal of taste," tied to the return of film grain and brutalist layouts. (Vendor source: Effect.Labs sells a dither generator.) — [Effect.Labs, 2 Sep 2026](https://effect-labs.com/en/pages/blog/dither-effect-website.html)
- A designer's 2026-2027 trend review lists dithering and ASCII with pixel grids, scanlines and printer marks as retro techniques that remain popular but are **no longer novel**. — [Icons8: Design trends for 2026-2027](https://icons8.com/blog/articles/design-trends-for-2027/) (search summary; the page returned 403)
- Off-the-shelf components now exist: Paper's dithering component on 21st.dev, and Paper Shaders, an open-source library of 28 WebGL2 shaders that also ships as a Framer plugin. — [21st.dev: Paper dithering](https://21st.dev/@paper-design/components/dithering); [Paper Shaders docs](https://www.mintlify.com/paper-design/shaders/shaders/overview); [Framer Marketplace: Paper Shaders](https://www.framer.com/marketplace/plugins/paper-shaders/)
- A claimed roughly 900% year-on-year rise in "dither effect" searches is unverified and comes from a tool vendor. — [ASCII Magic dithering guide](https://www.ascii-magic.com/blog/complete-guide-to-dithering) (search summary)
- A curated "field guide to stylistically unusual web libraries" catalogs dithering, halftone and live ASCII. — [Uncommon Web](https://webdev.teknium.io/)

**Liquid glass and glassmorphism (spreading and contested):**
- Respondents to Creative Boom's State of Creativity 2026 survey named "Glassmorphism and liquid glass" as one of 10 trends creatives are over. One respondent simply wrote "Liquid glass." — [Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/)
- Envato says glassmorphism is "revisited" with more purpose because of Apple's Liquid Glass, after the style had "got dismissed" as looking better in mockups than in real projects. — [Envato Elements, 30 Mar 2026](https://elements.envato.com/learn/web-design-trends)
- A Grafit agency piece says there is no standard, performant way to recreate Liquid Glass in the browser. The effects break in Safari and are heavy to render, and Grafit advises against using them on client work. — [Grafit](https://www.grafit.agency/blog/why-you-shouldnt-use-the-liquid-glass-effect-on-your-website-yet). Apple's own CSS property is private and doesn't work on the open web. — [Eyerys](https://www.eyerys.com/articles/news/apple-has-liquid-glass-css-property-no-one-can-use-itself-because-its-private). Technical write-ups: [CSS-Tricks](https://css-tricks.com/getting-clarity-on-apples-liquid-glass/); [Frontend Masters](https://frontendmasters.com/blog/liquid-glass-on-the-web/)
- "Glassmorphism 2.0" survived only in a narrower form. "Teams that went heavy on the effect saw 15 to 30 percent FPS drops on real user devices," and it now appears mostly in navigation, modals and cards. — [StudioMeyer on DEV, 17 May 2026](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8)

**Typography-led, kinetic and variable type (widely forecast, contested in practice):**
- Kinetic and variable typography is Envato's number one 2026 trend: type that shifts weight, stretches on scroll and reacts to hover. Examples: Jitter, Sofi, Museum of Money, AVA SRG. — [Envato](https://elements.envato.com/learn/web-design-trends)
- Figma lists "bold typography" (oversized, kinetic, variable) with Glossier and Samsung as examples. — [Figma: Web Design Trends](https://www.figma.com/resource-library/web-design-trends/)
- Kinetic typography "almost never ships in production" and is "the demo reel." — [StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8). Another source says type now serves as the main structure of a page, with viewport-scaled single words spanning the screen. — [Fireart Studio](https://fireart.studio/blog/the-best-web-design-trends/) (search summary). CSS scroll-driven animations let kinetic type respond without JavaScript. — [Bubble](https://bubble.io/blog/web-design-trends/) (search summary)

**Broken grid, anti-design and neo-brutalism (counter-movement, early to mid):**
- Organic layouts and broken grids: the 12-column grid "has been behind almost every website for the past decade." Examples: Sutéra, Beaucoup Studio. — [Envato](https://elements.envato.com/learn/web-design-trends)
- Anti-grid brutalism is an "emerging counter-movement… not retro nostalgia. It is positioning." — [StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8)
- Figma lists neo-brutalism / anti-design (Balenciaga, Diesel, Mailchimp), collage and scrapbook (stickers, torn textures, cutouts; La Palatine), maximalism (Spotify, Liquid Death), retrofuturism, and neumorphism. — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- One trend piece is titled "Tactile Brutalism & Invisible Architecture," and another says designers are creating physical depth with CSS noise texture and film grain instead of heavy WebGL. — [Fireart Studio](https://fireart.studio/blog/the-best-web-design-trends/); [Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/) (search summaries)

**Color:**
- Saturated "dopamine" palettes and neon gradients are returning (Planetoño, Get Hyped; Lush, Headspace, Starface). — [Envato](https://elements.envato.com/learn/web-design-trends); [Figma](https://www.figma.com/resource-library/web-design-trends/)
- 2027 projection pieces suggest "one strong color against an otherwise simple layout." — [WebFX / Click.blue et al., via search summary](https://www.click.blue/insights/web-design-trends-2027)

**Y2K:**
- "Uniformed Y2K nostalgia" is on Creative Boom's over-it list. One respondent wants "more futuristic Y2K hopefulness" instead. — [Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/)

**Visual personality versus sameness:**
- Envato's framing is "the fight against sameness": template and no-code tools have made sites "almost identical," and "visual personality is making a comeback." — [Envato](https://elements.envato.com/learn/web-design-trends)
- Awwwards has hosted a conference talk on the "homogenization of the web" (undated). — [Awwwards Conference talks](https://www.awwwards.com/conferences/talks)

### Inferences
- **Peaking or near-saturated by late 2026:** dither/ASCII heroes (Codrops tutorial, then viral, then drop-in components, then "no longer novel" within about nine months), and liquid glass (survey backlash plus performance and Safari problems).
- **Mid-curve:** kinetic and variable type (everyone forecasts it, few ship it), broken grids and anti-design, saturated single-accent color.
- **Early, likely to define 2027-2028:** shaders bound to DOM elements and text (Landberg's domgl approach), so the content itself becomes the material, and tactile or physical metaphors such as paper creases, torn edges and goo. This rests on two things: WebGPU/TSL now being mainstream in Three.js, and the "proof of human / raw" aesthetic projected in Q4.
- A redesign that uses dithering in 2027 needs to subvert it (for example, tie it to data or input in a meaningful way) rather than apply it as a filter, because components now make it a one-line install.

### Gaps
- I found no source measuring adoption of risograph/print textures, generative typography or "spatial/depth UI" on award sites specifically.
- "AI-native interface" aesthetics (a visual language rather than chat functionality) were not documented in any source found.
- Icons8's full article and Codrops' full articles were unreadable (403), so details rely on search summaries.

## Q3. Which interaction paradigms are emerging for heroes?

### Takeaway
The documented emerging paradigms are the **cursor as a tool that physically alters content** (creasing, revealing, sharpening), **audio-reactive** heroes, **scroll-scrubbed cinematic or comic sequences**, **playable game heroes**, and **chat or terminal heroes** replacing navigation. Camera, gesture, device-motion and multiplayer-presence heroes appear in forecasts but not in the 2025-2026 award evidence I found.

### Cited Findings
- **Cursor as tool:** In Landberg's PaperDrops, the cursor creases the page and torn edges divide sections, rendered by shaders on the DOM elements themselves. — [Codrops](https://tympanus.net/codrops/?p=124140). Dithered hero images that "sharpen under the cursor," or reveal the photo under the cursor, were a common 2026 portfolio pattern. — [Effect.Labs](https://effect-labs.com/en/pages/blog/dither-effect-website.html)
- **Gesture tags:** Lando Norris's SOTY site is tagged "Gestures / Interaction." — [Awwwards](https://www.awwwards.com/sites/lando-norris)
- **Sound-reactive:** Run Rob Run's hero goo reacts to music, as well as hover and scroll (Three.js and WebGPU). — [Codrops](https://tympanus.net/codrops/2026/08/20/run-rob-run-building-a-music-reactive-goo-with-three-js-and-webgpu/)
- **Scroll-scrubbed cinematic:** Active Theory's Notturno uses scroll-driven comic-panel rendering, and Ansa says "strong storytelling gives the technology a reason to exist." — [Louis Ansa interview](https://www.topinteractiveagencies.com/digital/agency/leaders/ai-gets-you-to-80-of-the-work-weve-always-been-interested-in-the-magic-of-the-remaining-20-louis-ansa-on-active-theory-fueled-by-curiosity/). Figma lists scrollytelling, and experimental navigation such as radial menus, hidden drawers and interactive maps (Locomotive, Google Arts and Culture). — [Figma](https://www.figma.com/resource-library/web-design-trends/). Native CSS scroll-driven animations now enable this without JavaScript. — [Bubble](https://bubble.io/blog/web-design-trends/) (search summary)
- **Playable and game heroes:** Bruno Simon's driveable WebGPU car world. — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html). Messenger, a browser game, was Awwwards Developer Site of the Year. — [Awwwards](https://www.awwwards.com/annual-awards/winners). See also the Codrops portfolio-as-game case. — [Codrops 2025](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/). Figma lists gamified design (points, streaks, badges). — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- **Conversational or AI heroes:**
  - One open-source developer template puts a terminal-style AI chat directly in the hero, with a "Dev Mode" toggle that turns the navigation into API-style routes. — [DEV: AI-Powered Developer Portfolio](https://dev.to/osazuwa_john_1580bf90e07f/ai-powered-developer-portfolio-conversational-ai-first-2026-hji)
  - Others make chat the homepage's main interaction. — [GitHub issue: srbying/personal-website](https://github.com/srbying/personal-website/issues/30); [DEV: chat-based portfolio](https://dev.to/nasimkuniyil/breaking-the-traditional-portfolio-my-chat-based-approach-4298); [GitHub: chat-with-my-portfolio](https://github.com/millenniumbismay/chat-with-my-portfolio); [GitHub: smart-portfolio](https://github.com/medevs/smart-portfolio); [GitHub: portfolio-2026, Next.js 15 + Three.js + AI chat](https://github.com/ciciwoolf/portfolio-2026)
  - One-click generators exist: "AI Chat Portfolio - built with AI in 1 minute." — [Blink](https://blink.new/p/ai-portfolio-chat-dgywsxw3)
  - Figma lists agentic chatbots and voice-activated interfaces as AI web trends. — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- **Ambient or environmental reactivity (projection):** Sites that adapt density and mood to time, location, motion and wearable signals. — [Graticle](https://graticle.com/blog/way-too-early-2027-web-design-predictions/)

### Inferences
- The award-level frontier is **direct manipulation of content as a physical material** (crease, tear, goo, reveal), plus **world or game heroes**. Cursor-following blobs or spotlights alone are not novel.
- **Chat-in-the-hero is already becoming a template pattern** among developer portfolios: many forkable repos and one-minute generators. A plain chatbox hero will likely read as generic by 2027. A conversational hero would need an unusual form (for example, the conversation reshapes the layout, or answers render as spatial or visual objects) to feel new. This is an inference, not a sourced claim.
- Audio-reactivity is present (Run Rob Run) but rare. Combining it with an opt-in sound affordance is an under-used lane.

### Gaps
- I found no 2025-2026 award evidence for camera/webcam input, hand-gesture tracking, device-motion/gyroscope heroes, or multiplayer presence (live cursors, shared canvases) in portfolio heroes. Searches for these were not run separately because of the tool-call budget. Treat them as unverified or open.
- No source quantified how many award winners use sound.

## Q4. What do designers and forecasters predict for 2027-2028?

### Takeaway
All of these are projections. Forecasters converge on: (1) **proof of human craft** as the premium signal once AI makes polish cheap, (2) **personalized or generative entry points** replacing the static homepage or hero, (3) **conversational "oracle" navigation**, (4) **spatial depth on flat screens**, and (5) **designing for machine readers (MX)**. Studio voices (Active Theory) stress that AI handles about 80% of production and the human-crafted last 20% is the differentiator.

### Cited Findings
- **[PROJECTION, Graticle Design, agency blog, likely Jan 2026, no named author]** Seven 2027 predictions:
  - "Death of navigation / rise of the Oracle interface," where a conversational prompt replaces menus
  - Ambient, environmentally reactive design
  - "The Anti Aesthetic and Radical Proof": polish is cheap, so it signals artificiality, and raw, verifiable content builds trust
  - "Proof of Personhood as the Primary Aesthetic," including human error as a quality signal and "Human Made" badges with cryptographic proof
  - "The End of the Static Homepage," with per-session landing experiences becoming a default CMS feature by 2027
  - "Spatial UI without the headsets": layered depth and cursor-reactive lighting
  - Decentralized identity

  Going out, per Graticle: mega menus, static homepages, stock photos, pixel-perfect template layouts, flat design, and bright, dense "shouting" designs. — [Graticle](https://graticle.com/blog/way-too-early-2027-web-design-predictions/)
- **[PROJECTION, aggregated agency blogs]** Hero messages personalized by referral source ("a different hero message to a visitor arriving from a LinkedIn ad versus organic search"), stock heroes replaced by unpolished real footage, hero carousels and overly long hero intro animations listed as things to skip. — [WebFX](https://www.webfx.com/blog/web-design/web-design-trends/); [Sitewired](https://www.sitewired.com/designing-websites/web-design-trends-for-2027); [Click.blue](https://www.click.blue/insights/web-design-trends-2027); [GIT Infosys](https://www.gitinfosys.com/new-web-design-trends) (via search summary; I could not attribute individual quotes to individual pages)
- **[STUDIO VIEW, Active Theory ECD Louis Ansa, 12 Aug 2026]** "AI Gets You to 80% of the Work; We've Always Been Interested in the Magic of the Remaining 20%." Also: "the doors we see are only the ones AI gives us," "we don't bet on volume, we bet on quality," and "Productivity at any cost is not the way to go." He criticizes brands that copied Spotify Wrapped: "mostly mediocre." — [Top Interactive Agencies](https://www.topinteractiveagencies.com/digital/agency/leaders/ai-gets-you-to-80-of-the-work-weve-always-been-interested-in-the-magic-of-the-remaining-20-louis-ansa-on-active-theory-fueled-by-curiosity/)
- **[OBSERVED, StudioMeyer, May 2026]** The trend nobody predicted was the AI readability layer (schema, llms.txt, agents.json): "Sites that skipped this layer fell out of AI Overviews on Google." Sustainable web design "has not yet become a primary buying criterion," and the author suggests 2027 might be different. — [StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8)
- **[TREND FRAMING, Envato, Mar 2026]** "Machine Experience (MX)" design means structuring sites so AI systems can read and summarize them. Motion is shifting from overuse to purposeful micro-interaction (cites Lusion). — [Envato](https://elements.envato.com/learn/web-design-trends)
- **[VENDOR, Figma]** Development trends lean toward server-first performance, agentic interfaces and headless architectures. — [Figma: Web Development Trends](https://www.figma.com/resource-library/web-development-trends/). Agentic chatbots: Figma's 2025 AI report says 51% of Figma users working on AI products are building agents. — [Figma: Web Design Trends](https://www.figma.com/resource-library/web-design-trends/)
- **[SURVEY, Creative Boom State of Creativity 2026]** Intention and purpose is "the one trend that never goes out of fashion." The field is split between minimalism and maximalism and between hand-craft and templates, with no clear winner. — [Creative Boom](https://creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/)
- **[TECH ENABLER]** WebGPU is now the forward path in Three.js (Bruno Simon's rebuild in TSL; a Three.js Journey WebGPU update is in progress; the first Three.js Conference took place in Sep 2026). — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html); [Codrops](https://tympanus.net/codrops/2026/07/16/meet-the-speakers-of-the-first-three-js-conference/)

### Inferences
- For 2027-2028, the strongest defensible bet combines **human proof** (visible process, imperfection, authored decisions, real artifacts) with **real-time GPU craft**: AI can generate the template, but a hand-tuned, physically convincing interaction is costly to fake. Ansa's 80/20 framing and Graticle's "proof of personhood" point the same way.
- **Adaptive heroes** that change by visitor, time or context are forecast but not yet seen in award winners. A portfolio hero that visibly responds to who or when the visitor is (with a clear tell) would be ahead of the curve, though the evidence base here is agency blogs.
- An agent-readable layer (llms.txt, structured data) is becoming table stakes and pairs naturally with any conversational hero.

### Gaps
- No primary 2027-2028 forecasts were found from Pentagram, Studio Freight/Darkroom, Locomotive, Lusion, Resn, 14islands, Webflow, Framer or Adobe. Lusion's Codrops profile was unreadable (403).
- No 2026 Awwwards Conference agenda or talk content was found.
- Figma's "State of the Designer 2026" figures quoted by Nexal Growth (e.g. "89% faster iteration") could not be verified. — [Nexal Growth](https://nexalgrowth.com/figma-web-design-trends-2026/)

## Q5. Which hero patterns are now saturated clichés in 2026?

### Takeaway
The most clearly documented 2026 clichés are the **"vibe-coded / AI-default" hero**: a centered Inter headline, one serif-italic accent word, a pill badge above the H1, lavender "AI purple" gradients, glows, and permanent dark mode. Alongside it: glassmorphism and liquid glass, bento grids, gradients and gradient mesh, giant blob heroes, Spline-scene heroes, Y2K nostalgia, motion for its own sake, and, newly, dithered/ASCII heroes. Typewriter roles, particle fields and Spline scenes are standard in open-source portfolio templates.

### Cited Findings
**The AI or vibe-coded look (the strongest evidence):**
- An audit of **1,590 Show HN landing pages** by Adrian Krebs found 16 deterministic CSS/DOM "slop" patterns:
  - **Fonts:** Inter for everything, "especially the centered hero headline"; the same font combos (Space Grotesk, Instrument Serif, Geist); "Serif italic used as the accent font for one hero word in an otherwise-Inter page"
  - **Color:** "VibeCode Purple"; permanent dark mode with medium-grey body text and all-caps labels; barely passing contrast; "gradients everywhere"; large colored glows and box-shadows
  - **Layout:** "Centered hero set in a generic sans"; "Badge positioned right above the hero H1"; colored top or left borders on cards; identical icon-topped feature cards; numbered 1-2-3 steps; stat banner rows; emoji nav icons; all-caps headings
  - **Results:** 22% heavy (4 or more patterns), 32% mild, 46% clean. The page notes shadcn/ui defaults and glassmorphism as further fingerprints. Published 22 Apr 2026, updated 6 Oct 2026; 333 points on Hacker News.

  — [DevelopersDigest: AI Design Slop](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
- A Reddit-mined dataset (3.2M posts, 47 subreddits) ranks shadcn/Tailwind defaults and the "AI purple" gradient as the top visual tells of AI-built sites. — [GitHub: vibecoded-design-tells](https://github.com/JCarterJohnson/vibecoded-design-tells)
- Unguided models asked for a landing page "almost always" produce Inter, purple gradients on white and little motion. — [Design+Code](https://designcode.io/articles/avoid-ai-slop-vibe-coded-landing-pages); see also [Fountain Institute: 7 signs a UI has been vibe coded](https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui); [Regards: make a website look less vibe coded](https://www.regards.design/blog/make-website-look-less-vibe-coded)
- Shader heroes are now an AI commodity too: an open-source directory of "AI interfaces built with Claude" ships hero sections, GLSL shaders, 3D components and landing pages in React, Tailwind and Three.js, ready to "plug into your AI agent and ship faster." — [GitHub: claude-directory](https://github.com/pulkitxm/claude-directory)

**Creative-community "so over it" list (Creative Boom State of Creativity 2026 survey, anonymous respondents):**
1. AI slop
2. AI caricature portraits
3. Glassmorphism and liquid glass
4. Gradients (described as an AI-tool default)
5. Lazy minimalism ("minimalism without soul")
6. Lazy maximalism
7. Canva and template culture
8. Y2K nostalgia
9. Bento grids ("but can't stop using them")
10. Motion for motion's sake

— [Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/)

**Blobs, gradient mesh and Spline:**
- The giant-blob hero is a 2024 trend that 2026 articles kept recycling. Organic blobs "almost never ship" on conversion-critical flows. "A site with a single Spline scene in the hero loads 800kB to 2MB of JavaScript runtime before the user sees anything." — [StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8)
- "Four years of glass cards, gradient mesh and rounded-corner SaaS heroes" pushed designers toward dithering. — [Effect.Labs](https://effect-labs.com/en/pages/blog/dither-effect-website.html)

**Template-portfolio staples (evidence of commoditization, not of sentiment):**
- Open-source portfolio templates routinely combine a typewriter headline, an animated canvas planet hero, particle fields "with dynamic connection lines," and Spline/R3F scenes. One template's PR adds a looping typewriter. A redesign PR elsewhere explicitly removed the typewriter and particles in favor of a custom design. A popular template is a 3D keyboard "where every keycap is a skill." — [GitHub: Strike2Verse typing animation PR](https://github.com/Strike2Verse/dev-portfolio-template/pull/6); [DEV: R3F particle hero](https://dev.to/deltacraft/build-a-stunning-3d-portfolio-with-react-three-fiber-step-by-step-59jk); [GitHub: DevVaradPatil Spline + R3F](https://github.com/DevVaradPatil/portfolio-new); [GitHub: ph-dev-labs redesign PR](https://github.com/ph-dev-labs/main-portfolio/pull/1); [GitHub: Naresh-Khatri 3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio); [CodePen: particle hero](https://codepen.io/Himanshu-Santani-the-bold/pen/PwPzPdW?anon=true&view=pen)

**Other things to skip:**
- Hero carousels and overly long intro animations that delay comprehension. — [2027 trend pieces via search summary, e.g. GIT Infosys](https://www.gitinfosys.com/new-web-design-trends)
- Animation "has been through a phase of overuse," with fade-ins on every element and slow transitions. — [Envato](https://elements.envato.com/learn/web-design-trends)
- Dithering and ASCII are now "no longer novel." — [Icons8](https://icons8.com/blog/articles/design-trends-for-2027/) (search summary)

**Conflicts to note:**
- **Bento grids:** "Held up… not a fad" ([StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8)), versus on creatives' over-it list ([Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/)). Read this as functional but aesthetically exhausted.
- **Glassmorphism:** Returning with purpose ([Envato](https://elements.envato.com/learn/web-design-trends)), versus over and unperformant ([Creative Boom](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/); [Grafit](https://www.grafit.agency/blog/why-you-shouldnt-use-the-liquid-glass-effect-on-your-website-yet)).
- **Dark mode:** Held up as a standard ([StudioMeyer](https://dev.to/studiomeyer_io/web-design-trends-2026-what-actually-held-up-after-six-months-23p8); [Figma](https://www.figma.com/resource-library/web-design-trends/)), but *permanent* dark mode with grey text is an AI-slop tell ([DevelopersDigest](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)).

### Inferences
- In practice, the "generic 2026 portfolio hero" is a dark background, a centered Inter or Geist headline with one Instrument Serif italic word, a pill badge ("Available for work"), a purple or blue glow or gradient mesh, a glass card, a typewriter role line, a particle or Spline background, magnetic buttons, and a bento grid below. Each piece is now an AI default or a template default.
- Dithering/ASCII and Paper-style shader backgrounds are next in line to become cliché in 2027, because they became one-click components in 2026.
- To feel "never done before," a redesign should avoid these defaults *at the token level* (font, accent color, layout symmetry, badge, glow), not just swap the 3D object.

### Gaps
- I found no source that explicitly calls out these as clichés: magnetic buttons, noise/grain overlays, 3D globes, "Hi, I'm X" with an emoji wave, or particle-network backgrounds as a design-sentiment matter. Evidence for particles and typewriters is only their ubiquity in templates. Grain was cited as *rising* or taste-signalling ([Effect.Labs](https://effect-labs.com/en/pages/blog/dither-effect-website.html)), not as a cliché.
- The Creative Boom list comes from anonymous survey respondents, and no sample size was given in the fetched content.
- The Krebs audit covers Show HN (mostly SaaS and indie products), not designer portfolios, so it shows what the generic baseline looks like rather than what award juries reject.
