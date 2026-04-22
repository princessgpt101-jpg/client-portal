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

/* ── PRIORITY PILLS ── */
document.getElementById("priorityPills").addEventListener("click", function (e) {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  this.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  pill.classList.add("active");
  document.getElementById("priority").value = pill.dataset.value;
});

/* ── FORM VALIDATION & SUBMIT ── */
const form       = document.getElementById("requestForm");
const submitBtn  = document.getElementById("submitBtn");
const btnSpinner = document.getElementById("btnSpinner");
const btnText    = submitBtn.querySelector(".btn-text");
const successEl  = document.getElementById("successState");

const validators = {
  clientName:  v => v.trim().length >= 2 ? "" : "Please enter your name.",
  clientEmail: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email.",
  company:     v => v.trim().length >= 1 ? "" : "Please enter your company name.",
  requestType: v => v ? "" : "Please select a request type.",
  subject:     v => v.trim().length >= 3 ? "" : "Please enter a brief title for your request.",
  description: v => v.trim().length >= 10 ? "" : "Please provide a bit more detail (at least 10 characters).",
};

function validateField(name, value) {
  const fn = validators[name];
  if (!fn) return "";
  const msg = fn(value);
  const input = document.querySelector(`[name="${name}"]`);
  const errorEl = document.getElementById(`${name}Error`);
  if (input) input.classList.toggle("invalid", !!msg);
  if (errorEl) errorEl.textContent = msg;
  return msg;
}

form.querySelectorAll("input, select, textarea").forEach(el => {
  el.addEventListener("blur", () => validateField(el.name, el.value));
  el.addEventListener("input", () => {
    if (el.classList.contains("invalid")) validateField(el.name, el.value);
  });
});

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const fields = Object.keys(validators);
  const errors = fields.map(name => {
    const el = form.querySelector(`[name="${name}"]`);
    return validateField(name, el ? el.value : "");
  }).filter(Boolean);

  if (errors.length) {
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  /* Gather data */
  const data = {
    clientName:    form.clientName.value.trim(),
    clientEmail:   form.clientEmail.value.trim(),
    company:       form.company.value.trim(),
    requestType:   form.requestType.value,
    priority:      form.priority.value,
    subject:       form.subject.value.trim(),
    description:   form.description.value.trim(),
    dueDate:       form.dueDate.value || null,
    referenceLink: form.attachmentNote.value.trim() || null,
    submittedAt:   new Date().toISOString(),
  };

  /* Loading state */
  btnText.textContent = "Sending…";
  btnSpinner.classList.remove("hidden");
  submitBtn.disabled = true;

  try {
    const webhookUrl = PORTAL_CONFIG.FORM_WEBHOOK_URL && PORTAL_CONFIG.FORM_WEBHOOK_URL.trim();

    if (webhookUrl) {
      await fetch(webhookUrl, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
    } else {
      /* Dev mode: log to console + fake 800ms delay */
      await new Promise(r => setTimeout(r, 800));
      console.log("[Client Portal] New request submission:", data);
    }

    /* Show success */
    form.classList.add("hidden");
    successEl.classList.remove("hidden");
    successEl.scrollIntoView({ behavior: "smooth", block: "center" });

  } catch (err) {
    console.error("[Client Portal] Submission error:", err);
    btnText.textContent = "Send Request";
    btnSpinner.classList.add("hidden");
    submitBtn.disabled = false;
    alert("Something went wrong. Please try again or contact us directly.");
  }
});

/* ── RESET FORM ── */
document.getElementById("resetFormBtn").addEventListener("click", function () {
  form.reset();
  document.querySelectorAll(".invalid").forEach(el => el.classList.remove("invalid"));
  document.querySelectorAll(".field-error").forEach(el => el.textContent = "");
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  document.querySelector('.pill[data-value="normal"]').classList.add("active");
  document.getElementById("priority").value = "normal";
  form.classList.remove("hidden");
  successEl.classList.add("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});
