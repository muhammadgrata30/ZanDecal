# Gallery studies / design QA

Scope: five interactive visual studies at `/luxury.html`, isolated from the production Next.js app. Earlier concepts remain at `/legacy.html`.

Sources: five independently generated visual targets grounded in inspected Awwwards showcase images for Forge Automotive, ESR Bespoke, Aaron Brimhall, Spyker Cars, and Cartier. Sources and credits are available at `/references.html`. Scroll choreography is an original interpretation for ZAN.

Source mockups and browser captures were composited and visually compared together in `artifacts/gallery-studies/compare-1.png` through `compare-5.png`. Captures use desktop 1440 x 1024 and mobile 390 x 844, including initial and mid-scroll states.

Fixed findings:

- P1: archive return originally restored the lower invitation area; it now returns inside the final gallery chapter and its stage position is asserted.
- P2: Swiss and Pearl photo scaling cropped the vehicle silhouette. Frames now follow the source aspect ratio and use less image scaling. Mobile contains the landscape image to preserve the subject.
- P2: initial captures could precede asynchronous image painting. Verification now waits for image decoding and two animation frames and checks natural dimensions.
- P2: Nero serif was too heavy; locally served Cormorant 300 now matches the fine serif direction.
- P2: Pearl mobile detail overlapped the archive label; its size and position were adjusted and the revised capture inspected.

Fidelity surfaces reviewed:

- Typography: local Geist and Mono for structure, Cormorant for Nero/Pearl, condensed display type for Journal. Wrapping, hierarchy and optical weights checked on desktop/mobile.
- Spacing: distinct side index, catalogue columns, horizontal rail, photo/caption bands and offset detail composition remain visible. Sticky stages fit below the 48px study navigation.
- Colors: five independent palettes with no decorative glow or gradient UI; text contrast inspected.
- Imagery: existing ZAN photographs and icon library assets. Pearl detail is a crop of the same image, not an additional historical record. Subjects, masks and image sharpness inspected.
- Content: generated model-name errors corrected to existing ZAN metadata. Demo content is labelled in the album and reference makers are credited.

Accepted adaptations / P3: the study navigation is additional preview UI. Swiss omits extra decorative photo thumbnails; Tour uses one actual next-project thumbnail. Existing ZAN photographs replace generated vehicle assets, so their angles and framing differ. Mobile retains more empty space around landscape photos to preserve the full vehicle. These are functional studies, not replicas of the Awwwards sites.

Browser verification: user explicitly authorized Playwright. Ten cases passed across all five options on desktop and mobile: image loading, horizontal overflow, scroll-linked active project, album photo/process/video navigation, archive opening, return to the gallery stage, reverse scrolling, and no JavaScript page errors. Reduced-motion fallback passed. Report: `artifacts/gallery-studies/report.json`. Both ports 3000 and 4174 returned HTTP 200.

final result: passed
