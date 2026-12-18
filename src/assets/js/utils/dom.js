/**
 * Safe DOM, Formatting, and UI Helper Utilities
 * Always renders content via textContent or safe element creation,
 * never injecting untrusted HTML.
 */
(function (global) {
  'use strict';

  const CONFIG = global.COMU_AFRO.CONFIG;

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === 'className') {
        node.className = value;
      } else if (key === 'text') {
        node.textContent = String(value);
      } else if (key === 'dataset' && typeof value === 'object') {
        for (const [dk, dv] of Object.entries(value)) {
          node.dataset[dk] = String(dv);
        }
      } else if (key.startsWith('on') && typeof value === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (value === true) {
        node.setAttribute(key, '');
      } else {
        node.setAttribute(key, String(value));
      }
    }
    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === 'string' || typeof child === 'number') {
        node.appendChild(document.createTextNode(String(child)));
      } else {
        node.appendChild(child);
      }
    }
    return node;
  }

  /**
   * <img> for a photo shown small (cards, carousel, album grid). It loads the
   * 800 px copy in assets/images/photos/thumbs/ and falls back to the full
   * photo if that copy does not exist. `data-full` keeps the full path.
   */
  // For a large photo: phones get the 800px copy, wide or sharp screens the full one.
  function photoSrcset(src) {
    if (!/\/photos\/[^/]+$/.test(src || '')) return null;
    return `${src.replace('/photos/', '/photos/thumbs/')} 800w, ${src} 1600w`;
  }

  function thumbImg(src, attrs = {}) {
    const { focus, ...rest } = attrs;
    const isPhoto = /\/photos\/[^/]+$/.test(src || '');
    const style = focus
      ? `object-position:${focus};${rest.style ? ' ' + rest.style : ''}`
      : rest.style;
    return el('img', {
      ...rest,
      style,
      src: isPhoto ? src.replace('/photos/', '/photos/thumbs/') : src,
      'data-full': src,
      onError: isPhoto
        ? (ev) => { if (ev.target.getAttribute('src') !== src) ev.target.setAttribute('src', src); }
        : null
    });
  }

  function truncateWords(text, maxLen = 110) {
    const str = String(text || '').trim();
    if (str.length <= maxLen) return str;
    const cut = str.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[,;:\-—]+$/, '');
    return (cut || str.slice(0, maxLen)) + '…';
  }

  function arrow(glyph = '→') {
    return el('span', { className: 'dir-arrow', 'aria-hidden': 'true', text: glyph });
  }

  function clear(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  /** Language named in the address (?lang=tr), so each language has its own link for search engines and sharing. */
  function urlLang() {
    try {
      const code = new URLSearchParams(global.location.search).get('lang');
      return code && CONFIG.supportedLanguages.includes(code) ? code : '';
    } catch (_err) {
      return '';
    }
  }

  function getLang() {
    const fromUrl = urlLang();
    if (fromUrl) {
      try {
        global.localStorage.setItem(CONFIG.langKey, fromUrl);
      } catch (_err) {
        // ignore
      }
      return fromUrl;
    }
    try {
      const saved = global.localStorage.getItem(CONFIG.langKey);
      if (saved && CONFIG.supportedLanguages.includes(saved)) return saved;
    } catch (_err) {
      // ignore
    }
    // First visit: follow the browser language when we support it.
    const prefs = global.navigator && (global.navigator.languages || [global.navigator.language]);
    for (const pref of prefs || []) {
      const code = String(pref || '').slice(0, 2).toLowerCase();
      if (CONFIG.supportedLanguages.includes(code)) return code;
    }
    return CONFIG.defaultLanguage;
  }

  function getDir(lang = getLang()) {
    return (CONFIG.rtlLanguages || ['ar']).includes(lang) ? 'rtl' : 'ltr';
  }

  function applyDocLang(lang = getLang()) {
    document.documentElement.lang = lang;
    document.documentElement.dir = getDir(lang);
  }

  function setLang(lang) {
    if (!CONFIG.supportedLanguages.includes(lang)) return;
    try {
      global.localStorage.setItem(CONFIG.langKey, lang);
    } catch (_err) {
      // ignore
    }
    // Keep an address that names a language in step with the choice.
    if (urlLang()) {
      try {
        const url = new URL(global.location.href);
        url.searchParams.set('lang', lang);
        global.history.replaceState(global.history.state, '', url);
      } catch (_err) {
        // ignore
      }
    }
    applyDocLang(lang);
  }

  /**
   * Pick localized value from an object { en, fr, tr, ar, pt } with safe fallback.
   */
  function pickLocalized(map, lang = getLang()) {
    if (!map) return '';
    if (typeof map === 'string') return map;
    return map[lang] || map[CONFIG.defaultLanguage] || map.en || map.fr || map.tr || map.ar || map.pt || '';
  }

  function formatDate(isoString, lang = getLang(), withTime = false) {
    if (!isoString) return '';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    const options = {
      timeZone: CONFIG.timezone,
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    if (withTime) {
      options.hour = '2-digit';
      options.minute = '2-digit';
    }
    try {
      return new Intl.DateTimeFormat(CONFIG.languageMeta[lang]?.intl || 'en-GB', options).format(date);
    } catch (_err) {
      return date.toISOString().slice(0, 10);
    }
  }

  function getQueryParam(name) {
    return new URLSearchParams(global.location.search).get(name) || '';
  }

  /** The #fragment of the address, decoded; empty when missing or malformed. */
  function getHashId() {
    try {
      return decodeURIComponent(global.location.hash.slice(1));
    } catch (_err) {
      return '';
    }
  }

  /**
   * Fallback light-dismiss for browsers without <dialog closedby="any">.
   */
  function enableDialogLightDismiss(dialog) {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    dialog.addEventListener('click', (e) => {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dialog.close();
      }
    });
  }

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DOM = {
    el,
    thumbImg,
    photoSrcset,
    truncateWords,
    arrow,
    clear,
    getLang,
    setLang,
    pickLocalized,
    applyDocLang,
    formatDate,
    getQueryParam,
    urlLang,
    getHashId,
    enableDialogLightDismiss
  };
})(window);
