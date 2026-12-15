(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  global.COMU_AFRO.DEMO_DATA.settings = function () {
    return {
      communityName: {
        en: 'ÇOMÜ AFRO Student Club',
        fr: 'Club étudiant ÇOMÜ AFRO',
        tr: 'ÇOMÜ AFRO Öğrenci Kulübü',
        ar: 'النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO)',
        pt: 'Clube Estudantil ÇOMÜ AFRO'
      },
      shortName: 'comu-afro',
      slogan: {
        en: 'Different cultures, a shared future.',
        fr: 'Des cultures différentes, un avenir commun.',
        tr: 'Farklı kültürler, ortak bir gelecek.',
        ar: 'ثقافات متنوعة، ومستقبل مشترك.',
        pt: 'Culturas diferentes, um futuro partilhado.'
      },
      shortDescription: {
        en: 'ÇOMÜ AFRO Student Club aims to celebrate Africa\'s cultural diversity, strengthen friendship and solidarity among students of different nationalities, and support their social, cultural and academic development.',
        fr: 'Le Club étudiant ÇOMÜ AFRO a pour objectif de promouvoir la diversité culturelle africaine, de renforcer l\'amitié et la solidarité entre les étudiants de différentes nationalités et de contribuer à leur développement social, culturel et académique.',
        tr: 'ÇOMÜ AFRO Öğrenci Kulübü, Afrika\'nın kültürel çeşitliliğini tanıtmayı, farklı milletlerden öğrenciler arasında dostluk ve dayanışmayı güçlendirmeyi, öğrencilerin sosyal, kültürel ve akademik gelişimlerine katkı sağlamayı amaçlar.',
        ar: 'يهدف النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO) إلى التعريف بالتنوع الثقافي الإفريقي، وتعزيز الصداقة والتضامن بين الطلاب من مختلف الجنسيات، ودعم تطورهم الاجتماعي والثقافي والأكاديمي، وهو مفتوح لجميع طلاب الجامعة المؤهلين.',
        pt: 'O Clube Estudantil ÇOMÜ AFRO tem como objetivo celebrar a diversidade cultural de África, fortalecer a amizade e a solidariedade entre estudantes de diferentes nacionalidades e apoiar o seu desenvolvimento social, cultural e académico.'
      },
      logoSrc: 'assets/images/comu-afro-logo.png',
      heroMediaId: 'med-cultural',
      enabledLanguages: ['en', 'fr', 'tr', 'ar', 'pt'],
      defaultLanguage: 'en',
      modules: {
        events: true,
        gallery: true,
        announcements: true,
        leadership: true,
        guide: true,
        membership: true,
        eventRegistration: true,
        contact: true
      },
      contact: {
        email: '',
        location: {
          en: 'Çanakkale Onsekiz Mart University · Department of Health, Culture and Sports · Çanakkale, Türkiye',
          fr: 'Université Çanakkale Onsekiz Mart · Direction de la santé, de la culture et des sports · Çanakkale, Türkiye',
          tr: 'Çanakkale Onsekiz Mart Üniversitesi · Sağlık Kültür ve Spor Daire Başkanlığı · Çanakkale, Türkiye',
          ar: 'جامعة تشاناكالي 18 مارس · دائرة الصحة والثقافة والرياضة · تشاناكالي، تركيا',
          pt: 'Universidade Çanakkale Onsekiz Mart · Departamento de Saúde, Cultura e Desporto · Çanakkale, Turquia'
        },
        instagram: '',
        whatsapp: '',
        facebook: ''
      },
      footerText: {
        en: 'ÇOMÜ AFRO Student Club · Çanakkale Onsekiz Mart University. Founding date, contacts, and officer details awaiting president confirmation.',
        fr: 'Club étudiant ÇOMÜ AFRO · Université Çanakkale Onsekiz Mart. Date de fondation, coordonnées et responsables en attente de confirmation.',
        tr: 'ÇOMÜ AFRO Öğrenci Kulübü · Çanakkale Onsekiz Mart Üniversitesi. Kuruluş tarihi, iletişim bilgileri ve görevli kayıtları kulüp başkanından beklenmektedir.',
        ar: 'النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO). تاريخ التأسيس وبيانات التواصل وأسماء المسؤولين بانتظار تأكيد رئيس النادي.',
        pt: 'Clube Estudantil ÇOMÜ AFRO · Universidade Çanakkale Onsekiz Mart. Data de fundação, contactos e dirigentes aguardam confirmação da presidência.'
      }
    };
  };

  global.COMU_AFRO.DEMO_DATA.pageContent = function () {
    return {
      about: {
        intro: {
          en: 'ÇOMÜ AFRO Student Club aims to promote the cultural, social, artistic, academic and historical richness of Africa and strengthen interaction between African, Turkish and other international students. It operates within Çanakkale Onsekiz Mart University’s Department of Health, Culture and Sports under its approved club constitution.',
          fr: 'Le Club étudiant ÇOMÜ AFRO vise à promouvoir la richesse culturelle, sociale, artistique, académique et historique de l’Afrique et à renforcer les échanges entre étudiants africains, turcs et internationaux. Il exerce ses activités au sein de la Direction de la santé, de la culture et des sports de l’Université Çanakkale Onsekiz Mart conformément à ses statuts approuvés.',
          tr: 'ÇOMÜ AFRO Öğrenci Kulübü; Afrika kıtasının kültürel, sosyal, sanatsal, akademik ve tarihî zenginliklerinin tanıtılmasını ve Afrika ülkelerinden gelen öğrenciler ile Türk ve diğer uluslararası öğrenciler arasındaki etkileşimin güçlendirilmesini amaçlar. Çanakkale Onsekiz Mart Üniversitesi Sağlık Kültür ve Spor Daire Başkanlığı bünyesinde, onaylanmış kulüp tüzüğü çerçevesinde faaliyet gösterir.',
          ar: 'يهدف النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO) إلى التعريف بالثراء الثقافي والاجتماعي والفني والأكاديمي والتاريخي للقارة الإفريقية، وتعزيز التواصل والتفاعل بين الطلاب القادمين من الدول الإفريقية والطلاب الأتراك وسائر الطلاب الدوليين. ويعمل النادي ضمن دائرة الصحة والثقافة والرياضة في جامعة تشاناكالي 18 مارس وفق نظامه الأساسي المعتمد، مع فتح أبوابه لجميع طلاب الجامعة المؤهلين.',
          pt: 'O Clube Estudantil ÇOMÜ AFRO visa promover a riqueza cultural, social, artística, académica e histórica de África e fortalecer a interação entre estudantes africanos, turcos e outros estudantes internacionais. Desenvolve as suas atividades no âmbito do Departamento de Saúde, Cultura e Desporto da Universidade Çanakkale Onsekiz Mart, ao abrigo dos seus estatutos aprovados.'
        },
        pillars: [
          {
            title: { en: 'Mission', fr: 'Mission', tr: 'Misyon', ar: 'الرسالة', pt: 'Missão' },
            text: {
              en: 'Promote African cultural diversity, strengthen intercultural communication, support student integration, encourage solidarity and contribute to students’ academic, social, cultural and personal development.',
              fr: 'Promouvoir la diversité culturelle africaine, renforcer la communication interculturelle, soutenir l’intégration étudiante, encourager la solidarité et contribuer au développement académique, social, culturel et personnel.',
              tr: 'Afrika’nın kültürel çeşitliliğini tanıtmak, kültürlerarası iletişimi güçlendirmek, öğrencilerin uyum süreçlerine ve dayanışmaya destek olmak; akademik, sosyal, kültürel ve kişisel gelişimlerine katkı sağlamak.',
              ar: 'التعريف بالتنوع الثقافي الإفريقي، وتعزيز التواصل بين الثقافات، ودعم اندماج الطلاب، وتشجيع التضامن، والإسهام في تنميتهم الأكاديمية والاجتماعية والثقافية والشخصية.',
              pt: 'Promover a diversidade cultural africana, fortalecer a comunicação intercultural, apoiar a integração estudantil, incentivar a solidariedade e contribuir para o desenvolvimento académico, social, cultural e pessoal dos estudantes.'
            }
          },
          {
            title: { en: 'Vision', fr: 'Vision', tr: 'Vizyon', ar: 'الرؤية', pt: 'Visão' },
            text: {
              en: 'An inclusive university environment where students from different cultures learn from one another, collaborate and develop together.',
              fr: 'Un environnement universitaire inclusif où des étudiants de différentes cultures apprennent les uns des autres, collaborent et progressent ensemble.',
              tr: 'Farklı kültürlerden öğrencilerin birbirinden öğrendiği, iş birliği yaptığı ve birlikte geliştiği kapsayıcı bir üniversite ortamı.',
              ar: 'بيئة جامعية شاملة يتعلم فيها الطلاب من مختلف الثقافات من بعضهم البعض ويتعاونون ويتطورون معاً.',
              pt: 'Um ambiente universitário inclusivo onde estudantes de diferentes culturas aprendem uns com os outros, colaboram e se desenvolvem em conjunto.'
            }
          },
          {
            title: { en: 'Values & Principles', fr: 'Valeurs & Principes', tr: 'Değerler ve İlkeler', ar: 'القيم والمبادئ', pt: 'Valores e Princípios' },
            text: {
              en: 'Guided by cultural diversity, equality, inclusion, mutual respect, friendship, solidarity, cooperation, social responsibility, and volunteering. Non-political, non-ideological, non-commercial, non-profit, and open to eligible ÇOMÜ students without discrimination.',
              fr: 'Guidé par la diversité culturelle, l’égalité, l’inclusion, le respect mutuel, l’amitié, la solidarité, la coopération, la responsabilité sociale et le bénévolat. Apolitique, non idéologique, non commercial, sans but lucratif et ouvert aux étudiants éligibles de ÇOMÜ sans discrimination.',
              tr: 'Kültürel çeşitlilik, eşitlik, kapsayıcılık, karşılıklı saygı, dostluk, dayanışma, iş birliği, sosyal sorumluluk ve gönüllülük ilkelerini benimser. Siyasi, ideolojik, ticari veya kâr amacı taşımaz; ayrım gözetmeksizin ÇOMÜ öğrencilerine açıktır.',
              ar: 'يسترشد النادي بقيم التنوع الثقافي والمساواة والشمول والاحترام المتبادل والصداقة والتضامن والتعاون والمسؤولية الاجتماعية والتطوع. وهو غير سياسي وغير أيديولوجي وغير تجاري وغير ربحي، ومفتوح لجميع طلاب جامعة تشاناكالي 18 مارس المؤهلين دون أي تمييز.',
              pt: 'Orientado pela diversidade cultural, igualdade, inclusão, respeito mútuo, amizade, solidariedade, cooperação, responsabilidade social e voluntariado. Apartidário, não ideológico, sem fins comerciais ou lucrativos e aberto a todos os estudantes elegíveis da ÇOMÜ sem discriminação.'
            }
          }
        ]
      }
    };
  };
})(window);
