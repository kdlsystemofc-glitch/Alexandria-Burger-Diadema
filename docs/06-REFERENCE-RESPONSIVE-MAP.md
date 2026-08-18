# 06 — REFERENCE RESPONSIVE BEHAVIOR MAP
**Reference Target:** [Planet Ono (tubik studio)](https://www.planetono.space/)  
**Document Version:** 1.0  
**Phase:** KDL V2 — Phase 02: Deep Reference Reverse Engineering  
**Status:** Locked for Human Review  

---

## 1. Responsive Philosophy (Per Manifesto Rule 14)

Responsive design is not simply collapsing desktop columns into `flex-direction: column`. The reference maintains strict visual hierarchy, narrative pacing, and interactive satisfaction across all screen sizes through intentional spatial re-orchestration.

---

## 2. Breakpoint Architecture & Layout Matrix

```
+-------------------------------------------------------------------------------------------------------------------+
|                                            RESPONSIVE MATRIX                                                      |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
| SECTION              | DESKTOP (≥1440px)  | LAPTOP (1025-1439px)| TABLET (769-1024px)| MOBILE (≤768px / 390×844)  |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
| Header               | Full horizontal nav| Full horizontal nav | Compact nav links  | Centered logo + Hamburger  |
|                      | with Audio button  | with Audio button   | + Audio toggle     | + Sticky Bottom Book Bar   |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
| Hero Stage           | Split 2-Column:    | Split 2-Column:     | Stacked Narrative: | Mobile-First Stacking:     |
|                      | Left Platter (50%) | Left Platter (45%)  | 1. Starburst badge | 1. Starburst mini-sticker  |
|                      | Right Type (50%)   | Right Type (55%)    | 2. Platter stage   | 2. Hero Platter visual     |
|                      | Monumental type    | Scaled fluid type   | 3. Headline        | 3. Monumental clamp title  |
|                      | Side-by-side cols  | Side-by-side cols   | 4. Touch slider    | 4. Touch swipe combo card  |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
| Process Pinned Scene | 300vh Pin Scrub:   | 250vh Pin Scrub:    | 200vh Pin Scrub:   | Optimized Touch Sequence:  |
| ("Como Funciona")    | Full 3D box packing| Scaled 3D packing   | Food items land    | Sticky step pill bar [1-4] |
|                      | 4 Step pills expand| 4 Step pills expand | Step pills compact | Smooth card fade/settle    |
|                      | Parallax stars     | Parallax stars      | Reduced parallax   | Direct CTA button          |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
| Location Radar       | Dual Spheres:      | Dual Spheres:       | Dual Stacked:      | Single Dynamic Radar:      |
|                      | Side-by-side 50/50 | Side-by-side 50/50  | Vertical stack     | 1 Interactive Sphere       |
|                      | Diadema + SP Metro | Diadema + SP Metro  | with centered pins | with Tab toggle (Diadema / |
|                      | Full coordinate ring| Scaled coordinate  | Quick link buttons | Como Chegar) + Maps button |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
| Footer               | Centered mark +    | Centered mark +     | Centered mark +    | Compact stacked layout     |
|                      | horizontal links   | horizontal links    | contact pills      | with 1-tap WhatsApp button |
+----------------------+--------------------+---------------------+--------------------+----------------------------+
```

---

## 3. Detailed Component Responsive Adaptations

### A. Hero Stage Adaptation
* **Desktop (≥1025px):** Platter visual sits on the left with floating starburst badge top-left; right side contains the massive uppercase headline, two descriptive text columns, and the pill-shaped combo slider controller.
* **Mobile (≤768px):** The layout stacks with deliberate intention:
  1. Starburst badge floats compact at top-left (`font-size: 0.75rem`);
  2. Platter visual occupies the upper viewport (`height: 38svh`) with circular ambient glow;
  3. Headline displays immediately underneath using fluid `clamp(2rem, 8vw, 3.25rem)` to preserve its bold typographic punch;
  4. The combo slider transforms into a fluid horizontal touch-swipe card with visible pagination dots.

### B. Process Pinned Scene Adaptation
* **Desktop:** Full multi-viewport pinning (`pin: true`, scrub: 1) where elements drift through space and pack into the box.
* **Mobile:** Heavy desktop scrub animations can cause performance friction on mobile browsers. On mobile viewports (≤768px), the section uses a **lightweight sticky step card sequence** (`position: sticky; top: 15vh`) with smooth step indicators `[1][2][3][4]` that advance seamlessly upon thumb scroll, ensuring 60 FPS fluid rendering.

### C. Location Radar Spheres Adaptation
* **Desktop:** Displays two parallel celestial radar spheres (Diadema Urban Coordinate Sphere + Metropolitan São Paulo Radar).
* **Mobile:** Replaces dual spheres with a single high-impact circular radar display with an interactive segmented pill control (`[ Diadema Centro ]` / `[ Rotas & Trânsito ]`) and a prominent 1-tap button linking directly to Google Maps navigation (`geo:-23.6865,-46.6234` / `Rua Graciosa, 279`).

### D. Mobile Navigation & Tap Targets
* Sticky bottom booking bar on mobile: `"🔥 Rodízio R$ 79,99 • Reservar Mesa"` fixed at screen bottom with high touch ergonomics (height 54px, 48px minimum touch target).
* Full compliance with mobile thumb zones (vital actions placed within comfortable reach of the bottom half of the screen).
