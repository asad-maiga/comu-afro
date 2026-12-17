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
 *     startDate: '2027-04-15T18:00:00+03:00', // or leave out for an event with no known date (shown as past)
 *     location: { tr: 'ÇOMÜ Terzioğlu Yerleşkesi …', en: '…', fr: '…', ar: '…', pt: '…' },
 *     title:    { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     summary:  { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     description: { tr: '…', en: '…', fr: '…', ar: '…', pt: '…' },
 *     coverMediaId: 'med-tanitim-01',      // a media id from albums.js
 *     albumId: null
 *   }
 *
 * A weekly event uses `recurrence` instead of `startDate`; the site works out
 * the next session by itself (weekday: 0 Sunday, 1 Monday … 6 Saturday):
 *
 *     recurrence: { weekday: 2, start: '17:30', end: '19:30' },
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

  // Weekly language class + Speaking Club, held with Genç Ofis.
  // name: the language in each page language; day: the weekday in each language.
  function languageClass(id, weekday, coverMediaId, name, day) {
    return {
      id: 'evt-' + id,
      slug: id,
      category: 'academic',
      status: 'published',
      allowRegistration: true,
      recurrence: { weekday, start: '17:30', end: '19:30' },
      location: GENC_OFIS,
      title: {
        en: name.en + ' Class & Speaking Club',
        fr: 'Cours de ' + name.fr + ' et Speaking Club',
        tr: name.tr + ' Dersi ve Speaking Club',
        ar: 'درس ' + name.ar + ' ونادي المحادثة',
        pt: 'Aula de ' + name.pt + ' e Speaking Club'
      },
      summary: {
        en: `Every ${day.en}, 17:30–19:30: a lesson in ${name.en} followed by conversation practice, at Terzioğlu Genç Ofis.`,
        fr: `Chaque ${day.fr}, de 17 h 30 à 19 h 30 : un cours de ${name.fr} suivi d’une pratique de conversation, au Genç Ofis de Terzioğlu.`,
        tr: `Her ${day.tr} 17:30–19:30 arasında Terzioğlu Genç Ofis’te ${name.trLower} dersi ve konuşma pratiği.`,
        ar: `كل ${day.ar} من 17:30 إلى 19:30: درس ${name.ar} يليه تدريب على المحادثة، في مكتب الشباب بترزي أوغلو.`,
        pt: `Todas as semanas, à ${day.pt}, das 17h30 às 19h30: aula de ${name.pt} seguida de prática de conversação, no Genç Ofis de Terzioğlu.`
      },
      description: {
        en: `ÇOMÜ AFRO runs these sessions together with Genç Ofis. Each session starts with a lesson in ${name.en} and continues as a Speaking Club, where participants practise speaking in small groups. For ÇOMÜ students. Register below so the club can keep you informed of any change.`,
        fr: `ÇOMÜ AFRO organise ces séances avec le Genç Ofis. Chaque séance commence par un cours de ${name.fr} et se poursuit en Speaking Club, où les participants s’exercent à parler en petits groupes. Destiné aux étudiants de l’ÇOMÜ. Inscrivez-vous ci-dessous pour être informé de tout changement.`,
        tr: `ÇOMÜ AFRO bu oturumları Genç Ofis ile birlikte düzenliyor. Her oturum ${name.trLower} dersiyle başlar ve Speaking Club ile devam eder; katılımcılar küçük gruplarda konuşma pratiği yapar. ÇOMÜ öğrencilerine yöneliktir. Değişikliklerden haberdar olmak için aşağıdan kayıt olabilirsiniz.`,
        ar: `ينظّم نادي ÇOMÜ AFRO هذه الجلسات بالتعاون مع مكتب الشباب (Genç Ofis). تبدأ كل جلسة بدرس ${name.ar} ثم تستمر كنادي للمحادثة يتدرّب فيه المشاركون على التحدث في مجموعات صغيرة. موجّهة لطلاب جامعة ÇOMÜ. سجّل أدناه ليبلغك النادي بأي تغيير.`,
        pt: `O ÇOMÜ AFRO organiza estas sessões com o Genç Ofis. Cada sessão começa com uma aula de ${name.pt} e continua como Speaking Club, onde os participantes praticam a conversação em pequenos grupos. Destinado a estudantes da ÇOMÜ. Inscreva-se abaixo para ser informado de qualquer alteração.`
      },
      coverMediaId,
      albumId: 'alb-dil-dersleri'
    };
  }

  global.COMU_AFRO.CONTENT.events = function () {
    return [
      languageClass('fransizca-dersi-speaking-club', 2, 'med-dil-05',
        { en: 'French', fr: 'français', tr: 'Fransızca', trLower: 'Fransızca', ar: 'اللغة الفرنسية', pt: 'francês' },
        { en: 'Tuesday', fr: 'mardi', tr: 'salı', ar: 'ثلاثاء', pt: 'terça-feira' }),
      languageClass('ingilizce-dersi-speaking-club', 3, 'med-dil-02',
        { en: 'English', fr: 'anglais', tr: 'İngilizce', trLower: 'İngilizce', ar: 'اللغة الإنجليزية', pt: 'inglês' },
        { en: 'Wednesday', fr: 'mercredi', tr: 'çarşamba', ar: 'أربعاء', pt: 'quarta-feira' }),
      languageClass('arapca-dersi-speaking-club', 4, 'med-dil-04',
        { en: 'Arabic', fr: 'arabe', tr: 'Arapça', trLower: 'Arapça', ar: 'اللغة العربية', pt: 'árabe' },
        { en: 'Thursday', fr: 'jeudi', tr: 'perşembe', ar: 'خميس', pt: 'quinta-feira' }),
      languageClass('portekizce-dersi-speaking-club', 5, 'med-dil-01',
        { en: 'Portuguese', fr: 'portugais', tr: 'Portekizce', trLower: 'Portekizce', ar: 'اللغة البرتغالية', pt: 'português' },
        { en: 'Friday', fr: 'vendredi', tr: 'cuma', ar: 'جمعة', pt: 'sexta-feira' }),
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
      }
    ];
  };
})(window);
