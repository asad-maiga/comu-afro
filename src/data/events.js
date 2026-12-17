/**
 * Club events.
 *
 * Only events approved by the Club Advisor and the university may be published
 * as official club events. Add an event here only after that approval. While the
 * list is empty, the events page shows a short note and the activity areas.
 *
 * Template (copy into the array below and fill in):
 *
 *   {
 *     id: 'evt-2027-africa-days',          // unique
 *     slug: 'africa-cultural-days-2027',   // used in the URL: event.html?slug=...
 *     category: 'culture',                 // culture | academic | community | career | social
 *     status: 'published',
 *     allowRegistration: true,             // shows the registration form
 *     startDate: '2027-04-15T18:00:00+03:00', // or '2027-04-15' / '2027' when the time or day is unknown; leave out if there is no date
 *     location: { tr: 'ÇOMÜ Terzioğlu Yerleşkesi …', en: '…', fr: '…', ar: '…', pt: '…' },
 *     title:    { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     summary:  { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     description: { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     coverMediaId: 'med-tanitim-01',      // a media id from albums.js
 *     albumId: null
 *   }
 *
 * A weekly event uses `recurrence` instead of `startDate`; the site works out
 * the next session by itself (0 Sunday, 1 Monday … 6 Saturday):
 *
 *     recurrence: { weekday: 2, start: '17:30', end: '19:30' },          // one day a week
 *     recurrence: { weekdays: [2, 3, 4, 5], start: '17:30', end: '19:30' }, // several days
 *
 * `aliases` lists old slugs that should still open the event.
 *
 * Missing languages fall back to English, so tr + en is enough to start.
 */
(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONTENT = global.COMU_AFRO.CONTENT || {};

  const GENC_OFIS = {
    en: 'Terzioğlu Genç Ofis (youth office), Çanakkale',
    fr: 'Genç Ofis de Terzioğlu (bureau de la jeunesse), Çanakkale',
    tr: 'Terzioğlu Genç Ofis, Çanakkale',
    ar: 'مكتب الشباب (Genç Ofis) في ترزي أوغلو، تشاناكالي',
    pt: 'Genç Ofis de Terzioğlu (gabinete da juventude), Çanakkale'
  };

  global.COMU_AFRO.CONTENT.events = function () {
    return [
      // Weekly foreign-language classes + Speaking Club with Genç Ofis, Tuesday to Friday.
      // Which language is taught on which day is not listed on purpose.
      // To pause the classes, set status to 'draft'.
      {
        id: 'evt-dil-dersleri-speaking-club',
        slug: 'dil-dersleri-speaking-club',
        // Earlier per-language addresses still open this event.
        aliases: ['fransizca-dersi-speaking-club', 'ingilizce-dersi-speaking-club', 'arapca-dersi-speaking-club', 'portekizce-dersi-speaking-club'],
        category: 'academic',
        status: 'published',
        allowRegistration: true,
        recurrence: { weekdays: [2, 3, 4, 5], start: '17:30', end: '19:30' },
        location: GENC_OFIS,
        title: {
          en: 'Foreign Language Classes & Speaking Club',
          fr: 'Cours de langues étrangères et Speaking Club',
          tr: 'Yabancı Dil Dersleri ve Speaking Club',
          ar: 'دروس اللغات الأجنبية ونادي المحادثة',
          pt: 'Aulas de Línguas Estrangeiras e Speaking Club'
        },
        summary: {
          en: 'Tuesday to Friday, 17:30–19:30: foreign language lessons followed by conversation practice, at Terzioğlu Genç Ofis.',
          fr: 'Du mardi au vendredi, de 17 h 30 à 19 h 30 : cours de langues étrangères suivis d’une pratique de conversation, au Genç Ofis de Terzioğlu.',
          tr: 'Salıdan cumaya her gün 17:30–19:30 arasında Terzioğlu Genç Ofis’te yabancı dil dersleri ve konuşma pratiği.',
          ar: 'من الثلاثاء إلى الجمعة، من 17:30 إلى 19:30: دروس في اللغات الأجنبية يليها تدريب على المحادثة، في مكتب الشباب بترزي أوغلو.',
          pt: 'De terça a sexta-feira, das 17h30 às 19h30: aulas de línguas estrangeiras seguidas de prática de conversação, no Genç Ofis de Terzioğlu.'
        },
        description: {
          en: 'ÇOMÜ AFRO runs these sessions together with Genç Ofis. Each session starts with a foreign language lesson and continues as a Speaking Club for conversation practice. For ÇOMÜ students. Register below so the club can keep you informed of any change.',
          fr: 'ÇOMÜ AFRO organise ces séances avec le Genç Ofis. Chaque séance commence par un cours de langue étrangère et se poursuit en Speaking Club pour pratiquer la conversation. Destiné aux étudiants de l’ÇOMÜ. Inscrivez-vous ci-dessous pour être informé de tout changement.',
          tr: 'ÇOMÜ AFRO bu oturumları Genç Ofis ile birlikte düzenliyor. Her oturum bir yabancı dil dersiyle başlar ve konuşma pratiği için Speaking Club ile devam eder. ÇOMÜ öğrencilerine yöneliktir. Değişikliklerden haberdar olmak için aşağıdan kayıt olabilirsiniz.',
          ar: 'ينظّم نادي ÇOMÜ AFRO هذه الجلسات بالتعاون مع مكتب الشباب (Genç Ofis). تبدأ كل جلسة بدرس في لغة أجنبية ثم تستمر كنادي للمحادثة للتدرّب على الكلام. مخصّصة لطلاب جامعة تشاناكالي 18 مارس. سجّل أدناه ليُبلغك النادي بأي تغيير.',
          pt: 'O ÇOMÜ AFRO organiza estas sessões com o Genç Ofis. Cada sessão começa com uma aula de língua estrangeira e continua como Speaking Club para praticar a conversação. Destinado a estudantes da ÇOMÜ. Inscreva-se abaixo para ser informado de qualquer alteração.'
        },
        coverMediaId: 'med-dil-02',
        albumId: 'alb-dil-dersleri'
      },
      {
        id: 'evt-kulup-tanitim-gunleri',
        slug: 'kulup-tanitim-gunleri',
        category: 'culture',
        status: 'published',
        allowRegistration: false,
        startDate: null, // date not yet confirmed; listed as a past event
        location: {
          en: 'Çanakkale Onsekiz Mart University',
          fr: 'Université Çanakkale Onsekiz Mart',
          tr: 'Çanakkale Onsekiz Mart Üniversitesi',
          ar: 'جامعة تشاناكالي 18 مارس',
          pt: 'Universidade Çanakkale Onsekiz Mart'
        },
        title: {
          en: 'Club Promotion Days',
          fr: 'Journées de présentation des clubs',
          tr: 'Kulüp Tanıtım Günleri',
          ar: 'أيام التعريف بالأندية',
          pt: 'Dias de Apresentação dos Clubes'
        },
        summary: {
          en: 'Our stand at the university’s club promotion days: flags, traditional clothing and dishes from our members’ countries.',
          fr: 'Notre stand aux journées de présentation des clubs de l’université : drapeaux, tenues traditionnelles et plats des pays de nos membres.',
          tr: 'Üniversitenin kulüp tanıtım günlerindeki standımız: üyelerimizin ülkelerinden bayraklar, geleneksel kıyafetler ve lezzetler.',
          ar: 'جناحنا في أيام التعريف بالأندية في الجامعة: أعلام وأزياء تقليدية وأطباق من بلدان أعضائنا.',
          pt: 'O nosso stand nos dias de apresentação dos clubes da universidade: bandeiras, trajes tradicionais e pratos dos países dos nossos membros.'
        },
        description: {
          en: 'During the promotion days, members introduced the club and their home countries to students at our stand. The ÇOMÜ Rector also visited the stand. See the album for photos.',
          fr: 'Pendant les journées de présentation, nos membres ont présenté le club et leur pays aux étudiants sur notre stand. Le recteur de l’ÇOMÜ a également visité le stand. Les photos sont dans l’album.',
          tr: 'Tanıtım günlerinde üyelerimiz standımızda öğrencilere kulübü ve kendi ülkelerini tanıttı. ÇOMÜ Rektörü de standımızı ziyaret etti. Fotoğraflar albümde.',
          ar: 'خلال أيام التعريف، عرّف أعضاؤنا الطلاب بالنادي وببلدانهم في جناحنا. وزار رئيس جامعة ÇOMÜ الجناح أيضاً. الصور في الألبوم.',
          pt: 'Durante os dias de apresentação, os nossos membros apresentaram o clube e os seus países aos estudantes no nosso stand. O Reitor da ÇOMÜ também visitou o stand. As fotografias estão no álbum.'
        },
        coverMediaId: 'med-tanitim-05',
        albumId: 'alb-tanitim-gunleri'
      },
      // Gatherings held before the club was founded (14 October 2026); the site
      // marks them "Before the club’s founding" automatically.
      {
        id: 'evt-kahvalti-2025',
        slug: 'kahvalti-bulusmasi-2025',
        category: 'community',
        status: 'published',
        allowRegistration: false,
        startDate: '2025-11-01',
        location: {
          en: 'Çanakkale',
          fr: 'Çanakkale',
          tr: 'Çanakkale',
          ar: 'تشاناكالي',
          pt: 'Çanakkale'
        },
        title: {
          en: 'Breakfast Gathering',
          fr: 'Petit-déjeuner convivial',
          tr: 'Kahvaltı Buluşması',
          ar: 'لقاء الفطور',
          pt: 'Pequeno-almoço de Convívio'
        },
        summary: {
          en: 'A breakfast that brought members, friends and guests together.',
          fr: 'Un petit-déjeuner qui a réuni membres, amis et invités.',
          tr: 'Üyelerimizi, arkadaşlarımızı ve misafirlerimizi bir araya getiren kahvaltı.',
          ar: 'فطور جمع الأعضاء والأصدقاء والضيوف.',
          pt: 'Um pequeno-almoço que reuniu membros, amigos e convidados.'
        },
        description: {
          en: 'On 1 November 2025, before the club was officially founded, our community met for a breakfast with friends and guests. See the album for photos.',
          fr: 'Le 1er novembre 2025, avant la fondation officielle du club, notre communauté s’est retrouvée autour d’un petit-déjeuner avec des amis et des invités. Les photos sont dans l’album.',
          tr: '1 Kasım 2025’te, kulüp resmî olarak kurulmadan önce topluluğumuz arkadaşları ve misafirleriyle kahvaltıda buluştu. Fotoğraflar albümde.',
          ar: 'في 1 نوفمبر 2025، قبل التأسيس الرسمي للنادي، اجتمع مجتمعنا على الفطور مع الأصدقاء والضيوف. الصور في الألبوم.',
          pt: 'A 1 de novembro de 2025, antes da fundação oficial do clube, a nossa comunidade reuniu-se para um pequeno-almoço com amigos e convidados. As fotografias estão no álbum.'
        },
        coverMediaId: 'med-kahvalti-01',
        albumId: 'alb-kahvalti'
      },
      {
        id: 'evt-tomer-mezuniyeti-2025',
        slug: 'tomer-mezuniyeti-2025',
        category: 'academic',
        status: 'published',
        allowRegistration: false,
        startDate: '2025',
        location: {
          en: 'Çanakkale Onsekiz Mart University',
          fr: 'Université Çanakkale Onsekiz Mart',
          tr: 'Çanakkale Onsekiz Mart Üniversitesi',
          ar: 'جامعة تشاناكالي 18 مارس',
          pt: 'Universidade Çanakkale Onsekiz Mart'
        },
        title: {
          en: 'TÖMER Graduation 2025',
          fr: 'Remise des diplômes du TÖMER 2025',
          tr: 'TÖMER Mezuniyeti 2025',
          ar: 'حفل تخرج TÖMER 2025',
          pt: 'Formatura do TÖMER 2025'
        },
        summary: {
          en: 'Friends from our community received their diplomas at the ÇOMÜ TÖMER graduation ceremony.',
          fr: 'Des amis de notre communauté ont reçu leur diplôme lors de la cérémonie du TÖMER de l’ÇOMÜ.',
          tr: 'Topluluğumuzdan arkadaşlarımız ÇOMÜ TÖMER mezuniyet töreninde diplomalarını aldı.',
          ar: 'تسلّم أصدقاء من مجتمعنا شهاداتهم في حفل تخرج TÖMER بجامعة ÇOMÜ.',
          pt: 'Amigos da nossa comunidade receberam os seus diplomas na cerimónia de formatura do TÖMER da ÇOMÜ.'
        },
        description: {
          en: 'In 2025, before the club was founded, we celebrated together with friends who completed their course at ÇOMÜ TÖMER. See the album for photos.',
          fr: 'En 2025, avant la fondation du club, nous avons fêté ensemble les amis qui ont terminé leur formation au TÖMER de l’ÇOMÜ. Les photos sont dans l’album.',
          tr: '2025’te, kulüp kurulmadan önce, ÇOMÜ TÖMER’deki kursunu tamamlayan arkadaşlarımızla birlikte kutladık. Fotoğraflar albümde.',
          ar: 'في عام 2025، قبل تأسيس النادي، احتفلنا مع الأصدقاء الذين أنهوا دراستهم في TÖMER بجامعة ÇOMÜ. الصور في الألبوم.',
          pt: 'Em 2025, antes da fundação do clube, celebrámos com os amigos que concluíram o curso no TÖMER da ÇOMÜ. As fotografias estão no álbum.'
        },
        coverMediaId: 'med-tomer-02',
        albumId: 'alb-tomer-mezuniyeti'
      },
      {
        id: 'evt-sertifika-2025',
        slug: 'ders-disi-etkinlik-sertifikalari-2025',
        category: 'academic',
        status: 'published',
        allowRegistration: false,
        startDate: '2025',
        location: {
          en: 'Çanakkale',
          fr: 'Çanakkale',
          tr: 'Çanakkale',
          ar: 'تشاناكالي',
          pt: 'Çanakkale'
        },
        title: {
          en: 'Extracurricular Activity Certificates 2025',
          fr: 'Certificats d’activité extrascolaire 2025',
          tr: 'Ders Dışı Etkinlik Sertifikaları 2025',
          ar: 'شهادات الأنشطة اللاصفية 2025',
          pt: 'Certificados de Atividades Extracurriculares 2025'
        },
        summary: {
          en: 'Participants received certificates for their extracurricular activities.',
          fr: 'Les participants ont reçu un certificat pour leurs activités extrascolaires.',
          tr: 'Katılımcılar ders dışı etkinlikleri için sertifikalarını aldı.',
          ar: 'تسلّم المشاركون شهادات عن أنشطتهم اللاصفية.',
          pt: 'Os participantes receberam certificados pelas suas atividades extracurriculares.'
        },
        description: {
          en: 'In 2025, before the club was founded, students from our community received certificates for the extracurricular activities they took part in. See the album for photos.',
          fr: 'En 2025, avant la fondation du club, des étudiants de notre communauté ont reçu un certificat pour les activités extrascolaires auxquelles ils ont participé. Les photos sont dans l’album.',
          tr: '2025’te, kulüp kurulmadan önce, topluluğumuzdan öğrenciler katıldıkları ders dışı etkinlikler için sertifikalarını aldı. Fotoğraflar albümde.',
          ar: 'في عام 2025، قبل تأسيس النادي، تسلّم طلاب من مجتمعنا شهادات عن الأنشطة اللاصفية التي شاركوا فيها. الصور في الألبوم.',
          pt: 'Em 2025, antes da fundação do clube, estudantes da nossa comunidade receberam certificados pelas atividades extracurriculares em que participaram. As fotografias estão no álbum.'
        },
        coverMediaId: 'med-sertifika-01',
        albumId: 'alb-sertifika'
      },
      {
        id: 'evt-aksam-yemegi-2025',
        slug: 'birlikte-aksam-yemegi-2025',
        category: 'community',
        status: 'published',
        allowRegistration: false,
        startDate: '2025-03-09',
        location: {
          en: 'Çanakkale',
          fr: 'Çanakkale',
          tr: 'Çanakkale',
          ar: 'تشاناكالي',
          pt: 'Çanakkale'
        },
        title: {
          en: 'Dinner Together',
          fr: 'Dîner ensemble',
          tr: 'Birlikte Akşam Yemeği',
          ar: 'عشاء جماعي',
          pt: 'Jantar em Conjunto'
        },
        summary: {
          en: 'Members and friends shared a dinner at a restaurant in Çanakkale.',
          fr: 'Des membres et des amis ont partagé un dîner dans un restaurant de Çanakkale.',
          tr: 'Üyelerimiz ve arkadaşlarımız Çanakkale’de bir restoranda birlikte akşam yemeği yedi.',
          ar: 'تشارك الأعضاء والأصدقاء العشاء في مطعم بتشاناكالي.',
          pt: 'Membros e amigos partilharam um jantar num restaurante em Çanakkale.'
        },
        description: {
          en: 'Before the club was officially founded, members and friends came together for a dinner at a restaurant in Çanakkale. See the album for photos.',
          fr: 'Avant la fondation officielle du club, des membres et des amis se sont retrouvés pour un dîner dans un restaurant de Çanakkale. Les photos sont dans l’album.',
          tr: 'Kulüp resmî olarak kurulmadan önce üyelerimiz ve arkadaşlarımız Çanakkale’de bir restoranda akşam yemeğinde bir araya geldi. Fotoğraflar albümde.',
          ar: 'قبل التأسيس الرسمي للنادي، اجتمع الأعضاء والأصدقاء على العشاء في مطعم بتشاناكالي. الصور في الألبوم.',
          pt: 'Antes da fundação oficial do clube, membros e amigos reuniram-se para um jantar num restaurante em Çanakkale. As fotografias estão no álbum.'
        },
        coverMediaId: 'med-aksam-02',
        albumId: 'alb-aksam-yemegi'
      }
    ];
  };
})(window);
