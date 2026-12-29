// js/pages/booking.js
// Halaman form booking (#/booking/:id): memakai FormBooking, simpan ke state.bookings,
// hapus draftBooking, lalu tampilkan panel konfirmasi di halaman yang sama.

import { FormBooking } from "../components/FormBooking.js";
import { getState, setState } from "../state.js";
import { formatRupiah, formatTanggal, h } from "../utils.js";

/**
 * Panel konfirmasi sementara di halaman yang sama.
 * Dipisahkan ke satu fungsi kecil agar mudah diganti komponen Modal dari Peran B (T2.7).
 */
function buatPanelKonfirmasi(booking, villa) {
  const lokasi = villa.area ? `${villa.kota}, ${villa.area}` : villa.kota;

  return h(
    "section",
    {
      class: "booking-konfirmasi",
      role: "status",
      "aria-live": "polite",
      tabindex: "-1",
    },
    h("h2", {}, "Pesanan berhasil dikonfirmasi"),
    h(
      "p",
      { class: "booking-konfirmasi__kode" },
      "Kode booking: ",
      h("strong", {}, booking.id),
    ),
    h(
      "dl",
      { class: "booking-konfirmasi__ringkasan" },
      h("div", {}, h("dt", {}, "Villa"), h("dd", {}, `${villa.nama} (${lokasi})`)),
      h("div", {}, h("dt", {}, "Pemesan"), h("dd", {}, booking.nama)),
      h("div", {}, h("dt", {}, "Email"), h("dd", {}, booking.email)),
      h("div", {}, h("dt", {}, "Telepon"), h("dd", {}, booking.telepon)),
      h("div", {}, h("dt", {}, "Check-in"), h("dd", {}, formatTanggal(booking.checkIn))),
      h("div", {}, h("dt", {}, "Check-out"), h("dd", {}, formatTanggal(booking.checkOut))),
      h("div", {}, h("dt", {}, "Durasi"), h("dd", {}, `${booking.malam} malam`)),
      h("div", {}, h("dt", {}, "Jumlah tamu"), h("dd", {}, `${booking.tamu} tamu`)),
      h("div", {}, h("dt", {}, "Status"), h("dd", {}, booking.status)),
      h("div", {}, h("dt", {}, "Total bayar"), h("dd", {}, h("strong", {}, formatRupiah(booking.total)))),
    ),
    h(
      "div",
      { class: "form-actions" },
      h("a", { href: "#/pesanan", class: "booking-konfirmasi__pesanan" }, "Lihat pesanan saya"),
      h("a", { href: "#/villa", class: "booking-konfirmasi__villa" }, "Jelajahi villa lain"),
    ),
  );
}

/** BookingPage(ctx) dengan ctx = { villas, params } dari app.js. */
export function BookingPage({ villas = [], params = {} } = {}) {
  const villa = villas.find((item) => item.id === params.id);
  if (!villa) return null; // router menampilkan halaman 404

  const lokasi = villa.area ? `${villa.kota}, ${villa.area}` : villa.kota;
  const tautanDetail = `#/villa/${encodeURIComponent(villa.id)}`;
  const wadahKonten = h("div", { class: "booking-page__konten" });

  const tanganiSubmit = (data) => {
    const bookingBaru = {
      id: `BK-${Date.now()}`,
      villaId: villa.id,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      tamu: data.tamu,
      nama: data.nama,
      email: data.email,
      telepon: data.telepon,
      malam: data.malam,
      total: data.total,
      status: "dikonfirmasi",
      dibuatPada: new Date().toISOString(),
    };

    const { bookings } = getState();
    setState({
      bookings: [bookingBaru, ...bookings],
      draftBooking: null,
    });

    const panel = buatPanelKonfirmasi(bookingBaru, villa);
    wadahKonten.replaceChildren(panel);
    panel.focus();
  };

  wadahKonten.append(FormBooking(villa, { onSubmit: tanganiSubmit }));

  return h(
    "section",
    { class: "halaman-booking" },
    h("p", { class: "booking-page__kembali" }, h("a", { href: tautanDetail }, "← Kembali ke detail villa")),
    h(
      "header",
      { class: "booking-page__header" },
      h("h1", {}, `Booking ${villa.nama}`),
      h(
        "p",
        { class: "booking-page__info" },
        `${lokasi} • ${formatRupiah(villa.hargaPerMalam)} / malam • maks. ${villa.kapasitas} tamu`,
      ),
    ),
    wadahKonten,
  );
}
