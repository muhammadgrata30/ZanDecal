# Chromatic upgrades — opsi 4

Preview: http://localhost:4174/chromatic.html?opsi=4&upgrade=1 (ganti upgrade=2 atau 3).

1. Panel Shift: komposisi editorial dua kolom; panel Bugatti bergeser keluar dengan rotasi ringan, Ducati masuk dari kanan. Latar beralih ke biru proyek.
2. Iris Reveal: judul panorama, bingkai studio melengkung, Ducati tersingkap melalui mask lingkaran. Versi ponsel mempertahankan subjek utuh.
3. Gallery Rail: judul di kiri dan foto sebagai rel horizontal di kanan; kedua foto bergerak sebagai satu strip.

Font dipakai langsung dari aset proyek: Archivo Condensed 900 untuk judul, Chivo 400/600 untuk isi dan kontrol, Geist Mono untuk metadata. Bugatti dan Ducati studio putih tetap sama. Opsi 4 awal tersedia dan memiliki tautan ke upgrade.

Lenis + ScrollTrigger, 560vh desktop / 510vh mobile, scroll reversibel. Tidak ada perubahan produksi atau deployment.

QA: verify-chromatic.cjs memeriksa 3 variasi x desktop/mobile, font, overflow, chapter, viewer, arsip dan kembali ke galeri, reverse, console errors, dan reduced motion. Seluruhnya lulus. Tambahan tema saat di tengah scroll dan viewport 1280x720 lulus. Screenshot ada di artifacts/chromatic-upgrades.

## Gallery Rail refinement
- Opsi 3 saja: kendaraan diperbesar, judul dua baris dengan entrance stagger dan parallax scroll, nama merek besar di belakang kendaraan berganti mengikuti timeline.
- Navigasi Bugatti Chiron / Ducati MotoGP berfungsi sebagai chapter jump dengan status aria-pressed. Foto tetap membuka viewer dan tombol arsip tetap mengembalikan ke galeri.
- Pointer parallax hanya mouse desktop, melalui CSS translate terpisah dari GSAP transform; reset saat pointer keluar. Reduced motion menonaktifkan efek.
- QA: enam kombinasi opsi/viewport lulus verify-chromatic.cjs, termasuk viewer, arsip, kembali, reverse, reduced motion dan tanpa pageerror. Chapter jump dari kedua viewport berhasil; screenshot rail-v2-* ditinjau.
