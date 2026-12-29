// js/pages/villa-detail.js
// Halaman detail villa (#/villa/:id): galeri sementara, info lengkap, fasilitas, peta Leaflet, dan tombol booking.

import { formatRupiah, h } from "../utils.js";

const FORMAT_RATING = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function kapitalAwal(teks) {
  const bersih = String(teks ?? "").trim();
  if (!bersih) return "";
  return bersih.charAt(0).toUpperCase() + bersih.slice(1);
}

function buatPlaceholderGambar(nama) {
  return h(
    "div",
    {
      class: "villa-detail__placeholder",
      role: "img",
      "aria-label": `Gambar ${nama} belum tersedia`,
    },
    "Gambar belum tersedia",
  );
}

/**
 * Bagian galeri dipisahkan ke satu fungsi kecil agar mudah diganti
 * komponen Gallery(images) dari Peran B pada task T2.6.
 */
function buatGaleriSementara(villa) {
  const daftarGambar = Array.isArray(villa.gambar) ? villa.gambar : [];
  const sumberUtama = daftarGambar[0];
  const altUtama = villa.altGambar?.[0] ?? `Foto utama ${villa.nama}`;

  let media;
  if (!sumberUtama) {
    media = buatPlaceholderGambar(villa.nama);
  } else {
    const img = h("img", {
      class: "villa-detail__gambar",
      src: sumberUtama,
      alt: altUtama,
    });

    img.addEventListener(
      "error",
      () => img.replaceWith(buatPlaceholderGambar(villa.nama)),
      { once: true },
    );
    media = img;
  }

  return h(
    "section",
    { class: "villa-detail__galeri", "aria-label": `Foto ${villa.nama}` },
    media,
    daftarGambar.length > 1
      ? h("p", { class: "villa-detail__jumlah-foto" }, `${daftarGambar.length} foto tersedia`)
      : null,
  );
}

function buatSpesifikasi(villa) {
  const rating = villa.rating == null ? NaN : Number(villa.rating);
  const teksRating = Number.isFinite(rating)
    ? `★ ${FORMAT_RATING.format(rating)} / 5`
    : "Belum ada rating";
  const minMalam = Number(villa.minMalam) || 1;

  const butir = [
    ["Rating", teksRating],
    ["Kategori", kapitalAwal(villa.kategori) || "-"],
    ["Kapasitas", `${villa.kapasitas} tamu`],
    ["Kamar tidur", `${villa.kamarTidur} kamar`],
    ["Kamar mandi", `${villa.kamarMandi} kamar`],
    ["Minimal menginap", `${minMalam} malam`],
  ];

  return h(
    "dl",
    { class: "villa-detail__spesifikasi" },
    butir.map(([label, nilai]) =>
      h("div", { class: "villa-detail__spec-item" }, h("dt", {}, label), h("dd", {}, nilai)),
    ),
  );
}

function buatDaftarFasilitas(villa) {
  const daftar = Array.isArray(villa.fasilitas) ? villa.fasilitas : [];

  return h(
    "section",
    { class: "villa-detail__fasilitas" },
    h("h2", {}, "Fasilitas"),
    daftar.length > 0
      ? h(
          "ul",
          { class: "villa-detail__daftar-fasilitas" },
          daftar.map((item) => h("li", {}, kapitalAwal(item))),
        )
      : h("p", {}, "Informasi fasilitas belum tersedia."),
  );
}

function tampilkanFallbackPeta(wadah, pesan) {
  wadah.style.height = "auto";
  wadah.replaceChildren(h("p", { class: "villa-detail__peta-fallback" }, pesan));
}

function pasangPetaLeaflet(wadah, villa, lokasi) {
  const lat = Number(villa.lat);
  const lng = Number(villa.lng);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    tampilkanFallbackPeta(wadah, `Koordinat peta untuk ${villa.nama} belum tersedia.`);
    return;
  }

  const L = window.L;
  if (!L || typeof L.map !== "function") {
    tampilkanFallbackPeta(
      wadah,
      `Peta interaktif tidak dapat dimuat. Lokasi: ${lokasi} (${lat.toFixed(4)}, ${lng.toFixed(4)}).`,
    );
    return;
  }

  try {
    const peta = L.map(wadah).setView([lat, lng], 14);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(peta);

    const isiPopup = h("div", {}, h("strong", {}, villa.nama), h("br"), lokasi);
    L.marker([lat, lng]).addTo(peta).bindPopup(isiPopup);
  } catch {
    tampilkanFallbackPeta(
      wadah,
      `Peta interaktif gagal ditampilkan. Lokasi: ${lokasi} (${lat.toFixed(4)}, ${lng.toFixed(4)}).`,
    );
  }
}

function buatPetaLokasi(villa, lokasi) {
  const wadahPeta = h("div", {
    class: "villa-detail__peta",
    role: "region",
    "aria-label": `Peta lokasi ${villa.nama}`,
    style: { height: "300px", width: "100%" },
  });

  // Inisialisasi setelah elemen terpasang ke DOM agar ukuran peta terbaca Leaflet.
  requestAnimationFrame(() => {
    if (!wadahPeta.isConnected) return;
    pasangPetaLeaflet(wadahPeta, villa, lokasi);
  });

  return h(
    "section",
    { class: "villa-detail__lokasi-peta" },
    h("h2", {}, "Lokasi"),
    h("p", {}, lokasi),
    wadahPeta,
  );
}

/** VillaDetailPage(ctx) dengan ctx = { villas, params } dari app.js. */
export function VillaDetailPage({ villas = [], params = {} } = {}) {
  const villa = villas.find((item) => item.id === params.id);
  if (!villa) return null; // router akan menampilkan halaman 404

  const lokasi = villa.area ? `${villa.kota}, ${villa.area}` : villa.kota;
  const tautanBooking = `#/booking/${encodeURIComponent(villa.id)}`;

  return h(
    "article",
    { class: "halaman-detail-villa" },
    h("p", { class: "villa-detail__kembali" }, h("a", { href: "#/villa" }, "← Kembali ke daftar villa")),
    h(
      "header",
      { class: "villa-detail__header" },
      h("h1", {}, villa.nama),
      h("p", { class: "villa-detail__lokasi" }, lokasi),
    ),
    buatGaleriSementara(villa),
    h(
      "section",
      { class: "villa-detail__ringkasan" },
      h(
        "p",
        { class: "villa-detail__harga" },
        h("strong", {}, formatRupiah(villa.hargaPerMalam)),
        " ",
        h("span", {}, "/ malam"),
      ),
      h("a", { href: tautanBooking, class: "villa-detail__pesan" }, "Pesan sekarang"),
      buatSpesifikasi(villa),
    ),
    h(
      "section",
      { class: "villa-detail__deskripsi" },
      h("h2", {}, "Tentang villa ini"),
      h("p", {}, villa.deskripsi),
    ),
    buatDaftarFasilitas(villa),
    buatPetaLokasi(villa, lokasi),
  );
}
