(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S, FormService: F, ClubBlocks: CB } = global.COMU_AFRO;

  const state = { timeframe: 'all', category: 'all', query: '' };

  const CATEGORY_LABELS = {
    culture: { en: 'Culture & Arts', fr: 'Culture & arts', tr: 'Kültür ve Sanat', ar: 'الثقافة والفنون', pt: 'Cultura e Artes' },
    academic: { en: 'Academic', fr: 'Académique', tr: 'Akademik', ar: 'أكاديمي', pt: 'Académico' },
    community: { en: 'Welcome & Integration', fr: 'Accueil & intégration', tr: 'Tanışma ve Uyum', ar: 'التعارف والاندماج', pt: 'Acolhimento e Integração' },
    career: { en: 'Career & Projects', fr: 'Carrière & projets', tr: 'Kariyer ve Proje', ar: 'المسار المهني والمشاريع', pt: 'Carreira e Projetos' },
    social: { en: 'Volunteering & Sports', fr: 'Bénévolat & sport', tr: 'Gönüllülük ve Spor', ar: 'التطوع والرياضة', pt: 'Voluntariado e Desporto' }
  };
  const categoryLabel = (cat, lang) => (CATEGORY_LABELS[cat] ? D.pickLocalized(CATEGORY_LABELS[cat], lang) : cat);

  const WEEKLY = { en: 'Weekly', fr: 'Chaque semaine', tr: 'Her hafta', ar: 'أسبوعياً', pt: 'Semanal' };
  const PRE_FOUNDING = { en: 'Before the club’s founding', fr: 'Avant la fondation du club', tr: 'Kuruluş öncesi', ar: 'قبل تأسيس النادي', pt: 'Antes da fundação do clube' };
  const NEXT_SESSION = { en: 'Next session', fr: 'Prochaine séance', tr: 'Sonraki oturum', ar: 'الجلسة القادمة', pt: 'Próxima sessão' };
  const EVERY = {
    en: (day) => 'Every ' + day,
    fr: (day) => 'Chaque ' + day,
    tr: (day) => 'Her ' + day,
    ar: (day) => 'كل يوم ' + day.replace(/^ال/, ''),
    pt: (day) => (/^(sábado|domingo)$/i.test(day) ? 'Todos os ' + day + 's' : 'Todas as semanas, à ' + day)
  };

  // Consecutive days, e.g. Tuesday to Friday.
  const DAY_RANGE = {
    en: (a, b) => a + ' to ' + b,
    fr: (a, b) => 'Du ' + a + ' au ' + b,
    tr: (a, b) => a + '–' + b,
    ar: (a, b) => 'من ' + a + ' إلى ' + b,
    pt: (a, b) => 'De ' + a + ' a ' + b
  };

  /** Weekday name in the page language (0 = Sunday). 4 Jan 1970 was a Sunday. */
  const weekdayName = (weekday, lang) =>
    new Intl.DateTimeFormat(global.COMU_AFRO.CONFIG.languageMeta[lang]?.intl || 'en-GB', { weekday: 'long', timeZone: 'UTC' })
      .format(new Date(Date.UTC(1970, 0, 4 + weekday)));

  /** "Every Tuesday · 17:30–19:30", a formatted date, or '' for a dateless event. */
  function whenText(ev, lang) {
    if (ev.recurrence) {
      const r = ev.recurrence;
      const days = Array.isArray(r.weekdays) ? r.weekdays : [r.weekday];
      const consecutive = days.every((d, i) => i === 0 || d === days[i - 1] + 1);
      const dayText = days.length === 1
        ? (EVERY[lang] || EVERY.en)(weekdayName(days[0], lang))
        : consecutive
          ? (DAY_RANGE[lang] || DAY_RANGE.en)(weekdayName(days[0], lang), weekdayName(days[days.length - 1], lang))
          : days.map((d) => weekdayName(d, lang)).join(', ');
      return `${dayText} · ${r.start}–${r.end}`;
    }
    return dateText(ev.startDate, lang);
  }

  /** A full date-time, a date without time (YYYY-MM-DD) or a year (YYYY). */
  function dateText(value, lang) {
    if (!value) return '';
    if (/^\d{4}$/.test(value)) return value;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return D.formatDate(value + 'T12:00:00+03:00', lang);
    return D.formatDate(value, lang, true);
  }

  /** True for a dated, one-off event held before the club was founded. */
  const beforeFounding = (ev, settings) =>
    Boolean(!ev.recurrence && ev.startDate && settings?.foundedDate && String(ev.startDate).slice(0, 10) < settings.foundedDate);

  const isUpcomingEvent = (ev, now) => Boolean(ev.recurrence) || (ev.startDate ? new Date(ev.startDate) >= now : false);
  const statusLabel = (ev, now, lang) =>
    ev.recurrence ? D.pickLocalized(WEEKLY, lang)
      : isUpcomingEvent(ev, now) ? I.t('events.statusUpcoming', lang) : I.t('events.statusPast', lang);

  async function renderEventsList() {
    const host = document.getElementById('main-content');
    if (!host) return;
    D.clear(host);

    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const e = D.el;
    const [allEvents, settings] = await Promise.all([Data.getEvents(), Data.getSettings()]);
    const now = new Date();
    const categories = ['all', ...Array.from(new Set(allEvents.map((ev) => ev.category)))];

    host.appendChild(
      e('section', { className: 'page-header' }, [
        e('div', { className: 'container' }, [
          e('span', { className: 'eyebrow', text: I.t('clubBadge', lang) }),
          e('h1', { className: 'page-header__title', text: I.t('events.title', lang) }),
          e('p', { className: 'page-header__lead', text: I.t('events.lead', lang) })
        ])
      ])
    );

    const resultsWrap = e('div', { id: 'events-results-grid', className: 'card-grid' });

    async function updateGrid() {
      D.clear(resultsWrap);
      const q = state.query.trim().toLowerCase();
      const filtered = allEvents.filter((ev) => {
        const isUpcoming = isUpcomingEvent(ev, now);
        if (state.timeframe === 'upcoming' && !isUpcoming) return false;
        if (state.timeframe === 'past' && isUpcoming) return false;
        if (state.category !== 'all' && ev.category !== state.category) return false;
        if (q) {
          const hay = [pick(ev.title), pick(ev.summary), pick(ev.location), categoryLabel(ev.category, lang)].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        resultsWrap.appendChild(
          e('div', { className: 'empty-state' }, [
            e('h3', { text: I.t('events.noResults', lang) }),
            e('p', { text: I.t('events.lead', lang) })
          ])
        );
        return;
      }

      for (const ev of filtered) {
        const media = await Data.getMediaById(ev.coverMediaId);
        const cover = media?.src || 'assets/images/photos/tanitim-gunleri-01.webp';
        const statusText = statusLabel(ev, now, lang);

        resultsWrap.appendChild(
          e('article', { className: 'event-item-card' }, [
            // The photo opens the event too; the title link is the one for keyboards and screen readers.
            e('a', { className: 'event-item-card__media', href: 'event.html?slug=' + encodeURIComponent(ev.slug), tabindex: '-1', 'aria-hidden': 'true' }, [
              D.thumbImg(cover, { alt: '', focus: media?.pos, loading: 'lazy' })
            ]),
            e('div', { className: 'event-item-card__body' }, [
              e('div', {}, [
                e('div', { className: 'tag-row' }, [
                  e('span', { className: 'tag', text: categoryLabel(ev.category, lang) }),
                  e('span', { className: 'tag', text: statusText }),
                  beforeFounding(ev, settings) ? e('span', { className: 'tag', text: pick(PRE_FOUNDING) }) : null
                ]),
                e('h2', { className: 'card-title-lg' }, [
                  e('a', { href: 'event.html?slug=' + encodeURIComponent(ev.slug), text: pick(ev.title) })
                ]),
                e('p', { className: 'muted-text event-item-card__summary', style: 'font-size:0.92rem;', text: pick(ev.summary) })
              ]),
              e('div', { className: 'event-item-card__meta' }, [
                e('span', { className: 'muted-text', style: 'font-family:var(--font-mono);font-size:0.78rem;', text: [whenText(ev, lang), pick(ev.location)].filter(Boolean).join(' · ') }),
                e('a', { href: 'event.html?slug=' + encodeURIComponent(ev.slug), className: 'action-link event-item-card__more' }, [
                  I.t('common.readMore', lang) + ' ',
                  D.arrow('→')
                ])
              ])
            ])
          ])
        );
      }
    }

    const timeframeBar = e(
      'div',
      { className: 'filter-pills' },
      ['all', 'upcoming', 'past'].map((tf) =>
        e('button', {
          type: 'button',
          className: 'filter-pill' + (state.timeframe === tf ? ' is-active' : ''),
          text: I.t('events.' + tf, lang),
          onClick: (ev) => {
            state.timeframe = tf;
            timeframeBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
            ev.currentTarget.classList.add('is-active');
            updateGrid();
          }
        })
      )
    );

    const catBar = e(
      'div',
      { className: 'filter-pills' },
      categories.map((cat) =>
        e('button', {
          type: 'button',
          className: 'filter-pill' + (state.category === cat ? ' is-active' : ''),
          text: cat === 'all' ? I.t('events.all', lang) : categoryLabel(cat, lang),
          onClick: (ev) => {
            state.category = cat;
            catBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
            ev.currentTarget.classList.add('is-active');
            updateGrid();
          }
        })
      )
    );

    const searchInput = e('input', {
      id: 'events-search',
      type: 'search',
      className: 'input',
      placeholder: I.t('events.searchPlaceholder', lang),
      value: state.query,
      onInput: (ev) => {
        state.query = ev.target.value;
        updateGrid();
      }
    });

    const filterLabelMap = {
      en: 'Filter & Search ▾',
      fr: 'Filtrer et rechercher ▾',
      tr: 'Filtrele ve Ara ▾',
      ar: 'تصفية وبحث ▾',
      pt: 'Filtrar e Pesquisar ▾'
    };

    const club = await Data.getClub();

    if (!allEvents.length) {
      host.appendChild(
        e('section', { className: 'page-body' }, [
          e('div', { className: 'container--narrow' }, [CB.noEvents(lang)])
        ])
      );
      if (club) host.appendChild(CB.activities(club, lang));
      return;
    }

    host.appendChild(
      e('section', { className: 'page-body' }, [
        e('div', { className: 'container events-layout' }, [
          e('details', { className: 'panel events-sidebar', open: global.innerWidth >= 900 }, [
            e('summary', { className: 'events-filter-toggle', text: filterLabelMap[lang] || filterLabelMap.en }),
            e('div', { className: 'events-filter-body' }, [
              e('div', { className: 'field' }, [
                e('label', { for: 'events-search', text: I.t('events.searchLabel', lang) }),
                searchInput
              ]),
              e('div', {}, [
                e('span', { className: 'eyebrow eyebrow-mb', text: I.t('common.date', lang) }),
                timeframeBar
              ]),
              e('div', {}, [
                e('span', { className: 'eyebrow eyebrow-mb', text: I.t('common.category', lang) }),
                catBar
              ])
            ])
          ]),
          resultsWrap
        ])
      ])
    );

    await updateGrid();
    if (club) host.appendChild(CB.activities(club, lang));
  }

  async function renderEventDetail(settings, helpers) {
    const host = document.getElementById('main-content');
    if (!host) return;
    D.clear(host);

    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const e = D.el;
    const key = D.getQueryParam('slug') || D.getQueryParam('id');
    const ev = await Data.getEventBySlugOrId(key);

    if (!ev) {
      if (helpers) {
        helpers.setPageTitle(I.t('events.title', lang));
        helpers.setNoIndex(true);
      }
      host.appendChild(
        e('section', { className: 'page-body' }, [
          e('div', { className: 'container--narrow' }, [
            e('div', { className: 'empty-state' }, [
              e('h1', { text: I.t('events.noResults', lang) }),
              e('a', { href: 'events.html', className: 'btn btn--primary', style: 'margin-block-start:1rem;', text: I.t('events.title', lang) })
            ])
          ])
        ])
      );
      return;
    }

    if (helpers) {
      helpers.setPageTitle(pick(ev.title));
      helpers.setMetaDescription(pick(ev.summary));
    }

    const media = await Data.getMediaById(ev.coverMediaId);
    const cover = media?.src || 'assets/images/photos/tanitim-gunleri-01.webp';
    const avail = F.getAvailability();
    const statusBox = F.statusBox();

    let regPanel;
    if (avail.enabled) {
      regPanel = e('form', { className: 'panel stack-sm' }, [
        e('h2', { style: 'font-family:var(--font-display);font-size:1.25rem;', text: I.t('events.registerHeading', lang) }),
        e('p', { className: 'muted-text', style: 'font-size:0.86rem;', text: F.s('registerNote', lang) }),
        F.field({ id: 'reg-name', name: 'name', label: F.s('fullName', lang), required: true, autocomplete: 'name', lang }),
        F.field({ id: 'reg-email', name: 'email', type: 'email', label: F.s('email', lang), required: true, autocomplete: 'email', lang }),
        F.consentField('reg-consent', lang),
        F.honeypot(),
        e('button', { type: 'submit', className: 'btn btn--primary', text: F.s('registerSubmit', lang) }),
        statusBox
      ]);
      F.attach(regPanel, {
        formName: 'event-registration',
        subject: 'ÇOMÜ AFRO — Event registration: ' + D.pickLocalized(ev.title, 'en'),
        successKey: 'registerSuccess',
        status: statusBox,
        extra: { event_id: ev.id, event_title: D.pickLocalized(ev.title, 'en'), event_date: ev.startDate || '' }
      });
    } else {
      regPanel = F.alternativePanel({
        kind: 'event',
        contact: settings.contact,
        lang,
        customHeading: I.t('events.registerHeading', lang),
        customSubject: 'ÇOMÜ AFRO — ' + D.pickLocalized(ev.title, lang),
        extraNote: [whenText(ev, lang), pick(ev.location)].filter(Boolean).join(' · ')
      });
    }

    host.appendChild(
      e('section', { className: 'hero-stage' }, [
        e('div', { className: 'container hero-split' }, [
          e('div', {}, [
            e('a', { href: 'events.html', className: 'action-link', style: 'margin-block-end:1rem;' }, [
              D.arrow('←'),
              ' ' + I.t('events.title', lang)
            ]),
            e('div', { className: 'tag-row', style: 'margin-block-end:0.6rem;' }, [
              e('span', { className: 'tag', text: categoryLabel(ev.category, lang) }),
              beforeFounding(ev, settings) ? e('span', { className: 'tag', text: pick(PRE_FOUNDING) }) : null
            ]),
            e('h1', { className: 'page-header__title', text: pick(ev.title) }),
            e('p', { className: 'page-header__lead', text: [whenText(ev, lang), pick(ev.location)].filter(Boolean).join(' · ') }),
            ev.recurrence && ev.startDate
              ? e('p', { className: 'tag', text: `${D.pickLocalized(NEXT_SESSION, lang)}: ${D.formatDate(ev.startDate, lang, true)}` })
              : null
          ]),
          e('div', { className: 'hero-media' }, [
            // Tapping the cover opens it full size; with an album, the viewer browses that album.
            e('button', {
              type: 'button',
              className: 'photo-zoom',
              'aria-label': media ? pick(media.caption) || pick(ev.title) : pick(ev.title),
              onClick: async () => {
                const items = ev.albumId ? await Data.getMedia({ albumId: ev.albumId }) : [];
                const idx = items.findIndex((m) => m.src === cover);
                if (idx >= 0) S.openLightbox(items, idx, lang);
                else if (media) S.openLightbox([media], 0, lang);
              }
            }, [
              e('img', {
                src: cover,
                srcset: D.photoSrcset(cover),
                sizes: '(max-width: 979px) 100vw, 60vw',
                alt: media ? pick(media.alt) : pick(ev.title),
                style: media?.pos ? 'object-position:' + media.pos : null
              })
            ])
          ])
        ])
      ])
    );

    host.appendChild(
      e('section', { className: 'page-body' }, [
        e('div', { className: 'container split-8-4' }, [
          e('div', { className: 'panel prose' }, [
            e('p', { style: 'font-weight:600;', text: pick(ev.summary) }),
            e('p', { text: pick(ev.description) }),
            ev.albumId
              ? e('a', { href: 'album.html?id=' + encodeURIComponent(ev.albumId), className: 'action-link' }, [
                  I.t('events.albumLink', lang) + ' ',
                  D.arrow('→')
                ])
              : null
          ]),
          settings.modules?.eventRegistration !== false && ev.allowRegistration ? regPanel : null
        ])
      ])
    );
    addEventData(ev, cover);
  }

  /**
   * Event details for search engines (schema.org Event), only when the day is
   * known. It is a data block, not a script, so the CSP does not apply.
   */
  function addEventData(ev, cover) {
    document.getElementById('event-data')?.remove();
    if (!ev.startDate || !/^\d{4}-\d{2}-\d{2}/.test(ev.startDate)) return;
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: D.pickLocalized(ev.title, 'tr'),
      description: D.pickLocalized(ev.summary, 'tr'),
      startDate: ev.startDate,
      endDate: ev.endDate || undefined,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: D.pickLocalized(ev.location, 'tr') || 'Çanakkale',
        address: { '@type': 'PostalAddress', addressLocality: 'Çanakkale', addressCountry: 'TR' }
      },
      image: [new URL(cover, location.href).href],
      url: new URL('event.html?slug=' + encodeURIComponent(ev.slug), location.href).href,
      organizer: { '@type': 'Organization', name: 'ÇOMÜ AFRO Öğrenci Kulübü', url: new URL('index.html', location.href).href }
    };
    const block = document.createElement('script');
    block.type = 'application/ld+json';
    block.id = 'event-data';
    block.textContent = JSON.stringify(data);
    document.head.appendChild(block);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (page === 'events') {
      S.initPublicPage('events', renderEventsList);
    } else {
      S.initPublicPage('events', renderEventDetail);
    }
  });
})(window);
