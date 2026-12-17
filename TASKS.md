# TASKS - Luxstay

Aturan kerja: SATU task per sesi, urut dari atas per orang. Baca `AGENTS.md` dan MUAT skill yang disebut
di judul fase. Centang task setelah jalan di Live Server dan Console bersih.

## Pembagian peran
| Tag | Peran | Fokus |
|---|---|---|
| **[A]** | Setup dan inti | Repo, deploy, router, state, komponen inti, logika booking, desain baseline (asal jalan) |
| **[B]** | Finishing desain + JS antarmuka | Arah visual, CSS final, responsif, animasi, aksesibilitas, plus komponen JS Gallery, Modal, Toast, halaman kontak |
| **[C]** | Data + fitur berbasis state | Mengisi `data/villas.json` dan gambar, plus fitur favorit dan riwayat pesanan |

Catatan penting dosen: SETIAP anggota wajib menulis kode JavaScript dan akan ditanya soal routing, komponen,
dan state. Makanya B dan C punya task JS sendiri di bawah, bukan cuma CSS atau data.

## Jadwal kasar (hari ini 17 Des 2026, deadline 5 Jan 2027)
| Tanggal | A | B | C |
|---|---|---|---|
| 17-19 Des | Setup, deploy hijau, skema data, CSS baseline | Design brief | Isi villa dan gambar (bertahap) |
| 20-24 Des | Router, state, komponen inti, halaman utama (desain asal jalan) | Lanjut brief, siapkan prototipe | Lanjut isi data |
| **25 Des** | **Handoff**: merge baseline ke `main`, sesi walkthrough 45 menit untuk B dan C | Mulai dari sini | Mulai dari sini |
| 25 Des-1 Jan | Booking, detail villa, perbaikan bug | Desain final + Gallery, Modal, Toast, kontak | Favorit, riwayat pesanan |
| 2-3 Jan | Uji, dokumentasi | Uji responsif | Cek data, dokumentasi |
| **4 Jan** | **FREEZE fitur. Hanya perbaikan bug dan dokumen.** | | |
| 5 Jan | Cek final: Actions hijau, Pages di incognito, README benar | | |

Setelah handoff 25 Des, A berhenti mengedit `css/styles.css` (B yang pegang) supaya tidak bentrok.

## Fase 0 - Setup (skill: github-workflow-pages)
- [X] T0.1 [A] Buat repo publik `luxstay-spa`, tambah semua anggota sebagai collaborator, struktur folder,
      `index.html` semantik, README awal.
- [X] T0.2 [A] Pasang `.github/workflows/deploy.yml`, Settings > Pages > Source: GitHub Actions,
      pastikan run hijau dan URL Pages terbuka. Salin URL ke README dan About repo.
- [X] T0.3 [A] Buat `data/villas.json` berisi 2 villa contoh sesuai skema (termasuk `altGambar`), siapkan folder
      `media/`, dan pastikan `docs/panduan-data.md` bisa dipakai C. Commit, lalu kabari C.
- [X] T0.4 [A] CSS baseline minimal (reset, container, grid kartu, form sederhana, navbar polos), cukup agar
      halaman terbaca dan berfungsi. Tandai `/* === BASELINE (akan diganti B) === */`.
- [ ] T0.5 [B] Tulis `docs/design-brief.md`: arah visual (suasana, palet 4-6 warna, font, konsep hero, referensi)
      dan sketsa tata letak halaman utama. Commit di branch `docs/design-brief`. (skill: responsive-css-luxstay)
- [ ] T0.6 [C] Isi `data/villas.json` menjadi 8-10 villa dan tambah gambar di `media/` mengikuti
      `docs/panduan-data.md`. Kerjakan bertahap, per 2-3 villa per commit, di hari berbeda.

## Fase 1 - Inti SPA (skill: spa-routing-components, state-localstorage) - semua [A]
- [X] T1.1 [A] `router.js`: hash routing, parameter (`#/villa/:id`), halaman 404, back/forward jalan.
- [X] T1.2 [A] `app.js`: load data (`fetch` + `async/await`), mount router ke `<main id="app">`, nav aktif,
      loading dan error state saat fetch.
- [ ] T1.3 [A] `state.js`: state object, `getState/setState/subscribe`, persist Local Storage (try/catch, versi key).
- [ ] T1.4 [A] Komponen `Navbar()` (badge jumlah favorit, one-way binding) dan `Footer()`.
- [ ] T1.5 [A] `utils.js` (`formatRupiah`, `formatTanggal`, helper `h()`) dan komponen `VillaCard(villa)`.
- [ ] T1.6 [A] Halaman `home.js`: hero sederhana, villa unggulan memakai `VillaCard`, pencarian cepat.

## Fase 2 - Fitur (skill: villa-booking-logic)
Kerjakan sesudah handoff 25 Des untuk B dan C. Bagian A boleh mulai lebih awal.

**[A] Inti booking**
- [ ] T2.1 [A] `villas.js`: daftar + pencarian dan filter (kota, kategori, harga maks, kapasitas, fasilitas) + sort.
      Two-way binding, filter diingat di Local Storage.
- [ ] T2.2 [A] `villa-detail.js`: gambar, fasilitas, deskripsi, peta Leaflet, tombol "Pesan sekarang"
      (galeri sementara berupa gambar biasa, nanti diganti `Gallery` dari B).
- [ ] T2.3 [A] `bookingLogic.js`: hitung malam, subtotal, biaya layanan, pajak, total; validasi tanggal dan tamu.
- [ ] T2.4 [A] Komponen `FormBooking(villa)`: validasi lengkap + ringkasan harga live (two-way).
- [ ] T2.5 [A] `booking.js`: pakai `FormBooking`, simpan ke `state.bookings`, draft form diingat saat refresh,
      lalu arahkan ke `#/pesanan`. Konfirmasi sementara sederhana, nanti pakai `Modal` dari B.

**[B] Komponen JS antarmuka + desain**
- [ ] T2.6 [B] Komponen `Gallery(images)`: slider (prev/next, keyboard, thumbnail). Setelah jadi, pasang di
      `villa-detail.js` lewat PR dan koordinasi dengan A.
- [ ] T2.7 [B] Komponen `Modal()` dan `Toast()`: fokus terkunci, Esc menutup, `role="dialog"`. Dipakai di booking,
      batal pesanan, favorit.
- [ ] T2.8 [B] `contact.js` (form kontak dengan validasi, pesan tersimpan di Local Storage) dan `not-found.js`.

**[C] Fitur berbasis state**
- [ ] T2.9 [C] Favorit: tombol hati di `VillaCard`, simpan ke state, badge Navbar ter-update (one-way),
      halaman `favorites.js`.
- [ ] T2.10 [C] `my-bookings.js`: riwayat booking, status, tombol batalkan (konfirmasi pakai `Modal` dari B).
- [ ] T2.11 [C] Empty state dan error state di semua daftar (belum ada favorit, belum ada pesanan, data gagal
      dimuat), dengan teks yang menjelaskan langkah selanjutnya.
- [ ] T2.12 OPSIONAL: cek ketersediaan tanggal dari data dummy, Chart.js, testimoni.

## Fase 3 - Desain final (skill: responsive-css-luxstay) - semua [B]
- [ ] T3.1 [B] Terapkan design brief: token, tipografi, hero, tampilan kartu dan halaman. Ganti seluruh bagian BASELINE.
- [ ] T3.2 [B] Responsif semua halaman: <= 576px, tablet, desktop. Navbar mobile, grid kartu, form.
- [ ] T3.3 [B] Animasi/transition yang bermakna dan menghormati `prefers-reduced-motion`.
- [ ] T3.4 [B] Aksesibilitas: focus terlihat, kontras, skip link, `alt` gambar, `label` input, aria pada modal.
- [ ] T3.5 [B] Polish gambar: rasio seragam (`aspect-ratio`, `object-fit`), lazy loading.

## Fase 4 - Kualitas dan dokumentasi (skill: docs-and-ai-log, github-workflow-pages)
- [ ] T4.1 [A] Sesi walkthrough 45 menit: A menjelaskan router, komponen, dan state ke B dan C. Setelah itu
      B dan C ganti peran menjelaskan balik sebagian ke A. Latihan agar semua bisa menjawab dosen.
- [ ] T4.2 [semua] Uji skenario (tabel di laporan) + uji responsif 375/768/1280. Console bersih.
- [ ] T4.3 [C] Audit data: JSON valid, id unik, semua gambar termuat di Pages, ukuran gambar wajar, kredit gambar
      tercatat di README.
- [ ] T4.4 [semua] Cek path case-sensitive dan buka Pages di incognito.
- [ ] T4.5 [semua] Cek kontribusi Git: tiap anggota >= 3 commit di hari berbeda dan >= 1 PR merged.
- [ ] T4.6 [semua] README lengkap + screenshot desktop dan mobile (dikoordinasi A, dikerjakan bersama).
- [ ] T4.7 [semua] Laporan mini PDF + log AI + refleksi dan pernyataan integritas masing-masing.
- [ ] T4.8 [semua] Latihan presentasi (10 menit + demo dari Pages). Tiap anggota latihan menjelaskan router,
      komponen, dan state tanpa AI.
- [ ] T4.9 FREEZE 4 Jan. Final check 5 Jan sebelum 15.59 UTC.
