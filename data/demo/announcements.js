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
    // Add announcements here once approved. Events not approved by the university are never announced as official.
    return [];
  };
})(window);
