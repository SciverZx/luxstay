// js/components/Footer.js
// Footer situs. Dipasang sekali di app.js di bawah <main id="app">.

export function Footer() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";

  const container = document.createElement("div");
  container.className = "container";

  const brand = document.createElement("p");
  brand.className = "footer-brand";
  brand.textContent = "Luxstay";

  const tagline = document.createElement("p");
  tagline.textContent = "Booking villa privat di Bali dan sekitarnya.";

  const hakCipta = document.createElement("p");
  hakCipta.textContent = `© ${new Date().getFullYear()} Luxstay. Semua hak cipta dilindungi.`;

  container.append(brand, tagline, hakCipta);
  footer.append(container);
  return footer;
}
