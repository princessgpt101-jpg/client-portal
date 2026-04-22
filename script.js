/* ── BOARD EMBED ── */
(function initBoard() {
  const url = PORTAL_CONFIG.MONDAY_EMBED_URL && PORTAL_CONFIG.MONDAY_EMBED_URL.trim();
  if (!url) return;

  const placeholder = document.getElementById("boardPlaceholder");
  const iframe      = document.getElementById("mondayFrame");

  iframe.src = url;
  placeholder.classList.add("hidden");
  iframe.classList.remove("hidden");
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
