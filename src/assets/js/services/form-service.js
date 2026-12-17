/**
 * Form Service — static-hosting friendly submissions.
 * Sends forms to Formspree (CONFIG.forms.endpoint). With no endpoint set, pages
 * show a direct email / Instagram panel instead and nothing leaves the browser.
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
      noticeConfirm: 'I have read and understood the personal-data processing and cross-border transfer disclosures in the',
      privacyLink: 'privacy notice.',
      membershipSubmit: 'Send application',
      contactSubmit: 'Send message',
      registerSubmit: 'Register',
      clear: 'Clear',
      sending: 'Sending…',
      membershipSuccess: 'Thank you! Your application was received. The Executive Board will contact you by email.',
      contactSuccess: 'Thank you! Your message was sent. We will get back to you soon.',
      registerSuccess: 'You are registered. Event details will be sent to your email.',
      error: 'Sending failed. Please check your connection and try again.',
      whitespaceError: 'Please enter a valid non-empty value.',
      duplicateSubmission: 'This submission was already sent. Modify a field before sending again.',
      unavailableStatus: 'Online form submission is unavailable. Please contact the club by email at afrocomu17@gmail.com.',
      contactHeading: 'Send us a message',
      registerNote: 'Register your interest; the organisers will confirm by email.',
      alt: {
        membershipTitle: 'Apply via Official Channels',
        membershipBody: 'Interested ÇOMÜ students can apply for membership by emailing the Executive Board directly or speaking with us at campus events.',
        membershipEmailCta: 'Email Membership Application',
        membershipSubject: 'ÇOMÜ AFRO — Membership Inquiry',
        contactTitle: 'Direct Club Contact',
        contactBody: 'Send your questions, collaboration proposals, or student inquiries directly to our official club mailbox or connect with us on Instagram.',
        contactEmailCta: 'Email the Club',
        contactSubject: 'ÇOMÜ AFRO — Club Inquiry',
        eventBody: 'For attendance inquiries or schedule questions about this activity, write directly to the club email or visit us at the venue listed here.',
        eventEmailCta: 'Email Event Organisers',
        instagramCta: 'Instagram (@afrocomu)'
      }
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
      noticeConfirm: 'J’ai lu et compris les informations relatives au traitement et au transfert à l’étranger de mes données dans la',
      privacyLink: 'notice d’information.',
      membershipSubmit: 'Envoyer la candidature',
      contactSubmit: 'Envoyer le message',
      registerSubmit: 'S’inscrire',
      clear: 'Effacer',
      sending: 'Envoi…',
      membershipSuccess: 'Merci ! Votre candidature a été reçue. Le Bureau exécutif vous contactera par e-mail.',
      contactSuccess: 'Merci ! Votre message a été envoyé. Nous vous répondrons bientôt.',
      registerSuccess: 'Vous êtes inscrit(e). Les détails de l’événement vous seront envoyés par e-mail.',
      error: 'Échec de l’envoi. Vérifiez votre connexion et réessayez.',
      whitespaceError: 'Veuillez saisir une valeur valide et non vide.',
      duplicateSubmission: 'Ce formulaire vient déjà d’être envoyé. Modifiez un champ avant de renvoyer.',
      unavailableStatus: 'L’envoi en ligne n’est pas disponible. Veuillez contacter le club à afrocomu17@gmail.com.',
      contactHeading: 'Envoyez-nous un message',
      registerNote: 'Inscrivez-vous ; les organisateurs confirmeront par e-mail.',
      alt: {
        membershipTitle: 'Adhésion via nos canaux officiels',
        membershipBody: 'Les étudiants de ÇOMÜ qui souhaitent rejoindre le club peuvent écrire directement par e-mail au Bureau exécutif ou nous rencontrer sur le campus.',
        membershipEmailCta: 'Envoyer un e-mail d’adhésion',
        membershipSubject: 'ÇOMÜ AFRO — Demande d’adhésion',
        contactTitle: 'Contact direct',
        contactBody: 'Pour toute question ou proposition étudiante, écrivez directement à l’adresse officielle du club ou rejoignez-nous sur Instagram.',
        contactEmailCta: 'Écrire par e-mail',
        contactSubject: 'ÇOMÜ AFRO — Message au club',
        eventBody: 'Pour toute question sur la participation ou les horaires de cette activité, contactez les organisateurs par e-mail ou rejoignez la séance indiquée.',
        eventEmailCta: 'Contacter l’organisation par e-mail',
        instagramCta: 'Instagram (@afrocomu)'
      }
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
      noticeConfirm: 'Kişisel verilerimin işlenmesine ve yurt dışına aktarım esaslarına ilişkin açıklamaları içeren',
      privacyLink: 'Aydınlatma Metni’ni okudum.',
      membershipSubmit: 'Başvuruyu gönder',
      contactSubmit: 'Mesajı gönder',
      registerSubmit: 'Kayıt ol',
      clear: 'Temizle',
      sending: 'Gönderiliyor…',
      membershipSuccess: 'Teşekkürler! Başvurunuz alındı. Yönetim Kurulu size e-posta ile dönüş yapacak.',
      contactSuccess: 'Teşekkürler! Mesajınız gönderildi. En kısa sürede dönüş yapacağız.',
      registerSuccess: 'Kaydınız alındı. Etkinlik ayrıntıları e-posta adresinize gönderilecek.',
      error: 'Gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin.',
      whitespaceError: 'Lütfen boşluk olmayan geçerli bir değer girin.',
      duplicateSubmission: 'Bu gönderim az önce iletildi. Tekrar göndermek için alanları güncelleyin.',
      unavailableStatus: 'Çevrimiçi gönderim şu anda kapalıdır. Lütfen afrocomu17@gmail.com adresinden kulübe ulaşın.',
      contactHeading: 'Bize mesaj gönderin',
      registerNote: 'Katılım kaydınızı bırakın; düzenleyiciler e-posta ile onaylayacak.',
      alt: {
        membershipTitle: 'Resmî Kanallar Üzerinden Başvuru',
        membershipBody: 'Kulübe katılmak isteyen ÇOMÜ öğrencileri resmî kulüp e-posta adresine yazarak veya kampüsteki etkinliklerimize uğrayarak Yönetim Kuruluna başvurabilir.',
        membershipEmailCta: 'E-posta ile Başvur',
        membershipSubject: 'ÇOMÜ AFRO — Üyelik Başvurusu',
        contactTitle: 'Doğrudan İletişim',
        contactBody: 'Soru, öneri ve iş birliği talepleriniz için kulübün resmî e-posta adresine doğrudan yazabilir veya Instagram hesabımızdan ulaşabilirsiniz.',
        contactEmailCta: 'E-posta Gönder',
        contactSubject: 'ÇOMÜ AFRO — İletişim',
        eventBody: 'Bu etkinlik hakkında katılım bilgisi almak veya soru sormak için resmî e-posta adresimizden düzenleyicilere ulaşabilirsiniz.',
        eventEmailCta: 'E-posta ile Bilgi Al',
        instagramCta: 'Instagram (@afrocomu)'
      }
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
      noticeConfirm: 'قرأتُ وفهمتُ ما يتضمنه بشأن معالجة بياناتي ونقلها إلى الخارج:',
      privacyLink: 'إشعار المعلومات والخصوصية.',
      membershipSubmit: 'إرسال الطلب',
      contactSubmit: 'إرسال الرسالة',
      registerSubmit: 'التسجيل',
      clear: 'مسح',
      sending: 'جارٍ الإرسال…',
      membershipSuccess: 'شكرًا لك! تم استلام طلبك، وسيتواصل معك المجلس التنفيذي عبر البريد الإلكتروني.',
      contactSuccess: 'شكرًا لك! تم إرسال رسالتك، وسنرد عليك قريبًا.',
      registerSuccess: 'تم تسجيلك. ستصلك تفاصيل الفعالية عبر البريد الإلكتروني.',
      error: 'تعذّر الإرسال. تحقق من اتصالك وحاول مرة أخرى.',
      whitespaceError: 'يرجى إدخال قيمة صحيحة غير فارغة.',
      duplicateSubmission: 'تم إرسال هذه البيانات للتو. عدّل أحد الحقول قبل الإرسال مجددًا.',
      unavailableStatus: 'الإرسال عبر الموقع غير متاح حاليًا. يرجى التواصل عبر afrocomu17@gmail.com.',
      contactHeading: 'أرسل لنا رسالة',
      registerNote: 'سجّل اهتمامك، وسيؤكد المنظمون عبر البريد الإلكتروني.',
      alt: {
        membershipTitle: 'التقديم عبر القنوات الرسمية',
        membershipBody: 'يمكن لطلاب جامعة ÇOMÜ الراغبين في الانضمام مراسلة المجلس التنفيذي عبر البريد الإلكتروني الرسمي أو التواصل معنا خلال الأنشطة الجامعية.',
        membershipEmailCta: 'مراسلة طلب العضوية',
        membershipSubject: 'ÇOMÜ AFRO — طلب عضوية',
        contactTitle: 'التواصل المباشر',
        contactBody: 'للاستفسارات والمقترحات الطلابية، يمكنكم مراسلتنا مباشرة على البريد الإلكتروني الرسمي أو عبر حساب النادي على إنستغرام.',
        contactEmailCta: 'مراسلة النادي بالبريد',
        contactSubject: 'ÇOMÜ AFRO — تواصل',
        eventBody: 'للاستفسار عن المشاركة أو المواعيد الخاصة بهذه الفعالية، يرجى مراسلة البريد الإلكتروني الرسمي للنادي.',
        eventEmailCta: 'مراسلة منظمي الفعالية',
        instagramCta: 'إنستغرام (@afrocomu)'
      }
    },
    pt: {
      fullName: 'Nome completo',
      email: 'Endereço de e-mail',
      department: 'Departamento / Faculdade',
      studentNo: 'Número de estudante',
      country: 'País de origem',
      message: 'Mensagem',
      motivation: 'Por que razão gostaria de aderir?',
      optional: '(opcional)',
      noticeConfirm: 'Li e compreendi as informações sobre o tratamento e a transferência internacional dos meus dados no',
      privacyLink: 'aviso informativo.',
      membershipSubmit: 'Enviar candidatura',
      contactSubmit: 'Enviar mensagem',
      registerSubmit: 'Inscrever-me',
      clear: 'Limpar',
      sending: 'A enviar…',
      membershipSuccess: 'Obrigado! A sua candidatura foi recebida. A Direção Executiva entrará em contacto por e-mail.',
      contactSuccess: 'Obrigado! A sua mensagem foi enviada. Responderemos em breve.',
      registerSuccess: 'Inscrição registada. Os detalhes do evento serão enviados para o seu e-mail.',
      error: 'Falha no envio. Verifique a ligação e tente novamente.',
      whitespaceError: 'Introduza um valor válido e não vazio.',
      duplicateSubmission: 'Este envio já foi registado. Altere um campo antes de enviar novamente.',
      unavailableStatus: 'O envio online não está disponível de momento. Contacte o clube através de afrocomu17@gmail.com.',
      contactHeading: 'Envie-nos uma mensagem',
      registerNote: 'Registe o seu interesse; a organização confirmará por e-mail.',
      alt: {
        membershipTitle: 'Adesão pelos Canais Oficiais',
        membershipBody: 'Os estudantes da ÇOMÜ interessados em aderir podem escrever diretamente para o e-mail oficial da Direção Executiva ou falar connosco no campus.',
        membershipEmailCta: 'Enviar Candidatura por E-mail',
        membershipSubject: 'ÇOMÜ AFRO — Pedido de Adesão',
        contactTitle: 'Contacto Direto',
        contactBody: 'Para questões ou propostas estudantis, escreva diretamente para o e-mail oficial do clube ou acompanhe as nossas atividades no Instagram.',
        contactEmailCta: 'Enviar E-mail',
        contactSubject: 'ÇOMÜ AFRO — Contacto',
        eventBody: 'Para informações sobre participação ou horários desta atividade, contacte a organização por e-mail ou compareça no local indicado.',
        eventEmailCta: 'Contactar Organização por E-mail',
        instagramCta: 'Instagram (@afrocomu)'
      }
    }
  };

  function s(key, lang = D.getLang()) {
    const bundle = STRINGS[lang] || STRINGS.en;
    return bundle[key] !== undefined ? bundle[key] : STRINGS.en[key] || key;
  }

  function isLocalHost() {
    const host = (global.location && global.location.hostname) || '';
    return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
  }

  /**
   * Forms are live whenever a Formspree endpoint is configured. Without one,
   * pages show the direct email / Instagram panel instead and nothing is sent.
   * On localhost, `window.__COMU_AFRO_MOCK_FORMS__ = true` fakes submissions for testing.
   */
  function getAvailability() {
    const cfg = CONFIG.forms || {};
    const hasEndpoint = typeof cfg.endpoint === 'string' && /^https:\/\//.test(cfg.endpoint.trim());
    if (!hasEndpoint) {
      return { enabled: false, reason: 'unconfigured', mode: 'disabled' };
    }
    if (isLocalHost() && global.__COMU_AFRO_MOCK_FORMS__ === true) {
      return { enabled: true, reason: 'mock', mode: 'mock' };
    }
    return { enabled: true, reason: 'live', mode: 'live' };
  }

  /**
   * Render a clean direct-contact interface without collecting personal data online
   * or exposing internal configuration/compliance status to site visitors.
   */
  function alternativePanel({ kind, contact, lang = D.getLang(), customHeading = '', customSubject = '', extraNote = '' }) {
    const bundle = STRINGS[lang] || STRINGS.en;
    const alt = bundle.alt || STRINGS.en.alt;
    const email = (contact && contact.email) || 'afrocomu17@gmail.com';
    const ig = (contact && contact.instagram) || 'afrocomu';
    const e = D.el;

    const titleMap = { membership: alt.membershipTitle, contact: alt.contactTitle, event: customHeading || s('contactHeading', lang) };
    const bodyMap = { membership: alt.membershipBody, contact: alt.contactBody, event: alt.eventBody };
    const ctaMap = { membership: alt.membershipEmailCta, contact: alt.contactEmailCta, event: alt.eventEmailCta };
    const subjMap = { membership: alt.membershipSubject, contact: alt.contactSubject, event: customSubject || alt.contactSubject };

    const heading = titleMap[kind] || alt.contactTitle;
    const body = bodyMap[kind] || alt.contactBody;
    const emailCta = ctaMap[kind] || alt.contactEmailCta;
    const subject = subjMap[kind] || alt.contactSubject;
    const mailHref = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    const igHref = `https://www.instagram.com/${encodeURIComponent(ig)}/`;
    const locationText = contact && contact.location ? D.pickLocalized(contact.location, lang) : '';

    return e('div', { className: 'panel stack-md', 'data-alt-contact-panel': kind }, [
      e('h2', { style: 'font-family:var(--font-display);font-size:clamp(1.25rem,2.2vw,1.5rem);color:var(--color-violet);', text: heading }),
      e('p', { className: 'muted-text', text: body }),
      extraNote ? e('p', { className: 'muted-text', style: 'font-size:0.9rem;', text: extraNote }) : null,
      e('div', { className: 'btn-row' }, [
        e('a', { href: mailHref, className: 'btn btn--primary' }, [emailCta + ' ', D.arrow('→')]),
        e('a', { href: igHref, className: 'btn btn--outline', target: '_blank', rel: 'noopener noreferrer', text: alt.instagramCta })
      ]),
      locationText ? e('p', { className: 'muted-text', style: 'font-size:0.86rem;border-block-start:1px solid var(--color-border);padding-block-start:0.85rem;', text: locationText }) : null
    ]);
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
      D.el('input', { id, name: 'notice_acknowledged', type: 'checkbox', value: 'yes', required: true }),
      D.el('label', { for: id }, [
        s('noticeConfirm', lang) + ' ',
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

  /* ---------- Validation & submission ---------- */

  function validateTrimmed(form, lang) {
    const controls = form.querySelectorAll('input[required], textarea[required]');
    for (const ctrl of controls) {
      if (ctrl.type === 'checkbox') {
        ctrl.setCustomValidity('');
        continue;
      }
      const trimmed = String(ctrl.value || '').trim();
      if (!trimmed) {
        ctrl.setCustomValidity(s('whitespaceError', lang));
      } else {
        ctrl.value = trimmed;
        ctrl.setCustomValidity('');
      }
    }
  }

  /**
   * Wire a form element for submission with validation, availability gating,
   * and duplicate-submission protection.
   * @param {HTMLFormElement} form
   * @param {{ formName: string, subject: string, successKey: string, status: HTMLElement, extra?: object }} opts
   */
  function attach(form, opts) {
    const lang = D.getLang();
    const avail = getAvailability();
    const submitBtn = form.querySelector('button[type="submit"]');
    let inFlight = false;
    let lastSubmittedSig = '';
    let lastSubmittedAt = 0;

    if (!avail.enabled && submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-disabled', 'true');
    }

    form.addEventListener('input', (ev) => {
      if (ev.target && typeof ev.target.setCustomValidity === 'function') {
        ev.target.setCustomValidity('');
      }
    });

    form.setAttribute('novalidate', '');
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (inFlight) return;

      const currentAvail = getAvailability();
      if (!currentAvail.enabled) {
        showStatus(opts.status, 'warning', s('unavailableStatus', lang));
        return;
      }

      validateTrimmed(form, lang);
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const raw = Object.fromEntries(new FormData(form).entries());
      const gotcha = raw._gotcha;
      delete raw._gotcha;

      const cleaned = {};
      for (const [k, v] of Object.entries(raw)) {
        const str = String(v || '').trim();
        if (str) cleaned[k] = str;
      }

      if (gotcha) {
        form.reset();
        showStatus(opts.status, 'success', s(opts.successKey, lang));
        return;
      }

      const sig = JSON.stringify({ form: opts.formName, cleaned, extra: opts.extra || {} });
      if (sig === lastSubmittedSig && Date.now() - lastSubmittedAt < 60000) {
        showStatus(opts.status, 'warning', s('duplicateSubmission', lang));
        return;
      }

      const cfg = CONFIG.forms;
      const payload = Object.assign({}, cleaned, opts.extra || {}, {
        form: opts.formName,
        language: lang,
        page: global.location.pathname,
        _subject: opts.subject
      });
      if (cleaned.email) payload._replyto = cleaned.email;

      inFlight = true;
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
        lastSubmittedSig = sig;
        lastSubmittedAt = Date.now();
        form.reset();
        showStatus(opts.status, 'success', s(opts.successKey, lang));
      } catch (_err) {
        showStatus(opts.status, 'error', s('error', lang));
      } finally {
        inFlight = false;
        if (button) {
          button.disabled = !getAvailability().enabled;
          button.removeAttribute('aria-busy');
          button.textContent = originalLabel;
        }
      }
    });
  }

  global.COMU_AFRO = global.COMU_AFRO || {};
  global.COMU_AFRO.FormService = {
    s,
    getAvailability,
    alternativePanel,
    field,
    consentField,
    honeypot,
    statusBox,
    attach
  };
})(window);
