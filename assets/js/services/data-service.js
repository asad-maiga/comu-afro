/**
 * Read-Only Static Data Service
 * Reads static demonstration fixtures from window.COMU_AFRO.DEMO_DATA.
 * Keeps DOM rendering decoupled from data sources without any LocalStorage/IndexedDB persistence.
 */
(function (global) {
  'use strict';

  function getDemoData() {
    return global.COMU_AFRO && global.COMU_AFRO.DEMO_DATA ? global.COMU_AFRO.DEMO_DATA : {};
  }

  function readSettings() {
    const data = getDemoData();
    return typeof data.settings === 'function' ? data.settings() : {};
  }

  function readPageContent() {
    const data = getDemoData();
    return typeof data.pageContent === 'function' ? data.pageContent() : {};
  }

  function readEvents() {
    const data = getDemoData();
    return typeof data.events === 'function' ? data.events() : [];
  }

  function readAlbums() {
    const data = getDemoData();
    return typeof data.albums === 'function' ? data.albums() : [];
  }

  function readMedia() {
    const data = getDemoData();
    return typeof data.media === 'function' ? data.media() : [];
  }

  function readAnnouncements() {
    const data = getDemoData();
    return typeof data.announcements === 'function' ? data.announcements() : [];
  }

  function readLeadership() {
    const data = getDemoData();
    return {
      terms: typeof data.leadershipTerms === 'function' ? data.leadershipTerms() : [],
      members: typeof data.leadershipMembers === 'function' ? data.leadershipMembers() : []
    };
  }

  function readGuides() {
    const data = getDemoData();
    return typeof data.studentGuides === 'function' ? data.studentGuides() : [];
  }

  async function getSettings() {
    return readSettings();
  }

  async function getPageContent() {
    return readPageContent();
  }

  async function getEvents() {
    const list = readEvents().filter((ev) => ev.status === 'published');
    return [...list].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  }

  async function getEventBySlugOrId(key) {
    const list = await getEvents();
    return list.find((e) => e.slug === key || e.id === key) || null;
  }

  async function getAlbums() {
    const list = readAlbums().filter((a) => a.status === 'published');
    return [...list].sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));
  }

  async function getAlbumBySlugOrId(key) {
    const list = await getAlbums();
    return list.find((a) => a.slug === key || a.id === key) || null;
  }

  async function getMedia({ albumId = '', type = '' } = {}) {
    let list = readMedia();
    if (albumId) list = list.filter((m) => m.albumId === albumId);
    if (type) list = list.filter((m) => m.mediaType === type);
    return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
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
      return new Date(b.publishedAt || b.createdAt) - new Date(a.publishedAt || a.createdAt);
    });
  }

  async function getAnnouncementBySlugOrId(key) {
    const list = await getAnnouncements({ includeExpired: true });
    return list.find((a) => a.slug === key || a.id === key) || null;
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

  async function getCharter() {
    const data = getDemoData();
    return typeof data.charter === 'function' ? data.charter() : null;
  }

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DataService = {
    getCharter,
    getSettings,
    getPageContent,
    getEvents,
    getEventBySlugOrId,
    getAlbums,
    getAlbumBySlugOrId,
    getMedia,
    getMediaById,
    getAnnouncements,
    getAnnouncementBySlugOrId,
    getLeadership,
    getGuides
  };
})(window);
