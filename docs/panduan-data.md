# Panduan mengisi data villa (untuk [C])

Target: 8-10 villa di `data/villas.json`, lengkap dengan gambar di `media/`.

## 1. Sumber data dan gambar
- Nama villa, alamat detail, dan deskripsi: **karangan sendiri** (data dummy). Jangan menyalin teks dari situs
  lain dan jangan memakai nama bisnis asli.
- Gambar: pakai yang berlisensi bebas (Unsplash, Pexels, Pixabay) atau foto sendiri.
  **Jangan** mengambil foto dari Airbnb, tiket.com, Booking.com, atau situs villa komersial (hak cipta).
- Catat sumber dan nama fotografer di tabel "Kredit gambar" pada README.
- Variasikan: 3-4 kota/area, kategori `pantai`, `pegunungan`, `kota`, harga dari murah sampai mewah,
  kapasitas 2-12 tamu.

## 2. Skema satu villa
```json
{
  "id": "v01",
  "nama": "Villa Senja Ubud",
  "kota": "Ubud",
  "area": "Bali",
  "kategori": "pegunungan",
  "hargaPerMalam": 1850000,
  "kapasitas": 6,
  "kamarTidur": 3,
  "kamarMandi": 3,
  "minMalam": 1,
  "rating": 4.8,
  "fasilitas": ["kolam renang", "wifi", "dapur", "ac", "sarapan"],
  "lat": -8.5069,
  "lng": 115.2625,
  "gambar": ["media/villa-ubud-1.jpg", "media/villa-ubud-2.jpg", "media/villa-ubud-3.jpg"],
  "altGambar": ["Kolam renang Villa Senja Ubud", "Ruang tamu terbuka", "Kamar utama"],
  "deskripsi": "Dua sampai tiga kalimat yang menjelaskan suasana villa dan keunggulannya."
}
```

## 3. Aturan
- `id` unik (`v01`, `v02`, ...) dan **tidak diubah** setelah dipakai (dipakai di favorit dan booking).
- `hargaPerMalam` berupa angka, bukan teks (`1850000`, bukan `"1.850.000"`).
- `fasilitas` pakai kata huruf kecil yang konsisten (`wifi`, bukan `WiFi`/`wi-fi`), karena dipakai untuk filter.
- Setiap villa punya 3 gambar, dan `altGambar` jumlahnya sama dengan `gambar`.
- Nama file gambar: huruf kecil, tanda hubung, tanpa spasi (`villa-ubud-1.jpg`). GitHub Pages case-sensitive.
- Ukuran gambar: lebar sekitar 1200px, format `.jpg` atau `.webp`, usahakan di bawah 300 KB per file.
- Koordinat `lat`/`lng` bisa diambil dari Google Maps (klik kanan lokasi). Untuk data dummy, area umumnya cukup.

## 4. Cek sebelum commit
1. VS Code tidak menampilkan garis merah di `villas.json` (koma berlebih dan tanda kutip yang hilang paling sering salah).
2. Buka lewat Live Server dan pastikan semua gambar tampil.
3. Commit kecil dan sering, di hari berbeda: `feat: tambah data villa Ubud dan Canggu`.
4. Jangan edit struktur (nama field). Mau ubah atau tambah field, bicarakan dulu dengan A karena kode ikut berubah.
