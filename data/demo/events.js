/**
 * Club events.
 *
 * Only events approved by the Club Advisor and the university may be published
 * as official club events. Add an event here only after that approval. While the
 * list is empty, the events page shows a short note and the activity areas.
 *
 * Template (copy into the array below and fill in):
 *
 *   {
 *     id: 'evt-2027-africa-days',          // unique
 *     slug: 'africa-cultural-days-2027',   // used in the URL: event.html?slug=...
 *     category: 'culture',                 // culture | academic | community | career | social
 *     status: 'published',
 *     allowRegistration: true,             // shows the registration form
 *     startDate: '2027-04-15T18:00:00+03:00',
 *     location: { tr: 'ÇOMÜ Terzioğlu Yerleşkesi …', en: '…', fr: '…', ar: '…', pt: '…' },
 *     title:    { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     summary:  { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     description: { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     coverMediaId: 'med-cultural',        // a media id from albums.js
 *     albumId: null
 *   }
 *
 * Missing languages fall back to English, so tr + en is enough to start.
 */
(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  global.COMU_AFRO.DEMO_DATA.events = function () {
    return [];
  };
})(window);
