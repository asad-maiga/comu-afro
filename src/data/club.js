/**
 * Club content in five languages: aims, activity areas, membership rules,
 * operating principles and governance notes.
 */
(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONTENT = global.COMU_AFRO.CONTENT || {};

  const L = (en, fr, tr, ar, pt) => ({ en, fr, tr, ar, pt });

  const CLUB = {
    /* ---------- Aims ---------- */
    aims: [
      L('Introduce the cultures, traditions, arts, histories and social values of Africa’s different countries.',
        'Faire connaître les cultures, traditions, arts, histoires et valeurs sociales des différents pays d’Afrique.',
        'Afrika kıtasındaki farklı ülkelerin kültürlerini, geleneklerini, sanatlarını, tarihlerini ve toplumsal değerlerini tanıtmak.',
        'التعريف بثقافات دول القارة الإفريقية المختلفة وتقاليدها وفنونها وتاريخها وقيمها الاجتماعية.',
        'Dar a conhecer as culturas, tradições, artes, histórias e valores sociais dos diferentes países de África.'),
      L('Develop communication and friendship between students from African countries, Turkish students and other international students.',
        'Développer la communication et l’amitié entre les étudiants africains, turcs et internationaux.',
        'Afrika ülkelerinden gelen öğrenciler ile Türk öğrenciler ve diğer uluslararası öğrenciler arasında iletişim ve dostluğu geliştirmek.',
        'تنمية التواصل والصداقة بين الطلاب القادمين من الدول الإفريقية والطلاب الأتراك وسائر الطلاب الدوليين.',
        'Desenvolver a comunicação e a amizade entre estudantes africanos, turcos e outros estudantes internacionais.'),
      L('Help new international students adapt to university life.',
        'Contribuer à l’intégration des nouveaux étudiants internationaux à la vie universitaire.',
        'Üniversiteye yeni başlayan uluslararası öğrencilerin üniversite yaşamına uyum süreçlerine katkıda bulunmak.',
        'المساهمة في تكيّف الطلاب الدوليين الجدد مع الحياة الجامعية.',
        'Contribuir para a integração dos novos estudantes internacionais na vida universitária.'),
      L('Build a culture of solidarity, mutual help and acting together among students.',
        'Développer une culture de solidarité, d’entraide et d’action collective entre étudiants.',
        'Öğrenciler arasında dayanışma, yardımlaşma ve birlikte hareket etme kültürünü geliştirmek.',
        'تنمية ثقافة التضامن والتعاون والعمل المشترك بين الطلاب.',
        'Desenvolver uma cultura de solidariedade, entreajuda e ação conjunta entre estudantes.'),
      L('Raise students’ awareness of cultural, academic and social relations between Türkiye and African countries.',
        'Sensibiliser les étudiants aux relations culturelles, académiques et sociales entre la Türkiye et les pays africains.',
        'Türkiye ile Afrika ülkeleri arasındaki kültürel, akademik ve sosyal ilişkiler konusunda öğrencilerin bilgi ve farkındalıklarını artırmak.',
        'زيادة معرفة الطلاب ووعيهم بالعلاقات الثقافية والأكاديمية والاجتماعية بين تركيا والدول الإفريقية.',
        'Aumentar o conhecimento dos estudantes sobre as relações culturais, académicas e sociais entre a Turquia e os países africanos.'),
      L('Develop leadership, organisation, teamwork, communication, volunteering and social-responsibility skills.',
        'Développer les compétences en leadership, organisation, travail d’équipe, communication, bénévolat et responsabilité sociale.',
        'Öğrencilerin liderlik, organizasyon, takım çalışması, iletişim, gönüllülük ve sosyal sorumluluk becerilerini geliştirmek.',
        'تنمية مهارات القيادة والتنظيم والعمل الجماعي والتواصل والتطوع والمسؤولية الاجتماعية لدى الطلاب.',
        'Desenvolver competências de liderança, organização, trabalho em equipa, comunicação, voluntariado e responsabilidade social.'),
      L('Showcase African work in science, education, agriculture, technology, economy, entrepreneurship, environment, culture and the arts.',
        'Faire connaître les travaux africains en sciences, éducation, agriculture, technologie, économie, entrepreneuriat, environnement, culture et arts.',
        'Afrika ülkelerinin bilim, eğitim, tarım, teknoloji, ekonomi, girişimcilik, çevre, kültür ve sanat alanlarındaki çalışmalarının tanıtılmasına katkıda bulunmak.',
        'الإسهام في التعريف بإنجازات الدول الإفريقية في العلوم والتعليم والزراعة والتكنولوجيا والاقتصاد وريادة الأعمال والبيئة والثقافة والفنون.',
        'Divulgar o trabalho dos países africanos em ciência, educação, agricultura, tecnologia, economia, empreendedorismo, ambiente, cultura e artes.'),
      L('Organise activities that support students’ academic and professional development.',
        'Organiser des activités favorisant le développement académique et professionnel des étudiants.',
        'Öğrencilerin akademik ve mesleki gelişimlerine katkı sağlayacak etkinlikler gerçekleştirmek.',
        'تنظيم أنشطة تسهم في التطور الأكاديمي والمهني للطلاب.',
        'Realizar atividades que contribuam para o desenvolvimento académico e profissional dos estudantes.'),
      L('Contribute to the university’s international student environment.',
        'Contribuer au développement de l’environnement étudiant international de l’université.',
        'Üniversitenin uluslararası öğrenci ortamının gelişmesine katkıda bulunmak.',
        'الإسهام في تطوير البيئة الطلابية الدولية في الجامعة.',
        'Contribuir para o desenvolvimento do ambiente estudantil internacional da universidade.'),
      L('Help students of different nations get to know each other and build intercultural communication skills.',
        'Permettre aux étudiants de différentes nations de se connaître et de développer leurs compétences interculturelles.',
        'Farklı milletlerden öğrencilerin birbirlerini tanımalarını ve kültürlerarası iletişim becerilerini geliştirmelerini sağlamak.',
        'تمكين الطلاب من مختلف الجنسيات من التعارف وتنمية مهارات التواصل بين الثقافات.',
        'Permitir que estudantes de diferentes nações se conheçam e desenvolvam competências de comunicação intercultural.'),
      L('Strengthen cultural diversity, mutual respect and living together on campus.',
        'Renforcer la diversité culturelle, le respect mutuel et le vivre-ensemble à l’université.',
        'Üniversite içinde kültürel çeşitlilik, karşılıklı saygı ve birlikte yaşama anlayışını güçlendirmek.',
        'تعزيز التنوع الثقافي والاحترام المتبادل وثقافة العيش المشترك داخل الجامعة.',
        'Reforçar a diversidade cultural, o respeito mútuo e a convivência na universidade.')
    ],

    /* ---------- Activity areas ---------- */
    activityGroups: [
      { id: 'culture', img: 'assets/images/photos/tanitim-gunleri-04.webp', pos: 'center 35%', title: L('Culture & Arts', 'Culture & arts', 'Kültür ve Sanat', 'الثقافة والفنون', 'Cultura e Artes') },
      { id: 'academic', img: 'assets/images/photos/dil-dersleri-02.webp', pos: 'center 58%', title: L('Academic & Knowledge', 'Académique & savoirs', 'Akademik ve Bilgilendirme', 'الأكاديمي والمعرفي', 'Académico e Conhecimento') },
      { id: 'community', img: 'assets/images/photos/doga-gezisi-03.webp', pos: 'center 70%', title: L('Community & Integration', 'Communauté & intégration', 'Tanışma ve Uyum', 'التعارف والاندماج', 'Comunidade e Integração') },
      { id: 'career', img: 'assets/images/photos/sertifika-01.webp', pos: 'center 54%', title: L('Career & Projects', 'Carrière & projets', 'Kariyer ve Proje', 'المسار المهني والمشاريع', 'Carreira e Projetos') },
      { id: 'social', img: 'assets/images/photos/futbol-01.webp', pos: 'center 64%', title: L('Volunteering, Sports & Partnerships', 'Bénévolat, sport & partenariats', 'Gönüllülük, Spor ve Ortak Programlar', 'التطوع والرياضة والشراكات', 'Voluntariado, Desporto e Parcerias') }
    ],
    activities: [
      { k: 'a', group: 'culture', text: L('Africa Cultural Days', 'Journées culturelles africaines', 'Afrika Kültür Günleri', 'أيام الثقافة الإفريقية', 'Dias da Cultura Africana') },
      { k: 'b', group: 'culture', text: L('Country presentation programmes introducing different African countries', 'Programmes de présentation de différents pays africains', 'Farklı Afrika ülkelerinin kültürlerini tanıtan ülke tanıtım programları', 'برامج للتعريف بثقافات مختلف الدول الإفريقية', 'Programas de apresentação de diferentes países africanos') },
      { k: 'c', group: 'culture', text: L('Events introducing Turkish and African cultures to each other', 'Événements de découverte mutuelle des cultures turque et africaines', 'Türk ve Afrika kültürlerinin karşılıklı tanıtımına yönelik etkinlikler', 'فعاليات للتعريف المتبادل بالثقافتين التركية والإفريقية', 'Eventos de apresentação mútua das culturas turca e africanas') },
      { k: 'f', group: 'culture', text: L('Traditional dress, food culture, music, dance, art, cinema and literature showcases', 'Présentations de tenues traditionnelles, gastronomie, musique, danse, art, cinéma et littérature', 'Geleneksel kıyafet, yemek kültürü, müzik, dans, sanat, sinema ve edebiyat tanıtımları', 'عروض للأزياء التقليدية وثقافة الطعام والموسيقى والرقص والفن والسينما والأدب', 'Mostras de trajes tradicionais, gastronomia, música, dança, arte, cinema e literatura') },
      { k: 'dil', group: 'academic', text: L('Weekly language classes and Speaking Club in French, English, Arabic and Portuguese, with Genç Ofis', 'Cours de langue hebdomadaires et Speaking Club en français, anglais, arabe et portugais, avec le Genç Ofis', 'Genç Ofis ile haftalık Fransızca, İngilizce, Arapça ve Portekizce dersleri ve Speaking Club', 'دروس لغات أسبوعية ونادي محادثة بالفرنسية والإنجليزية والعربية والبرتغالية بالتعاون مع مكتب الشباب (Genç Ofis)', 'Aulas de línguas semanais e Speaking Club em francês, inglês, árabe e português, com o Genç Ofis') },
      { k: 'ç', group: 'academic', text: L('Conferences, panels, seminars, talks and academic meetings', 'Conférences, tables rondes, séminaires, causeries et rencontres académiques', 'Konferans, panel, seminer, söyleşi ve akademik toplantılar', 'مؤتمرات وندوات وحلقات نقاش ولقاءات أكاديمية', 'Conferências, painéis, seminários, palestras e encontros académicos') },
      { k: 'd', group: 'academic', text: L('Programmes with expert academics, researchers, alumni and guests', 'Programmes avec des universitaires, chercheurs, diplômés et invités experts', 'Alanında uzman akademisyen, araştırmacı, mezun ve konukların katıldığı programlar', 'برامج بمشاركة أكاديميين وباحثين وخريجين وضيوف متخصصين', 'Programas com académicos, investigadores, antigos alunos e convidados especialistas') },
      { k: 'e', group: 'academic', text: L('Information sessions on African history, culture, art, economy, agriculture, entrepreneurship, education and development', 'Séances d’information sur l’histoire, la culture, l’art, l’économie, l’agriculture, l’entrepreneuriat, l’éducation et le développement en Afrique', 'Afrika tarihi, kültürü, sanatı, ekonomisi, tarımı, girişimciliği, eğitimi ve kalkınması konularında bilgilendirici faaliyetler', 'أنشطة توعوية حول تاريخ إفريقيا وثقافتها وفنها واقتصادها وزراعتها وريادة الأعمال والتعليم والتنمية فيها', 'Sessões informativas sobre história, cultura, arte, economia, agricultura, empreendedorismo, educação e desenvolvimento em África') },
      { k: 'o', group: 'academic', text: L('Information and project development for national and international student projects', 'Information et développement de projets étudiants nationaux et internationaux', 'Ulusal ve uluslararası öğrenci projelerine yönelik bilgilendirme ve proje geliştirme', 'التوعية وتطوير المشاريع الطلابية الوطنية والدولية', 'Informação e desenvolvimento de projetos estudantis nacionais e internacionais') },
      { k: 'g', group: 'community', text: L('Intercultural get-to-know-you and bonding programmes', 'Programmes de rencontre et de rapprochement interculturels', 'Kültürlerarası tanışma ve kaynaşma programları', 'برامج للتعارف والتقارب بين الثقافات', 'Programas interculturais de convívio e aproximação') },
      { k: 'ğ', group: 'community', text: L('Conversation and culture-sharing sessions in Turkish, English, French and other languages', 'Ateliers de conversation et de partage culturel en turc, anglais, français et autres langues', 'Türkçe, İngilizce, Fransızca ve diğer dillerde konuşma ve kültür paylaşımı programları', 'برامج محادثة وتبادل ثقافي بالتركية والإنجليزية والفرنسية ولغات أخرى', 'Sessões de conversação e partilha cultural em turco, inglês, francês e outras línguas') },
      { k: 'h', group: 'community', text: L('Welcome and orientation events for new international students', 'Événements d’accueil et d’intégration pour les nouveaux étudiants internationaux', 'Üniversiteye yeni gelen uluslararası öğrenciler için tanışma ve uyum etkinlikleri', 'فعاليات تعارف وتكيّف للطلاب الدوليين الجدد', 'Eventos de acolhimento e integração para novos estudantes internacionais') },
      { k: 'i', group: 'career', text: L('Career programmes for professional and academic development', 'Programmes carrière pour le développement professionnel et académique', 'Mesleki ve akademik gelişime yönelik kariyer programları', 'برامج مهنية للتطوير المهني والأكاديمي', 'Programas de carreira para o desenvolvimento profissional e académico') },
      { k: 'j', group: 'career', text: L('Entrepreneurship, leadership and project development activities', 'Activités d’entrepreneuriat, de leadership et de développement de projets', 'Girişimcilik, liderlik ve proje geliştirme faaliyetleri', 'أنشطة ريادة الأعمال والقيادة وتطوير المشاريع', 'Atividades de empreendedorismo, liderança e desenvolvimento de projetos') },
      { k: 'ı', group: 'social', text: L('Social responsibility and volunteering activities', 'Activités de responsabilité sociale et de bénévolat', 'Sosyal sorumluluk ve gönüllülük faaliyetleri', 'أنشطة المسؤولية الاجتماعية والتطوع', 'Atividades de responsabilidade social e voluntariado') },
      { k: 'l', group: 'social', text: L('Sports and social meet-ups', 'Rencontres sportives et sociales', 'Sportif ve sosyal buluşmalar', 'لقاءات رياضية واجتماعية', 'Encontros desportivos e sociais') },
      { k: 'k', group: 'social', text: L('Joint programmes with other ÇOMÜ student clubs', 'Programmes communs avec d’autres clubs étudiants de ÇOMÜ', 'Üniversitenin diğer öğrenci kulüpleriyle ortak programlar', 'برامج مشتركة مع الأندية الطلابية الأخرى في الجامعة', 'Programas conjuntos com outros clubes estudantis da ÇOMÜ') },
      { k: 'm', group: 'social', text: L('Taking part in the university’s cultural, social, academic and international events, and in inter-university events with permission', 'Participation aux événements culturels, sociaux, académiques et internationaux de l’université et, avec autorisation, aux événements interuniversitaires', 'Üniversitenin kültürel, sosyal, akademik ve uluslararası faaliyetlerine; izin alınarak üniversiteler arası etkinliklere katılım', 'المشاركة في الأنشطة الثقافية والاجتماعية والأكاديمية والدولية للجامعة، وفي الفعاليات بين الجامعات بعد الحصول على الإذن', 'Participação nos eventos culturais, sociais, académicos e internacionais da universidade e, com autorização, em eventos interuniversitários') }
    ],

    /* ---------- Membership ---------- */
    membership: {
      eligibility: L(
        'Any associate, undergraduate or graduate student enrolled at Çanakkale Onsekiz Mart University may apply. Nationality, country, ethnicity, language, religion or gender are never a barrier, and students who are not from Africa are welcome if they share the club’s aims. The Executive Board reviews every application. If the university sets a membership fee for the academic year, members pay it.',
        'Tout étudiant inscrit à l’Université Çanakkale Onsekiz Mart (cycle court, licence ou études supérieures) peut postuler. La nationalité, le pays, l’origine, la langue, la religion ou le genre ne sont jamais un obstacle, et les étudiants non africains sont les bienvenus s’ils partagent les objectifs du club. Le Bureau exécutif examine chaque candidature. Si l’université fixe une cotisation annuelle, les membres s’en acquittent.',
        'Çanakkale Onsekiz Mart Üniversitesinde kayıtlı önlisans, lisans veya lisansüstü öğrencileri Kulübe üye olmak için başvurabilir. Milliyet, ülke, etnik köken, dil, din ve cinsiyet gibi farklılıklar üyeliğe engel oluşturmaz; Afrika ülkelerinden olmayan öğrenciler de Kulübün amaçlarını benimsemeleri hâlinde üye olabilir. Başvurular Yönetim Kurulu tarafından değerlendirilir. Üniversite tarafından belirlenmesi hâlinde ilgili yılın üyelik aidatı ödenir.',
        'يحق لأي طالب مسجّل في جامعة تشاناكالي 18 مارس في مرحلة الدبلوم أو البكالوريوس أو الدراسات العليا التقدم للعضوية. لا تشكّل الجنسية أو البلد أو الأصل أو اللغة أو الدين أو الجنس عائقًا، ويُرحَّب بالطلاب من غير الدول الإفريقية إذا تبنّوا أهداف النادي. يراجع المجلس التنفيذي جميع الطلبات، ويدفع الأعضاء رسوم العضوية السنوية إذا حددتها الجامعة.',
        'Qualquer estudante inscrito na Universidade Çanakkale Onsekiz Mart (curso curto, licenciatura ou pós-graduação) pode candidatar-se. Nacionalidade, país, origem étnica, língua, religião ou género nunca são obstáculo, e estudantes não africanos são bem-vindos se partilharem os objetivos do clube. A Direção Executiva analisa cada candidatura. Se a universidade fixar uma quota anual, os membros pagam-na.'),
      rights: [
        L('Attend General Assembly meetings', 'Participer aux Assemblées générales', 'Genel Kurul toplantılarına katılma', 'حضور اجتماعات الجمعية العامة', 'Participar nas Assembleias Gerais'),
        L('Share views and proposals', 'Exprimer ses avis et propositions', 'Görüş ve önerilerini sunma', 'تقديم الآراء والمقترحات', 'Apresentar opiniões e propostas'),
        L('Take part in club activities', 'Participer aux activités du club', 'Kulüp faaliyetlerine katılma', 'المشاركة في أنشطة النادي', 'Participar nas atividades do clube'),
        L('Stand for club bodies when eligible', 'Se porter candidat aux organes du club, sous conditions', 'Şartları taşıyorsa Kulüp organlarına aday olma', 'الترشح لهيئات النادي عند استيفاء الشروط', 'Candidatar-se aos órgãos do clube, se elegível'),
        L('Vote in elections', 'Voter aux élections', 'Seçimlerde oy kullanma', 'التصويت في الانتخابات', 'Votar nas eleições'),
        L('Take on roles in club events and projects', 'Assumer des rôles dans les événements et projets', 'Etkinlik ve projelerde görev alma', 'تولي مهام في فعاليات النادي ومشاريعه', 'Assumir funções em eventos e projetos'),
        L('Request information about club activities', 'Demander des informations sur les activités du club', 'Kulübün faaliyetleri hakkında bilgi talep etme', 'طلب المعلومات حول أنشطة النادي', 'Pedir informações sobre as atividades do clube')
      ],
      duties: [
        L('Follow the club’s rules', 'Respecter les règles du club', 'Kulüp kurallarına uymak', 'الالتزام بقواعد النادي', 'Cumprir as regras do clube'),
        L('Follow ÇOMÜ regulations', 'Respecter la réglementation de ÇOMÜ', 'Çanakkale Onsekiz Mart Üniversitesi mevzuatına uymak', 'الالتزام بأنظمة جامعة تشاناكالي 18 مارس', 'Cumprir os regulamentos da ÇOMÜ'),
        L('Not act against the club’s aims', 'Ne pas agir contre les objectifs du club', 'Kulübün amaçlarına aykırı faaliyetlerde bulunmamak', 'عدم القيام بأنشطة تخالف أهداف النادي', 'Não agir contra os objetivos do clube'),
        L('Protect the reputation of the club and the university', 'Préserver la réputation du club et de l’université', 'Kulübün ve Üniversitenin itibarına zarar verecek davranışlardan kaçınmak', 'تجنّب ما يضر بسمعة النادي والجامعة', 'Proteger a reputação do clube e da universidade'),
        L('Carry out accepted tasks on time and responsibly', 'Accomplir ses tâches à temps et avec sérieux', 'Aldıkları görevleri zamanında ve sorumluluk bilinciyle yerine getirmek', 'أداء المهام الموكلة في وقتها وبمسؤولية', 'Cumprir as tarefas assumidas a tempo e com responsabilidade'),
        L('Treat other members with respect', 'Respecter les autres membres', 'Diğer üyelere karşı saygılı davranmak', 'احترام الأعضاء الآخرين', 'Tratar os outros membros com respeito'),
        L('Avoid discrimination, racism, insults, violence and provocation', 'Éviter toute discrimination, racisme, insulte, violence ou provocation', 'Ayrımcılık, ırkçılık, hakaret, şiddet veya kışkırtıcı davranışlardan kaçınmak', 'تجنّب التمييز والعنصرية والإهانة والعنف والاستفزاز', 'Evitar discriminação, racismo, insultos, violência e provocação'),
        L('Follow decisions of the Club Advisor and Executive Board in club activities', 'Respecter les décisions du conseiller et du Bureau exécutif', 'Kulüp Danışmanı ve Yönetim Kurulu kararlarına uymak', 'الالتزام بقرارات مستشار النادي والمجلس التنفيذي', 'Respeitar as decisões do orientador e da Direção Executiva')
      ],
      leaving: L(
        'Members may leave at any time by submitting a written request to the Executive Board, which decides at its next meeting. Membership ends automatically when a student leaves the university. Expulsion (for example for discrimination, damaging the club’s reputation, or using its name for personal, commercial or political gain) can only be decided by the General Assembly, and the student may appeal to the Department of Health, Culture and Sports.',
        'Un membre peut quitter le club à tout moment par demande écrite au Bureau exécutif, qui statue à sa réunion suivante. L’adhésion prend fin automatiquement lorsque l’étudiant quitte l’université. L’exclusion (par exemple pour discrimination, atteinte à la réputation ou usage du nom du club à des fins personnelles, commerciales ou politiques) relève uniquement de l’Assemblée générale ; l’étudiant peut faire appel auprès de la Direction de la santé, de la culture et des sports.',
        'Her üye, Yönetim Kuruluna yazılı başvuruda bulunarak istediği zaman üyelikten ayrılabilir; Yönetim Kurulu ilk toplantısında karar verir. Üniversite ile ilişiği kesilen öğrencinin üyeliği kendiliğinden sona erer. Üyelikten çıkarılma (örneğin ayrımcı davranış, itibara zarar verme, kulüp adını kişisel, ticari veya siyasi çıkar için kullanma) yalnızca Genel Kurul kararıyla olur; öğrencinin Sağlık Kültür ve Spor Daire Başkanlığına itiraz hakkı saklıdır.',
        'يمكن للعضو الانسحاب في أي وقت بتقديم طلب كتابي إلى المجلس التنفيذي الذي يبتّ فيه في أول اجتماع له، وتنتهي العضوية تلقائيًا عند انقطاع علاقة الطالب بالجامعة. أما الفصل (مثلًا بسبب التمييز أو الإضرار بسمعة النادي أو استخدام اسمه لمصالح شخصية أو تجارية أو سياسية) فلا يكون إلا بقرار من الجمعية العامة، ويحق للطالب الاعتراض لدى دائرة الصحة والثقافة والرياضة.',
        'Os membros podem sair a qualquer momento mediante pedido escrito à Direção Executiva, que decide na reunião seguinte. A adesão termina automaticamente quando o estudante deixa a universidade. A exclusão (por exemplo por discriminação, danos à reputação ou uso do nome do clube para fins pessoais, comerciais ou políticos) só pode ser decidida pela Assembleia Geral, podendo o estudante recorrer ao Departamento de Saúde, Cultura e Desporto.')
    },

    /* ---------- How the club works ---------- */
    principles: [
      {
        id: 'events',
        title: L('Approved activities only', 'Uniquement des activités autorisées', 'Yalnızca onaylı faaliyetler', 'أنشطة معتمدة فقط', 'Apenas atividades aprovadas'),
        text: L(
          'Every activity must serve the club’s aims. The Executive Board prepares an annual activity and budget plan, approved by the Club Advisor and submitted to the university. No event is held in the club’s name, on or off campus, without the Advisor’s signature and university permission. Guest speakers are notified to the university in advance.',
          'Chaque activité doit servir les objectifs du club. Le Bureau exécutif prépare un plan annuel d’activités et de budget, approuvé par le conseiller et soumis à l’université. Aucun événement n’est organisé au nom du club, sur ou hors campus, sans la signature du conseiller et l’autorisation de l’université. Les intervenants invités sont déclarés à l’avance.',
          'Tüm faaliyetler kulübün amaçlarıyla uyumlu olmak zorundadır. Yönetim Kurulu her akademik yıl için faaliyet ve bütçe planı hazırlar; plan Kulüp Danışmanının onayıyla Sağlık Kültür ve Spor Daire Başkanlığına sunulur. Kulüp Danışmanının imzası ve Üniversite izni olmadan Kulüp adına kampüs içinde veya dışında etkinlik düzenlenemez. Davetli konuşmacıların bilgileri önceden Üniversiteye sunulur.',
          'يجب أن يخدم كل نشاط أهداف النادي. يعدّ المجلس التنفيذي خطة سنوية للأنشطة والميزانية يعتمدها مستشار النادي وتُقدَّم إلى الجامعة. ولا تُقام أي فعالية باسم النادي داخل الحرم أو خارجه دون توقيع المستشار وإذن الجامعة، ويُبلَّغ عن المتحدثين الضيوف مسبقًا.',
          'Todas as atividades devem servir os objetivos do clube. A Direção Executiva prepara um plano anual de atividades e orçamento, aprovado pelo orientador e submetido à universidade. Nenhum evento é realizado em nome do clube, dentro ou fora do campus, sem a assinatura do orientador e a autorização da universidade. Os oradores convidados são comunicados previamente.')
      },
      {
        id: 'finance',
        title: L('Non-profit and transparent', 'Sans but lucratif et transparent', 'Kâr amacı gütmeyen ve şeffaf', 'غير ربحي وشفاف', 'Sem fins lucrativos e transparente'),
        text: L(
          'The club is not commercial. Activities are funded only by university support and by sponsorships, donations and aid allowed under university rules, always with university approval. Money may not be collected directly in the club’s name. Spending serves the club’s aims only, is documented, and is recorded in the club’s decision and account books.',
          'Le club n’a pas de but commercial. Ses activités sont financées uniquement par le soutien de l’université et par des parrainages, dons et aides autorisés par la réglementation, toujours avec l’accord de l’université. Aucune collecte d’argent directe au nom du club n’est permise. Les dépenses servent uniquement ses objectifs, sont justifiées et inscrites dans les registres des décisions et des comptes.',
          'Kulüp ticari amaçla faaliyet gösteremez. Faaliyetler yalnızca Üniversite desteği ile mevzuatın izin verdiği sponsorluk, bağış ve yardımlarla, Üniversitenin onayıyla finanse edilir. Kulüp adına doğrudan ve izinsiz para toplanamaz. Harcamalar yalnızca Kulübün amaçları için yapılır, belgelendirilir; Karar Defteri ve Hesap Defteri tutulur.',
          'النادي غير تجاري. تُموَّل أنشطته فقط بدعم الجامعة وبالرعايات والتبرعات والمساعدات التي تسمح بها الأنظمة، وبموافقة الجامعة دائمًا. ولا يجوز جمع الأموال مباشرة باسم النادي. وتُصرف النفقات لأهداف النادي فقط وتُوثَّق وتُسجَّل في دفتري القرارات والحسابات.',
          'O clube não tem fins comerciais. As atividades são financiadas apenas pelo apoio da universidade e por patrocínios, donativos e apoios permitidos pelos regulamentos, sempre com aprovação da universidade. É proibido angariar dinheiro diretamente em nome do clube. As despesas servem apenas os objetivos do clube, são documentadas e registadas nos livros de decisões e de contas.')
      },
      {
        id: 'partners',
        title: L('Partnerships & sponsorship', 'Partenariats & parrainage', 'İş birlikleri ve sponsorluk', 'الشراكات والرعاية', 'Parcerias e patrocínio'),
        text: L(
          'The club works with other ÇOMÜ clubs and academic units. Activities with outside organisations (associations, foundations, public bodies or companies) need university permission, and the club never becomes part of an outside organisation. Sponsorship agreements are final only after university approval, and sponsors have no say in club decisions.',
          'Le club collabore avec les autres clubs et unités académiques de ÇOMÜ. Les activités avec des organismes extérieurs (associations, fondations, institutions publiques ou entreprises) nécessitent l’autorisation de l’université, et le club ne devient jamais partie d’un organisme extérieur. Les accords de parrainage ne sont définitifs qu’après approbation de l’université, et les sponsors n’interviennent pas dans les décisions.',
          'Kulüp, Üniversitenin diğer öğrenci kulüpleri ve akademik birimleriyle ortak faaliyet yürütebilir. Dernek, vakıf, kamu kurumu veya özel kuruluşlarla yapılacak faaliyetler Üniversitenin iznine tabidir; Kulüp hiçbir dış kuruluşun organik parçası hâline gelemez. Sponsorluk anlaşmaları Üniversite onayı olmadan kesinleşmez ve sponsorlar Kulübün kararlarına müdahale edemez.',
          'يتعاون النادي مع الأندية الطلابية والوحدات الأكاديمية الأخرى في الجامعة. وتخضع الأنشطة مع الجهات الخارجية (الجمعيات والأوقاف والمؤسسات العامة والشركات) لإذن الجامعة، ولا يصبح النادي جزءًا من أي جهة خارجية. ولا تُعتمد اتفاقيات الرعاية إلا بعد موافقة الجامعة، ولا يتدخل الرعاة في قرارات النادي.',
          'O clube colabora com outros clubes e unidades académicas da ÇOMÜ. Atividades com entidades externas (associações, fundações, organismos públicos ou empresas) exigem autorização da universidade, e o clube nunca se torna parte de uma entidade externa. Os acordos de patrocínio só são definitivos após aprovação da universidade, e os patrocinadores não interferem nas decisões.')
      },
      {
        id: 'media',
        title: L('Social media principles', 'Principes pour les réseaux sociaux', 'Sosyal medya ilkeleri', 'مبادئ وسائل التواصل الاجتماعي', 'Princípios para redes sociais'),
        text: L(
          'All club websites and social accounts are registered with the Department of Health, Culture and Sports. We share no political or ideological content; nothing discriminatory, racist, sexist, divisive or violent; nothing that harms the university’s reputation. Events not approved by the university are never announced as official, and the university logo is not used without permission. Posts are prepared in Turkish and English where possible, and cultural content may also appear in the relevant country’s language.',
          'Tous les sites et comptes du club sont déclarés à la Direction de la santé, de la culture et des sports. Aucun contenu politique ou idéologique, discriminatoire, raciste, sexiste, diviseur ou violent, ni nuisible à la réputation de l’université. Les événements non approuvés ne sont jamais annoncés comme officiels et le logo de l’université n’est pas utilisé sans autorisation. Les publications sont rédigées si possible en turc et en anglais, et les contenus culturels peuvent aussi l’être dans la langue du pays concerné.',
          'Kulüp adına açılan internet ve sosyal medya hesapları Sağlık Kültür ve Spor Daire Başkanlığına bildirilir. Siyasi veya ideolojik; ayrımcı, ırkçı, cinsiyetçi, bölücü veya şiddet içerikli paylaşım yapılmaz; Üniversitenin itibarına zarar verecek ifadeler kullanılmaz. Üniversitece onaylanmamış etkinlikler resmî etkinlik gibi duyurulmaz ve Üniversite logosu izinsiz kullanılmaz. Paylaşımlar mümkün olduğunca Türkçe ve İngilizce hazırlanır; kültürel içerikler ilgili ülkenin diliyle de paylaşılabilir.',
          'تُبلَّغ دائرة الصحة والثقافة والرياضة بجميع مواقع النادي وحساباته على وسائل التواصل. لا ننشر محتوى سياسيًا أو أيديولوجيًا أو تمييزيًا أو عنصريًا أو متحيزًا جنسيًا أو مثيرًا للفرقة أو عنيفًا، ولا ما يضر بسمعة الجامعة. ولا تُعلَن الفعاليات غير المعتمدة من الجامعة على أنها رسمية، ولا يُستخدم شعار الجامعة دون إذن. تُعدّ المنشورات بالتركية والإنجليزية قدر الإمكان، ويمكن نشر المحتوى الثقافي بلغة البلد المعني أيضًا.',
          'Todos os sites e contas do clube são comunicados ao Departamento de Saúde, Cultura e Desporto. Não publicamos conteúdo político ou ideológico, discriminatório, racista, sexista, divisivo ou violento, nem que prejudique a reputação da universidade. Eventos não aprovados nunca são anunciados como oficiais e o logótipo da universidade não é usado sem autorização. As publicações são feitas, sempre que possível, em turco e inglês, podendo o conteúdo cultural surgir também na língua do país em causa.')
      }
    ],

    /* ---------- Governance details not covered by leadership cards ---------- */
    governanceNotes: [
      L('The Executive Board elects the President and a Secretary from among its members at its first meeting and assigns roles.',
        'Lors de sa première réunion, le Bureau exécutif élit en son sein le président et un secrétaire et répartit les rôles.',
        'Yönetim Kurulu ilk toplantısında kendi üyeleri arasından Kulüp Başkanını ve yazmanı seçer, görev dağılımını yapar.',
        'ينتخب المجلس التنفيذي في اجتماعه الأول الرئيس وأمين السر من بين أعضائه ويوزع المهام.',
        'Na primeira reunião, a Direção Executiva elege entre os seus membros o presidente e um secretário e distribui funções.'),
      L('General Assembly meetings are held at the end of the autumn and spring semesters; date, place and agenda are announced at least 15 days ahead. The quorum is an absolute majority (not required at a second meeting) and decisions pass by majority of those present.',
        'Les Assemblées générales ont lieu à la fin des semestres d’automne et de printemps ; date, lieu et ordre du jour sont annoncés au moins 15 jours avant. Le quorum est la majorité absolue (non exigé lors d’une seconde réunion) et les décisions se prennent à la majorité des présents.',
        'Olağan Genel Kurul, güz ve bahar yarıyılı sonunda toplanır; tarih, yer ve gündem en az 15 gün önceden bildirilir. Toplantı yeter sayısı salt çoğunluktur (ikinci toplantıda aranmaz); kararlar katılanların oy çokluğuyla alınır.',
        'تنعقد الجمعية العامة العادية في نهاية الفصلين الخريفي والربيعي، ويُعلَن الموعد والمكان وجدول الأعمال قبل 15 يومًا على الأقل. النصاب هو الأغلبية المطلقة (ولا يُشترط في الاجتماع الثاني)، وتُتخذ القرارات بأغلبية الحاضرين.',
        'As Assembleias Gerais ordinárias realizam-se no fim dos semestres de outono e primavera; data, local e ordem de trabalhos são anunciados com pelo menos 15 dias de antecedência. O quórum é a maioria absoluta (dispensado na segunda reunião) e as decisões são tomadas por maioria dos presentes.'),
      L('The club may set up working groups, commissions or coordinators for its activity areas; they cannot act independently of the club.',
        'Le club peut créer des groupes de travail, commissions ou coordinations ; ils ne peuvent agir indépendamment du club.',
        'Kulüp, faaliyet alanlarında çalışma grupları, komisyonlar veya koordinatörlükler oluşturabilir; bu birimler Kulüpten bağımsız hareket edemez.',
        'يجوز للنادي تشكيل مجموعات عمل أو لجان أو منسقيات في مجالات نشاطه، ولا يحق لها العمل باستقلال عن النادي.',
        'O clube pode criar grupos de trabalho, comissões ou coordenações; estes não podem agir de forma independente do clube.'),
      L('No event may be organised in the club’s name without the Club Advisor’s knowledge and approval.',
        'Aucun événement ne peut être organisé au nom du club sans l’accord du conseiller.',
        'Kulüp Danışmanının bilgisi ve onayı olmaksızın Kulüp adına etkinlik düzenlenemez.',
        'لا يجوز تنظيم أي فعالية باسم النادي دون علم مستشار النادي وموافقته.',
        'Nenhum evento pode ser organizado em nome do clube sem o conhecimento e aprovação do orientador.')
    ]
  };

  global.COMU_AFRO.CONTENT.club = function () { return CLUB; };
})(window);
