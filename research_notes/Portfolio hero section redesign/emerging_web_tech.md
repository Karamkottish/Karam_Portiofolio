# Emerging Browser Technologies for Novel Hero Visuals (state as of 2026-10-28, with 2027–2028 outlook)

Context for the report writer: the target repo (`package.json`, read locally) is Next.js 16.1.1, React 19.2.3, Tailwind 4, three 0.182 (r182), @react-three/fiber 9.5, @react-three/drei 10.7, framer-motion 12.26 (that is Motion v12) and maath. So the site already ships three.js and R3F, and the stack already meets the React 19 requirement of R3F v10. Statuses below are "shipped in stable" unless marked otherwise. Projections are labeled **[PROJECTION]**.

---

## 1. WebGPU: browser support, what compute unlocks for heroes, three.js WebGPURenderer + TSL maturity, R3F support, WebGL2 fallback

### Takeaway
WebGPU is on by default in Chrome/Edge desktop (since 113), in Safari 26+ on every Apple platform (including iOS), in Firefox on Windows (141+) and macOS (145/147+), and on Chrome Android 12+ with ARM, Qualcomm or Intel GPUs. It is still partial or flag-only on Linux, on Firefox Android and on some Android GPUs, so a WebGL2 fallback is still required. three.js's WebGPURenderer plus TSL is mature enough for production (r171 to r186 is about two years of monthly hardening, and it falls back to WebGL2 on its own). R3F v10, which is WebGPU-first, is still alpha. R3F v9 plus three's `three/webgpu` entry point is the stable route today.

### Cited Findings
**Browser support (authoritative table: W3C gpuweb Implementation Status wiki, last edited 2 Oct 2026)**
- Chromium on Mac, Windows (x86/x64) and ChromeOS: shipped in 113. Android: partial. It shipped in 121 for ARM, Qualcomm and Intel GPUs on Android 12+, and in 139 for Imagination GPUs on Android 16+. Samsung Xclipse and other GPUs are still TBD. Linux: partial. It shipped in 144 for Intel Gen12+ and in 147 for NVIDIA (driver 535.183.01+, Wayland); other GPUs need flags. Windows ARM64: behind a flag. — [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)
- Firefox: Windows shipped in 141. macOS shipped in 145 (macOS 26+) and in 147 (all macOS). Linux is **Nightly only**. Android is **behind a flag** (`gfx.webgpu.ignore-blocklist`). The wiki says "Mozilla expects to ship on Linux in 2026" and expects Android work in 2026. — [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)
- Safari: shipped and on by default in Safari 26 on macOS Tahoe 26, iOS 26, iPadOS 26 and visionOS 26. — [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status); [web.dev: WebGPU is now supported in major browsers (25 Nov 2025)](https://web.dev/blog/webgpu-supported-major-browsers)
- web.dev describes the compute pipeline as general-purpose GPU work for "machine learning inference and training, video processing, and physics simulations". It lists three.js, Babylon.js and Transformers.js as WebGPU-ready, and says Babylon's Snapshot Rendering (Render Bundles) renders scenes "about 10 times faster". — [web.dev](https://web.dev/blog/webgpu-supported-major-browsers)
- Safari 27.0 (17 Sep 2026) adds the WGSL `clip_distances` built-in, so vertex shaders can define custom clip planes. It also adds `srgb-linear` and `display-p3-linear` colour spaces for Canvas and WebGL. — [WebKit: Features for Safari 27.0](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/)
- Spec status: one secondary source calls WebGPU a "Candidate Recommendation Draft" as of Sep 2026 (not verified against W3C). — [Wikipedia: WebGPU](https://en.wikipedia.org/wiki/WebGPU)

**three.js WebGPURenderer + TSL maturity (release history)**
- r171 (29 Nov 2024) added the `three/webgpu` and `three/tsl` entry points, so adopting WebGPU became a single import. — [Utsubo: three.js 2026 changelog](https://www.utsubo.com/blog/threejs-2026-what-changed)
- r182 (Dec 2025) added official manual pages for WebGPURenderer and its post-processing. r183 (18 Feb 2026) renamed `PostProcessing` to `RenderPipeline`, added read-write storage textures in TSL and added a reversed depth buffer. r184 (16 Apr 2026) made `compileAsync()` non-blocking on WebGPURenderer, made **TSL/node materials also run on WebGLRenderer via a compatibility layer**, and added FSR1/TAAU upscaling nodes. r185 (25 Jun 2026) added **WebXR on WebGPURenderer** and clustered (Forward+) lighting. r186 (8 Sep 2026) added `compileComputeAsync()`, **a Gaussian splatting addon**, a SunLight addon with cascaded shadows, and dropped minified builds. — [Utsubo changelog](https://www.utsubo.com/blog/threejs-2026-what-changed)
- Breaking changes to expect: `WebGLCubeRenderTarget` no longer works with WebGPURenderer (r183), premultiplied alpha changed and `positionLocal` no longer includes skinning (r185), and the `rangeFog`/`viewportResolution` TSL exports were removed (r186). — [Utsubo changelog](https://www.utsubo.com/blog/threejs-2026-what-changed)
- Utsubo's verdict is "production-ready for most projects, yes". It also warns that WebGPU "isn't faster everywhere" (citing forum reports of slower scenes), says to profile before migrating for speed alone, and says to test in-app browsers. — [Utsubo changelog](https://www.utsubo.com/blog/threejs-2026-what-changed). An older ICS Media article still called WebGPURenderer "WIP", so sources conflict on the official label. — [ICS MEDIA](https://ics.media/en/entry/250501/)
- TSL compiles one node graph to WGSL (WebGPU) or GLSL (WebGL fallback). — [Svilenković: WebGPU in three.js](https://svilenkovic.com/3d/webgpu-three-js); [ZKO: WebGPU is now safe to ship](https://zko.world/blog/webgpu-threejs-production-ready-quick-take)

**What compute shaders unlock (concrete patterns)**
- The canonical TSL compute particle pattern: position and velocity buffers built with `instancedArray`, updated in an `Fn` kernel and dispatched with `.compute(count)`. The example uses `count = 262144` (2^18) particles and sizes workgroups from device limits. — [Makio64/advanced-threejs-tsl-webgpu-rendering](https://github.com/Makio64/advanced-threejs-tsl-webgpu-rendering)
- CPU-updated particles bottleneck at about 50,000 on typical hardware. WebGPU compute goes "much higher" (secondary source). — [Utsubo: 100 three.js tips](https://www.utsubo.com/blog/threejs-best-practices-100-tips)
- An agent skill for three.js WebGPU + TSL (updated 1 Apr 2026, aligned to r183+) covers renderer setup, TSL shaders and compute particle systems. It is useful as a reference for the build. — [dgreenheck/webgpu-claude-skill](https://cdn.jsdelivr.net/gh/dgreenheck/webgpu-claude-skill@main/README.md)

**React Three Fiber**
- R3F v10 is **alpha only** (latest found: v10.0.0-alpha.6, "Going WebGPU First"). `<Canvas>` renders with WebGPURenderer by default and falls back to WebGL2 while still running TSL. `@react-three/fiber/legacy` gives WebGLRenderer for GLSL `ShaderMaterial`/`onBeforeCompile`. The state key is `renderer` (`gl` is deprecated). — [R3F v10 alpha.6 release](https://github.com/pmndrs/react-three-fiber/releases/tag/v10.0.0-alpha.6); [R3F WebGPU overview (next docs)](https://r3f.docs.pmnd.rs/next/webgpu/overview)
- TSL hooks ship in a separate package, `@react-three/tsl`: `useUniforms`, `useNodes`, `useLocalNodes`, `useRenderPipeline`, `useBuffers`, `useGPUStorage`. They need React 19. — [R3F WebGPU overview](https://r3f.docs.pmnd.rs/next/webgpu/overview)
- Gotcha: WebGPURenderer cannot compile GLSL. A `ShaderMaterial` on a WebGPU canvas renders as a blank default material. — [R3F WebGPU overview](https://r3f.docs.pmnd.rs/next/webgpu/overview)
- v10 ecosystem caveat: a drei release declaring support for fiber@^10 is "still pending", and the docs conflict on whether WebGL stays the default unless you opt in. — [R3F v10 migration guide](https://r3f.docs.pmnd.rs/next/migration/v10)

### Inferences
- With r184's TSL-on-WebGLRenderer layer and WebGPURenderer's built-in WebGL2 backend, **one TSL codebase covers effectively all devices**. Compute-heavy effects (for example 256k–1M+ particles) need a reduced-count path on the WebGL2 backend, where compute is emulated or limited. Design a "quality tier" switch keyed on `navigator.gpu` availability and adapter limits.
- For this repo (three r182, R3F 9.5): upgrade three to r186 for compute pre-compilation and the splat addon. Stay on R3F v9 and construct `WebGPURenderer` manually, or adopt R3F v10 alpha only if the team accepts alpha risk and checks drei compatibility first. Existing GLSL `ShaderMaterial`s must be ported to TSL before switching renderers.
- Novel hero foundations WebGPU makes practical: a GPU-resident particle field that morphs between SDF shapes or typography; real-time fluid or curl-noise advection driven by cursor and scroll; GPU boids reacting to pointer; and a point cloud from a personal scan that disassembles on scroll. Each is a compute kernel plus an instanced draw.
- **[PROJECTION, sourced]** Firefox Linux/Android WebGPU is expected sometime in 2026 per Mozilla via the [gpuweb wiki](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status). If it slips, it lands in 2027. One developer blog claims three.js will move WebGPU to "stable" status by end of 2026 ([vr.org](https://vr.org/articles/webgpu-baseline-2026-three-js-webxr-default)); this is unverified against three.js maintainers.

### Gaps
- No reliable global percentage of WebGPU-capable *visitors* (as opposed to browsers) was found. The remaining Android share (Samsung Xclipse, older Mali) is unquantified.
- No first-party mobile benchmarks (fps, thermal) for TSL compute particles on mid-range Android or iPhone.
- R3F v9's exact mechanism for async `WebGPURenderer` construction (the `gl` factory prop) was not verified from v9 docs this session.

---

## 2. Gaussian splatting and neural rendering on the web: can a hero use a personal scan? Mobile performance?

### Takeaway
Yes. Web splat rendering became production-grade in 2026. Spark 2.0 (World Labs, a three.js-based library on WebGL2) streams level-of-detail splat worlds with per-device budgets of 500K–2.5M splats, and three.js r186 added a native Gaussian splatting addon. A personal splat hero (head or bust scan, or a room) is feasible on mobile if you keep it to about 1M splats or fewer, use the streamable `.RAD` format (or the compact `.SPZ` format) and load progressively.

### Cited Findings
- Spark is a three.js 3DGS renderer that targets WebGL2 broadly and claims fast rendering "even on low-powered mobile devices". — [sparkjsdev/spark GitHub](https://github.com/sparkjsdev/spark)
- Spark 2.0 (14 Apr 2026) adds a continuous LoD splat tree with a per-frame splat budget, progressive coarse-to-fine streaming (a "coarse 64K splat approximation" appears almost immediately) and virtual memory (a fixed 16M-splat GPU pool paged in 64K chunks with LRU eviction). — [World Labs: Spark 2.0](https://www.worldlabs.ai/blog/spark-2.0)
- LoD budgets are **500K–2.5M splats depending on device type**. "Most consumer devices can only render about 1 to 5M splats at interactive frame rates." A 40M-splat scene "runs smoothly on smartphones" with LoD and works on Quest and Vision Pro. — [World Labs: Spark 2.0](https://www.worldlabs.ai/blog/spark-2.0)
- Formats: the new streamable `.RAD` (JSON header plus 64K-splat chunks). `.SPZ` is more compact than `.PLY` but cannot be progressively loaded. — [World Labs: Spark 2.0](https://www.worldlabs.ai/blog/spark-2.0)
- Spark deliberately stays on WebGL2 as "the only 3D web API that is almost guaranteed to run on every device today". — [World Labs: Spark 2.0](https://www.worldlabs.ai/blog/spark-2.0)
- Creative examples: [Starspeed](https://starspeed.game/) (100M+ splats), [Dormant Memories by Smallfly](https://smallfly.com/dormant_memories/), [Massive Captured Spaces](https://works.lilea.net/spark/), [Spark examples](https://sparkjs.dev/examples/). — [World Labs: Spark 2.0](https://www.worldlabs.ai/blog/spark-2.0)
- The developer reports that sorting runs in a Web Worker "pretty much every frame with approx 1 frame latency". The splat count and distribution affect performance, and "there's definitely work to do to deliver consistent performance". Commenters reported poor Firefox performance on one discrete-GPU laptop and patchy mobile GPU support. These are anecdotes. — [Hacker News: Show HN Spark](https://news.ycombinator.com/item?id=44249565)
- A third-party comparison claims iPhone 14+ runs 4M-Gaussian scenes at 60fps. Its method is unverified and the site may be biased. — [Swyvl: 6 browser splat viewers compared (2026)](https://swyvl.io/blog/best-gaussian-splat-viewers/)
- three.js r186 (8 Sep 2026) added a Gaussian splatting addon to core examples. — [Utsubo changelog](https://www.utsubo.com/blog/threejs-2026-what-changed)
- Safari 27 brings the HTML `<model>` element (USDZ/glTF with `<source>` fallbacks, `environmentmap`, `stagemode`) to iOS, iPadOS and macOS; it had shipped on visionOS a year earlier. This is a native, zero-JS 3D object. — [WebKit: Safari 27.0](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/)

### Inferences
- A **personal splat portrait** is the most "never-been-done-for-a-portfolio" foundation here. The developer appears as a photoreal volumetric capture that can be relit, warped or dissolved into particles. Spark composes with three.js meshes and shaders, so it can be mixed with TSL effects. With r186's addon, splats may also work inside WebGPURenderer, which needs verifying.
- Mobile strategy: cap the splat budget (for example 500K on phones), stream `.RAD` so the first frame appears fast, gate on viewport and `prefers-reduced-motion`, and show a poster image or video until the first coarse LoD resolves. Static export (Next.js) works because splats are static files on a CDN.
- On Apple devices, `<model>` with a USDZ of the same scan is a low-cost progressive alternative or fallback (not a splat, a mesh).

### Gaps
- Not verified this session: gsplat.js and Luma's web library maintenance status in 2026, PlayCanvas/SuperSplat as alternatives, and typical file sizes for a 300K–1M splat head scan in SPZ/RAD.
- Capture pipeline (phone apps such as Polycam, Scaniverse or Luma to PLY/SPZ) was not researched here.
- Whether r186's splat addon supports WebGPURenderer, WebGLRenderer or both is not stated in the source.

---

## 3. Native CSS/browser animation advances: scroll-driven animations, View Transitions, anchor positioning, @property, Houdini Paint, shape()/corner-shape, text-box-trim, popover/interest invokers

### Takeaway
As of **yesterday (Firefox 159, 27 Oct 2026)**, CSS scroll-driven animations are on by default in all three engines, so a scroll-choreographed hero can now run off the main thread with zero JS. Same-document View Transitions and anchor positioning became cross-browser through Interop 2025. Cross-document View Transitions, `shape()` and container style queries are Interop 2026 targets, so assume Chromium + Safari now and Firefox later. `corner-shape` (squircles, scoops, notches) is Chromium-only in stable.

### Cited Findings
- **Scroll-driven animations** (`animation-timeline`, `scroll()`, `view()`): Firefox 159 (released 27 Oct 2026) enables them by default (bug 1324602). Before that they sat behind `layout.css.scroll-driven-animations.enabled`. — [MDN: Firefox 159 release notes](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159); [MDN content PR #46199](https://github.com/mdn/content/pull/46199). Chrome has supported them since 115 (2023) and Safari since 26.0 (Sep 2025), per a secondary source in the search results. — [buildmvpfast](https://www.buildmvpfast.com/blog/css-scroll-driven-animations-replace-js-2026). Older articles saying "Firefox needs a flag" (for example, as of Firefox 152) are now outdated.
- **Interop 2026** focus areas include cross-document View Transitions, scroll-driven animations, CSS `shape()`, container style queries, `attr()` for most values, custom highlights, `popover="hint"` and `contrast-color`. Reliability work covers anchor positioning, same-document View Transitions and scroll snap. — [Mozilla Hacks: Launching Interop 2026](https://hacks.mozilla.org/2026/02/launching-interop-2026/); [WebKit: Announcing Interop 2026](https://webkit.org/blog/17818/announcing-interop-2026/)
- **Interop 2025 results:** same-document View Transitions, CSS anchor positioning, Navigation API, `@scope` and URLPattern are now cross-browser. Final scores: Chrome 99, Edge 98, Firefox 99, Safari 98. — [Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/)
- **Same-document View Transitions** became Baseline Newly available when Firefox 144 (Oct 2025) shipped `startViewTransition()`, `view-transition-name`, `view-transition-class`, `match-element` and `:active-view-transition`. — [web.dev: same-document view transitions Baseline](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- **Cross-document View Transitions** (`@view-transition { navigation: auto }`): Chrome/Edge 126+ and Safari 18.2+. Firefox is listed as not supported, and no Firefox ship version was found. — [Chrome for Developers: cross-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document). Chrome 152 added `CSSPseudoElement` support for `::view-transition`. — [web.dev: New to the web platform in August 2026](https://web.dev/blog/web-platform-08-2026)
- **Anchor positioning:** Safari 27 added transform-aware anchoring (individual `translate`/`rotate`/`scale`), changed the default `position-anchor` to `normal`, and added the `anchor-valid`/`anchor-visible` keywords. — [WebKit: Safari 27.0](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/). Firefox's landing was delayed for spec accuracy but became cross-browser via Interop 2025. — [Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/)
- **text-box-trim / text-box-edge / text-box:** Baseline Newly available since Firefox 154 (Aug 2026). Chrome supported it from 133 and Safari from 18.2. — [web.dev: August 2026](https://web.dev/blog/web-platform-08-2026); [Chrome for Developers: text-box-trim](https://developer.chrome.com/blog/css-text-box-trim)
- **sibling-index() / sibling-count():** Baseline Newly available since Firefox 154. web.dev notes they "can drive staggered animation delays without JavaScript". — [web.dev: August 2026](https://web.dev/blog/web-platform-08-2026)
- **corner-shape** (`squircle`, `scoop`, `notch`, `superellipse()`): Chrome/Edge 139+ in stable. As of Oct 2026, Firefox has it only in Nightly 158 and Safari only in Technology Preview 251 (not in Safari 27.0). It is not Baseline. — [Squircle.js: squircles in CSS (2026)](https://squircle.js.org/blog/squircles-in-css); [cssdna](https://cssdna.com/blog/css-corner-shape-squircle/); [Smashing Magazine, Mar 2026](https://www.smashingmagazine.com/2026/03/beyond-border-radius-css-corner-shape-property-ui/) (secondary sources; the Oct 2026 status table is from one of the first two).
- **shape()** (a CSS-syntax alternative to `path()` for `clip-path`/`offset-path`) is an Interop 2026 focus area. — [Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/)
- Safari 27 also adds `progress()` `no-clamp`, `color-mix()` with more than two colours, the `alpha()` relative colour function, `light-dark()` with gradients/images, scroll anchoring and customizable `<select>`. — [WebKit: Safari 27.0](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/)
- Motion (motion.dev) uses ScrollTimeline where available for hardware-accelerated scroll animation and stays backwards-compatible elsewhere. — [motion.dev: migrate from GSAP](https://motion.dev/docs/migrate-from-gsap-to-motion)

### Inferences
- Creative hero uses now viable cross-browser:
  - `view()`-timeline reveals of headline glyphs, with per-letter stagger using `sibling-index()` and no JS.
  - Optical-sized type with `text-box-trim` for exact cap-height alignment of huge display text against a WebGL canvas.
  - A View Transition morph from the hero to the project detail page. Use the same-document version in the Next.js App Router; cross-document works only in Chromium/Safari.
  - Anchor-positioned annotations or "callout" labels that track hero elements.
- Use `corner-shape` and `shape()` as progressive enhancement behind `@supports`, with `border-radius`/`clip-path: path()` fallbacks.
- **[PROJECTION, sourced]** Interop 2026 items are targets for cross-browser parity by the end of the Interop cycle ([Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/)). So Firefox support for cross-document View Transitions and `shape()` is likely by early 2027, which is an inference from the Interop process, not a ship date.

### Gaps
- **@property**, **Houdini CSS Paint API** and **interest invokers (`interestfor`)**: no 2026 support data was retrieved this session. Background knowledge says `@property` has been Baseline since 2024 and the Paint API remains Chromium-only. Interest invokers' status in Chrome, Safari and Firefox was not confirmed. Verify on caniuse/MDN before relying on any of this.
- Popover Baseline status was not re-verified (only `popover="hint"` was confirmed as an Interop 2026 item).
- Exact current `shape()` engine versions were not retrieved.

---

## 4. On-device AI in the browser: WebNN, transformers.js, WebLLM, Chrome built-in AI (Gemini Nano Prompt API), MediaPipe

### Takeaway
For a public hero, only **small vision models** (MediaPipe hand, face or pose, and small transformers.js models such as depth or segmentation) are realistic. They are a few MB, run in real time and work on mobile, but need camera permission. LLM-based personalisation is not hero-viable for first-time visitors. WebLLM needs roughly 700MB+ downloads. Gemini Nano is desktop-Chrome-only, with steep hardware requirements and a web status still listed as in development. WebNN's origin trial was pulled.

### Cited Findings
**Chrome built-in AI (Prompt API / Gemini Nano)**
- Official docs: "The Prompt API for the web is still being developed." There is an Intent to Ship and a Chrome 148 origin trial for sampling parameters. Extensions have had the API since Chrome 138. — [Chrome for Developers: Prompt API](https://developer.chrome.com/docs/ai/prompt-api). This conflicts with blogs claiming web-stable status in Chrome 148: [dev.to](https://dev.to/kenyalba/chromes-prompt-api-is-stable-on-device-ai-for-your-website-no-api-key-and-no-per-token-bill-555e), [AIBase, Apr 2026](https://news.aibase.com/news/27634).
- Requirements: Windows 10/11, macOS 13+, Linux, or ChromeOS on Chromebook Plus only. **Not supported on Chrome for Android or iOS.** Needs 22GB free storage, more than 4GB VRAM (or 16GB RAM with 4+ cores) and an unmetered connection for the download. The download requires user activation. Not available in Web Workers. — [Chrome for Developers: Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
- Multimodal input (text, image, audio). Output is text only. Languages: en, ja, es, de, fr. — [Chrome for Developers: Prompt API](https://developer.chrome.com/docs/ai/prompt-api)

**WebNN**
- Chrome's origin trial was disabled again on 27 Mar 2026 "due to more release-blocking issues". The OT entry is gone and Chrome Platform Status lists the feature as "Proposed" behind a flag. — [webnn GitHub issue #964 (Oct 2026)](https://github.com/webmachinelearning/webnn/issues/964). webnn.io still lists a future Chrome 160–164 trial window with dates "TBD". — [webnn.io OT registration](https://webnn.io/en/learn/get-started/ot_registration). Android was excluded from the original OT plan. — [blink-dev Intent to Experiment](https://groups.google.com/a/chromium.org/g/blink-dev/c/5CWKSChYo98)

**transformers.js**
- v4 shipped on npm on 9 Feb 2026 as `@huggingface/transformers`. It has a new C++ WebGPU runtime built with the ONNX Runtime team and tested on about 200 architectures, supports models over 8B parameters, gives about a 4x speedup for BERT embeddings, and has bundles about 10% smaller (the web export is about 53% smaller). — [Hugging Face: Transformers.js v4](https://huggingface.co/blog/transformersjs-v4)
- Demos: [Transformers.js v4 demos collection](https://huggingface.co/collections/webml-community/transformersjs-v4-demos); [transformers.js-examples](https://github.com/huggingface/transformers.js-examples). — [Hugging Face](https://huggingface.co/blog/transformersjs-v4)

**WebLLM**
- A 4-bit Llama 3.2 1B is about 695MB to download and needs about 880MB of GPU memory. WebLLM ships 163 prebuilt models (SmolLM2 360M to Llama 2 13B). These are secondary figures. — [Pinggy: Run an LLM inside a browser tab (2026)](https://pinggy.io/blog/run_llm_in_browser_webgpu/). Safari/iOS Metal buffer-size limits constrain mobile use. — [tianpan.co](https://tianpan.co/blog/2026-04-17-browser-native-llm-inference-webgpu)

**MediaPipe**
- Hand Landmarker has an official Web (JS) implementation. In video or live-stream mode it reuses the previous frame's hand box to skip palm detection. Pipeline latency on Pixel 6 is about 17ms on CPU and about 12ms on GPU (native, not browser). — [Google AI Edge: Hand landmarks detection guide](https://ai.google.dev/mediapipe/solutions/vision/hand_landmarker)

### Inferences
- Viable hero concepts:
  1. **Opt-in "wave to play" mode.** MediaPipe hand tracking steers a particle field or fluid (webcam stays local and private). It needs a clear permission UX and must never auto-request the camera.
  2. **Depth-from-photo parallax.** Run a transformers.js depth model *at build time or once*, then ship the depth map. This gives a 3D-parallax portrait with no runtime model at all.
  3. **Progressive "ask my portfolio"** with Gemini Nano: only when `LanguageModel.availability()` reports it ready on desktop Chrome, otherwise hidden. It is never critical-path.
- Privacy framing ("nothing leaves your device") is a real differentiator, but camera prompts on landing hurt conversion and trust. Keep vision AI behind an explicit button.
- **[PROJECTION, sourced]** WebNN may get another Chrome trial in roughly the Chrome 160–164 window (dates TBD per [webnn.io](https://webnn.io/en/learn/get-started/ot_registration)), which would be about mid-to-late 2027 at a 4-week cadence. That cadence calculation is an inference.

### Gaps
- No browser (WebGPU/WebGL) latency numbers for MediaPipe on mid-range phones were found, and MediaPipe web model sizes were not verified.
- transformers.js v4 mobile WebGPU performance was not documented in the official post.
- Gemini Nano exact download size: sources conflict (about 1.5GB vs 4GB, secondary). The official page only says it is "significantly smaller" than 22GB.

---

## 5. Other input/output channels: Web Audio, device orientation/motion, Gamepad, WebXR/visionOS, haptics, variable fonts, SDF text, OffscreenCanvas + Workers

### Takeaway
WebXR is on by default in visionOS Safari (since visionOS 2), using hand-tracking and transient-pointer input. Safari 27 adds an immersive API on `<model>` for visionOS environments, and three.js r185 brings WebXR to WebGPURenderer. Gamepad, Web Audio, variable fonts and OffscreenCanvas are mature but were not re-verified this session (see Gaps). Haptics are the weakest channel on iOS.

### Cited Findings
- WebXR in visionOS Safari: initially behind a developer toggle exposing `immersive-vr` and `hand-tracking` ([Road to VR](https://roadtovr.com/apple-vision-pro-webxr-support-safari-model/)). The transient-pointer input mode arrived in Safari 17.4 / visionOS 1.1 ([9to5Mac](https://9to5mac.com/2024/03/21/vision-webxr-input/)). WebXR is on by default with visionOS 2 ([UploadVR](https://uploadvr.com/visionos-2-apple-vision-pro-webxr)). `immersive-ar` was reported as unsupported in a dated forum thread. — [Apple Developer Forums](https://developer.apple.com/forums/thread/743655)
- Safari 27: an immersive API on `<model>` lets sites provide immersive environments on visionOS (replacing the Spatial Backdrop preview). `<img controls>` shows spatial and panorama photos on visionOS. WebXR projection layers accept `textureType: "texture-array"`. The `dynamic-range-limit` property controls HDR tone mapping for 3D content. HDR gain-map images get GPU-backed decoding. — [WebKit: Safari 27.0](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/)
- three.js r185 added WebXR on WebGPURenderer. — [Utsubo changelog](https://www.utsubo.com/blog/threejs-2026-what-changed)
- Firefox 159 enabled the WebGL extensions `EXT_clip_control` (making reversed-Z depth effective), `EXT_texture_mirror_clamp_to_edge` and `EXT_texture_norm16`. — [MDN: Firefox 159](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159)

### Inferences
- A spatial "bonus" mode for Vision Pro visitors (a `<model>` immersive environment, or a WebXR session of the same splat or particle scene) is a distinctive, low-competition touch, built as progressive enhancement.
- Audio-reactive heroes (Web Audio `AnalyserNode` driving TSL uniforms) need a user gesture to start the `AudioContext`, so they must be opt-in. This comes from background knowledge and is not re-verified here.
- An SDF/MSDF text mesh (troika-three-text) lets hero typography live *inside* the 3D scene, so it can be displaced by particles or fluid while staying crisp. Pair it with a real DOM `<h1>` for accessibility and SEO.

### Gaps
- Not verified this session (all from background knowledge, so treat as unconfirmed): iOS requires `DeviceOrientationEvent.requestPermission()` after a user gesture; the Vibration API is unsupported in Safari/iOS; Gamepad API maturity; OffscreenCanvas + Worker support for WebGL/WebGPU across engines; troika-three-text compatibility with WebGPURenderer; variable-font `font-variation-settings` animation performance. Check MDN ([Vibration API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API), [OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas)) before relying on them.

---

## 6. Libraries and tooling in 2026 (GSAP, Motion, Theatre.js, Rive, Lottie/dotLottie, Unicorn Studio, Spline, OGL, curtains.js, lygia, Lenis), plus per-technology maturity, support, cost and examples

### Takeaway
GSAP is confirmed **100% free, including SplitText and MorphSVG, since 30 Apr 2025** (Webflow). Motion v12 (already in this repo as framer-motion 12.26) is the lightest React-native choice and uses hardware-accelerated WAAPI/ScrollTimeline. Theatre.js shows little public activity since 2024, which is a risk. Unicorn Studio is a fast no-code shader-layer route with a community React wrapper. Rive data binding (ViewModels) is available in the React runtime.

### Cited Findings
- **GSAP**: "All of GSAP including the plugins that were formerly 'members-only' like SplitText and MorphSVG can be used in commercial projects at no charge". The standard license is effective 30 Apr 2025. The `gsap-trial` package is deprecated; use `gsap`. — [GSAP Standard License](https://gsap.com/community/standard-license/); [gsap-trial README](https://cdn.jsdelivr.net/npm/gsap-trial@3.13.0/README.md). Webflow says SplitText was rewritten, is 50% smaller and has screen-reader accessibility built in. — [Webflow forum: GSAP 100% free](https://discourse.webflow.com/t/webflow-makes-gsap-100-free/319967)
- **Motion (motion.dev)**: the full `motion` component can't tree-shake below about 34KB. `m` + `LazyMotion` gets initial render under about 4.6KB. The `animate` function comes in mini (2.3KB, WAAPI-only, hardware-accelerated) and hybrid (17KB) versions. — [motion.dev: reduce bundle size](https://motion.dev/docs/react-reduce-bundle-size); [motion.dev: migrate from GSAP](https://motion.dev/docs/migrate-from-gsap-to-motion)
- **Theatre.js**: the last public push was 14 Aug 2024 per a repo tracker, and Snyk rates the npm package inactive. Development reportedly moved partly private. Active 2026 maintenance was not confirmed. — [gittrend: theatre-js/theatre](https://gittrend.io/repo/theatre-js/theatre); [Snyk advisor](https://snyk.io/advisor/npm-package/theatre)
- **Rive**: official React runtime docs cover data binding (ViewModels, lists, images, artboard swapping) and scripting demos. — [Rive React data binding](https://rive.app/docs/runtimes/react/data-binding.md); [Rive web data binding](https://rive.app/docs/runtimes/web/data-binding.md); [Rive scripting demos](https://rive.app/docs/scripting/demos.md)
- **Unicorn Studio**: each layer is its own shader pass by default, and effects like Aurora loop trigonometric functions per pixel. — [Unicorn Studio performance docs](https://unicorn.studio/docs/performance). The runtime is about 29KB gzipped, pauses when off-screen, and a "Flatten" option compiles layers into one shader (secondary). — [uithings: What is Unicorn Studio](https://uithings.com/what-is-unicorn-studio). Embed attributes (`data-us-scale`, `data-us-dpi`, `data-us-fps`, `data-us-lazyload`) and a guideline of fewer than 10 scenes per page (WebGL context limit) come from a community skill. — [tessl: unicorn-studio skill](https://tessl.io/registry/skills/github/MengTo/Skills/unicorn-studio). React support is through the community `unicornstudio-react` wrapper, which is not official; call `UnicornStudio.destroy()` on unmount. — [unicornstudio-react](https://github.com/appwrite-labs/unicornstudio-react); [Unicorn Studio embed docs](https://unicorn.studio/docs/embed)

**Technology matrix (maturity, support, cost; sources as cited in the sections above)**

| Tech | Status (2026-10-28) | Support | Perf/bundle cost | Novel hero use | Example |
|---|---|---|---|---|---|
| WebGPU + TSL compute (three r186) | Production-viable | Chrome/Edge desktop, Safari 26+ all Apple, Firefox Win/macOS, Chrome Android 12+ (partial); Linux and Firefox Android partial or flag | three.js is already in the bundle. Compute cost scales with particle count, so tier it | 256k–1M particle morphs, GPU fluid, boids | [Makio64 TSL repo](https://github.com/Makio64/advanced-threejs-tsl-webgpu-rendering) |
| R3F v10 (WebGPU-first) | **Alpha** | Same as WebGPU, with WebGL2 fallback | Needs React 19 (repo has it). drei v10-compat pending | Declarative TSL hooks | [R3F alpha.6](https://github.com/pmndrs/react-three-fiber/releases/tag/v10.0.0-alpha.6) |
| Gaussian splats (Spark 2.0 / three r186 addon) | Production-viable | WebGL2 (about universal) | 500K–2.5M splat budgets; streaming .RAD | Personal volumetric portrait | [Dormant Memories](https://smallfly.com/dormant_memories/) |
| `<model>` element | Shipped in Safari 27 (iOS/iPadOS/macOS/visionOS) | Safari only | Native, zero JS | Native 3D bust fallback / visionOS immersion | [WebKit post](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/) |
| CSS scroll-driven animations | **Cross-engine as of Firefox 159 (27 Oct 2026)** | Chrome 115+, Safari 26+, Firefox 159+ | Off main thread, zero JS | Scroll-scrubbed hero choreography | [MDN Fx159](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159) |
| View Transitions (same-doc) | Baseline Newly available | All engines (Firefox 144+) | Low | Hero-to-case-study morph | [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available) |
| View Transitions (cross-doc) | Chromium 126+ / Safari 18.2+; Firefox no | Partial | Low | MPA page morphs | [Chrome docs](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document) |
| text-box-trim, sibling-index() | Baseline Newly available (Aug 2026) | All engines | Zero | Exact display-type alignment, CSS-only stagger | [web.dev Aug 2026](https://web.dev/blog/web-platform-08-2026) |
| corner-shape | Chromium-only stable | Chrome/Edge 139+; Firefox Nightly, Safari TP | Zero | Squircle or notch UI frames | [Smashing](https://www.smashingmagazine.com/2026/03/beyond-border-radius-css-corner-shape-property-ui/) |
| MediaPipe vision | Mature | Web JS runtime | Needs camera permission; about 12–17ms native | Gesture-steered visuals | [MediaPipe guide](https://ai.google.dev/mediapipe/solutions/vision/hand_landmarker) |
| transformers.js v4 | Stable (Feb 2026) | WebGPU or WASM | Model-dependent | Build-time depth maps; on-device effects | [v4 demos](https://huggingface.co/collections/webml-community/transformersjs-v4-demos) |
| Gemini Nano Prompt API | Web status contested; desktop Chrome only | No mobile | 22GB disk, >4GB VRAM | Optional "ask me" layer | [Chrome docs](https://developer.chrome.com/docs/ai/prompt-api) |
| WebNN | OT pulled, flag only | Not viable | — | — | [webnn #964](https://github.com/webmachinelearning/webnn/issues/964) |
| WebLLM | Works on WebGPU | Desktop-leaning | About 700MB+ model download | Not hero-viable | [Pinggy](https://pinggy.io/blog/run_llm_in_browser_webgpu/) |
| GSAP (all plugins free) | Mature | All | Mature, framework-agnostic | SplitText/MorphSVG hero type | [License](https://gsap.com/community/standard-license/) |
| Motion v12 | Mature (in repo) | All | 2.3–34KB | React-native gestures and scroll | [motion.dev](https://motion.dev/docs/react-reduce-bundle-size) |
| Unicorn Studio | Mature SaaS | WebGL | About 29KB runtime; per-layer passes | No-code shader layers | [docs](https://unicorn.studio/docs/performance) |
| Theatre.js | Uncertain maintenance | — | — | Timeline-authored 3D camera moves | [gittrend](https://gittrend.io/repo/theatre-js/theatre) |

### Inferences
- For this repo, the lowest-friction "never seen before" stack is: three r186 WebGPURenderer + TSL compute (with WebGL2 auto-fallback), a Spark personal splat, CSS scroll-driven animations for DOM choreography (now cross-engine), and Motion v12 (already installed) for React UI micro-interactions. Add GSAP SplitText only if per-glyph timelines need more than CSS `sibling-index()` can do.
- Avoid stacking multiple WebGL contexts (Unicorn Studio embeds plus an R3F canvas). Consolidate into one renderer.

### Gaps
- Not researched this session: Spline (runtime size, WebGPU), OGL, curtains.js vs gpu-curtains (WebGPU successor), lygia shader library (TSL port status), Lenis (current version or compatibility with CSS scroll-timelines), Lottie/dotLottie 2026 runtime (WASM or ThorVG), and the exact current Motion version.
- A curated list of 2026 award-winning WebGPU hero sites with URLs was not retrieved. Utsubo's ["Best Three.js Websites 2026"](https://www.utsubo.com/blog/best-threejs-websites-2026) is a lead but was not read.
