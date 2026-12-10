# Current Hero Section Audit (Karam Kottish portfolio codebase)

All paths are relative to the repo root `C:/Users/karam/OneDrive/Documents/Karam_Portiofolio`. Line numbers are from the working tree on 2026-10-28; `git status` shows only `src/components/layout/Footer.tsx` modified, so the hero files match HEAD `c397b80`. Nothing in the repo was modified during this audit. Tailwind behaviour was checked by compiling the current `globals.css` with the installed Tailwind 4.1.18 compiler from a scratch script outside the repo.

## 1. Where is the hero implemented, and what does it render?

### Takeaway
The hero is a full-viewport, centered text block (`src/components/sections/Hero.tsx`, 125 lines) over a full-bleed React-Three-Fiber canvas (`src/components/canvas/HeroCanvas.tsx`, 109 lines). The canvas shows a floating, noise-distorted metallic sphere ("blob") inside a drei starfield. The copy changes with a site-wide "PM vs Dev" perspective toggle. A second, much more ambitious hero existed locally on 2026-10-27: a scroll-scrubbed graduation-video reel. It was never committed and is gone from `src/`, but it survives in the build caches (`.next/`, `out/`).

### Cited Findings
**Mounting and structure**
- The page order is `Hero → Experience → Skills → Projects → Courses → Education → Contact`. The page is a single route with no other pages — [src/app/page.tsx:10-29](src/app/page.tsx#L10-L29)
- The section is `<section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">` — [Hero.tsx:16](src/components/sections/Hero.tsx#L16)
- The background is `HeroCanvas`, loaded with `next/dynamic` and `{ ssr: false }` — [Hero.tsx:10](src/components/sections/Hero.tsx#L10). It is wrapped in `<InViewport once rootMargin="600px" className="absolute inset-0 ... z-0 opacity-80 dark:opacity-60">` — [Hero.tsx:18-20](src/components/sections/Hero.tsx#L18-L20)

**Content stack, top to bottom**
All content sits in `relative z-10 max-w-7xl mx-auto ... text-center` — [Hero.tsx:23](src/components/sections/Hero.tsx#L23).
1. Kicker: an `<h2>` reading "Welcome to my portfolio" (uppercase, `text-primary/80`), fading up after 0.2s — [Hero.tsx:24-32](src/components/sections/Hero.tsx#L24-L32)
2. `<h1>` "Karam **Kottish**" at `text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter`. The surname uses a blue-600→purple-600 gradient clipped to the text (blue-400→purple-400 in dark mode). It scales in from 0.9 after 0.4s — [Hero.tsx:34-42](src/components/sections/Hero.tsx#L34-L42)
3. Role line, which depends on the mode:
   - Dev: "**Full-Stack Software Engineer** & Product Manager with **3+ years** of experience."
   - PM: "**Product Manager** & Technical Lead …"
   - The role word is colored blue for dev and purple for PM — [Hero.tsx:50-55](src/components/sections/Hero.tsx#L50-L55)
4. Bio paragraph, which also depends on the mode:
   - Dev: "I build and ship scalable web and mobile products end-to-end — Flutter, React Native, Next.js and FastAPI. I've led frontend teams, tuned enterprise apps for performance and accessibility, and delivered 10+ products to production."
   - PM: "…My last launch drove a 32% lift in user engagement across a cross-platform pet-care platform."
   - [Hero.tsx:56-60](src/components/sections/Hero.tsx#L56-L60)
5. Skill chips with a staggered spring entrance (`delay: 0.2 + i*0.1`). Dev chips are tinted blue with a glow and PM chips purple — [Hero.tsx:62-82](src/components/sections/Hero.tsx#L62-L82)
   - Dev: Flutter, React Native, PHP, FastAPI, Next.js, Three.js, React
   - PM: Roadmap Planning, Agile Execution, Data-Driven Decisions, Technical Leadership, Stakeholder Comm, User Research
6. Two CTAs, fading up after 0.8s — [Hero.tsx:86-109](src/components/sections/Hero.tsx#L86-L109)
   - "View Work" links to `#projects`, styled `bg-foreground text-background rounded-full`.
   - "DOWNLOAD CV" links to `/Karam_Portiofolio/Cv/CV10.pdf` with `download="Karam_Kottish_CV.pdf"`. It is a glass pill with a blue/purple hover sheen and a bouncing Download icon.
7. A bouncing `ArrowDown` scroll cue (`y: [0,10,0]`, infinite, 1.5s) at `bottom-10` — [Hero.tsx:113-119](src/components/sections/Hero.tsx#L113-L119)
8. A bottom fade overlay, `bg-linear-to-b from-transparent via-transparent to-background` — [Hero.tsx:122](src/components/sections/Hero.tsx#L122)

**Perspective toggle**
- `PerspectiveProvider` holds `mode: "pm" | "dev"`. It defaults to `"dev"` and is saved to `localStorage["perspective_mode"]` — [src/components/PerspectiveProvider.tsx:16-28](src/components/PerspectiveProvider.tsx#L16-L28)
- The toggle is a pill with Briefcase and Code2 icons in the Navbar, on desktop and in the mobile menu — [src/components/layout/Navbar.tsx:79-106](src/components/layout/Navbar.tsx#L79-L106), [Navbar.tsx:149-179](src/components/layout/Navbar.tsx#L149-L179)

**Fixed chrome around the hero**
- Navbar: `fixed top-0 h-16`. It is transparent until `scrollY > 50`, then `bg-background/80 backdrop-blur-md` — [Navbar.tsx:41-48](src/components/layout/Navbar.tsx#L41-L48)
- Navbar links point at `#hero`, `#experience`, `#projects`, `#courses`, `#education` and `#contact`. There is no `#skills` link — [Navbar.tsx:12-19](src/components/layout/Navbar.tsx#L12-L19)
- Floating overlays load after hydration: an AI assistant and a GitHub "coding status" widget (`fixed bottom-4 left-4`, `lg` screens and up) — [src/components/ui/DeferredOverlays.tsx:7-22](src/components/ui/DeferredOverlays.tsx#L7-L22), [src/components/ui/CodingStatusWidget.tsx:88](src/components/ui/CodingStatusWidget.tsx#L88)

**History of the hero files**
- `Hero.tsx`: created in `cf3c8d6` (2026-01-14, "added hero section and experiece"). Later touched by `7e565fc`, `b9a0e46`, `39d6550`, and most recently `059998f` (2026-09-08).
- `HeroCanvas.tsx`: `cf3c8d6`, then `83f832f` ("added colors to blob"), then `059998f` — `git log --follow` on both files
- `059998f` made `HeroCanvas` cheaper: sphere segments went from `[1,100,200]` to `[1,64,64]`, `dpr` from `[1,2]` to `[1,1.75]`, Stars `count` from 3000 to 1500, and `THREE.Color` objects are now reused instead of allocated every frame — `git show 059998f -- src/components/canvas/HeroCanvas.tsx`

**Uncommitted graduation-reel hero (not in the current tree)**
- `out/index.html`, built 2026-10-27 15:01, renders `<section id="hero" aria-label="Graduation reel" class="relative w-full" style="height:650svh">` with a sticky `h-svh` stage. Its first image is `/Karam_Portiofolio/images/graduation/720/f000.webp`, alt text "Karam Kottish at his graduation, holding a cap that reads Eng. Kar[am]" — [out/index.html](out/index.html)
- The dev source map `.next/dev/server/chunks/ssr/OneDrive_Documents_Karam_Portiofolio_src_991e1d98._.js.map` (2026-10-27 15:19) embeds three sources that no longer exist in `src/` — [.next/dev/server/chunks/ssr/…991e1d98._.js.map](.next/dev/server/chunks/ssr/OneDrive_Documents_Karam_Portiofolio_src_991e1d98._.js.map)
  - `src/components/sections/GraduationReel.tsx` (~679 lines)
  - `src/lib/graduation.ts` (~319 lines)
  - a 13-line `Hero.tsx` that only renders an `sr-only` `<h1>` plus `<GraduationReel id="hero" />`
- How the stale reel worked (from the embedded `GraduationReel.tsx` / `graduation.ts`):
  - **Footage and loading:** a 2D canvas scrubs 120 WebP frames, available in two resolution tiers (720×1272 and 960×1696). Frames load coarse-to-fine through 6 parallel loaders, and the 720 tier is used when Save-Data is on.
  - **Camera and motion:** a keyframed virtual camera adds dolly, pan and roll on the canvas plus CSS 3D yaw/pitch, smoothed with about 0.09s of inertial lag. Fine-pointer users get a mouse tilt.
  - **Overlays:** three annotation cards with SVG leader lines follow optical-flow-tracked points (cap and stole). There is also a "TRACKING · CAP" autofocus box, a gold "Class of 2025" title, and deterministic seeded confetti (150 pieces on desktop, 90 on mobile).
  - **Finale:** the reel ends on "Degree in hand. Next chapter: building with you." with CTAs "See what I've built" (`#experience`) and "Let's talk" (`#contact`).
  - **Reduced motion:** turns off the camera moves and confetti.
  - **Styling:** gold tokens (`hsl(var(--gold))`, `text-gold`, `bg-gold-fill`, `text-ink`) and an SVG film-grain overlay.
- The stale built CSS defines `--gold:42 78% 36%` (light) and `--gold:45 82% 62%` (dark). The current `src/app/globals.css` has no gold tokens — [out/_next/static/chunks/441381ce062db5d3.css](out/_next/static/chunks/441381ce062db5d3.css), [src/app/globals.css:1-113](src/app/globals.css)
- Leftovers on disk:
  - `public/images/graduation/` no longer exists.
  - `out/images/graduation/` still holds 240 frames (about 14 MB).
  - `scripts/` exists but is empty. `graduation.ts` referred to `scripts/graduation-frames.py`.
  - `out/` is gitignored — [.gitignore](.gitignore)

### Inferences
- The live GitHub Pages site should show the committed sphere hero, because CI rebuilds from `master` ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). The local `out/` folder, which shows the reel, is stale and does not match the source.
- Someone, probably the owner in an earlier session, built a cinematic, personal, scroll-driven hero and then reverted or deleted it around 2026-10-28 09:18 (the `scripts/` folder mtime). The redesign brief should find out whether that direction was rejected (for weight, tone or effort) or just parked. It already contains reusable pieces: tiered frame loading, scroll-progress math, and reduced-motion and Save-Data handling.
- The "PM vs Dev" dual-persona toggle is the site's most distinctive brand mechanic, and the hero copy is already split by mode. A new hero should keep it and probably show it more prominently.

### Gaps
- Why the graduation reel was removed is not recorded anywhere: no commit, stash or branch. Only `master` and `origin/master` exist and the stash is empty.
- The live site at `karamkottish.github.io/Karam_Portiofolio` was not checked, because this was codebase-only research.

## 2. Which animation and graphics libraries are used, and at what versions?

### Takeaway
The stack is React 19 + Next 16 with three.js r182, @react-three/fiber 9 and drei 10 for every canvas, and Framer Motion 12 for DOM animation. There is no GSAP, Lenis, OGL, Spline, postprocessing or custom GLSL. The only shaders are the ones built into drei: the DistortMaterial noise shader and the Stars material.

### Cited Findings
- **Declared in `package.json`** — [package.json](package.json)
  - Graphics and animation: `three ^0.182.0`, `@types/three ^0.182.0`, `@react-three/fiber ^9.5.0`, `@react-three/drei ^10.7.7`, `maath ^0.10.8`, `framer-motion ^12.26.2`
  - Framework: `next 16.1.1`, `react 19.2.3`, `react-dom 19.2.3`, `next-themes ^0.4.6`
  - UI utilities and services: `lucide-react ^0.562.0`, `react-icons ^5.5.0`, `clsx ^2.1.1`, `tailwind-merge ^3.4.0`, `@emailjs/browser ^4.4.1`
  - Dev: `tailwindcss ^4`, `@tailwindcss/postcss ^4`, `typescript ^5`, `eslint ^9`, `eslint-config-next 16.1.1`
- **Installed versions** (read from `node_modules/*/package.json`): tailwindcss 4.1.18, next 16.1.1, three 0.182.0, @react-three/fiber 9.5.0, @react-three/drei 10.7.7, framer-motion 12.26.2, react 19.2.3, next-themes 0.4.6, maath 0.10.8, typescript 5.9.3 — [node_modules](node_modules)
- `node_modules` contains no `gsap`, `lenis`/`@studio-freight`, `ogl`, `@splinetool` or `postprocessing` packages. `@react-three/` holds only `drei` and `fiber` — `ls node_modules`
- `maath` is only type-shimmed (`maath/random/dist/maath-random.esm` with `inSphere`, `inBox`) and is not imported by any current component — [src/types/maath.d.ts:1-5](src/types/maath.d.ts)
- The hero imports `Canvas` and `useFrame` from fiber, `OrbitControls`, `Sphere`, `MeshDistortMaterial`, `Float` and `Stars` from drei, and `motion` from framer-motion — [HeroCanvas.tsx:3-7](src/components/canvas/HeroCanvas.tsx#L3-L7), [Hero.tsx:3](src/components/sections/Hero.tsx#L3)
- The README still says "Next.js 15" and describes the hero as an "Interactive particle globe and dynamic 'blob'". `package.json` actually pins Next 16.1.1 — [README.md](README.md)

### Inferences
- The stack can already support a much richer hero without new dependencies:
  - custom `shaderMaterial` / GLSL through drei
  - instanced meshes
  - scroll-linked motion through Framer Motion's `useScroll` (already used in Experience)
  - drei `Html`, `Text` and `useCursor` (already used elsewhere)
- Adding GSAP/ScrollTrigger, Lenis or `@react-three/postprocessing` would be new dependencies. The CI install uses `npm ci --legacy-peer-deps`, which points to existing peer-dependency friction with React 19.

### Gaps
- Bundle-size numbers per chunk were not measured. The built chunk list in `out/_next/static/chunks/` has a single 881 KB JS file (`942a6098024bfe40.js`), probably three.js, but that build is stale.

## 3. How does the current canvas and animation work technically?

### Takeaway
It is a continuously rendering R3F scene: one 64×64 sphere using drei's `MeshDistortMaterial` (simplex-noise vertex displacement on top of `MeshPhysicalMaterial`) inside `<Float>`, four lights, a 1,500-point drei `<Stars>` field, and auto-rotating `OrbitControls`. The canvas is mounted lazily and never unmounted, with no adaptive quality, no mobile fallback, and a reduced-motion fallback that simply removes the canvas.

### Cited Findings
**Canvas setup**
- `<Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.75]}>`. No `frameloop` prop is set, so R3F's default continuous loop runs — [HeroCanvas.tsx:87](src/components/canvas/HeroCanvas.tsx#L87). No file in `src/` uses `frameloop`, `PerformanceMonitor` or `AdaptiveDpr` (grep).

**Lights** — [HeroCanvas.tsx:88-91](src/components/canvas/HeroCanvas.tsx#L88-L91)
- ambient: 0.8 dark / 0.5 light
- directional at [10,10,5]: `#c084fc` in dark mode, white in light
- point light at [-10,-10,-10]: `#2dd4bf` in dark mode, `#ff00ff` in light
- spot light at [10,10,10]: angle 0.15, penumbra 1

**Sphere**
- `<Float speed={2} rotationIntensity={1} floatIntensity={2}>` wraps `<Sphere args={[1, 64, 64]} scale={2.4}>` with `<MeshDistortMaterial color="#4338ca" distort={0.4} speed={2} roughness={0} metalness={1} />` — [HeroCanvas.tsx:59-71](src/components/canvas/HeroCanvas.tsx#L59-L71)
- drei's `DistortMaterialImpl extends MeshPhysicalMaterial` and patches the vertex shader in `onBeforeCompile`: `noise = snoise(vec3(position / 2.0 + updateTime * 5.0)); transformed = position * (noise * pow(distort, 2.0) + radius)`. Time advances as `elapsedTime * speed` in a `useFrame` — [node_modules/@react-three/drei/core/MeshDistortMaterial.js:7-64](node_modules/@react-three/drei/core/MeshDistortMaterial.js)

**Per-frame logic in `AnimatedSphere`** — [HeroCanvas.tsx:18-56](src/components/canvas/HeroCanvas.tsx#L18-L56)
- Dark mode: color and emissive lerp toward fixed `#818cf8` and `#312e81`.
- Light mode: the targets cycle hue through HSL, `setHSL((time*0.1)%1, 0.8, 0.6)`, which is a full rainbow every 10 seconds.
- `metalness` lerps to 0.3 (dark) or 0.1 (light), `emissiveIntensity` to 0.5 or 0.8, and `distort` to 0.6 or 0.4. Lerp rates are `delta*2` (and `delta` for distort).
- Color objects are module-level scratch objects, to avoid garbage-collection churn — [HeroCanvas.tsx:9-13](src/components/canvas/HeroCanvas.tsx#L9-L13)

**Stars**
- `<Stars radius={100} depth={50} count={1500} factor={4} saturation={0} fade speed={1} />` — [HeroCanvas.tsx:95-103](src/components/canvas/HeroCanvas.tsx#L95-L103)
- drei Stars is a custom `StarfieldMaterial extends ShaderMaterial` with additive blending and a `time` uniform updated in `useFrame` — [node_modules/@react-three/drei/core/Stars.js:6-93](node_modules/@react-three/drei/core/Stars.js)

**Interaction**
- `<OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />` is the only interaction: drag to orbit. There is no mouse parallax and nothing tied to scroll — [HeroCanvas.tsx:105](src/components/canvas/HeroCanvas.tsx#L105)
- three's OrbitControls sets `domElement.style.touchAction = 'none'` on connect — [node_modules/three/examples/jsm/controls/OrbitControls.js:478](node_modules/three/examples/jsm/controls/OrbitControls.js)
- drei connects it to `events.connected || gl.domElement` — [node_modules/@react-three/drei/core/OrbitControls.js:27-36](node_modules/@react-three/drei/core/OrbitControls.js)
- R3F connects events to its wrapper div by default — [node_modules/@react-three/fiber/dist/react-three-fiber.esm.js:86](node_modules/@react-three/fiber/dist/react-three-fiber.esm.js)

**Theme handling**
- `HeroCanvas` reads `resolvedTheme` from next-themes, which follows the class-based toggle. It uses a `mounted` flag to avoid a hydration mismatch — [HeroCanvas.tsx:76-83](src/components/canvas/HeroCanvas.tsx#L76-L83)

**Lazy mounting and reduced motion (`InViewport`)**
- It mounts children only when an IntersectionObserver fires. With `once`, the observer disconnects after the first intersection, so the hero canvas stays mounted for the rest of the session — [src/components/canvas/InViewport.tsx:40-57](src/components/canvas/InViewport.tsx#L40-L57)
- With `prefers-reduced-motion: reduce`, it renders `fallback`. The hero passes no fallback, so the default `null` applies and reduced-motion users see no hero visual — [InViewport.tsx:26](src/components/canvas/InViewport.tsx#L26), [InViewport.tsx:32-38](src/components/canvas/InViewport.tsx#L32-L38), [InViewport.tsx:61](src/components/canvas/InViewport.tsx#L61), [Hero.tsx:18](src/components/sections/Hero.tsx#L18)
- Framer Motion animations are not reduced-motion aware. The codebase has no `MotionConfig` or `useReducedMotion`; the only reduced-motion check is in `InViewport` (grep). That leaves the hero entrance and the infinite arrow bounce running for everyone — [Hero.tsx:113-116](src/components/sections/Hero.tsx#L113-L116)

**Other canvases on the page, which share the GPU**
- They mount and unmount around the viewport with `InViewport rootMargin="400px"` (not `once`):
  - `ProjectCanvas`: 2,000-point sphere — [src/components/canvas/ProjectCanvas.tsx:11-26](src/components/canvas/ProjectCanvas.tsx#L11-L26)
  - `SkillsCanvas`: about 20 drei `<Text>` words loading an Inter TTF from fonts.gstatic.com — [src/components/canvas/SkillsCanvas.tsx:49](src/components/canvas/SkillsCanvas.tsx#L49)
  - `CoursesScene`: drei `Html` cards plus 300 instanced dodecahedrons — [src/components/canvas/CoursesScene.tsx:98-151](src/components/canvas/CoursesScene.tsx#L98-L151)
  - `EducationCanvas`: DNA-helix points — [src/components/canvas/EducationCanvas.tsx:9-73](src/components/canvas/EducationCanvas.tsx#L9-L73)
  - `ContactCanvas`: point globe with rings — [src/components/canvas/ContactCanvas.tsx:9-71](src/components/canvas/ContactCanvas.tsx#L9-L71)
- Each canvas is a separate `<Canvas>` and therefore a separate WebGL context, all with `dpr={[1, 1.5]}` — [ProjectCanvas.tsx:55](src/components/canvas/ProjectCanvas.tsx#L55), [SkillsCanvas.tsx:148](src/components/canvas/SkillsCanvas.tsx#L148), [CoursesScene.tsx:159](src/components/canvas/CoursesScene.tsx#L159), [EducationCanvas.tsx:133](src/components/canvas/EducationCanvas.tsx#L133), [ContactCanvas.tsx:80](src/components/canvas/ContactCanvas.tsx#L80)

### Inferences
- Because the hero uses `once` and the default render loop, the full-screen hero (a physical material with four lights at up to 1.75 DPR) probably keeps rendering at the display refresh rate while the user reads later sections. It then runs alongside one or two other live WebGL contexts. This is the biggest performance cost in the current hero.
- With `touch-action: none` on a full-viewport wrapper, vertical swipes on the hero's empty areas (above and below the text block) probably start OrbitControls rotation instead of scrolling the page on phones. This was not tested on a device.
- Phones and desktops get the same scene. No device, GPU or Save-Data branch exists, unlike the deleted graduation reel, which had Save-Data and pointer-type checks.

### Gaps
- No runtime profiling (FPS, GPU time, memory) was done, because the audit was read-only and the dev server was not run.

## 4. What are the framework, build setup and deployment config?

### Takeaway
The site is a Next.js 16.1.1 App Router project in TypeScript, using Tailwind v4 through PostCSS. It is fully statically exported (`output: "export"`) with basePath `/Karam_Portiofolio`, and GitHub Actions deploys it to GitHub Pages on every push to `master`. There is no server runtime, so a hero can only use client-side or build-time techniques.

### Cited Findings
- **Next config:**
  - `output: "export"` and `images: { unoptimized: true }`
  - `basePath: "/Karam_Portiofolio"` and `assetPrefix: "/Karam_Portiofolio/"`
  - `env.NEXT_PUBLIC_BASE_PATH = "/Karam_Portiofolio"`
  - [next.config.ts:3-12](next.config.ts)
- Scripts: `next dev`, `next build`, `next start`, `eslint`. The package name is still `temp_portfolio` — [package.json](package.json)
- **TypeScript:** `strict: true`, `target ES2017`, `moduleResolution: "bundler"`, and the `@/*` alias maps to `./src/*` — [tsconfig.json](tsconfig.json)
- **Tailwind v4:**
  - PostCSS plugin `@tailwindcss/postcss` — [postcss.config.mjs](postcss.config.mjs)
  - CSS-first config: `@import "tailwindcss"` plus an `@theme` block that maps only `--font-sans` and `--font-mono`. There is no `tailwind.config.*` file — [src/app/globals.css:1-6](src/app/globals.css#L1-L6)
- **Layout:**
  - Root `layout.tsx` is a server component.
  - Provider order: `ThemeProvider` (next-themes, `attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`) → `DebugProvider` → `PerspectiveProvider` → `DeferredOverlays`, `Navbar`, `<main>`, `Footer`
  - [src/app/layout.tsx:55-84](src/app/layout.tsx#L55-L84)
- All section components are client components (`"use client"`), and every canvas is loaded with `dynamic(..., { ssr: false })`. Static HTML is prerendered and the 3D hydrates on the client — [Hero.tsx:1](src/components/sections/Hero.tsx#L1), [Hero.tsx:10](src/components/sections/Hero.tsx#L10)
- **SEO metadata:** title "Karam Kottish — Full-Stack Software Engineer & Product Manager", a Riyadh-focused description, keywords and OpenGraph tags. The icons are prefixed with the basePath by hand — [layout.tsx:21-53](src/app/layout.tsx#L21-L53)
- **Deployment:**
  - `.github/workflows/deploy.yml` runs on pushes to `master` and on `workflow_dispatch`.
  - Steps: Node 20 → `npm ci --legacy-peer-deps` → `npm run build` → upload `./out` → `actions/deploy-pages@v4`.
  - [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
  - The README gives the live URL as `https://karamkottish.github.io/Karam_Portiofolio/` — [README.md](README.md)
- **Hard-coded basePath in markup:**
  - the hero CV link (`/Karam_Portiofolio/Cv/CV10.pdf`) — [Hero.tsx:99](src/components/sections/Hero.tsx#L99)
  - the logo `src` — [Navbar.tsx:53](src/components/layout/Navbar.tsx#L53), [Footer.tsx:84](src/components/layout/Footer.tsx#L84)
  - Projects uses `process.env.NEXT_PUBLIC_BASE_PATH` instead — [src/components/sections/Projects.tsx:126](src/components/sections/Projects.tsx#L126)

### Inferences
- Anything heavy in a new hero (video, image sequences, GLB models, HDRIs) must be a static asset under `public/` and served through the basePath, and GitHub Pages provides no image optimization. The removed reel followed this pattern (`${NEXT_PUBLIC_BASE_PATH}/images/graduation/...`).

### Gaps
- No custom domain, CDN or caching headers are configured, and GitHub Pages does not allow custom headers. Whether the owner plans to move hosting is unknown.

## 5. What is the visual language of the rest of the site?

### Takeaway
The site follows a shadcn-style zinc neutral system (HSL CSS variables) in light and dark, Geist Sans/Mono type, and heavy use of blue→purple (dev) or purple→pink (PM) gradient text. The recurring surfaces are glassmorphic cards (`bg-white/5 backdrop-blur border-white/10`), cursor-following radial "spotlight" hovers, blurred color blobs, and a WebGL backdrop in almost every section. Two theming bugs undercut it: the semantic color tokens are not wired into Tailwind v4, and `dark:` utilities follow the OS setting instead of the toggle.

### Cited Findings
**Tokens and type**
- Light tokens: `--background: 0 0% 100%`, `--foreground: 240 10% 3.9%`, `--primary: 240 5.9% 10%`, `--muted-foreground: 240 3.8% 46.1%`, `--border: 240 5.9% 90%`, `--radius: 0.5rem` — [globals.css:8-29](src/app/globals.css#L8-L29)
- Dark tokens under `.dark`: `--background: 240 10% 3.9%` (near-black zinc), `--foreground: 0 0% 98%` — [globals.css:31-51](src/app/globals.css#L31-L51)
- The body background and text use `hsl(var(--background))` and `hsl(var(--foreground))` directly, with a 300ms color transition — [globals.css:53-58](src/app/globals.css#L53-L58)
- Fonts are Geist and Geist_Mono via `next/font/google`, exposed as `--font-geist-sans` and `--font-geist-mono` — [layout.tsx:2](src/app/layout.tsx#L2), [layout.tsx:11-19](src/app/layout.tsx#L11-L19), [globals.css:3-6](src/app/globals.css#L3-L6)
- Section titles share one pattern: `text-4xl md:text-5xl/6xl font-black tracking-tight` plus a gradient span — [Experience.tsx:320-328](src/components/sections/Experience.tsx#L320-L328), [Projects.tsx:482-487](src/components/sections/Projects.tsx#L482-L487), [Skills.tsx:42-47](src/components/sections/Skills.tsx#L42-L47), [Education.tsx:160-165](src/components/sections/Education.tsx#L160-L165), [Contact.tsx:96-101](src/components/sections/Contact.tsx#L96-L101)

**Utility classes in `globals.css`**
- `.glass` (`backdrop-filter: blur(10px)`) — [globals.css:64-75](src/app/globals.css#L64-L75)
- a custom `text-gradient` utility (blue→purple→pink) — [globals.css:95-98](src/app/globals.css#L95-L98)
- a styled thin scrollbar — [globals.css:77-93](src/app/globals.css#L77-L93)
- `scroll-behavior: smooth` — [globals.css:60-62](src/app/globals.css#L60-L62)

**Mode colors**
- Dev uses blue/cyan and PM uses purple/pink, consistently across:
  - hero chips — [Hero.tsx:74-76](src/components/sections/Hero.tsx#L74-L76)
  - experience headings — [Experience.tsx:206](src/components/sections/Experience.tsx#L206)
  - timeline dots — [Experience.tsx:262](src/components/sections/Experience.tsx#L262)
  - education accents — [Education.tsx:163](src/components/sections/Education.tsx#L163)
  - skills cloud colors (`#c084fc`/`#9333ea` for PM, `#38bdf8`/`#0284c7` for dev) — [SkillsCanvas.tsx:77-78](src/components/canvas/SkillsCanvas.tsx#L77-L78)

**Experience section (the commits named in the brief)**
- Cards are `rounded-2xl border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md` — [Experience.tsx:183-185](src/components/sections/Experience.tsx#L183-L185)
- The hover spotlight is a Framer `useMotionTemplate` radial gradient, `650px circle at mouseX mouseY, rgba(129,140,248,0.15)` (indigo-400) — [Experience.tsx:165-199](src/components/sections/Experience.tsx#L165-L199)
- Each company is a column with timeline dots per role (`whileInView` scale-in) — [Experience.tsx:249-264](src/components/sections/Experience.tsx#L249-L264)
- App Store and website pills use `FaApple` and `Globe` — [Experience.tsx:216-245](src/components/sections/Experience.tsx#L216-L245)
- Background: two blurred blue/purple blobs and a faint vertical center line on `xl` screens — [Experience.tsx:308-311](src/components/sections/Experience.tsx#L308-L311), [Experience.tsx:337](src/components/sections/Experience.tsx#L337)

**Projects section**
- Cards use `rounded-3xl`, `bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl`, the same cursor spotlight (white at 0.1), a top accent line in each project's gradient, and a gradient icon tile — [Projects.tsx:319-363](src/components/sections/Projects.tsx#L319-L363)
- On hover, BustaniPlus plays a background video (`mix-blend-overlay`) and has a modal player — [Projects.tsx:323-342](src/components/sections/Projects.tsx#L323-L342)
- Behind the grid sits a starfield canvas — [Projects.tsx:469-473](src/components/sections/Projects.tsx#L469-L473)

**Other sections**
- Skills: an "Interactive Knowledge Map" 3D word cloud, plus soft-skill tiles and language bars — [Skills.tsx:56-70](src/components/sections/Skills.tsx#L56-L70)
- Courses: a 3D card carousel — [CoursesScene.tsx:73-96](src/components/canvas/CoursesScene.tsx#L73-L96)
- Education: an alternating timeline over a helix — [Education.tsx:148-186](src/components/sections/Education.tsx#L148-L186)
- Contact: "Let's Connect" with a "holographic" glass form over a point globe — [Contact.tsx:80-124](src/components/sections/Contact.tsx#L80-L124)

**Theming bug 1: semantic token utilities are not generated**
- Compiling the current `globals.css` with the installed Tailwind 4.1.18 produces no CSS for any of: `bg-background`, `bg-background/80`, `bg-background/30`, `text-foreground`, `text-foreground/80`, `text-muted-foreground`, `text-primary/80`, `border-primary/20`, `bg-accent/50`, `border-border/40`, `bg-secondary/5`, `bg-foreground`, `text-background`, `to-background`, `border-foreground/10`.
- The cause: `@theme` defines no `--color-*` variables — [globals.css:3-6](src/app/globals.css#L3-L6)
- Palette utilities (`text-purple-600`, `border-white/10`, `bg-linear-to-r`) and arbitrary values do compile — scratch compile against `node_modules/@tailwindcss/node`

**Theming bug 2: `dark:` variants follow the OS**
- Tailwind compiles `dark:` utilities as `@media (prefers-color-scheme: dark)`, because no `@custom-variant dark` is declared — scratch compile output `.dark\:opacity-60 { @media (prefers-color-scheme: dark) { opacity: 60%; } }`
- The stale built CSS confirms the same: `@media (prefers-color-scheme:dark){.dark\:scale-0{…}` — [out/_next/static/chunks/441381ce062db5d3.css](out/_next/static/chunks/441381ce062db5d3.css)
- next-themes switches a `.dark` class instead — [layout.tsx:65-70](src/app/layout.tsx#L65-L70)

### Inferences
- The site's real look is "dark zinc + glass cards + indigo/blue/purple glow + cursor spotlights + a WebGL backdrop in every section". A new hero fits best if it reuses the indigo spotlight (`rgba(129,140,248,…)`) and the blue (dev) / purple (PM) mode accents, and sets type in Geist at `font-black tracking-tighter`.
- Since nearly every section already has its own 3D backdrop, a 3D-heavy hero does not stand out from the rest of the page. A hero with a different medium, or one that sets up a single shared visual motif, would separate itself more.
- Fixing the token wiring (adding `--color-background: hsl(var(--background))` and the rest to `@theme`, plus `@custom-variant dark (&:where(.dark, .dark *))`) is effectively a prerequisite for any redesign. Without it, hierarchy colors such as muted text and the primary button fill silently disappear, and the theme toggle only half works.

### Gaps
- No Figma or design-system source of truth was found in the repo.
- The rendered appearance was not screenshotted.

## 6. Who is the site owner professionally, according to the site content?

### Takeaway
Karam Kottish presents as a hybrid Full-Stack Software Engineer (mobile-first: Flutter and React Native, plus Next.js/React and FastAPI/PHP/Node) and Product Manager / technical lead. He has about 3+ years of experience, signals Riyadh/Saudi Arabia and Damascus, and is open to freelance and full-time work. His proof points are shipped mobile apps (one App Store link), pet-tech and agritourism products, and a Three.js solar-system project.

### Cited Findings
**Positioning**
- "Full-Stack Software Engineer and Product Manager in Riyadh with 3+ years building scalable web and mobile products in Flutter, React Native, Next.js, TypeScript and FastAPI. Available for full-time and freelance work." — [layout.tsx:25-27](src/app/layout.tsx#L25-L27)
- Hero claims: "3+ years", "led frontend teams", "delivered 10+ products to production", and in PM mode "32% lift in user engagement" — [Hero.tsx:54-59](src/components/sections/Hero.tsx#L54-L59)

**Experience (as listed on the site)**
- Sama Tech, Full Stack Developer (Apr 2026–present, Damascus, onsite). Its iOS app **Sama BTU** links to `https://apps.apple.com/sa/app/sama-btu/id6819293132` — [Experience.tsx:28-41](src/components/sections/Experience.tsx#L28-L41)
- Tariquk | طريقك, Product Manager (freelance, Aug 2026–present, Riyadh remote, "Managing a team of 6 members"), website tariquk.com — [Experience.tsx:42-54](src/components/sections/Experience.tsx#L42-L54)
- NPT Solutions (Full Stack Engineer), Freelancer.com, Vica Web Solutions intern — [Experience.tsx:55-120](src/components/sections/Experience.tsx#L55-L120)
- Paws Pal Connect: Flutter Team Leader, then Full-Stack Developer (FastAPI, Next.js) — [Experience.tsx:85-107](src/components/sections/Experience.tsx#L85-L107)
- Springer Capital: "Frontend Software Engineer - Team Lead" (Chicago remote, React/Next/TS, GraphQL, WCAG) — [Experience.tsx:121-133](src/components/sections/Experience.tsx#L121-L133)
- SoftTechSyria and focal X: Flutter roles — [Experience.tsx:134-159](src/components/sections/Experience.tsx#L134-L159)

**Projects**
- Paws Pal Connect (PM + full stack, +32% engagement, website pawspalconnect.com, Android "coming soon") — [Projects.tsx:76-95](src/components/sections/Projects.tsx#L76-L95)
- Cosmic Journey ("scroll-driven 3D simulation of the solar system… NASA data… Keplerian orbital mechanics", Three.js) — [Projects.tsx:96-111](src/components/sections/Projects.tsx#L96-L111)
- BustaniPlus (React Native agritourism, "Vision 2030", with a 29 MB demo video at `public/Bustaniapp-video.mp4`) — [Projects.tsx:112-127](src/components/sections/Projects.tsx#L112-L127)
- Also: Karam University, E-commerce dashboard, Chatly (PHP + Next.js), SoftTech Warehouse (Flutter offline), Revonix graduation app (Flutter lead, Django, Stripe), Shein replica, Change Volunteering — [Projects.tsx:128-233](src/components/sections/Projects.tsx#L128-L233)

**Skills, education and courses**
- Dev skills cloud: Flutter, React Native, TypeScript, Next.js, Three.js, Python, PHP, MySQL, PostgreSQL, Firebase, AWS, Docker, GetX, Tailwind, Git, FastAPI, React, Node.js, Supabase, UI/UX, REST, GraphQL — [SkillsCanvas.tsx:62-66](src/components/canvas/SkillsCanvas.tsx#L62-L66)
- PM skills cloud: Agile, Scrum, Roadmapping, User Research, A/B Testing… — [SkillsCanvas.tsx:67-72](src/components/canvas/SkillsCanvas.tsx#L67-L72)
- Languages: Arabic (native), English (professional) — [Skills.tsx:18-22](src/components/sections/Skills.tsx#L18-L22)
- Education: Bachelor of Engineering in Informatics Engineering at Al-Sham Private University, Damascus (listed as "2020 - Present"). High school in Riyadh — [Education.tsx:24-41](src/components/sections/Education.tsx#L24-L41)
- The deleted reel stated "Graduated 2025, class of 2025" and the Revonix graduation project — [out/index.html](out/index.html)
- Courses mix engineering and PM: AWS, Flutter architectures, React, Agile, Product Management, "The Complete Manager", UX research and design — [src/components/sections/Courses.tsx:23-46](src/components/sections/Courses.tsx#L23-L46)

**Brand assets**
- `public/images/karam-logo.png` (25.8 KB), used in the Navbar and Footer — [Navbar.tsx:52-59](src/components/layout/Navbar.tsx#L52-L59)
- GitHub `Karamkottish`, LinkedIn `karam-kottish` — [src/components/layout/Footer.tsx:48-63](src/components/layout/Footer.tsx#L48-L63)

### Inferences
- The strongest differentiator for the hero is the combined "engineer who ships mobile apps and also runs product" story: one real App Store app (Sama BTU), live product websites (Tariquk, Paws Pal Connect), and a 3D/Three.js showcase (Cosmic Journey). That is more distinctive than the generic chip list currently in the hero.
- The content has internal inconsistencies a redesign could clean up:
  - Location: "Based in Riyadh" ([Contact.tsx:107](src/components/sections/Contact.tsx#L107)) against a current onsite Damascus role ([Experience.tsx:36](src/components/sections/Experience.tsx#L36)).
  - Graduation status: "2020 - Present" ([Education.tsx:28](src/components/sections/Education.tsx#L28)) against the reel's class of 2025.
  - Dates: a future "© 2027" ([Footer.tsx:138](src/components/layout/Footer.tsx#L138)) and "trendy 2027 web experience" ([Contact.tsx:103](src/components/sections/Contact.tsx#L103)).

### Gaps
- No headshot or portrait asset exists in `public/` now. The graduation frames were the only photographic imagery of the owner, and they now exist only in `out/`.
- The list has only one App Store link. Other apps on Google Play or the App Store are not linked.

## 7. What weaknesses, clichés and performance or UX issues does the current hero have?

### Takeaway
The current hero is the stock R3F "distorted blob + drei starfield" look, with generic copy ("Welcome to my portfolio"), a gradient-name H1, a tech-chip cloud and a bouncing arrow. It also has real bugs: an unwired token layer (the primary CTA loses its fill), theme split-brain, continuous rendering after scroll-away, no reduced-motion visual, likely touch-scroll capture, and fixed-height or clipped mobile layout.

### Cited Findings
**Clichés**
- `MeshDistortMaterial` sphere + `<Float>` + `<Stars>` + auto-rotating `OrbitControls` is drei's canonical demo combination — [HeroCanvas.tsx:59-105](src/components/canvas/HeroCanvas.tsx#L59-L105). The README calls it a "blob" — [README.md](README.md)
- In light mode the blob cycles through the whole rainbow every 10 seconds, unrelated to the blue/purple brand palette — [HeroCanvas.tsx:28-31](src/components/canvas/HeroCanvas.tsx#L28-L31)
- The kicker "Welcome to my portfolio" is an `<h2>` that comes before the `<h1>` — [Hero.tsx:29-31](src/components/sections/Hero.tsx#L29-L31)
- Blue→purple gradient surname — [Hero.tsx:40](src/components/sections/Hero.tsx#L40)
- Chip cloud — [Hero.tsx:62-82](src/components/sections/Hero.tsx#L62-L82)
- Infinitely bouncing arrow — [Hero.tsx:113-119](src/components/sections/Hero.tsx#L113-L119)

**Broken styling** (each class below produces no CSS under the current `globals.css`)
- `bg-foreground text-background` on "View Work" — [Hero.tsx:94](src/components/sections/Hero.tsx#L94)
- `text-muted-foreground` on the role and bio block — [Hero.tsx:49](src/components/sections/Hero.tsx#L49)
- `text-primary/80` on the kicker — [Hero.tsx:29](src/components/sections/Hero.tsx#L29)
- `border-primary/20` under "3+ years" — [Hero.tsx:54](src/components/sections/Hero.tsx#L54)
- `to-background` on the bottom fade — [Hero.tsx:122](src/components/sections/Hero.tsx#L122)
- `bg-background/30` and `border-foreground/10` on the CV button — [Hero.tsx:101](src/components/sections/Hero.tsx#L101)
- Verification: scratch Tailwind 4.1.18 compile of [globals.css](src/app/globals.css)

**Theme split-brain**
- The canvas wrapper's `dark:opacity-60` and the H1 gradient's `dark:from-blue-400 dark:to-purple-400` follow the OS `prefers-color-scheme` — [Hero.tsx:18](src/components/sections/Hero.tsx#L18), [Hero.tsx:40](src/components/sections/Hero.tsx#L40)
- The canvas colors and the CSS variables follow the next-themes class toggle — [HeroCanvas.tsx:76-83](src/components/canvas/HeroCanvas.tsx#L76-L83), [globals.css:31](src/app/globals.css#L31)
- The Navbar sun/moon icon swap also uses `dark:` — [Navbar.tsx:113-114](src/components/layout/Navbar.tsx#L113-L114)

**Performance**
- The hero canvas is never unmounted (`once`) — [Hero.tsx:18](src/components/sections/Hero.tsx#L18), [InViewport.tsx:48](src/components/canvas/InViewport.tsx#L48)
- It runs the default continuous render loop with a `MeshPhysicalMaterial`-based distort shader and four lights at DPR up to 1.75 — [HeroCanvas.tsx:87-93](src/components/canvas/HeroCanvas.tsx#L87-L93)
- There is no adaptive DPR, `PerformanceMonitor` or mobile branch (grep across `src/`).

**Accessibility**
- Reduced-motion users get an empty background, because no fallback is passed — [Hero.tsx:18](src/components/sections/Hero.tsx#L18), [InViewport.tsx:61](src/components/canvas/InViewport.tsx#L61)
- They still get all the Framer motion, including the infinite bounce, because nothing uses `MotionConfig` or `useReducedMotion` — [Hero.tsx:113-116](src/components/sections/Hero.tsx#L113-L116)

**Touch**
- `OrbitControls` on a full-viewport hero sets `touch-action: none` — [OrbitControls.js:478](node_modules/three/examples/jsm/controls/OrbitControls.js), [HeroCanvas.tsx:105](src/components/canvas/HeroCanvas.tsx#L105)

**Layout**
- The section is `h-screen` (100vh, not `svh`/`dvh`) with `overflow-hidden` — [Hero.tsx:16](src/components/sections/Hero.tsx#L16)
- Inside it sit:
  - the kicker
  - an H1 of up to `text-5xl` on mobile
  - two paragraphs, one forced to `h-[60px]` below `md` — [Hero.tsx:56](src/components/sections/Hero.tsx#L56)
  - 6–7 chips
  - two CTAs stacked vertically on mobile (`flex-col sm:flex-row`) — [Hero.tsx:90](src/components/sections/Hero.tsx#L90)
  - the arrow at `bottom-10`
- The dev bio is about 230 characters at `text-base`.

**Hydration flash**
- `PerspectiveProvider` always renders `"dev"` first and switches to a saved `"pm"` in `useEffect`, so returning PM-mode visitors see the copy change after load — [PerspectiveProvider.tsx:16-23](src/components/PerspectiveProvider.tsx#L16-L23)

**Brittle link**
- The CV path hard-codes the basePath and the file name `CV10.pdf` — [Hero.tsx:99](src/components/sections/Hero.tsx#L99)

**No personal or visual proof above the fold**
- The hero has no photo, project imagery, app mockups or App Store badge. The App Store link sits deep in the Experience cards — [Experience.tsx:218-229](src/components/sections/Experience.tsx#L218-L229)

### Inferences
- The `h-[60px]` paragraph will almost certainly overflow into the chip row on phones. Combined with `h-screen` and `overflow-hidden`, short phone screens may clip the CTAs or overlap the scroll arrow. This was not visually verified.
- Because the primary CTA's fill and the muted-text hierarchy do not render, the hero's visual hierarchy today is weaker than the code suggests. A redesign comparison should start from the rendered result, not from the class names.
- The sphere hero carries no information about the owner: no apps, no PM/dev duality, no personal story. The deleted graduation reel was a strong move toward personal storytelling. However, at 650svh of pinned scroll, about 14 MB of frames, and an `sr-only`-only H1, it buried the name, role and CTAs behind a long scroll, which may explain why it was pulled.

### Gaps
- None of these issues were confirmed in a browser, because the audit was read-only with no dev server or device testing. The mobile overflow and touch-scroll capture should be checked on real devices.
- No Lighthouse or Core Web Vitals data exists for the current hero.
