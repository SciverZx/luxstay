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
Lihat `TASKS.md` untuk detail.
Peran orang yang membuka sesi dibaca dari file lokal `anggota.local.md` (field `peran`). Kerjakan hanya task
milik peran itu. Kalau file tidak ada atau field kosong, jangan menebak: minta manusia membuat file itu dari
`anggota.local.example.md`.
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

## Verifikasi dan centang task (dikerjakan agent)
Agent menguji pekerjaannya sendiri sebelum menutup task, lalu mencentang bila aman.

1. **Jalankan pengecekan otomatis yang relevan** lewat terminal, dan laporkan tiap hasilnya (perintah + lulus/gagal):
   - File JSON valid (mis. `node -e "JSON.parse(require('fs').readFileSync('data/villas.json','utf8'))"`).
   - Semua path gambar/file yang direferensikan benar-benar ada, huruf besar-kecil cocok (GitHub Pages case-sensitive).
   - Sintaks file JS valid (mis. `node --check`, sesuaikan untuk ES modules).
   - Jalankan server lokal (`python -m http.server`) dan `curl -I` ke `index.html`, CSS, JS, dan JSON: semua harus 200.
   - Kalau browser headless (mis. Playwright) tersedia: buka halaman dan pastikan tidak ada error Console.
     Kalau tidak tersedia, tulis jujur "Console belum diverifikasi".
2. **Semua lulus -> centang** task itu di `TASKS.md`. Di laporan, pisahkan jelas: apa yang SUDAH terverifikasi
   dan apa yang BELUM (tampilan visual, Console bila tanpa browser headless).
3. **Ada yang gagal -> JANGAN centang.** Laporkan error dan dugaan penyebab. Perbaiki sendiri bila sederhana dan
   masih dalam lingkup task, lalu tes ulang (maks 2 percobaan). Kalau masih gagal, berhenti dan serahkan ke manusia.
4. Jangan mencentang task milik peran lain, dan jangan mencentang task yang sebagian pekerjaannya manual
   (mis. membuat repo, menambah collaborator) sebelum manusia menyatakan sudah selesai.
5. Centang dari agent bukan pengganti membaca kode. Manusia tetap membaca `git diff` sebelum commit dan
   memutuskan commit-nya.

## Aturan penutup task (wajib di akhir SETIAP task)
Setelah task selesai, agent MENULIS baris log langsung ke `docs/ai-log.md` (tambah di akhir tabel) dan menampilkan di chat:

1. **Ringkasan**: file yang dibuat/diubah dan alasannya (maks 5 baris), plus hasil verifikasi (lihat bagian di atas).
2. **Baris log AI**, ditulis agent ke `docs/ai-log.md` dengan kolom:
   `| No | Tanggal | Anggota | Tool AI | Bagian / fitur | Ringkasan prompt | Hasil yang dipakai dan perubahan oleh kelompok |`
   - No: lanjut dari nomor terakhir. Tanggal: hari ini. Anggota: field `github_username` dari `anggota.local.md`
     (baca langsung lewat path-nya, bukan lewat pencarian, karena file ini di-gitignore). Kalau file tidak ada,
     JANGAN menebak dan jangan memakai nama lain: minta manusia membuatnya dulu.
     Tool AI: nama tool dan model yang dipakai bila diketahui.
   - Ringkasan prompt: ringkas prompt yang diberikan manusia di sesi itu.
   - Hasil yang dipakai dan perubahan: isi dari FAKTA yang bisa agent lihat, yaitu apa yang dihasilkan,
     bug yang ditemukan tes otomatis dan diperbaiki agent, dan perubahan manual manusia yang terdeteksi lewat
     `git status` / `git diff` pada file task itu. Jangan mengarang. Kalau tidak ada perubahan manusia yang
     terdeteksi, tulis: "Dipakai apa adanya, belum ada perubahan manual dari anggota."
   - Hanya untuk penggunaan yang penting (memengaruhi fitur, struktur kode, atau desain). Task sepele
     (typo, rename) tidak perlu dicatat.
   - Kalau manusia mengedit sesudah sesi, ia bisa minta: "update log task Tx dengan perubahan saya".
     Agent membaca `git diff` lalu melengkapi kolom itu.
3. **Catatan kemungkinan bug/risiko** pada kode yang baru dibuat (untuk bahan refleksi nomor 3).
4. **2-3 pertanyaan latihan** seperti yang mungkin ditanyakan dosen, mis. "Jelaskan apa yang terjadi saat
   hash berubah dari `#/villa` ke `#/villa/v01`." Jawaban TIDAK diberikan kecuali diminta.
5. **Pengingat commit**: sarankan pesan commit deskriptif dan ingatkan commit dari akun anggota yang mengerjakan.

Tugas manusia setelah itu: baca baris log sekali (10 detik) dan koreksi kalau tidak sesuai kenyataan, lalu commit.
Log itu bagian dari pernyataan integritas yang ditandatangani, jadi isinya harus benar. Agent hanya bisa menulis
apa yang ia lihat, jadi perubahan yang kamu buat di luar sesi harus kamu tambahkan atau minta agent mengeceknya.

## File identitas lokal (`anggota.local.md`)
- Isinya hanya `github_username` dan `peran`. Beda untuk tiap anggota, ada di `.gitignore`, TIDAK boleh di-commit.
- Template yang ikut di-commit: `anggota.local.example.md`.
- Jangan menulis nama asli, NIM, email, atau data pribadi lain di file itu, karena dibaca tool AI.
- Kalau `git status` menampilkan `anggota.local.md` sebagai file baru (untracked), JANGAN di-add. Hentikan dan
  ingatkan manusia untuk mengecek `.gitignore`.