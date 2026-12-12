// Portfolio analytics cookie notice (owner decision 2026-11-28; AI-CORE/skills/sa-skill-google-analytics/
// references/web-cookie-notice-standard.md). Same-origin classic script in <head>, loaded from the shared layout.
// GA4 starts on the first page view with analytics_storage granted; ads signals stay denied (these sites run
// no ads). "Got it" stores the choice; the inline "reject" button stores denied, sends the denied consent
// update, sets ga-disable-<id>, and deletes every _ga cookie. If this file is blocked, gtag.js never loads.
(function () {
  var script = document.currentScript;
  var id = script && script.getAttribute('data-ga-id');
  if (!id || !/^G-[A-Z0-9]{4,}$/.test(id)) return;
  var KEY = 'ga-consent';
  var DISABLE = 'ga-disable-' + id;
  var root = document.documentElement;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked: default (granted) */ }
  var rejected = saved === 'denied';
  window.gtag('consent', 'default', { analytics_storage: rejected ? 'denied' : 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('set', 'ads_data_redaction', true);
  if (!saved) root.classList.add('ga-notice-pending');

  var started = false;
  function start() {
    if (started) return;
    started = true;
    window.gtag('js', new Date());
    window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  // Every _ga and _ga_<id> cookie, host-only and on each parent domain.
  function clearGaCookies() {
    var parts = location.hostname.split('.');
    var domains = ['', location.hostname];
    for (var i = 0; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name !== '_ga' && name.indexOf('_ga_') !== 0) return;
      domains.forEach(function (d) { document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); });
    });
  }
  function store(value) { try { localStorage.setItem(KEY, value); } catch (e) { /* storage blocked */ } }

  if (rejected) { window[DISABLE] = true; clearGaCookies(); } else { start(); }

  function close() { root.classList.remove('ga-notice-pending', 'ga-notice-open'); }
  function grant() {
    store('granted');
    window[DISABLE] = false;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    start();
    close();
  }
  function reject() {
    store('denied');
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
    window[DISABLE] = true;
    clearGaCookies();
    close();
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-ga-accept],[data-ga-reject],[data-ga-open],a[href]') : null;
    if (!t) return;
    if (t.hasAttribute('data-ga-accept')) { grant(); return; }
    if (t.hasAttribute('data-ga-reject')) { reject(); return; }
    if (t.hasAttribute('data-ga-open')) {
      root.classList.add('ga-notice-open');
      var accept = document.querySelector('[data-ga-notice] [data-ga-accept]');
      if (accept) accept.focus();
      return;
    }
    // GA4 key event: click on an official store link (only while analytics is on).
    var host = t.hostname || '';
    var storeName = /(^|\.)apps\.apple\.com$|(^|\.)itunes\.apple\.com$/.test(host) ? 'app_store' : /(^|\.)play\.google\.com$/.test(host) ? 'google_play' : '';
    if (storeName && window[DISABLE] !== true) {
      window.gtag('event', 'app_store_click', { page_path: location.pathname, link_url: t.href, store: storeName, transport_type: 'beacon' });
    }
  }, true);
}());
