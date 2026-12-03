# Lay's India's Magic Masala — Interactive 3D Flavour Experience

A bespoke interactive 3D product showcase built with **React, TypeScript, Vite, Three.js / React Three Fiber, and GSAP ScrollTrigger**, driven by the client-supplied 8-second 238-frame Magic Masala cinematic sequence.

## Asset Ingestion & Verification Status
- **Present (`public/assets/frames/ezgif-frame-001.jpg` .. `238.jpg`)**: 238 frames at 1920x1080 (~8.0s @ 29.75 fps) showing the single ridged masala chip 360° spin, top-opening packet entry, 2x crinkle shakes, and final hero shot of **Lay's India's Magic Masala (Chatpata Masala Flavour, Krinkle Cut, NET WT 52g, Vegetarian)**.
- **Derived Textures**:
  - `public/assets/packets/magic-masala-front.jpg` (cropped directly from frame 238)
  - `public/assets/textures/masala-chip-albedo.jpg` (cropped directly from frame 001)
- **Missing / Pending Client Assets**:
  - Back-of-pack and side-gusset artwork for Magic Masala (3D back face uses neutral dark metallic foil with clamped orbit).
  - Authentic packet artwork for Yellow, Red, and Pink Lay's India variants (theme lighting presets are wired in `src/design/themeTokens.ts` and `src/data/flavors.ts`, and transparently excluded from public product claims until verified artwork is supplied).
  - Verified regional MRP, ingredients/allergens list, and live retailer inventory API.

## Local Development
```bash
npm install
npm run dev
npm run build
```
