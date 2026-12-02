(function () {
  'use strict';

  const GA_ID = 'G-TCB4S4BPWH';
  const CLARITY_ID = 'xu58plvbwu';
  const DEBUG_STORAGE_KEY = 'evolo_ga_debug';
  let loaded = false;
  let loading = false;
  let debugConfigured = false;
  let debugBadge = null;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function wantsDebug() {
    try {
      if (/(?:^|[?&])ga_debug=1(?:&|$)/.test(window.location.search)) {
        sessionStorage.setItem(DEBUG_STORAGE_KEY, '1');
        return true;
      }
      if (/(?:^|[?&])ga_debug=0(?:&|$)/.test(window.location.search)) {
        sessionStorage.removeItem(DEBUG_STORAGE_KEY);
        return false;
      }
      return sessionStorage.getItem(DEBUG_STORAGE_KEY) === '1';
    } catch {
      try {
        return /(?:^|[?&])ga_debug=1(?:&|$)/.test(window.location.search);
      } catch {
        return false;
      }
    }
  }

  function setDebugBadge(text, state) {
    if (!wantsDebug()) return;
    if (!debugBadge) {
      debugBadge = document.createElement('div');
      debugBadge.id = 'evolo-ga-debug-badge';
      debugBadge.setAttribute('role', 'status');
      debugBadge.style.cssText =
        'position:fixed;z-index:2147483647;left:12px;bottom:12px;max-width:min(92vw,340px);' +
        'padding:10px 12px;border-radius:8px;font:12px/1.4 ui-monospace,Menlo,monospace;' +
        'color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.28);pointer-events:none;';
      (document.body || document.documentElement).appendChild(debugBadge);
    }
    const colors = {
      loading: '#334155',
      ok: '#166534',
      error: '#991b1b',
      warn: '#9a3412',
    };
    debugBadge.style.background = colors[state] || colors.loading;
    debugBadge.textContent = text;
  }

  /* Consent Mode v2 default: denied until banner accept (or debug force) */
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500,
  });

  function trackEvent(name, params) {
    if (typeof window.gtag !== 'function') return;
    const payload = params ? { ...params } : {};
    if (wantsDebug()) payload.debug_mode = true;
    if (Object.keys(payload).length) {
      window.gtag('event', name, payload);
    } else {
      window.gtag('event', name);
    }
  }

  function loadMicrosoftClarity() {
    if (wantsDebug()) {
      /* In debug saltiamo Clarity: ci serve solo verificare GA4 */
      return;
    }
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  function applyDebugConfig() {
    if (!wantsDebug() || debugConfigured) return;
    debugConfigured = true;
    gtag('config', GA_ID, {
      anonymize_ip: true,
      debug_mode: true,
      send_page_view: true,
    });
    trackEvent('debug_ping', { source: 'evolo_debug' });
  }

  function loadGoogleAnalytics(options) {
    const opts = options || {};
    const forceDebug = !!opts.forceDebug || wantsDebug();

    if (forceDebug) {
      setDebugBadge('GA debug · carico gtag…', 'loading');
      /* Per DebugView serve analytics_storage granted + debug_mode */
      gtag('consent', 'update', {
        analytics_storage: 'granted',
      });
    }

    if (loaded) {
      if (forceDebug) applyDebugConfig();
      if (forceDebug) setDebugBadge('GA debug · attivo (' + GA_ID + ')', 'ok');
      return;
    }
    if (loading) return;
    loading = true;

    if (!forceDebug) {
      gtag('consent', 'update', {
        analytics_storage: 'granted',
      });
    }

    const config = { anonymize_ip: true, send_page_view: true };
    if (forceDebug) {
      config.debug_mode = true;
      debugConfigured = true;
    }

    /* Standard GA bootstrap: stub queue first, then load library */
    gtag('js', new Date());
    gtag('config', GA_ID, config);

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    script.onload = function () {
      loaded = true;
      loading = false;
      if (forceDebug) {
        trackEvent('debug_ping', { source: 'evolo_debug' });
        setDebugBadge('GA debug · OK · ' + GA_ID + ' · apri DebugView', 'ok');
      }
    };
    script.onerror = function () {
      loading = false;
      if (forceDebug) {
        setDebugBadge(
          'GA BLOCCATO · AdBlock/VPN/rete. Disattiva blocchi su googletagmanager.com',
          'error'
        );
      }
    };
    document.head.appendChild(script);

    loadMicrosoftClarity();
  }

  function isWhatsAppHref(href) {
    if (!href) return false;
    const value = href.toLowerCase();
    return (
      value.includes('wa.me/') ||
      value.includes('whatsapp.com') ||
      value.includes('api.whatsapp.com')
    );
  }

  function bindConversionClicks() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href') || '';
      const hrefLower = href.toLowerCase();

      if (link.id === 'sticky-cta' || link.classList.contains('sticky-cta')) {
        trackEvent('clic_cta_sticky');
        return;
      }

      if (hrefLower.startsWith('mailto:')) {
        trackEvent('clic_email');
        return;
      }

      if (isWhatsAppHref(href)) {
        trackEvent('clic_whatsapp');
        return;
      }

      if (hrefLower.includes('g.page/')) {
        trackEvent('clic_recensione');
        return;
      }

      if (hrefLower.includes('instagram.com') || hrefLower.includes('tiktok.com')) {
        trackEvent('clic_social', {
          network: hrefLower.includes('instagram.com') ? 'instagram' : 'tiktok',
        });
        return;
      }

      if (
        hrefLower.includes('visitamedical') ||
        hrefLower.includes('civicos') ||
        hrefLower.includes('caladelsol') ||
        hrefLower.includes('lifestylelimitless') ||
        hrefLower.includes('limitless-lifestyle')
      ) {
        trackEvent('clic_portfolio');
        return;
      }

      if (
        href === '#contatti' ||
        hrefLower.endsWith('#contatti') ||
        hrefLower.includes('index.html#contatti')
      ) {
        trackEvent('clic_cta_contatti');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindConversionClicks);
  } else {
    bindConversionClicks();
  }

  /* ?ga_debug=1: forza GA + debug_mode anche senza banner (solo test proprietario) */
  if (wantsDebug()) {
    const bootDebug = function () {
      setDebugBadge('GA debug · avvio…', 'loading');
      loadGoogleAnalytics({ forceDebug: true });
    };
    if (document.body) {
      bootDebug();
    } else {
      document.addEventListener('DOMContentLoaded', bootDebug);
    }
  }

  window.EvoloAnalytics = {
    load: loadGoogleAnalytics,
    trackEvent: trackEvent,
    wantsDebug: wantsDebug,
    measurementId: GA_ID,
  };
})();
