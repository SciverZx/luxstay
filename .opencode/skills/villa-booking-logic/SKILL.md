---
name: villa-booking-logic
description: Logika booking villa Luxstay yaitu hitung malam dan total harga, validasi tanggal, tamu, email, telepon, dan pesan error. Gunakan saat mengerjakan bookingLogic.js, FormBooking, atau halaman booking.
---

## Hitung harga (`js/bookingLogic.js`)
- Parse tanggal `yyyy-mm-dd` sebagai UTC agar selisih hari akurat:
  `const d = (s) => Date.parse(s + "T00:00:00Z")`
- `malam = (d(checkOut) - d(checkIn)) / 86400000`
- `subtotal = malam * villa.hargaPerMalam`
- `biayaLayanan = Math.round(subtotal * 0.05)`, `pajak = Math.round(subtotal * 0.10)`
- `total = subtotal + biayaLayanan + pajak`
- Return object `{ malam, subtotal, biayaLayanan, pajak, total }`, tampilkan lewat `formatRupiah`.

## Aturan validasi (pesan error spesifik, bahasa Indonesia)
| Field | Aturan | Contoh pesan |
|---|---|---|
| Nama | wajib, min 3 huruf | "Nama lengkap wajib diisi (min. 3 huruf)." |
| Email | wajib, format valid | "Format email belum benar, contoh: nama@email.com." |
| Telepon | wajib, 9-14 digit, boleh diawali 08/+62 | "Nomor telepon harus 9-14 digit." |
| Check-in | wajib, tidak di masa lalu | "Check-in tidak boleh sebelum hari ini." |
| Check-out | wajib, setelah check-in, memenuhi `minMalam` | "Check-out harus setelah check-in." |
| Tamu | angka 1..`kapasitas` | "Maksimal 6 tamu untuk villa ini." |

## UI form
- Setiap `<input>` punya `<label for>`. Pesan error di elemen `aria-live="polite"` dekat field.
- Validasi saat `blur` + saat submit. Tombol kirim tidak menyembunyikan error, fokus pindah ke field error pertama.
- Ringkasan harga update langsung saat tanggal/tamu berubah. Bila tanggal belum valid, tampilkan "Pilih tanggal".
- Sukses -> simpan booking `{ id: "BK-" + Date.now(), status: "dikonfirmasi", ... }` ke state, hapus draft.

## Checklist
- [ ] Test manual: check-out <= check-in, tamu melebihi kapasitas, email salah, tanggal lampau
- [ ] Total benar untuk 1, 3, dan 7 malam (cek dengan kalkulator)
- [ ] Bisa jelaskan rumus total dan alasan parse UTC tanpa AI
