// js/components/VillaCard.js
// Kartu ringkas satu villa. Dipakai di beranda, daftar villa, dan favorit.

import { formatRupiah, h } from "../utils.js";

const FORMAT_RATING = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function buatPlaceholderGambar(nama) {
  return h(
    "div",
    {
      class: "villa-card__placeholder",
      role: "img",
      "aria-label": `Gambar ${nama} belum tersedia`,
    },
    "Gambar belum tersedia",
  );
}

function buatGambar(villa) {
  const sumber = villa.gambar?.[0];
  const alt = villa.altGambar?.[0] ?? `Foto ${villa.nama}`;

  if (!sumber) return buatPlaceholderGambar(villa.nama);

  const gambar = h("img", {
    class: "villa-card__gambar",
    src: sumber,
    alt,
    loading: "lazy",
  });

  // media/ masih kosong, jadi gambar yang gagal dimuat diganti placeholder.
  gambar.addEventListener(
    "error",
    () => gambar.replaceWith(buatPlaceholderGambar(villa.nama)),
    { once: true },
  );

  return gambar;
}

function buatTombolFavorit(villa, onFavorite, isFavorite) {
  const tombol = h(
    "button",
    {
      type: "button",
      class: ["villa-card__favorit", isFavorite && "is-favorit"],
      "aria-pressed": isFavorite ? "true" : "false",
      "aria-label": `${isFavorite ? "Hapus" : "Simpan"} ${villa.nama} ${
        isFavorite ? "dari" : "ke"
      } favorit`,
    },
    isFavorite ? "Hapus dari favorit" : "Simpan ke favorit",
  );

  // Logika favorit (state, badge, halaman favorit) dikerjakan di task C.
  tombol.addEventListener("click", () => onFavorite?.(villa));

  return tombol;
}

function buatMeta(villa) {
  const rating = villa.rating == null ? NaN : Number(villa.rating);
  const adaRating = Number.isFinite(rating);

  return h(
    "p",
    { class: "villa-card__meta" },
    h("span", {}, `${villa.kapasitas} tamu`),
    h(
      "span",
      {
        class: "villa-card__rating",
        "aria-label": adaRating ? `Rating ${FORMAT_RATING.format(rating)} dari 5` : "Belum ada rating",
      },
      adaRating ? `★ ${FORMAT_RATING.format(rating)}` : "Belum ada rating",
    ),
  );
}

/**
 * VillaCard(villa, { onFavorite, isFavorite })
 * Mengembalikan <article> kartu villa. onFavorite dipanggil dengan objek villa
 * saat tombol favorit ditekan; isFavorite hanya mengatur tampilan tombol.
 */
export function VillaCard(villa, { onFavorite, isFavorite = false } = {}) {
  const tautanDetail = `#/villa/${encodeURIComponent(villa.id)}`;
  const lokasi = villa.area ? `${villa.kota}, ${villa.area}` : villa.kota;

  return h(
    "article",
    { class: "villa-card" },
    buatGambar(villa),
    h(
      "div",
      { class: "villa-card__body" },
      h("h3", { class: "villa-card__judul" }, h("a", { href: tautanDetail }, villa.nama)),
      h("p", { class: "villa-card__lokasi" }, lokasi),
      h(
        "p",
        { class: "villa-card__harga" },
        formatRupiah(villa.hargaPerMalam),
        " ",
        h("span", { class: "villa-card__satuan" }, "/ malam"),
      ),
      buatMeta(villa),
      h(
        "div",
        { class: "villa-card__aksi" },
        h("a", { class: "villa-card__detail", href: tautanDetail }, "Lihat detail"),
        buatTombolFavorit(villa, onFavorite, isFavorite),
      ),
    ),
  );
}
