# Gallery Rail: tiga transisi

Preview /transitions.html?opsi=4&upgrade=3&transisi=1 (ubah transisi menjadi 2 atau 3).

1. Layered Slide: Bugatti bergeser ke kiri sambil sedikit mendekat; Ducati masuk dari kanan sambil membesar ke ukuran akhir. Offset waktu membuat kedalaman kedua kendaraan berbeda.
2. Focus Fade: Bugatti membesar dan memudar; Ducati muncul dari skala lebih kecil. Tanpa blur mahal atau bentuk mask geometris.
3. Vertical Flow: Bugatti naik keluar, Ducati masuk dari bawah, dengan easing dan opacity mengikuti scroll.

Komposisi, foto, headline, navigasi chapter, CTA arsip dan Lenis tetap dipakai. Versi Gallery Rail awal dipertahankan. Gerak reversibel dan reduced-motion menampilkan kedua foto tanpa animasi.

QA: verify-transitions.cjs, enam kombinasi 3 transisi x desktop/mobile, viewer, archive-return, reverse, console errors, reduced motion lulus. Tambahan chapter navigation ketiga transisi berakhir di Ducati dengan opacity 1 / transform identity dan Lenis wheelMultiplier 0.58. Screenshot tengah transisi ditinjau di artifacts/gallery-transitions.
