/**
 * Read-Only Static Data Service
 * Reads the site content from window.COMU_AFRO.CONTENT.
 * Keeps DOM rendering decoupled from data sources without any LocalStorage/IndexedDB persistence.
 */
(function (global) {
  'use strict';

  function getContent() {
    return global.COMU_AFRO && global.COMU_AFRO.CONTENT ? global.COMU_AFRO.CONTENT : {};
  }

  function readSettings() {
    const data = getContent();
    return typeof data.settings === 'function' ? data.settings() : {};
  }

  function readPageContent() {
    const data = getContent();
    return typeof data.pageContent === 'function' ? data.pageContent() : {};
  }

  function readEvents() {
    const data = getContent();
    return typeof data.events === 'function' ? data.events() : [];
  }

  function readAlbums() {
    const data = getContent();
    return typeof data.albums === 'function' ? data.albums() : [];
  }

  function readMedia() {
    const data = getContent();
    return typeof data.media === 'function' ? data.media() : [];
  }

  function readAnnouncements() {
    const data = getContent();
    return typeof data.announcements === 'function' ? data.announcements() : [];
  }

  function readLeadership() {
    const data = getContent();
    return {
      terms: typeof data.leadershipTerms === 'function' ? data.leadershipTerms() : [],
      members: typeof data.leadershipMembers === 'function' ? data.leadershipMembers() : []
    };
  }

  function readGuides() {
    const data = getContent();
    return typeof data.studentGuides === 'function' ? data.studentGuides() : [];
  }

  async function getSettings() {
    return readSettings();
  }

  async function getPageContent() {
    return readPageContent();
  }

  /**
   * Next session of a weekly event, as a Date. Türkiye has used a fixed UTC+3
   * offset all year since 2016, so local times are converted with that offset.
   * A session counts until its end time has passed.
   */
  const TR_OFFSET_MS = 3 * 3600 * 1000;
  function nextWeekly({ weekday, weekdays, start, end }, now = new Date()) {
    const days = Array.isArray(weekdays) ? weekdays : [weekday];
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    const local = new Date(now.getTime() + TR_OFFSET_MS);
    for (let i = 0; i < 8; i++) {
      const y = local.getUTCFullYear(), mo = local.getUTCMonth(), d = local.getUTCDate() + i;
      if (!days.includes(new Date(Date.UTC(y, mo, d)).getUTCDay())) continue;
      if (Date.UTC(y, mo, d, eh, em) - TR_OFFSET_MS <= now.getTime()) continue;
      return {
        start: new Date(Date.UTC(y, mo, d, sh, sm) - TR_OFFSET_MS),
        end: new Date(Date.UTC(y, mo, d, eh, em) - TR_OFFSET_MS)
      };
    }
    return null;
  }

  /**
   * Published events. A weekly event (`recurrence`) gets the date of its next
   * session as `startDate`; an event without a date keeps `startDate: null` and
   * counts as past. `startDate` may also be a plain date (YYYY-MM-DD) or a
   * year (YYYY) when the exact time is unknown.
   */
  async function getEvents() {
    const list = readEvents()
      .filter((ev) => ev.status === 'published')
      .map((ev) => {
        if (!ev.recurrence) return { ...ev, startDate: ev.startDate || null };
        const next = nextWeekly(ev.recurrence);
        return { ...ev, startDate: next ? next.start.toISOString() : null, endDate: next ? next.end.toISOString() : null };
      });
    // Upcoming first (soonest first), then past (most recent first), dateless last.
    const now = Date.now();
    const t = (ev) => (ev.startDate ? new Date(ev.startDate).getTime() : NaN);
    const rank = (ev) => (Number.isNaN(t(ev)) ? 2 : t(ev) >= now ? 0 : 1);
    return list.sort((a, b) => rank(a) - rank(b) || (rank(a) === 0 ? t(a) - t(b) : rank(a) === 1 ? t(b) - t(a) : 0));
  }

  async function getEventBySlugOrId(key) {
    const list = await getEvents();
    return list.find((e) => e.slug === key || e.id === key || (e.aliases || []).includes(key)) || null;
  }

  async function getAlbums() {
    const list = readAlbums().filter((a) => a.status === 'published');
    return [...list].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  }

  async function getAlbumBySlugOrId(key) {
    const list = await getAlbums();
    return list.find((a) => a.slug === key || a.id === key) || null;
  }

  async function getMedia({ albumId = '' } = {}) {
    let list = readMedia();
    if (albumId) list = list.filter((m) => m.albumId === albumId);
    return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  async function getMediaById(id) {
    return readMedia().find((m) => m.id === id) || null;
  }

  async function getAnnouncements({ includeExpired = false } = {}) {
    const now = new Date();
    const list = readAnnouncements().filter((a) => {
      if (a.status !== 'published') return false;
      if (!includeExpired && a.expiresAt && new Date(a.expiresAt) < now) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
      return new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0);
    });
  }


  async function getLeadership() {
    const { terms, members } = readLeadership();
    const sortedTerms = [...terms].sort((a, b) => (a.order || 0) - (b.order || 0));
    const filteredMembers = members.filter((m) => m.status === 'published');
    filteredMembers.sort((a, b) => (a.order || 0) - (b.order || 0));
    return { terms: sortedTerms, members: filteredMembers };
  }

  async function getGuides() {
    const list = readGuides().filter((g) => g.status === 'published');
    return [...list].sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async function getClub() {
    const data = getContent();
    return typeof data.club === 'function' ? data.club() : null;
  }

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DataService = {
    getClub,
    getSettings,
    getPageContent,
    getEvents,
    getEventBySlugOrId,
    getAlbums,
    getAlbumBySlugOrId,
    getMedia,
    getMediaById,
    getAnnouncements,
    getLeadership,
    getGuides
  };
})(window);
