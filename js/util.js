/**
 * Small shared helpers. No dependencies.
 */
(function (root) {
  'use strict';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function emit(name, detail) {
    if (typeof root.dispatchEvent !== 'function' || typeof root.CustomEvent !== 'function') return;
    root.dispatchEvent(new root.CustomEvent(name, { detail: detail }));
  }

  function announce(message) {
    var el = root.document && root.document.getElementById('live');
    if (el) el.textContent = message;
  }

  function uid(prefix) {
    return (prefix || 'id') + '-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  /** Tropical sign from month and day. No year. Empty when the date is missing. */
  function zodiacFor(month, day) {
    var m = Number(month);
    var d = Number(day);
    if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return '';
    var key = m * 100 + d;
    var sign = 'capricorn';
    [
      [120, 'aquarius'],
      [219, 'pisces'],
      [321, 'aries'],
      [420, 'taurus'],
      [521, 'gemini'],
      [621, 'cancer'],
      [723, 'leo'],
      [823, 'virgo'],
      [923, 'libra'],
      [1023, 'scorpio'],
      [1122, 'sagittarius'],
      [1222, 'capricorn'],
    ].forEach(function (row) {
      if (key >= row[0]) sign = row[1];
    });
    return sign;
  }

  root.Util = {
    esc: esc,
    emit: emit,
    announce: announce,
    uid: uid,
    clamp: clamp,
    zodiacFor: zodiacFor,
  };
})(typeof window !== 'undefined' ? window : globalThis);
