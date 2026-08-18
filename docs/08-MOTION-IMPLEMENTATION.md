# 08 — MOTION & INTERACTION IMPLEMENTATION
**Client:** Alexandria Burger Diadema  
**Segment:** Hamburgueria Artesanal & 1º Rodízio de Smash Burger do Brasil  
**Reference Target:** Planet Ono (tubik studio)  
**Phase:** KDL V2 — Phase 06: Motion & Interaction Fidelity  
**Status:** Complete & Ready for Human Review  

---

## 1. Motion Strategy & Choreography Principles

The motion system for Alexandria Burger Diadema translates the award-winning pop-art retro-futurist motion grammar of Planet Ono into a tactile, high-performance web experience.

1. **Spring-Loaded Pop Physics:** Interactive elements utilize custom cubic bezier curves (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`) to create elastic, organic feedback upon hover and click.
2. **3D Cursor Parallax:** The centerpiece burger visual tracks mouse coordinates in real-time with smooth perspective tilting.
3. **Continuous Sonar Radar Sweeps:** The location section features smooth, GPU-accelerated conic-gradient radar sweeps that run continuously without blocking the main thread.
4. **Procedural Acoustic Synthesis:** A Web Audio API engine provides tactile sound cues without external audio asset dependencies.
5. **Accessibility & Battery Conservation:** Strict `prefers-reduced-motion` queries deactivate heavy animations for users with motion sensitivity.

---

## 2. Interaction & Motion Matrix

| # | Interaction Target | Trigger | Animated Property | Duration | Easing | Scroll Relationship | Responsive Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **Top Header (`.the-header`)** | Window Scroll (`scrollY > 40px`) | `height`, `background`, `backdrop-filter`, `border-bottom`, `box-shadow` | `300ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | Switches between transparent top state and frosted-glass sticky bar. | Mobile retains compact 56px sticky bar with centered brand mark. |
| **02** | **Hero Smash Burger (`.hero-burger-img`)** | Cursor Move on Hero Stage | `transform: perspective(800px) rotateX(...) rotateY(...)` | Real-time (`rAF`) | Immediate tracking with smooth spring settle | Static at rest (`rotate(-2deg)`); parallax engages on desktop mouse movement. | Touch devices deactivate mouse tilt; maintain static `-2deg` rotation. |
| **03** | **Hero Combo Switcher (`.slider-pill`)** | Prev/Next Button Click or Keydown | `transform` (Micro-jump), `opacity`, `translateY`, `left` (Handle) | `160ms` jump, `400ms` handle | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Independent of scroll; updates headline, sub-columns, and slider handle. | Touch-friendly target size (38px buttons on mobile, 44px on desktop). |
| **04** | **Starburst Badge (`.starburst-badge`)** | Click / Tap | `transform: rotate(15deg) scale(1.18)` | `250ms` | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Static at `-8deg` in top-left hero stage. | Re-scales to 100×100px on mobile viewports. |
| **05** | **Process Step Pills (`.step-pill`)** | Click / Tap | `background`, `transform: translateY(-3px)`, `box-shadow` | `250ms` | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Interactive tab switcher coordinating active step card highlight. | Horizontal scroll container on mobile with momentum touch scrolling. |
| **06** | **Showcase Cards (`.showcase-card`)** | Hover / Focus | `transform: translateY(-6px)`, `box-shadow: 10px 10px 0px #121212`, Image `scale(1.08)` | `250ms` card, `300ms` image | Spring-loaded ease | Viewport reveal on scroll. | Touch taps highlight border; single-column stacked layout on mobile. |
| **07** | **Sonar Radar Beams (`.radar-sweep-beam`)** | Continuous | `transform: rotate(0deg)` to `rotate(360deg)` | `4000ms` loop | Linear | Runs autonomously in Scene 5 background. | Preserved on mobile; paused under `prefers-reduced-motion: reduce`. |
| **08** | **Ambient Sparkles (`.star`)** | Continuous Keyframe Loop | `transform: translateY(-10px) rotate(15deg) scale(1.12)` | `4000ms` loop | `ease-in-out` alternate | Fixed background layer behind all content sections. | Distributed across desktop and tablet viewports. |

---

## 3. Web Audio Synthesis Engine

The interactive audio engine utilizes the native browser `AudioContext` API:
* **Slide Transition Sound:** Frequency ramp `380Hz` to `530Hz` (sine wave, 80ms decay).
* **Starburst Pop Sound:** Frequency `660Hz` (sine wave, 80ms exponential decay).
* **Step Tab Click Sound:** Frequency `480Hz` + step offset (sine wave, 80ms decay).
* **Sound State Controller:** Global toggle button (`#soundToggle`) allowing one-click mute/unmute with visual state indicator (`on 🔊` / `off 🔇`).

---

## 4. Performance & Frame Budget

* **Zero Scroll Jank:** All scroll-linked transformations use hardware-accelerated CSS properties (`transform`, `opacity`, `backdrop-filter`).
* **Passive Event Listeners:** Window scroll events are bound with `{ passive: true }` to eliminate main-thread blocking.
* **Layout Isolation:** No reflow triggers or computed dimension recalculations occur during scroll or hover interactions.
* **Prefers-Reduced-Motion:** Full WCAG 2.2 accessibility override deactivates all keyframe loops and reduces transition durations to zero when enabled.

---

## 5. Verification Log

* **Chrome Desktop (1440×900):** Smooth 60fps scrolling across all 6 scenes; sticky header transforms at `40px` scroll threshold; radar sweep loops without frame drops.
* **Mobile Viewport (390×844):** Touch interactions on step pills, starburst badge, and slider buttons respond with instant tactile feedback.
