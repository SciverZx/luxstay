// js/bookingLogic.js
// Fungsi murni (tanpa DOM) untuk perhitungan malam/harga dan validasi form booking villa.

const MS_PER_HARI = 86400000;
const TARIF_LAYANAN = 0.05;
const TARIF_PAJAK = 0.1;
const POLA_TANGGAL_ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Parse string tanggal "yyyy-mm-dd" sebagai tengah malam UTC (ms).
 * Mengembalikan NaN bila format atau tanggal kalender tidak valid (mis. 2026-02-30).
 */
export function parseTanggalUTC(tanggalStr) {
  const teks = String(tanggalStr ?? "").trim();
  const cocok = teks.match(POLA_TANGGAL_ISO);
  if (!cocok) return NaN;

  const tahun = Number(cocok[1]);
  const bulan = Number(cocok[2]);
  const hari = Number(cocok[3]);
  const ms = Date.parse(`${teks}T00:00:00Z`);
  if (!Number.isFinite(ms)) return NaN;

  const cek = new Date(ms);
  if (
    cek.getUTCFullYear() !== tahun ||
    cek.getUTCMonth() !== bulan - 1 ||
    cek.getUTCDate() !== hari
  ) {
    return NaN;
  }

  return ms;
}

/** Format tanggal hari ini (zona waktu lokal perangkat) menjadi "yyyy-mm-dd". */
export function tanggalHariIniISO(sekarang = new Date()) {
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const hari = String(sekarang.getDate()).padStart(2, "0");
  return `${tahun}-${bulan}-${hari}`;
}

/** Hitung jumlah malam antara checkIn dan checkOut ("yyyy-mm-dd"). Mengembalikan 0 bila tidak valid. */
export function hitungMalam(checkIn, checkOut) {
  const tIn = parseTanggalUTC(checkIn);
  const tOut = parseTanggalUTC(checkOut);
  if (!Number.isFinite(tIn) || !Number.isFinite(tOut)) return 0;

  const selisih = Math.round((tOut - tIn) / MS_PER_HARI);
  return selisih > 0 ? selisih : 0;
}

/**
 * Hitung rincian biaya booking: subtotal, biaya layanan (5%), pajak (10%), dan total.
 * Semua nilai dibulatkan ke bilangan bulat terdekat.
 */
export function hitungHarga(hargaPerMalam, malam) {
  const harga = Number(hargaPerMalam);
  const jumlahMalam = Number(malam);

  if (!Number.isFinite(harga) || harga < 0 || !Number.isFinite(jumlahMalam) || jumlahMalam <= 0) {
    return { malam: 0, subtotal: 0, biayaLayanan: 0, pajak: 0, total: 0 };
  }

  const malamValid = Math.round(jumlahMalam);
  const subtotal = Math.round(malamValid * harga);
  const biayaLayanan = Math.round(subtotal * TARIF_LAYANAN);
  const pajak = Math.round(subtotal * TARIF_PAJAK);
  const total = Math.round(subtotal + biayaLayanan + pajak);

  return {
    malam: malamValid,
    subtotal,
    biayaLayanan,
    pajak,
    total,
  };
}

/**
 * Validasi tanggal check-in dan check-out.
 * Parameter ketiga bisa berupa angka minMalam atau objek { minMalam, hariIni }.
 * Mengembalikan pesan error bahasa Indonesia atau null bila valid.
 */
export function validasiTanggal(checkIn, checkOut, opsi = {}) {
  const minMalam =
    typeof opsi === "number" ? Math.max(1, Math.round(opsi)) : Math.max(1, Number(opsi?.minMalam) || 1);
  const hariIniStr =
    typeof opsi === "object" && opsi?.hariIni ? opsi.hariIni : tanggalHariIniISO();

  const teksIn = String(checkIn ?? "").trim();
  const teksOut = String(checkOut ?? "").trim();

  if (!teksIn) return "Tanggal check-in wajib diisi.";
  const tIn = parseTanggalUTC(teksIn);
  if (!Number.isFinite(tIn)) return "Format tanggal check-in tidak valid.";

  const tHariIni = parseTanggalUTC(hariIniStr);
  if (Number.isFinite(tHariIni) && tIn < tHariIni) {
    return "Check-in tidak boleh sebelum hari ini.";
  }

  if (!teksOut) return "Tanggal check-out wajib diisi.";
  const tOut = parseTanggalUTC(teksOut);
  if (!Number.isFinite(tOut)) return "Format tanggal check-out tidak valid.";

  if (tOut <= tIn) return "Check-out harus setelah check-in.";

  const malam = Math.round((tOut - tIn) / MS_PER_HARI);
  if (malam < minMalam) {
    return `Minimal menginap ${minMalam} malam untuk villa ini.`;
  }

  return null;
}

/** Validasi jumlah tamu (bilangan bulat 1..kapasitas). */
export function validasiTamu(tamu, kapasitas) {
  const teks = String(tamu ?? "").trim();
  if (!teks) return "Jumlah tamu wajib diisi.";

  const angka = Number(teks);
  if (!Number.isInteger(angka) || angka < 1) {
    return "Jumlah tamu minimal 1 orang.";
  }

  const batas = Number(kapasitas);
  if (Number.isFinite(batas) && batas > 0 && angka > batas) {
    return `Maksimal ${batas} tamu untuk villa ini.`;
  }

  return null;
}

/** Validasi nama lengkap (wajib, minimal 3 huruf). */
export function validasiNama(nama) {
  const teks = String(nama ?? "").trim();
  const jumlahHuruf = teks.replace(/[^a-zA-Z\u00C0-\u024F]/g, "").length;
  if (jumlahHuruf < 3) {
    return "Nama lengkap wajib diisi (min. 3 huruf).";
  }
  return null;
}

/** Validasi alamat email. */
export function validasiEmail(email) {
  const teks = String(email ?? "").trim();
  if (!teks) return "Email wajib diisi.";
  if (!POLA_EMAIL.test(teks)) {
    return "Format email belum benar, contoh: nama@email.com.";
  }
  return null;
}

/** Validasi nomor telepon (9-14 digit, boleh diawali 08 atau +62). */
export function validasiTelepon(telepon) {
  const teks = String(telepon ?? "").trim();
  if (!teks) return "Nomor telepon wajib diisi.";

  const bersih = teks.replace(/[\s-]/g, "");
  if (!/^\+?\d+$/.test(bersih)) {
    return "Nomor telepon hanya boleh berisi angka (boleh diawali 08 atau +62).";
  }

  if (bersih.startsWith("+") && !bersih.startsWith("+62")) {
    return "Nomor telepon harus diawali 08 atau +62.";
  }

  const digit = bersih.replace(/\D/g, "");
  if (digit.length < 9 || digit.length > 14) {
    return "Nomor telepon harus 9-14 digit.";
  }

  return null;
}
