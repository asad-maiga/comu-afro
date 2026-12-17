/**
 * Interface strings: I.t('section.key', lang) resolves from src/locales/<lang>.js,
 * falling back to the default language, then to the key itself.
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

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.I18n = { t };
})(window);
