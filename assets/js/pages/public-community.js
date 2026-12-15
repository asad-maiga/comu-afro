(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S, FormService: F } = global.COMU_AFRO;

  const extra = {
    en: {
      pendingHistoryTitle: 'Official Records & Details Awaiting President Confirmation',
      pendingHistoryBody: 'The club operates under its approved constitution (16 chapters, 36 articles). Specific details—including the founding date, club president, advisor, board members, official contacts, and actual events—are awaiting confirmation from the club president.',
      constitutionLink: 'Approved Club Constitution',
      constitutionModalTitle: 'Approved Club Constitution',
      constitutionModalBody: 'The club’s 16-chapter, 36-article constitution has been approved. Note that individual future events and public use of the university emblem still require the relevant university authorizations under Articles 24 and 26. Public document download remains disabled until authorized.',
      announcementsEmptyBody: 'No verified announcements are available yet. Unapproved activities cannot be published as official club events.',
      pastTermsEmpty: 'Previous leadership terms are not yet archived.',
      socialEmpty: 'Official email, telephone, WhatsApp, Instagram, and physical office address are awaiting confirmation from the club president.',
      whyJoinTitle: 'Club Membership (Demo)',
      whyJoinBody: 'Open to associate, undergraduate, and graduate students at ÇOMÜ who support the club’s objectives, without discrimination. Applications are reviewed by the Executive Board. This form is a local visual demonstration only.'
    },
    fr: {
      pendingHistoryTitle: 'Informations officielles en attente de confirmation',
      pendingHistoryBody: 'Le club fonctionne selon ses statuts approuvés (16 chapitres, 36 articles). Les informations détaillées—date de fondation, présidence, conseiller, membres du conseil, contacts officiels et événements réels—sont en attente de confirmation par la présidence du club.',
      constitutionLink: 'Statuts approuvés du club',
      constitutionModalTitle: 'Statuts approuvés du club',
      constitutionModalBody: 'Les statuts du club (16 chapitres, 36 articles) sont approuvés. Conformément aux articles 24 et 26, chaque événement futur et l’utilisation publique de l’emblème universitaire restent soumis aux autorisations requises. Le téléchargement public reste désactivé jusqu’à autorisation.',
      announcementsEmptyBody: 'Aucune annonce vérifiée n’est disponible pour le moment. Les activités non approuvées ne peuvent pas être publiées comme événements officiels.',
      pastTermsEmpty: 'Les mandats précédents ne sont pas encore archivés.',
      socialEmpty: 'L’e-mail officiel, le téléphone, WhatsApp, Instagram et l’adresse du local sont en attente de confirmation par la présidence du club.',
      whyJoinTitle: 'Adhésion au club (Démo)',
      whyJoinBody: 'Ouvert sans discrimination aux étudiants inscrits à ÇOMÜ qui adhèrent aux objectifs du club. Les candidatures sont examinées par le Conseil exécutif. Ce formulaire est une démonstration locale uniquement.'
    },
    tr: {
      pendingHistoryTitle: 'Resmî Kayıtlar ve Güncel Bilgiler Beklenmektedir',
      pendingHistoryBody: 'Kulüp, onaylanmış kulüp tüzüğü (16 bölüm, 36 madde) çerçevesinde faaliyet gösterir. Kuruluş tarihi, kulüp başkanı, danışman, yönetim kurulu üyeleri, resmî iletişim kanalları ve gerçek etkinlik bilgileri kulüp başkanından beklenmektedir.',
      constitutionLink: 'Onaylanmış Kulüp Tüzüğü',
      constitutionModalTitle: 'Onaylanmış Kulüp Tüzüğü',
      constitutionModalBody: 'Kulübün 16 bölüm ve 36 maddeden oluşan tüzüğü onaylanmıştır. Bununla birlikte, Madde 24 ve Madde 26 uyarınca gelecekteki etkinlikler ve üniversite ambleminin kamusal kullanımı için ilgili üniversite izinleri ayrıca alınmalıdır. Yayın izni teyit edilmeden indirme bağlantısı sunulmamaktadır.',
      announcementsEmptyBody: 'Henüz doğrulanmış duyuru bulunmamaktadır. Üniversite tarafından onaylanmamış etkinlikler resmî kulüp etkinliği olarak duyurulamaz.',
      pastTermsEmpty: 'Önceki dönem kayıtları henüz arşivlenmemiştir.',
      socialEmpty: 'Resmî e-posta, telefon, WhatsApp, Instagram ve kulüp ofisi adresi kulüp başkanından beklenmektedir.',
      whyJoinTitle: 'Kulüp Üyeliği (Demo)',
      whyJoinBody: 'Kulübün amaçlarını benimseyen tüm ÇOMÜ önlisans, lisans ve lisansüstü öğrencilerine ayrım gözetmeksizin açıktır. Başvurular Yönetim Kurulu tarafından değerlendirilir. Bu form yalnızca yerel görsel tanıtımdır.'
    },
    ar: {
      pendingHistoryTitle: 'السجلات الرسمية والتفاصيل بانتظار تأكيد رئيس النادي',
      pendingHistoryBody: 'يعمل النادي وفق نظامه الأساسي المعتمد (16 فصلاً، 36 مادة). وتنتظر التفاصيل المحددة—بما في ذلك تاريخ التأسيس ورئيس النادي والمستشار وأعضاء مجلس الإدارة وبيانات التواصل الرسمية والفعاليات الفعلية—التأكيد من رئيس النادي.',
      constitutionLink: 'النظام الأساسي المعتمد للنادي',
      constitutionModalTitle: 'النظام الأساسي المعتمد للنادي',
      constitutionModalBody: 'تم اعتماد النظام الأساسي للنادي المكوّن من 16 فصلاً و36 مادة. ويُراعى أن الأنشطة المستقبلية الفردية والاستخدام العام لشعار الجامعة يظلان خاضعين للموافقات الجامعية اللازمة وفق المادتين 24 و26. ويظل التحميل العام للوثيقة متوقفاً حتى يُصرّح بنشرها.',
      announcementsEmptyBody: 'لا توجد إعلانات موثقة متاحة حالياً. لا يجوز نشر الأنشطة غير المعتمدة كفعاليات رسمية للنادي.',
      pastTermsEmpty: 'لم تتم أرشفة الدورات الإدارية السابقة بعد.',
      socialEmpty: 'البريد الإلكتروني الرسمي ورقم الهاتف وواتساب وإنستغرام وعنوان المكتب الفعلي بانتظار التأكيد من رئيس النادي.',
      whyJoinTitle: 'عضوية النادي (نموذج تجريبي)',
      whyJoinBody: 'مفتوح لجميع طلاب الدبلوم والبكالوريوس والدراسات العليا في جامعة تشاناكالي 18 مارس ممن يؤيدون أهداف النادي دون تمييز. يتولى مجلس الإدارة دراسة الطلبات. هذا النموذج للعرض البصري المحلي فقط.'
    },
    pt: {
      pendingHistoryTitle: 'Registos Oficiais e Detalhes Aguardam Confirmação',
      pendingHistoryBody: 'O clube funciona ao abrigo dos seus estatutos aprovados (16 capítulos, 36 artigos). Informações específicas—incluindo a data de fundação, presidência, orientador, membros da direção, contactos oficiais e eventos reais—aguardam confirmação da presidência do clube.',
      constitutionLink: 'Estatutos Aprovados do Clube',
      constitutionModalTitle: 'Estatutos Aprovados do Clube',
      constitutionModalBody: 'Os estatutos do clube (16 capítulos, 36 artigos) encontram-se aprovados. Nos termos dos artigos 24.º e 26.º, cada atividade futura e a utilização pública do emblema universitário continuam sujeitas às autorizações necessárias. A transferência pública do documento permanece desativada até autorização.',
      announcementsEmptyBody: 'Ainda não existem avisos verificados disponíveis. As atividades não aprovadas não podem ser divulgadas como eventos oficiais do clube.',
      pastTermsEmpty: 'Os mandatos anteriores ainda não se encontram arquivados.',
      socialEmpty: 'O correio eletrónico oficial, telefone, WhatsApp, Instagram e morada da sede aguardam confirmação da presidência do clube.',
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
          D.el('div', { className: 'empty-state' }, [
            D.el('h3', { text: c.pendingHistoryTitle }),
            D.el('p', { text: c.pendingHistoryBody }),
            D.el('button', {
              type: 'button',
              className: 'action-link',
              style: 'margin-block-start:0.75rem;background:none;border:0;padding:0;cursor:pointer;font:inherit;',
              text: c.constitutionLink + ' →',
              onClick: () => {
                const dlg = D.el('dialog', {
                  className: 'lightbox-dialog',
                  closedby: 'any',
                  'aria-labelledby': 'constitution-dlg-title'
                });
                dlg.append(
                  D.el('div', { className: 'lightbox__bar' }, [
                    D.el('h1', { id: 'constitution-dlg-title', className: 'lightbox__title', text: c.constitutionModalTitle }),
                    D.el('form', { method: 'dialog' }, [
                      D.el('button', { type: 'submit', className: 'btn btn--sm btn--ghost-dark', text: I.t('nav.close', lang), autofocus: true })
                    ])
                  ]),
                  D.el('div', { style: 'padding:1.5rem;color:#fff;max-inline-size:58ch;line-height:1.6;' }, [
                    D.el('p', { text: c.constitutionModalBody })
                  ])
                );
                dlg.addEventListener('close', () => dlg.remove());
                D.enableDialogLightDismiss(dlg);
                document.body.appendChild(dlg);
                dlg.showModal();
              }
            })
          ])
        ])
      ])
    );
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
    const { terms, members } = await Data.getLeadership();
    const termLabel = terms[0]?.label || I.t('leadership.currentTerm', lang);

    host.appendChild(header(I.t('demoBannerBadge', lang), I.t('leadership.title', lang), I.t('leadership.lead', lang)));
    host.appendChild(
      D.el('section', { className: 'page-body' }, [
        D.el('div', { className: 'container' }, [
          D.el('span', { className: 'tag tag--cobalt', style: 'margin-block-end:var(--space-4);', text: termLabel }),
          D.el(
            'div',
            { className: 'grid-2', style: 'margin-block-end:var(--space-6);' },
            members.map((m) =>
              D.el('article', { className: 'panel', style: 'display:flex;gap:1.25rem;align-items:flex-start;' }, [
                D.el('img', { src: m.avatarSrc, alt: '', width: 76, height: 76, style: 'flex-shrink:0;' }),
                D.el('div', {}, [
                  D.el('span', { className: 'eyebrow', text: pick(m.role) }),
                  D.el('h2', { style: 'font-family:var(--font-display);font-size:1.3rem;margin-block:0.2rem 0.25rem;', text: pick(m.name) }),
                  D.el('p', { style: 'font-size:0.85rem;color:var(--color-cobalt);font-weight:600;margin-block-end:0.45rem;', text: pick(m.department) }),
                  D.el('p', { style: 'font-size:0.92rem;color:var(--color-ink-muted);', text: pick(m.bio) })
                ])
              ])
            )
          ),
          D.el('div', { className: 'empty-state' }, [
            D.el('h3', { text: I.t('leadership.pastTerms', lang) }),
            D.el('p', { text: c.pastTermsEmpty })
          ])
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
              D.el('span', { className: 'tag', text: g.category })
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
            D.el('div', { className: 'empty-state', style: 'padding:1.25rem;' }, [
              D.el('p', { text: c.socialEmpty })
            ])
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
