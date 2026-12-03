# ZAN / Gallery Studies

Five independent interactive gallery studies, isolated from the production Next.js app.

Run from repository root:

```powershell
node.exe prototypes/character-gallery/server.mjs
```

Open http://localhost:4174/duo.html for the latest Two Forms studies. No account, login, external API, or build step is required for the preview. Local fonts, Lenis, GSAP, photographs, and reference images are served from this project. The server binds to loopback only. Root and `/edition.html` redirect to the new preview, preserving option query strings.

The latest gallery uses exactly two source photographs: a white/blue Bugatti Chiron and an orange KTM 990 RC R. Viewer and archive use the same two photos; unrelated workflow photos and example video have been removed from this version. Photo sources and four newly verified Awwwards SOTD references are recorded at `/duo-references.html` and in `research-v3/verified-sotd.json`.

Current directions: Two Forms, Aperture (default), Cover Pair, Chromatic Plane, Object Studies. Run `node.exe prototypes/character-gallery/verify-duo.cjs`; evidence is in `artifacts/gallery-duo/`.

The previous Edition II remains at `/edition-ii.html`. It refines Nero, Swiss and Journal with slower choreography, longer visual holds and Lenis easing. Two new directions replace Tour/Pearl in that edition: Burgundy Monograph and Silver Index. The original five studies remain at `/luxury.html` for comparison.

Lenis uses one GSAP ticker, 1.85s easing, a 0.78 mouse wheel multiplier and native touch scrolling. The scene spans 660vh desktop / 610vh mobile; short GSAP scrub keeps the image animation in sync without excessive secondary lag. Reduced-motion users receive native scrolling and static layouts. Album dialogs stop and resume background scrolling.

Original studies (`luxury.html`):

1. Nero Atelier — Forge Automotive reference, rising photographic sheets.
2. Swiss Archive — ESR Bespoke reference, vertical catalogue conveyor.
3. Motor Journal — Aaron Brimhall reference, horizontal photographic rail.
4. Grand Tour — Spyker Cars reference, horizontal chapter shutters.
5. Maison Pearl — Cartier reference, paired detail/vehicle composition.

Reference research, credits, and links are available at /references.html. References are inspiration rather than replicas. Gallery project metadata and visuals remain labelled demo content. Video preview is capped at 30 seconds; this is a local prototype and has no upload backend.

Earlier concepts are retained at /legacy.html.

Verification: `node.exe prototypes/character-gallery/verify-edition.cjs` and `node.exe prototypes/character-gallery/verify-smooth.cjs`, using the local Playwright install under `.qa` and the existing Chromium installation. Edition II screenshots and reports are in `artifacts/gallery-edition-ii/`. Original verification remains in `verify-luxury.cjs` and `artifacts/gallery-studies/`.

Fonts: Geist / Geist Mono from the existing project; Cormorant Garamond 300 from Google Fonts (https://fonts.google.com/specimen/Cormorant+Garamond), an SIL Open Font License family. Cormorant is served locally after download.

Two Forms also uses locally served Barlow Condensed 300 from Google Fonts (https://fonts.google.com/specimen/Barlow+Condensed). Vehicle images are sourced references for local mockup evaluation, not evidence of client work or an endorsement by the manufacturers. Attribution is visible in the viewer and research page.
