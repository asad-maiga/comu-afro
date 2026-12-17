(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data } = global.COMU_AFRO;
  let listeners;

  const extra = {
    en: {
      community: 'Community',
      quickLinks: 'Quick Links',
      resources: 'Resources',
      bannerTitle: 'Wanna Know What We’re All About?',
      bannerBody: 'Explore our objectives, proposed activities, and student resources.',
      bannerBtn: 'Contact Us',
      social: 'Official channels pending confirmation',
      privacy: 'Privacy',
      description: 'ÇOMÜ AFRO Student Club · Cultural diversity, friendship, solidarity, and student development at ÇOMÜ.',
      disclosure: 'Representative illustrations do not depict actual club members or events.'
    },
    fr: {
      community: 'Communauté',
      quickLinks: 'Liens Rapides',
      resources: 'Ressources',
      bannerTitle: 'Envie de découvrir comu-afro ?',
      bannerBody: 'Découvrez nos objectifs, activités proposées et ressources étudiantes.',
      bannerBtn: 'Nous contacter',
      social: 'Canaux officiels en attente de confirmation',
      privacy: 'Confidentialité',
      description: 'Club étudiant ÇOMÜ AFRO · Diversité culturelle, amitié, solidarité et développement étudiant à ÇOMÜ.',
      disclosure: 'Les visuels illustratifs ne représentent pas de vrais membres ou événements.'
    },
    tr: {
      community: 'Topluluk',
      quickLinks: 'Hızlı Bağlantılar',
      resources: 'Kaynaklar',
      bannerTitle: 'comu-afro Hakkında Daha Fazlası',
      bannerBody: 'Kulüp amaçlarını, önerilen faaliyetleri ve öğrenci kaynaklarını inceleyin.',
      bannerBtn: 'İletişime Geç',
      social: 'Resmî kanallar onay bekliyor',
      privacy: 'Gizlilik',
      description: 'ÇOMÜ AFRO Öğrenci Kulübü · ÇOMÜ’de kültürel çeşitlilik, dostluk, dayanışma ve öğrenci gelişimi.',
      disclosure: 'Temsili görseller gerçek kulüp üyelerini veya etkinlikleri göstermez.'
    },
    ar: {
      community: 'المجتمع',
      quickLinks: 'روابط سريعة',
      resources: 'المصادر',
      bannerTitle: 'هل تود التعرف علينا أكثر؟',
      bannerBody: 'استكشف أهداف النادي والأنشطة المقترحة ومصادر الطلاب.',
      bannerBtn: 'تواصل معنا',
      social: 'القنوات الرسمية بانتظار التأكيد',
      privacy: 'الخصوصية',
      description: 'النادي الطلابي للأفارقة بجامعة تشاناكالي 18 مارس (ÇOMÜ AFRO) · التنوع الثقافي والصداقة والتضامن لجميع طلاب الجامعة المؤهلين.',
      disclosure: 'الصور التمثيلية لا تعبر عن أعضاء أو فعاليات حقيقية للنادي.'
    },
    pt: {
      community: 'Comunidade',
      quickLinks: 'Ligações Rápidas',
      resources: 'Recursos',
      bannerTitle: 'Quer Saber Mais Sobre Nós?',
      bannerBody: 'Explore os nossos objetivos, atividades propostas e recursos estudantis.',
      bannerBtn: 'Contactar-nos',
      social: 'Canais oficiais aguardam confirmação',
      privacy: 'Privacidade',
      description: 'Clube Estudantil ÇOMÜ AFRO · Diversidade cultural, amizade, solidariedade e desenvolvimento estudantil na ÇOMÜ.',
      disclosure: 'As ilustrações representativas não retratam membros nem eventos reais do clube.'
    }
  };

  async function resolveMediaUrl(id, prefix = '') {
    const media = await Data.getMediaById(id);
    return prefix + (media?.src || 'assets/images/event-cultural-night.webp');
  }

  function observeReveals() {
    document.querySelectorAll('[data-reveal]').forEach((n) => n.classList.add('is-visible'));
  }

  async function openLightbox(items, startIndex, lang) {
    if (!items || !items.length) return;
    let idx = startIndex || 0;
    const dialog = D.el('dialog', {
      className: 'lightbox-dialog',
      closedby: 'any',
      'aria-labelledby': 'lightbox-caption-title'
    });

    const imgEl = D.el('img', { alt: '' });
    const titleEl = D.el('h1', { id: 'lightbox-caption-title', className: 'lightbox__title' });
    const dateEl = D.el('span');
    const counterEl = D.el('span');

    async function showAt(nextIdx) {
      idx = (nextIdx + items.length) % items.length;
      const item = items[idx];
      imgEl.src = await resolveMediaUrl(item.id);
      imgEl.alt = D.pickLocalized(item.alt, lang);
      titleEl.textContent = D.pickLocalized(item.caption, lang);
      dateEl.textContent = item.date ? D.formatDate(item.date, lang) : '';
      counterEl.textContent = `${idx + 1} / ${items.length}`;
    }

    let touchStartX = 0;
    const stage = D.el('div', { className: 'lightbox__stage' }, [imgEl]);
    stage.addEventListener('touchstart', (ev) => { touchStartX = ev.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (ev) => {
      const dx = ev.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) showAt(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });

    dialog.appendChild(
      D.el('div', { className: 'lightbox__bar' }, [
        titleEl,
        D.el('form', { method: 'dialog' }, [
          D.el('button', {
            type: 'submit',
            className: 'btn btn--sm btn--ghost-dark',
            text: I.t('gallery.close', lang),
            autofocus: true
          })
        ])
      ])
    );
    dialog.appendChild(stage);
    dialog.appendChild(
      D.el('div', { className: 'lightbox__foot' }, [
        dateEl,
        counterEl,
        D.el('div', { style: 'display:flex;gap:0.5rem;' }, [
          D.el('button', {
            type: 'button',
            className: 'btn btn--sm btn--ghost-dark',
            text: I.t('gallery.prev', lang),
            onClick: () => showAt(idx - 1)
          }),
          D.el('button', {
            type: 'button',
            className: 'btn btn--sm btn--ghost-dark',
            text: I.t('gallery.next', lang),
            onClick: () => showAt(idx + 1)
          })
        ])
      ])
    );

    dialog.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowLeft') showAt(idx - 1);
      if (ev.key === 'ArrowRight') showAt(idx + 1);
    });
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      dialog.remove();
    });

    D.enableDialogLightDismiss(dialog);
    document.body.appendChild(dialog);
    await showAt(idx);
    dialog.showModal();
  }

  async function initPublicPage(a, b) {
    const opts = typeof a === 'object' ? a : { activePage: a, onRender: b };
    const settings = await Data.getSettings();

    async function render() {
      listeners?.abort();
      listeners = new AbortController();
      const lang = D.getLang();
      const c = extra[lang] || extra.en;
      const t = (k) => I.t('nav.' + k, lang);
      const e = D.el;
      if (D.applyDocLang) {
        D.applyDocLang(lang);
      } else {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      }

      const clubTitle = D.pickLocalized(settings.communityName, lang);
      const pageKey = opts.activePage;
      const navLabel = pageKey && pageKey !== 'home' ? t(pageKey) : '';
      document.title = navLabel ? `${navLabel} — comu-afro · ${clubTitle}` : `comu-afro — ${clubTitle}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', c.description);

      const brand = () =>
        e('a', { href: 'index.html', className: 'brand-mark', 'aria-label': 'comu-afro' }, [
          e('img', { src: 'assets/images/comu-afro-logo.png', alt: '', width: 38, height: 38, style: 'object-fit:contain;' }),
          e('span', { className: 'brand-wordmark', dir: 'ltr', text: 'comu-afro' })
        ]);

      const langMeta = (global.COMU_AFRO.CONFIG && global.COMU_AFRO.CONFIG.languageMeta) || {
        en: { name: 'English' },
        fr: { name: 'Français' },
        tr: { name: 'Türkçe' },
        ar: { name: 'العربية' },
        pt: { name: 'Português' }
      };
      const supportedLangs = (global.COMU_AFRO.CONFIG && global.COMU_AFRO.CONFIG.supportedLanguages) || ['en', 'fr', 'tr', 'ar', 'pt'];
      const langAriaMap = {
        en: 'Language',
        fr: 'Langue',
        tr: 'Dil',
        ar: 'اللغة',
        pt: 'Idioma'
      };

      const langSwitch = () =>
        e(
          'div',
          {
            className: 'lang-switch',
            role: 'group',
            style: 'flex-wrap:wrap;max-inline-size:100%;',
            'aria-label': langAriaMap[lang] || 'Language'
          },
          supportedLangs.map((code) =>
            e('button', {
              type: 'button',
              lang: code,
              dir: code === 'ar' ? 'rtl' : 'ltr',
              className: 'lang-switch__btn' + (code === lang ? ' is-active' : ''),
              'aria-pressed': String(code === lang),
              text: (langMeta[code] && langMeta[code].name) || code.toUpperCase(),
              onClick: () => {
                D.setLang(code);
                render();
              }
            })
          )
        );

      const mobileHeaderLang = () =>
        e(
          'select',
          {
            className: 'mobile-header-lang',
            'aria-label': langAriaMap[lang] || 'Language',
            onChange: (ev) => {
              D.setLang(ev.target.value);
              render();
            }
          },
          supportedLangs.map((code) =>
            e('option', {
              value: code,
              selected: code === lang,
              text: (langMeta[code] && langMeta[code].name) || code.toUpperCase()
            })
          )
        );

      const navlink = (key, file) =>
        e('a', {
          href: file + '.html',
          text: t(key),
          'aria-current': opts.activePage === key ? 'page' : null
        });

      const communityItems = [
        ['leadership', 'leadership'],
        ['announcements', 'announcements']
      ];

      const communityDropdown = () =>
        e('details', { className: 'nav-group' }, [
          e('summary', { text: c.community + ' ▾' }),
          e('div', { className: 'nav-dropdown' }, communityItems.map(([k, f]) => navlink(k, f)))
        ]);

      const nav = e('nav', { className: 'site-nav', 'aria-label': t('menu') }, [
        navlink('home', 'index'),
        navlink('about', 'about'),
        navlink('events', 'events'),
        navlink('gallery', 'gallery'),
        communityDropdown(),
        navlink('guide', 'student-guide'),
        navlink('contact', 'contact')
      ]);

      const drawer = e('dialog', {
        className: 'mobile-drawer',
        closedby: 'any',
        'aria-label': t('menu')
      });
      D.enableDialogLightDismiss(drawer);

      const closeBtn = e('button', {
        type: 'button',
        className: 'btn btn--sm btn--outline',
        text: t('close'),
        onClick: () => drawer.close()
      });

      drawer.append(
        e('div', { className: 'mobile-drawer__head' }, [brand(), closeBtn]),
        e('nav', { className: 'mobile-drawer__nav', 'aria-label': t('menu') }, [
          navlink('home', 'index'),
          navlink('about', 'about'),
          navlink('events', 'events'),
          navlink('gallery', 'gallery'),
          navlink('guide', 'student-guide'),
          navlink('contact', 'contact'),
          e('span', { className: 'mobile-drawer__section-label', text: c.community }),
          ...communityItems.map(([k, f]) => navlink(k, f))
        ]),
        e('div', { className: 'mobile-drawer__foot' }, [
          langSwitch(),
          e('a', { href: 'membership.html', className: 'btn btn--primary', text: t('membership') })
        ])
      );

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => drawer.close());
      });

      const menuBtn = e('button', {
        type: 'button',
        className: 'mobile-menu-btn',
        text: t('menu'),
        'aria-haspopup': 'dialog',
        'aria-expanded': 'false',
        onClick: () => {
          document.documentElement.style.overflow = 'hidden';
          drawer.showModal();
          menuBtn.setAttribute('aria-expanded', 'true');
        }
      });
      drawer.addEventListener('close', () => {
        document.documentElement.style.overflow = '';
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.returnValue = '';
        menuBtn.focus();
      });

      const headerHost = document.getElementById('site-header-host');
      D.clear(headerHost);
      headerHost.append(
        e('header', { className: 'site-header' }, [
          e('div', { className: 'container site-header__bar' }, [
            brand(),
            nav,
            e('div', { className: 'site-header__actions' }, [
              langSwitch(),
              mobileHeaderLang(),
              e('a', { href: 'membership.html', className: 'btn btn--white btn--sm header-join', text: t('joinUs') }),
              menuBtn
            ])
          ])
        ]),
        drawer
      );

      document.addEventListener(
        'keydown',
        (ev) => {
          if (ev.key === 'Escape') {
            nav.querySelectorAll('details[open]').forEach((n) => {
              n.open = false;
              n.querySelector('summary')?.focus();
            });
          }
        },
        { signal: listeners.signal }
      );
      document.addEventListener(
        'click',
        (ev) => {
          nav.querySelectorAll('details[open]').forEach((n) => {
            if (!n.contains(ev.target)) n.open = false;
          });
        },
        { signal: listeners.signal }
      );

      const footerLangSelect = () =>
        e(
          'select',
          {
            className: 'footer-lang-select',
            'aria-label': langAriaMap[lang] || 'Language',
            onChange: (ev) => {
              D.setLang(ev.target.value);
              render();
            }
          },
          supportedLangs.map((code) =>
            e('option', {
              value: code,
              selected: code === lang,
              text: (langMeta[code] && langMeta[code].name) || code.toUpperCase()
            })
          )
        );

      const footHost = document.getElementById('site-footer-host');
      D.clear(footHost);
      footHost.append(
        e('footer', { className: 'site-footer' }, [
          e('div', { className: 'container' }, [
            e('div', { className: 'footer-banner' }, [
              e('div', { className: 'footer-banner__text' }, [
                e('h2', { text: c.bannerTitle }),
                e('p', { text: c.bannerBody })
              ]),
              e('a', { href: 'contact.html', className: 'btn btn--white btn--sm', text: c.bannerBtn })
            ]),
            e('div', { className: 'site-footer__main' }, [
              e('div', { className: 'footer-brand' }, [brand(), e('p', { text: c.description })]),
              e('div', { className: 'site-footer__cols' }, [
                e('div', {}, [
                  e('h3', { className: 'site-footer__heading', text: c.quickLinks }),
                  navlink('about', 'about'),
                  navlink('events', 'events'),
                  navlink('gallery', 'gallery'),
                  navlink('leadership', 'leadership')
                ]),
                e('div', {}, [
                  e('h3', { className: 'site-footer__heading', text: c.resources }),
                  navlink('guide', 'student-guide'),
                  navlink('announcements', 'announcements'),
                  navlink('membership', 'membership')
                ]),
                e('div', { className: 'site-footer__contact-col' }, [
                  e('h3', { className: 'site-footer__heading', text: t('contact') }),
                  navlink('contact', 'contact'),
                  settings.contact?.email
                    ? e('a', { href: 'mailto:' + settings.contact.email, dir: 'ltr', text: settings.contact.email })
                    : e('p', { text: c.social }),
                  settings.contact?.instagram
                    ? e('a', {
                        href: 'https://www.instagram.com/' + encodeURIComponent(settings.contact.instagram) + '/',
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        dir: 'ltr',
                        text: 'Instagram · @' + settings.contact.instagram
                      })
                    : null,
                  e('p', { text: D.pickLocalized(settings.contact?.location, lang) }),
                  e('div', { style: 'margin-block-start:0.45rem;' }, [footerLangSelect()])
                ])
              ])
            ]),
            e('div', { className: 'site-footer__bottom' }, [
              e('span', { dir: 'ltr', text: '© 2026 comu-afro · Çanakkale' }),
              e('a', { href: 'privacy.html', text: c.privacy })
            ])
          ])
        ])
      );

      const skip = document.querySelector('.skip-link');
      if (skip) skip.textContent = I.t('skipToContent', lang);

      if (opts.onRender) await opts.onRender(settings);

      const main = document.getElementById('main-content');
      if (main && main.querySelector('img') && !main.querySelector('.photo-disclosure')) {
        main.append(e('p', { className: 'container photo-disclosure', text: c.disclosure }));
      }
      observeReveals();

      // Content is rendered after load, so jump to a #fragment ourselves.
      if (location.hash.length > 1) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    }

    await render();
  }

  global.COMU_AFRO.PublicShell = {
    initPublicPage,
    resolveMediaUrl,
    observeReveals,
    openLightbox
  };
})(window);
