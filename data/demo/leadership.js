(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  global.COMU_AFRO.DEMO_DATA.leadershipTerms = function () {
    return [
      {
        id: 'term-current',
        label: 'Current Board',
        isCurrent: true,
        order: 1
      }
    ];
  };

  // Real club officers, as provided by the club president (no photos, by request).
  global.COMU_AFRO.DEMO_DATA.leadershipMembers = function () {
    const now = new Date().toISOString();
    const person = (id, order, group, name, role, title) => ({
      id, termId: 'term-current', order, status: 'published', group,
      name: { en: name, fr: name, tr: name, ar: name, pt: name },
      role, department: title || null, bio: null, socialUrl: '', createdAt: now, updatedAt: now
    });
    return [
      person('ldr-advisor', 1, 'advisor', 'Belma ENGİN GÜDER',
        { en: 'Academic Advisor', fr: 'Conseiller académique', tr: 'Akademik Danışman', ar: 'المستشار الأكاديمي', pt: 'Orientador Académico' },
        { en: 'Asst. Prof. Dr.', fr: 'Dr, maître de conférences', tr: 'Dr. Öğr. Üyesi', ar: 'أستاذ مساعد دكتور', pt: 'Professor Auxiliar, Dr.' }),
      person('ldr-board-1', 10, 'board', 'Mufid Sime SAKA', { en: 'President', fr: 'Président', tr: 'Başkan', ar: 'الرئيس', pt: 'Presidente' }),
      person('ldr-board-2', 11, 'board', 'Atuh Springer MUNJI', { en: 'Vice President', fr: 'Vice-président', tr: 'Başkan Yardımcısı', ar: 'نائب الرئيس', pt: 'Vice-Presidente' }),
      person('ldr-board-3', 12, 'board', 'Maliki Oumarou ALİO', { en: 'Secretary', fr: 'Secrétaire', tr: 'Sekreter', ar: 'أمين السر', pt: 'Secretário' }),
      person('ldr-board-4', 13, 'board', 'Ibrahim MOHAMED IBRAHIM', { en: 'External Relations Officer', fr: 'Responsable des relations extérieures', tr: 'Dış İlişkiler Sorumlusu', ar: 'مسؤول العلاقات الخارجية', pt: 'Responsável pelas Relações Externas' }),
      person('ldr-board-5', 14, 'board', 'Abdelhak LİMAM', { en: 'Communications Officer', fr: 'Responsable de la communication', tr: 'İletişim Sorumlusu', ar: 'مسؤول التواصل والإعلام', pt: 'Responsável pela Comunicação' }),
      person('ldr-board-6', 15, 'board', 'Adama SILLAH', { en: 'Treasurer', fr: 'Trésorier', tr: 'Muhasebeci', ar: 'أمين الصندوق', pt: 'Tesoureiro' }),
      person('ldr-board-7', 16, 'board', 'Modou P BALDEH', { en: 'Sports Officer', fr: 'Responsable des sports', tr: 'Spor Sorumlusu', ar: 'مسؤول الرياضة', pt: 'Responsável pelo Desporto' }),
      person('ldr-board-8', 17, 'board', 'Ny Aina Mirado HELRICK RAJEMISON', { en: 'Sports Officer', fr: 'Responsable des sports', tr: 'Spor Sorumlusu', ar: 'مسؤول الرياضة', pt: 'Responsável pelo Desporto' }),
      person('ldr-board-9', 18, 'board', 'Mousabou ABOUBAKARY', { en: 'TÖMER Students Officer', fr: 'Responsable des étudiants du TÖMER', tr: 'TÖMER Öğrencileri Sorumlusu', ar: 'مسؤول طلاب مركز اللغة التركية (TÖMER)', pt: 'Responsável pelos Estudantes do TÖMER' }),
      {
        id: 'ldr-assembly',
        termId: 'term-current',
        order: 30,
        status: 'published',
        group: 'organ',
        name: {
          en: 'All Registered Members',
          fr: 'Tous les membres inscrits',
          tr: 'Kayıtlı Tüm Üyeler',
          ar: 'جميع الأعضاء المسجلين',
          pt: 'Todos os Membros Inscritos'
        },
        role: {
          en: 'General Assembly',
          fr: 'Assemblée générale',
          tr: 'Genel Kurul',
          ar: 'الجمعية العمومية',
          pt: 'Assembleia Geral'
        },
        department: {
          en: '≥ 2 Ordinary Meetings / Academic Year',
          fr: '≥ 2 réunions ordinaires / année',
          tr: 'Yılda En Az 2 Olağan Toplantı',
          ar: 'اجتماعان عاديان على الأقل في العام الدراسي',
          pt: '≥ 2 Reuniões Ordinárias / Ano Letivo'
        },
        bio: {
          en: 'Consists of all registered club members. Holds at least two ordinary meetings per academic year to elect boards, review annual plans and reports, and decide key club matters.',
          fr: 'Composé de tous les membres inscrits. Tient au moins deux réunions ordinaires par année universitaire pour élire les conseils et examiner plans et rapports.',
          tr: 'Kulübe kayıtlı tüm üyelerden oluşur. Yılda en az iki olağan toplantı yaparak kurulları seçer, faaliyet planlarını ve raporları değerlendirir.',
          ar: 'تتكون من جميع الأعضاء المسجلين في النادي، وتعقد اجتماعين عاديين على الأقل في كل عام دراسي لانتخاب المجالس ومراجعة الخطط والتقارير السنوية.',
          pt: 'Composta por todos os membros inscritos no clube. Reúne-se ordinariamente pelo menos duas vezes por ano letivo para eleger os órgãos e apreciar planos e relatórios.'
        },
        socialUrl: '',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'ldr-exec',
        termId: 'term-current',
        order: 31,
        status: 'published',
        group: 'organ',
        name: {
          en: '7 Regular + 2 Alternate Members',
          fr: '7 titulaires + 2 suppléants',
          tr: '7 Asil + 2 Yedek Üye',
          ar: '7 أعضاء أساسيين + عضوان احتياطيان',
          pt: '7 Efetivos + 2 Suplentes'
        },
        role: {
          en: 'Executive Board',
          fr: 'Conseil exécutif',
          tr: 'Yönetim Kurulu',
          ar: 'مجلس الإدارة',
          pt: 'Direção Executiva'
        },
        department: {
          en: 'Secret Ballot · Meets ≥ 1 / Month',
          fr: 'Bulletin secret · ≥ 1 réunion / mois',
          tr: 'Gizli Oy · Ayda En Az 1 Toplantı',
          ar: 'اقتراع سري · يجتمع مرة واحدة على الأقل شهرياً',
          pt: 'Voto Secreto · Reúne ≥ 1 / Mês'
        },
        bio: {
          en: 'Elected by the General Assembly via secret voting. Selects the President and Secretary, plans activities, evaluates membership applications, manages records, and meets at least monthly.',
          fr: 'Élu par l’Assemblée générale à bulletin secret. Désigne le président et le secrétaire, planifie les activités, examine les adhésions et se réunit au moins une fois par mois.',
          tr: 'Genel Kurul tarafından gizli oyla seçilir. Başkan ve yazmanı belirler, faaliyetleri planlar, üyelik başvurularını değerlendirir, kayıtları tutar ve ayda en az bir kez toplanır.',
          ar: 'ينتخبه الجمعية العمومية بالاقتراع السري، ويختار الرئيس والأمين، ويخطط للأنشطة، ويدرس طلبات العضوية، ويدير السجلات، ويجتمع مرة واحدة على الأقل كل شهر.',
          pt: 'Eleita pela Assembleia Geral por voto secreto. Escolhe o Presidente e o Secretário, planeia atividades, avalia pedidos de adesão, gere registos e reúne-se pelo menos mensalmente.'
        },
        socialUrl: '',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'ldr-supervisory',
        termId: 'term-current',
        order: 32,
        status: 'published',
        group: 'organ',
        name: {
          en: '3 Regular + 3 Alternate Members',
          fr: '3 titulaires + 3 suppléants',
          tr: '3 Asil + 3 Yedek Üye',
          ar: '3 أعضاء أساسيين + 3 أعضاء احتياطيين',
          pt: '3 Efetivos + 3 Suplentes'
        },
        role: {
          en: 'Supervisory Board',
          fr: 'Conseil de surveillance',
          tr: 'Denetleme Kurulu',
          ar: 'لجنة الرقابة',
          pt: 'Conselho Fiscal'
        },
        department: {
          en: 'Audit & Compliance',
          fr: 'Contrôle et conformité',
          tr: 'Denetim ve Uygunluk',
          ar: 'التدقيق والامتثال',
          pt: 'Auditoria e Conformidade'
        },
        bio: {
          en: 'Elected by the General Assembly via secret voting. Reviews club activities, financial records, required registers, and annual activity reports.',
          fr: 'Élu par l’Assemblée générale à bulletin secret. Contrôle les activités du club, les comptes financiers, les registres obligatoires et les rapports annuels.',
          tr: 'Genel Kurul tarafından gizli oyla seçilir. Kulüp faaliyetlerini, gelir-gider kayıtlarını, defterleri ve yılsonu faaliyet raporunu denetler.',
          ar: 'تنتخبها الجمعية العمومية بالاقتراع السري، وتراجع أنشطة النادي وسجلاته المالية والدفاتر المطلوبة وتقارير النشاط السنوية.',
          pt: 'Eleito pela Assembleia Geral por voto secreto. Verifica as atividades do clube, os registos financeiros, os livros obrigatórios e os relatórios anuais.'
        },
        socialUrl: '',
        createdAt: now,
        updatedAt: now
      }
    ];
  };
})(window);
