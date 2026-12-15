(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  function daysFromNow(offsetDays, hour = 18) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  }

  global.COMU_AFRO.DEMO_DATA.events = function () {
    const now = new Date().toISOString();
    return [
      {
        id: 'evt-cultural-night',
        slug: 'african-cultural-night',
        category: 'Cultural',
        status: 'published',
        eventState: 'scheduled',
        featured: true,
        allowRegistration: true,
        startDate: daysFromNow(14, 19),
        location: {
          en: 'Çanakkale Onsekiz Mart University (Venue pending approval)',
          fr: 'Université Çanakkale Onsekiz Mart (Lieu soumis à approbation)',
          tr: 'Çanakkale Onsekiz Mart Üniversitesi (Mekân onay bekliyor)',
          ar: 'جامعة تشاناكالي 18 مارس (المكان بانتظار الموافقة)',
          pt: 'Universidade Çanakkale Onsekiz Mart (Local sujeito a aprovação)'
        },
        title: {
          en: 'Africa Cultural Days & Heritage Showcase (Proposed)',
          fr: 'Journées Culturelles Africaines (Activité proposée)',
          tr: 'Afrika Kültür Günleri ve Tanıtım Programı (Önerilen)',
          ar: 'أيام الثقافة الإفريقية وعرض التراث (مقترح)',
          pt: 'Dias da Cultura Africana e Mostra Cultural (Proposto)'
        },
        summary: {
          en: 'Country presentations, traditional attire, culinary heritage, music, dance, and intercultural dialogue.',
          fr: 'Présentations de pays, tenues traditionnelles, patrimoine culinaire, musique, danse et dialogue interculturel.',
          tr: 'Ülke tanıtımları, geleneksel kıyafetler, yemek kültürü, müzik, dans ve kültürlerarası etkileşim.',
          ar: 'عروض تعريفية بالدول، أزياء تقليدية، فنون الطهي، موسيقى، رقص، وحوار ثقافي متبادل.',
          pt: 'Apresentações de países, trajes tradicionais, património gastronómico, música, dança e diálogo intercultural.'
        },
        description: {
          en: 'Illustrative activity area from the club constitution (Article 6): Africa Cultural Days, Turkish-African cultural exchange, conferences, panels, and arts showcases. Held only after obtaining Club Advisor and university approval.',
          fr: 'Domaine d’activité issu des statuts du club (Article 6) : Journées culturelles africaines, échanges turco-africains, conférences et présentations artistiques. Organisé uniquement après approbation du conseiller et de l’université.',
          tr: 'Kulüp Tüzüğü (Madde 6) kapsamındaki temsili faaliyet alanı: Afrika Kültür Günleri, Türk ve Afrika kültürlerinin karşılıklı tanıtımı, söyleşi ve sanat etkinlikleri. Yalnızca Kulüp Danışmanı ve üniversite izni alındıktan sonra düzenlenir.',
          ar: 'مجال نشاط توضيحي من النظام الأساسي للنادي (المادة 6): أيام الثقافة الإفريقية، والتبادل الثقافي التركي الإفريقي، والندوات، والعروض الفنية. لا يُقام إلا بعد الحصول على موافقة مستشار النادي والجامعة.',
          pt: 'Área de atividade ilustrativa dos estatutos do clube (Artigo 6.º): Dias da Cultura Africana, intercâmbio cultural turco-africano, conferências e mostras artísticas. Realizada apenas após aprovação do orientador e da universidade.'
        },
        coverMediaId: 'med-cultural',
        albumId: 'alb-community',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'evt-welcome-day',
        slug: 'international-students-welcome-day',
        category: 'Welcome',
        status: 'published',
        eventState: 'scheduled',
        featured: false,
        allowRegistration: true,
        startDate: daysFromNow(7, 15),
        location: {
          en: 'Çanakkale Onsekiz Mart University (Venue pending approval)',
          fr: 'Université Çanakkale Onsekiz Mart (Lieu soumis à approbation)',
          tr: 'Çanakkale Onsekiz Mart Üniversitesi (Mekân onay bekliyor)',
          ar: 'جامعة تشاناكالي 18 مارس (المكان بانتظار الموافقة)',
          pt: 'Universidade Çanakkale Onsekiz Mart (Local sujeito a aprovação)'
        },
        title: {
          en: 'International Student Welcome & Academic Exchange (Proposed)',
          fr: 'Accueil des Étudiants & Échanges Académiques (Activité proposée)',
          tr: 'Tanışma, Uyum ve Akademik Paylaşım Programı (Önerilen)',
          ar: 'برنامج الترحيب بالطلاب الدوليين والتبادل الأكاديمي (مقترح)',
          pt: 'Acolhimento de Estudantes Internacionais e Intercâmbio Académico (Proposto)'
        },
        summary: {
          en: 'Orientation for new international students, TR/EN/FR language sharing, academic workshops, and peer support.',
          fr: 'Accueil des nouveaux étudiants internationaux, ateliers de langues TR/EN/FR, séminaires et entraide.',
          tr: 'Yeni gelen uluslararası öğrenciler için uyum buluşmaları, TR/EN/FR dil paylaşımı, seminer ve kariyer programları.',
          ar: 'لقاءات توجيهية للطلاب الدوليين الجدد، وتبادل لغوي بالتركية والإنجليزية والفرنسية، وورش عمل أكاديمية.',
          pt: 'Orientação para novos estudantes internacionais, partilha linguística (TR/EN/FR), oficinas académicas e apoio entre pares.'
        },
        description: {
          en: 'Illustrative activity area from the club constitution (Article 6): newcomer orientation, conferences, career and entrepreneurship workshops, volunteering, and joint programs with other ÇOMÜ clubs upon university approval.',
          fr: 'Domaine d’activité issu des statuts (Article 6) : accueil des nouveaux arrivants, conférences, ateliers carrière et entrepreneuriat, bénévolat et projets conjoints avec d’autres clubs de ÇOMÜ après approbation.',
          tr: 'Kulüp Tüzüğü (Madde 6) kapsamındaki temsili faaliyet alanı: yeni öğrencilere uyum etkinlikleri, konferans, kariyer ve proje geliştirme programları, gönüllülük ve diğer ÇOMÜ kulüpleriyle ortak etkinlikler.',
          ar: 'مجال نشاط توضيحي من النظام الأساسي للنادي (المادة 6): تهيئة الطلاب الجدد، والمؤتمرات، وورش المسار المهني وريادة الأعمال، والتطوع، والبرامج المشتركة مع أندية الجامعة الأخرى بعد موافقة الجامعة.',
          pt: 'Área de atividade ilustrativa dos estatutos do clube (Artigo 6.º): integração de novos estudantes, conferências, oficinas de carreira e empreendedorismo, voluntariado e programas conjuntos com outros clubes da ÇOMÜ mediante aprovação.'
        },
        coverMediaId: 'med-tour',
        albumId: 'alb-community',
        createdAt: now,
        updatedAt: now
      }
    ];
  };
})(window);
