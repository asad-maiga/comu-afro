(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S, FormService: F, CharterBlocks: CB } = global.COMU_AFRO;

  const extra = {
    en: {
      foundedTitle: 'Founded',
      foundedBody: 'ÇOMÜ AFRO Student Club was founded on {date} at Çanakkale Onsekiz Mart University. Its academic advisor is {advisor}.',
      socialEmpty: 'Phone and WhatsApp details will be added soon.',
      emailLabel: 'Email',
      advisorHeading: 'Academic Advisor',
      boardHeading: 'Executive Board',
      organsHeading: 'Club Bodies',
      announcementsEmptyBody: 'No verified announcements are available yet. Unapproved activities cannot be published as official club events.',
      whyJoinTitle: 'Club Membership (Demo)',
      whyJoinBody: 'Open to associate, undergraduate, and graduate students at ÇOMÜ who support the club’s objectives, without discrimination. Applications are reviewed by the Executive Board. This form is a local visual demonstration only.'
    },
    fr: {
      foundedTitle: 'Fondation',
      foundedBody: 'Le Club étudiant ÇOMÜ AFRO a été fondé le {date} à l’Université Çanakkale Onsekiz Mart. Son encadrement académique est assuré par {advisor}.',
      socialEmpty: 'Le téléphone et WhatsApp seront bientôt ajoutés.',
      emailLabel: 'E-mail',
      advisorHeading: 'Conseiller académique',
      boardHeading: 'Conseil exécutif',
      organsHeading: 'Organes du club',
      announcementsEmptyBody: 'Aucune annonce vérifiée n’est disponible pour le moment. Les activités non approuvées ne peuvent pas être publiées comme événements officiels.',
      whyJoinTitle: 'Adhésion au club (Démo)',
      whyJoinBody: 'Ouvert sans discrimination aux étudiants inscrits à ÇOMÜ qui adhèrent aux objectifs du club. Les candidatures sont examinées par le Conseil exécutif. Ce formulaire est une démonstration locale uniquement.'
    },
    tr: {
      foundedTitle: 'Kuruluş',
      foundedBody: 'ÇOMÜ AFRO Öğrenci Kulübü, {date} tarihinde Çanakkale Onsekiz Mart Üniversitesi’nde kuruldu. Kulübün akademik danışmanı {advisor}.',
      socialEmpty: 'Telefon ve WhatsApp bilgileri yakında eklenecek.',
      emailLabel: 'E-posta',
      advisorHeading: 'Akademik Danışman',
      boardHeading: 'Yönetim Kurulu',
      organsHeading: 'Kulüp Organları',
      announcementsEmptyBody: 'Henüz doğrulanmış duyuru bulunmamaktadır. Üniversite tarafından onaylanmamış etkinlikler resmî kulüp etkinliği olarak duyurulamaz.',
      whyJoinTitle: 'Kulüp Üyeliği (Demo)',
      whyJoinBody: 'Kulübün amaçlarını benimseyen tüm ÇOMÜ önlisans, lisans ve lisansüstü öğrencilerine ayrım gözetmeksizin açıktır. Başvurular Yönetim Kurulu tarafından değerlendirilir. Bu form yalnızca yerel görsel tanıtımdır.'
    },
    ar: {
      foundedTitle: 'التأسيس',
      foundedBody: 'تأسس النادي الطلابي للأفارقة (ÇOMÜ AFRO) في {date} بجامعة تشاناكالي 18 مارس، ويتولى الإشراف الأكاديمي عليه {advisor}.',
      socialEmpty: 'ستُضاف قريبًا بيانات الهاتف وواتساب.',
      emailLabel: 'البريد الإلكتروني',
      advisorHeading: 'المستشار الأكاديمي',
      boardHeading: 'مجلس الإدارة',
      organsHeading: 'أجهزة النادي',
      announcementsEmptyBody: 'لا توجد إعلانات موثقة متاحة حالياً. لا يجوز نشر الأنشطة غير المعتمدة كفعاليات رسمية للنادي.',
      whyJoinTitle: 'عضوية النادي (نموذج تجريبي)',
      whyJoinBody: 'مفتوح لجميع طلاب الدبلوم والبكالوريوس والدراسات العليا في جامعة تشاناكالي 18 مارس ممن يؤيدون أهداف النادي دون تمييز. يتولى مجلس الإدارة دراسة الطلبات. هذا النموذج للعرض البصري المحلي فقط.'
    },
    pt: {
      foundedTitle: 'Fundação',
      foundedBody: 'O Clube Estudantil ÇOMÜ AFRO foi fundado a {date} na Universidade Çanakkale Onsekiz Mart. A orientação académica está a cargo de {advisor}.',
      socialEmpty: 'Telefone e WhatsApp serão adicionados em breve.',
      emailLabel: 'E-mail',
      advisorHeading: 'Orientador Académico',
      boardHeading: 'Direção Executiva',
      organsHeading: 'Órgãos do Clube',
      announcementsEmptyBody: 'Ainda não existem avisos verificados disponíveis. As atividades não aprovadas não podem ser divulgadas como eventos oficiais do clube.',
      whyJoinTitle: 'Adesão ao Clube (Exemplo)',
      whyJoinBody: 'Aberto sem discriminação a estudantes de cursos técnicos superiores, licenciatura e pós-graduação da ÇOMÜ que partilhem os objetivos do clube. Os pedidos são avaliados pela Direção Executiva. Este formulário é apenas uma demonstração visual local.'
    }
  };

  function header(eyebrow, title, lead) {
    return D.el('section', { className: 'page-header' }, [
      D.el('div', { className: 'container' }, [
        D.el('span', { className: 'eyebrow eyebrow--signal', text: eyebrow }),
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

  function foundedBox(settings, lang, c) {
    if (!settings.foundedDate) return null;
    const box = D.el('div', { className: 'panel founded-card' }, [
      D.el('span', { className: 'eyebrow', text: c.foundedTitle }),
      D.el('p', { className: 'founded-card__date', text: longDate(settings.foundedDate, lang) }),
      D.el('p', { className: 'founded-card__body', text: '' })
    ]);
    advisorLine(lang).then((adv) => {
      box.querySelector('.founded-card__body').textContent = c.foundedBody
        .replace('{date}', longDate(settings.foundedDate, lang))
        .replace('{advisor}', adv || '—');
    });
    return box;
  }

  async function renderAbout(settings) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const content = await Data.getPageContent();
    const about = content.about || {};
    const c = extra[lang] || extra.en;

    host.appendChild(header(I.t('demoBannerBadge', lang), pick(settings.communityName), pick(about.intro)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container' }, [
          D.el(
            'div',
            { className: 'grid-3', style: 'margin-block-end:var(--space-6);' },
            (about.pillars || []).map((p, i) =>
              D.el('article', { className: 'panel' }, [
                D.el('span', { className: 'eyebrow', style: 'color:var(--color-cobalt);margin-block-end:0.5rem;', text: '0' + (i + 1) }),
                D.el('h2', { style: 'font-family:var(--font-display);font-size:1.25rem;margin-block-end:0.45rem;', text: pick(p.title) }),
                D.el('p', { style: 'color:var(--color-ink-muted);', text: pick(p.text) })
              ])
            )
          ),
          foundedBox(settings, lang, c)
        ])
      ])
    );
    const charter = await Data.getCharter();
    if (charter) {
      host.appendChild(CB.aims(charter, lang));
      host.appendChild(CB.principles(charter, lang));
    }
  }

  async function renderAnnouncements() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const c = extra[lang] || extra.en;
    const list = await Data.getAnnouncements({ includeExpired: false });

    host.appendChild(header(I.t('demoBannerBadge', lang), I.t('announcements.title', lang), I.t('announcements.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow', style: 'display:flex;flex-direction:column;gap:1rem;' },
          list.length
            ? list.map((a) =>
                D.el('article', { className: 'panel' }, [
                  D.el('div', { style: 'display:flex;gap:0.5rem;align-items:center;margin-block-end:0.6rem;' }, [
                    a.pinned ? D.el('span', { className: 'tag tag--citrus', text: I.t('announcements.pinned', lang) }) : null,
                    D.el('span', { className: 'tag tag--forest', text: a.category }),
                    D.el('span', { style: 'font-family:var(--font-mono);font-size:0.78rem;color:var(--color-ink-muted);', text: D.formatDate(a.publishedAt, lang) })
                  ]),
                  D.el('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;margin-block-end:0.45rem;' }, [
                    D.el('a', { href: 'announcement.html?slug=' + encodeURIComponent(a.slug), text: pick(a.title) })
                  ]),
                  D.el('p', { style: 'color:var(--color-ink-muted);margin-block-end:0.8rem;', text: pick(a.summary) }),
                  D.el('a', { href: 'announcement.html?slug=' + encodeURIComponent(a.slug), className: 'action-link', text: I.t('announcements.readMore', lang) + ' →' })
                ])
              )
            : [
                D.el('div', { className: 'empty-state' }, [
                  D.el('h3', { text: I.t('interface.s7', lang) }),
                  D.el('p', { text: c.announcementsEmptyBody })
                ])
              ]
        )
      ])
    );
  }

  async function renderAnnouncementDetail() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const key = D.getQueryParam('slug') || D.getQueryParam('id');
    const list = await Data.getAnnouncements({ includeExpired: true });
    const a = list.find((x) => x.slug === key || x.id === key) || list[0];

    if (!a) {
      host.appendChild(header(I.t('demoBannerBadge', lang), I.t('announcements.title', lang), ''));
      return;
    }

    host.appendChild(header(a.category, pick(a.title), D.formatDate(a.publishedAt, lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow' }, [
          D.el('article', { className: 'panel prose' }, [
            D.el('p', { style: 'font-weight:600;', text: pick(a.summary) }),
            D.el('p', { text: pick(a.body) }),
            D.el('a', { href: 'announcements.html', className: 'action-link', text: '← ' + I.t('announcements.title', lang) })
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
    const charter = await Data.getCharter();
    const advisors = members.filter((m) => m.group === 'advisor');
    const board = members.filter((m) => m.group === 'board');
    const organs = members.filter((m) => m.group === 'organ');

    const personCard = (m, extraClass) =>
      D.el('article', { className: 'panel person-card' + (extraClass ? ' ' + extraClass : '') }, [
        extraClass === 'person-card--advisor' ? null : D.el('span', { className: 'eyebrow person-card__role', text: pick(m.role) }),
        D.el('h3', { className: 'person-card__name', text: pick(m.name) }),
        m.department ? D.el('p', { className: 'person-card__meta', text: pick(m.department) }) : null
      ]);

    const sectionTitle = (text) => D.el('h2', { className: 'leadership-heading', text });

    host.appendChild(header(I.t('demoBannerBadge', lang), I.t('leadership.title', lang), I.t('leadership.lead', lang)));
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
                { className: 'grid-3', style: 'margin-block-end:var(--space-6);' },
                organs.map((m) =>
                  D.el('article', { className: 'panel' }, [
                    D.el('span', { className: 'eyebrow', text: pick(m.role) }),
                    D.el('h3', { style: 'font-family:var(--font-display);font-size:1.15rem;margin-block:0.2rem 0.25rem;', text: pick(m.name) }),
                    D.el('p', { style: 'font-size:0.85rem;color:var(--color-purple);font-weight:600;margin-block-end:0.45rem;', text: pick(m.department) }),
                    D.el('p', { style: 'font-size:0.92rem;color:var(--color-ink-muted);', text: pick(m.bio) })
                  ])
                )
              )
            : null,
          charter ? CB.governanceNotes(charter, lang) : null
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

    host.appendChild(header(I.t('demoBannerBadge', lang), I.t('guide.title', lang), I.t('guide.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        eGuideLayout(guides, lang, pick)
      ])
    );
  }

  function eGuideLayout(guides, lang, pick) {
    return D.el('div', { className: 'container guide-layout' }, [
      D.el('nav', { className: 'panel guide-toc', 'aria-label': I.t('guide.title', lang) }, [
        D.el('span', { className: 'eyebrow', style: 'margin-block-end:0.5rem;', text: I.t('guide.title', lang) }),
        D.el(
          'div',
          { className: 'guide-toc-links' },
          guides.map((g, i) =>
            D.el('a', { href: '#' + g.id }, [
              D.el('span', { text: pick(g.title) }),
              D.el('span', { style: 'font-family:var(--font-mono);color:var(--color-cobalt);', text: '0' + (i + 1) })
            ])
          )
        )
      ]),
      D.el('div', { style: 'display:flex;flex-direction:column;gap:1rem;' }, [
        D.el('div', { className: 'callout callout--warning', text: I.t('guide.placeholderNotice', lang) }),
        ...guides.map((g, i) =>
          D.el('article', { id: g.id, className: 'panel' }, [
            D.el('div', { style: 'display:flex;gap:0.5rem;align-items:center;' }, [
              D.el('span', { className: 'tag tag--cobalt', text: '0' + (i + 1) }),
              D.el('span', { className: 'tag', text: pick(g.category) })
            ]),
            D.el('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;margin-block:0.65rem 0.45rem;', text: pick(g.title) }),
            D.el('p', { style: 'color:var(--color-ink-muted);', text: pick(g.body) })
          ])
        )
      ])
    ]);
  }

  async function renderMembership() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const live = F.isEnabled();
    const statusBox = F.statusBox();

    host.appendChild(
      live
        ? header(F.s('membershipTitle', lang), F.s('membershipTitle', lang), F.s('membershipLead', lang))
        : header(I.t('demoBannerBadge', lang), I.t('membership.title', lang), I.t('membership.lead', lang))
    );

    const form = D.el('form', { className: 'panel', style: 'display:flex;flex-direction:column;gap:1rem;' }, [
      live ? null : D.el('p', { className: 'callout callout--warning', text: F.s('demoNote', lang) }),
      F.field({ id: 'mem-name', name: 'name', label: F.s('fullName', lang), required: true, autocomplete: 'name', lang }),
      F.field({ id: 'mem-email', name: 'email', type: 'email', label: F.s('email', lang), required: true, autocomplete: 'email', lang }),
      F.field({ id: 'mem-dept', name: 'department', label: F.s('department', lang), required: true, lang }),
      F.field({ id: 'mem-studentno', name: 'student_number', label: F.s('studentNo', lang), lang }),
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
    F.attach(form, { formName: 'membership', subject: 'ÇOMÜ AFRO — New membership application', successKey: 'membershipSuccess', status: statusBox });

    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container split-6-6' }, [
          D.el('div', { className: 'panel panel--cobalt', style: 'display:flex;flex-direction:column;justify-content:space-between;gap:1rem;' }, [
            D.el('div', {}, [
              live ? null : eBadgeCitrus(I.t('demoBannerBadge', lang)),
              D.el('h2', { style: 'font-family:var(--font-display);font-size:1.6rem;margin-block:0.85rem 0.5rem;', text: F.s('membershipTitle', lang) }),
              D.el('p', { style: 'color:rgba(255,255,255,0.88);', text: F.s('membershipLead', lang) })
            ]),
            D.el('a', { href: 'privacy.html', className: 'action-link action-link--on-dark', text: F.s('privacyLink', lang) + ' →' })
          ]),
          form
        ])
      ])
    );
    const charter = await Data.getCharter();
    if (charter) host.appendChild(CB.membershipInfo(charter, lang));
  }

  function eBadgeCitrus(text) {
    return D.el('span', { className: 'tag tag--citrus', text });
  }

  async function renderContact(settings) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const c = extra[lang] || extra.en;
    const live = F.isEnabled();
    const statusBox = F.statusBox();

    const form = D.el('form', { className: 'panel', style: 'display:flex;flex-direction:column;gap:0.9rem;' }, [
      D.el('h2', { style: 'font-family:var(--font-display);font-size:1.25rem;', text: F.s('contactHeading', lang) }),
      live ? null : D.el('p', { className: 'callout callout--warning', text: F.s('demoNote', lang) }),
      F.field({ id: 'cnt-name', name: 'name', label: F.s('fullName', lang), required: true, autocomplete: 'name', lang }),
      F.field({ id: 'cnt-email', name: 'email', type: 'email', label: F.s('email', lang), required: true, autocomplete: 'email', lang }),
      F.field({ id: 'cnt-msg', name: 'message', label: F.s('message', lang), required: true, multiline: true, lang }),
      F.consentField('cnt-consent', lang),
      F.honeypot(),
      D.el('button', { type: 'submit', className: 'btn btn--primary', text: F.s('contactSubmit', lang) }),
      statusBox
    ]);
    F.attach(form, { formName: 'contact', subject: 'ÇOMÜ AFRO — New contact message', successKey: 'contactSuccess', status: statusBox });

    host.appendChild(header(live ? I.t('contact.title', lang) : I.t('demoBannerBadge', lang), I.t('contact.title', lang), I.t('contact.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container split-6-6' }, [
          D.el('div', { className: 'panel', style: 'display:flex;flex-direction:column;gap:0.9rem;' }, [
            D.el('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;', text: pick(settings.communityName) }),
            D.el('p', { style: 'color:var(--color-ink-muted);', text: pick(settings.contact?.location) }),
            settings.contact?.email
              ? D.el('p', { className: 'contact-line' }, [
                  D.el('strong', { text: c.emailLabel + ': ' }),
                  D.el('a', { href: 'mailto:' + settings.contact.email, className: 'action-link', text: settings.contact.email })
                ])
              : null,
            settings.contact?.instagram
              ? D.el('p', { className: 'contact-line' }, [
                  D.el('strong', { text: 'Instagram: ' }),
                  D.el('a', {
                    href: 'https://www.instagram.com/' + encodeURIComponent(settings.contact.instagram) + '/',
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    dir: 'ltr',
                    className: 'action-link',
                    text: '@' + settings.contact.instagram
                  })
                ])
              : null,
            D.el('p', { className: 'callout', text: c.socialEmpty })
          ]),
          form
        ])
      ])
    );
  }

  async function renderPrivacy() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    host.appendChild(header(I.t('demoBannerBadge', lang), I.t('privacy.title', lang), I.t('privacy.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow' }, [
          D.el('div', { className: 'panel prose' }, [
            F.isEnabled()
              ? D.el('p', { text: F.s('privacyForms', lang) })
              : D.el('p', { text: I.t('privacy.body1', lang) }),
            D.el('p', { text: I.t('privacy.body2', lang) })
          ])
        ])
      ])
    );
  }

  async function renderNotFound() {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container--narrow' }, [
          D.el('div', { className: 'empty-state' }, [
            D.el('span', { className: 'tag tag--cobalt', text: '404' }),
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
    'not-found': ['home', renderNotFound]
  };

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    const entry = map[page];
    if (entry) S.initPublicPage(entry[0], entry[1]);
  });
})(window);
