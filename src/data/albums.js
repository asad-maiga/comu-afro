/**
 * Photo albums and photos (gallery, home page hero, carousel).
 *
 * Photos live in assets/images/photos/ (WebP, long edge ≤ 1600 px, ideally < 300 KB).
 * Publish only photos for which everyone recognisable has agreed to be shown.
 *
 * - `order` sorts albums (smaller first); `date` is optional (YYYY-MM-DD).
 * - `featured: true` puts a photo in the home page carousel.
 * - Text fields are { en, fr, tr, ar, pt }; a missing language falls back to English.
 */
(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONTENT = global.COMU_AFRO.CONTENT || {};

  const L = (en, fr, tr, ar, pt) => ({ en, fr, tr, ar, pt });
  const DIR = 'assets/images/photos/';

  const ALBUMS = [
    {
      id: 'alb-tanitim-gunleri',
      slug: 'kulup-tanitim-gunleri',
      order: 1,
      coverMediaId: 'med-tanitim-01',
      title: L('Club Promotion Days', 'Journées de présentation des clubs', 'Kulüp Tanıtım Günleri', 'أيام التعريف بالأندية', 'Dias de Apresentação dos Clubes'),
      description: L(
        'Our stand at the university’s club promotion days: flags, traditional clothing and dishes from the countries of our members.',
        'Notre stand lors des journées de présentation des clubs de l’université : drapeaux, tenues traditionnelles et plats des pays de nos membres.',
        'Üniversitenin kulüp tanıtım günlerindeki standımız: üyelerimizin ülkelerinden bayraklar, geleneksel kıyafetler ve lezzetler.',
        'جناحنا في أيام التعريف بأندية الجامعة: أعلام وأزياء تقليدية وأطباق من بلدان أعضائنا.',
        'O nosso stand nos dias de apresentação dos clubes da universidade: bandeiras, trajes tradicionais e pratos dos países dos nossos membros.'
      )
    },
    {
      id: 'alb-dil-dersleri',
      slug: 'yabanci-dil-dersleri-speaking-club',
      order: 2,
      coverMediaId: 'med-dil-01',
      title: L('Language Classes & Speaking Club', 'Cours de langues & Speaking Club', 'Yabancı Dil Dersleri ve Speaking Club', 'دروس اللغات ونادي المحادثة', 'Aulas de Línguas e Speaking Club'),
      description: L(
        'English, French, Arabic and Portuguese classes and conversation practice for ÇOMÜ students, organised with Genç Ofis.',
        'Cours d’anglais, de français, d’arabe et de portugais et pratique de la conversation pour les étudiants de ÇOMÜ, organisés avec Genç Ofis.',
        'Genç Ofis iş birliğiyle ÇOMÜ öğrencilerine yönelik İngilizce, Fransızca, Arapça ve Portekizce dersleri ile konuşma pratiği.',
        'دروس في الإنجليزية والفرنسية والعربية والبرتغالية وتدريب على المحادثة لطلاب ÇOMÜ، بالتعاون مع Genç Ofis.',
        'Aulas de inglês, francês, árabe e português e prática de conversação para estudantes da ÇOMÜ, organizadas com o Genç Ofis.'
      )
    },
    {
      id: 'alb-doga-gezisi',
      slug: 'doga-gezisi-ve-piknik',
      order: 3,
      coverMediaId: 'med-doga-02',
      title: L('Nature Trip & Picnic', 'Sortie nature & pique-nique', 'Doğa Gezisi ve Piknik', 'رحلة في الطبيعة ونزهة', 'Passeio na Natureza e Piquenique'),
      description: L(
        'A day out in the forest with a walk and a shared picnic table.',
        'Une journée en forêt : balade et pique-nique partagé.',
        'Ormanda yürüyüş ve birlikte kurulan piknik sofrasıyla geçen bir gün.',
        'يوم في الغابة بين المشي ومائدة نزهة مشتركة.',
        'Um dia na floresta, com caminhada e um piquenique partilhado.'
      )
    },
    {
      id: 'alb-sertifika',
      slug: 'sertifika-toreni',
      order: 4,
      coverMediaId: 'med-sertifika-01',
      title: L('Certificate Ceremony', 'Remise des certificats', 'Sertifika Töreni', 'حفل توزيع الشهادات', 'Entrega de Certificados'),
      description: L(
        'Participants receiving their certificates at the end of a programme.',
        'Les participants reçoivent leur certificat à la fin d’un programme.',
        'Program sonunda katılımcıların sertifikalarını aldığı buluşma.',
        'المشاركون يتسلمون شهاداتهم في ختام البرنامج.',
        'Os participantes recebem os seus certificados no final de um programa.'
      )
    },
    {
      id: 'alb-futbol',
      slug: 'futbol-bulusmasi',
      order: 5,
      coverMediaId: 'med-futbol-01',
      title: L('Football Night', 'Soirée football', 'Futbol Buluşması', 'لقاء كرة القدم', 'Encontro de Futebol'),
      description: L(
        'An evening football match that brought many students together.',
        'Un match de football en soirée qui a réuni de nombreux étudiants.',
        'Pek çok öğrenciyi bir araya getiren akşam futbol buluşması.',
        'مباراة كرة قدم مسائية جمعت عدداً كبيراً من الطلاب.',
        'Um jogo de futebol ao fim do dia que juntou muitos estudantes.'
      )
    },
    {
      id: 'alb-ulke-tanitimi',
      slug: 'ulke-tanitimi',
      order: 6,
      coverMediaId: 'med-ulke-01',
      title: L('Country Presentation', 'Présentation de pays', 'Ülke Tanıtımı', 'التعريف بالبلدان', 'Apresentação de País'),
      description: L(
        'Members introduce their home countries: culture, history and everyday life.',
        'Nos membres présentent leur pays : culture, histoire et vie quotidienne.',
        'Üyelerimiz kendi ülkelerini tanıtıyor: kültür, tarih ve gündelik yaşam.',
        'يعرّف أعضاؤنا ببلدانهم: الثقافة والتاريخ والحياة اليومية.',
        'Os nossos membros apresentam os seus países: cultura, história e vida quotidiana.'
      )
    }
  ];

  // [id, albumId, file, featured, caption, alt, focalPos]
  // focalPos: CSS object-position used when the photo is cropped in cards and thumbnails.
  const PHOTOS = [
    ['med-tanitim-05', 'alb-tanitim-gunleri', 'tanitim-gunleri-05.webp', true,
      L('The ÇOMÜ Rector visits our stand', 'Le recteur de l’ÇOMÜ visite notre stand', 'ÇOMÜ Rektörü standımızı ziyaret etti', 'رئيس جامعة ÇOMÜ يزور جناحنا', 'O Reitor da ÇOMÜ visita o nosso stand'),
      L('The ÇOMÜ Rector and guests in suits at the club stand during the promotion days, as a member in a patterned shirt hands over a gift bag.', 'Le recteur de l’ÇOMÜ et des invités en costume au stand du club pendant les journées de présentation ; un membre en chemise à motifs remet un sac cadeau.', 'Kulüp tanıtım günlerinde ÇOMÜ Rektörü ve takım elbiseli konuklar kulüp standında; desenli gömlekli bir üye hediye paketi uzatıyor.', 'رئيس جامعة ÇOMÜ وضيوف بملابس رسمية في جناح النادي خلال أيام التعريف، بينما يقدّم عضو بقميص مزخرف كيس هدية.', 'O Reitor da ÇOMÜ e convidados de fato no stand do clube durante os dias de apresentação, enquanto um membro de camisa estampada entrega um saco de oferta.'),
      'center 30%'],
    ['med-tanitim-01', 'alb-tanitim-gunleri', 'tanitim-gunleri-01.webp', true,
      L('Our members in traditional clothing at the stand', 'Nos membres en tenue traditionnelle au stand', 'Geleneksel kıyafetleriyle üyelerimiz standımızda', 'أعضاؤنا بالأزياء التقليدية في الجناح', 'Os nossos membros com trajes tradicionais no stand'),
      L('Club members, several in colourful traditional clothing, standing behind a table of brochures with flags in the background.', 'Des membres du club, plusieurs en tenue traditionnelle colorée, derrière une table de brochures, avec des drapeaux en arrière-plan.', 'Bir kısmı renkli geleneksel kıyafetler giymiş kulüp üyeleri, arkada bayraklar, önde broşürlerle dolu bir masa.', 'أعضاء من النادي، بعضهم بأزياء تقليدية ملونة، يقفون خلف طاولة عليها كتيبات وخلفهم أعلام.', 'Membros do clube, vários com trajes tradicionais coloridos, atrás de uma mesa com folhetos e bandeiras ao fundo.'),
      'center 36%'],
    ['med-tanitim-02', 'alb-tanitim-gunleri', 'tanitim-gunleri-02.webp', false,
      L('Flags and greetings at the stand', 'Drapeaux et accueil au stand', 'Standımızda bayraklar ve karşılama', 'أعلام واستقبال في الجناح', 'Bandeiras e acolhimento no stand'),
      L('A group of members posing under trees in front of the club stand decorated with flags.', 'Un groupe de membres sous les arbres devant le stand du club orné de drapeaux.', 'Bayraklarla süslenmiş kulüp standının önünde, ağaçların altında poz veren bir grup üye.', 'مجموعة من الأعضاء تحت الأشجار أمام جناح النادي المزين بالأعلام.', 'Um grupo de membros debaixo das árvores em frente ao stand do clube decorado com bandeiras.'),
      'center 56%'],
    ['med-tanitim-03', 'alb-tanitim-gunleri', 'tanitim-gunleri-03.webp', false,
      L('The team at the promotion days', 'L’équipe pendant les journées de présentation', 'Tanıtım günlerinde ekibimiz', 'فريقنا في أيام التعريف', 'A equipa nos dias de apresentação'),
      L('A large group of students standing together outdoors beside the club stand on a sunny day.', 'Un grand groupe d’étudiants réunis en plein air à côté du stand du club, par une journée ensoleillée.', 'Güneşli bir günde kulüp standının yanında açık havada bir arada duran kalabalık bir öğrenci grubu.', 'مجموعة كبيرة من الطلاب في الهواء الطلق بجانب جناح النادي في يوم مشمس.', 'Um grande grupo de estudantes ao ar livre junto ao stand do clube, num dia de sol.'),
      'center 42%'],
    ['med-tanitim-04', 'alb-tanitim-gunleri', 'tanitim-gunleri-04.webp', true,
      L('Flags and dishes from our countries', 'Drapeaux et plats de nos pays', 'Ülkelerimizden bayraklar ve lezzetler', 'أعلام وأطباق من بلداننا', 'Bandeiras e pratos dos nossos países'),
      L('A stand table covered with national flags and plates of food, with students standing behind it.', 'Une table de stand couverte de drapeaux nationaux et d’assiettes de nourriture, avec des étudiants derrière.', 'Üzeri ülke bayrakları ve yemek tabaklarıyla dolu bir stand masası ve arkasında duran öğrenciler.', 'طاولة جناح مغطاة بأعلام وطنية وأطباق طعام ويقف خلفها طلاب.', 'Uma mesa de stand coberta de bandeiras nacionais e pratos de comida, com estudantes atrás.'),
      'center 35%'],

    ['med-dil-01', 'alb-dil-dersleri', 'dil-dersleri-01.webp', true,
      L('Speaking Club session', 'Séance du Speaking Club', 'Speaking Club oturumu', 'جلسة نادي المحادثة', 'Sessão do Speaking Club'),
      L('Students seated around U-shaped tables in a classroom during a language session.', 'Des étudiants assis autour de tables en U dans une salle pendant une séance de langue.', 'Bir dil oturumu sırasında sınıfta U düzeninde masaların etrafında oturan öğrenciler.', 'طلاب يجلسون حول طاولات على شكل حرف U في قاعة خلال جلسة لغة.', 'Estudantes sentados à volta de mesas em U numa sala, durante uma sessão de línguas.'),
      'center 60%'],
    ['med-dil-02', 'alb-dil-dersleri', 'dil-dersleri-02.webp', false,
      L('Language class', 'Cours de langue', 'Yabancı dil dersi', 'درس لغة', 'Aula de línguas'),
      L('A full classroom of students facing a presenter beside a projection screen.', 'Une salle pleine d’étudiants face à un intervenant près d’un écran de projection.', 'Projeksiyon perdesinin yanındaki eğitmene dönük, dolu bir sınıf.', 'قاعة ممتلئة بالطلاب أمام محاضر بجانب شاشة عرض.', 'Uma sala cheia de estudantes virados para um formador junto a um ecrã de projeção.'),
      'center 58%'],
    ['med-dil-03', 'alb-dil-dersleri', 'dil-dersleri-03.webp', false,
      L('Conversation practice in a small group', 'Pratique de conversation en petit groupe', 'Küçük grupla konuşma pratiği', 'تدريب على المحادثة في مجموعة صغيرة', 'Prática de conversação em pequeno grupo'),
      L('A speaker standing at the front of a classroom talking to a small group of seated students.', 'Un intervenant debout à l’avant d’une salle parle à un petit groupe d’étudiants assis.', 'Sınıfın önünde ayakta duran bir konuşmacı, oturan küçük bir öğrenci grubuna anlatıyor.', 'متحدث يقف في مقدمة الفصل ويخاطب مجموعة صغيرة من الطلاب الجالسين.', 'Um orador de pé à frente da sala a falar para um pequeno grupo de estudantes sentados.'),
      'center 54%'],
    ['med-dil-04', 'alb-dil-dersleri', 'dil-dersleri-04.webp', false,
      L('A full class follows the lesson', 'Une classe pleine suit le cours', 'Dersi dolu bir sınıf takip ediyor', 'فصل ممتلئ يتابع الدرس', 'Uma turma cheia acompanha a aula'),
      L('Rows of students seen from behind, facing a projected slide at the front of the room.', 'Des rangées d’étudiants vus de dos, face à une diapositive projetée à l’avant de la salle.', 'Arkadan görülen sıra sıra öğrenciler, sınıfın önündeki yansıtılmış slayta bakıyor.', 'صفوف من الطلاب من الخلف يواجهون شريحة معروضة في مقدمة القاعة.', 'Filas de estudantes vistos de costas, virados para um diapositivo projetado à frente da sala.'),
      'center 56%'],
    ['med-dil-05', 'alb-dil-dersleri', 'dil-dersleri-05.webp', false,
      L('Lesson at the board', 'Cours au tableau', 'Tahtada anlatım', 'شرح على السبورة', 'Aula no quadro'),
      L('An instructor pointing at a projected slide while students in blue chairs watch.', 'Un enseignant montre une diapositive projetée pendant que des étudiants assis sur des chaises bleues regardent.', 'Mavi sandalyelerde oturan öğrenciler izlerken yansıtılmış slaytı gösteren bir eğitmen.', 'مدرّس يشير إلى شريحة معروضة بينما يتابع الطلاب الجالسون على كراسٍ زرقاء.', 'Um formador aponta para um diapositivo projetado enquanto estudantes em cadeiras azuis observam.'),
      'center 58%'],
    ['med-dil-06', 'alb-dil-dersleri', 'dil-dersleri-06.webp', false,
      L('Speaking Club around the table', 'Speaking Club autour de la table', 'Masa etrafında Speaking Club', 'نادي المحادثة حول الطاولة', 'Speaking Club à volta da mesa'),
      L('Students seated around a U-shaped table in a meeting room during a speaking session.', 'Des étudiants assis autour d’une table en U dans une salle de réunion pendant une séance de conversation.', 'Konuşma oturumunda toplantı salonundaki U masanın etrafında oturan öğrenciler.', 'طلاب يجلسون حول طاولة على شكل U في قاعة اجتماعات خلال جلسة محادثة.', 'Estudantes sentados à volta de uma mesa em U numa sala de reuniões durante uma sessão de conversação.'),
      'center 58%'],

    ['med-doga-01', 'alb-doga-gezisi', 'doga-gezisi-01.webp', false,
      L('Group photo in the forest', 'Photo de groupe en forêt', 'Ormanda toplu fotoğraf', 'صورة جماعية في الغابة', 'Fotografia de grupo na floresta'),
      L('A group of students posing in front of rocks and trees in a forest.', 'Un groupe d’étudiants posant devant des rochers et des arbres en forêt.', 'Ormanda kayalar ve ağaçların önünde poz veren bir öğrenci grubu.', 'مجموعة من الطلاب أمام صخور وأشجار في الغابة.', 'Um grupo de estudantes a posar em frente a rochas e árvores numa floresta.'),
      'center 76%'],
    ['med-doga-02', 'alb-doga-gezisi', 'doga-gezisi-02.webp', true,
      L('On the wooden bridge', 'Sur le pont en bois', 'Ahşap köprüde', 'على الجسر الخشبي', 'Na ponte de madeira'),
      L('Students lined up on a wooden footbridge surrounded by green trees.', 'Des étudiants alignés sur une passerelle en bois entourée d’arbres verts.', 'Yeşil ağaçlarla çevrili ahşap bir yaya köprüsünde sıralanmış öğrenciler.', 'طلاب يصطفون على جسر خشبي للمشاة تحيط به الأشجار الخضراء.', 'Estudantes alinhados numa ponte pedonal de madeira rodeada de árvores verdes.'),
      'center 52%'],
    ['med-doga-03', 'alb-doga-gezisi', 'doga-gezisi-03.webp', false,
      L('Picnic table', 'La table du pique-nique', 'Piknik sofrası', 'مائدة النزهة', 'A mesa do piquenique'),
      L('Students sharing a long picnic table under tall trees.', 'Des étudiants autour d’une longue table de pique-nique sous de grands arbres.', 'Uzun ağaçların altında uzun bir piknik masasını paylaşan öğrenciler.', 'طلاب يتشاركون مائدة نزهة طويلة تحت أشجار عالية.', 'Estudantes a partilhar uma longa mesa de piquenique debaixo de árvores altas.'),
      'center 70%'],

    ['med-sertifika-01', 'alb-sertifika', 'sertifika-01.webp', true,
      L('Participants with their certificates', 'Les participants avec leur certificat', 'Sertifikalarıyla katılımcılar', 'المشاركون مع شهاداتهم', 'Participantes com os seus certificados'),
      L('A row of students outdoors at sunset, many holding certificates.', 'Une rangée d’étudiants en plein air au coucher du soleil, beaucoup tenant un certificat.', 'Gün batımında açık havada, çoğu elinde sertifika tutan bir sıra öğrenci.', 'صف من الطلاب في الهواء الطلق عند الغروب، يحمل كثير منهم شهادات.', 'Uma fila de estudantes ao ar livre ao pôr do sol, muitos com certificados na mão.'),
      'center 54%'],
    ['med-sertifika-02', 'alb-sertifika', 'sertifika-02.webp', false,
      L('After the ceremony', 'Après la cérémonie', 'Tören sonrası', 'بعد الحفل', 'Depois da cerimónia'),
      L('Four students standing outdoors, two of them holding certificates.', 'Quatre étudiants en plein air, dont deux tiennent un certificat.', 'Açık havada duran dört öğrenci; ikisinin elinde sertifika var.', 'أربعة طلاب في الهواء الطلق، اثنان منهم يحملان شهادات.', 'Quatro estudantes ao ar livre, dois deles com certificados.'),
      'center 48%'],

    ['med-futbol-01', 'alb-futbol', 'futbol-01.webp', true,
      L('Football night group photo', 'Photo de groupe de la soirée football', 'Futbol buluşmasından toplu fotoğraf', 'صورة جماعية من لقاء كرة القدم', 'Fotografia de grupo do encontro de futebol'),
      L('A large group of students on a floodlit football pitch at night.', 'Un grand groupe d’étudiants sur un terrain de football éclairé, de nuit.', 'Gece ışıklandırılmış futbol sahasında kalabalık bir öğrenci grubu.', 'مجموعة كبيرة من الطلاب في ملعب كرة قدم مضاء ليلاً.', 'Um grande grupo de estudantes num campo de futebol iluminado, à noite.'),
      'center 64%'],

    ['med-ulke-01', 'alb-ulke-tanitimi', 'ulke-tanitimi-01.webp', false,
      L('Members at the country presentation', 'Des membres lors de la présentation de pays', 'Ülke tanıtımı etkinliğinde üyelerimiz', 'أعضاؤنا في فعالية التعريف بالبلدان', 'Membros na apresentação de país'),
      L('A group of members posing together in a meeting room.', 'Un groupe de membres posant ensemble dans une salle de réunion.', 'Bir toplantı salonunda birlikte poz veren bir grup üye.', 'مجموعة من الأعضاء معاً في قاعة اجتماعات.', 'Um grupo de membros a posar juntos numa sala de reuniões.')]
  ];

  global.COMU_AFRO.CONTENT.albums = function () {
    return ALBUMS.map((a) => ({ status: 'published', date: null, ...a }));
  };

  global.COMU_AFRO.CONTENT.media = function () {
    return PHOTOS.map(([id, albumId, file, featured, caption, alt, pos], i) => ({
      id, albumId, featured, caption, alt,
      pos: pos || 'center 36%',
      mediaType: 'image',
      src: DIR + file,
      order: i
    }));
  };
})(window);
