# RIFLOOP — Premium Fiber-Optic Infrastructure Website (Belgium)

A cinematic, scroll-driven, premium B2B website for **RIFLOOP**, an initiative by RIFORM SRL, specializing in complete fiber-optic infrastructure across Belgium — from civil trenching and underground duct networks to cable blowing, fusion splicing, OTDR testing, and data center connectivity.

**Brand Color:** `#FCC70B` (RIFLOOP Yellow) · **Typography:** Space Grotesk + Inter + DM Mono · **Version:** V2 (Master Redesign)

---

## Architecture & Technology Stack

- **Smooth Scrolling Engine:** [Lenis](https://github.com/darkroomengineering/lenis) (v1.1.18) with friction damping and native touch support.
- **Motion & Cinematic Storytelling:** [GSAP 3](https://gsap.com/) and [ScrollTrigger](https://gsap.com/scrolltrigger/) with scroll-scrubbed timelines, staggered 3D card reveals, and text entrance animations.
- **3D & WebGL:** [Three.js](https://threejs.org/) (r170) powering an interactive optical fiber waveguide with glowing core, glass cladding, and streaming photon packets, with automated 2D canvas fallback.
- **Tactile Audio:** Built-in Web Audio API synthesizer for acoustic micro-feedback (clicks, chapter shifts, milestones, cinema sub-bass resonance) without external sound file bloat.
- **Zero-CDN Architecture:** 100% self-hosted runtime libraries located in `vendor/` for high reliability, offline resilience, and compliance.
- **Deployability:** Dual-mode architecture supporting both direct static hosting (Apache / cPanel) and modern build-tool workflows (Vite).

---

## Quick Start & Development

### Method A: Direct Static Preview (Zero Build Tools)
You can open `index.html` directly in any modern browser, or launch any standard local server:
```bash
# Python
python -m http.server 8000

# or Node / npx
npx serve .
```
Visit `http://localhost:8000`.

### Method B: Modern Dev Workflow (Vite)
```bash
# Install dependencies
npm install

# Start development server with Hot Module Replacement
npm run dev

# Format code with Prettier
npm run format

# Build production-ready bundle
npm run build

# Preview production build locally
npm run preview
```

The production output is generated in `dist/` with all assets, media, vendor scripts, and `.htaccess` configured for instant deployment.

---

## Production Deployment (cPanel / Apache)

To deploy to `rifloop.riform.be`:
1. Upload all files from the project root (or from the `dist/` folder after running `npm run build`) to the subdomain's document root in cPanel File Manager or via SFTP.
2. Ensure `.htaccess` is uploaded to enable Gzip/Brotli compression, MIME types, security headers, and caching rules.
3. Verify that `vendor/`, `assets/`, `media/`, `styles.css`, and `script.js` preserve their relative directory structure.

---

## Core Features & Interactive Systems

1. **Lenis Smooth Scroll & GSAP ScrollTrigger Integration:**
   - Synchronized via `gsap.ticker` and `lenis.on('scroll')` to prevent double-rAF stutter.
   - Smooth anchor navigation across all chapter marks.
   - Graceful bypass when `prefers-reduced-motion` is active.

2. **Hero WebGL Optical Waveguide (`#hero3dCanvas`):**
   - Perspective 3D optical core with interactive yaw/pitch mouse tracking — brand color `#FCC70B`.
   - Dynamic photon particle acceleration responsive to scroll speed.
   - IntersectionObserver visibility management to pause rendering when scrolled out of view.

3. **End-to-End Lifecycle Strip (`#lifecycleStrip`):**
   - 6-stage horizontal card strip: Groundwork → Duct Systems → Cable Blowing → Fusion Splicing → OTDR Testing → Connectivity.
   - Scroll-triggered stagger entrance with GSAP reveal animations.

4. **Seven Technical Services (`#expertise`):**
   - Editorial-span service grid covering all RIFLOOP disciplines: Civil Works, Cable Blowing, Fusion Splicing, Testing, Data Center Fiber, Telecom Deployment, Business & Private installations.

5. **6-Stage Installation Journey (`#method`):**
   - Interactive process schematic with animated SVG diagram revealing new infrastructure layers at each of the 6 stages.
   - Stage progress dots (6 pips), `CURRENT STAGE` HUD counter.

6. **Network Atlas (`#atlasJourney`):**
   - Scroll-driven animated path along a 4-node fiber network route in RIFLOOP Yellow (`#FCC70B`).
   - Active node pulsing, signal meter, and multilingual stage narration.

7. **Sectors & Client Types (`#sectors`):**
   - 5-card grid: Telecom Operators, Infrastructure Contractors, Data Centers, Commercial/Industrial, Private clients.

8. **Projects Blueprint (`#projects`):**
   - 3 example layout project cards with metadata tables (clearly labeled as example layouts, not client references).

9. **Horizontal Rail Showcase (`#railScroll`):**
   - Desktop horizontal displacement driven smoothly by vertical scroll progress.
   - Inertial mouse drag and touch flick momentum with velocity decay.

10. **Theatrical Cinema Mode Overlay (`#cinemaModal`):**
    - Fullscreen modal with ambient dynamic backglow, scrubbable progress bar, timecode readout, and keyboard navigation (`Esc`, `Space`).
    - Supports both local MP4 concept footage and embedded publisher field demonstrations.

11. **Contact Form V2 (`#contact`):**
    - 7-field request-a-quote form: Name, Company (optional), Email, Phone (optional), Project Type (8 options), Location, Description.
    - Mailto to `contact@riform.be` — no server-side processing, no data stored.

12. **Tactile Web Audio Synthesizer:**
    - Native Web Audio API oscillator synthesis for clicks, chapter transitions, and cinema modal launches.
    - Equalizer toggle button in header with persistent `localStorage` memory.

13. **Micro-Interactions & Editorial Polish:**
    - Custom reticle cursor with spring physics and magnetic attraction around primary CTAs.
    - 3D card tilt with specular glare highlights on service, sector, project, and lifecycle cards.
    - High-velocity scroll vignette at high scroll speeds.
    - Live telemetry HUD displaying scroll depth and optical carrier metrics.

14. **Multilingual Support (EN / FR / NL):**
    - Full synchronous language switching across all headings, body copy, navigation, form labels, and cinema modals.
    - V2 adds translations for all new sections: lifecycle, 7 services, 6 stages, sectors, projects, contact form V2.

---

## V2 Redesign — What Changed

| Area | V1 | V2 |
|------|----|----|
| Brand color | `#ddff53` lime green | `#FCC70B` RIFLOOP Yellow |
| Typography | Manrope | Space Grotesk + Inter + DM Mono |
| Services | 4 disciplines | 7 disciplines |
| Installation stages | 4-stage | 6-stage (Groundworks → Ducts → Blowing → Splicing → Testing → Connectivity) |
| New sections | — | Lifecycle Strip, Sectors & Client Types, Projects Blueprint |
| Navigation | Home, About, Services, Method, Contact | Home, About, Services, Sectors, Projects, Contact + "Request a quote" CTA |
| Contact form | 4 fields | 7 fields (name, company, email, phone, project type ×8, location, description) |
| Translations | 4 services, 4 stages in FR/NL | Full V2 coverage: 7 services, 6 stages, all new sections |

---

## Validation & Quality Assurance

- `node --check script.js`: Passed with 0 syntax errors (V2).
- `npm run build`: Vite build passes cleanly in <1s — output in `dist/`.
- Zero CDN: all runtime libs (`lenis`, `gsap`, `ScrollTrigger`, `three`) self-hosted in `vendor/`.
- Total asset count verified: 0 broken images, 0 missing video files.
- Accessibility: Validated semantic landmarks, `skip-link`, ARIA states, and `prefers-reduced-motion` compliance.
- Contact: `contact@riform.be` · `+32 470 70 76 01` · No data stored server-side.
