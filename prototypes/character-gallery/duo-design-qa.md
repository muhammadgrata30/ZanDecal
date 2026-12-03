# Two Forms / design and motion QA

Scope: five two-photograph gallery studies at `/duo.html`, defaulting to Aperture. The current root and `/edition.html` redirect to this version while preserving query strings. Edition I and Edition II remain available for comparison.

## Research integrity

Four new primary Awwwards showcase pages were fetched and inspected. Their page titles explicitly include SOTD: Brandon Yasin, White Desert, Noho, Boc.Studio. Evidence is saved in `research-v3/verified-sotd.json` and the original HTML/showcase files. None of the former Forge, ESR, Aaron Brimhall, Spyker or Cartier references grounds these new studies. The research page explicitly distinguishes the noncommercial Noho concept and excludes Nominee/Honorable Mention candidates from SOTD claims.

## Photographic sources

Exactly two vehicle source URLs are used in the gallery, archive and viewer: `/assets/duo/bugatti-white-blue.jpg` and `/assets/duo/ktm-990-rc-r-orange.png`. Bugatti is a white Chiron with blue accents, sourced from Motor1's Auto Seredin listing article. KTM is the orange, fully faired 990 RC R, sourced from KTM's official model page. Both were opened and visually inspected before use.

No old Ferrari/Raptor/Super Duke/Yamaha, workflow photo, or sample film appears in this version. Source credits and a clear distinction from ZAN client work appear in the viewer and research page.

## Comparisons and fixes

Five independent generated visual targets were compared with rendered desktop captures in combined images `artifacts/gallery-duo/compare-1.png` through `compare-5.png`. Start/second-chapter states were also inspected at desktop 1440 x 1024 and mobile 390 x 844. Aperture mid-transition captures at progress 0.46, 0.55 and 0.70 were inspected.

- P2 typography: replaced the heavy fallback Aperture headline with locally served Barlow Condensed 300. Fonts, wrapping, tracking and optical hierarchy were inspected alongside Geist, Mono and Cormorant.
- P2 spacing: Aperture's large heading initially collided with the small chapter index. Desktop image/caption spacing was corrected and geometric checks assert clearance from both the photo and navigation.
- P2 framing: the source Bugatti photograph has large white margins. Mobile frames were adjusted to better fill their space without cutting the vehicle. Viewer always shows the complete original photo.
- P2 composition: Object Studies moves its desktop caption down as image prominence swaps, keeping the caption away from the shrinking photo.
- P2 source fidelity: Chromatic's blue caption strip was added below the image field, with dark text on orange for the KTM chapter. It is never placed across the vehicle.
- Motion: Aperture leaves travel half the frame width, so the visible opening lasts for the full planned transition. Midpoint captures confirm a continuous central reveal into the orange KTM image.

Colors: distinct paper, ice blue, stone, graphite/cobalt/orange and warm object-study surfaces were reviewed. Actual photos and library icons are used; there are no fabricated vehicle illustrations or client-history claims.

Accepted adaptations / P3: the preview navigation adds 48px. The flat horizontal Cover Pair intentionally omits the generated concept's literal physical-book rendering. Supplementary thumbnails in the initial concept are replaced by scroll-linked access to the second photo. Actual source photographs have different margins and crops from the illustrative concepts. No extra client media is invented to match a visual target.

## Browser verification

`verify-duo.cjs` passed 10 desktop/mobile cases. It asserts the exact two photo URLs, no horizontal overflow, correct second chapter, two-photo viewer navigation, modal close/resume, archive with exactly two items, return to the gallery, reverse scroll and no JavaScript page errors. Reduced-motion fallback passed.

Additional checks: mouse-wheel easing remained incremental (19px at the early sample, 450px after the next sample for a 650px wheel event); Aperture title clearance passed desktop/mobile; Chromatic caption state and responsive captures passed. Latest targeted mid-transition screenshots were reviewed after correcting shutter travel.

Evidence: `artifacts/gallery-duo/report.json`, screenshots, combined comparisons and `aperture-*.png`. All relevant preview assets and pages returned HTTP 200. No unresolved P0/P1/P2 findings.

final result: passed

## Update opsi 4 dan 5
- Opsi 4: Ducati Desmosedici GP26, foto resmi 1920x1080 menghadap kiri; tanpa membalik logo. Sumber: https://www.ducati.com/ww/en/racing/motogp/ducati-lenovo-team-bike-desmosedici-gp
- Latar Bugatti mengikuti pilihan light (#f5f3ef) / dark (#17141d), disimpan dengan kunci zan-decal-theme. Bab Ducati memakai biru proyek #8fd3f4.
- Opsi 5: KTM tidak terlihat dan tidak bisa difokuskan saat awal; masuk dari kanan, kembali tersembunyi saat scroll balik.
- Khusus kedua opsi: lintasan scroll 520vh desktop / 490vh mobile; Lenis duration 2.4, wheelMultiplier 0.58; GSAP scrub 0.7.
- Verifikasi Playwright: 10 kombinasi opsi/viewport lulus; uji tambahan tema pada awal/tengah scroll, KTM muncul/hilang, Lenis, dan reduced motion lulus. Screenshot desktop/mobile ditinjau.
- Jalankan ulang: node prototypes/character-gallery/verify-duo.cjs dan node prototypes/character-gallery/verify-duo-update.cjs.
