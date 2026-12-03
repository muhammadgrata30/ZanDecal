# ZAN / Five Hero Editions

Comparison: http://localhost:3000/hero-editions
Individual previews: /hero-editions/1 through /hero-editions/5.
HTML entry: /design-preview/hero-editions.html (requires the local Next server).

## Direction and references

1. Contour Atelier: light, Archivo Expanded plus Instrument Serif, registration contours. Reference: Monolith, Awwwards SOTD 11 December 2024, https://www.awwwards.com/sites/monolith.
2. Night Lacquer: blue revision, Barlow Condensed, cyan vinyl/black print, local automotive photography and moving blue light blades. Light mode uses higher photo opacity, multiply compositing and an eight-second ink-blue sweep. A small corner lift and pressure tilt run only during the existing material pass; draw-call and triangle budgets remain unchanged. Reference: Terminal Industries, Awwwards SOTD 3 September 2025, https://www.awwwards.com/sites/terminal-industries.
3. Chromatic Proof: light, expanded poster typography, print register marks, diagonal livery strip. Reference: Terminal Industries' visual scale and industrial presentation, interpreted for print registration.
4. Soft Machines: light pink, serif editorial typography and actual vinyl-roll imagery from the project. Reference: Monolith's material/gallery presentation.
5. Z / Motion Bureau: dark with a cyan field, oversized brand mark and touch/click/long-press reveal. Reference: the long-press reveal interaction documented on David Whyte Experience's Awwwards entry, SOTD 31 December 2024, https://www.awwwards.com/sites/david-whyte-experience.

All options support local Light/Dark switching. Each Info panel contains a source screenshot, source link and explanation of the adaptation. Reference-site code, video and renderers are not embedded in the prototype.

Option 2 now reuses the production `RacingNavbar` component, including its logo, typography, theme icons, consultation CTA and responsive menu. Optional controlled theme and section-base props let this isolated preview switch its local theme and navigate to homepage sections; the default homepage API and behavior are preserved.

## Mobile budget

- One WebGL renderer; no HDR/environment baking, shadow maps, video, vehicle model, postprocessing or second WebGL background.
- Five initial draw calls and 1,956 triangles on the measured low-tier configuration. Options 3–5 hide the tool when idle.
- Mobile starts at 30 fps maximum and DPR at most 1 with a 600,000-pixel framebuffer ceiling. Persistent slow frames lower the budget to 20 fps and lower DPR.
- Geometry is updated only during a material pass; the renderer sleeps between passes. Pause, hidden-document and offscreen paths stop rendering.
- Reduced motion produces a still composition.
- Hemat removes the canvas, disposes its GPU resources, stops background CSS animation and displays a transparent WebP render instead. Data Saver selects this mode automatically.
- Static posters are approximately 10–23 KB; the logo is 16.8 KB; background photographs are 95/116 KB. Images are local and compressed. Reference screenshots load only when Info is opened.
- The comparison gallery uses lazy still previews, never five simultaneous 3D scenes.

## Verification

`scripts/verify-hero-editions.cjs`: all five options at 1440×1000 and 390×844, actual WebGL draw counts, triangle budgets, no horizontal overflow, no HDR/GLB/MP4 requests, no page errors, captions above controls, pause, theme changes, menu, Info, reveal, static mode, 3D restoration and reduced motion. Results: `verification.json`.

`scripts/capture-hero-editions.cjs`: transparent static posters, gallery desktop/mobile captures, five cards, no gallery overflow and automatic Data Saver fallback.

The Playwright checks use software WebGL with simulated four-core/four-GB hardware. Frame caps are limits, not guarantees of real-device frame rates.

No production homepage, production hero or global project colour tokens were changed.
