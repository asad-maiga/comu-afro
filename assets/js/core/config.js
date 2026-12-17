/**
 * Central Application Configuration
 * Public frontend demonstration — static JS fixtures + visitor language preference only.
 */
(function (global) {
  'use strict';

  const APP_CONFIG = Object.freeze({
    appId: 'comu_afro_demo',
    langKey: 'comu_afro_demo_v1_lang',
    timezone: 'Europe/Istanbul',
    supportedLanguages: ['en', 'fr', 'tr', 'ar', 'pt'],
    rtlLanguages: ['ar'],
    languageMeta: {
      en: { name: 'English', dir: 'ltr', intl: 'en-GB' },
      fr: { name: 'Français', dir: 'ltr', intl: 'fr-FR' },
      tr: { name: 'Türkçe', dir: 'ltr', intl: 'tr-TR' },
      ar: { name: 'العربية', dir: 'rtl', intl: 'ar' },
      pt: { name: 'Português', dir: 'ltr', intl: 'pt-PT' }
    },
    defaultLanguage: 'en',
    isDemoMode: true,
    /**
     * Free form backend (no paid server needed). Leave endpoint empty to keep
     * forms in demo mode (nothing is sent). Supported, both free tiers:
     *  - Formspree:  endpoint 'https://formspree.io/f/XXXXXXXX'  (accessKey unused)
     *  - Web3Forms:  endpoint 'https://api.web3forms.com/submit', accessKey 'your-key'
     * Both values are public by design and safe to commit.
     */
    forms: Object.freeze({
      endpoint: 'https://formspree.io/f/xgayzbky',
      accessKey: ''
    })
  });

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONFIG = APP_CONFIG;
})(window);
