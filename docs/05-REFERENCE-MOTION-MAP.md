# 05 — REFERENCE MOTION & INTERACTION MAP
**Reference Target:** [Planet Ono (tubik studio)](https://www.planetono.space/)  
**Document Version:** 1.0  
**Phase:** KDL V2 — Phase 02: Deep Reference Reverse Engineering  
**Status:** Locked for Human Review  

---

## 1. Motion Philosophy

Motion in the reference is **architectural and narrative**, not decorative fluff. Every movement is bound directly to user interaction:
* **Passive Ambient Motion:** Subtly breathes life into the screen (floating 4-point sparkle stars `✦`, pulsing radar targets).
* **Scroll-Linked Scrubbed Motion:** Links scroll position directly to physical choreography (background color interpolation, box opening, items landing, step progress pill expansion).
* **Active State Transitions:** Responsive micro-interactions upon user click or slide change (smooth easing, slider progress bars, button hovers).

---

## 2. Scene-by-Scene Motion Architecture

```
+----------------------------------------------------------------------------------------------------+
|                                     MOTION TIMELINE ARCHITECTURE                                   |
+-------------------+---------------------------------------------+----------------------------------+
| SCENE             | MOTION MECHANISM                            | TECHNICAL SPECIFICATION          |
+-------------------+---------------------------------------------+----------------------------------+
| 0. Global Header  | • Sticky fixed container with backdrop blur | • CSS `backdrop-filter: blur(8px)`|
|                   | • Hover magnetic micro-lift on links        | • `transform: translateY(-2px)`  |
|                   | • Audio toggle sound pulse wave             | • SVG scale ping animation       |
+-------------------+---------------------------------------------+----------------------------------+
| 1. Hero Stage     | • Entrance reveal (Staggered fade & slide)  | • Y: 40px -> 0, Opacity: 0 -> 1  |
|                   | • Floating star sparkles (✦)                | • Continuous CSS float keyframes |
|                   | • Mouse-tilt parallax on platter visual     | • 3D transform rotateX / rotateY |
|                   | • Combo Slider transition:                  | • X: ±60px crossfade, 0.45s ease |
|                   |   - Food items slide & scale crossfade      | • Progress bar width animation   |
|                   |   - Background ambient oval color swap      | • Background transition 0.6s     |
+-------------------+---------------------------------------------+----------------------------------+
| 2. Pinned Process | • Multi-viewport pin duration (~300vh)      | • ScrollTrigger `pin: true`      |
|    ("Como Funciona| • Smooth background gradient color shift    | • Linear color scrub on scroll   |
|     o Rodízio")   | • Dynamic box-packing choreography:         | • Scrubbed timeline:             |
|                   |   Phase 1: Loose burgers & sides drift in   |   - Elements y: -120% -> 0%      |
|                   |   Phase 2: Platter/box flaps unfold         |   - Box rotateX / scale 0.8 -> 1 |
|                   |   Phase 3: Food items land with bounce ease |   - Bounce settle ease           |
|                   | • Sticky Step Pill bar synchronization:     | • Active step width & opacity:   |
|                   |   - Pills [1][2][3][4] highlight on scrub   |   - Flex-grow text label expand  |
|                   | • Final punchline headline dramatic pop-in  | • Scale: 0.9 -> 1.0, Opacity 1   |
+-------------------+---------------------------------------------+----------------------------------+
| 3. Location Radar | • Continuous slow rotation of outer ring    | • CSS `rotate(360deg)` 30s linear|
|                   | • Pulsing radar ping target over Diadema    | • Keyframe `scale(1 -> 2.2)`     |
|                   | • Crosshair hover focus state               | • Target reticle zoom on hover   |
+-------------------+---------------------------------------------+----------------------------------+
| 4. Footer & Exit  | • Subtle glow pulse on central burger glyph | • Filter `drop-shadow` keyframe  |
|                   | • Floating WhatsApp & CTA bounce            | • Micro-bounce hover effect      |
+-------------------+---------------------------------------------+----------------------------------+
```

---

## 3. Interactive State & Sound Design (Optional Audio Layer)

1. **Audio Feedback System:**
   * Toggle button in header (`Sound on 🔊 / Sound off 🔇`).
   * Subtle, pleasant 8-bit / tactile sound effects on key events:
     * *Slider Prev/Next click:* Crisp soft "pop" or "click".
     * *Step Pill selection:* Subtle ascending chime.
     * *Reserve Button hover/click:* Sizzling grill / satisfying burger crunch cue.
   * Default state: **Muted by default** (opt-in) to preserve accessibility and respect user environment.

2. **Custom Cursor Physics (Desktop Hover Devices):**
   * Smooth trailing circle cursor (`--cursor-type`).
   * Expands and morphs into `[ DRAG ]`, `[ CLICK ]`, or `[ VER ]` when hovering over slider cards, radar dials, or interactive buttons.

---

## 4. Performance & 60 FPS Safety Standards (Per Scroll-Experience Skill)

1. **GPU-Accelerated Properties Only:**
   * Animate exclusively `transform` (`translate3d`, `scale3d`, `rotateZ`) and `opacity`.
   * Never animate `top`, `left`, `margin`, `padding`, `width`, or `height` during scroll scrub events.
2. **Will-Change Strategy:**
   * Apply `will-change: transform, opacity` selectively to pinned and floating elements during active scroll, releasing it when idle.
3. **Reduced Motion Accessibility (`prefers-reduced-motion`):**
   * Automatically disable continuous floating star keyframes and convert pinned multi-stage animations into clean, instantaneous section transitions for users with motion sensitivity.
