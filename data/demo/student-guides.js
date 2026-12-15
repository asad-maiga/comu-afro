(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  global.COMU_AFRO.DEMO_DATA.studentGuides = function () {
    return [
      {
        id: 'gd-1',
        status: 'published',
        order: 1,
        category: { en: 'Membership', fr: 'Adhésion', tr: 'Üyelik', ar: 'العضوية', pt: 'Adesão' },
        title: {
          en: 'Joining the Club',
          fr: 'Rejoindre le club',
          tr: 'Kulübe Üyelik',
          ar: 'الانضمام إلى النادي',
          pt: 'Aderir ao Clube'
        },
        body: {
          en: 'Associate, undergraduate, and graduate students enrolled at Çanakkale Onsekiz Mart University may apply to join. Membership is open without discrimination by nationality, country, ethnicity, language, religion, or gender, and applications are evaluated by the Executive Board.',
          fr: 'Les étudiants inscrits en cycle court, licence ou master/doctorat à ÇOMÜ peuvent demander leur adhésion, sans distinction de nationalité, pays, origine, langue, religion ou genre. Les candidatures sont examinées par le Conseil exécutif.',
          tr: 'Çanakkale Onsekiz Mart Üniversitesinde kayıtlı önlisans, lisans veya lisansüstü öğrencileri milliyet, ülke, etnik köken, dil, din ve cinsiyet ayrımı olmaksızın başvurabilir. Başvurular Yönetim Kurulu tarafından değerlendirilir.',
          ar: 'يحق لجميع الطلاب المسجلين في برامج الدبلوم أو البكالوريوس أو الدراسات العليا بجامعة تشاناكالي 18 مارس التقدم للعضوية دون أي تمييز على أساس الجنسية أو البلد أو الأصل أو اللغة أو الدين أو الجنس، ويتولى مجلس الإدارة دراسة الطلبات.',
          pt: 'Os estudantes inscritos em cursos técnicos superiores, licenciaturas ou pós-graduações na Universidade Çanakkale Onsekiz Mart podem candidatar-se à adesão sem discriminação de nacionalidade, país, origem, língua, religião ou género; os pedidos são avaliados pela Direção Executiva.'
        }
      },
      {
        id: 'gd-2',
        status: 'published',
        order: 2,
        category: { en: 'Exchange', fr: 'Échanges', tr: 'Etkileşim', ar: 'التبادل', pt: 'Intercâmbio' },
        title: {
          en: 'Peer Connection & Cultural Exchange',
          fr: 'Échanges culturels et entraide',
          tr: 'Tanışma ve Kültürlerarası Etkileşim',
          ar: 'التواصل الطلابي والتبادل الثقافي',
          pt: 'Ligação entre Pares e Intercâmbio Cultural'
        },
        body: {
          en: 'The club fosters interaction among African, Turkish, and other international students through cultural presentations, language-sharing programs in Turkish, English, and French, and peer solidarity.',
          fr: 'Le club favorise les échanges entre étudiants africains, turcs et internationaux à travers des présentations culturelles, des ateliers linguistiques (turc, anglais, français) et la solidarité étudiante.',
          tr: 'Kulüp; Afrikalı, Türk ve diğer uluslararası öğrenciler arasında ülke tanıtımları, Türkçe-İngilizce-Fransızca dil ve kültür paylaşımı programları ile dostluk ve dayanışmayı güçlendirir.',
          ar: 'يعزز النادي التفاعل بين الطلاب الأفارقة والأتراك وسائر الطلاب الدوليين من خلال العروض الثقافية وبرامج تبادل اللغات بالتركية والإنجليزية والفرنسية والتضامن الطلابي.',
          pt: 'O clube promove a interação entre estudantes africanos, turcos e outros estudantes internacionais através de apresentações culturais, programas de partilha linguística em turco, inglês e francês e solidariedade estudantil.'
        }
      },
      {
        id: 'gd-3',
        status: 'published',
        order: 3,
        category: { en: 'Integration', fr: 'Intégration', tr: 'Uyum', ar: 'الاندماج', pt: 'Integração' },
        title: {
          en: 'University Integration & Approved Activities',
          fr: 'Intégration universitaire et activités approuvées',
          tr: 'Üniversiteye Uyum ve Onaylı Etkinlikler',
          ar: 'الاندماج الجامعي والأنشطة المعتمدة',
          pt: 'Integração Universitária e Atividades Aprovadas'
        },
        body: {
          en: 'New international students are supported in adapting to university life through welcome gatherings, academic and career workshops, volunteering, and sports meetups organized with university approval.',
          fr: 'Les nouveaux étudiants internationaux sont accompagnés dans leur adaptation à la vie universitaire grâce à des rencontres d’accueil, ateliers académiques, bénévolat et activités approuvées par l’université.',
          tr: 'Üniversiteye yeni başlayan uluslararası öğrencilerin uyum süreçlerine, üniversite izniyle düzenlenen tanışma buluşmaları, akademik-kariyer programları, gönüllülük ve sosyal etkinliklerle katkı sağlanır.',
          ar: 'يُدعم الطلاب الدوليون الجدد في التكيف مع الحياة الجامعية عبر لقاءات الترحيب وورش العمل الأكاديمية والمهنية والأنشطة التطوعية واللقاءات الرياضية المنظمة بموافقة الجامعة.',
          pt: 'Os novos estudantes internacionais recebem apoio na adaptação à vida universitária através de encontros de acolhimento, oficinas académicas e profissionais, voluntariado e atividades desportivas organizadas com aprovação da universidade.'
        }
      }
    ];
  };
})(window);
