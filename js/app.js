// js/app.js
// Titik masuk SPA: daftar rute sementara, lalu mulai router.

import { tambahRute, mulaiRouter } from "./router.js";

function buatHalaman(judulTeks, isiTeks) {
  const section = document.createElement("section");
  section.className = "halaman-sementara";

  const judul = document.createElement("h1");
  judul.textContent = judulTeks;

  const paragraf = document.createElement("p");
  paragraf.textContent = isiTeks;

  section.append(judul, paragraf);
  return section;
}

tambahRute("/", () => buatHalaman("Beranda", "Selamat datang di Luxstay."), {
  judul: "Beranda",
});

tambahRute("/villa", () => buatHalaman("Daftar Villa", "Halaman daftar villa masih sementara."), {
  judul: "Villa",
});

tambahRute(
  "/villa/:id",
  (params) => buatHalaman("Detail Villa", `Menampilkan villa dengan id "${params.id}".`),
  { judul: "Detail Villa" },
);

tambahRute("/favorit", () => buatHalaman("Favorit", "Villa yang kamu simpan akan muncul di sini."), {
  judul: "Favorit",
});

tambahRute("/pesanan", () => buatHalaman("Pesanan Saya", "Riwayat booking akan muncul di sini."), {
  judul: "Pesanan Saya",
});

tambahRute("/kontak", () => buatHalaman("Kontak", "Hubungi tim Luxstay lewat halaman ini."), {
  judul: "Kontak",
});

mulaiRouter({ elemen: document.querySelector("#app") });
