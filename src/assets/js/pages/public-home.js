(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S, ClubBlocks: CB } = global.COMU_AFRO;

  const copy = {
    en: {
      heroTag: 'ÇOMÜ AFRO Student Club · Çanakkale',
      heroTitlePre: 'Welcome to ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Different cultures, a shared future. Cultural exchange, weekly language classes, and campus community at Çanakkale Onsekiz Mart University.',
      heroPrimary: 'Our Activities',
      heroSecondary: 'Who We Are',
      whoHeading: 'Who Are We?',
      whoHighlight: 'Çanakkale Onsekiz Mart University',
      whoBtn: 'Learn More About Our Club',
      carouselTitle: 'Community Moments',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      resourcesEyebrow: 'Student Support',
      resourcesTitle: 'Student Guide & Notices',
      resourcesTitleGuide: 'Student Guide',
      resourcesLead: 'Guidance on joining the club, our language programme, and university integration.',
      openGuide: 'Open Student Guide',
      readNotice: 'Read Notice',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'ÇOMÜ AFRO Student Club',
      joinHeading: 'Join our student community',
      joinBody: 'Open to eligible ÇOMÜ students who share our objectives. Explore membership rules and club bodies.',
      joinBtn: 'Apply for Membership',
      leadershipBtn: 'Club Bodies'
    },
    fr: {
      heroTag: 'Club étudiant ÇOMÜ AFRO · Çanakkale',
      heroTitlePre: 'Bienvenue sur ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Des cultures différentes, un avenir commun. Échanges culturels, cours de langues hebdomadaires et vie étudiante à l’Université Çanakkale Onsekiz Mart.',
      heroPrimary: 'Nos activités',
      heroSecondary: 'Qui sommes-nous',
      whoHeading: 'Qui sommes-nous ?',
      whoHighlight: 'Université Çanakkale Onsekiz Mart',
      whoBtn: 'En savoir plus sur le club',
      carouselTitle: 'Instants de la Communauté',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
      resourcesEyebrow: 'Orientation Étudiante',
      resourcesTitle: 'Guide Étudiant & Avis',
      resourcesTitleGuide: 'Guide Étudiant',
      resourcesLead: 'Repères pour adhérer au club, suivre les cours de langues et s’intégrer à l’université.',
      openGuide: 'Ouvrir le Guide',
      readNotice: 'Lire l’avis',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'Club étudiant ÇOMÜ AFRO',
      joinHeading: 'Rejoignez notre communauté étudiante',
      joinBody: 'Ouvert aux étudiants éligibles de ÇOMÜ qui partagent nos objectifs. Consultez l’adhésion et l’organisation du club.',
      joinBtn: 'Demander l’adhésion',
      leadershipBtn: 'Organes du club'
    },
    tr: {
      heroTag: 'ÇOMÜ AFRO Öğrenci Kulübü · Çanakkale',
      heroTitlePre: 'Hoş geldiniz: ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Farklı kültürler, ortak bir gelecek. Çanakkale Onsekiz Mart Üniversitesinde kültür paylaşımı, haftalık dil dersleri ve öğrenci dayanışması.',
      heroPrimary: 'Faaliyetlerimiz',
      heroSecondary: 'Biz Kimiz?',
      whoHeading: 'Biz Kimiz?',
      whoHighlight: 'Çanakkale Onsekiz Mart Üniversitesi',
      whoBtn: 'Kulübümüzü Yakından Tanıyın',
      carouselTitle: 'Topluluktan Kareler',
      prevPhoto: 'Önceki fotoğraf',
      nextPhoto: 'Sonraki fotoğraf',
      resourcesEyebrow: 'Öğrenci Desteği',
      resourcesTitle: 'Öğrenci Rehberi ve Duyurular',
      resourcesTitleGuide: 'Öğrenci Rehberi',
      resourcesLead: 'Kulübe katılım, dil programımız ve üniversite yaşamına uyum hakkında temel bilgiler.',
      openGuide: 'Rehberi Aç',
      readNotice: 'Duyuruyu Oku',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'ÇOMÜ AFRO Öğrenci Kulübü',
      joinHeading: 'Öğrenci topluluğumuza katılın',
      joinBody: 'Kulübün amaçlarını benimseyen tüm ÇOMÜ öğrencilerine açıktır. Üyelik koşullarını ve kulüp organlarını inceleyin.',
      joinBtn: 'Üyelik Başvurusu',
      leadershipBtn: 'Kulüp Organları'
    },
    ar: {
      heroTag: 'النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO)',
      heroTitlePre: 'مرحباً بكم في ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'ثقافات متنوعة ومستقبل مشترك. تبادل ثقافي ودروس لغات أسبوعية وتواصل طلابي في جامعة تشاناكالي 18 مارس.',
      heroPrimary: 'أنشطتنا',
      heroSecondary: 'من نحن',
      whoHeading: 'من نحن؟',
      whoHighlight: 'جامعة تشاناكالي 18 مارس',
      whoBtn: 'تعرّف أكثر على نادينا',
      carouselTitle: 'لقطات طلابية',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
      resourcesEyebrow: 'دعم الطلاب',
      resourcesTitle: 'دليل الطالب والإعلانات',
      resourcesTitleGuide: 'دليل الطالب',
      resourcesLead: 'إرشادات حول الانضمام إلى النادي وبرنامج اللغات والاندماج الجامعي.',
      openGuide: 'فتح دليل الطالب',
      readNotice: 'قراءة الإعلان',
      passEyebrow: 'comu-afro · تشاناكالي',
      passTitle: 'النادي الطلابي ÇOMÜ AFRO',
      joinHeading: 'انضم إلى مجتمعنا الطلابي',
      joinBody: 'العضوية مفتوحة لجميع طلاب جامعة تشاناكالي 18 مارس المؤهلين ممن يشاركوننا أهدافنا. تعرّف على العضوية وهيكل النادي.',
      joinBtn: 'قدّم طلب العضوية',
      leadershipBtn: 'هيكل النادي'
    },
    pt: {
      heroTag: 'Clube Estudantil ÇOMÜ AFRO · Çanakkale',
      heroTitlePre: 'Bem-vindo ao ',
      heroTitleAccent: 'comu-afro',
      heroLead: 'Culturas diferentes, um futuro partilhado. Intercâmbio cultural, aulas semanais de línguas e vida académica na Universidade Çanakkale Onsekiz Mart.',
      heroPrimary: 'As nossas atividades',
      heroSecondary: 'Quem Somos',
      whoHeading: 'Quem Somos?',
      whoHighlight: 'Universidade Çanakkale Onsekiz Mart',
      whoBtn: 'Saber Mais Sobre o Clube',
      carouselTitle: 'Momentos da Comunidade',
      prevPhoto: 'Fotografia anterior',
      nextPhoto: 'Fotografia seguinte',
      resourcesEyebrow: 'Apoio ao Estudante',
      resourcesTitle: 'Guia do Estudante e Avisos',
      resourcesTitleGuide: 'Guia do Estudante',
      resourcesLead: 'Orientações sobre adesão ao clube, programa de línguas e integração universitária.',
      openGuide: 'Abrir Guia do Estudante',
      readNotice: 'Ler Aviso',
      passEyebrow: 'comu-afro · Çanakkale',
      passTitle: 'Clube Estudantil ÇOMÜ AFRO',
      joinHeading: 'Junte-se à nossa comunidade estudantil',
      joinBody: 'Aberto a estudantes elegíveis da ÇOMÜ que partilhem os nossos objetivos. Consulte a adesão e os órgãos do clube.',
      joinBtn: 'Candidatar-me',
      leadershipBtn: 'Órgãos do Clube'
    }
  };

  function createSvgMotif() {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 560 420');
    svg.setAttribute('class', 'isa-hero__motif');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `
      <circle cx="465" cy="78" r="58" fill="#DCEEEF"/>
      <circle cx="90" cy="340" r="44" fill="#DCEEEF"/>
      <path d="M40 90 C120 35, 190 120, 260 65" stroke="#B8481F" stroke-width="3" stroke-dasharray="7 7" fill="none" opacity="0.45"/>
      <circle cx="488" cy="336" r="18" stroke="#0B4F57" stroke-width="3" fill="none" opacity="0.35"/>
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

    const [media, anns, guides] = await Promise.all([
      Data.getMedia(),
      Data.getAnnouncements({ includeExpired: false }),
      Data.getGuides()
    ]);

    const heroPhoto = media.find((m) => m.id === settings.heroMediaId) || media[0];
    const whoPhoto = media.find((m) => m.id === 'med-tomer-01') || media.find((m) => m.id === 'med-tanitim-03') || media[0];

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
              e('a', { href: 'events.html#faaliyet-alanlari', className: 'btn btn--primary', text: c.heroPrimary }),
              e('a', { href: '#who-we-are', className: 'btn btn--outline', text: c.heroSecondary })
            ])
          ]),
          e('div', { className: 'isa-hero__visual' }, [
            createSvgMotif(),
            e('figure', { className: 'isa-hero__frame' }, [
              S.zoomable(
                e('img', {
                  src: heroPhoto ? heroPhoto.src : 'assets/images/photos/tanitim-gunleri-01.webp',
                  srcset: D.photoSrcset(heroPhoto ? heroPhoto.src : 'assets/images/photos/tanitim-gunleri-01.webp'),
                  sizes: '(max-width: 979px) 100vw, 50vw',
                  alt: heroPhoto ? pick(heroPhoto.alt) : '',
                  width: 1600,
                  height: 1066,
                  style: heroPhoto?.pos ? 'object-position:' + heroPhoto.pos : null,
                  fetchpriority: 'high'
                }),
                heroPhoto ? pick(heroPhoto.caption) : '',
                lang
              )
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
            S.zoomable(
              D.thumbImg(whoPhoto ? whoPhoto.src : 'assets/images/photos/tomer-mezuniyeti-01.webp', {
                alt: whoPhoto ? pick(whoPhoto.alt) : '',
                focus: whoPhoto?.pos,
                loading: 'lazy'
              }),
              whoPhoto ? pick(whoPhoto.caption) : c.whoHeading,
              lang
            )
          ]),
          e('div', {}, [
            e('h2', { className: 'isa-who__heading', text: c.whoHeading }),
            e('p', { className: 'isa-who__body' }, [
              e('strong', { text: c.whoHighlight + ' · ' }),
              pick(settings.shortDescription)
            ]),
            e('a', { href: 'about.html', className: 'btn btn--primary', text: c.whoBtn })
          ])
        ])
      ])
    );

    // 3. Community Photography Horizontal Carousel
    const featured = media.filter((m) => m.featured);
    const carouselPhotos = featured.length ? featured : media.slice(0, 6);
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
            D.thumbImg(item.src, { alt: pick(item.alt), focus: item.pos, loading: 'lazy' }),
            e('div', { className: 'carousel-card__cap', text: pick(item.caption) })
          ]
        )
      )
    );

    const scrollStep = (forward) => {
      const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
      track.scrollBy({ left: (forward ? 300 : -300) * dir, behavior: 'smooth' });
    };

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
                onClick: () => scrollStep(false)
              }),
              e('button', {
                type: 'button',
                className: 'carousel-btn',
                'aria-label': c.nextPhoto,
                text: '→',
                onClick: () => scrollStep(true)
              }),
              e('a', { href: 'gallery.html', className: 'action-link', style: 'margin-inline-start:0.5rem;' }, [
                I.t('home.viewGallery', lang) + ' ',
                D.arrow('→')
              ])
            ])
          ]),
          track
        ])
      ])
    );

    // 4. Activity areas.
    const club = await Data.getClub();
    if (club) {
      const sec = CB.activities(club, lang, { compact: true });
      const allLink = e('p', { className: 'club-more' }, [
        e('a', { href: 'events.html#faaliyet-alanlari', className: 'btn btn--outline' }, [
          c.heroPrimary + ' ',
          D.arrow('→')
        ])
      ]);
      sec.querySelector('.container').appendChild(allLink);
      // The full list of aims lives on the About page; the home page stays short.
      host.append(sec);
    }

    // 5. Compact Student Resources & Notice Frame
    const notice = anns[0];
    host.append(
      e('section', { className: 'isa-resources-sec' }, [
        e('div', { className: 'container' }, [
          e('div', { className: 'resources-frame' }, [
            e('div', { style: 'display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;' }, [
              e('div', {}, [
                e('span', { className: 'eyebrow', text: c.resourcesEyebrow }),
                e('h2', { style: 'font-family:var(--font-display);font-size:clamp(1.5rem,2.6vw,2rem);color:var(--color-violet);margin-block-start:0.25rem;', text: anns.length ? c.resourcesTitle : c.resourcesTitleGuide }),
                e('p', { className: 'muted-text', style: 'margin-block-start:0.25rem;', text: c.resourcesLead })
              ]),
              e('a', { href: 'student-guide.html', className: 'btn btn--outline btn--sm', text: c.openGuide })
            ]),
            e(
              'div',
              { className: 'resources-grid' },
              guides.slice(0, 3).map((g) =>
                e('a', { href: 'student-guide.html#' + encodeURIComponent(g.id), className: 'guide-mini-card' }, [
                  e('div', {}, [
                    e('span', { className: 'tag', style: 'margin-block-end:0.55rem;', text: pick(g.category) }),
                    e('h3', { text: pick(g.title) }),
                    e('p', { style: 'margin-block-start:0.35rem;', text: pick(g.summary) || D.truncateWords(pick(g.body), 100) })
                  ]),
                  e('span', { className: 'action-link' }, [c.openGuide + ' ', D.arrow('→')])
                ])
              )
            ),
            notice
              ? e('div', { className: 'notice-strip' }, [
                  e('div', {}, [
                    e('strong', { style: 'color:var(--color-violet);margin-inline-end:0.5rem;', text: pick(notice.title) }),
                    e('span', { className: 'muted-text', style: 'font-size:0.9rem;', text: pick(notice.summary) })
                  ]),
                  e('a', { href: 'announcement.html?slug=' + encodeURIComponent(notice.slug), className: 'action-link' }, [
                    c.readNotice + ' ',
                    D.arrow('→')
                  ])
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
    passSvg.innerHTML = `<circle cx="80" cy="80" r="64" stroke="#FFFFFF" stroke-width="6" fill="none"/><circle cx="80" cy="80" r="36" stroke="#DCEEEF" stroke-width="4" fill="none"/>`;

    host.append(
      e('section', { className: 'isa-join-sec' }, [
        e('div', { className: 'container' }, [
          e('div', { className: 'join-showcase' }, [
            e('div', { className: 'community-pass' }, [
              passSvg,
              e('div', { style: 'display:flex;align-items:center;gap:0.65rem;' }, [
                e('img', { src: 'assets/images/comu-afro-logo-128.webp', alt: '', width: 34, height: 34, style: 'object-fit:contain;border-radius:8px;' }),
                e('span', { dir: 'ltr', style: 'font-weight:700;font-size:1.1rem;', text: 'comu-afro' })
              ]),
              e('div', {}, [
                e('div', { style: 'font-size:0.8rem;color:var(--color-lilac);', text: c.passEyebrow }),
                e('div', { style: 'font-size:1.25rem;font-weight:700;', text: c.passTitle })
              ])
            ]),
            e('div', {}, [
              e('h2', { style: 'font-family:var(--font-display);font-size:clamp(1.6rem,2.8vw,2.2rem);color:var(--color-violet);margin-block-end:0.65rem;', text: c.joinHeading }),
              e('p', { className: 'muted-text', style: 'margin-block-end:1.35rem;max-inline-size:44ch;', text: c.joinBody }),
              e('div', { className: 'btn-row' }, [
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
