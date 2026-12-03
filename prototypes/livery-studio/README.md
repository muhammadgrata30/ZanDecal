# ZanDecal Livery Studio — revision 02

Local-only prototype: http://localhost:3015. All implementation files are in this directory. Main-app routes, production components and external data sources are unchanged.

## Start
From this directory:

    node C:/ZanDecal/node_modules/next/dist/bin/next dev --webpack -p 3015

## Review
1. Choose a vehicle, base color and finish.
2. Livery: military, car racing or bike racing. Presets coordinate paint and graphics; race numbers and team stickers are optional.
3. Stickers: choose an image, select a vehicle part and press Pasang stiker. The camera switches automatically.
4. Alternatively activate Atau klik titik langsung di model 3D, then click a surface. Dragging continues to orbit the model.
5. Select an installed layer to resize, duplicate, delete or move it to another part. Position and rotation are under optional advanced controls.
6. Save locally or download the actual vehicle canvas as PNG.
7. Library Admin: upload image, choose compatible vehicle, save draft, test in 3D and publish to the user library. Draft withdrawal and deletion are supported.

## Coverage
BYD Seal: hood, roof, trunk, four doors, four fenders, two skirts, two mirrors and both bumpers: 17 parts.
Ducati: tank top and sides, both shrouds, both tail sides, upper tail cover, front cowl, front fender and both under-cowl sides: 12 parts.

Preset placement uses bounded ray searches against real vehicle surfaces. Free placement stores the clicked point, normal and mesh name in vehicle-local coordinates. This fixes the former arbitrary-coordinate miss and animated-parent/world-coordinate error. Projection follows surface normals. Livery uses model-space mapping instead of stretching unrelated UV islands. Glass and mechanical surfaces retain original materials; roof stickers can still be placed on the panoramic roof.

## Library
Military: Woodland M81-inspired, Desert Patrol, Digital Tactical.
Car racing: Heritage Endurance, GT Motorsport, Rally Works.
Bike racing: Rosso Corse, Factory Blue, Apex Fluoro.
Eight studio-authored sticker images: ZAN Racing, numbers 27 and 67, Motorsport Division, Indonesian flag, Military Star, Tow Arrow, Speed Club.

These are studio interpretations, not official team replicas. Visual references consulted:
- https://www.ducati.com/us/en/racing/motogp/ducati-lenovo-team-bike-desmosedici-gp
- https://downloads.ctfassets.net/x7j9qwvpvr5s/6aRtJYRw1CjLSdirkYZJPj/e37e286fac7312c776af9243af8e1d2c/Ducati_959_Panigale_US_Eng_MR.pdf
- https://newsroom.porsche.com/pdf/3e4fd600-f74b-4bc2-9154-dfb5b6212db0?print=

## Validation
From repository root:

    node prototypes/livery-studio/scripts/verify-placement.mjs
    node node_modules/typescript/bin/tsc --noEmit --strict -p prototypes/livery-studio

Passed: 29 panels, 145 combinations of position/rotation/size, 29 free-position surface anchors, 8 sticker files. The integration check loads both original GLBs and executes actual raycasts and DecalGeometry. It deliberately translates the parent by -6 to catch the original regression and asserts finite, local-space geometry.
Strict TypeScript passed. HTTP 200 confirmed for homepage, all eight stickers and both models.
Visual browser interaction QA is unverified: browser host unavailable; native control stopped because the tool could not confidently confirm the browser URL. No substitute automation was used.

## Limits
Data persists in versioned localStorage for this browser/origin. Original uploaded images migrate to the new library. No authentication, database or order/WhatsApp submission. Upload max 2 MB each, subject to total browser quota. Large stickers on small or strongly curved surfaces can clip. Preview PNG is a visual reference; print-ready production requires vehicle-specific preparation. Original model credit and license files are retained.
