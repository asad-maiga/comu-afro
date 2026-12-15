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

  function clear(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function getLang() {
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
    const localeMap = { en: 'en-GB', fr: 'fr-FR', tr: 'tr-TR', ar: 'ar', pt: 'pt-PT' };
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
      return new Intl.DateTimeFormat(localeMap[lang] || 'en-GB', options).format(date);
    } catch (_err) {
      return date.toISOString().slice(0, 10);
    }
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64) || `item-${Date.now()}`;
  }

  function isSafeUrl(url) {
    if (!url) return false;
    const trimmed = String(url).trim();
    if (trimmed.startsWith('#') || trimmed.startsWith('/')) return true;
    try {
      const parsed = new URL(trimmed, global.location.origin);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
    } catch (_err) {
      return false;
    }
  }

  function getQueryParam(name) {
    return new URLSearchParams(global.location.search).get(name) || '';
  }

  function showToast(message, type = 'info') {
    let region = document.getElementById('comu-afro-toast-region');
    if (!region) {
      region = el('div', { id: 'comu-afro-toast-region', className: 'toast-region', 'aria-live': 'polite' });
      document.body.appendChild(region);
    }
    const toast = el('div', { className: `toast toast--${type}` }, [
      el('span', { text: message }),
      el('button', {
        type: 'button',
        className: 'btn btn--sm btn--ghost',
        style: 'min-height:28px;padding:0.15rem 0.5rem;color:#fff;border-color:rgba(255,255,255,0.3);background:transparent;',
        text: '×',
        'aria-label': 'Dismiss notification',
        onClick: () => toast.remove()
      })
    ]);
    region.appendChild(toast);
    global.setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 4200);
  }

  /**
   * Native <dialog> confirmation helper.
   */
  function confirmDialog({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false }) {
    return new Promise((resolve) => {
      const dialog = el('dialog', {
        className: 'modal',
        'aria-labelledby': 'comu-afro-confirm-title'
      });

      const form = el('form', { method: 'dialog' }, [
        el('div', { className: 'modal__header' }, [
          el('h1', { id: 'comu-afro-confirm-title', className: 'modal__title', text: title }),
          el('button', {
            type: 'submit',
            value: 'cancel',
            className: 'btn btn--sm btn--ghost',
            text: '×',
            'aria-label': cancelLabel
          })
        ]),
        el('div', { className: 'modal__body' }, [
          el('p', { text: message })
        ]),
        el('div', { className: 'modal__footer' }, [
          el('button', {
            type: 'submit',
            value: 'cancel',
            className: 'btn btn--ghost',
            autofocus: true,
            text: cancelLabel
          }),
          el('button', {
            type: 'submit',
            value: 'confirm',
            className: `btn ${danger ? 'btn--danger' : 'btn--primary'}`,
            text: confirmLabel
          })
        ])
      ]);

      dialog.appendChild(form);
      document.body.appendChild(dialog);

      dialog.addEventListener('close', () => {
        const result = dialog.returnValue === 'confirm';
        dialog.returnValue = '';
        dialog.remove();
        resolve(result);
      });

      dialog.showModal();
    });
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
    clear,
    getLang,
    setLang,
    pickLocalized,
    formatDate,
    formatBytes,
    slugify,
    isSafeUrl,
    getQueryParam,
    showToast,
    confirmDialog,
    enableDialogLightDismiss
  };
})(window);
