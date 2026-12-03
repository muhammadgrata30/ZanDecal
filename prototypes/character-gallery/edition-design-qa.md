# Edition II / design and motion QA

Scope: three refined studies and two new studies, served at `/edition.html`. Root preview now opens Edition II; the original five studies remain at `/luxury.html`.

## Visual comparisons

Compared Edition I and Edition II at 1440 x 1024 for Nero, Swiss and Journal. Compared the new Burgundy Monograph and Silver Index against their generated source mockups at matching desktop proportions. Combined inputs are saved as `artifacts/gallery-edition-ii/compare-1.png` through `compare-5.png`. Initial and mid-scroll captures for all five studies were also inspected at 390 x 844.

Typography, wrapping and hierarchy: Nero retains fine Cormorant headings and now uses serif project captions. Swiss enlarges the project name and gives metadata more breathing room. Journal retains condensed type with more space between photographs. Monograph uses a serif spread; Index uses thin grotesk headings and continuous rules. Fixed missing spacing in the mobile Monograph title and increased Index vehicle-label size.

Layout and rhythm: refined photo margins and captions preserve the source subjects. New Monograph has a description column, primary photo, narrow detail crop and folio. Index uses spatially continuous expanding rows. Its active row and remaining rows fit the viewport after a live desktop-to-mobile resize.

Color and imagery: five separate palettes remain readable. Monograph uses oxblood/paper and Index cold silver/ink. Existing photographs and library icons are reused. The narrow detail image is a crop of the main photograph, not another historical document. No decorative gradient, glow, fake gold or fabricated client documentation.

Accepted P3 adaptations: source mockups use different car crops and less project description text. Preview navigation adds 48px to the frame. Monograph uses a smaller folio and more surrounding space; Index retains both the project-index heading and album title for orientation. Mobile preserves complete landscape subjects with more negative space.

## Motion

Lenis 1.3.27 is locally served. A single GSAP ticker drives Lenis and ScrollTrigger. Duration is 1.85 seconds, wheel multiplier 0.78, with a short 0.28-second GSAP scrub. Native touch is retained. The journey is lengthened to 660vh desktop / 610vh mobile. Animation timelines use longer holds and transitions rather than simply applying a slow fade everywhere.

Nero lifts photographic sheets; Swiss masks image arrivals and offsets metadata motion; Journal moves in deliberate horizontal stages; Monograph wipes between spreads; Index folds the previous row while opening the next.

Reduced-motion users receive native scroll and static layouts. The live preference change was tested in both directions. Dialogs stop background Lenis scrolling and restart it on close. Contexts, ticker callbacks and resize handlers are managed to avoid duplicate animation loops.

## Verification

- `verify-edition.cjs`: 10 passing browser cases, all five studies at desktop/mobile. Checks image loading, no horizontal overflow, Lenis active, scroll-linked project, album photo/process/video, archive return, reverse scroll, and no page errors. Reduced-motion fallback passed.
- `verify-smooth.cjs`: 5 passing wheel-input cases. A 650px wheel input produces a partial early position (115-147px) and continues to 451-458px after the next sampling interval, demonstrating easing. Modal background lock and smooth chapter navigation passed for every study.
- Live viewport resize: Index rows total 586px inside a 586px window after resizing from desktop to mobile. Live reduced-motion toggling disables and re-enables Lenis correctly.
- JavaScript syntax and local HTTP asset checks passed.

Evidence is in `artifacts/gallery-edition-ii/report.json`, `smooth-report.json`, and the screenshots. No unresolved P0/P1/P2 findings.

final result: passed
