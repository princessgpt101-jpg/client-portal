/* ── BOARD EMBED ── */
(function initBoard() {
  const url = PORTAL_CONFIG.MONDAY_EMBED_URL && PORTAL_CONFIG.MONDAY_EMBED_URL.trim();
  if (!url) return;

  const placeholder = document.getElementById("boardPlaceholder");
  const iframe      = document.getElementById("mondayFrame");
  const openLink    = document.getElementById("boardOpenLink");

  iframe.src = url;
  placeholder.classList.add("hidden");
  iframe.classList.remove("hidden");

  // Wire up the mobile "open in monday.com" link
  if (openLink) {
    // Extract the view URL from the embed URL (strip embed path prefix)
    const viewUrl = url.replace("/embed/", "/").split("?")[0];
    openLink.href = viewUrl;
  }
})();

/* ── BRANDING ── */
(function applyBranding() {
  const name    = PORTAL_CONFIG.AGENCY_NAME    || "Greaton Agency";
  const initial = PORTAL_CONFIG.AGENCY_INITIAL || "G";

  document.querySelectorAll(".logo-name").forEach(el => el.textContent = name);
  document.querySelectorAll(".footer-logo span").forEach(el => el.textContent = name);
  document.querySelectorAll(".logo-mark").forEach(el => el.textContent = initial);
  document.title = `Client Portal — ${name}`;
})();

/* ── MOBILE NAV ── */
(function initMobileNav() {
  const hamburger  = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", function () {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close menu when a link is tapped
  mobileMenu.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", false);
    });
  });

  // Close on outside tap
  document.addEventListener("click", function (e) {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", false);
    }
  });
})();
