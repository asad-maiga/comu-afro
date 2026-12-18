(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S, FormService: F, ClubBlocks: CB } = global.COMU_AFRO;

  const extra = {
    en: {
      foundedTitle: 'Founded',
      foundedBody: 'ÇOMÜ AFRO Student Club was founded on {date} at Çanakkale Onsekiz Mart University. Its academic advisor is {advisor}.',
      advisorHeading: 'Academic Advisor',
      boardHeading: 'Executive Board',
      organsHeading: 'Club Bodies',
      announcementsEmptyBody: 'Official announcements and updates will appear here once published.',
      membershipCardTitle: 'Membership Overview',
      membershipCardBody: 'Applications are reviewed by the Executive Board. Review our privacy policy to understand how personal data is handled.'
    },
    fr: {
      foundedTitle: 'Fondation',
      foundedBody: 'Le Club étudiant ÇOMÜ AFRO a été fondé le {date} à l’Université Çanakkale Onsekiz Mart. Son conseiller académique est {advisor}.',
      advisorHeading: 'Conseiller académique',
      boardHeading: 'Bureau exécutif',
      organsHeading: 'Organes du club',
      announcementsEmptyBody: 'Les annonces officielles et actualités du club apparaîtront ici dès leur publication.',
      membershipCardTitle: 'Informations d’adhésion',
      membershipCardBody: 'Les candidatures sont examinées par le Bureau exécutif. Consultez notre notice d’information pour connaître la gestion des données personnelles.'
    },
    tr: {
      foundedTitle: 'Kuruluş',
      foundedBody: 'ÇOMÜ AFRO Öğrenci Kulübü, {date} tarihinde Çanakkale Onsekiz Mart Üniversitesi’nde kuruldu. Kulübün akademik danışmanı {advisor}.',
      advisorHeading: 'Akademik Danışman',
      boardHeading: 'Yönetim Kurulu',
      organsHeading: 'Kulüp Organları',
      announcementsEmptyBody: 'Kulübün resmî duyuru ve bilgilendirmeleri yayımlandıkça burada paylaşılacaktır.',
      membershipCardTitle: 'Üyelik Bilgileri',
      membershipCardBody: 'Başvurular Yönetim Kurulu tarafından değerlendirilir. Kişisel verilerin işlenme esasları için aydınlatma metnini inceleyebilirsiniz.'
    },
    ar: {
      foundedTitle: 'التأسيس',
      foundedBody: 'تأسس نادي طلاب ÇOMÜ AFRO في {date} بجامعة تشاناكالي 18 مارس، ويتولى الإشراف الأكاديمي عليه {advisor}.',
      advisorHeading: 'المستشار الأكاديمي',
      boardHeading: 'المجلس التنفيذي',
      organsHeading: 'أجهزة النادي',
      announcementsEmptyBody: 'ستُنشر الإعلانات والتحديثات الرسمية للنادي هنا فور اعتمادها.',
      membershipCardTitle: 'معلومات العضوية',
      membershipCardBody: 'يراجع المجلس التنفيذي طلبات العضوية. يمكنك الاطلاع على إشعار الخصوصية لمعرفة كيفية معالجة البيانات الشخصية.'
    },
    pt: {
      foundedTitle: 'Fundação',
      foundedBody: 'O Clube Estudantil ÇOMÜ AFRO foi fundado a {date} na Universidade Çanakkale Onsekiz Mart. O orientador académico é {advisor}.',
      advisorHeading: 'Orientador Académico',
      boardHeading: 'Direção Executiva',
      organsHeading: 'Órgãos do Clube',
      announcementsEmptyBody: 'Os avisos oficiais e atualizações do clube serão publicados aqui assim que estiverem disponíveis.',
      membershipCardTitle: 'Informações de Adesão',
      membershipCardBody: 'As candidaturas são analisadas pela Direção Executiva. Consulte a política de privacidade para saber como os dados pessoais são tratados.'
    }
  };

  function header(eyebrow, title, lead) {
    return D.el('section', { className: 'page-header' }, [
      D.el('div', { className: 'container' }, [
        D.el('span', { className: 'eyebrow', text: eyebrow }),
        D.el('h1', { className: 'page-header__title', text: title }),
        D.el('p', { className: 'page-header__lead', text: lead })
      ])
    ]);
  }

  function longDate(iso, lang) {
    const map = { en: 'en-GB', fr: 'fr-FR', tr: 'tr-TR', ar: 'ar', pt: 'pt-PT' };
    try {
      return new Intl.DateTimeFormat(map[lang] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
    } catch (_) {
      return iso;
    }
  }

  async function advisorLine(lang) {
    const { members } = await Data.getLeadership();
    const adv = members.find((m) => m.group === 'advisor');
    if (!adv) return '';
    const title = D.pickLocalized(adv.department, lang);
    return (title ? title + ' ' : '') + D.pickLocalized(adv.name, lang);
  }

  async function foundedBox(settings, lang, c) {
    if (!settings.foundedDate) return null;
    const adv = await advisorLine(lang);
    return D.el('div', { className: 'panel founded-card' }, [
      D.el('span', { className: 'eyebrow', text: c.foundedTitle }),
      D.el('p', { className: 'founded-card__date', text: longDate(settings.foundedDate, lang) }),
      D.el('p', {
        className: 'founded-card__body',
        text: c.foundedBody.replace('{date}', longDate(settings.foundedDate, lang)).replace('{advisor}', adv || '—')
      })
    ]);
  }

  async function renderAbout(settings) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const content = await Data.getPageContent();
    const about = content.about || {};
    const c = extra[lang] || extra.en;
    const founded = await foundedBox(settings, lang, c);

    host.appendChild(header(I.t('clubBadge', lang), pick(settings.communityName), pick(about.intro)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container' }, [
          D.el(
            'div',
            { className: 'grid-3 section-mb' },
            (about.pillars || []).map((p, i) =>
              D.el('article', { className: 'panel' }, [
                D.el('span', { className: 'eyebrow eyebrow-mb', text: String(i + 1).padStart(2, '0') }),
                D.el('h2', { className: 'card-title-md', text: pick(p.title) }),
                D.el('p', { className: 'muted-text', text: pick(p.text) })
              ])
            )
          ),
          founded
        ])
      ])
    );
    const club = await Data.getClub();
    if (club) {
      host.appendChild(CB.aims(club, lang));
      host.appendChild(CB.principles(club, lang));
    }
  }

  async function renderAnnouncements(_settings, helpers) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const c = extra[lang] || extra.en;
    const list = await Data.getAnnouncements({ includeExpired: false });
    // An empty list is not worth showing in search results.
    if (helpers && !list.length) helpers.setNoIndex(true);

    host.appendChild(header(I.t('clubBadge', lang), I.t('announcements.title', lang), I.t('announcements.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow stack-md' },
          list.length
            ? list.map((a) =>
                D.el('article', { className: 'panel' }, [
                  D.el('div', { style: 'display:flex;gap:0.5rem;align-items:center;margin-block-end:0.6rem;' }, [
                    a.pinned ? D.el('span', { className: 'tag tag--citrus', text: I.t('announcements.pinned', lang) }) : null,
                    D.el('span', { className: 'tag', text: a.category }),
                    D.el('span', { className: 'muted-text', style: 'font-family:var(--font-mono);font-size:0.78rem;', text: D.formatDate(a.publishedAt, lang) })
                  ]),
                  D.el('h2', { className: 'card-title-lg' }, [
                    D.el('a', { href: 'announcement.html?slug=' + encodeURIComponent(a.slug), text: pick(a.title) })
                  ]),
                  D.el('p', { className: 'muted-text', style: 'margin-block-end:0.8rem;', text: pick(a.summary) }),
                  D.el('a', { href: 'announcement.html?slug=' + encodeURIComponent(a.slug), className: 'action-link' }, [
                    I.t('announcements.readMore', lang) + ' ',
                    D.arrow('→')
                  ])
                ])
              )
            : [
                D.el('div', { className: 'empty-state' }, [
                  D.el('h3', { text: I.t('announcementsEmpty', lang) }),
                  D.el('p', { text: c.announcementsEmptyBody })
                ])
              ]
        )
      ])
    );
  }

  async function renderAnnouncementDetail(_settings, helpers) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const key = D.getQueryParam('slug') || D.getQueryParam('id');
    const list = await Data.getAnnouncements({ includeExpired: true });
    const a = list.find((x) => x.slug === key || x.id === key) || list[0];

    if (!a) {
      const c = extra[lang] || extra.en;
      if (helpers) {
        helpers.setPageTitle(I.t('announcements.title', lang));
        helpers.setNoIndex(true);
      }
      host.appendChild(
        D.el('section', { className: 'page-body' }, [
          D.el('div', { className: 'container--narrow' }, [
            D.el('div', { className: 'empty-state' }, [
              D.el('h1', { text: I.t('announcements.title', lang) }),
              D.el('p', { text: c.announcementsEmptyBody }),
              D.el('a', { href: 'index.html', className: 'btn btn--primary', style: 'margin-block-start:1rem;', text: I.t('notFound.backHome', lang) })
            ])
          ])
        ])
      );
      return;
    }

    if (helpers) {
      helpers.setPageTitle(pick(a.title));
      helpers.setMetaDescription(pick(a.summary));
    }

    host.appendChild(header(a.category, pick(a.title), D.formatDate(a.publishedAt, lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow' }, [
          D.el('article', { className: 'panel prose' }, [
            D.el('p', { style: 'font-weight:600;', text: pick(a.summary) }),
            D.el('p', { text: pick(a.body) }),
            D.el('a', { href: 'announcements.html', className: 'action-link' }, [
              D.arrow('←'),
              ' ' + I.t('announcements.title', lang)
            ])
          ])
        ])
      ])
    );
  }

  async function renderLeadership() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const c = extra[lang] || extra.en;
    const { members } = await Data.getLeadership();
    const club = await Data.getClub();
    const advisors = members.filter((m) => m.group === 'advisor');
    const board = members.filter((m) => m.group === 'board');
    const organs = members.filter((m) => m.group === 'organ');

    const personCard = (m, extraClass) =>
      D.el('article', { className: 'panel person-card' + (extraClass ? ' ' + extraClass : '') }, [
        extraClass === 'person-card--advisor' ? null : D.el('span', { className: 'eyebrow', text: pick(m.role) }),
        D.el('h3', { className: 'person-card__name', text: pick(m.name) }),
        m.department ? D.el('p', { className: 'person-card__meta', text: pick(m.department) }) : null
      ]);

    const sectionTitle = (text) => D.el('h2', { className: 'leadership-heading', text });

    host.appendChild(header(I.t('clubBadge', lang), I.t('leadership.title', lang), I.t('leadership.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container' }, [
          advisors.length ? sectionTitle(c.advisorHeading) : null,
          advisors.length ? D.el('div', { className: 'person-grid person-grid--single' }, advisors.map((m) => personCard(m, 'person-card--advisor'))) : null,
          board.length ? sectionTitle(c.boardHeading) : null,
          board.length ? D.el('div', { className: 'person-grid' }, board.map((m) => personCard(m))) : null,
          organs.length ? sectionTitle(c.organsHeading) : null,
          organs.length
            ? D.el(
                'div',
                { className: 'grid-3 section-mb' },
                organs.map((m) =>
                  D.el('article', { className: 'panel' }, [
                    D.el('span', { className: 'eyebrow', text: pick(m.role) }),
                    D.el('h3', { style: 'font-family:var(--font-display);font-size:1.15rem;margin-block:0.2rem 0.25rem;', text: pick(m.name) }),
                    D.el('p', { style: 'font-size:0.85rem;color:var(--color-purple);font-weight:600;margin-block-end:0.45rem;', text: pick(m.department) }),
                    D.el('p', { className: 'muted-text', style: 'font-size:0.92rem;', text: pick(m.bio) })
                  ])
                )
              )
            : null,
          club ? CB.governanceNotes(club, lang) : null
        ])
      ])
    );
  }

  async function renderGuide() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const guides = await Data.getGuides();

    host.appendChild(header(I.t('clubBadge', lang), I.t('guide.title', lang), I.t('guide.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container guide-layout' }, [
          D.el('nav', { className: 'panel guide-toc', 'aria-label': I.t('guide.title', lang) }, [
            D.el('span', { className: 'eyebrow eyebrow-mb', text: I.t('guide.title', lang) }),
            D.el(
              'div',
              { className: 'guide-toc-links' },
              guides.map((g, i) =>
                D.el('a', { href: '#' + encodeURIComponent(g.id) }, [
                  D.el('span', { text: pick(g.title) }),
                  D.el('span', { style: 'font-family:var(--font-mono);color:var(--color-purple);', text: String(i + 1).padStart(2, '0') })
                ])
              )
            )
          ]),
          D.el('div', { className: 'stack-md' }, [
            ...guides.map((g, i) =>
              D.el('article', { id: g.id, className: 'panel' }, [
                D.el('div', { style: 'display:flex;gap:0.5rem;align-items:center;' }, [
                  D.el('span', { className: 'tag', text: String(i + 1).padStart(2, '0') }),
                  D.el('span', { className: 'tag', text: pick(g.category) })
                ]),
                D.el('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;margin-block:0.65rem 0.45rem;', text: pick(g.title) }),
                D.el('p', { className: 'muted-text', text: pick(g.body) })
              ])
            )
          ])
        ])
      ])
    );
  }

  async function renderMembership(settings) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const c = extra[lang] || extra.en;
    const avail = F.getAvailability();
    const statusBox = F.statusBox();

    host.appendChild(header(I.t('clubBadge', lang), I.t('membership.title', lang), I.t('membership.lead', lang)));

    let rightPanel;
    if (avail.enabled) {
      rightPanel = D.el('form', { className: 'panel stack-md' }, [
        F.field({ id: 'mem-name', name: 'name', label: F.s('fullName', lang), required: true, autocomplete: 'name', lang }),
        F.field({ id: 'mem-email', name: 'email', type: 'email', label: F.s('email', lang), required: true, autocomplete: 'email', lang }),
        F.field({ id: 'mem-country', name: 'country', label: F.s('country', lang), autocomplete: 'country-name', lang }),
        F.field({ id: 'mem-motivation', name: 'message', label: F.s('motivation', lang), multiline: true, lang }),
        F.consentField('mem-consent', lang),
        F.honeypot(),
        D.el('div', { style: 'display:flex;flex-wrap:wrap;gap:0.6rem;' }, [
          D.el('button', { type: 'submit', className: 'btn btn--primary', text: F.s('membershipSubmit', lang) }),
          D.el('button', {
            type: 'reset',
            className: 'btn btn--outline',
            text: F.s('clear', lang),
            onClick: () => { statusBox.hidden = true; }
          })
        ]),
        statusBox
      ]);
      F.attach(rightPanel, { formName: 'membership', subject: 'ÇOMÜ AFRO — New membership application', successKey: 'membershipSuccess', status: statusBox });
    } else {
      rightPanel = F.alternativePanel({ kind: 'membership', contact: settings.contact, lang });
    }

    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container split-6-6' }, [
          D.el('div', { className: 'panel panel--cobalt', style: 'display:flex;flex-direction:column;justify-content:space-between;gap:1rem;' }, [
            D.el('div', {}, [
              D.el('span', { className: 'tag tag--citrus', text: I.t('clubBadge', lang) }),
              D.el('h2', { style: 'font-family:var(--font-display);font-size:1.6rem;margin-block:0.85rem 0.5rem;', text: c.membershipCardTitle }),
              D.el('p', { style: 'color:rgba(255,255,255,0.92);', text: c.membershipCardBody })
            ]),
            D.el('a', { href: 'privacy.html', className: 'action-link action-link--on-dark' }, [
              I.t('membership.privacyLink', lang) + ' ',
              D.arrow('→')
            ])
          ]),
          rightPanel
        ])
      ])
    );
    const club = await Data.getClub();
    if (club) host.appendChild(CB.membershipInfo(club, lang));
  }

  async function renderContact(settings) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const avail = F.getAvailability();
    const statusBox = F.statusBox();

    let rightPanel;
    if (avail.enabled) {
      rightPanel = D.el('form', { className: 'panel stack-sm' }, [
        D.el('h2', { style: 'font-family:var(--font-display);font-size:1.25rem;', text: F.s('contactHeading', lang) }),
        F.field({ id: 'cnt-name', name: 'name', label: F.s('fullName', lang), required: true, autocomplete: 'name', lang }),
        F.field({ id: 'cnt-email', name: 'email', type: 'email', label: F.s('email', lang), required: true, autocomplete: 'email', lang }),
        F.field({ id: 'cnt-msg', name: 'message', label: F.s('message', lang), required: true, multiline: true, lang }),
        F.consentField('cnt-consent', lang),
        F.honeypot(),
        D.el('button', { type: 'submit', className: 'btn btn--primary', text: F.s('contactSubmit', lang) }),
        statusBox
      ]);
      F.attach(rightPanel, { formName: 'contact', subject: 'ÇOMÜ AFRO — New contact message', successKey: 'contactSuccess', status: statusBox });
    } else {
      rightPanel = F.alternativePanel({ kind: 'contact', contact: settings.contact, lang });
    }

    host.appendChild(header(I.t('clubBadge', lang), I.t('contact.title', lang), I.t('contact.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container split-6-6' }, [
          D.el('div', { className: 'panel stack-sm' }, [
            D.el('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;', text: pick(settings.communityName) }),
            D.el('p', { className: 'muted-text', text: pick(settings.contact?.location) }),
            global.COMU_AFRO.ContactIcons.iconRow(settings.contact, lang, 'labeled')
          ]),
          rightPanel
        ])
      ])
    );
  }

  async function renderPrivacy() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const data = global.COMU_AFRO.CONTENT.privacy();
    const doc = data.policy[lang] || data.policy.en;
    const e = D.el;
    const block = (b) => Array.isArray(b)
      ? e('ul', { className: 'policy__list' }, b.map((item) => e('li', { text: item })))
      : e('p', { text: b });

    const wide = global.innerWidth >= 760;
    const openSection = (id) => {
      const target = document.getElementById(id);
      if (target && target.tagName === 'DETAILS') target.open = true;
    };

    host.appendChild(header(I.t('clubBadge', lang), doc.title, doc.lead));
    host.appendChild(
      e('section', { className: 'page-body' }, [
        e('div', { className: 'container--narrow policy' }, [
          e('p', { className: 'policy__updated' }, [
            e('span', { text: doc.updatedLabel + ': ' }),
            e('time', { datetime: data.updated, text: longDate(data.updated, lang) })
          ]),
          doc.translationNote ? e('p', { className: 'callout policy__note', text: doc.translationNote }) : null,
          e('div', { className: 'policy__intro' }, doc.intro.map((t) => e('p', { text: t }))),
          e('nav', { className: 'panel policy__toc', 'aria-label': doc.tocLabel }, [
            e('h2', { className: 'policy__toc-title', text: doc.tocLabel }),
            e('ol', {}, doc.sections.map((sec) => e('li', {}, [e('a', { href: '#' + sec.id, text: sec.h.replace(/^\d+\.\s*/, ''), onClick: () => openSection(sec.id) })])))
          ]),
          // On phones each section folds to its heading; the contents list opens the one it points to.
          ...doc.sections.map((sec) =>
            e('details', { className: 'policy__section fold-card', id: sec.id, open: wide }, [
              e('summary', {}, [e('h2', { text: sec.h })]),
              ...sec.blocks.map(block)
            ])
          )
        ])
      ])
    );
    const hashId = D.getHashId();
    if (hashId) {
      openSection(hashId);
      document.getElementById(hashId)?.scrollIntoView();
    }
  }

  async function renderNotFound(_settings, helpers) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    if (helpers) helpers.setPageTitle(I.t('notFound.title', lang));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow' }, [
          D.el('div', { className: 'empty-state' }, [
            D.el('span', { className: 'tag', text: '404' }),
            D.el('h1', { style: 'font-family:var(--font-display);font-size:2rem;margin-block:0.75rem 0.5rem;', text: I.t('notFound.title', lang) }),
            D.el('p', { style: 'margin-block-end:1.25rem;', text: I.t('notFound.lead', lang) }),
            D.el('a', { href: 'index.html', className: 'btn btn--primary', text: I.t('notFound.backHome', lang) })
          ])
        ])
      ])
    );
  }

  const map = {
    about: ['about', renderAbout],
    announcements: ['announcements', renderAnnouncements],
    'announcement-detail': ['announcements', renderAnnouncementDetail],
    leadership: ['leadership', renderLeadership],
    guide: ['guide', renderGuide],
    membership: ['membership', renderMembership],
    contact: ['contact', renderContact],
    privacy: ['privacy', renderPrivacy],
    'not-found': [null, renderNotFound]
  };

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    const entry = map[page];
    if (entry) S.initPublicPage(entry[0], entry[1]);
  });
})(window);
