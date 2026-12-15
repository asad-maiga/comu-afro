(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  function daysOffset(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString();
  }

  global.COMU_AFRO.DEMO_DATA.announcements = function () {
    // No verified dated announcements exist in the constitution; unapproved events cannot be published as official activities (Article 26).
    return [];
  };
})(window);
