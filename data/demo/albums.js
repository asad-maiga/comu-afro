(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  global.COMU_AFRO.DEMO_DATA.albums = function () {
    const now = new Date().toISOString();
    return [
      {
        id: 'alb-community',
        slug: 'canakkale-community-moments',
        status: 'published',
        date: '2026-04-12',
        coverMediaId: 'med-tour',
        title: {
          en: 'Çanakkale Student Moments (Illustrative)',
          fr: 'Instants Étudiants à Çanakkale (Illustratif)',
          tr: 'Çanakkale Öğrenci Anıları (Örnek Albüm)',
          ar: 'لحظات طلابية في تشاناكالي (ألبوم توضيحي)',
          pt: 'Momentos Estudantis em Çanakkale (Ilustrativo)'
        },
        description: {
          en: 'Four representative demonstration photographs illustrating coastal walks, cultural gatherings, shared meals, and student life in Çanakkale.',
          fr: 'Quatre photographies représentatives illustrant les promenades côtières, soirées culturelles, repas partagés et la vie étudiante à Çanakkale.',
          tr: 'Çanakkale’deki sahil yürüyüşlerini, kültür buluşmalarını, ortak sofraları ve öğrenci yaşamını temsil eden dört örnek fotoğraf.',
          ar: 'أربع صور توضيحية تمثيلية تجسد النزهات الساحلية واللقاءات الثقافية والوجبات المشتركة والحياة الطلابية في تشاناكالي.',
          pt: 'Quatro fotografias representativas de demonstração que ilustram passeios costeiros, encontros culturais, refeições partilhadas e a vida estudantil em Çanakkale.'
        },
        createdAt: now,
        updatedAt: now
      }
    ];
  };

  global.COMU_AFRO.DEMO_DATA.media = function () {
    const now = new Date().toISOString();
    return [
      {
        id: 'med-tour',
        albumId: 'alb-community',
        mediaType: 'image',
        src: 'assets/images/event-canakkale-tour.webp',
        date: '2026-04-12',
        caption: {
          en: 'Dardanelles waterfront walk',
          fr: 'Promenade au bord des Dardanelles',
          tr: 'Çanakkale sahil yürüyüşü',
          ar: 'نزهة على ساحل الدردنيل',
          pt: 'Passeio à beira dos Dardanelos'
        },
        alt: {
          en: 'Illustrative demonstration photo of African students walking along the Çanakkale waterfront.',
          fr: 'Photo illustrative d’étudiants africains marchant le long du littoral de Çanakkale.',
          tr: 'Çanakkale sahilinde yürüyen Afrikalı öğrencileri gösteren temsili görsel.',
          ar: 'صورة توضيحية تمثيلية لطلاب يسيرون على طول ساحل تشاناكالي.',
          pt: 'Fotografia ilustrativa de demonstração de estudantes a caminhar ao longo da orla marítima de Çanakkale.'
        },
        createdAt: now
      },
      {
        id: 'med-cultural',
        albumId: 'alb-community',
        mediaType: 'image',
        src: 'assets/images/event-cultural-night.webp',
        date: '2026-04-10',
        caption: {
          en: 'Cultural night & rhythm showcase',
          fr: 'Soirée culturelle et rythmes partagés',
          tr: 'Kültür gecesi ve ritim paylaşımı',
          ar: 'أمسية ثقافية وعرض إيقاعي',
          pt: 'Noite cultural e mostra de ritmos'
        },
        alt: {
          en: 'Illustrative demonstration photo of a student cultural celebration.',
          fr: 'Photo illustrative d’une célébration culturelle étudiante.',
          tr: 'Öğrenci kültür gecesini temsil eden temsili görsel.',
          ar: 'صورة توضيحية تمثيلية لاحتفال ثقافي طلابي.',
          pt: 'Fotografia ilustrativa de demonstração de uma celebração cultural estudantil.'
        },
        createdAt: now
      },
      {
        id: 'med-networking',
        albumId: 'alb-community',
        mediaType: 'image',
        src: 'assets/images/event-networking.webp',
        date: '2026-04-06',
        caption: {
          en: 'Shared table & peer mentoring',
          fr: 'Table partagée et entraide étudiante',
          tr: 'Ortak sofra ve akran dayanışması',
          ar: 'مائدة مشتركة وإرشاد بين الأقران',
          pt: 'Mesa partilhada e apoio entre pares'
        },
        alt: {
          en: 'Illustrative demonstration photo of students sharing a community meal.',
          fr: 'Photo illustrative d’étudiants partageant un repas communautaire.',
          tr: 'Birlikte yemek yiyen öğrencileri gösteren temsili görsel.',
          ar: 'صورة توضيحية تمثيلية لطلاب يتشاركون وجبة جماعية.',
          pt: 'Fotografia ilustrativa de demonstração de estudantes a partilhar uma refeição.'
        },
        createdAt: now
      },
      {
        id: 'med-food',
        albumId: 'alb-community',
        mediaType: 'image',
        src: 'assets/images/event-food-festival.webp',
        date: '2026-04-02',
        caption: {
          en: 'Culinary heritage & hospitality',
          fr: 'Patrimoine culinaire et hospitalité',
          tr: 'Mutfak mirası ve misafirperverlik',
          ar: 'التراث الغذائي وكرم الضيافة',
          pt: 'Património gastronómico e hospitalidade'
        },
        alt: {
          en: 'Illustrative demonstration photo of students enjoying a shared culinary gathering.',
          fr: 'Photo illustrative d’étudiants partageant un moment culinaire.',
          tr: 'Ortak yemek etkinliğini gösteren temsili görsel.',
          ar: 'صورة توضيحية تمثيلية لطلاب يستمتعون بلقاء ضيافة مشترك.',
          pt: 'Fotografia ilustrativa de demonstração de estudantes num encontro gastronómico.'
        },
        createdAt: now
      }
    ];
  };
})(window);
