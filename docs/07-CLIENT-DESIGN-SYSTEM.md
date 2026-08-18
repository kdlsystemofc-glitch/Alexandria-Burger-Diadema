# KDL V2 — CLIENT DESIGN SYSTEM TRANSLATION
**Client:** Alexandria Burger Diadema  
**Segment:** Hamburgueria Artesanal & 1º Rodízio de Smash Burger do Brasil  
**Architecture Source:** Planet Ono Reference DNA  
**Identity Source:** Alexandria Burger Diadema Physical Brand Evidence  

---

## 1. Executive Summary & Design System Thesis

* **REFERENCE DNA (Architecture):** Controls the structural geometry, 2-column asymmetric split stage, organic dimensional ellipse backdrop, 4-line monumental grotesque typography, 12-point pop-art starburst badge, and capsule slider controls.
* **CLIENT DNA (Identity):** Infuses Alexandria Burger Diadema's authentic physical reality — flame-grilled smash patties, dripping melted cheddar, crispy bacon, sweet dessert burgers (Romeu & Julieta, chocolate, strawberry), family-friendly kids arcade environment, and verified pricing (R$ 79,99).

---

## 2. Color System & Evidence Mapping

| Token Name | CSS Variable | Hex Code | Brand Source / Evidence | Role in Interface | Rationale |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Brand Primary** | `--color-flame` | `#FF5500` | Neon grill signage (`imgi_2`, `imgi_45`), flat-top sear heat. | Dominant accent, hover states, badge accents, section transitions. | High-energy appetite stimulant associated with flame grilling and smash crust. |
| **Brand Secondary** | `--color-charcoal` | `#121212` | Cast iron smash presses, industrial restaurant walls, menu boards. | Typography primary, UI outlines, container borders, buttons. | Grounding contrast providing comic pop-art definition and legibility. |
| **Brand Accent (Cheddar)** | `--color-cheddar` | `#FFB300` | Melted cheddar cheese waterfalls (`imgi_10`, `imgi_14`, `imgi_45`). | Starburst price highlight, active badge indicators, micro-accents. | Direct culinary cue that evokes the gooey, savory richness of the smash burgers. |
| **Background Primary** | `--bg-primary` | `#FFC737` | Toasted artisan brioche buns (`imgi_10`, `imgi_14`). | Full viewport canvas field (Hero & base pages). | Warm, optimistic, high-contrast background that makes food illustrations pop. |
| **Background Ellipse** | `--color-red-oval` | `#E83020` | Alexandria red ketchup/sriracha sauces, strawberry glaze (`imgi_36`, `imgi_42`). | Centerpiece stage ellipse backdrop. | Powerful graphic focal point that anchors the burger asset to the screen. |
| **Surface** | `--color-surface` | `#FFFFFF` | Branded greaseproof wrap paper, ceramic plates, starburst interior. | Starburst badge background, slider pill container, card surfaces. | Clean neutral background ensuring maximum contrast for dark text and icons. |
| **Text Primary** | `--color-text-main` | `#121212` | Brand identity standard. | Monumental headlines, section titles, logo wordmark. | 100% optical contrast against the golden-yellow canvas. |
| **Text Secondary** | `--color-text-sub` | `#1E1E1E` | Editorial body copy standard. | Descriptive paragraphs, address, schedule, pricing details. | Balanced readability with slightly softened contrast to reduce eye fatigue. |
| **Border / Stroke** | `--color-border-dark` | `#121212` | Comic pop-art line weight standard (`3px - 4px solid`). | Ellipse outline, starburst edge, slider track, button contours. | Enforces graphic consistency across all vector and UI elements. |

---

## 3. Typography Hierarchy & Rationale

| Hierarchy Level | Font Family | Weight | Line Height | Letter Spacing | Rationale & Reference Relationship |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DISPLAY (Hero 4-Line)** | `Bebas Neue` | 400 (Ultra Bold geometry) | `0.88` | `0.015em` | Mirrors the condensed monumental geometry of reference's `Futura Passata`, delivering punchy, visceral impact for headlines like *"MAIOR QUE A SUA FOME."*. |
| **HEADING (H2 / H3)** | `Bebas Neue` | 400 | `0.95` | `0.02em` | Maintains editorial continuity across all subsequent section titles (*"COMO FUNCIONA O RODÍZIO"*). |
| **BODY (Paragraphs)** | `Plus Jakarta Sans` | 500 / 600 | `1.45` | `-0.01em` | Modern geometric grotesque with rounded terminals that ensure crisp legibility on both desktop and mobile screens. |
| **META / TAGS** | `Plus Jakarta Sans` | 800 | `1.0` | `0.1em` | Uppercase compact format used for sub-labels (*"1º DO BRASIL"*, *"01 / 04"*). |
| **CTA / BUTTONS** | `Plus Jakarta Sans` | 700 / 800 | `1.0` | `0.02em` | Bold, actionable microcopy for sound controls and reservation actions. |

---

## 4. Image Language & Asset Rules

1. **Seamless Scene Integration:**
   * Food assets MUST NEVER be placed inside generic rectangular photo cards with rounded borders.
   * All food items are treated as **isolated 3D/cel-shaded subjects** with pure transparent alpha channels, resting directly on top of the organic background graphics.
2. **Directional Depth & Lighting:**
   * Natural cast shadows (`filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.35))`) are applied directly below the burger bun, anchoring it to the red ellipse.
3. **Pop-Art Stylization & Outline:**
   * High-contrast pop-art rendering with bold black edge definition (`#121212`), glossy bun highlights, and dripping cheddar textures, ensuring unified aesthetic harmony with the vector starburst and background shapes.

---

## 5. Graphic & Decorative Motifs

1. **Pop-Art Starburst Sticker:**
   * 12-point jagged comic explosion badge with 4px solid black border, rotated at `-8deg` in top-left stage, housing client proof points: `1º DO BRASIL`, `RODÍZIO SMASH`, `R$ 79,99`.
2. **Organic Dimensional Ellipse:**
   * Vertical ellipse (`width: 380px; height: 500px`) filled with `#E83020` and outlined with `4px solid #121212`, rotated at `+4deg` to provide dynamic diagonal tension.
3. **Ambient Sparkle Stars (`✦`):**
   * 6 four-pointed dark sparkle glyphs distributed harmoniously across empty canvas zones, animating with subtle floating micro-motion.
4. **Alexandria Burger Brand Mark:**
   * Vector roundel featuring the sesame-topped crown bun, undulating smash patty curve, and bottom heel bun.

---

## 6. UI Component Tokens

1. **Header Navigation:**
   * Transparent/floating header at top of viewport (`height: 80px`).
   * Clean text links on the left (*Como funciona*, *Localização*), centered Alexandria wordmark, and text link (*Contato*) + sound toggle pill (*Sound on 🔊*) on the right.
2. **Slider Pill Controller:**
   * Pill track capsule with `44px` height, `2.5px solid #121212` border, white fill, 3 navigation dots, and a dark sliding handle indicator.
   * Flanked by circular arrow buttons `[ ← ]` and `[ → ]` with spring-scale hover states (`transform: scale(1.1)`).

---

## 7. Motion Personality

* **Timing Curve:** `cubic-bezier(0.175, 0.885, 0.32, 1.275)` (Spring-loaded pop physics).
* **Hover State:** Rapid 150ms transform scale (`1.04` to `1.15`) with rotational nudge.
* **3D Parallax Tilt:** Mouse movement over the Hero stage creates real-time `rotateX` and `rotateY` perspective tilt on the burger asset.
* **Acoustic Feedback:** Web Audio API procedural synthesis generating clean, tactile audio pops on button clicks and slide transitions.
