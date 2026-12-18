/**
 * Club Blocks — reusable content sections built from data/club.js.
 */
(function (global) {
  'use strict';
  const { DOM: D } = global.COMU_AFRO;

  const UI = {
    en: {
      aimsEyebrow: 'Our purpose', aimsTitle: 'Our aims', aimsLead: 'What the club works for.',
      activitiesEyebrow: 'What we do', activitiesTitle: 'Activity areas',
      activitiesLead: 'The kinds of activities the club organises. Each one takes place with the approval of the Club Advisor and the university.',
      principlesEyebrow: 'Our principles', principlesTitle: 'How we work',
      principlesLead: 'How the club handles events, finances, partners and social media.',
      eligibilityTitle: 'Who can join', rightsTitle: 'Your rights as a member', dutiesTitle: 'Your responsibilities',
      leavingTitle: 'Leaving the club', governanceTitle: 'Good to know',
      noEventsTitle: 'No upcoming events yet',
      noEventsBody: 'Events are announced here once the Club Advisor and the university have approved them. Meanwhile, see the activity areas below.',
      openPhotoSuffix: 'view photo'
    },
    fr: {
      aimsEyebrow: 'Notre raison d’être', aimsTitle: 'Nos objectifs', aimsLead: 'Ce pour quoi le club agit.',
      activitiesEyebrow: 'Ce que nous faisons', activitiesTitle: 'Domaines d’activité',
      activitiesLead: 'Les types d’activités que le club organise. Chacune se tient avec l’accord du conseiller du club et de l’université.',
      principlesEyebrow: 'Nos principes', principlesTitle: 'Notre fonctionnement',
      principlesLead: 'Comment le club gère les événements, les finances, les partenaires et les réseaux sociaux.',
      eligibilityTitle: 'Qui peut adhérer', rightsTitle: 'Vos droits de membre', dutiesTitle: 'Vos engagements',
      leavingTitle: 'Quitter le club', governanceTitle: 'Bon à savoir',
      noEventsTitle: 'Aucun événement à venir pour le moment',
      noEventsBody: 'Les événements sont annoncés ici après l’accord du conseiller du club et de l’université. En attendant, découvrez les domaines d’activité ci-dessous.',
      openPhotoSuffix: 'voir la photo'
    },
    tr: {
      aimsEyebrow: 'Hedefimiz', aimsTitle: 'Amaçlarımız', aimsLead: 'Kulübün çalıştığı hedefler.',
      activitiesEyebrow: 'Neler yapıyoruz', activitiesTitle: 'Faaliyet alanları',
      activitiesLead: 'Kulübün düzenlediği faaliyet türleri. Her faaliyet Kulüp Danışmanı ve üniversitenin onayıyla gerçekleştirilir.',
      principlesEyebrow: 'İlkelerimiz', principlesTitle: 'Nasıl çalışırız',
      principlesLead: 'Etkinlikler, mali konular, iş birlikleri ve sosyal medyada izlediğimiz yol.',
      eligibilityTitle: 'Kimler üye olabilir', rightsTitle: 'Üye olarak haklarınız', dutiesTitle: 'Sorumluluklarınız',
      leavingTitle: 'Üyelikten ayrılma', governanceTitle: 'Bilmeniz gerekenler',
      noEventsTitle: 'Henüz yaklaşan etkinlik yok',
      noEventsBody: 'Etkinlikler, Kulüp Danışmanı ve üniversite tarafından onaylandıktan sonra burada duyurulur. O zamana kadar aşağıdaki faaliyet alanlarını inceleyebilirsiniz.',
      openPhotoSuffix: 'fotoğrafı aç'
    },
    ar: {
      aimsEyebrow: 'غايتنا', aimsTitle: 'أهدافنا', aimsLead: 'ما يعمل النادي من أجله.',
      activitiesEyebrow: 'ماذا نفعل', activitiesTitle: 'مجالات النشاط',
      activitiesLead: 'أنواع الأنشطة التي ينظمها النادي، ويُقام كل منها بموافقة مستشار النادي والجامعة.',
      principlesEyebrow: 'مبادئنا', principlesTitle: 'كيف نعمل',
      principlesLead: 'كيف يتعامل النادي مع الفعاليات والمال والشراكات ووسائل التواصل.',
      eligibilityTitle: 'من يحق له الانضمام', rightsTitle: 'حقوقك كعضو', dutiesTitle: 'مسؤولياتك',
      leavingTitle: 'الانسحاب من النادي', governanceTitle: 'معلومات مهمة',
      noEventsTitle: 'لا توجد فعاليات قادمة بعد',
      noEventsBody: 'تُعلَن الفعاليات هنا بعد موافقة مستشار النادي والجامعة. وحتى ذلك الحين يمكنك الاطلاع على مجالات النشاط أدناه.',
      openPhotoSuffix: 'عرض الصورة'
    },
    pt: {
      aimsEyebrow: 'O nosso propósito', aimsTitle: 'Os nossos objetivos', aimsLead: 'Aquilo por que o clube trabalha.',
      activitiesEyebrow: 'O que fazemos', activitiesTitle: 'Áreas de atividade',
      activitiesLead: 'Os tipos de atividades que o clube organiza. Cada uma realiza-se com a aprovação do orientador do clube e da universidade.',
      principlesEyebrow: 'Os nossos princípios', principlesTitle: 'Como funcionamos',
      principlesLead: 'Como o clube trata eventos, finanças, parceiros e redes sociais.',
      eligibilityTitle: 'Quem pode aderir', rightsTitle: 'Os seus direitos como membro', dutiesTitle: 'As suas responsabilidades',
      leavingTitle: 'Sair do clube', governanceTitle: 'Bom saber',
      noEventsTitle: 'Ainda não há eventos agendados',
      noEventsBody: 'Os eventos são anunciados aqui depois de aprovados pelo orientador do clube e pela universidade. Até lá, veja as áreas de atividade abaixo.',
      openPhotoSuffix: 'ver fotografia'
    }
  };

  const ui = (lang) => UI[lang] || UI.en;
  const e = D.el;

  function sectionHead(eyebrow, title, lead) {
    return e('div', { className: 'section-center-head' }, [
      e('span', { className: 'eyebrow', text: eyebrow }),
      e('h2', { text: title }),
      lead ? e('p', { text: lead }) : null
    ]);
  }

  /** Numbered list of aims. */
  function aims(club, lang) {
    const u = ui(lang);
    return e('section', { className: 'club-sec', id: 'amaclar' }, [
      e('div', { className: 'container' }, [
        sectionHead(u.aimsEyebrow, u.aimsTitle, u.aimsLead),
        e('ol', { className: 'club-aims' },
          club.aims.map((a) => e('li', {}, [e('span', { text: D.pickLocalized(a, lang) })])))
      ])
    ]);
  }

  /** Activity areas grouped with an image per group. */
  function activities(club, lang, { compact = false } = {}) {
    const u = ui(lang);
    const groups = club.activityGroups.map((g) => {
      const items = club.activities.filter((a) => a.group === g.id);
      const groupTitle = D.pickLocalized(g.title, lang);
      return e('article', { className: 'activity-card' }, [
        global.COMU_AFRO.PublicShell.zoomable(
          D.thumbImg(g.img, { className: 'activity-card__media', alt: '', loading: 'lazy', focus: g.pos }),
          `${groupTitle} — ${u.openPhotoSuffix}`,
          lang
        ),
        e('div', { className: 'activity-card__body' }, [
          e('h3', { className: 'activity-card__title', text: groupTitle }),
          compact
            ? e('p', { className: 'activity-card__summary', text: items.slice(0, 2).map((a) => D.pickLocalized(a.text, lang)).join(' · ') })
            : e('ul', { className: 'activity-card__list' }, items.map((a) => e('li', { text: D.pickLocalized(a.text, lang) })))
        ])
      ]);
    });
    return e('section', { className: 'club-sec club-sec--tint', id: 'faaliyet-alanlari' }, [
      e('div', { className: 'container' }, [
        sectionHead(u.activitiesEyebrow, u.activitiesTitle, u.activitiesLead),
        e('div', { className: 'activity-grid' }, compact ? groups.slice(0, 3) : groups)
      ])
    ]);
  }

  /** Operating principles. */
  function principles(club, lang) {
    const u = ui(lang);
    return e('section', { className: 'club-sec', id: 'ilkeler' }, [
      e('div', { className: 'container' }, [
        sectionHead(u.principlesEyebrow, u.principlesTitle, u.principlesLead),
        // On phones each principle folds to its title, so the page stays short.
        e('div', { className: 'grid-2' }, club.principles.map((p) =>
          e('details', { className: 'panel principle-card fold-card', open: global.innerWidth >= 760 }, [
            e('summary', {}, [e('h3', { text: D.pickLocalized(p.title, lang) })]),
            e('p', { text: D.pickLocalized(p.text, lang) })
          ])
        ))
      ])
    ]);
  }

  /** Membership rules. */
  function membershipInfo(club, lang) {
    const u = ui(lang);
    const m = club.membership;
    const listCard = (title, items, cls) => e('article', { className: 'panel member-card ' + cls }, [
      e('h3', { text: title }),
      e('ul', { className: 'check-list' }, items.map((i) => e('li', { text: D.pickLocalized(i, lang) })))
    ]);
    return e('section', { className: 'club-sec club-sec--tint' }, [
      e('div', { className: 'container' }, [
        e('article', { className: 'panel member-card' }, [
          e('h3', { text: u.eligibilityTitle }),
          e('p', { text: D.pickLocalized(m.eligibility, lang) })
        ]),
        e('div', { className: 'grid-2', style: 'margin-block:var(--space-5);' }, [
          listCard(u.rightsTitle, m.rights, 'member-card--rights'),
          listCard(u.dutiesTitle, m.duties, 'member-card--duties')
        ]),
        e('article', { className: 'panel member-card' }, [
          e('h3', { text: u.leavingTitle }),
          e('p', { text: D.pickLocalized(m.leaving, lang) })
        ])
      ])
    ]);
  }

  /** Extra governance rules for the leadership page. */
  function governanceNotes(club, lang) {
    const u = ui(lang);
    // Folds to its title on phones, like the principles.
    return e('details', { className: 'panel section-mt fold-card', open: global.innerWidth >= 760 }, [
      e('summary', {}, [e('h2', { style: 'font-family:var(--font-display);font-size:1.25rem;', text: u.governanceTitle })]),
      e('ul', { className: 'check-list', style: 'margin-block-start:0.75rem;' }, club.governanceNotes.map((n) => e('li', { text: D.pickLocalized(n, lang) })))
    ]);
  }

  /** Empty state for the events list while no approved events exist. */
  function noEvents(lang) {
    const u = ui(lang);
    return e('div', { className: 'empty-state' }, [
      e('h3', { text: u.noEventsTitle }),
      e('p', { text: u.noEventsBody }),
      e('a', { href: '#faaliyet-alanlari', className: 'action-link', style: 'display:inline-block;margin-block-start:0.75rem;', text: u.activitiesTitle + ' ↓' })
    ]);
  }

  global.COMU_AFRO.ClubBlocks = { aims, activities, principles, membershipInfo, governanceNotes, noEvents };
})(window);
