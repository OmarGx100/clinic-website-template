/**
 * components.js
 * Renders shared UI components (nav, footer, alert bar, modal, toast,
 * scroll-to-top) into placeholder divs on every page.
 * Must run after DOM is ready — uses DOMContentLoaded.
 * No ES modules. No build step. Plain JS.
 *
 * Security note: innerHTML is used ONLY for fully-static developer-written
 * markup (SVG icons, structural divs, hard-coded link text). All CLINIC_CONFIG
 * strings and user-sourced content are set via .textContent or DOM methods.
 */
(function () {
  'use strict';

  // ── Helpers ────────────────────────────────────────────────────────────────

  /** Create an element, set textContent safely, apply optional attrs. */
  function el(tag, text, attrs) {
    var node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = text;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k]);
      });
    }
    return node;
  }

  // ── Nav ───────────────────────────────────────────────────────────────────

  function buildNav(cfg) {
    var navLinks  = cfg.navLinks  || [];
    var shortName = cfg.shortName || '';

    // ── desktop link list ──────────────────────────────────────────────────
    var ulDesktop = document.createElement('ul');
    ulDesktop.className = 'nav-links';

    navLinks.forEach(function (link, i) {
      var li = document.createElement('li');
      var a  = el('a', link.label);           // textContent — safe
      a.setAttribute('href', link.href);
      if (i === navLinks.length - 1) {        // last link = CTA
        a.className = 'btn btn-primary btn-sm';
      }
      li.appendChild(a);
      ulDesktop.appendChild(li);
    });

    // ── mobile link list ───────────────────────────────────────────────────
    var ulMobile = document.createElement('ul');
    navLinks.forEach(function (link) {
      var li = document.createElement('li');
      var a  = el('a', link.label);           // textContent — safe
      a.setAttribute('href', link.href);
      li.appendChild(a);
      ulMobile.appendChild(li);
    });

    // ── nav wrapper (100% static structural markup, no config strings) ─────
    var nav = document.createElement('nav');
    nav.className = 'nav';
    nav.id = 'nav';

    /* safe: purely static HTML authored by developer — no user/config data */
    nav.innerHTML = '<div class="container"><div class="nav-inner">'
      + '<a href="index.html" class="nav-logo" id="nav-logo-link">'
      + '<div class="nav-logo-mark">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true">'
      + '<path d="M12 2v20M2 12h20" stroke-linecap="round" stroke="currentColor"/>'
      + '</svg></div>'
      + '<div class="nav-logo-text">'
      + '<span id="nav-logo-name"></span>'    // filled via textContent below
      + '<span>Medical Centre</span>'
      + '</div></a>'
      + '<div id="nav-links-slot"></div>'     // replaced with DOM-built <ul>
      + '<button class="nav-burger" id="nav-burger" aria-label="Open navigation menu">'
      + '<span></span><span></span><span></span>'
      + '</button>'
      + '</div></div>';

    // Safe: textContent, not innerHTML
    nav.querySelector('#nav-logo-name').textContent = shortName;

    // Replace slot with DOM-built link list (no innerHTML involved)
    nav.querySelector('#nav-links-slot').replaceWith(ulDesktop);

    // ── mobile drawer ──────────────────────────────────────────────────────
    var mobileDrawer = document.createElement('div');
    mobileDrawer.className = 'nav-mobile';
    mobileDrawer.id = 'nav-mobile';
    mobileDrawer.setAttribute('role', 'dialog');
    mobileDrawer.setAttribute('aria-modal', 'true');

    var closeBtn = document.createElement('button');
    closeBtn.className = 'nav-mobile-close';
    closeBtn.id = 'nav-mobile-close';
    closeBtn.setAttribute('aria-label', 'Close menu');
    closeBtn.textContent = '\u2715';          // ✕ via textContent — safe

    mobileDrawer.appendChild(closeBtn);
    mobileDrawer.appendChild(ulMobile);

    return { nav: nav, mobileDrawer: mobileDrawer };
  }

  function attachNavBehavior() {
    var nav         = document.getElementById('nav');
    var burger      = document.getElementById('nav-burger');
    var mobileNav   = document.getElementById('nav-mobile');
    var mobileClose = document.getElementById('nav-mobile-close');

    // Scroll → toggle .scrolled class
    window.addEventListener('scroll', function () {
      if (!nav) return;
      nav.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });

    // Burger → open mobile menu
    if (burger && mobileNav) {
      burger.addEventListener('click', function () {
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (mobileClose) mobileClose.focus();
      });
    }

    function closeMobileMenu() {
      if (mobileNav) mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (mobileClose) {
      mobileClose.addEventListener('click', closeMobileMenu);
    }

    // Clicking the backdrop closes the drawer
    if (mobileNav) {
      mobileNav.addEventListener('click', function (e) {
        if (e.target === mobileNav) closeMobileMenu();
      });
    }

    // Escape key closes mobile menu
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc')
          && mobileNav && mobileNav.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    // Mark active nav link
    var path = window.location.pathname;
    document.querySelectorAll('#nav a[href], #nav-mobile a[href]').forEach(function (a) {
      try {
        var url = new URL(a.href, window.location.origin);
        if (url.pathname === path && url.pathname !== '/') {
          a.classList.add('active');
        }
      } catch (e) {}
    });
  }

  // ── Footer ────────────────────────────────────────────────────────────────

  function buildFooter(cfg) {
    var footer    = document.createElement('footer');
    footer.className = 'footer';

    var name      = cfg.name    || '';
    var tagline   = cfg.tagline || '';
    var phone     = cfg.phone   || '';
    var email     = cfg.email   || '';
    var address   = cfg.address || '';
    var city      = cfg.city    || '';
    var year      = new Date().getFullYear();
    var footerCfg = cfg.footer  || {};

    var container = document.createElement('div');
    container.className = 'container';

    // ── Top grid ──────────────────────────────────────────────────────────
    var grid = document.createElement('div');
    grid.className = 'footer-grid';

    // Brand column — all text set via textContent
    var brandCol = document.createElement('div');
    brandCol.className = 'footer-brand';

    var brandName = el('div', name);          // textContent — safe
    brandName.className = 'footer-brand-name';

    var brandTagline = el('p', tagline);      // textContent — safe
    brandTagline.className = 'footer-tagline';

    var contactList = document.createElement('ul');
    contactList.className = 'footer-contact';

    var liPhone = document.createElement('li');
    var aPhone = el('a', phone, { href: 'tel:' + phone.replace(/\s/g, '') }); // safe
    liPhone.appendChild(aPhone);

    var liEmail = document.createElement('li');
    var aEmail = el('a', email, { href: 'mailto:' + email });                 // safe
    liEmail.appendChild(aEmail);

    var liAddr = document.createElement('li');
    liAddr.textContent = address + ', ' + city;                               // safe

    contactList.appendChild(liPhone);
    contactList.appendChild(liEmail);
    contactList.appendChild(liAddr);

    // Social icons — purely static SVG/structural markup, no config data
    var socials = document.createElement('div');
    socials.className = 'footer-socials';
    /* safe: fully static authored markup, no user/config strings */
    socials.innerHTML = ''
      + '<a href="#" aria-label="Facebook" class="footer-social-link">'
      + '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
      + '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'
      + '</svg></a>'
      + '<a href="#" aria-label="Twitter / X" class="footer-social-link">'
      + '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
      + '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>'
      + '</svg></a>'
      + '<a href="#" aria-label="Instagram" class="footer-social-link">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">'
      + '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>'
      + '<circle cx="12" cy="12" r="4"/>'
      + '<circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>'
      + '</svg></a>';

    brandCol.appendChild(brandName);
    brandCol.appendChild(brandTagline);
    brandCol.appendChild(contactList);
    brandCol.appendChild(socials);
    grid.appendChild(brandCol);

    // Link columns — link text set via textContent through el()
    var columns = [
      { heading: 'Company',  links: footerCfg.company  || [] },
      { heading: 'Services', links: footerCfg.services || [] },
      { heading: 'Patients', links: footerCfg.patient  || [] }
    ];

    columns.forEach(function (col) {
      var colEl = document.createElement('div');
      colEl.className = 'footer-col';

      var h = el('h4', col.heading);          // textContent — safe
      h.className = 'footer-col-heading';
      colEl.appendChild(h);

      var ul = document.createElement('ul');
      ul.className = 'footer-col-links';
      col.links.forEach(function (linkText) {
        var li = document.createElement('li');
        var a  = el('a', linkText, { href: '#' }); // textContent — safe
        li.appendChild(a);
        ul.appendChild(li);
      });
      colEl.appendChild(ul);
      grid.appendChild(colEl);
    });

    container.appendChild(grid);

    // ── Bottom bar ─────────────────────────────────────────────────────────
    var bottom = document.createElement('div');
    bottom.className = 'footer-bottom';

    // Build copyright via DOM — no innerHTML, name via textContent
    var copy = document.createElement('p');
    copy.className = 'footer-copy';
    copy.appendChild(document.createTextNode('\u00A9 ' + year + ' '));
    var copyBold = el('strong', name);        // textContent — safe
    copy.appendChild(copyBold);
    copy.appendChild(document.createTextNode('. All rights reserved.'));

    // Legal links — fully static authored text, no config data
    var legalLinks = document.createElement('div');
    legalLinks.className = 'footer-legal';
    /* safe: static authored text only */
    legalLinks.innerHTML = '<a href="#">Privacy Policy</a>'
      + '<a href="#">Terms of Use</a>'
      + '<a href="#">Accessibility</a>';

    bottom.appendChild(copy);
    bottom.appendChild(legalLinks);
    container.appendChild(bottom);
    footer.appendChild(container);
    return footer;
  }

  // ── Alert bar ─────────────────────────────────────────────────────────────

  function buildAlertBar() {
    var bar = document.createElement('div');
    bar.className = 'alert-bar';
    bar.id = 'alert-bar';
    bar.setAttribute('role', 'alert');

    var alertData = null;
    try {
      var raw = localStorage.getItem('clinic_alert');
      if (raw) alertData = JSON.parse(raw);
    } catch (e) {}

    var visible = alertData && alertData.visible === true;
    var message = (alertData && alertData.message) ? alertData.message : '';

    if (!visible) {
      bar.style.display = 'none';
    }

    var inner = document.createElement('div');
    inner.className = 'alert-bar-inner container';

    var msgEl = el('span', message);          // textContent — safe (user-editable)
    msgEl.className = 'alert-bar-msg';

    var dismiss = document.createElement('button');
    dismiss.className = 'alert-bar-dismiss';
    dismiss.setAttribute('aria-label', 'Dismiss alert');
    dismiss.textContent = '\u2715';           // textContent — safe
    dismiss.addEventListener('click', function () {
      bar.style.display = 'none';
    });

    inner.appendChild(msgEl);
    inner.appendChild(dismiss);
    bar.appendChild(inner);
    return bar;
  }

  // ── Modal ─────────────────────────────────────────────────────────────────

  function buildModal() {
    if (document.getElementById('modal-overlay')) return;

    var overlay = document.createElement('div');
    overlay.id = 'modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    // Static structural markup — close button text and class names only, no config data
    /* safe: static authored markup, no user/config strings */
    overlay.innerHTML = '<div class="modal">'
      + '<button class="modal-close" aria-label="Close modal">\u2715</button>'
      + '<div class="modal-body"></div>'
      + '</div>';

    document.body.appendChild(overlay);

    // Close on backdrop click
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) window.MODAL.close();
    });

    overlay.querySelector('.modal-close').addEventListener('click', function () {
      window.MODAL.close();
    });

    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc')
          && overlay.classList.contains('open')) {
        window.MODAL.close();
      }
    });

    // ── Public API ───────────────────────────────────────────────────────────
    window.MODAL = {
      /**
       * Open the modal with arbitrary HTML content.
       * Caller is responsible for sanitising contentHTML if it contains
       * user-generated data.
       */
      open: function (contentHTML) {
        var o = document.getElementById('modal-overlay');
        o.querySelector('.modal-body').innerHTML = contentHTML;
        o.classList.add('open');
        document.body.style.overflow = 'hidden';
      },
      close: function () {
        var o = document.getElementById('modal-overlay');
        o.classList.remove('open');
        document.body.style.overflow = '';
        o.querySelector('.modal-body').innerHTML = '';
      }
    };
  }

  // ── Toast ─────────────────────────────────────────────────────────────────

  function buildToast() {
    if (document.getElementById('toast')) return;

    var toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);

    window.TOAST = {
      show: function (msg, duration) {
        var t = document.getElementById('toast');
        t.textContent = msg;                  // textContent — safe
        t.classList.add('show');
        setTimeout(function () {
          t.classList.remove('show');
        }, duration || 3500);
      }
    };
  }

  // ── Scroll-to-top button ──────────────────────────────────────────────────

  function buildScrollTop() {
    if (document.querySelector('.scroll-top')) return;

    var btn = document.createElement('button');
    btn.className = 'scroll-top';
    btn.setAttribute('aria-label', 'Scroll to top');
    // Static SVG chevron — no config data
    /* safe: static authored SVG markup */
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="2" aria-hidden="true">'
      + '<polyline points="18 15 12 9 6 15"/>'
      + '</svg>';

    document.body.appendChild(btn);

    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Init ──────────────────────────────────────────────────────────────────

  document.addEventListener('DOMContentLoaded', function () {
    var cfg = window.CLINIC_CONFIG || {};

    // Nav
    var navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) {
      var navParts = buildNav(cfg);
      navPlaceholder.replaceWith(navParts.nav);

      var navEl = document.getElementById('nav');
      if (navEl && navEl.parentNode) {
        navEl.parentNode.insertBefore(navParts.mobileDrawer, navEl.nextSibling);
      } else {
        document.body.insertBefore(navParts.mobileDrawer, document.body.firstChild);
      }

      attachNavBehavior();
    }

    // Footer
    var footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
      footerPlaceholder.replaceWith(buildFooter(cfg));
    }

    // Alert bar
    var alertPlaceholder = document.getElementById('alert-bar-placeholder');
    if (alertPlaceholder) {
      alertPlaceholder.replaceWith(buildAlertBar());
    }

    // Shared overlays / globals
    buildModal();
    buildToast();
    buildScrollTop();
  });
})();
