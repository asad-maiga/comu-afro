/**
 * Internationalization Helper (en / fr / tr)
 * Resolves UI strings from local locale bundles with English fallback.
 */
(function (global) {
  'use strict';

  const DOM = global.COMU_AFRO.DOM;
  const CONFIG = global.COMU_AFRO.CONFIG;

  function t(path, lang = DOM.getLang()) {
    const locales = global.COMU_AFRO.LOCALES || {};
    const bundle = locales[lang] || locales[CONFIG.defaultLanguage] || {};
    const fallback = locales[CONFIG.defaultLanguage] || {};

    const resolvePath = (obj) =>
      path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

    const val = resolvePath(bundle);
    if (val !== undefined) return val;
    const fbVal = resolvePath(fallback);
    return fbVal !== undefined ? fbVal : path;
  }

  function applyStaticTranslations(root = document) {
    const lang = DOM.getLang();
    if (DOM.applyDocLang) {
      DOM.applyDocLang(lang);
    } else {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
    for (const node of root.querySelectorAll('[data-i18n]')) {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key, lang);
    }
    for (const node of root.querySelectorAll('[data-i18n-placeholder]')) {
      const key = node.getAttribute('data-i18n-placeholder');
      if (key) node.setAttribute('placeholder', t(key, lang));
    }
  }

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.I18n = { t, applyStaticTranslations };
})(window);
