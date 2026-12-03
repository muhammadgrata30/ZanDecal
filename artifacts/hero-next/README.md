# ZAN hero motion studies

Preview: http://localhost:3000/hero-next?option=1 and ?option=2.
HTML entry: http://localhost:3000/design-preview/hero-next.html. This HTML entry embeds the local Next.js prototype and requires the dev server; it is not an offline export.

## New references

- Jesko Jets, Awwwards Site of the Day, 20 January 2026: https://www.awwwards.com/sites/jesko-jets. Adaptation: a strong moving object, large typography, and controlled visual hierarchy, using ZAN colours rather than the reference palette.
- Maserati MC20, MediaMonks case study published by the Webby Awards: https://www.webbyawards.com/crafted-with-code/maserati-mc20/. The creator interview documents 3D product exploration, interactive colour changes and an Awwwards SOTD. Adaptation: surface-led interaction and progressive reveal of material layers.

These references are absent from the prior local concepts examined (Lando Norris, Lusion, Longbow, Arqui9, Reown, Obys, Metalab, S-2K, Unseen Studio, KPR, Igloo and Rouser).

## Options

1. Slipstream Cut: production decal/squeegee renderer, headline and navbar retained; new airflow/contour field and background lettering. Includes the existing adaptive GPU quality and visibility controls.
2. Peel / Reveal: new procedural 3D vinyl geometry with a curled edge, registered livery print and three independently spaced material layers. New poster typography and simplified navigation.

## Performance

- New logo asset: 909,219-byte PNG reduced to 17,508-byte WebP, approximately 98% smaller. Original assets are untouched.
- New 3D scene: at most 30 fps on phones or low-core devices, 45 fps on desktops; DPR at most 1.15/1.5; lower geometry, anisotropy and texture size on phones. No external model, HDR, shadow map, postprocessing, or texture streaming.
- Background canvas: at most 24 fps, 16 paths on mobile, 26 on desktop; DPR at most 1/1.25.
- New renderers stop when paused, offscreen or document.hidden; reduced-motion gets a static composition. CSS transitions also respect reduced motion.
- WebGL and GPU resources are disposed on option changes/unmount.
- Renderer quality on the retained option is inherited from the production hero. It is not replaced or globally downgraded.

## Verification

Use scripts/verify-hero-next.cjs with Playwright installed or HERO_PLAYWRIGHT_PATH set to a compatible playwright-core package. The script captures desktop/mobile, tests both variations, pause/resume, replay, info and design switching, checks actual WebGL draws, checks offscreen suspension on the new scene, and checks reduced motion. Screenshots use software WebGL and simulated four-core/four-GB hardware; they do not establish real-device frame rates.

No production homepage or existing production components were edited for these mockups.
