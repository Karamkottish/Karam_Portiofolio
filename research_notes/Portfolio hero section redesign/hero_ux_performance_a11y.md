# Hero Section UX, Performance and Accessibility Requirements for an Animated Canvas/WebGL Portfolio Hero (as of 2026-10-28)

Scope: hard requirements and evidence-based guidelines so a spectacular canvas/WebGL hero on a React/Next.js portfolio does not hurt usability, hiring outcomes, SEO or performance. Notes say which items were fetched and checked in this session and which are canonical references I cited but did not re-fetch ("canonical, not re-fetched"). Numeric targets marked "proposed" are my own inferences built from the cited findings. No standards body publishes them.

---

## 1. Attention and content: how long first-screen attention lasts, and what must be visible in the first 1–5 seconds

### Takeaway
Visitors decide whether to stay in the first ~10 seconds. Recruiters' first screen of a candidate document averages ~7 seconds, and most viewing time (57%) is spent above the fold. So the name, role, value proposition, one proof signal and a primary CTA have to be real HTML text in the first viewport and visible by LCP (≤2.5 s). They must never be gated behind an intro animation.

### Cited Findings
- "Users often leave Web pages in 10–20 seconds." "The first 10 seconds of the page visit are critical" for the decision to stay or leave. Visitors who stay past ~30 s tend to stay much longer. To earn minutes of attention a page must "clearly communicate your value proposition within 10 seconds." The article is dated 11 Sep 2011 and is based on Liu et al. (Microsoft Research), who found dwell time follows a Weibull distribution and that "99% of web pages have a negative aging effect" (the longer someone stays, the less likely they are to leave). — [NN/g, How Long Do Users Stay on Web Pages?](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
- NN/g's 2018 eyetracking (130,000+ fixations, 1920×1080 screens) found users spent ~57% of page-viewing time above the fold and 74% in the first two screenfuls (up to 2160 px), down from 80% above the fold in 2010. The "sharp decrease in attention following the fold" remained. Caveat: the analysis ignores page length, so part of the effect may come from short pages. — [NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- Ladders' 2018 eye-tracking study found recruiters' average initial résumé screen is 7.4 s, up from ~6 s in 2012. Recruiters scan for job titles and subheadings. Simple layouts with clear sections and headings did well. Cluttered layouts, little white space, multiple columns and long sentences did poorly. — [HR Dive](https://www.hrdive.com/news/recruiters-spend-74-seconds-looking-at-your-resume/541582/); [Ladders study PDF](https://csuglobal.edu/sites/default/files/blog-files/theladders-eyetracking-studyc2.pdf)
- Caveats on the Ladders figure: it is a company-run study from 2018. The 2012 baseline was collected during a recession glut of applicants. The 7.4 s measures the decision to keep reading, not a full evaluation. — [ResumeGeni (secondary)](https://resumegeni.com/blog/what-happens-resume-first-6-seconds); [Standout CV (secondary)](https://standout-cv.com/?p=10872)
- Portfolio-specific review times have no rigorous primary source. Halian says hiring managers "typically spend less than three minutes on a portfolio's initial scan," citing an unnamed report — [Halian](https://www.halian.com/article/what-makes-a-great-ux-portfolio). Matej Latin frames it as "only 30 seconds to reject your portfolio," which is a practitioner estimate — [UX Collective](https://uxdesign.cc/only-30-seconds-to-reject-your-portfolio-8cb14ac70674). UXfolio's "State of UX Portfolios 2026" (100+ hiring managers, 5,000+ portfolios reviewed) was announced, but its full report and time figures were not published at search time — [search summary; not verified].
- NN/g advises keeping scroll-driven spectacle below the fold, because users spend most of their time above it, and using it to highlight key CTAs that are already visible above the fold. — [NN/g, Scrolljacking 101 (Sara Paul, 6 Aug 2023)](https://www.nngroup.com/articles/scrolljacking-101/)
- Response-time limits: 0.1 s feels instantaneous, 1.0 s keeps the user's flow of thought uninterrupted, and 10 s is the limit for keeping attention on the dialogue. — [NN/g, Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/)

### Inferences
- **Proposed "first 5 seconds" content contract** (each item is HTML text or an `<img>`, never drawn only into canvas):
  1. **0–1 s (by FCP):** name and role/title as an `<h1>`/subheading. Recruiters scan for job titles, so the role line should read like one (e.g., "Senior Frontend / Creative Developer").
  2. **≤2.5 s (by LCP):** a one-line value proposition (specialty plus outcome) and a primary CTA ("View work", "Contact"), plus a secondary link (résumé/CV, GitHub/LinkedIn).
  3. **Within the first viewport:** one concrete proof signal, such as shipped-product count, notable client/app logos, an App Store link or a metric. This answers "should I keep reading?" inside the ~7–10 s window.
  4. **Never:** headline text that appears only after a multi-second reveal or preloader, or a hero where the role and value proposition sit below the fold.
- Headline reveal choreography should finish within ~1 s (the NN/g flow limit). Interactive or explorative layers can follow, but the reading path must work for someone who never touches the canvas.
- Design for two audiences. The recruiter path needs the role, proof and CTA within ~10 s. The explorer path (peers, creative clients, juries) can hold the spectacle. The canvas should reward the explorer without taxing the recruiter.

### Gaps
- I found no rigorous 2023–2026 eye-tracking or dwell-time study specific to developer or designer portfolios. The numbers come from résumé screening (Ladders) and general web pages (NN/g 2011/2018).
- NN/g's 10–20 s dwell-time research is from 2011, and I found no newer replication.
- I did not fetch NN/g's articles on hero images or auto-forwarding carousels in this session, so no carousel-specific claims are included.

---

## 2. Performance: Core Web Vitals in 2026 and how WebGL/canvas heroes affect them

### Takeaway
The Core Web Vitals "good" thresholds have not changed since INP replaced FID on 12 Mar 2024: LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1, all at the 75th percentile of real users. A `<canvas>` is not an LCP candidate. The hero's LCP will therefore be the HTML headline or a poster image, so the WebGL cost shows up as main-thread blocking: worse INP/TBT, and a later LCP if canvas boot competes with first render. The winning pattern has these parts:
- HTML text over the canvas
- a static poster first
- a client-only dynamic import, started after first paint or at idle
- adaptive DPR and quality
- an on-demand or paused render loop when nothing changes, when the hero is off-screen or when the tab is hidden

### Cited Findings
**Thresholds and lifecycle**
- The Core Web Vitals are LCP (loading) ≤2.5 s, INP (interactivity) ≤200 ms and CLS (visual stability) ≤0.1. Each is assessed at the 75th percentile of page loads, segmented by mobile and desktop, and a page passes only if all three meet the target. All three are "stable." Stable metrics "should not change more than once per year." Pending metrics are held for at least six months. The page was last updated 31 Oct 2024. — [web.dev, Web Vitals](https://web.dev/articles/vitals)
- LCP: "poor values are greater than 4.0 seconds." — [web.dev, LCP](https://web.dev/articles/lcp)
- INP: ≤200 ms is good, >200 ms to ≤500 ms needs improvement, and >500 ms is poor. — [web.dev, INP](https://web.dev/articles/inp)
- CLS poor is >0.25. — [third-party CWV reference table, Mar 2026](https://cdn.jsdelivr.net/npm/bmad-plus@0.9.0/src/bmad-plus/packs/pack-seo/ref/cwv-thresholds.md). I did not re-fetch web.dev's CLS page, though this matches it.
- **Recent change to flag:** INP replaced FID as a Core Web Vital on 12 Mar 2024, and thresholds were unchanged as of Oct 2026 — [Core Web Vitals News, Oct 2026 (secondary)](https://blog.mean.ceo/?p=11564); [web.dev blog, INP is a Core Web Vital (canonical, not re-fetched)](https://web.dev/blog/inp-cwv-march-12). One blog claimed a "March 2026" threshold tightening, but no other source supports it, so treat it as unreliable — [search summary](https://www.amazeinternet.com/blog/core-web-vitals-2026.html).
- Google uses p75 of real-user data over a rolling 28-day CrUX window. CWV acts more as a tiebreaker than a dominant ranking factor. — [third-party guides, search summary](https://www.jorbox.com/blog/core-web-vitals-that-actually-matter) (secondary).

**How LCP treats canvas/WebGL heroes**
- LCP considers only these element types: `<img>`; `<image>` inside `<svg>`; `<video>` (the poster load or first frame, whichever is earlier); elements with a `url()` background image; and block-level elements containing text. "`<svg>` elements are not considered LCP candidates at this time." `<canvas>` is not on the list. — [web.dev, LCP](https://web.dev/articles/lcp)
- Chromium excludes these from LCP: elements with opacity 0; elements that cover the full viewport, which "are likely considered as background rather than content"; and low-entropy placeholder images. The browser stops reporting new LCP entries "as soon as the user interacts with the page (via a tap, scroll, or keypress)." — [web.dev, LCP](https://web.dev/articles/lcp)

**How INP treats hero interactions**
- INP observes mouse clicks, touchscreen taps and key presses. Hovering, zooming and scrolling are not observed. Latency has three phases: input delay, processing duration and presentation delay. — [web.dev, INP](https://web.dev/articles/inp)

**R3F / three.js scaling patterns (official pmndrs docs)**
- `<Canvas frameloop="demand">` renders only when props change. Call `invalidate()` for direct mutations such as controls' `change` events, and note that multiple calls "will not render multiple times." By default a three.js loop "executes 60 times a second." — [R3F, Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- Draw calls: "no more than 1000 as the very maximum," optimally "a few hundred or less." The docs recommend `instancedMesh` (their example uses 100,000 instances), shared geometries and materials, `useLoader` caching, drei `<Detailed distances={[0,10,20]}>` for LOD, and nested `<Suspense>` so a low-quality model shows while the high-quality one loads. — [R3F, Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- `PerformanceMonitor`: `onIncline`/`onDecline` fire when average FPS crosses the bounds (the example toggles dpr 2/1). `flipflops={3}` triggers `onFallback`, after which the monitor shuts down. `onChange({ factor })` gives a value from 0 to 1 that starts at 0.5 (example: `round(0.5 + 1.5 * factor, 1)` for DPR, starting from `useState(1.5)`). `usePerformanceMonitor` is available for nested components. — [R3F, Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- Movement regression: the `performance` state has `current`, `min`, `max` and `debounce` (example `min: 0.1`, `max: 1`, `debounce: 200` ms), plus `regress()`. The Canvas example uses `performance={{ min: 0.5 }}`, and `regress()` does nothing unless the app reads `current`, for example multiplying it into the pixel ratio. — [R3F, Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- Concurrency: in a benchmark of 510 `TextGeometry` instances (~1.5 s of jank when created at once), plain three.js ran at ~5 fps creating them all at once and ~20 fps distributed. React with `startTransition`/`useTransition` stayed near 60 fps in both cases. — [R3F, Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- drei `AdaptiveDpr` scales device pixel ratio with performance, and its upper bound defaults to 2. — [drei performance docs (tessl mirror)](https://tessl.io/registry/tessl/npm-react-three--drei/files/docs/performance.md)

**Device capability detection**
- `@pmndrs/detect-gpu` `getGPUTier()` returns: tier 0 when WebGL is unsupported, the GPU is blocklisted or the device runs below 15 fps; tier 1 at ≥15 fps; tier 2 at ≥30 fps; tier 3 at ≥60 fps. The docs advise a non-WebGL fallback for tier 0. The result includes `isMobile`, `fps`, `gpu` and `type` (`BENCHMARK`, `FALLBACK`, `BLOCKLISTED`, `WEBGL_UNSUPPORTED`, `SSR`, etc.). Benchmarks load from UNPKG by default, or can be self-hosted via `benchmarksURL` for strict CSP. — [detect-gpu README](https://cdn.jsdelivr.net/npm/@pmndrs/detect-gpu@6.0.15/README.md)
- **Recent change to flag:** the maintainers note that the gfxbench.com source data stopped updating in Dec 2025, so new GPUs may not match a benchmark entry and may fall back. — [detect-gpu README (via search summary)](https://cdn.jsdelivr.net/npm/@pmndrs/detect-gpu@6.0.15/README.md)

**Off-main-thread rendering**
- `OffscreenCanvas` decouples canvas from the DOM. Through `transferControlToOffscreen()` and a Worker, WebGL rendering and `requestAnimationFrame` can run off the main thread. It is "Baseline Widely available… across browsers since March 2023," though "some parts… may have varying levels of support." — [MDN, OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas)

**Next.js deferral (docs lastUpdated 2026-03-10)**
- `next/dynamic` is a composite of `React.lazy()` and Suspense. `dynamic(() => import('../components/C'), { ssr: false })` disables prerendering, but "`ssr: false` is not allowed with `next/dynamic` in Server Components. Please move it into a Client Component." A `loading: () => …` option renders a fallback while the chunk loads. External libraries can be loaded on demand with `await import('lib')`. "When a Server Component dynamically imports a Client Component, automatic code splitting is currently not supported." — [Next.js, Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading)
- Background tabs: `requestAnimationFrame()` callbacks are paused in most browsers in background tabs or hidden iframes. The Page Visibility API (`document.visibilityState`, `visibilitychange`) lets apps pause work. — [MDN, Page Visibility API (canonical, not re-fetched)](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

**Budgets and real-world costs**
- Alex Russell's 2023 "Performance Inequality Gap" estimated that serving the global P75 of devices and networks leaves room for roughly ~150 KiB of HTML/CSS/fonts and ~300–350 KiB of gzipped JavaScript. — [Infrequently Noted (via search summary)](https://infrequently.org/2022/12/). His 2024 edition sets separate budgets for 3 s and 5 s first loads on P75 devices, for JS-heavy versus markup-centric stacks. A secondary summary reported much tighter JS-heavy figures (75 KiB at 3 s, 100 KiB at 5 s), which I could not verify and which may mean something different, so treat them as unverified — [Infrequently Noted 2024](https://www.infrequently.org/page/2/). A 2026 summary reports that fewer than half of origins pass CWV for mobile users — [Jim Nielsen notes (secondary)](https://notes.jim-nielsen.com/n/2025-07-11-1311/).
- Developer reports: a "simple" three.js scene drove a 2017 MacBook Pro's fans to 6,800 rpm and made it lag — [three.js forum](https://discourse.threejs.org/t/macbook-cpu-going-warpspeed-while-windows-pc-does-not-even-notice/28434). A WebGL portfolio with heavy assets (~10 MB) "took a long time to load even on a fast connection" — [three.js forum](https://discourse.threejs.org/t/my-brand-new-personal-portfolio/81864.md). A common GPU-side culprit is recompiling materials every frame because uniforms changed type, which Spector.js can expose — [svilenkovic, WebGL best practices](https://svilenkovic.com/3d/webgl-best-practices).

### Inferences
- **LCP implication:** because canvas is never the LCP element and full-viewport elements can be dropped as "background," the hero's LCP is the `<h1>`/value-prop text block (or a non-full-bleed poster `<img>`). Fading that headline in from `opacity: 0` delays LCP, because opacity-0 elements are excluded until visible. Render the headline visible in the server HTML and animate only `transform` or the canvas layer.
- **INP implication:** WebGL boot work (shader compilation, texture uploads, geometry generation) is long main-thread work. If it runs while the user taps a CTA, it inflates input delay. Defer it, chunk it with `startTransition`, or move it to an OffscreenCanvas worker. Cursor-follow and hover effects do not count toward INP, but the rAF work they cause can still delay the next click's presentation.
- **CLS implication:** position the canvas and poster absolutely inside a hero with fixed dimensions (e.g., `min-height: 100svh` set in CSS, not JS). Swapping poster for canvas then causes zero layout shift.
- **Proposed reference architecture (Next.js App Router):**
  1. A Server Component renders the hero copy and CTAs as HTML (the LCP element), plus a static poster (AVIF/WebP `<img>` with `fetchpriority="high"`, or a CSS gradient) sized to the hero.
  2. A small `'use client'` `HeroCanvasGate` decides whether to load the scene at all. It skips the scene when `prefers-reduced-motion: reduce` is set, Save-Data/2G is detected, `getGPUTier()` returns tier 0 or WebGL is unavailable, or the scene would sit off-screen. In those cases the poster stays.
  3. When allowed, after `window.load`, call `requestIdleCallback` with a `timeout` of ~1–2 s (falling back to `setTimeout` where it is unsupported), then `dynamic(() => import('./HeroScene'), { ssr: false, loading: () => null })`.
  4. Fade the canvas in over the poster only after its first frame renders (opacity on the canvas is irrelevant to LCP).
  5. At runtime, use `PerformanceMonitor` with DPR clamped to `[1, min(devicePixelRatio, 2)]` (≈1.5 cap on mobile), `flipflops={3}` and `onFallback` to drop to the poster or a low-quality mode. Set `performance={{ min: 0.5 }}` and call `regress()` during heavy interaction. Use `frameloop="demand"` whenever the scene is idle.
  6. Stop the loop when the hero leaves the viewport (an IntersectionObserver setting the frameloop to `'never'`, or not invalidating) and on `visibilitychange`. Consider pausing after N seconds without input to save battery and heat on laptops and phones.
  7. Geometry and draw calls: share materials, use instancing, keep draw calls ≤ a few hundred (≤100 is a comfortable hero target), and compress textures and models (KTX2/Basis, Draco/Meshopt).
- **Proposed numeric targets** (my targets, set with margin under the official CWV limits):
  - Field (p75, mobile): LCP ≤2.0 s, INP ≤150 ms, CLS ≤0.05. The official "good" limits are 2.5 s / 200 ms / 0.1.
  - Lab (Lighthouse mobile): Performance ≥90, TBT ≤200 ms, no single long task from scene init >50–100 ms after first interaction is possible.
  - JS: the initial route bundle before the scene ≤ ~150 KB gzipped. The deferred hero-scene chunk (three/R3F/drei subset plus scene code) should be measured with a bundle analyzer and kept to roughly ≤250–300 KB gzipped, loaded only on capable devices. This stays within Russell's 2023 global-P75 envelope of ~300–350 KiB JS total.
  - Assets: total hero textures and models ≤1–1.5 MB on mobile and ≤3 MB on desktop, compressed.
  - Frame time: ≤16.7 ms (60 fps) on desktop and mid-to-high mobile, with ≤33 ms (30 fps) as the floor before degrading quality. This mirrors detect-gpu's tier 2/3 boundaries.
  - DPR: ≤2 on desktop and ≤1.5 on mobile, adaptive.

### Gaps
- I did not check the W3C LCP spec or Chromium source to confirm that canvas is never reported. The inference rests on web.dev's element list.
- I found no quantitative study of the battery or thermal cost of WebGL heroes on mobile. The evidence is anecdotal (forum fan-speed reports).
- I did not verify Safari support for `requestIdleCallback` this session, so plan a `setTimeout` fallback.
- I did not measure the gzipped bundle size of three.js/R3F/drei. The 250–300 KB scene-chunk target is an estimate to validate with `@next/bundle-analyzer`.
- I could not verify the exact KiB figures in Russell's 2024 and 2026 budget tables.
- I did not verify three.js `compileAsync` / `KHR_parallel_shader_compile` details for non-blocking shader compilation.

---

## 3. Accessibility: WCAG 2.2 requirements for motion, reduced-motion preferences, canvases and contrast

### Takeaway
The compliance baseline in 2026 is still WCAG 2.2 AA. WCAG 3.0 is a Working Draft and explicitly not for conformance claims, with Candidate Recommendation expected around Q4 2027 at the earliest. For a looping WebGL hero, the binding rules are:
- **2.2.2 Pause, Stop, Hide (Level A):** any auto-starting motion that lasts >5 s and runs alongside other content needs a pause/stop/hide mechanism. This includes motion triggered by hover or scroll-into-view.
- **2.3.1 (Level A):** no more than 3 flashes in any one second.
- **2.3.3 (AAA):** interaction-triggered motion should be possible to disable. In practice, honor `prefers-reduced-motion`.

### Cited Findings
- **SC 2.2.2 Pause, Stop, Hide (Level A):** "For any moving, blinking or scrolling information that (1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless the movement… is part of an activity where it is essential." Auto-updating content has "no five second exception." Content that starts on hover, focus or scroll-into-view still counts as starting automatically. The pause mechanism must not "tie up the user or the focus," and content that pauses only while focused does not qualify. Preloader animations "can be considered essential" when interaction is impossible for everyone during that phase and the content is not presented in parallel. The sufficient technique is G4 (pause and restart from where it was paused). The failures are F16 (non-essential scrolling content) and F7 (an object or applet moving for more than five seconds). — [W3C, Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- **SC 2.3.1 Three Flashes or Below Threshold (Level A):** "Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds." A general flash is a pair of opposing luminance changes of ≥10%, where the darker image is below 0.80 relative luminance. Flashes pass if their combined concurrent area is ≤0.006 steradians (25% of any 10° visual field), estimated as a 341×256 px rectangle at 1024×768. Tools include Trace Center PEAT, and technique G15 covers checking with a tool. — [W3C, Understanding 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
- **SC 2.3.3 Animation from Interactions (Level AAA):** "Motion animation triggered by interaction can be disabled, unless the animation is essential." Motion animation "does not include changes of color, blurring, or opacity." Parallax, where backgrounds move at a different rate from foregrounds, is the canonical example. Sufficient technique C39 is "Using the CSS prefers-reduced-motion query to prevent motion." Vestibular reactions include "nausea, migraine headaches, and potentially needing bed rest to recover." — [W3C, Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- **`prefers-reduced-transparency`:** the values are `no-preference` and `reduce`, set through OS settings (e.g., macOS Accessibility > Display > Reduce transparency). It is not Baseline. Chrome/Edge 118+ and Opera 104+ support it. Firefox 113+ has it behind `layout.css.prefers-reduced-transparency.enabled` (disabled by default per caniuse). Safari, including iOS, does not support it. — [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency); [caniuse](https://caniuse.com/mdn-css_at-rules_media_prefers-reduced-transparency); [Mozilla bug 1736914](https://bugzil.la/1736914)
- **WCAG 3.0 status (flag):** the latest Working Draft I found is dated 3 Mar 2026. Some mirrors show a 10 Sep 2026 version, which I could not confirm. The draft has 44 guidelines and 181 provisions with Bronze/Silver/Gold levels, and says it is "inappropriate to cite this document as other than a work in progress." — [W3C WCAG 3.0 WD 2026-03-03](https://www.w3.org/TR/2026/WD-wcag-3.0-20260303/). AbilityNet expects a Candidate Recommendation in Q4 2027 and a full Recommendation no earlier than 2028 (an estimate) — [AbilityNet](https://abilitynet.org.uk/resources/digital-accessibility/what-expect-wcag-30-web-content-accessibility-guidelines). One vendor blog wrongly dates WCAG 2.2 to April 2026; WCAG 2.2 became a W3C Recommendation in Oct 2023 — [Accesstive (unreliable)](https://accesstive.com/blog/wcag-2-2-vs-wcag-3-0/).
- **Other WCAG 2.2 criteria that apply to the hero** (canonical, not re-fetched):
  - 1.4.3 Contrast (Minimum, AA): 4.5:1 for normal text, 3:1 for large text — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
  - 1.4.11 Non-text Contrast (AA): 3:1 for UI components and focus indicators — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
  - 2.1.1 Keyboard (A) — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
  - 2.4.11 Focus Not Obscured (Minimum) (AA, new in 2.2) — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
  - 2.5.8 Target Size (Minimum) (AA, new in 2.2): 24×24 CSS px — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
  - 1.4.2 Audio Control (A): audio that plays automatically for more than 3 s needs pause/stop or independent volume — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)
  - 4.1.2 Name, Role, Value (A) — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

### Inferences
**Proposed accessibility checklist for the hero**
- [ ] **Pause control (2.2.2, Level A, mandatory):** a continuously animating WebGL background that loops for more than 5 s alongside the headline needs a visible, keyboard-operable pause/play button.
  - Make it a `<button aria-pressed>` with an accessible name ("Pause background animation"), at least 24×24 px, with 3:1 contrast.
  - Pausing means freezing the frame, which satisfies G4.
  - Persist the choice in `localStorage` (with try/catch).
  - Do not rely on "pauses while hovered."
- [ ] **Reduced motion (2.3.3 / C39):** under `prefers-reduced-motion: reduce`, don't start the rAF loop at all, and show the poster or a single rendered frame.
  - Disable parallax, cursor-follow camera moves, scroll-linked transforms and smooth-scroll libraries (Lenis etc.).
  - Opacity and color crossfades may stay, since they are excluded from "motion animation."
  - Listen for `matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', …)` so the page reacts live.
  - In Framer Motion, use `useReducedMotion()` / `MotionConfig reducedMotion="user"`.
- [ ] **No flashing (2.3.1):** avoid strobe-like luminance swings (≥10% luminance reversals more than 3×/s) over large areas, especially saturated red. If any glitch or flash effect exists, check a screen capture with PEAT or a similar photosensitivity tool.
- [ ] **Decorative canvas semantics:**
  - Give the canvas `aria-hidden="true"` and keep it out of the tab order.
  - Duplicate all meaningful content (name, role, CTAs) in the DOM above the canvas.
  - Set `pointer-events: none` on the canvas wherever it overlaps text and links.
  - If the canvas carries meaning (e.g., an interactive project globe), offer `role="img"` + `aria-label`, or a DOM list equivalent, plus keyboard controls (arrow keys/Tab through hotspots) with visible focus.
- [ ] **Contrast over moving backgrounds (1.4.3):** ensure 4.5:1 against the brightest or worst-case frame, not the average frame.
  - Use a scrim or gradient behind the text, a solid text plate, or a constrained shader palette.
  - Test by sampling several frames, since animated backgrounds can break contrast mid-loop.
- [ ] **`prefers-contrast: more`:** raise scrim opacity and thicken focus rings.
- [ ] **`prefers-reduced-transparency: reduce`:** replace glassmorphism and `backdrop-filter` with solid surfaces. Because Safari and default Firefox lack support, make legibility work without the query.
- [ ] **Focus:** CTAs get visible focus indicators (3:1). Sticky headers and overlays must not obscure focused elements (2.4.11). Add a skip link, and never trap focus in the canvas.
- [ ] **Sound:** off by default, with an explicit opt-in toggle (see section 4) to satisfy 1.4.2.

### Gaps
- I did not fetch vestibular disorder prevalence figures (e.g., Vestibular Disorders Association statistics) or WebAIM's motion and contrast guidance this session.
- I found no authoritative ARIA pattern specific to WebGL canvases. The recommendations above follow general ARIA practice and were not checked against a source this session.
- I found no tool guidance for measuring text contrast over an animated WebGL background.

---

## 4. Interaction design: discoverability, scroll-jacking, touch parity, cursors, preloaders, sound

### Takeaway
Hidden interactions should be optional delight with a light affordance cue, never the only path to content. Scroll-jacking measurably disorients users and should be kept out of the hero and off mobile. Full-screen preloaders that block already-available content work against the 1 s flow and 10 s attention limits. Sound must be muted by default, and browsers block it anyway until a user gesture.

### Cited Findings
- **Scrolljacking (NN/g, Sara Paul, 6 Aug 2023):** it "hijacks" control and changes scroll speed or direction. Most participants were at least mildly disoriented, and some clicked away or refreshed. Long scrolljacks made users think scrolling was broken. Users fell back to dragging the scrollbar. Problems were worst with altered rate or direction combined with text to read, and amplified on mobile. Horizontal scrolljacks confused users. Sticky navigation helped recovery. Conclusion: "scrolljacking leads to more user pain than benefits." NN/g's recommendations if a team insists:
  - justify it with functional value
  - tune the rate (neither too fast nor too slow)
  - mix in normal-scroll sections
  - keep direction consistent
  - keep text minimal
  - avoid it on mobile or build a mobile-specific version
  - place it below the fold

  — [NN/g, Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)
- Short scrolljacks after which normal scrolling resumed quickly (BBC News example) kept users oriented. — [NN/g, Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)
- **Touch versus cursor parity:** feedback on a three.js portfolio said it seemed built for touch and was "too long" to scroll with a mouse, and that it broke on window resize. — [three.js forum](https://discourse.threejs.org/t/interactive-developer-portfolio-using-three-js/94305)
- **Loading and preloaders:** NN/g's limits are 0.1 s / 1 s / 10 s. For operations over ~10 s, show a percent-done indicator that should never stall or reset. — [NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/); [UX Tigers (Nielsen), progress indicators](https://www.uxtigers.com/post/progress-indicators). Stricter third-party advice is to show a progress indicator for anything over ~1 s and to use spinners only up to ~5 s. — [Adobe XD Essentials](https://blog.adobe.com/en/publish/2016/09/06/xd-essentials-best-practices-for-animated-progress-indicators); [Uiverse (secondary)](https://uiverse.io/blog/The-Quest-for-The-Perfect-Progress-Indicator-Your-Last-Resort-for-Slow-Loading-Issues)
- WCAG treats a preloader animation as potentially "essential," with no pause control needed, only when interaction is impossible for all users during preload and nothing else is presented in parallel. — [W3C, Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- **Sound:** WCAG 1.4.2 requires a pause/stop or volume control for audio that plays automatically for more than 3 s — [W3C (canonical, not re-fetched)](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html). Chrome's autoplay policy blocks autoplay with sound until the user interacts with the domain — [Chrome for Developers, Autoplay policy (canonical, not re-fetched)](https://developer.chrome.com/blog/autoplay).

### Inferences
- **Preloader rule (proposed):** no full-screen preloader in front of the hero copy. The HTML hero is usable immediately and the scene loads behind the poster. If a loader is unavoidable (e.g., an interactive 3D "enter" experience):
  - aim for ≤1 s and never let it run more than ~3 s on a typical connection
  - show determinate progress
  - offer "Skip intro"
  - skip it on repeat visits (cached flag or assets)
  - never let it delay the `<h1>`
- **Discoverability:** if the canvas responds to cursor or drag, add one subtle cue, such as a small "Move your cursor / drag to explore" label or an auto-played hint gesture that fades after first interaction or ~5 s. The cue must not obscure the CTA. Nothing required for navigation or hiring evaluation should live only inside the canvas.
- **Touch parity:**
  - Map hover-driven effects to an ambient idle animation, or to tap/drag on coarse pointers (`@media (pointer: coarse)` / `(hover: none)`).
  - Use `touch-action: pan-y` on the canvas so vertical page scroll is never captured.
  - Avoid gyroscope effects unless opt-in (iOS permission prompts) and disabled under reduced motion.
- **Scroll:** keep native scroll in and directly below the hero. Scroll-linked effects may *observe* scroll (e.g., the scene reacting to scroll position) without *overriding* it. Disable smooth-scroll hijacking under reduced motion and on mobile.
- **Custom cursors (unsourced best practice):**
  - keep the native cursor, or ensure the custom one has zero lag (it has to update every frame)
  - never hide the cursor over text and links
  - disable it on `(pointer: coarse)` and under reduced motion
  - keep native focus indicators for keyboard users
- **Sound:** muted by default. Offer an explicit, labeled toggle with persistent state, and start audio only after a user gesture.

### Gaps
- I fetched no primary research on the usability cost of custom cursors.
- I found no research on how well onboarding hints or affordance cues work for canvas interactions.
- I found no source giving a defensible maximum preloader duration specifically for portfolio sites. The guidance above is extrapolated from NN/g's response-time limits.

---

## 5. What critics and juries say about where award-style portfolios fail usability

### Takeaway
Awwwards officially weights Usability at 30% of the score, but its public evaluation page does not define usability or mention performance or accessibility. Award success therefore does not certify hiring-relevant usability. NN/g evidence (scrolljacking) and developer forum reports (overheating laptops, multi-MB loads, mouse/touch mismatch) point to the same recurring failure modes.

### Cited Findings
- Awwwards' official criteria are Design 40%, Usability 30%, Creativity 20% and Content 10%. Honorable Mentions go to sites "scored 6.5 or more from the jury." SOTD winners are reviewed by the developer jury against Developer Guidelines, and a score "higher than a 7" earns a Developer Award. The page does not define Usability and does not mention performance, accessibility or semantics. — [Awwwards, About Evaluation](https://www.awwwards.com/about-evaluation/)
- Third-party (jury-member) blogs report a minimum of 18 jurors per site, with the three scores furthest from the average removed, and describe Usability as covering "navigation, clarity, performance, responsiveness, accessibility." This is not on the official page I fetched, so treat it as secondary. — [Utsubo](https://www.utsubo.com/blog/award-winning-website-design-guide); [hontran.dev](https://www.hontran.dev/blog/awwwards-judging-criteria)
- An older (2021) article lists six criteria, including mobile and developer. This conflicts with the current four-criterion model and probably reflects a past rubric. — [UX Planet](https://uxplanet.org/best-website-designs-of-2021-and-what-they-have-in-common-5a49e3c972fa)
- NN/g's 2023 study concludes that scrolljacking, a staple of award-style sites, "leads to more user pain than benefits." — [NN/g](https://www.nngroup.com/articles/scrolljacking-101/)
- Developer community reports: fans at 6,800 rpm and lag on a 2017 MacBook Pro from a simple three.js scene — [three.js forum](https://discourse.threejs.org/t/macbook-cpu-going-warpspeed-while-windows-pc-does-not-even-notice/28434). A portfolio that took "a long time to load even on a fast connection" — [three.js forum](https://discourse.threejs.org/t/my-brand-new-personal-portfolio/81864.md). A portfolio built for touch that was too long to scroll with a mouse and broke on resize — [three.js forum](https://discourse.threejs.org/t/interactive-developer-portfolio-using-three-js/94305).
- At the web level, a 2026 summary of Alex Russell's analysis says fewer than half of origins pass Core Web Vitals for mobile users, and that mobile JS payloads have roughly doubled since 2015. — [Jim Nielsen notes (secondary)](https://notes.jim-nielsen.com/n/2025-07-11-1311/)

### Inferences
- The recurring failure modes form a "don't" list:
  1. content gated behind preloaders or intro animations
  2. scroll-jacking or smooth-scroll hijack in the hero
  3. hover-only interactions with no touch equivalent
  4. uncapped DPR and a 60 fps loop that never pauses (heat, fans, battery)
  5. multi-MB unoptimized assets
  6. text over moving imagery with uncontrolled contrast
  7. key information (role, contact) available only inside the canvas
  8. ignoring reduced-motion preferences
- To satisfy both a jury and a recruiter, the spectacle has to be additive. A jury rewards creativity (20%) and design (40%), while usability (30%) and real-user metrics decide whether a recruiter gets the role, proof and CTA in under 10 s.

### Gaps
- I did not locate specific HN or Reddit threads on "beautiful but unusable portfolios" in this session, so I cannot quote them.
- I did not fetch the Awwwards Developer Guidelines document, which defines what the developer jury checks.
- I found no NN/g critique aimed specifically at award-winning portfolios.

---

## 6. Measurement: how to test the hero and what budgets to set

### Takeaway
Use lab tools (Lighthouse, Chrome DevTools Performance, WebPageTest, Spector.js) to iterate and real-user monitoring (CrUX, the `web-vitals` library, Vercel Speed Insights) to judge results. Google's verdict comes from p75 field data segmented by device, so test on a throttled mid-tier mobile profile and real devices, not just a fast desktop.

### Cited Findings
- CWV pass/fail uses the 75th percentile of page loads, segmented by mobile and desktop. All three metrics must pass. — [web.dev, Web Vitals](https://web.dev/articles/vitals)
- Field evaluation uses a rolling 28-day CrUX window. — [third-party guide (secondary)](https://www.jorbox.com/blog/core-web-vitals-that-actually-matter)
- LCP stops reporting at first interaction, and INP ignores hover and scroll. Lab runs that never interact will not show INP, so INP has to be measured in the field or with scripted interactions. — [web.dev, LCP](https://web.dev/articles/lcp); [web.dev, INP](https://web.dev/articles/inp)
- R3F `PerformanceMonitor` tracks average FPS at runtime and can drive quality changes. — [R3F](https://r3f.docs.pmnd.rs/advanced/scaling-performance). detect-gpu reports a benchmark FPS and tier per device. — [detect-gpu](https://cdn.jsdelivr.net/npm/@pmndrs/detect-gpu@6.0.15/README.md)
- Spector.js captures WebGL frames to find redundant state changes and per-frame material recompiles. — [svilenkovic](https://svilenkovic.com/3d/webgl-best-practices)
- JS budget reference: about 300–350 KiB gzipped JS plus about 150 KiB HTML/CSS/fonts for global P75 (2023). — [Infrequently Noted](https://infrequently.org/2022/12/)

### Inferences
**Proposed test protocol**
1. **Lab, every PR:** Lighthouse mobile (default simulated throttling), plus a DevTools Performance trace at 4× to 6× CPU slowdown.
   - Check: LCP element = `<h1>`/hero text; no long task over 50 ms overlapping first input; scene init split into chunks; CLS = 0 when the poster swaps to the canvas.
   - Use the DevTools Rendering panel to emulate `prefers-reduced-motion` and `prefers-contrast` and to show the FPS meter.
2. **Real devices:** a mid-tier Android phone (e.g., a 2–3-year-old Moto/Samsung A-series) and an iPhone on Safari. Watch 60 s for thermal throttling: FPS should stay above the 30 fps floor, and the device should not get hot. Test a low-power laptop on battery.
3. **WebPageTest:** filmstrip of first render. The `<h1>` and CTA should be visible in the first frames, and nothing important should depend on the canvas.
4. **GPU profiling:** Spector.js frame capture; count draw calls (≤ a few hundred), texture memory and shader compile time.
5. **Field RUM:** `web-vitals` (attribution build) or Vercel Speed Insights. Segment by device class and track the share of sessions where `PerformanceMonitor` fell back. Alert if p75 LCP exceeds 2.0 s or INP exceeds 150 ms.
6. **Accessibility:** run axe/Lighthouse a11y. Test manually with keyboard only (pause button and CTAs reachable, visible focus) and with a screen reader (canvas hidden, content read in order). Turn on OS reduced motion and confirm no rAF loop runs. Check contrast against the brightest frame. If any flash-like effect exists, run PEAT.

**Proposed budget table** (inferences; CWV "good" limits shown for reference)

| Item | Target | Official limit or source anchor |
|---|---|---|
| LCP (p75 mobile) | ≤2.0 s | ≤2.5 s good, >4.0 s poor ([web.dev](https://web.dev/articles/lcp)) |
| INP (p75) | ≤150 ms | ≤200 ms good, >500 ms poor ([web.dev](https://web.dev/articles/inp)) |
| CLS (p75) | ≤0.05 (aim 0) | ≤0.1 good ([web.dev](https://web.dev/articles/vitals)) |
| Initial JS before scene (gzip) | ≤150 KB | ~300–350 KiB JS total for global P75 ([Russell 2023](https://infrequently.org/2022/12/)) |
| Deferred scene chunk (gzip) | ≤250–300 KB, capable devices only | Measure with bundle analyzer (gap) |
| Hero textures/models | ≤1–1.5 MB mobile, ≤3 MB desktop | Forum evidence that ~10 MB loads feel slow |
| Frame time | ≤16.7 ms target; ≤33 ms floor before degrading | detect-gpu tiers 2/3 at 30/60 fps |
| Draw calls | ≤100 hero target; never more than a few hundred | R3F: "a few hundred or less," max ~1000 |
| DPR | adaptive 1–2 desktop, 1–1.5 mobile | drei AdaptiveDpr upper default 2 |
| Headline reveal | ≤1 s, visible in SSR HTML | NN/g 1 s flow limit |
| Preloader | none; if unavoidable ≤1 s ideal, skippable | NN/g 1 s / 10 s limits |
| Motion loop | pause control; off under reduced motion; paused off-screen or hidden | WCAG 2.2.2 (5 s), C39 |

### Gaps
- I did not fetch Vercel Speed Insights docs (metrics collected, sampling, pricing) or Lighthouse's current mobile throttling profile and TBT scoring curve this session.
- I found no published standard for GPU frame-time budgets on portfolio sites. The frame-time targets come from the 60/30 fps conventions and detect-gpu tiers.
