/**
 * Form Service — static-hosting friendly submissions.
 * Sends forms to a free third-party form backend (Formspree or Web3Forms)
 * configured in CONFIG.forms. With no endpoint configured, forms stay in demo
 * mode and nothing leaves the browser.
 */
(function (global) {
  'use strict';

  const CONFIG = global.COMU_AFRO.CONFIG;
  const D = global.COMU_AFRO.DOM;

  const STRINGS = {
    en: {
      fullName: 'Full name',
      email: 'Email address',
      department: 'Department / Faculty',
      studentNo: 'Student number',
      country: 'Country of origin',
      message: 'Message',
      motivation: 'Why would you like to join?',
      optional: '(optional)',
      consent: 'I agree that my information is used only by ÇOMÜ AFRO Student Club to process this request, as described in the privacy notice.',
      privacyLink: 'Privacy notice',
      membershipSubmit: 'Send application',
      contactSubmit: 'Send message',
      registerSubmit: 'Register',
      clear: 'Clear',
      sending: 'Sending…',
      membershipSuccess: 'Thank you! Your application was received. The Executive Board will contact you by email.',
      contactSuccess: 'Thank you! Your message was sent. We will get back to you soon.',
      registerSuccess: 'You are registered. Event details will be sent to your email.',
      error: 'Sending failed. Please check your connection and try again.',
      demoNote: 'Forms are not connected yet: nothing you type is sent or stored.',
      demoResult: 'Demo mode: nothing was sent. Forms will work once the club connects its form service.',
      membershipTitle: 'Membership Application',
      membershipLead: 'Open to all associate, undergraduate and graduate students of ÇOMÜ who support the club’s objectives. Applications are reviewed by the Executive Board.',
      contactHeading: 'Send us a message',
      registerNote: 'Register your interest; the organisers will confirm by email.',
      privacyForms: 'When you submit a form (membership, contact or event registration), your name, email and the details you enter are delivered to the club’s mailbox through a third-party form service. They are used only to answer your request, are not shared for any other purpose, and you can ask for deletion at any time via the contact page.'
    },
    fr: {
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      department: 'Département / Faculté',
      studentNo: 'Numéro d’étudiant',
      country: 'Pays d’origine',
      message: 'Message',
      motivation: 'Pourquoi souhaitez-vous rejoindre le club ?',
      optional: '(facultatif)',
      consent: 'J’accepte que mes informations soient utilisées uniquement par le Club étudiant ÇOMÜ AFRO pour traiter cette demande, comme décrit dans l’avis de confidentialité.',
      privacyLink: 'Avis de confidentialité',
      membershipSubmit: 'Envoyer la candidature',
      contactSubmit: 'Envoyer le message',
      registerSubmit: 'S’inscrire',
      clear: 'Effacer',
      sending: 'Envoi…',
      membershipSuccess: 'Merci ! Votre candidature a été reçue. Le Bureau exécutif vous contactera par e-mail.',
      contactSuccess: 'Merci ! Votre message a été envoyé. Nous vous répondrons bientôt.',
      registerSuccess: 'Vous êtes inscrit(e). Les détails de l’événement vous seront envoyés par e-mail.',
      error: 'Échec de l’envoi. Vérifiez votre connexion et réessayez.',
      demoNote: 'Les formulaires ne sont pas encore connectés : rien de ce que vous saisissez n’est envoyé ni enregistré.',
      demoResult: 'Mode démo : rien n’a été envoyé. Les formulaires fonctionneront dès que le club aura connecté son service.',
      membershipTitle: 'Demande d’adhésion',
      membershipLead: 'Ouvert à tous les étudiants de ÇOMÜ (associé, licence, master, doctorat) qui soutiennent les objectifs du club. Les candidatures sont examinées par le Bureau exécutif.',
      contactHeading: 'Envoyez-nous un message',
      registerNote: 'Inscrivez-vous ; les organisateurs confirmeront par e-mail.',
      privacyForms: 'Lorsque vous envoyez un formulaire (adhésion, contact ou inscription), votre nom, votre e-mail et les informations saisies sont transmis à la boîte e-mail du club via un service de formulaires tiers. Ils servent uniquement à répondre à votre demande, ne sont partagés à aucune autre fin, et vous pouvez demander leur suppression à tout moment via la page contact.'
    },
    tr: {
      fullName: 'Ad Soyad',
      email: 'E-posta adresi',
      department: 'Bölüm / Fakülte',
      studentNo: 'Öğrenci numarası',
      country: 'Geldiğiniz ülke',
      message: 'Mesajınız',
      motivation: 'Kulübe neden katılmak istiyorsunuz?',
      optional: '(isteğe bağlı)',
      consent: 'Bilgilerimin yalnızca ÇOMÜ AFRO Öğrenci Kulübü tarafından bu talebin işlenmesi için, aydınlatma metninde belirtildiği şekilde kullanılmasını kabul ediyorum.',
      privacyLink: 'Aydınlatma metni',
      membershipSubmit: 'Başvuruyu gönder',
      contactSubmit: 'Mesajı gönder',
      registerSubmit: 'Kayıt ol',
      clear: 'Temizle',
      sending: 'Gönderiliyor…',
      membershipSuccess: 'Teşekkürler! Başvurunuz alındı. Yönetim Kurulu size e-posta ile dönüş yapacak.',
      contactSuccess: 'Teşekkürler! Mesajınız gönderildi. En kısa sürede dönüş yapacağız.',
      registerSuccess: 'Kaydınız alındı. Etkinlik ayrıntıları e-posta adresinize gönderilecek.',
      error: 'Gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin.',
      demoNote: 'Formlar henüz bağlı değil: yazdığınız hiçbir bilgi gönderilmez veya saklanmaz.',
      demoResult: 'Demo modu: hiçbir şey gönderilmedi. Kulüp form servisini bağladığında formlar çalışacak.',
      membershipTitle: 'Üyelik Başvurusu',
      membershipLead: 'Kulübün amaçlarını benimseyen tüm ÇOMÜ ön lisans, lisans ve lisansüstü öğrencilerine açıktır. Başvurular Yönetim Kurulu tarafından değerlendirilir.',
      contactHeading: 'Bize mesaj gönderin',
      registerNote: 'Katılım kaydınızı bırakın; düzenleyiciler e-posta ile onaylayacak.',
      privacyForms: 'Bir form gönderdiğinizde (üyelik, iletişim veya etkinlik kaydı) adınız, e-posta adresiniz ve girdiğiniz bilgiler üçüncü taraf bir form servisi aracılığıyla kulübün e-posta kutusuna iletilir. Bu bilgiler yalnızca talebinizi yanıtlamak için kullanılır, başka bir amaçla paylaşılmaz ve iletişim sayfası üzerinden dilediğiniz zaman silinmesini talep edebilirsiniz (6698 sayılı KVKK).'
    },
    ar: {
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      department: 'القسم / الكلية',
      studentNo: 'الرقم الجامعي',
      country: 'بلد الأصل',
      message: 'الرسالة',
      motivation: 'لماذا ترغب في الانضمام؟',
      optional: '(اختياري)',
      consent: 'أوافق على أن تُستخدم معلوماتي من قِبل نادي طلاب ÇOMÜ AFRO فقط لمعالجة هذا الطلب، وفق ما هو موضح في إشعار الخصوصية.',
      privacyLink: 'إشعار الخصوصية',
      membershipSubmit: 'إرسال الطلب',
      contactSubmit: 'إرسال الرسالة',
      registerSubmit: 'التسجيل',
      clear: 'مسح',
      sending: 'جارٍ الإرسال…',
      membershipSuccess: 'شكرًا لك! تم استلام طلبك، وسيتواصل معك المجلس التنفيذي عبر البريد الإلكتروني.',
      contactSuccess: 'شكرًا لك! تم إرسال رسالتك، وسنرد عليك قريبًا.',
      registerSuccess: 'تم تسجيلك. ستصلك تفاصيل الفعالية عبر البريد الإلكتروني.',
      error: 'تعذّر الإرسال. تحقق من اتصالك وحاول مرة أخرى.',
      demoNote: 'النماذج غير متصلة بعد: لا يتم إرسال أو حفظ أي شيء تكتبه.',
      demoResult: 'وضع العرض: لم يُرسل أي شيء. ستعمل النماذج عندما يربط النادي خدمة النماذج.',
      membershipTitle: 'طلب العضوية',
      membershipLead: 'العضوية مفتوحة لجميع طلاب جامعة ÇOMÜ في مراحل الدبلوم والبكالوريوس والدراسات العليا ممن يدعمون أهداف النادي. يراجع المجلس التنفيذي الطلبات.',
      contactHeading: 'أرسل لنا رسالة',
      registerNote: 'سجّل اهتمامك، وسيؤكد المنظمون عبر البريد الإلكتروني.',
      privacyForms: 'عند إرسال نموذج (العضوية أو التواصل أو التسجيل في فعالية) يُنقل اسمك وبريدك الإلكتروني والمعلومات التي تدخلها إلى بريد النادي عبر خدمة نماذج خارجية. تُستخدم فقط للرد على طلبك، ولا تُشارك لأي غرض آخر، ويمكنك طلب حذفها في أي وقت عبر صفحة التواصل.'
    },
    pt: {
      fullName: 'Nome completo',
      email: 'Endereço de e-mail',
      department: 'Departamento / Faculdade',
      studentNo: 'Número de estudante',
      country: 'País de origem',
      message: 'Mensagem',
      motivation: 'Porque gostaria de aderir?',
      optional: '(opcional)',
      consent: 'Concordo que as minhas informações sejam usadas apenas pelo Clube de Estudantes ÇOMÜ AFRO para tratar este pedido, conforme descrito no aviso de privacidade.',
      privacyLink: 'Aviso de privacidade',
      membershipSubmit: 'Enviar candidatura',
      contactSubmit: 'Enviar mensagem',
      registerSubmit: 'Inscrever-me',
      clear: 'Limpar',
      sending: 'A enviar…',
      membershipSuccess: 'Obrigado! A sua candidatura foi recebida. A Direção entrará em contacto por e-mail.',
      contactSuccess: 'Obrigado! A sua mensagem foi enviada. Responderemos em breve.',
      registerSuccess: 'Inscrição registada. Os detalhes do evento serão enviados para o seu e-mail.',
      error: 'Falha no envio. Verifique a ligação e tente novamente.',
      demoNote: 'Os formulários ainda não estão ligados: nada do que escrever é enviado ou guardado.',
      demoResult: 'Modo de demonstração: nada foi enviado. Os formulários funcionarão quando o clube ligar o seu serviço.',
      membershipTitle: 'Candidatura a Membro',
      membershipLead: 'Aberta a todos os estudantes da ÇOMÜ (cursos curtos, licenciatura e pós-graduação) que apoiem os objetivos do clube. As candidaturas são analisadas pela Direção.',
      contactHeading: 'Envie-nos uma mensagem',
      registerNote: 'Registe o seu interesse; a organização confirmará por e-mail.',
      privacyForms: 'Ao enviar um formulário (adesão, contacto ou inscrição em evento), o seu nome, e-mail e os dados introduzidos são entregues na caixa de correio do clube através de um serviço de formulários externo. São usados apenas para responder ao seu pedido, não são partilhados para outros fins, e pode pedir a sua eliminação a qualquer momento através da página de contacto.'
    }
  };

  function s(key, lang = D.getLang()) {
    const bundle = STRINGS[lang] || STRINGS.en;
    return bundle[key] !== undefined ? bundle[key] : STRINGS.en[key] || key;
  }

  function isEnabled() {
    const cfg = CONFIG.forms || {};
    return typeof cfg.endpoint === 'string' && /^https:\/\//.test(cfg.endpoint.trim());
  }

  /* ---------- Field builders ---------- */

  function field({ id, name, label, type = 'text', required = false, autocomplete, multiline = false, lang }) {
    const control = D.el(multiline ? 'textarea' : 'input', {
      id,
      name,
      className: multiline ? 'textarea' : 'input',
      type: multiline ? null : type,
      required,
      autocomplete,
      maxlength: multiline ? 3000 : 200
    });
    return D.el('div', { className: 'field' }, [
      D.el('label', { for: id }, [
        label,
        required ? null : D.el('span', { className: 'field__optional', text: ' ' + s('optional', lang) })
      ]),
      control
    ]);
  }

  function consentField(id, lang) {
    return D.el('div', { className: 'field field--check' }, [
      D.el('input', { id, name: 'consent', type: 'checkbox', value: 'yes', required: true }),
      D.el('label', { for: id }, [
        s('consent', lang) + ' ',
        D.el('a', { href: 'privacy.html', className: 'action-link', text: s('privacyLink', lang) })
      ])
    ]);
  }

  /** Hidden spam trap: real visitors never fill it. */
  function honeypot() {
    return D.el('div', { className: 'hp-field', 'aria-hidden': 'true' }, [
      D.el('label', { for: 'hp-website', text: 'Website' }),
      D.el('input', { id: 'hp-website', name: '_gotcha', type: 'text', tabindex: '-1', autocomplete: 'off' })
    ]);
  }

  function statusBox() {
    return D.el('div', { className: 'callout', role: 'status', 'aria-live': 'polite', hidden: true });
  }

  function showStatus(box, kind, text) {
    box.className = 'callout callout--' + kind;
    box.textContent = text;
    box.hidden = false;
  }

  /* ---------- Submission ---------- */

  /**
   * Wire a form element for submission.
   * @param {HTMLFormElement} form
   * @param {{ formName: string, subject: string, successKey: string, status: HTMLElement, extra?: object }} opts
   */
  function attach(form, opts) {
    const lang = D.getLang();
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (!isEnabled()) {
        showStatus(opts.status, 'warning', s('demoResult', lang));
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      if (data._gotcha) {
        // Bot filled the trap: pretend success, send nothing.
        form.reset();
        showStatus(opts.status, 'success', s(opts.successKey, lang));
        return;
      }
      delete data._gotcha;

      const cfg = CONFIG.forms;
      const payload = Object.assign({}, data, opts.extra || {}, {
        form: opts.formName,
        language: lang,
        page: global.location.pathname,
        subject: opts.subject,
        _subject: opts.subject,
        from_name: 'ÇOMÜ AFRO website'
      });
      if (cfg.accessKey) payload.access_key = cfg.accessKey;
      if (data.email) payload._replyto = data.email;

      const button = form.querySelector('button[type="submit"]');
      const originalLabel = button ? button.textContent : '';
      if (button) {
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        button.textContent = s('sending', lang);
      }

      try {
        const res = await fetch(cfg.endpoint.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        let body = {};
        try { body = await res.json(); } catch (_err) { /* non-JSON response */ }
        if (!res.ok || body.success === false || body.ok === false) throw new Error('Form service rejected the submission');
        form.reset();
        showStatus(opts.status, 'success', s(opts.successKey, lang));
      } catch (_err) {
        showStatus(opts.status, 'error', s('error', lang));
      } finally {
        if (button) {
          button.disabled = false;
          button.removeAttribute('aria-busy');
          button.textContent = originalLabel;
        }
      }
    });
  }

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.FormService = { s, isEnabled, field, consentField, honeypot, statusBox, showStatus, attach };
})(window);
