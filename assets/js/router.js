/**
 * router.js
 * Intercepts same-origin <a> clicks, applies fade transitions, marks active nav
 * links, and exposes URL query params (e.g. ?doctor=ID on booking.html).
 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // ── Page-enter animation ─────────────────────────────────────────────────
    document.body.classList.add('page-enter');
    setTimeout(function () {
      document.body.classList.remove('page-enter');
    }, 200);

    // ── Mark active nav link ─────────────────────────────────────────────────
    var path = window.location.pathname;
    document.querySelectorAll('a[href]').forEach(function (a) {
      try {
        var url = new URL(a.href, window.location.origin);
        if (url.pathname === path && url.pathname !== '/') {
          a.classList.add('active');
        }
      } catch (e) {}
    });

    // ── Intercept local navigation ───────────────────────────────────────────
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a) return;
      try {
        var url = new URL(a.href, window.location.origin);
        // Skip: external, anchor-only, download, target=_blank
        if (url.origin !== window.location.origin) return;
        if (a.getAttribute('href').startsWith('#')) return;
        if (a.hasAttribute('download')) return;
        if (a.target === '_blank') return;

        e.preventDefault();
        document.body.classList.add('page-exit');
        var dest = a.href;
        setTimeout(function () {
          window.location.href = dest;
        }, 200);
      } catch (e) {}
    });

    // ── Expose router params ─────────────────────────────────────────────────
    var params = new URLSearchParams(window.location.search);
    window.ROUTER_PARAMS = { doctorId: params.get('doctor') };
  });
})();
