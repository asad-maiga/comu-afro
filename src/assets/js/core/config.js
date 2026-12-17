/**
 * Central Application Configuration
 * Static site configuration: languages, timezone and form delivery.
 */
(function (global) {
  'use strict';

  const APP_CONFIG = Object.freeze({
    langKey: 'comu_afro_demo_v1_lang',
    timezone: 'Europe/Istanbul',
    supportedLanguages: ['en', 'fr', 'tr', 'ar', 'pt'],
    rtlLanguages: ['ar'],
    languageMeta: {
      en: { name: 'English', intl: 'en-GB' },
      fr: { name: 'Français', intl: 'fr-FR' },
      tr: { name: 'Türkçe', intl: 'tr-TR' },
      ar: { name: 'العربية', intl: 'ar' },
      pt: { name: 'Português', intl: 'pt-PT' }
    },
    defaultLanguage: 'en',
    /**
     * Formspree form endpoint (free plan). It is public by design and safe to
     * commit. Leave it empty and the forms say plainly that nothing is sent.
     */
    forms: Object.freeze({
      endpoint: 'https://formspree.io/f/xgayzbky'
    })
  });

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONFIG = APP_CONFIG;
})(window);
