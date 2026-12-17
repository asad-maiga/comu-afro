/**
 * Club announcements.
 *
 * Publish only approved announcements. Template (copy into the array below):
 *
 *   {
 *     id: 'ann-2027-general-assembly',     // unique
 *     slug: 'general-assembly-spring-2027', // used in the URL: announcement.html?slug=...
 *     status: 'published',                 // 'draft' hides it
 *     pinned: false,                       // true keeps it at the top
 *     category: 'Duyuru',                  // short label shown as a tag
 *     publishedAt: '2027-03-01T10:00:00+03:00',
 *     expiresAt: null,                     // optional ISO date; hidden after this date
 *     title:   { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     summary: { tr: '…', en: '…' },
 *     body:    { tr: '…', en: '…' }
 *   }
 *
 * Missing languages fall back to English, so tr + en is enough to start.
 */
(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONTENT = global.COMU_AFRO.CONTENT || {};

  global.COMU_AFRO.CONTENT.announcements = function () {
    // Add announcements here once approved. Events not approved by the university are never announced as official.
    return [];
  };
})(window);
