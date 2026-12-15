(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.DEMO_DATA = global.COMU_AFRO.DEMO_DATA || {};

  global.COMU_AFRO.DEMO_DATA.leadershipTerms = function () {
    return [
      {
        id: 'term-current',
        label: 'Governance Structure (Constitution)',
        isCurrent: true,
        order: 1
      }
    ];
  };

  global.COMU_AFRO.DEMO_DATA.leadershipMembers = function () {
    const now = new Date().toISOString();
    return [
      {
        id: 'ldr-advisor',
        termId: 'term-current',
        order: 1,
        status: 'published',
        name: {
          en: 'Awaiting Confirmation',
          fr: 'En attente de confirmation',
          tr: 'Bilgi Bekleniyor',
          ar: 'بانتظار التأكيد',
          pt: 'Aguarda Confirmação'
        },
        avatarSrc: 'assets/images/avatar-1.svg',
        role: {
          en: 'Club Advisor',
          fr: 'Conseiller du club',
          tr: 'Kulüp Danışmanı',
          ar: 'مستشار النادي',
          pt: 'Orientador do Clube'
        },
        department: {
          en: 'ÇOMÜ Academic Staff',
          fr: 'Corps enseignant de ÇOMÜ',
          tr: 'ÇOMÜ Öğretim Elemanı',
          ar: 'عضو هيئة تدريس بجامعة تشاناكالي 18 مارس',
          pt: 'Docente da ÇOMÜ'
        },
        bio: {
          en: 'Permanent academic staff member of ÇOMÜ. Oversees regulatory compliance, approves activities and records, and guides university relations. Cannot advise more than one club simultaneously.',
          fr: 'Membre permanent du corps enseignant de ÇOMÜ. Supervise la conformité réglementaire, approuve les activités et les registres, et guide les relations avec l’université.',
          tr: 'ÇOMÜ kadrolu öğretim elemanı arasından belirlenir. Mevzuata uygunluğu gözetir, etkinlik ve kararları onaylar, üniversite ile ilişkilerde rehberlik eder. Aynı anda birden fazla kulübe danışmanlık yapamaz.',
          ar: 'يُختار من أعضاء الهيئة التدريسية الدائمين في الجامعة، ويشرف على التزام النادي باللوائح الجامعية، ويعتمد الأنشطة والسجلات، ويوجه علاقات النادي بالجامعة، ولا يجوز له الإشراف على أكثر من نادٍ واحد في الوقت نفسه.',
          pt: 'Docente efetivo da ÇOMÜ. Assegura a conformidade regulamentar, aprova atividades e registos e orienta as relações com a universidade. Não pode orientar mais de um clube em simultâneo.'
        },
        socialUrl: '',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'ldr-president',
        termId: 'term-current',
        order: 2,
        status: 'published',
        name: {
          en: 'Awaiting Confirmation',
          fr: 'En attente de confirmation',
          tr: 'Bilgi Bekleniyor',
          ar: 'بانتظار التأكيد',
          pt: 'Aguarda Confirmação'
        },
        avatarSrc: 'assets/images/avatar-2.svg',
        role: {
          en: 'Club President',
          fr: 'Président du club',
          tr: 'Kulüp Başkanı',
          ar: 'رئيس النادي',
          pt: 'Presidente do Clube'
        },
        department: {
          en: '1-Year Term · Re-electable',
          fr: 'Mandat d’un an · Rééligible',
          tr: '1 Yıllık Görev · Yeniden Seçilebilir',
          ar: 'مدة الولاية: سنة واحدة (قابلة للتجديد)',
          pt: 'Mandato de 1 Ano · Reeligível'
        },
        bio: {
          en: 'Selected by the Executive Board from its members for a one-year term (re-electable; final-year students are ineligible). Chairs the Executive Board and represents the club.',
          fr: 'Élu par le Conseil exécutif parmi ses membres pour un mandat d’un an (rééligible ; les étudiants en dernière année ne sont pas éligibles). Préside le Conseil exécutif et représente le club.',
          tr: 'Yönetim Kurulu üyeleri arasından bir yıl süreyle seçilir (yeniden seçilebilir; son sınıf öğrencileri başkan olamaz). Yönetim Kuruluna başkanlık eder ve kulübü temsil eder.',
          ar: 'ينتخبه مجلس الإدارة من بين أعضائه لمدة سنة واحدة قابلة للتجديد (ولا يحق لطلاب السنة النهائية الترشح للرئاسة). يترأس مجلس الإدارة ويمثل النادي.',
          pt: 'Eleito pela Direção Executiva entre os seus membros por um mandato de um ano (reeligível; estudantes finalistas não são elegíveis). Preside à Direção Executiva e representa o clube.'
        },
        socialUrl: '',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'ldr-assembly',
        termId: 'term-current',
        order: 3,
        status: 'published',
        name: {
          en: 'All Registered Members',
          fr: 'Tous les membres inscrits',
          tr: 'Kayıtlı Tüm Üyeler',
          ar: 'جميع الأعضاء المسجلين',
          pt: 'Todos os Membros Inscritos'
        },
        avatarSrc: 'assets/images/avatar-1.svg',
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
        order: 4,
        status: 'published',
        name: {
          en: '7 Regular + 2 Alternate Members',
          fr: '7 titulaires + 2 suppléants',
          tr: '7 Asil + 2 Yedek Üye',
          ar: '7 أعضاء أساسيين + عضوان احتياطيان',
          pt: '7 Efetivos + 2 Suplentes'
        },
        avatarSrc: 'assets/images/avatar-2.svg',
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
        order: 5,
        status: 'published',
        name: {
          en: '3 Regular + 3 Alternate Members',
          fr: '3 titulaires + 3 suppléants',
          tr: '3 Asil + 3 Yedek Üye',
          ar: '3 أعضاء أساسيين + 3 أعضاء احتياطيين',
          pt: '3 Efetivos + 3 Suplentes'
        },
        avatarSrc: 'assets/images/avatar-1.svg',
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
          tr: 'Genel Kurul tarafından gizli oyla seçilir. Kulüp faaliyetlerini, gelir-gider kayıtlarını, defterleri ve yılsonu faaliyet raporunun tüzüğe uygunluğunu denetler.',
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
