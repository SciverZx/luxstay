// js/app.js
// Titik masuk SPA: muat data villa, siapkan halaman, lalu mulai router.

import { tambahRute, mulaiRouter } from "./router.js";

const URL_VILLA = "data/villas.json";
const outlet = document.querySelector("#app");

function buatHalaman(judulTeks, ...isi) {
  const section = document.createElement("section");
  section.className = "halaman-sementara";

  const judul = document.createElement("h1");
  judul.textContent = judulTeks;
  section.append(judul);

  for (const teks of isi) {
    const paragraf = document.createElement("p");
    paragraf.textContent = teks;
    section.append(paragraf);
  }

  return section;
}

function tampilkanStatus({ judul, pesan, peran = "status", aksi = null }) {
  const section = document.createElement("section");
  section.className = "status-halaman";
  section.setAttribute("role", peran);
  if (peran === "status") section.setAttribute("aria-live", "polite");

  const heading = document.createElement("h1");
  heading.textContent = judul;

  const paragraf = document.createElement("p");
  paragraf.textContent = pesan;

  section.append(heading, paragraf);

  if (aksi) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.textContent = aksi.label;
    tombol.addEventListener("click", aksi.onClick);
    section.append(tombol);
  }

  outlet.replaceChildren(section);
}

function tampilkanLoading() {
  document.title = "Memuat data villa | Luxstay";
  tampilkanStatus({
    judul: "Memuat data villa...",
    pesan: "Sebentar ya, data villa sedang dimuat.",
  });
}

function tampilkanError(error) {
  document.title = "Gagal memuat data | Luxstay";
  tampilkanStatus({
    judul: "Gagal memuat data villa",
    pesan: `Data villa tidak bisa diambil (${error.message}). Pastikan situs dibuka lewat Live Server atau GitHub Pages, bukan file://.`,
    peran: "alert",
    aksi: { label: "Coba lagi", onClick: mulai },
  });
}

async function muatVilla() {
  const respons = await fetch(URL_VILLA);
  if (!respons.ok) throw new Error(`HTTP ${respons.status}`);

  const data = await respons.json();
  if (!Array.isArray(data)) throw new Error("format data villa tidak valid");

  return data;
}

function tandaiNavAktif({ path, tidakDitemukan }) {
  const tautan = document.querySelectorAll(".site-header nav a");

  for (const a of tautan) {
    const ruteTautan = (a.getAttribute("href") ?? "").replace(/^#/, "") || "/";
    const aktif =
      !tidakDitemukan &&
      (ruteTautan === "/"
        ? path === "/"
        : path === ruteTautan || path.startsWith(`${ruteTautan}/`));

    if (aktif) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
}

// --- Rute sementara sampai halaman asli dibuat ---

tambahRute(
  "/",
  (ctx) =>
    buatHalaman(
      "Beranda",
      "Selamat datang di Luxstay.",
      `Saat ini ada ${ctx.villas.length} villa di data contoh.`,
    ),
  { judul: "Beranda" },
);

tambahRute(
  "/villa",
  (ctx) => buatHalaman("Daftar Villa", `${ctx.villas.length} villa siap ditampilkan.`),
  { judul: "Villa" },
);

tambahRute(
  "/villa/:id",
  (ctx) => {
    const villa = ctx.villas.find((item) => item.id === ctx.params.id);
    if (!villa) return null; // router menampilkan halaman tidak ditemukan

    return buatHalaman(
      villa.nama,
      villa.deskripsi,
      `Lokasi: ${villa.kota}, ${villa.area} - kapasitas ${villa.kapasitas} tamu.`,
    );
  },
  { judul: "Detail Villa" },
);

tambahRute(
  "/favorit",
  () => buatHalaman("Favorit", "Villa yang kamu simpan akan muncul di sini."),
  { judul: "Favorit" },
);

tambahRute(
  "/pesanan",
  () => buatHalaman("Pesanan Saya", "Riwayat booking akan muncul di sini."),
  { judul: "Pesanan Saya" },
);

tambahRute(
  "/kontak",
  () => buatHalaman("Kontak", "Hubungi tim Luxstay lewat halaman ini."),
  { judul: "Kontak" },
);

// --- Mulai aplikasi ---

async function mulai() {
  tampilkanLoading();

  try {
    const villas = await muatVilla();
    mulaiRouter({
      elemen: outlet,
      konteks: { villas },
      setelahRender: tandaiNavAktif,
    });
  } catch (error) {
    tampilkanError(error);
  }
}

mulai();
