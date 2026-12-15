(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S } = global.COMU_AFRO;

  const copy = {
    en: {
      heroTag: 'ÇOMÜ AFRO Student Club · Çanakkale',
      heroTitlePre: 'Welcome to ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Different cultures, a shared future — celebrating Africa’s cultural diversity, strengthening friendship and solidarity, and supporting student development at Çanakkale Onsekiz Mart University.',
      heroPrimary: 'Explore Events',
      heroSecondary: 'Who We Are',
      heroChip: 'Çanakkale · Student Life',
      whoHeading: 'Who Are We?',
      whoHighlight: 'Çanakkale Onsekiz Mart University',
      whoBtn: 'Want to Find More About Us?',
      carouselTitle: 'Community Moments',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      eventsEyebrow: 'Activity Areas',
      eventsTitle: 'Proposed Activities',
      eventsLead: 'Illustrative examples of cultural, academic, and welcome activities planned within university approval.',
      learnMore: 'Learn More',
      resourcesEyebrow: 'Student Support',
      resourcesTitle: 'Student Guide & Notices',
      resourcesLead: 'Guidance on joining the club, cultural exchange, and university integration support.',
      openGuide: 'Open Student Guide',
      readNotice: 'Read Notice',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'ÇOMÜ AFRO Student Club',
      joinHeading: 'Ready to feel at home in Çanakkale?',
      joinBody: 'Open to eligible ÇOMÜ students who share our objectives — explore membership or organizational roles.',
      joinBtn: 'Explore Membership Demo',
      leadershipBtn: 'Meet Leadership'
    },
    fr: {
      heroTag: 'Club étudiant ÇOMÜ AFRO · Çanakkale',
      heroTitlePre: 'Bienvenue sur ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Des cultures différentes, un avenir commun — promouvoir la diversité culturelle africaine, renforcer l’amitié et la solidarité et soutenir le développement étudiant à ÇOMÜ.',
      heroPrimary: 'Voir les événements',
      heroSecondary: 'Qui sommes-nous',
      heroChip: 'Çanakkale · Vie Étudiante',
      whoHeading: 'Qui sommes-nous ?',
      whoHighlight: 'Université Çanakkale Onsekiz Mart',
      whoBtn: 'En savoir plus sur nous',
      carouselTitle: 'Instants de la Communauté',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
      eventsEyebrow: 'Domaines d’activité',
      eventsTitle: 'Activités Proposées',
      eventsLead: 'Exemples illustratifs d’activités culturelles, académiques et d’accueil soumises à l’approbation universitaire.',
      learnMore: 'En savoir plus',
      resourcesEyebrow: 'Orientation Étudiante',
      resourcesTitle: 'Guide Étudiant & Avis',
      resourcesLead: 'Repères pour adhérer au club, échanger entre cultures et faciliter l’intégration universitaire.',
      openGuide: 'Ouvrir le Guide',
      readNotice: 'Lire l’avis',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'Club étudiant ÇOMÜ AFRO',
      joinHeading: 'Prêt à trouver votre place à Çanakkale ?',
      joinBody: 'Ouvert aux étudiants éligibles de ÇOMÜ qui partagent nos objectifs — découvrez l’adhésion ou l’organisation du club.',
      joinBtn: 'Formulaire d’adhésion',
      leadershipBtn: 'Voir la structure'
    },
    tr: {
      heroTag: 'ÇOMÜ AFRO Öğrenci Kulübü · Çanakkale',
      heroTitlePre: 'Hoş geldiniz: ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Farklı kültürler, ortak bir gelecek — Afrika’nın kültürel çeşitliliğini tanıtan, öğrenciler arasında dostluk ve dayanışmayı güçlendiren ÇOMÜ öğrenci kulübü.',
      heroPrimary: 'Etkinlikleri İncele',
      heroSecondary: 'Biz Kimiz?',
      heroChip: 'Çanakkale · Öğrenci Yaşamı',
      whoHeading: 'Biz Kimiz?',
      whoHighlight: 'Çanakkale Onsekiz Mart Üniversitesi',
      whoBtn: 'Hakkımızda Daha Fazlası',
      carouselTitle: 'Topluluktan Kareler',
      prevPhoto: 'Önceki fotoğraf',
      nextPhoto: 'Sonraki fotoğraf',
      eventsEyebrow: 'Faaliyet Alanları',
      eventsTitle: 'Önerilen Etkinlikler',
      eventsLead: 'Üniversite izniyle gerçekleştirilmesi planlanan kültürel, akademik ve tanışma etkinliklerinden temsili örnekler.',
      learnMore: 'Detayları Gör',
      resourcesEyebrow: 'Öğrenci Desteği',
      resourcesTitle: 'Öğrenci Rehberi ve Duyurular',
      resourcesLead: 'Kulübe katılım, kültürlerarası etkileşim ve üniversite yaşamına uyum hakkında temel bilgiler.',
      openGuide: 'Rehberi Aç',
      readNotice: 'Duyuruyu Oku',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'ÇOMÜ AFRO Öğrenci Kulübü',
      joinHeading: 'Çanakkale’de topluluğa katılmaya hazır mısınız?',
      joinBody: 'Kulübün amaçlarını benimseyen ÇOMÜ öğrencilerine açıktır — üyelik sürecini ve kulüp organlarını inceleyin.',
      joinBtn: 'Örnek Üyelik Formu',
      leadershipBtn: 'Kulüp Organları'
    },
    ar: {
      heroTag: 'النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO)',
      heroTitlePre: 'مرحباً بكم في ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'ثقافات متنوعة، ومستقبل مشترك — نحتفي بالتنوع الثقافي الإفريقي، ونعزز الصداقة والتضامن بين الطلاب، وندعم تطورهم في جامعة تشاناكالي 18 مارس، وأبوابنا مفتوحة لجميع طلاب الجامعة المؤهلين.',
      heroPrimary: 'استكشف الأنشطة',
      heroSecondary: 'من نحن',
      heroChip: 'تشاناكالي · الحياة الطلابية',
      whoHeading: 'من نحن؟',
      whoHighlight: 'جامعة تشاناكالي 18 مارس',
      whoBtn: 'اكتشف المزيد عنا',
      carouselTitle: 'لقطات طلابية',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
      eventsEyebrow: 'مجالات الأنشطة',
      eventsTitle: 'الأنشطة المقترحة',
      eventsLead: 'أمثلة توضيحية للأنشطة الثقافية والأكاديمية والترحيبية المخطط لها وفق موافقة الجامعة.',
      learnMore: 'اعرف المزيد',
      resourcesEyebrow: 'دعم الطلاب',
      resourcesTitle: 'دليل الطالب والإعلانات',
      resourcesLead: 'إرشادات حول الانضمام إلى النادي والتبادل الثقافي ودعم الاندماج الجامعي.',
      openGuide: 'فتح دليل الطالب',
      readNotice: 'قراءة الإعلان',
      passEyebrow: 'comu-afro · تشاناكالي',
      passTitle: 'النادي الطلابي ÇOMÜ AFRO',
      joinHeading: 'هل أنت مستعد للانضمام إلينا في تشاناكالي؟',
      joinBody: 'مفتوح لجميع طلاب جامعة تشاناكالي 18 مارس المؤهلين ممن يشاركوننا أهدافنا — استكشف العضوية وهيكل النادي.',
      joinBtn: 'استكشف نموذج العضوية',
      leadershipBtn: 'هيكل النادي'
    },
    pt: {
      heroTag: 'Clube Estudantil ÇOMÜ AFRO · Çanakkale',
      heroTitlePre: 'Bem-vindo ao ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Culturas diferentes, um futuro partilhado — celebrar a diversidade cultural de África, fortalecer a amizade e a solidariedade e apoiar o desenvolvimento estudantil na Universidade Çanakkale Onsekiz Mart.',
      heroPrimary: 'Explorar Atividades',
      heroSecondary: 'Quem Somos',
      heroChip: 'Çanakkale · Vida Estudantil',
      whoHeading: 'Quem Somos?',
      whoHighlight: 'Universidade Çanakkale Onsekiz Mart',
      whoBtn: 'Saber Mais Sobre Nós',
      carouselTitle: 'Momentos da Comunidade',
      prevPhoto: 'Fotografia anterior',
      nextPhoto: 'Fotografia seguinte',
      eventsEyebrow: 'Áreas de Atividade',
      eventsTitle: 'Atividades Propostas',
      eventsLead: 'Exemplos ilustrativos de atividades culturais, académicas e de acolhimento previstas mediante aprovação universitária.',
      learnMore: 'Saber Mais',
      resourcesEyebrow: 'Apoio ao Estudante',
      resourcesTitle: 'Guia do Estudante e Avisos',
      resourcesLead: 'Orientações sobre adesão ao clube, intercâmbio cultural e apoio à integração universitária.',
      openGuide: 'Abrir Guia do Estudante',
      readNotice: 'Ler Aviso',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'Clube Estudantil ÇOMÜ AFRO',
      joinHeading: 'Pronto para se juntar a nós em Çanakkale?',
      joinBody: 'Aberto a estudantes elegíveis da ÇOMÜ que partilhem os nossos objetivos — explore a adesão ou a estrutura do clube.',
      joinBtn: 'Explorar Adesão (Exemplo)',
      leadershipBtn: 'Estrutura do Clube'
    }
  };

  function createSvgMotif() {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 560 420');
    svg.setAttribute('class', 'isa-hero__motif');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `
      <circle cx="465" cy="78" r="58" fill="#E9E2FF"/>
      <circle cx="90" cy="340" r="44" fill="#E9E2FF"/>
      <path d="M40 90 C120 35, 190 120, 260 65" stroke="#7653CF" stroke-width="3" stroke-dasharray="7 7" fill="none" opacity="0.45"/>
      <circle cx="488" cy="336" r="18" stroke="#382478" stroke-width="3" fill="none" opacity="0.35"/>
    `;
    return svg;
  }

  async function render(settings) {
    const host = document.getElementById('main-content');
    D.clear(host);
    const lang = D.getLang();
    const c = copy[lang] || copy.en;
    const pick = (o) => D.pickLocalized(o, lang);
    const e = D.el;

    const [events, media, anns, guides] = await Promise.all([
      Data.getEvents(),
      Data.getMedia(),
      Data.getAnnouncements({ includeExpired: false }),
      Data.getGuides()
    ]);

    const heroPhoto = media.find((m) => m.id === 'med-cultural') || media[0];
    const whoPhoto = media.find((m) => m.id === 'med-networking') || media[1] || media[0];

    // 1. Welcoming Hero Section
    host.append(
      e('section', { className: 'isa-hero' }, [
        e('div', { className: 'container isa-hero__grid' }, [
          e('div', {}, [
            e('span', { className: 'tag', text: c.heroTag }),
            e('h1', { className: 'isa-hero__title' }, [
              c.heroTitlePre,
              e('span', { dir: 'ltr', text: c.heroTitleAccent })
            ]),
            e('p', { className: 'isa-hero__lead', text: c.heroLead }),
            e('div', { className: 'isa-hero__actions' }, [
              e('a', { href: 'events.html', className: 'btn btn--primary', text: c.heroPrimary }),
              e('a', { href: '#who-we-are', className: 'btn btn--outline', text: c.heroSecondary })
            ])
          ]),
          e('div', { className: 'isa-hero__visual' }, [
            createSvgMotif(),
            e('figure', { className: 'isa-hero__frame' }, [
              e('img', {
                src: heroPhoto ? heroPhoto.src : 'assets/images/event-cultural-night.webp',
                alt: heroPhoto ? pick(heroPhoto.alt) : '',
                width: 1264,
                height: 848,
                fetchpriority: 'high'
              }),
              e('figcaption', { className: 'isa-hero__chip', text: c.heroChip })
            ])
          ])
        ])
      ])
    );

    // 2. Who Are We? (Double-Framed Photo Left + Intro Right)
    host.append(
      e('section', { id: 'who-we-are', className: 'isa-who' }, [
        e('div', { className: 'container isa-who__grid' }, [
          e('figure', { className: 'double-frame' }, [
            e('img', {
              src: whoPhoto ? whoPhoto.src : 'assets/images/event-networking.webp',
              alt: whoPhoto ? pick(whoPhoto.alt) : '',
              loading: 'lazy'
            })
          ]),
          e('div', {}, [
            e('h2', { className: 'isa-who__heading', text: c.whoHeading }),
            e('p', { className: 'isa-who__body' }, [
              e('strong', { text: c.whoHighlight + ' — ' }),
              pick(settings.shortDescription)
            ]),
            e('a', { href: 'about.html', className: 'btn btn--primary', text: c.whoBtn })
          ])
        ])
      ])
    );

    // 3. Community Photography Horizontal Carousel (4 representative photos)
    const carouselPhotos = media.slice(0, 4);
    const track = e(
      'div',
      { className: 'isa-carousel-track', role: 'region', 'aria-label': c.carouselTitle },
      carouselPhotos.map((item, idx) =>
        e(
          'button',
          {
            type: 'button',
            className: 'carousel-card',
            'aria-label': pick(item.caption),
            onClick: () => S.openLightbox(carouselPhotos, idx, lang)
          },
          [
            e('img', { src: item.src, alt: pick(item.alt), loading: 'lazy' }),
            e('div', { className: 'carousel-card__cap', text: pick(item.caption) })
          ]
        )
      )
    );

    host.append(
      e('section', { className: 'isa-carousel-sec' }, [
        e('div', { className: 'container' }, [
          e('div', { className: 'isa-carousel-head' }, [
            e('h2', { text: c.carouselTitle }),
            e('div', { className: 'isa-carousel-controls' }, [
              e('button', {
                type: 'button',
                className: 'carousel-btn',
                'aria-label': c.prevPhoto,
                text: '←',
                onClick: () => track.scrollBy({ left: -300, behavior: 'smooth' })
              }),
              e('button', {
                type: 'button',
                className: 'carousel-btn',
                'aria-label': c.nextPhoto,
                text: '→',
                onClick: () => track.scrollBy({ left: 300, behavior: 'smooth' })
              }),
              e('a', { href: 'gallery.html', className: 'action-link', style: 'margin-inline-start:0.5rem;', text: I.t('home.viewGallery', lang) + ' →' })
            ])
          ]),
          track
        ])
      ])
    );

    // 4. Upcoming Events (2 Sample Ticket Cards)
    const ticketCards = await Promise.all(
      events.slice(0, 2).map(async (ev, idx) => {
        const cover = await S.resolveMediaUrl(ev.coverMediaId);
        return e('article', { className: 'ticket-card' + (idx === 1 ? ' ticket-card--alt' : '') }, [
          e('img', { src: cover, alt: pick(ev.title), className: 'ticket-card__media', loading: 'lazy' }),
          e('div', { className: 'ticket-card__body' }, [
            e('div', {}, [
              e('h3', { className: 'ticket-card__title', text: pick(ev.title) }),
              e('p', { className: 'ticket-card__desc', text: pick(ev.summary) })
            ]),
            e('div', { className: 'ticket-card__divider' }, [
              e('time', { className: 'ticket-card__date', datetime: ev.startDate, text: D.formatDate(ev.startDate, lang) }),
              e('a', { href: 'event.html?slug=' + encodeURIComponent(ev.slug), className: 'btn btn--white btn--sm', text: c.learnMore })
            ])
          ])
        ]);
      })
    );

    host.append(
      e('section', { className: 'isa-events-sec' }, [
        e('div', { className: 'container' }, [
          e('div', { className: 'section-center-head' }, [
            e('span', { className: 'eyebrow', text: c.eventsEyebrow }),
            e('h2', { text: c.eventsTitle }),
            e('p', { text: c.eventsLead })
          ]),
          e('div', { className: 'ticket-grid' }, ticketCards)
        ])
      ])
    );

    // 5. Compact Student Resources & Notice Frame
    const notice = anns[0];
    host.append(
      e('section', { className: 'isa-resources-sec' }, [
        e('div', { className: 'container' }, [
          e('div', { className: 'resources-frame' }, [
            e('div', { style: 'display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;' }, [
              e('div', {}, [
                e('span', { className: 'eyebrow', text: c.resourcesEyebrow }),
                e('h2', { style: 'font-family:var(--font-display);font-size:clamp(1.5rem,2.6vw,2rem);color:var(--color-violet);margin-block-start:0.25rem;', text: c.resourcesTitle }),
                e('p', { style: 'color:var(--color-ink-muted);margin-block-start:0.25rem;', text: c.resourcesLead })
              ]),
              e('a', { href: 'student-guide.html', className: 'btn btn--outline btn--sm', text: c.openGuide })
            ]),
            e(
              'div',
              { className: 'resources-grid' },
              guides.slice(0, 3).map((g) =>
                e('a', { href: 'student-guide.html#' + encodeURIComponent(g.id), className: 'guide-mini-card' }, [
                  e('div', {}, [
                    e('span', { className: 'tag', style: 'margin-block-end:0.55rem;', text: g.category }),
                    e('h3', { text: pick(g.title) }),
                    e('p', { style: 'margin-block-start:0.35rem;', text: pick(g.body).slice(0, 96) + '…' })
                  ]),
                  e('span', { className: 'action-link', text: c.openGuide + ' →' })
                ])
              )
            ),
            notice
              ? e('div', { className: 'notice-strip' }, [
                  e('div', {}, [
                    e('strong', { style: 'color:var(--color-violet);margin-inline-end:0.5rem;', text: pick(notice.title) }),
                    e('span', { style: 'font-size:0.9rem;color:var(--color-ink-muted);', text: pick(notice.summary) })
                  ]),
                  e('a', { href: 'announcement.html?slug=' + encodeURIComponent(notice.slug), className: 'action-link', text: c.readNotice + ' →' })
                ])
              : null
          ])
        ])
      ])
    );

    // 6. Membership Invitation Showcase
    const passSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    passSvg.setAttribute('viewBox', '0 0 160 160');
    passSvg.setAttribute('class', 'community-pass__pattern');
    passSvg.setAttribute('aria-hidden', 'true');
    passSvg.innerHTML = `<circle cx="80" cy="80" r="64" stroke="#FFFFFF" stroke-width="6" fill="none"/><circle cx="80" cy="80" r="36" stroke="#E9E2FF" stroke-width="4" fill="none"/>`;

    host.append(
      e('section', { className: 'isa-join-sec' }, [
        e('div', { className: 'container' }, [
          e('div', { className: 'join-showcase' }, [
            e('div', { className: 'community-pass' }, [
              passSvg,
              e('div', { style: 'display:flex;align-items:center;gap:0.65rem;' }, [
                e('img', { src: 'assets/images/comu-afro-logo.png', alt: '', width: 34, height: 34, style: 'object-fit:contain;border-radius:8px;' }),
                e('span', { style: 'font-weight:700;font-size:1.1rem;', text: 'comu-afro' })
              ]),
              e('div', {}, [
                e('div', { style: 'font-size:0.8rem;color:var(--color-lilac);', text: c.passEyebrow }),
                e('div', { style: 'font-size:1.25rem;font-weight:700;', text: c.passTitle })
              ])
            ]),
            e('div', {}, [
              e('h2', { style: 'font-family:var(--font-display);font-size:clamp(1.6rem,2.8vw,2.2rem);color:var(--color-violet);margin-block-end:0.65rem;', text: c.joinHeading }),
              e('p', { style: 'color:var(--color-ink-muted);margin-block-end:1.35rem;max-inline-size:44ch;', text: c.joinBody }),
              e('div', { style: 'display:flex;flex-wrap:wrap;gap:0.75rem;' }, [
                e('a', { href: 'membership.html', className: 'btn btn--primary', text: c.joinBtn }),
                e('a', { href: 'leadership.html', className: 'btn btn--outline', text: c.leadershipBtn })
              ])
            ])
          ])
        ])
      ])
    );
  }

  document.addEventListener('DOMContentLoaded', () => S.initPublicPage('home', render));
})(window);
