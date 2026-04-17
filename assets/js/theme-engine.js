/**
 * theme-engine.js
 * Runs on every page load (no DOMContentLoaded needed — just needs <html>).
 * Reads window.CLINIC_CONFIG.brand for defaults, merges localStorage overrides,
 * then writes CSS custom properties to :root. Also applies terminology to body.
 */
(function () {
  var cfg = window.CLINIC_CONFIG || {};
  var brand = cfg.brand || {};

  // Read localStorage overrides safely
  var storedTheme = {};
  try {
    storedTheme = JSON.parse(localStorage.getItem('clinic_theme') || '{}');
  } catch (e) {}

  var merged = Object.assign({}, brand, storedTheme);
  var root = document.documentElement;

  // Color tokens
  if (merged.primary) root.style.setProperty('--primary', merged.primary);
  if (merged.accent)  root.style.setProperty('--accent',  merged.accent);
  if (merged.bg)      root.style.setProperty('--bg',      merged.bg);
  if (merged.text)    root.style.setProperty('--text',    merged.text);

  // Font tokens
  if (merged.fontBody)    root.style.setProperty('--font-body',    merged.fontBody);
  if (merged.fontDisplay) root.style.setProperty('--font-display', merged.fontDisplay);

  // Radius preset
  var radii = {
    rounded: { sm: '6px',  md: '14px', lg: '28px', xl: '56px' },
    sharp:   { sm: '2px',  md: '4px',  lg: '8px',  xl: '12px' },
    pill:    { sm: '50px', md: '50px', lg: '50px', xl: '50px' }
  };
  var radius = merged.radius || 'rounded';
  var r = radii[radius] || radii.rounded;
  root.style.setProperty('--radius-sm', r.sm);
  root.style.setProperty('--radius-md', r.md);
  root.style.setProperty('--radius-lg', r.lg);
  root.style.setProperty('--radius-xl', r.xl);

  // Logo override from localStorage (base64)
  var logo = null;
  try { logo = localStorage.getItem('clinic_logo'); } catch (e) {}
  if (logo) {
    // Nav logo img may not exist yet (DOM not ready). Defer to DOMContentLoaded.
    document.addEventListener('DOMContentLoaded', function () {
      var logoEl = document.getElementById('nav-logo-img');
      if (logoEl) { logoEl.src = logo; }
    });
  }

  // Terminology — merge config terms with localStorage overrides
  var configTerms = cfg.terms || {};
  var storedTerms = {};
  try {
    storedTerms = JSON.parse(localStorage.getItem('clinic_terms') || '{}');
  } catch (e) {}
  var mergedTerms = Object.assign({}, configTerms, storedTerms);

  // Apply as data attributes on body (CSS-driven label overrides).
  // Body may not exist yet; defer if needed.
  function applyTerms() {
    var body = document.body;
    if (!body) return;
    if (mergedTerms.patients)     body.setAttribute('data-term-patients',     mergedTerms.patients);
    if (mergedTerms.doctors)      body.setAttribute('data-term-doctors',      mergedTerms.doctors);
    if (mergedTerms.appointments) body.setAttribute('data-term-appointments', mergedTerms.appointments);
  }

  if (document.body) {
    applyTerms();
  } else {
    document.addEventListener('DOMContentLoaded', applyTerms);
  }
})();
