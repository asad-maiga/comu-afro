/**
 * Privacy policy and KVKK information notice (Aydınlatma Metni).
 *
 * The Turkish text is the authoritative version; the other languages are translations.
 * When anything changes (a new form field, a new service, new retention periods),
 * update every language and the `updated` date.
 *
 * Block format: a string is a paragraph, an array is a bullet list.
 */
(function (global) {
  'use strict';
  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.CONTENT = global.COMU_AFRO.CONTENT || {};

  const UPDATED = '2026-12-17';
  const EMAIL = 'afrocomu17@gmail.com';

  const POLICY = {
    tr: {
      title: `Gizlilik Politikası ve Aydınlatma Metni`,
      lead: `Bu sitede kişisel verilerinizin nasıl işlendiğini ve haklarınızı açıklar.`,
      updatedLabel: `Son güncelleme`,
      tocLabel: `İçindekiler`,
      translationNote: ``,
      intro: [
        `Bu metin, ÇOMÜ AFRO Öğrenci Kulübü web sitesini ziyaret eden ve sitedeki formları kullanan kişilerin kişisel verilerinin nasıl işlendiğini; 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) m. 10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca açıklamak için hazırlanmıştır.`,
        `Kısaca: Siteyi gezmek için hiçbir bilgi vermeniz gerekmez. Çerez, reklam veya takip aracı kullanmıyoruz. Yalnızca bir formu doldurduğunuzda ya da bize yazdığınızda, gönderdiğiniz bilgileri talebinizi yanıtlamak için kullanırız ve kimseye satmayız.`
      ],
      sections: [
        {
          id: 'veri-sorumlusu',
          h: `1. Veri sorumlusu ve iletişim`,
          blocks: [
            `Bu sitede toplanan kişisel veriler bakımından sorumlu taraf, Çanakkale Onsekiz Mart Üniversitesi (ÇOMÜ) Sağlık, Kültür ve Spor Daire Başkanlığı bünyesinde faaliyet gösteren ÇOMÜ AFRO Öğrenci Kulübü’dür.`,
            [
              `Adres: Çanakkale Onsekiz Mart Üniversitesi, Terzioğlu Yerleşkesi, 17100 Çanakkale`,
              `E-posta: ${EMAIL}`
            ],
            `Kulüp üyeliğinizin üniversite sistemlerine kaydedilmesi gibi üniversite tarafından yürütülen işlemlerde veri sorumlusu Çanakkale Onsekiz Mart Üniversitesi’dir. Bu işlemler için üniversitenin aydınlatma metinleri geçerlidir (kvkk.comu.edu.tr).`
          ]
        },
        {
          id: 'islenen-veriler',
          h: `2. Hangi verileri işliyoruz?`,
          blocks: [
            [
              `Siteyi ziyaret ettiğinizde: Hiçbir form doldurmasanız bile sitenin barındırıldığı GitHub Pages, güvenlik amacıyla IP adresinizi ve tarayıcı bilgilerinizi sunucu kayıtlarında işler. Kulübün bu kayıtlara erişimi yoktur.`,
              `Cihazınızda: Yalnızca seçtiğiniz site dili, tarayıcınızın yerel depolama alanında (localStorage) saklanır ve hiçbir yere gönderilmez. Çerez, analiz, reklam veya takip aracı kullanılmaz.`,
              `Üyelik başvuru formu: ad soyad ve e-posta adresi; isteğe bağlı olarak bölüm, öğrenci numarası, geldiğiniz ülke ve kulübe katılma nedeniniz.`,
              `İletişim formu: ad soyad, e-posta adresi ve mesajınız.`,
              `Etkinlik kayıt formu: ad soyad, e-posta adresi ve kaydolduğunuz etkinlik.`,
              `Her form gönderiminde ayrıca: formun türü, seçili site dili ve gönderim zamanı. Form hizmeti, teknik olarak IP adresinizi ve tarayıcı bilgilerinizi de işler.`,
              `Bize e-posta, WhatsApp, telefon veya Instagram üzerinden doğrudan ulaşırsanız, o kanalda paylaştığınız bilgiler.`
            ],
            `Sağlık, din, etnik köken, siyasi düşünce gibi özel nitelikli kişisel verileri istemiyoruz. Lütfen bu tür bilgileri formlarda veya mesajlarınızda paylaşmayın. T.C. kimlik numarası, pasaport veya ödeme bilgisi talep etmiyoruz.`
          ]
        },
        {
          id: 'amac-hukuki-sebep',
          h: `3. Amaçlar ve hukuki sebepler`,
          blocks: [
            `Verileriniz KVKK m. 5/2’de sayılan hukuki sebeplere dayanarak ve yalnızca aşağıdaki amaçlarla işlenir:`,
            [
              `Üyelik başvurunuzu almak, değerlendirmek ve sizinle iletişime geçmek: üyelik ilişkisinin kurulmasıyla doğrudan ilgili olması (m. 5/2-c) ve kulübün meşru menfaati (m. 5/2-f).`,
              `Mesajlarınızı yanıtlamak: temel hak ve özgürlüklerinize zarar vermemek kaydıyla kulübün meşru menfaati (m. 5/2-f).`,
              `Etkinliklere katılımı düzenlemek ve katılımcıları bilgilendirmek: m. 5/2-c ve m. 5/2-f.`,
              `Sitenin güvenliğini sağlamak ve istenmeyen gönderileri (spam) engellemek: m. 5/2-f.`,
              `Hukuki yükümlülükleri yerine getirmek ve bir hakkın tesisi, kullanılması veya korunması: m. 5/2-ç ve m. 5/2-e.`
            ],
            `Verileriniz elektronik ortamda; site formları, e-posta ve mesajlaşma kanalları aracılığıyla, kısmen otomatik yollarla toplanır. Profil çıkarma, otomatik karar verme, pazarlama veya reklam amacıyla kullanılmaz ve satılmaz. Formlardaki onay kutusu, bu metni okuduğunuzu teyit etmeniz içindir; ayrıca açık rıza gerektiren bir işlem yapılmamaktadır.`
          ]
        },
        {
          id: 'aktarim',
          h: `4. Verileriniz kimlere aktarılır?`,
          blocks: [
            [
              `Kulüp Yönetim Kurulu’nun ilgili üyeleri ve kulübün akademik danışmanı: yalnızca görevleri gereği ve gerektiği kadar.`,
              `Çanakkale Onsekiz Mart Üniversitesi (Sağlık, Kültür ve Spor Daire Başkanlığı): üye listeleri ve etkinlik bildirimleri gibi üniversite mevzuatının gerektirdiği hâllerde.`,
              `Hizmet sağlayıcılar (veri işleyenler): Formspree, Inc. (ABD) form gönderimlerinin iletilmesi için; Google LLC (Gmail) kulüp e-posta kutusu için; GitHub, Inc. (ABD) sitenin barındırılması için.`,
              `Yetkili kamu kurum ve kuruluşları ile yargı mercileri: yalnızca kanunen zorunlu olduğu hâllerde.`
            ]
          ]
        },
        {
          id: 'yurt-disi',
          h: `5. Yurt dışına aktarım`,
          blocks: [
            `Formspree, Google ve GitHub’ın sunucuları Türkiye dışında (ağırlıklı olarak Amerika Birleşik Devletleri’nde) bulunur. Bu nedenle sitedeki formlarla gönderdiğiniz veya kulüp e-posta adresine ilettiğiniz bilgiler yurt dışına aktarılır. Bu aktarımlar KVKK m. 9 ve Kişisel Verilerin Yurt Dışına Aktarılmasına İlişkin Usul ve Esaslar Hakkında Yönetmelik çerçevesinde değerlendirilir.`,
            `Yurt dışındaki hizmetlerde verilerinizin Türkiye’dekiyle aynı düzeyde korunmayabileceğini ve ilgili ülkenin kamu makamlarının erişimine konu olabileceğini bilmenizi isteriz. Verilerinizin yurt dışına aktarılmasını istemiyorsanız formları kullanmak yerine kulüp yönetimine kampüste yüz yüze ulaşabilirsiniz.`
          ]
        },
        {
          id: 'saklama',
          h: `6. Ne kadar süre saklanır?`,
          blocks: [
            [
              `Üyelik başvurusu: kabul edilirse üyelik süresince ve üyeliğin sona ermesinden itibaren 1 yıl; kabul edilmezse sonuçtan itibaren 6 ay.`,
              `İletişim mesajları: yanıtlandıktan sonra 1 yıl.`,
              `Etkinlik kayıtları: etkinlik tarihinden itibaren 6 ay.`,
              `Form hizmetindeki kopyalar: kulüp e-posta kutusuna iletildikten sonra en geç 30 gün içinde.`
            ],
            `Süre dolduğunda verileriniz Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik’e uygun olarak silinir, yok edilir veya anonim hâle getirilir. Bir hukuki uyuşmazlık veya yasal yükümlülük varsa, yalnızca bu amaçla gerekli olan süre boyunca saklanabilir.`
          ]
        },
        {
          id: 'guvenlik',
          h: `7. Güvenlik`,
          blocks: [
            `KVKK m. 12 uyarınca verilerinizi korumak için şu önlemleri alırız:`,
            [
              `Form verileri form hizmetine şifreli (HTTPS) bağlantıyla gönderilir.`,
              `Kulüp e-posta hesabına yalnızca yetkili Yönetim Kurulu üyeleri erişir; hesapta iki adımlı doğrulama kullanılır ve yönetim değiştiğinde şifreler yenilenir.`,
              `Form verileri başka sistemlere, kişisel hesaplara veya herkese açık listelere kopyalanmaz.`,
              `Formlarda istenmeyen otomatik gönderileri engelleyen bir tuzak alanı bulunur.`
            ],
            `Verilerinizin hukuka aykırı olarak başkalarınca ele geçirilmesi hâlinde, durumu en kısa sürede size ve Kişisel Verileri Koruma Kurulu’na bildiririz (KVKK m. 12/5).`
          ]
        },
        {
          id: 'haklar',
          h: `8. Haklarınız`,
          blocks: [
            `KVKK m. 11 uyarınca kulübe başvurarak şu haklarınızı kullanabilirsiniz:`,
            [
              `Kişisel verilerinizin işlenip işlenmediğini öğrenme,`,
              `İşlenmişse buna ilişkin bilgi talep etme,`,
              `İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,`,
              `Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,`,
              `Eksik veya yanlış işlenmişse düzeltilmesini isteme,`,
              `KVKK m. 7’deki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,`,
              `Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,`,
              `Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,`,
              `Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme.`
            ]
          ]
        },
        {
          id: 'basvuru',
          h: `9. Nasıl başvurabilirsiniz?`,
          blocks: [
            `Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak başvurunuzu şu yollarla iletebilirsiniz:`,
            [
              `Yazılı olarak ve ıslak imzalı şekilde: Çanakkale Onsekiz Mart Üniversitesi, Terzioğlu Yerleşkesi, Sağlık, Kültür ve Spor Daire Başkanlığı, ÇOMÜ AFRO Öğrenci Kulübü, 17100 Çanakkale`,
              `Kulübe daha önce bildirdiğiniz ve kulüp kayıtlarında bulunan e-posta adresinizden ${EMAIL} adresine, konu satırına “KVKK Başvurusu” yazarak.`
            ],
            `Başvurunuzda adınızı soyadınızı; Türk vatandaşıysanız T.C. kimlik numaranızı, yabancıysanız uyruğunuzu ve pasaport ya da kimlik numaranızı; tebligata esas adresinizi veya e-posta adresinizi ve talebinizi açıkça belirtmeniz gerekir.`,
            `Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. Başvurunuz reddedilir, yanıt yetersiz bulunur veya süresinde yanıt verilmezse; yanıtı öğrendiğiniz tarihten itibaren 30 gün, her hâlde başvuru tarihinden itibaren 60 gün içinde Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz (KVKK m. 14, www.kvkk.gov.tr).`,
            `Üniversite sistemlerinde işlenen verileriniz için başvurunuzu doğrudan Çanakkale Onsekiz Mart Üniversitesi’ne yapmalısınız.`
          ]
        },
        {
          id: 'fotograflar',
          h: `10. Fotoğraf ve görüntüler`,
          blocks: [
            `Kulüp etkinliklerinde çekilen fotoğraflar sitede ve kulübün sosyal medya hesaplarında, yalnızca yüzü seçilebilen kişilerin izni alınarak yayınlanır. Yer aldığınız bir fotoğrafın kaldırılmasını isterseniz ${EMAIL} adresine yazmanız yeterlidir; fotoğraf gecikmeksizin yayından kaldırılır.`,
            `Sitede şu an yer alan görseller temsilidir ve gerçek kişileri veya etkinlikleri göstermez. Yönetim kurulu üyelerinin fotoğrafları yayınlanmaz.`
          ]
        },
        {
          id: 'dis-baglantilar',
          h: `11. Dış bağlantılar ve 18 yaş altı kullanıcılar`,
          blocks: [
            `Sitedeki Instagram, WhatsApp ve diğer dış bağlantılar sizi kulübün kontrolünde olmayan platformlara yönlendirir. Bu platformlarda o hizmetlerin kendi gizlilik politikaları geçerlidir.`,
            `Site üniversite öğrencilerine yöneliktir. 18 yaşından küçükseniz formları velinizin bilgisi ve onayıyla kullanmanızı rica ederiz.`
          ]
        },
        {
          id: 'kunye',
          h: `12. Künye`,
          blocks: [
            `5651 sayılı İnternet Ortamında Yapılan Yayınların Düzenlenmesi ve Bu Yayınlar Yoluyla İşlenen Suçlarla Mücadele Edilmesi Hakkında Kanun m. 3 uyarınca:`,
            [
              `İçerik sağlayıcı: ÇOMÜ AFRO Öğrenci Kulübü, Çanakkale Onsekiz Mart Üniversitesi, Terzioğlu Yerleşkesi, 17100 Çanakkale; ${EMAIL}`,
              `Yer sağlayıcı: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, ABD`
            ]
          ]
        },
        {
          id: 'degisiklikler',
          h: `13. Değişiklikler ve dayanak mevzuat`,
          blocks: [
            `Bu metin, sitede veya mevzuatta bir değişiklik olduğunda güncellenir. Güncel sürüm her zaman bu sayfadadır; son güncelleme tarihi sayfanın başında yer alır. Bu metnin Türkçesi esastır; diğer diller bilgilendirme amaçlı çevirilerdir.`,
            [
              `6698 sayılı Kişisel Verilerin Korunması Kanunu`,
              `Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ`,
              `Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ`,
              `Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik`,
              `Kişisel Verilerin Yurt Dışına Aktarılmasına İlişkin Usul ve Esaslar Hakkında Yönetmelik`,
              `5651 sayılı Kanun`
            ]
          ]
        }
      ]
    },

    en: {
      title: `Privacy Policy and Information Notice`,
      lead: `How your personal data is processed on this website, and your rights.`,
      updatedLabel: `Last updated`,
      tocLabel: `Contents`,
      translationNote: `This is a translation for information only. The Turkish version is the legally binding text.`,
      intro: [
        `This notice explains how the personal data of people who visit the ÇOMÜ AFRO Student Club website and use its forms is processed, as required by Article 10 of Turkey’s Personal Data Protection Law No. 6698 (KVKK) and the Communiqué on the Procedures and Principles of the Obligation to Inform.`,
        `In short: you do not need to give us any information to browse the site. We use no cookies, advertising or tracking tools. Only when you fill in a form or write to us do we use what you send to answer your request, and we never sell it.`
      ],
      sections: [
        {
          id: 'veri-sorumlusu',
          h: `1. Data controller and contact`,
          blocks: [
            `The party responsible for the personal data collected on this website is ÇOMÜ AFRO Student Club, a student club operating under the Department of Health, Culture and Sports of Çanakkale Onsekiz Mart University (ÇOMÜ).`,
            [
              `Address: Çanakkale Onsekiz Mart University, Terzioğlu Campus, 17100 Çanakkale, Türkiye`,
              `Email: ${EMAIL}`
            ],
            `For processing carried out by the university itself, such as registering your club membership in university systems, the data controller is Çanakkale Onsekiz Mart University, and the university’s own information notices apply (kvkk.comu.edu.tr).`
          ]
        },
        {
          id: 'islenen-veriler',
          h: `2. What data do we process?`,
          blocks: [
            [
              `When you visit the site: even if you fill in no form, GitHub Pages, which hosts the site, processes your IP address and browser details in its server logs for security purposes. The club has no access to these logs.`,
              `On your device: only your chosen site language is kept in your browser’s local storage (localStorage) and it is never sent anywhere. No cookies, analytics, advertising or tracking tools are used.`,
              `Membership application form: full name and email address; optionally your department, student number, country of origin and your reason for joining.`,
              `Contact form: full name, email address and your message.`,
              `Event registration form: full name, email address and the event you register for.`,
              `With every form submission, also: the form type, the selected site language and the time of submission. The form service also technically processes your IP address and browser details.`,
              `If you contact us directly by email, WhatsApp, phone or Instagram: the information you share on that channel.`
            ],
            `We do not ask for special categories of personal data such as health, religion, ethnic origin or political opinions. Please do not share such information in forms or messages. We never ask for a national ID number, passport or payment details.`
          ]
        },
        {
          id: 'amac-hukuki-sebep',
          h: `3. Purposes and legal grounds`,
          blocks: [
            `Your data is processed on the legal grounds listed in Article 5(2) KVKK, and only for these purposes:`,
            [
              `Receiving and assessing your membership application and contacting you: directly related to establishing the membership relationship (Art. 5(2)(c)) and the club’s legitimate interest (Art. 5(2)(f)).`,
              `Answering your messages: the club’s legitimate interest, provided it does not harm your fundamental rights and freedoms (Art. 5(2)(f)).`,
              `Organising participation in events and informing participants: Art. 5(2)(c) and (f).`,
              `Keeping the site secure and blocking spam: Art. 5(2)(f).`,
              `Meeting legal obligations and establishing, exercising or protecting a right: Art. 5(2)(ç) and (e).`
            ],
            `Data is collected electronically through the site’s forms, email and messaging channels, partly by automated means. It is not used for profiling, automated decision-making, marketing or advertising, and it is never sold. The checkbox on the forms confirms that you have read this notice; no processing requiring explicit consent takes place.`
          ]
        },
        {
          id: 'aktarim',
          h: `4. Who receives your data?`,
          blocks: [
            [
              `The relevant members of the club’s Executive Board and its academic advisor: only as far as their role requires.`,
              `Çanakkale Onsekiz Mart University (Department of Health, Culture and Sports): where university regulations require it, for example member lists and event notifications.`,
              `Service providers (data processors): Formspree, Inc. (USA) to deliver form submissions; Google LLC (Gmail) for the club mailbox; GitHub, Inc. (USA) to host the site.`,
              `Competent public authorities and courts: only where the law requires it.`
            ]
          ]
        },
        {
          id: 'yurt-disi',
          h: `5. Transfers abroad`,
          blocks: [
            `The servers of Formspree, Google and GitHub are located outside Türkiye, mainly in the United States. Information you send through the site’s forms or to the club’s email address is therefore transferred abroad. These transfers are assessed under Article 9 KVKK and the Regulation on the Procedures and Principles for the Transfer of Personal Data Abroad.`,
            `Please be aware that services abroad may not protect your data to the same level as in Türkiye, and that it may be accessible to public authorities of that country. If you do not want your data transferred abroad, you can contact the club board in person on campus instead of using the forms.`
          ]
        },
        {
          id: 'saklama',
          h: `6. How long do we keep it?`,
          blocks: [
            [
              `Membership applications: if accepted, for the duration of membership and 1 year after it ends; if not accepted, 6 months after the decision.`,
              `Contact messages: 1 year after they are answered.`,
              `Event registrations: 6 months after the event date.`,
              `Copies held by the form service: no more than 30 days after delivery to the club mailbox.`
            ],
            `When the period ends, the data is erased, destroyed or anonymised in line with the Regulation on the Erasure, Destruction or Anonymisation of Personal Data. Where a legal dispute or legal obligation exists, it may be kept only for as long as that purpose requires.`
          ]
        },
        {
          id: 'guvenlik',
          h: `7. Security`,
          blocks: [
            `Under Article 12 KVKK we take these measures to protect your data:`,
            [
              `Form data is sent to the form service over an encrypted (HTTPS) connection.`,
              `Only authorised Executive Board members can access the club mailbox; it uses two-step verification, and passwords are changed when the board changes.`,
              `Form data is not copied to other systems, personal accounts or public lists.`,
              `The forms contain a hidden trap field that blocks automated spam.`
            ],
            `If your data is unlawfully obtained by others, we will notify you and the Personal Data Protection Board as soon as possible (Art. 12(5) KVKK).`
          ]
        },
        {
          id: 'haklar',
          h: `8. Your rights`,
          blocks: [
            `Under Article 11 KVKK you can apply to the club to:`,
            [
              `learn whether your personal data is processed;`,
              `request information about it if so;`,
              `learn the purpose of processing and whether it is used accordingly;`,
              `know the third parties in Türkiye or abroad to whom it is transferred;`,
              `request correction if it is incomplete or inaccurate;`,
              `request erasure or destruction under the conditions of Article 7 KVKK;`,
              `request that third parties who received your data be notified of any correction, erasure or destruction;`,
              `object to a result against you arising solely from automated analysis;`,
              `claim compensation if you suffer damage from unlawful processing.`
            ]
          ]
        },
        {
          id: 'basvuru',
          h: `9. How to apply`,
          blocks: [
            `In line with the Communiqué on the Procedures and Principles of Application to the Data Controller, you can submit your request:`,
            [
              `In writing, with your handwritten signature, to: ÇOMÜ AFRO Student Club, Department of Health, Culture and Sports, Çanakkale Onsekiz Mart University, Terzioğlu Campus, 17100 Çanakkale, Türkiye`,
              `By email to ${EMAIL} from the email address you previously gave the club and that is in the club’s records, with “KVKK Request” in the subject line.`
            ],
            `Your request must state your full name; your Turkish ID number if you are a Turkish citizen, or your nationality and passport or ID number if you are not; your postal or email address for the reply; and what you are requesting.`,
            `Your request will be answered free of charge within 30 days at the latest. If it is rejected, the answer is insufficient or no answer is given in time, you may complain to the Personal Data Protection Board within 30 days of learning the answer, and in any case within 60 days of your request (Art. 14 KVKK, www.kvkk.gov.tr).`,
            `For data processed in university systems, apply directly to Çanakkale Onsekiz Mart University.`
          ]
        },
        {
          id: 'fotograflar',
          h: `10. Photos and images`,
          blocks: [
            `Photos taken at club events are published on the site and the club’s social media only with the permission of the people whose faces can be recognised. If you want a photo of you removed, simply write to ${EMAIL} and it will be taken down without delay.`,
            `The images currently on the site are illustrative and do not show real people or events. Photos of Executive Board members are not published.`
          ]
        },
        {
          id: 'dis-baglantilar',
          h: `11. External links and users under 18`,
          blocks: [
            `Instagram, WhatsApp and other external links on the site take you to platforms the club does not control. Their own privacy policies apply there.`,
            `The site is intended for university students. If you are under 18, please use the forms with the knowledge and consent of your parent or guardian.`
          ]
        },
        {
          id: 'kunye',
          h: `12. Legal notice`,
          blocks: [
            `Under Article 3 of Law No. 5651 on the Regulation of Internet Publications:`,
            [
              `Content provider: ÇOMÜ AFRO Student Club, Çanakkale Onsekiz Mart University, Terzioğlu Campus, 17100 Çanakkale, Türkiye; ${EMAIL}`,
              `Hosting provider: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA`
            ]
          ]
        },
        {
          id: 'degisiklikler',
          h: `13. Changes and legal basis`,
          blocks: [
            `This notice is updated whenever the site or the law changes. The current version is always on this page, and the date of the last update is shown at the top.`,
            [
              `Personal Data Protection Law No. 6698 (KVKK)`,
              `Communiqué on the Procedures and Principles of the Obligation to Inform`,
              `Communiqué on the Procedures and Principles of Application to the Data Controller`,
              `Regulation on the Erasure, Destruction or Anonymisation of Personal Data`,
              `Regulation on the Procedures and Principles for the Transfer of Personal Data Abroad`,
              `Law No. 5651`
            ]
          ]
        }
      ]
    },

    fr: {
      title: `Politique de confidentialité et notice d’information`,
      lead: `Comment vos données personnelles sont traitées sur ce site, et vos droits.`,
      updatedLabel: `Dernière mise à jour`,
      tocLabel: `Sommaire`,
      translationNote: `Traduction fournie à titre informatif. Seule la version turque fait foi.`,
      intro: [
        `Cette notice explique comment sont traitées les données personnelles des personnes qui visitent le site du Club étudiant ÇOMÜ AFRO et utilisent ses formulaires, conformément à l’article 10 de la loi turque n° 6698 sur la protection des données personnelles (KVKK) et au Communiqué sur l’obligation d’information.`,
        `En bref : vous n’avez rien à nous fournir pour consulter le site. Nous n’utilisons ni cookies, ni publicité, ni outils de suivi. C’est seulement lorsque vous remplissez un formulaire ou nous écrivez que nous utilisons ce que vous envoyez pour répondre à votre demande, et nous ne le vendons jamais.`
      ],
      sections: [
        {
          id: 'veri-sorumlusu',
          h: `1. Responsable du traitement et contact`,
          blocks: [
            `Le responsable des données personnelles collectées sur ce site est le Club étudiant ÇOMÜ AFRO, club étudiant rattaché à la Direction de la santé, de la culture et des sports de l’Université Çanakkale Onsekiz Mart (ÇOMÜ).`,
            [
              `Adresse : Université Çanakkale Onsekiz Mart, campus de Terzioğlu, 17100 Çanakkale, Türkiye`,
              `E-mail : ${EMAIL}`
            ],
            `Pour les traitements effectués par l’université elle-même, comme l’enregistrement de votre adhésion dans les systèmes universitaires, le responsable du traitement est l’Université Çanakkale Onsekiz Mart ; ses propres notices d’information s’appliquent (kvkk.comu.edu.tr).`
          ]
        },
        {
          id: 'islenen-veriler',
          h: `2. Quelles données traitons-nous ?`,
          blocks: [
            [
              `Lors de votre visite : même sans formulaire, GitHub Pages, qui héberge le site, traite votre adresse IP et les informations de votre navigateur dans ses journaux serveur à des fins de sécurité. Le club n’a pas accès à ces journaux.`,
              `Sur votre appareil : seule la langue choisie est conservée dans le stockage local de votre navigateur (localStorage) ; elle n’est envoyée nulle part. Aucun cookie, outil d’analyse, de publicité ou de suivi n’est utilisé.`,
              `Formulaire d’adhésion : nom complet et adresse e-mail ; facultativement votre département, numéro d’étudiant, pays d’origine et motivation.`,
              `Formulaire de contact : nom complet, adresse e-mail et message.`,
              `Formulaire d’inscription à un événement : nom complet, adresse e-mail et événement choisi.`,
              `À chaque envoi, en outre : le type de formulaire, la langue du site et l’heure d’envoi. Le service de formulaires traite aussi techniquement votre adresse IP et les informations de votre navigateur.`,
              `Si vous nous contactez directement par e-mail, WhatsApp, téléphone ou Instagram : les informations partagées sur ce canal.`
            ],
            `Nous ne demandons aucune donnée sensible (santé, religion, origine ethnique, opinions politiques…). Merci de ne pas en partager dans les formulaires ou les messages. Nous ne demandons jamais de numéro d’identité, de passeport ni de données de paiement.`
          ]
        },
        {
          id: 'amac-hukuki-sebep',
          h: `3. Finalités et bases juridiques`,
          blocks: [
            `Vos données sont traitées sur les bases prévues à l’article 5(2) KVKK, et uniquement pour les finalités suivantes :`,
            [
              `Recevoir et examiner votre demande d’adhésion et vous contacter : lien direct avec l’établissement de la relation d’adhésion (art. 5(2)(c)) et intérêt légitime du club (art. 5(2)(f)).`,
              `Répondre à vos messages : intérêt légitime du club, sans porter atteinte à vos droits et libertés fondamentaux (art. 5(2)(f)).`,
              `Organiser la participation aux événements et informer les participants : art. 5(2)(c) et (f).`,
              `Assurer la sécurité du site et bloquer le spam : art. 5(2)(f).`,
              `Respecter les obligations légales et établir, exercer ou protéger un droit : art. 5(2)(ç) et (e).`
            ],
            `Les données sont collectées par voie électronique, via les formulaires du site, l’e-mail et les messageries, en partie de manière automatisée. Elles ne servent ni au profilage, ni à la prise de décision automatisée, ni au marketing, et ne sont jamais vendues. La case à cocher des formulaires confirme que vous avez lu cette notice ; aucun traitement nécessitant un consentement explicite n’est effectué.`
          ]
        },
        {
          id: 'aktarim',
          h: `4. Qui reçoit vos données ?`,
          blocks: [
            [
              `Les membres concernés du Bureau du club et son conseiller académique : uniquement dans la mesure nécessaire à leurs fonctions.`,
              `L’Université Çanakkale Onsekiz Mart (Direction de la santé, de la culture et des sports) : lorsque la réglementation universitaire l’exige, par exemple listes de membres et déclarations d’événements.`,
              `Prestataires (sous-traitants) : Formspree, Inc. (États-Unis) pour l’acheminement des formulaires ; Google LLC (Gmail) pour la boîte e-mail du club ; GitHub, Inc. (États-Unis) pour l’hébergement du site.`,
              `Autorités publiques et juridictions compétentes : uniquement lorsque la loi l’impose.`
            ]
          ]
        },
        {
          id: 'yurt-disi',
          h: `5. Transferts à l’étranger`,
          blocks: [
            `Les serveurs de Formspree, Google et GitHub se trouvent hors de Türkiye, principalement aux États-Unis. Les informations envoyées via les formulaires ou à l’adresse e-mail du club sont donc transférées à l’étranger. Ces transferts sont évalués au regard de l’article 9 KVKK et du Règlement sur les transferts de données personnelles à l’étranger.`,
            `Sachez que ces services peuvent ne pas offrir le même niveau de protection qu’en Türkiye et que les autorités publiques du pays concerné peuvent y avoir accès. Si vous ne souhaitez pas de transfert à l’étranger, vous pouvez contacter le Bureau en personne sur le campus plutôt que d’utiliser les formulaires.`
          ]
        },
        {
          id: 'saklama',
          h: `6. Durée de conservation`,
          blocks: [
            [
              `Demandes d’adhésion : si acceptées, pendant l’adhésion et 1 an après sa fin ; sinon, 6 mois après la décision.`,
              `Messages de contact : 1 an après la réponse.`,
              `Inscriptions aux événements : 6 mois après la date de l’événement.`,
              `Copies chez le service de formulaires : au plus 30 jours après leur arrivée dans la boîte du club.`
            ],
            `À l’issue de ces durées, les données sont effacées, détruites ou anonymisées conformément au Règlement sur l’effacement, la destruction ou l’anonymisation des données personnelles. En cas de litige ou d’obligation légale, elles peuvent être conservées uniquement le temps nécessaire.`
          ]
        },
        {
          id: 'guvenlik',
          h: `7. Sécurité`,
          blocks: [
            `Conformément à l’article 12 KVKK, nous prenons les mesures suivantes :`,
            [
              `Les données des formulaires sont envoyées au service de formulaires via une connexion chiffrée (HTTPS).`,
              `Seuls les membres autorisés du Bureau accèdent à la boîte e-mail du club ; la validation en deux étapes est activée et les mots de passe sont changés à chaque renouvellement du Bureau.`,
              `Les données ne sont pas copiées vers d’autres systèmes, des comptes personnels ou des listes publiques.`,
              `Les formulaires comportent un champ piège invisible contre le spam automatisé.`
            ],
            `En cas d’accès illicite à vos données par des tiers, nous vous en informerons ainsi que l’Autorité de protection des données personnelles dans les plus brefs délais (art. 12(5) KVKK).`
          ]
        },
        {
          id: 'haklar',
          h: `8. Vos droits`,
          blocks: [
            `Selon l’article 11 KVKK, vous pouvez vous adresser au club pour :`,
            [
              `savoir si vos données personnelles sont traitées ;`,
              `obtenir des informations à ce sujet le cas échéant ;`,
              `connaître la finalité du traitement et vérifier qu’elle est respectée ;`,
              `connaître les tiers, en Türkiye ou à l’étranger, à qui elles sont transférées ;`,
              `demander leur rectification si elles sont incomplètes ou inexactes ;`,
              `demander leur effacement ou leur destruction dans les conditions de l’article 7 KVKK ;`,
              `demander que les tiers destinataires soient informés de toute rectification, effacement ou destruction ;`,
              `vous opposer à un résultat défavorable issu exclusivement d’une analyse automatisée ;`,
              `demander réparation en cas de préjudice dû à un traitement illicite.`
            ]
          ]
        },
        {
          id: 'basvuru',
          h: `9. Comment exercer vos droits`,
          blocks: [
            `Conformément au Communiqué sur les demandes adressées au responsable du traitement, vous pouvez envoyer votre demande :`,
            [
              `Par écrit, avec signature manuscrite : Club étudiant ÇOMÜ AFRO, Direction de la santé, de la culture et des sports, Université Çanakkale Onsekiz Mart, campus de Terzioğlu, 17100 Çanakkale, Türkiye`,
              `Par e-mail à ${EMAIL}, depuis l’adresse que vous avez déjà communiquée au club et qui figure dans ses registres, avec l’objet « Demande KVKK ».`
            ],
            `Indiquez votre nom complet ; votre numéro d’identité turc si vous êtes citoyen turc, ou sinon votre nationalité et votre numéro de passeport ou d’identité ; votre adresse postale ou e-mail pour la réponse ; et l’objet de votre demande.`,
            `Votre demande sera traitée gratuitement sous 30 jours au plus. Si elle est rejetée, si la réponse est insuffisante ou n’arrive pas à temps, vous pouvez saisir l’Autorité de protection des données personnelles dans les 30 jours suivant la réponse et, en tout état de cause, dans les 60 jours suivant votre demande (art. 14 KVKK, www.kvkk.gov.tr).`,
            `Pour les données traitées dans les systèmes universitaires, adressez-vous directement à l’Université Çanakkale Onsekiz Mart.`
          ]
        },
        {
          id: 'fotograflar',
          h: `10. Photos et images`,
          blocks: [
            `Les photos prises lors des événements du club ne sont publiées sur le site et les réseaux sociaux du club qu’avec l’accord des personnes reconnaissables. Pour faire retirer une photo sur laquelle vous figurez, écrivez simplement à ${EMAIL} : elle sera retirée sans délai.`,
            `Les images actuellement présentes sur le site sont illustratives et ne représentent pas de personnes ni d’événements réels. Les photos des membres du Bureau ne sont pas publiées.`
          ]
        },
        {
          id: 'dis-baglantilar',
          h: `11. Liens externes et mineurs`,
          blocks: [
            `Les liens vers Instagram, WhatsApp et d’autres sites mènent à des plateformes que le club ne contrôle pas ; leurs propres politiques de confidentialité s’y appliquent.`,
            `Le site s’adresse aux étudiants universitaires. Si vous avez moins de 18 ans, utilisez les formulaires avec l’accord de votre parent ou tuteur.`
          ]
        },
        {
          id: 'kunye',
          h: `12. Mentions légales`,
          blocks: [
            `En application de l’article 3 de la loi n° 5651 sur les publications sur Internet :`,
            [
              `Fournisseur de contenu : Club étudiant ÇOMÜ AFRO, Université Çanakkale Onsekiz Mart, campus de Terzioğlu, 17100 Çanakkale, Türkiye ; ${EMAIL}`,
              `Hébergeur : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis`
            ]
          ]
        },
        {
          id: 'degisiklikler',
          h: `13. Modifications et textes de référence`,
          blocks: [
            `Cette notice est mise à jour à chaque évolution du site ou de la loi. La version en vigueur figure toujours sur cette page, avec la date de mise à jour en haut.`,
            [
              `Loi n° 6698 sur la protection des données personnelles (KVKK)`,
              `Communiqué sur l’obligation d’information`,
              `Communiqué sur les demandes adressées au responsable du traitement`,
              `Règlement sur l’effacement, la destruction ou l’anonymisation des données personnelles`,
              `Règlement sur les transferts de données personnelles à l’étranger`,
              `Loi n° 5651`
            ]
          ]
        }
      ]
    },

    ar: {
      title: `سياسة الخصوصية وإشعار المعلومات`,
      lead: `كيف تُعالَج بياناتك الشخصية على هذا الموقع، وما هي حقوقك.`,
      updatedLabel: `آخر تحديث`,
      tocLabel: `المحتويات`,
      translationNote: `هذه ترجمة لأغراض إعلامية فقط، والنص التركي هو النص المعتمد قانونياً.`,
      intro: [
        `يوضّح هذا الإشعار كيفية معالجة البيانات الشخصية لزوّار موقع نادي طلاب ÇOMÜ AFRO ومستخدمي نماذجه، وفقاً للمادة 10 من قانون حماية البيانات الشخصية التركي رقم 6698 (KVKK) والبلاغ الخاص بإجراءات ومبادئ الالتزام بالإعلام.`,
        `باختصار: لا تحتاج إلى تقديم أي معلومات لتصفح الموقع. لا نستخدم ملفات تعريف الارتباط ولا أدوات إعلانية أو تتبع. فقط عندما تملأ نموذجاً أو تراسلنا نستخدم ما ترسله للرد على طلبك، ولا نبيعه أبداً.`
      ],
      sections: [
        {
          id: 'veri-sorumlusu',
          h: `1. المسؤول عن البيانات ووسائل التواصل`,
          blocks: [
            `الجهة المسؤولة عن البيانات الشخصية التي تُجمع على هذا الموقع هي نادي طلاب ÇOMÜ AFRO، وهو نادٍ طلابي يعمل ضمن رئاسة دائرة الصحة والثقافة والرياضة في جامعة تشاناكالي أونسكيز مارت (ÇOMÜ).`,
            [
              `العنوان: جامعة تشاناكالي أونسكيز مارت، حرم ترزي أوغلو، 17100 تشاناكالي، تركيا`,
              `البريد الإلكتروني: ${EMAIL}`
            ],
            `أما المعالجات التي تقوم بها الجامعة نفسها، مثل تسجيل عضويتك في أنظمة الجامعة، فالمسؤول عنها هو جامعة تشاناكالي أونسكيز مارت، وتسري عليها إشعارات الجامعة الخاصة (kvkk.comu.edu.tr).`
          ]
        },
        {
          id: 'islenen-veriler',
          h: `2. ما البيانات التي نعالجها؟`,
          blocks: [
            [
              `عند زيارة الموقع: حتى إن لم تملأ أي نموذج، تعالج خدمة GitHub Pages التي تستضيف الموقع عنوان IP الخاص بك ومعلومات متصفحك في سجلات الخادم لأغراض أمنية، ولا يملك النادي حق الوصول إلى هذه السجلات.`,
              `على جهازك: تُحفظ اللغة التي تختارها فقط في التخزين المحلي لمتصفحك (localStorage) ولا تُرسل إلى أي مكان. لا تُستخدم ملفات تعريف الارتباط ولا أدوات التحليل أو الإعلان أو التتبع.`,
              `نموذج طلب العضوية: الاسم الكامل والبريد الإلكتروني؛ واختيارياً القسم والرقم الجامعي وبلد القدوم وسبب الانضمام.`,
              `نموذج التواصل: الاسم الكامل والبريد الإلكتروني والرسالة.`,
              `نموذج التسجيل في فعالية: الاسم الكامل والبريد الإلكتروني والفعالية المختارة.`,
              `مع كل إرسال أيضاً: نوع النموذج ولغة الموقع ووقت الإرسال. كما تعالج خدمة النماذج تقنياً عنوان IP ومعلومات المتصفح.`,
              `إذا تواصلت معنا مباشرة عبر البريد الإلكتروني أو واتساب أو الهاتف أو إنستغرام: المعلومات التي تشاركها عبر تلك القناة.`
            ],
            `لا نطلب أي بيانات ذات طبيعة خاصة مثل الصحة أو الدين أو الأصل العرقي أو الآراء السياسية، فنرجو عدم مشاركتها في النماذج أو الرسائل. ولا نطلب أبداً رقم الهوية أو جواز السفر أو بيانات الدفع.`
          ]
        },
        {
          id: 'amac-hukuki-sebep',
          h: `3. الأغراض والأسس القانونية`,
          blocks: [
            `تُعالج بياناتك استناداً إلى الأسس القانونية الواردة في المادة 5/2 من القانون، ولهذه الأغراض فقط:`,
            [
              `استلام طلب العضوية وتقييمه والتواصل معك: لارتباطه المباشر بإنشاء علاقة العضوية (م 5/2-c) والمصلحة المشروعة للنادي (م 5/2-f).`,
              `الرد على رسائلك: المصلحة المشروعة للنادي دون الإضرار بحقوقك وحرياتك الأساسية (م 5/2-f).`,
              `تنظيم المشاركة في الفعاليات وإبلاغ المشاركين: م 5/2-c و م 5/2-f.`,
              `حماية أمن الموقع ومنع الرسائل المزعجة: م 5/2-f.`,
              `الوفاء بالالتزامات القانونية وإنشاء حق أو ممارسته أو حمايته: م 5/2-ç و م 5/2-e.`
            ],
            `تُجمع البيانات إلكترونياً عبر نماذج الموقع والبريد الإلكتروني وقنوات المراسلة، وبشكل آلي جزئياً. ولا تُستخدم للتنميط أو اتخاذ القرارات الآلية أو التسويق، ولا تُباع أبداً. مربع الاختيار في النماذج هو لتأكيد قراءتك لهذا الإشعار، ولا تُجرى أي معالجة تتطلب موافقة صريحة.`
          ]
        },
        {
          id: 'aktarim',
          h: `4. لمن تُنقل بياناتك؟`,
          blocks: [
            [
              `أعضاء الهيئة الإدارية المعنيون والمستشار الأكاديمي للنادي: بالقدر الذي تتطلبه مهامهم فقط.`,
              `جامعة تشاناكالي أونسكيز مارت (رئاسة دائرة الصحة والثقافة والرياضة): حين تقتضي أنظمة الجامعة ذلك، مثل قوائم الأعضاء وإخطارات الفعاليات.`,
              `مقدّمو الخدمات (معالجو البيانات): Formspree, Inc. (الولايات المتحدة) لإيصال النماذج؛ Google LLC (Gmail) لصندوق بريد النادي؛ GitHub, Inc. (الولايات المتحدة) لاستضافة الموقع.`,
              `الجهات العامة والقضائية المختصة: فقط حين يفرض القانون ذلك.`
            ]
          ]
        },
        {
          id: 'yurt-disi',
          h: `5. النقل إلى الخارج`,
          blocks: [
            `تقع خوادم Formspree وGoogle وGitHub خارج تركيا، وأغلبها في الولايات المتحدة. لذلك تُنقل إلى الخارج المعلومات التي ترسلها عبر نماذج الموقع أو إلى بريد النادي. ويُنظر في هذا النقل في إطار المادة 9 من القانون واللائحة الخاصة بإجراءات ومبادئ نقل البيانات الشخصية إلى الخارج.`,
            `يُرجى العلم بأن الخدمات في الخارج قد لا توفر لبياناتك مستوى الحماية نفسه المتوفر في تركيا، وقد تكون عرضة لوصول السلطات العامة في ذلك البلد. إذا كنت لا ترغب في نقل بياناتك إلى الخارج، يمكنك التواصل مع إدارة النادي شخصياً في الحرم الجامعي بدلاً من استخدام النماذج.`
          ]
        },
        {
          id: 'saklama',
          h: `6. مدة الاحتفاظ`,
          blocks: [
            [
              `طلبات العضوية: عند القبول، طوال مدة العضوية وسنة واحدة بعد انتهائها؛ وعند الرفض، 6 أشهر من تاريخ القرار.`,
              `رسائل التواصل: سنة واحدة بعد الرد عليها.`,
              `التسجيل في الفعاليات: 6 أشهر من تاريخ الفعالية.`,
              `النسخ لدى خدمة النماذج: 30 يوماً كحد أقصى بعد وصولها إلى بريد النادي.`
            ],
            `بانتهاء المدة تُحذف البيانات أو تُتلف أو تُجعل مجهولة الهوية وفقاً للائحة حذف البيانات الشخصية وإتلافها وإخفاء هويتها. وفي حال وجود نزاع قانوني أو التزام قانوني، يجوز الاحتفاظ بها للمدة اللازمة لذلك فقط.`
          ]
        },
        {
          id: 'guvenlik',
          h: `7. الأمان`,
          blocks: [
            `وفقاً للمادة 12 من القانون نتخذ التدابير التالية لحماية بياناتك:`,
            [
              `تُرسل بيانات النماذج إلى خدمة النماذج عبر اتصال مشفّر (HTTPS).`,
              `لا يصل إلى بريد النادي إلا أعضاء الهيئة الإدارية المخوّلون، ويُستخدم التحقق بخطوتين، وتُغيَّر كلمات المرور عند تغيّر الإدارة.`,
              `لا تُنسخ بيانات النماذج إلى أنظمة أخرى أو حسابات شخصية أو قوائم عامة.`,
              `تحتوي النماذج على حقل خفي يمنع الإرسال الآلي المزعج.`
            ],
            `إذا حصل الغير على بياناتك بطريقة غير مشروعة، نبلغك ونبلغ هيئة حماية البيانات الشخصية في أقرب وقت ممكن (م 12/5).`
          ]
        },
        {
          id: 'haklar',
          h: `8. حقوقك`,
          blocks: [
            `بموجب المادة 11 من القانون يحق لك أن تطلب من النادي:`,
            [
              `معرفة ما إذا كانت بياناتك الشخصية تُعالج؛`,
              `طلب معلومات عنها إن كانت تُعالج؛`,
              `معرفة غرض المعالجة وما إذا كانت تُستخدم وفقاً له؛`,
              `معرفة الأطراف الثالثة داخل تركيا أو خارجها التي نُقلت إليها؛`,
              `طلب تصحيحها إن كانت ناقصة أو غير صحيحة؛`,
              `طلب حذفها أو إتلافها وفق شروط المادة 7؛`,
              `طلب إبلاغ الأطراف الثالثة التي تلقتها بأي تصحيح أو حذف أو إتلاف؛`,
              `الاعتراض على نتيجة ضدك ناتجة حصراً عن تحليل آلي؛`,
              `المطالبة بالتعويض عن الضرر الناتج عن معالجة غير قانونية.`
            ]
          ]
        },
        {
          id: 'basvuru',
          h: `9. كيف تقدّم طلبك؟`,
          blocks: [
            `وفقاً للبلاغ الخاص بإجراءات ومبادئ التقدم إلى المسؤول عن البيانات، يمكنك إرسال طلبك:`,
            [
              `كتابياً وبتوقيعك الشخصي إلى: نادي طلاب ÇOMÜ AFRO، رئاسة دائرة الصحة والثقافة والرياضة، جامعة تشاناكالي أونسكيز مارت، حرم ترزي أوغلو، 17100 تشاناكالي، تركيا`,
              `بالبريد الإلكتروني إلى ${EMAIL} من العنوان الذي سبق أن أبلغت به النادي والمسجّل لديه، مع كتابة «طلب KVKK» في الموضوع.`
            ],
            `يجب أن يتضمن طلبك اسمك الكامل؛ ورقم الهوية التركية إن كنت مواطناً تركياً، أو جنسيتك ورقم جواز السفر أو الهوية إن لم تكن كذلك؛ وعنوانك البريدي أو الإلكتروني للرد؛ وموضوع طلبك.`,
            `يُرد على طلبك مجاناً خلال 30 يوماً كحد أقصى. وإذا رُفض أو كان الرد غير كافٍ أو لم يصل في موعده، يمكنك تقديم شكوى إلى هيئة حماية البيانات الشخصية خلال 30 يوماً من علمك بالرد، وفي جميع الأحوال خلال 60 يوماً من تاريخ الطلب (م 14، www.kvkk.gov.tr).`,
            `أما البيانات المعالجة في أنظمة الجامعة، فيُقدَّم الطلب بشأنها مباشرة إلى جامعة تشاناكالي أونسكيز مارت.`
          ]
        },
        {
          id: 'fotograflar',
          h: `10. الصور`,
          blocks: [
            `لا تُنشر الصور الملتقطة في فعاليات النادي على الموقع وحسابات النادي في وسائل التواصل إلا بإذن الأشخاص الذين يمكن التعرف على وجوههم. إذا أردت إزالة صورة تظهر فيها، يكفي أن تراسلنا على ${EMAIL} وستُزال دون تأخير.`,
            `الصور الموجودة حالياً على الموقع توضيحية ولا تمثل أشخاصاً أو فعاليات حقيقية. ولا تُنشر صور أعضاء الهيئة الإدارية.`
          ]
        },
        {
          id: 'dis-baglantilar',
          h: `11. الروابط الخارجية والمستخدمون دون 18 عاماً`,
          blocks: [
            `روابط إنستغرام وواتساب وغيرها تنقلك إلى منصات لا يتحكم فيها النادي، وتسري عليها سياسات الخصوصية الخاصة بها.`,
            `الموقع موجّه لطلاب الجامعة. إذا كان عمرك أقل من 18 عاماً، فيُرجى استخدام النماذج بعلم وموافقة وليّ أمرك.`
          ]
        },
        {
          id: 'kunye',
          h: `12. البيانات القانونية`,
          blocks: [
            `وفقاً للمادة 3 من القانون رقم 5651 الخاص بتنظيم النشر على الإنترنت:`,
            [
              `مقدّم المحتوى: نادي طلاب ÇOMÜ AFRO، جامعة تشاناكالي أونسكيز مارت، حرم ترزي أوغلو، 17100 تشاناكالي، تركيا؛ ${EMAIL}`,
              `مقدّم الاستضافة: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA`
            ]
          ]
        },
        {
          id: 'degisiklikler',
          h: `13. التعديلات والتشريعات المرجعية`,
          blocks: [
            `يُحدَّث هذا الإشعار كلما تغيّر الموقع أو القانون. النسخة السارية موجودة دائماً في هذه الصفحة، ويظهر تاريخ آخر تحديث في أعلاها.`,
            [
              `قانون حماية البيانات الشخصية رقم 6698 (KVKK)`,
              `بلاغ إجراءات ومبادئ الالتزام بالإعلام`,
              `بلاغ إجراءات ومبادئ التقدم إلى المسؤول عن البيانات`,
              `لائحة حذف البيانات الشخصية وإتلافها وإخفاء هويتها`,
              `لائحة إجراءات ومبادئ نقل البيانات الشخصية إلى الخارج`,
              `القانون رقم 5651`
            ]
          ]
        }
      ]
    },

    pt: {
      title: `Política de Privacidade e Aviso Informativo`,
      lead: `Como os seus dados pessoais são tratados neste site e quais são os seus direitos.`,
      updatedLabel: `Última atualização`,
      tocLabel: `Índice`,
      translationNote: `Tradução apenas para informação. A versão turca é o texto juridicamente vinculativo.`,
      intro: [
        `Este aviso explica como são tratados os dados pessoais de quem visita o site do Clube de Estudantes ÇOMÜ AFRO e utiliza os seus formulários, nos termos do artigo 10.º da Lei turca n.º 6698 de Proteção de Dados Pessoais (KVKK) e do Comunicado sobre o Dever de Informação.`,
        `Em resumo: não precisa de nos dar qualquer informação para navegar no site. Não usamos cookies, publicidade nem ferramentas de rastreamento. Só quando preenche um formulário ou nos escreve usamos o que envia para responder ao seu pedido, e nunca o vendemos.`
      ],
      sections: [
        {
          id: 'veri-sorumlusu',
          h: `1. Responsável pelo tratamento e contacto`,
          blocks: [
            `A entidade responsável pelos dados pessoais recolhidos neste site é o Clube de Estudantes ÇOMÜ AFRO, um clube estudantil que funciona no âmbito da Direção de Saúde, Cultura e Desporto da Universidade Çanakkale Onsekiz Mart (ÇOMÜ).`,
            [
              `Morada: Universidade Çanakkale Onsekiz Mart, Campus de Terzioğlu, 17100 Çanakkale, Türkiye`,
              `E-mail: ${EMAIL}`
            ],
            `Nos tratamentos realizados pela própria universidade, como o registo da sua adesão nos sistemas universitários, o responsável é a Universidade Çanakkale Onsekiz Mart, aplicando-se os avisos informativos da universidade (kvkk.comu.edu.tr).`
          ]
        },
        {
          id: 'islenen-veriler',
          h: `2. Que dados tratamos?`,
          blocks: [
            [
              `Ao visitar o site: mesmo sem preencher formulários, o GitHub Pages, que aloja o site, trata o seu endereço IP e dados do navegador nos registos do servidor para fins de segurança. O clube não tem acesso a esses registos.`,
              `No seu dispositivo: apenas o idioma escolhido é guardado no armazenamento local do navegador (localStorage) e não é enviado a lado nenhum. Não são usados cookies nem ferramentas de análise, publicidade ou rastreamento.`,
              `Formulário de adesão: nome completo e e-mail; opcionalmente departamento, número de estudante, país de origem e motivo da adesão.`,
              `Formulário de contacto: nome completo, e-mail e mensagem.`,
              `Formulário de inscrição em eventos: nome completo, e-mail e o evento escolhido.`,
              `Em cada envio, também: o tipo de formulário, o idioma do site e a hora do envio. O serviço de formulários trata ainda, por razões técnicas, o seu endereço IP e dados do navegador.`,
              `Se nos contactar diretamente por e-mail, WhatsApp, telefone ou Instagram: a informação que partilhar nesse canal.`
            ],
            `Não pedimos dados sensíveis, como saúde, religião, origem étnica ou opiniões políticas; por favor, não os partilhe nos formulários ou mensagens. Nunca pedimos número de identificação, passaporte nem dados de pagamento.`
          ]
        },
        {
          id: 'amac-hukuki-sebep',
          h: `3. Finalidades e fundamentos jurídicos`,
          blocks: [
            `Os seus dados são tratados com base nos fundamentos do artigo 5.º, n.º 2, da KVKK e apenas para estas finalidades:`,
            [
              `Receber e avaliar o pedido de adesão e contactá-lo: relação direta com a constituição da adesão (art. 5/2-c) e interesse legítimo do clube (art. 5/2-f).`,
              `Responder às suas mensagens: interesse legítimo do clube, sem prejudicar os seus direitos e liberdades fundamentais (art. 5/2-f).`,
              `Organizar a participação em eventos e informar os participantes: art. 5/2-c e f.`,
              `Garantir a segurança do site e bloquear spam: art. 5/2-f.`,
              `Cumprir obrigações legais e constituir, exercer ou proteger um direito: art. 5/2-ç e e.`
            ],
            `Os dados são recolhidos por via eletrónica, através dos formulários do site, do e-mail e de canais de mensagens, em parte de forma automatizada. Não são usados para criação de perfis, decisões automatizadas, marketing ou publicidade, e nunca são vendidos. A caixa de verificação dos formulários confirma que leu este aviso; não é efetuado nenhum tratamento que exija consentimento explícito.`
          ]
        },
        {
          id: 'aktarim',
          h: `4. Quem recebe os seus dados?`,
          blocks: [
            [
              `Os membros competentes da Direção do clube e o seu orientador académico: apenas na medida necessária às suas funções.`,
              `A Universidade Çanakkale Onsekiz Mart (Direção de Saúde, Cultura e Desporto): quando a regulamentação universitária o exija, por exemplo listas de membros e comunicações de eventos.`,
              `Prestadores de serviços (subcontratantes): Formspree, Inc. (EUA) para encaminhar os formulários; Google LLC (Gmail) para a caixa de correio do clube; GitHub, Inc. (EUA) para alojar o site.`,
              `Autoridades públicas e tribunais competentes: apenas quando a lei o exija.`
            ]
          ]
        },
        {
          id: 'yurt-disi',
          h: `5. Transferências para o estrangeiro`,
          blocks: [
            `Os servidores da Formspree, da Google e do GitHub situam-se fora da Türkiye, sobretudo nos Estados Unidos. Por isso, a informação enviada pelos formulários do site ou para o e-mail do clube é transferida para o estrangeiro. Estas transferências são avaliadas à luz do artigo 9.º da KVKK e do Regulamento sobre a Transferência de Dados Pessoais para o Estrangeiro.`,
            `Tenha em conta que esses serviços podem não proteger os seus dados ao mesmo nível que na Türkiye e que podem estar sujeitos ao acesso das autoridades públicas desse país. Se não quiser que os seus dados sejam transferidos para o estrangeiro, pode contactar a Direção do clube pessoalmente no campus em vez de usar os formulários.`
          ]
        },
        {
          id: 'saklama',
          h: `6. Durante quanto tempo os guardamos?`,
          blocks: [
            [
              `Pedidos de adesão: se aceites, durante a adesão e 1 ano após o seu fim; se não aceites, 6 meses após a decisão.`,
              `Mensagens de contacto: 1 ano após a resposta.`,
              `Inscrições em eventos: 6 meses após a data do evento.`,
              `Cópias no serviço de formulários: no máximo 30 dias após a entrega na caixa do clube.`
            ],
            `Terminado o prazo, os dados são apagados, destruídos ou anonimizados nos termos do Regulamento sobre o Apagamento, Destruição ou Anonimização de Dados Pessoais. Havendo litígio ou obrigação legal, podem ser conservados apenas pelo tempo necessário.`
          ]
        },
        {
          id: 'guvenlik',
          h: `7. Segurança`,
          blocks: [
            `Nos termos do artigo 12.º da KVKK, adotamos estas medidas:`,
            [
              `Os dados dos formulários são enviados ao serviço de formulários por ligação cifrada (HTTPS).`,
              `Apenas membros autorizados da Direção acedem à caixa de correio do clube; é usada a verificação em dois passos e as palavras-passe são alteradas quando a Direção muda.`,
              `Os dados não são copiados para outros sistemas, contas pessoais ou listas públicas.`,
              `Os formulários têm um campo-armadilha invisível contra spam automático.`
            ],
            `Se terceiros obtiverem ilicitamente os seus dados, informá-lo-emos a si e à Autoridade de Proteção de Dados Pessoais o mais rapidamente possível (art. 12/5 da KVKK).`
          ]
        },
        {
          id: 'haklar',
          h: `8. Os seus direitos`,
          blocks: [
            `Nos termos do artigo 11.º da KVKK, pode dirigir-se ao clube para:`,
            [
              `saber se os seus dados pessoais são tratados;`,
              `pedir informações sobre eles, se for o caso;`,
              `conhecer a finalidade do tratamento e se é respeitada;`,
              `conhecer os terceiros, na Türkiye ou no estrangeiro, a quem são transferidos;`,
              `pedir a sua retificação se estiverem incompletos ou incorretos;`,
              `pedir o seu apagamento ou destruição nas condições do artigo 7.º;`,
              `pedir que os terceiros destinatários sejam informados de qualquer retificação, apagamento ou destruição;`,
              `opor-se a um resultado desfavorável decorrente exclusivamente de análise automatizada;`,
              `pedir indemnização por danos causados por tratamento ilícito.`
            ]
          ]
        },
        {
          id: 'basvuru',
          h: `9. Como apresentar um pedido`,
          blocks: [
            `Nos termos do Comunicado sobre os Pedidos ao Responsável pelo Tratamento, pode enviar o seu pedido:`,
            [
              `Por escrito, com assinatura manuscrita, para: Clube de Estudantes ÇOMÜ AFRO, Direção de Saúde, Cultura e Desporto, Universidade Çanakkale Onsekiz Mart, Campus de Terzioğlu, 17100 Çanakkale, Türkiye`,
              `Por e-mail para ${EMAIL}, a partir do endereço que já comunicou ao clube e que consta dos seus registos, com “Pedido KVKK” no assunto.`
            ],
            `Indique o seu nome completo; o número de identificação turco, se for cidadão turco, ou a nacionalidade e o número de passaporte ou de identificação, se não for; a morada ou e-mail para resposta; e o objeto do pedido.`,
            `O pedido é respondido gratuitamente no prazo máximo de 30 dias. Se for recusado, a resposta for insuficiente ou não chegar a tempo, pode apresentar queixa à Autoridade de Proteção de Dados Pessoais no prazo de 30 dias a contar da resposta e, em qualquer caso, de 60 dias a contar do pedido (art. 14.º da KVKK, www.kvkk.gov.tr).`,
            `Para dados tratados nos sistemas universitários, dirija-se diretamente à Universidade Çanakkale Onsekiz Mart.`
          ]
        },
        {
          id: 'fotograflar',
          h: `10. Fotografias e imagens`,
          blocks: [
            `As fotografias tiradas em eventos do clube só são publicadas no site e nas redes sociais do clube com autorização das pessoas cujo rosto seja reconhecível. Se quiser que uma fotografia sua seja retirada, basta escrever para ${EMAIL} e será removida sem demora.`,
            `As imagens atualmente no site são ilustrativas e não mostram pessoas nem eventos reais. Não são publicadas fotografias dos membros da Direção.`
          ]
        },
        {
          id: 'dis-baglantilar',
          h: `11. Ligações externas e menores de 18 anos`,
          blocks: [
            `As ligações para Instagram, WhatsApp e outros sites levam a plataformas que o clube não controla; aplicam-se aí as respetivas políticas de privacidade.`,
            `O site destina-se a estudantes universitários. Se tiver menos de 18 anos, use os formulários com o conhecimento e consentimento do seu encarregado de educação.`
          ]
        },
        {
          id: 'kunye',
          h: `12. Informação legal`,
          blocks: [
            `Nos termos do artigo 3.º da Lei n.º 5651 sobre publicações na Internet:`,
            [
              `Fornecedor de conteúdos: Clube de Estudantes ÇOMÜ AFRO, Universidade Çanakkale Onsekiz Mart, Campus de Terzioğlu, 17100 Çanakkale, Türkiye; ${EMAIL}`,
              `Fornecedor de alojamento: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, EUA`
            ]
          ]
        },
        {
          id: 'degisiklikler',
          h: `13. Alterações e legislação aplicável`,
          blocks: [
            `Este aviso é atualizado sempre que o site ou a lei mudam. A versão em vigor está sempre nesta página, com a data da última atualização no topo.`,
            [
              `Lei n.º 6698 de Proteção de Dados Pessoais (KVKK)`,
              `Comunicado sobre o Dever de Informação`,
              `Comunicado sobre os Pedidos ao Responsável pelo Tratamento`,
              `Regulamento sobre o Apagamento, Destruição ou Anonimização de Dados Pessoais`,
              `Regulamento sobre a Transferência de Dados Pessoais para o Estrangeiro`,
              `Lei n.º 5651`
            ]
          ]
        }
      ]
    }
  };

  global.COMU_AFRO.CONTENT.privacy = function () {
    return { updated: UPDATED, email: EMAIL, policy: POLICY };
  };
})(window);
