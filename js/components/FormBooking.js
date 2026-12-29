// js/components/FormBooking.js
// Komponen form booking villa dengan validasi (bookingLogic.js), ringkasan harga live, dan draft di state.

import {
  hitungHarga,
  hitungMalam,
  tanggalHariIniISO,
  validasiEmail,
  validasiNama,
  validasiTamu,
  validasiTanggal,
  validasiTelepon,
} from "../bookingLogic.js";
import { getState, setState } from "../state.js";
import { formatRupiah, h } from "../utils.js";

function buatGrupField({ id, label, input, errorEl }) {
  return h(
    "div",
    { class: "form-group" },
    h("label", { for: id }, label),
    input,
    errorEl,
  );
}

function aturErrorField(input, errorEl, pesan) {
  errorEl.textContent = pesan ?? "";
  if (pesan) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
  return Boolean(pesan);
}

function apakahErrorCheckIn(pesan) {
  if (!pesan) return false;
  const teks = pesan.toLowerCase();
  return (
    teks.startsWith("tanggal check-in") ||
    teks.startsWith("format tanggal check-in") ||
    teks.startsWith("check-in")
  );
}

/**
 * FormBooking(villa, { onSubmit })
 * Mengembalikan elemen <form> lengkap dengan validasi blur/submit, ringkasan harga live,
 * dan penyimpanan otomatis ke state.draftBooking agar bertahan saat refresh.
 */
export function FormBooking(villa, { onSubmit } = {}) {
  const minMalam = Math.max(1, Number(villa?.minMalam) || 1);
  const kapasitas = Math.max(1, Number(villa?.kapasitas) || 1);
  const hargaPerMalam = Number(villa?.hargaPerMalam) || 0;
  const hariIni = tanggalHariIniISO();

  const draftTersimpan = getState().draftBooking;
  const draftCocok =
    draftTersimpan && draftTersimpan.villaId === villa?.id ? draftTersimpan : {};

  // --- Elemen pesan error (aria-live="polite") ---
  const errorNama = h("p", { id: "error-booking-nama", class: "form-error", "aria-live": "polite" });
  const errorEmail = h("p", { id: "error-booking-email", class: "form-error", "aria-live": "polite" });
  const errorTelepon = h("p", { id: "error-booking-telepon", class: "form-error", "aria-live": "polite" });
  const errorCheckIn = h("p", { id: "error-booking-check-in", class: "form-error", "aria-live": "polite" });
  const errorCheckOut = h("p", { id: "error-booking-check-out", class: "form-error", "aria-live": "polite" });
  const errorTamu = h("p", { id: "error-booking-tamu", class: "form-error", "aria-live": "polite" });

  // --- Elemen input ---
  const inputNama = h("input", {
    id: "booking-nama",
    name: "nama",
    type: "text",
    autocomplete: "name",
    placeholder: "Contoh: Putu Ananda",
    value: draftCocok.nama ?? "",
    "aria-describedby": "error-booking-nama",
    required: true,
  });

  const inputEmail = h("input", {
    id: "booking-email",
    name: "email",
    type: "email",
    autocomplete: "email",
    placeholder: "nama@email.com",
    value: draftCocok.email ?? "",
    "aria-describedby": "error-booking-email",
    required: true,
  });

  const inputTelepon = h("input", {
    id: "booking-telepon",
    name: "telepon",
    type: "tel",
    autocomplete: "tel",
    placeholder: "08123456789 atau +628123456789",
    value: draftCocok.telepon ?? "",
    "aria-describedby": "error-booking-telepon",
    required: true,
  });

  const inputCheckIn = h("input", {
    id: "booking-check-in",
    name: "checkIn",
    type: "date",
    min: hariIni,
    value: draftCocok.checkIn ?? "",
    "aria-describedby": "error-booking-check-in",
    required: true,
  });

  const inputCheckOut = h("input", {
    id: "booking-check-out",
    name: "checkOut",
    type: "date",
    min: hariIni,
    value: draftCocok.checkOut ?? "",
    "aria-describedby": "error-booking-check-out",
    required: true,
  });

  const inputTamu = h("input", {
    id: "booking-tamu",
    name: "tamu",
    type: "number",
    min: "1",
    max: String(kapasitas),
    step: "1",
    value: draftCocok.tamu != null && draftCocok.tamu !== "" ? String(draftCocok.tamu) : "1",
    "aria-describedby": "error-booking-tamu",
    required: true,
  });

  // --- Wadah ringkasan harga live ---
  const isiRingkasan = h("div", {
    class: "booking-ringkasan__isi",
    "aria-live": "polite",
  });

  const ringkasanSection = h(
    "section",
    { class: "booking-ringkasan", "aria-label": "Ringkasan harga booking" },
    h("h2", {}, "Ringkasan harga"),
    isiRingkasan,
  );

  function bacaNilaiForm() {
    return {
      villaId: villa?.id ?? "",
      nama: inputNama.value,
      email: inputEmail.value,
      telepon: inputTelepon.value,
      checkIn: inputCheckIn.value,
      checkOut: inputCheckOut.value,
      tamu: inputTamu.value,
    };
  }

  function simpanDraft() {
    setState({ draftBooking: bacaNilaiForm() });
  }

  function perbaruiRingkasanHarga() {
    const checkIn = inputCheckIn.value;
    const checkOut = inputCheckOut.value;
    const pesanTanggal = validasiTanggal(checkIn, checkOut, { minMalam });

    if (pesanTanggal) {
      isiRingkasan.replaceChildren(
        h("p", { class: "booking-ringkasan__kosong" }, "Pilih tanggal"),
      );
      return;
    }

    const malam = hitungMalam(checkIn, checkOut);
    const rincian = hitungHarga(hargaPerMalam, malam);
    const jumlahTamu = Number(inputTamu.value);
    const infoTamu =
      Number.isInteger(jumlahTamu) && jumlahTamu >= 1 && jumlahTamu <= kapasitas
        ? `${jumlahTamu} tamu`
        : "-";

    isiRingkasan.replaceChildren(
      h(
        "dl",
        { class: "booking-ringkasan__daftar" },
        h("div", {}, h("dt", {}, "Durasi menginap"), h("dd", {}, `${rincian.malam} malam`)),
        h("div", {}, h("dt", {}, "Jumlah tamu"), h("dd", {}, infoTamu)),
        h(
          "div",
          {},
          h("dt", {}, `Subtotal (${rincian.malam} × ${formatRupiah(hargaPerMalam)})`),
          h("dd", {}, formatRupiah(rincian.subtotal)),
        ),
        h("div", {}, h("dt", {}, "Biaya layanan (5%)"), h("dd", {}, formatRupiah(rincian.biayaLayanan))),
        h("div", {}, h("dt", {}, "Pajak (10%)"), h("dd", {}, formatRupiah(rincian.pajak))),
        h(
          "div",
          { class: "booking-ringkasan__total" },
          h("dt", {}, "Total"),
          h("dd", {}, h("strong", {}, formatRupiah(rincian.total))),
        ),
      ),
    );
  }

  // --- Validasi per field ---
  function cekNama() {
    return aturErrorField(inputNama, errorNama, validasiNama(inputNama.value));
  }

  function cekEmail() {
    return aturErrorField(inputEmail, errorEmail, validasiEmail(inputEmail.value));
  }

  function cekTelepon() {
    return aturErrorField(inputTelepon, errorTelepon, validasiTelepon(inputTelepon.value));
  }

  function cekTamu() {
    return aturErrorField(inputTamu, errorTamu, validasiTamu(inputTamu.value, kapasitas));
  }

  function cekTanggal({ saatBlurCheckIn = false } = {}) {
    const checkIn = inputCheckIn.value;
    const checkOut = inputCheckOut.value;

    if (saatBlurCheckIn && !checkOut) {
      // Saat baru keluar dari check-in dan check-out belum diisi, cek validitas check-in saja.
      const pesan = validasiTanggal(checkIn, "2999-12-31", { minMalam: 1 });
      const errIn = aturErrorField(inputCheckIn, errorCheckIn, apakahErrorCheckIn(pesan) ? pesan : null);
      return { errIn, errOut: false };
    }

    const pesan = validasiTanggal(checkIn, checkOut, { minMalam });
    if (!pesan) {
      aturErrorField(inputCheckIn, errorCheckIn, null);
      aturErrorField(inputCheckOut, errorCheckOut, null);
      return { errIn: false, errOut: false };
    }

    if (apakahErrorCheckIn(pesan)) {
      aturErrorField(inputCheckIn, errorCheckIn, pesan);
      aturErrorField(inputCheckOut, errorCheckOut, null);
      return { errIn: true, errOut: false };
    }

    aturErrorField(inputCheckIn, errorCheckIn, null);
    aturErrorField(inputCheckOut, errorCheckOut, pesan);
    return { errIn: false, errOut: true };
  }

  // --- Event listener: blur untuk validasi, input/change untuk draft & two-way binding ---
  inputNama.addEventListener("blur", cekNama);
  inputNama.addEventListener("input", () => {
    simpanDraft();
    if (errorNama.textContent) cekNama();
  });

  inputEmail.addEventListener("blur", cekEmail);
  inputEmail.addEventListener("input", () => {
    simpanDraft();
    if (errorEmail.textContent) cekEmail();
  });

  inputTelepon.addEventListener("blur", cekTelepon);
  inputTelepon.addEventListener("input", () => {
    simpanDraft();
    if (errorTelepon.textContent) cekTelepon();
  });

  const tanganiUbahTanggal = () => {
    simpanDraft();
    perbaruiRingkasanHarga();
    if (errorCheckIn.textContent || errorCheckOut.textContent) {
      cekTanggal();
    }
  };
  inputCheckIn.addEventListener("blur", () => cekTanggal({ saatBlurCheckIn: true }));
  inputCheckIn.addEventListener("input", tanganiUbahTanggal);
  inputCheckIn.addEventListener("change", tanganiUbahTanggal);

  inputCheckOut.addEventListener("blur", () => cekTanggal());
  inputCheckOut.addEventListener("input", tanganiUbahTanggal);
  inputCheckOut.addEventListener("change", tanganiUbahTanggal);

  const tanganiUbahTamu = () => {
    simpanDraft();
    perbaruiRingkasanHarga();
    if (errorTamu.textContent) cekTamu();
  };
  inputTamu.addEventListener("blur", cekTamu);
  inputTamu.addEventListener("input", tanganiUbahTamu);
  inputTamu.addEventListener("change", tanganiUbahTamu);

  const form = h(
    "form",
    { class: "form-booking", novalidate: true },
    buatGrupField({ id: "booking-nama", label: "Nama lengkap", input: inputNama, errorEl: errorNama }),
    buatGrupField({ id: "booking-email", label: "Email", input: inputEmail, errorEl: errorEmail }),
    buatGrupField({ id: "booking-telepon", label: "Nomor telepon", input: inputTelepon, errorEl: errorTelepon }),
    buatGrupField({ id: "booking-check-in", label: "Tanggal check-in", input: inputCheckIn, errorEl: errorCheckIn }),
    buatGrupField({ id: "booking-check-out", label: "Tanggal check-out", input: inputCheckOut, errorEl: errorCheckOut }),
    buatGrupField({
      id: "booking-tamu",
      label: `Jumlah tamu (maks. ${kapasitas} orang)`,
      input: inputTamu,
      errorEl: errorTamu,
    }),
    ringkasanSection,
    h(
      "div",
      { class: "form-actions" },
      h("button", { type: "submit", class: "form-booking__submit" }, "Konfirmasi pesanan"),
    ),
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const errNama = cekNama();
    const errEmail = cekEmail();
    const errTelepon = cekTelepon();
    const { errIn, errOut } = cekTanggal();
    const errTamu = cekTamu();

    const urutanCek = [
      [errNama, inputNama],
      [errEmail, inputEmail],
      [errTelepon, inputTelepon],
      [errIn, inputCheckIn],
      [errOut, inputCheckOut],
      [errTamu, inputTamu],
    ];

    const errorPertama = urutanCek.find(([adaError]) => adaError);
    if (errorPertama) {
      errorPertama[1].focus();
      return;
    }

    const malam = hitungMalam(inputCheckIn.value, inputCheckOut.value);
    const rincian = hitungHarga(hargaPerMalam, malam);

    onSubmit?.({
      villaId: villa?.id ?? "",
      nama: inputNama.value.trim(),
      email: inputEmail.value.trim(),
      telepon: inputTelepon.value.trim(),
      checkIn: inputCheckIn.value,
      checkOut: inputCheckOut.value,
      tamu: Number(inputTamu.value),
      ...rincian,
    });
  });

  // Render ringkasan harga awal (termasuk bila draft sudah terisi dari Local Storage).
  perbaruiRingkasanHarga();

  return form;
}
