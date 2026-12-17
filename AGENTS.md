# AGENTS.md - Luxstay (Villa Booking SPA)

Proyek akhir Front-end Web Development (TI253307). Website SPA booking villa,
HTML + CSS + JavaScript native, di-deploy lewat GitHub Pages + GitHub Actions.
**Batas akhir: 5 Januari 2027, 23.59 WITA (= 15.59 UTC).** Dinilai dari branch `main`.

## Cara kerja agent (opencode)
- Skill ada di `.opencode/skills/<nama>/SKILL.md`. Muat lewat tool `skill`, mis. `skill({ name: "spa-routing-components" })`.
- Sebelum mulai satu task, baca task-nya di `TASKS.md`, lalu MUAT skill yang disebut di judul fasenya.
  Jangan menebak aturan, ikuti isi skill.
- Kerjakan SATU task per sesi, lalu jalankan "Aturan penutup task" di bawah dan berhenti.

## Pembagian peran
- **A**: setup, router, state, komponen inti, logika booking, desain baseline (asal jalan).
- **B**: desain final (CSS), plus komponen JS `Gallery`, `Modal`, `Toast`, halaman kontak.
- **C**: isi `data/villas.json` dan gambar, plus fitur favorit dan riwayat pesanan.
Lihat `TASKS.md` untuk detail. Siapa pun yang membuka sesi, kerjakan hanya task milik orang itu.
Jangan mengubah file milik peran lain tanpa lewat PR dan koordinasi. Setelah handoff 25 Des,
`css/styles.css` hanya diedit oleh B, dan struktur data hanya diubah dengan persetujuan A.

## Aturan keras (dari instruksi dosen, jangan dilanggar)
- TANPA framework (React/Vue dll). Komponen dan routing dibuat sendiri.
- Satu `index.html` saja. Hash routing (`#/villa`), BUKAN history API.
- Minimal 5 halaman + halaman 404. Back/forward browser harus jalan.
- Minimal 3 komponen reusable (fungsi JS yang return elemen), tiap komponen dipakai >1 kali.
- Data dummy di `data/*.json`, diambil dengan `fetch()` + `async/await`. Tidak ada backend.
- State di object/array, dipersist ke Local Storage (tahan refresh).
- Minimal 1 form dengan validasi sisi klien dan pesan error jelas.
- CSS sendiri (Flexbox + Grid, media query <= 576px, minimal 1 animasi/transition).
  Bootstrap boleh, tapi Flexbox/Grid/media query/animasi tetap ditulis sendiri.
- Library boleh via CDN: Leaflet (peta), SweetAlert2 (notifikasi), Chart.js. Sebutkan di README.
- HTML semantik (header, nav, main, section/article, footer), semua `<img>` punya `alt`,
  semua `<input>` punya `<label>`.
- Console browser harus bersih dari error.
- Path RELATIF, nama file media huruf kecil + tanda hubung (`villa-ubud-1.jpg`).
  GitHub Pages case-sensitive.
- Uji lewat Live Server / GitHub Pages, JANGAN `file://` (fetch JSON gagal).

## Struktur folder
```
luxstay/
├── index.html
├── README.md
├── css/styles.css
├── js/
│   ├── app.js          # init, load data, mount router
│   ├── router.js       # hash routing + params + 404
│   ├── state.js        # state + Local Storage + subscribe
│   ├── utils.js        # formatRupiah, tanggal, escape, dll
│   ├── bookingLogic.js # hitung malam/harga, validasi tanggal
│   ├── components/     # Navbar.js, Footer.js, VillaCard.js, FormBooking.js, Gallery.js, Modal.js, Toast.js
│   └── pages/          # home.js, villas.js, villa-detail.js, booking.js, my-bookings.js, favorites.js, contact.js, not-found.js
├── data/               # villas.json, testimoni.json
├── media/              # gambar villa (huruf kecil, tanda hubung)
├── docs/               # ai-log.md, catatan laporan
└── .github/workflows/deploy.yml
```

## Rute
| Hash | Halaman | Keterangan |
|---|---|---|
| `#/` | home | hero, villa unggulan, pencarian cepat |
| `#/villa` | villas | daftar + filter/search/sort |
| `#/villa/:id` | villa-detail | galeri, fasilitas, peta, tombol booking |
| `#/booking/:id` | booking | form + ringkasan harga live |
| `#/favorit` | favorites | wishlist |
| `#/pesanan` | my-bookings | riwayat booking + batalkan |
| `#/kontak` | contact | form validasi, tersimpan |
| lainnya | not-found | halaman 404 |

## Skema data (`data/villas.json`)
```json
{
  "id": "v01", "nama": "Villa Senja Ubud", "kota": "Ubud", "area": "Bali",
  "kategori": "pegunungan", "hargaPerMalam": 1850000, "kapasitas": 6,
  "kamarTidur": 3, "kamarMandi": 3, "minMalam": 1, "rating": 4.8,
  "fasilitas": ["kolam renang", "wifi", "dapur", "ac", "sarapan"],
  "lat": -8.5069, "lng": 115.2625,
  "gambar": ["media/villa-ubud-1.jpg", "media/villa-ubud-2.jpg"],
  "altGambar": ["Kolam renang Villa Senja Ubud", "Ruang tamu terbuka"],
  "deskripsi": "..."
}
```
Buat 8-10 villa dummy (variasi kota, kategori pantai/pegunungan/kota, harga, kapasitas).

## State (`state.js`, key Local Storage: `luxstay:v1`)
```js
{ favorites: ["v01"], bookings: [{id, villaId, checkIn, checkOut, tamu, nama, email, telepon, malam, total, status, dibuatPada}],
  filters: {q, kota, kategori, hargaMax, kapasitas, fasilitas: [], sort}, draftBooking: {...} }
```

## Konvensi kode
- ES modules (`<script type="module" src="js/app.js">`), satu file per komponen/halaman.
- Komponen = fungsi yang return `HTMLElement`. Pakai `textContent` untuk data, jangan `innerHTML` dengan data mentah.
- Nama deskriptif (`hitungTotalHarga`, bukan `calc2`). Komentar seperlunya, bahasa Indonesia.
- Teks UI bahasa Indonesia, tombol berupa kata kerja ("Pesan sekarang", "Simpan ke favorit").
- Mata uang: `Intl.NumberFormat("id-ID", {style:"currency", currency:"IDR", maximumFractionDigits:0})`.

## Aturan Git (dinilai per anggota)
- Minimal 10 commit per kelompok, minimal 3 commit per anggota, di hari berbeda.
- Commit dari akun GitHub masing-masing. Pesan deskriptif: `feat: tambah komponen VillaCard`,
  `fix: validasi tanggal check-out`. Dilarang: `update`, `asdf`.
- Kerja di branch fitur (`feat/favorit`), merge lewat Pull Request, minta anggota lain review.
- `main` hanya berisi kode yang jalan. Setiap anggota minimal 1x PR.
- Jangan satu commit raksasa. Commit kecil dan bertahap.

## Aturan pakai AI (WAJIB dibaca, nilai kalian bergantung di sini)
- AI boleh untuk semua hal, tapi **setiap anggota harus bisa menjelaskan dan mengubah kodenya tanpa AI**
  saat presentasi (7 Jan). Pertanyaan diacak, bisa ke bagian yang bukan kalian kerjakan.
- Baca, jalankan, dan uji semua kode hasil AI sebelum di-commit. Bug AI = tanggung jawab kelompok.
- Agent bekerja SATU task per sesi, lalu berhenti dan menjelaskan: file apa yang dibuat, kenapa,
  dan 2-3 pertanyaan latihan ("kalau dosen tanya X, jawabannya?").
- Catat penggunaan AI yang penting di `docs/ai-log.md` (lihat "Aturan penutup task" di bawah).
- Jangan masukkan password/token/data pribadi asli ke AI maupun repo. Data dummy saja.

## Definition of Done (per task)
Jalan di Live Server, Console bersih, responsif di 375px dan desktop, di-commit dengan pesan jelas,
task dicentang di `TASKS.md`.

## Aturan penutup task (wajib di akhir SETIAP task)
Setelah task selesai, agent TIDAK menulis ke `docs/ai-log.md` sendiri. Agent hanya menampilkan di chat:

1. **Ringkasan**: file yang dibuat/diubah dan alasannya (maks 5 baris).
2. **Draft baris log AI** dalam format tabel, siap ditempel manusia:
   `| No | Tanggal | Anggota | Tool AI | Bagian / fitur | Ringkasan prompt | Hasil yang dipakai dan perubahan oleh kelompok |`
   - Kolom Anggota dan kolom "perubahan oleh kelompok" diisi `[ISI MANUAL]`. Agent tidak boleh mengarang
     perubahan yang belum dilakukan manusia.
   - Hanya buat draft bila task memengaruhi fitur, struktur kode, atau desain. Task sepele (typo, rename) tidak perlu.
3. **Catatan kemungkinan bug/risiko** pada kode yang baru dibuat (untuk bahan refleksi nomor 3).
4. **2-3 pertanyaan latihan** seperti yang mungkin ditanyakan dosen, mis. "Jelaskan apa yang terjadi saat
   hash berubah dari `#/villa` ke `#/villa/v01`." Jawaban TIDAK diberikan kecuali diminta.
5. **Pengingat commit**: sarankan pesan commit deskriptif dan ingatkan commit dari akun anggota yang mengerjakan.

Tugas manusia setelah itu: jalankan dan uji kodenya, isi `[ISI MANUAL]` dengan kata-kata sendiri
(termasuk bug yang ditemukan dan bagian yang ditulis ulang), tempel ke `docs/ai-log.md`, lalu commit.
Log itu bagian dari pernyataan integritas yang ditandatangani, jadi isinya harus sesuai kenyataan.
