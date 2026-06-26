/* ==========================================================================
   THANAL CRAFTS — site behaviour
   ========================================================================== */

/* ---------- Contact details used by the enquiry modal ---------- */
/* Change these two lines to the right contact for your centre. */
const CONTACT_WHATSAPP = "919999999999"; // country code + number, no spaces or +
const CONTACT_EMAIL = "info@thanal.org.in";

/* ---------- Mobile nav toggle ---------- */
function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---------- Placeholder fallback for missing photos ---------- */
/* Until you add a real photo with the matching file name in /images,
   this draws a soft labelled tile instead of a broken-image icon. */
function placeholderDataUri(label, bg, fg) {
  const safeLabel = label.replace(/&/g, "and");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640">
    <rect width="100%" height="100%" fill="${bg}"/>
    <text x="50%" y="50%" font-family="Mukta, sans-serif" font-size="34" font-weight="600"
      fill="${fg}" text-anchor="middle" dominant-baseline="middle">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function attachImageFallback(img, label, category) {
  const bg = category === "homecare" ? "#2A4F49" : "#D99A2B";
  const fg = category === "homecare" ? "#F5F1E6" : "#1B3B36";
  img.addEventListener("error", () => {
    img.onerror = null;
    img.src = placeholderDataUri(label, bg, fg);
    img.classList.add("img-placeholder");
  }, { once: true });
}

/* ---------- Product card markup ---------- */
function stampLabel(maker) {
  return maker === "home" ? "Home\nMade" : "Centre\nMade";
}

function productCard(p) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.category = p.category;

  card.innerHTML = `
    <div class="product-media">
      <img src="images/${p.image}" alt="${p.name}" loading="lazy">
      <div class="stamp stamp-sm" aria-label="${p.maker === "home" ? "Made at home" : "Made at the centre"}">
        ${stampLabel(p.maker).split("\n").map(l => `<span>${l}</span><br>`).join("")}
      </div>
    </div>
    <div class="product-body">
      <span class="product-cat">${p.category === "homecare" ? "Home care" : "Accessories"}</span>
      <h3>${p.name}</h3>
      <p class="product-desc">${p.desc}</p>
      <div class="product-foot">
        <span class="price">&#8377;${p.price} <span class="unit">${p.unit}</span></span>
        <button class="btn btn-outline btn-sm enquire-btn" data-product="${p.name}">Enquire</button>
      </div>
    </div>
  `;

  const img = card.querySelector("img");
  attachImageFallback(img, p.name, p.category);
  return card;
}

/* ---------- Homepage: featured products ---------- */
function renderFeatured() {
  const mount = document.querySelector("[data-featured]");
  if (!mount || typeof PRODUCTS === "undefined") return;
  const featured = PRODUCTS.filter(p => p.featured);
  featured.forEach(p => mount.appendChild(productCard(p)));
}

/* ---------- Shop page: full catalogue with filtering ---------- */
function renderCatalogue() {
  const mount = document.querySelector("[data-catalogue]");
  if (!mount || typeof PRODUCTS === "undefined") return;

  function draw(filter) {
    mount.innerHTML = "";
    const list = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    if (list.length === 0) {
      mount.innerHTML = `<p>No products in this category yet — check back soon.</p>`;
      return;
    }
    list.forEach(p => mount.appendChild(productCard(p)));
  }

  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.setAttribute("aria-pressed", "false"));
      tab.setAttribute("aria-pressed", "true");
      draw(tab.dataset.filter);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const hashFilter = window.location.hash.replace("#", "");
  const initial = params.get("category") || hashFilter || "all";
  const initialTab = document.querySelector(`.filter-tab[data-filter="${initial}"]`) || tabs[0];
  if (initialTab) {
    tabs.forEach(t => t.setAttribute("aria-pressed", "false"));
    initialTab.setAttribute("aria-pressed", "true");
    draw(initialTab.dataset.filter);
  } else {
    draw("all");
  }
}

/* ---------- Enquiry modal ---------- */
function setupEnquiryModal() {
  const overlay = document.querySelector(".modal-overlay");
  if (!overlay) return;
  const productNameEl = overlay.querySelector(".modal-product");
  const waLink = overlay.querySelector(".modal-whatsapp");
  const mailLink = overlay.querySelector(".modal-email");
  const closeBtn = overlay.querySelector(".modal-close");

  function openFor(productName) {
    productNameEl.textContent = productName;
    const message = `Hi, I'd like to order: ${productName}. Could you share availability and how to pay?`;
    waLink.href = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(message)}`;
    mailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Order enquiry: " + productName)}&body=${encodeURIComponent(message)}`;
    overlay.classList.add("open");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".enquire-btn");
    if (btn) openFor(btn.dataset.product);
  });

  closeBtn.addEventListener("click", () => overlay.classList.remove("open"));
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") overlay.classList.remove("open"); });
}

/* ---------- Footer year + header/hero image fallbacks ---------- */
function setupMiscFallbacks() {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("img[data-fallback-label]").forEach(img => {
    attachImageFallback(img, img.dataset.fallbackLabel, img.dataset.fallbackCategory || "accessories");
  });

  const logo = document.querySelector("img.logo");
  if (logo) {
    logo.addEventListener("error", () => {
      logo.onerror = null;
      logo.style.display = "none";
    }, { once: true });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavToggle();
  setupMiscFallbacks();
  renderFeatured();
  renderCatalogue();
  setupEnquiryModal();
});
