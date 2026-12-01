/**
 * Ads and analytics. Nothing loads until an ID is set in CS.analytics.
 * IDs are public once the page is live. Do not put a secret here.
 */
(function (root) {
  'use strict';

  function cfg() {
    return (root.CS && root.CS.analytics) || {};
  }

  function installMeta(id) {
    if (!/^\d{8,20}$/.test(id) || root.fbq) return;
    var queue = function () {
      queue.callMethod ? queue.callMethod.apply(queue, arguments) : queue.queue.push(arguments);
    };
    queue.queue = [];
    queue.loaded = true;
    queue.version = '2.0';
    root.fbq = queue;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    root.fbq('init', id);
    root.fbq('track', 'PageView');
  }

  function installTikTok(id) {
    if (!/^[A-Za-z0-9]{10,40}$/.test(id) || root.ttq) return;
    var ttq = root.ttq = [];
    ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie'];
    ttq.setAndDefer = function (obj, method) {
      obj[method] = function () {
        obj.push([method].concat([].slice.call(arguments, 0)));
      };
    };
    ttq.methods.forEach(function (method) { ttq.setAndDefer(ttq, method); });
    ttq.load = function (pixelId) {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=' + encodeURIComponent(pixelId) + '&lib=ttq';
      document.head.appendChild(script);
    };
    ttq.load(id);
    ttq.page();
  }

  function installGa(id) {
    if (!/^G-[A-Z0-9]+$/.test(id) || root.gtag) return;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
    root.dataLayer = root.dataLayer || [];
    root.gtag = function () { root.dataLayer.push(arguments); };
    root.gtag('js', new Date());
    root.gtag('config', id);
  }

  var MAP = {
    ViewContent: { meta: 'ViewContent', tiktok: 'ViewContent', ga: 'view_item' },
    AddToCart: { meta: 'AddToCart', tiktok: 'AddToCart', ga: 'add_to_cart' },
    InitiateCheckout: { meta: 'InitiateCheckout', tiktok: 'InitiateCheckout', ga: 'begin_checkout' },
    Lead: { meta: 'Lead', tiktok: 'SubmitForm', ga: 'generate_lead' },
  };

  function event(name, params) {
    var map = MAP[name];
    var ads = cfg();
    if (!map) return;
    if (!ads.metaPixelId && !ads.tiktokPixelId && !ads.ga4MeasurementId) return;
    var payload = params || {};
    if (root.fbq && ads.metaPixelId) root.fbq('track', map.meta, payload);
    if (root.ttq && ads.tiktokPixelId && root.ttq.track) root.ttq.track(map.tiktok, payload);
    if (root.gtag && ads.ga4MeasurementId) root.gtag('event', map.ga, payload);
  }

  function install() {
    var ads = cfg();
    if (ads.metaPixelId) installMeta(String(ads.metaPixelId));
    if (ads.tiktokPixelId) installTikTok(String(ads.tiktokPixelId));
    if (ads.ga4MeasurementId) installGa(String(ads.ga4MeasurementId));
  }

  root.Analytics = { install: install, event: event };
})(typeof window !== 'undefined' ? window : globalThis);
