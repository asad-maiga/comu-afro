(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data } = global.COMU_AFRO;
  let listeners;

  // Focus rings are for keyboard users. After a tap or click, the page marks
  // <html> with .is-pointer so focus moved by script (for example back to the
  // Menu button when the menu closes) shows no ring; any key press removes it.
  const root = document.documentElement;
  global.addEventListener('pointerdown', () => root.classList.add('is-pointer'), true);
  global.addEventListener('keydown', (ev) => {
    if (!ev.metaKey && !ev.ctrlKey && !ev.altKey) root.classList.remove('is-pointer');
  }, true);

  /** Opens a modal dialog with focus on the dialog itself, so nothing inside looks selected. */
  function openDialog(dialog) {
    dialog.showModal();
    dialog.focus({ preventScroll: true });
  }

  const extra = {
    en: {
      quickLinks: 'Quick Links',
      bannerTitle: 'Get to Know Our Club',
      bannerBody: 'Explore our objectives, activities, and student resources.',
      bannerBtn: 'Contact Us',
      privacy: 'Privacy',
      description: 'ÇOMÜ AFRO Student Club · Çanakkale Onsekiz Mart University.'
    },
    fr: {
      quickLinks: 'Liens Rapides',
      bannerTitle: 'Découvrir notre club',
      bannerBody: 'Explorez nos objectifs, activités et ressources étudiantes.',
      bannerBtn: 'Nous contacter',
      privacy: 'Confidentialité',
      description: 'Club étudiant ÇOMÜ AFRO · Université Çanakkale Onsekiz Mart.'
    },
    tr: {
      quickLinks: 'Hızlı Bağlantılar',
      bannerTitle: 'Kulübümüzü Tanıyın',
      bannerBody: 'Amaçlarımızı, faaliyetlerimizi ve öğrenci kaynaklarını inceleyin.',
      bannerBtn: 'İletişime Geç',
      privacy: 'Gizlilik',
      description: 'ÇOMÜ AFRO Öğrenci Kulübü · Çanakkale Onsekiz Mart Üniversitesi.'
    },
    ar: {
      quickLinks: 'روابط سريعة',
      bannerTitle: 'تعرّف على نادينا',
      bannerBody: 'استكشف أهداف النادي وأنشطته ومصادر الطلاب.',
      bannerBtn: 'تواصل معنا',
      privacy: 'الخصوصية',
      description: 'نادي طلاب ÇOMÜ AFRO · جامعة تشاناكالي 18 مارس.'
    },
    pt: {
      quickLinks: 'Ligações Rápidas',
      bannerTitle: 'Conheça o Nosso Clube',
      bannerBody: 'Explore os nossos objetivos, atividades e recursos estudantis.',
      bannerBtn: 'Contactar-nos',
      privacy: 'Privacidade',
      description: 'Clube Estudantil ÇOMÜ AFRO · Universidade Çanakkale Onsekiz Mart.'
    }
  };

  async function resolveMediaUrl(id) {
    const media = await Data.getMediaById(id);
    return media?.src || 'assets/images/photos/tanitim-gunleri-01.webp';
  }

  /**
   * Wraps a photo in a button that opens it in the photo viewer. The viewer
   * starts at the photo whose src matches and lets the visitor browse all
   * gallery photos from there. Photos not in the gallery open on their own.
   */
  function zoomable(img, label, lang) {
    return D.el('button', {
      type: 'button',
      className: 'photo-zoom',
      'aria-label': label,
      onClick: async () => {
        const media = await Data.getMedia();
        const src = img.dataset.full || img.getAttribute('src');
        const idx = media.findIndex((m) => m.src === src);
        if (idx >= 0) {
          openLightbox(media, idx, lang);
        } else {
          openLightbox(
            [{ id: null, src, caption: { [lang]: label }, alt: { [lang]: img.getAttribute('alt') || label } }],
            0,
            lang
          );
        }
      }
    }, [img]);
  }

  async function openLightbox(items, startIndex, lang) {
    if (!items || !items.length) return;
    let idx = startIndex || 0;
    const triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = D.el('dialog', {
      className: 'lightbox-dialog',
      tabindex: '-1',
      closedby: 'any',
      'aria-labelledby': 'lightbox-caption-title'
    });

    const imgEl = D.el('img', { alt: '' });
    const titleEl = D.el('h2', { id: 'lightbox-caption-title', className: 'lightbox__title' });
    const dateEl = D.el('span');
    const counterEl = D.el('span');

    async function showAt(nextIdx) {
      idx = (nextIdx + items.length) % items.length;
      const item = items[idx];
      imgEl.src = item.id ? await resolveMediaUrl(item.id) : item.src;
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
      if (Math.abs(dx) <= 45) return;
      const forward = document.documentElement.dir === 'rtl' ? dx > 0 : dx < 0;
      showAt(forward ? idx + 1 : idx - 1);
    }, { passive: true });

    dialog.appendChild(
      D.el('div', { className: 'lightbox__bar' }, [
        titleEl,
        D.el('form', { method: 'dialog' }, [
          D.el('button', {
            type: 'submit',
            className: 'btn btn--sm btn--ghost-dark',
            text: I.t('gallery.close', lang)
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
      const rtl = document.documentElement.dir === 'rtl';
      if (ev.key === 'ArrowLeft') showAt(rtl ? idx + 1 : idx - 1);
      if (ev.key === 'ArrowRight') showAt(rtl ? idx - 1 : idx + 1);
    });
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      dialog.remove();
      if (triggerEl && triggerEl.isConnected) triggerEl.focus();
    });

    D.enableDialogLightDismiss(dialog);
    document.body.appendChild(dialog);
    await showAt(idx);
    openDialog(dialog);
  }

  /**
   * True when another website shows this page inside a frame. GitHub Pages cannot
   * send the header that forbids this, so such a frame gets only a link that opens
   * the site on its own (protects the forms from clickjacking).
   */
  function framedByOtherSite() {
    if (global.top === global.self) return false;
    try {
      return global.top.location.origin !== global.location.origin;
    } catch (_err) {
      return true;
    }
  }

  async function initPublicPage(a, b) {
    if (framedByOtherSite()) {
      document.body.replaceChildren(
        D.el('p', { style: 'padding:2rem;font-family:system-ui,sans-serif;' }, [
          D.el('a', { href: global.location.href, target: '_top', rel: 'noopener', text: 'ÇOMÜ AFRO — comu-afro ↗' })
        ])
      );
      return;
    }
    const opts = a && typeof a === 'object' ? a : { activePage: a, onRender: b };
    const settings = await Data.getSettings();

    async function render(renderOpts = {}) {
      listeners?.abort();
      listeners = new AbortController();

      const headerHost = document.getElementById('site-header-host');
      const existingDrawer = headerHost ? headerHost.querySelector('.mobile-drawer[open]') : null;
      if (existingDrawer) existingDrawer.close();
      document.documentElement.style.overflow = '';

      const lang = D.getLang();
      const c = extra[lang] || extra.en;
      const t = (k) => I.t('nav.' + k, lang);
      const e = D.el;
      D.applyDocLang(lang);

      const clubTitle = D.pickLocalized(settings.communityName, lang);
      const pageKey = opts.activePage;
      const setPageTitle = (customTitle) => {
        if (customTitle) {
          document.title = `${customTitle} — comu-afro · ${clubTitle}`;
          return;
        }
        const navLabel = pageKey && pageKey !== 'home' ? t(pageKey) : '';
        document.title = navLabel ? `${navLabel} — comu-afro · ${clubTitle}` : `comu-afro — ${clubTitle}`;
      };
      setPageTitle(opts.customTitle || '');

      const setMetaDescription = (desc) => {
        if (!desc) return;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', desc);
      };

      const brand = () =>
        e('a', { href: 'index.html', className: 'brand-mark', 'aria-label': 'comu-afro' }, [
          e('img', { src: 'assets/images/comu-afro-logo-128.webp', alt: '', width: 38, height: 38, style: 'object-fit:contain;' }),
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

      const langSwitch = (fromDrawer = false) =>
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
                render({ focusMenu: fromDrawer });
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

      // Announcements are linked only once there is at least one to read.
      const content = global.COMU_AFRO.CONTENT || {};
      const hasAnnouncements = typeof content.announcements === 'function' && content.announcements().length > 0;
      const communityItems = [['leadership', 'leadership']];
      if (hasAnnouncements) communityItems.push(['announcements', 'announcements']);

      const communityDropdown = () =>
        e('details', { className: 'nav-group' }, [
          e('summary', { text: t('community') + ' ▾' }),
          e('div', { className: 'nav-dropdown' }, communityItems.map(([k, f]) => navlink(k, f)))
        ]);

      const nav = e('nav', { className: 'site-nav', 'aria-label': t('menu') }, [
        navlink('home', 'index'),
        navlink('about', 'about'),
        navlink('events', 'events'),
        navlink('gallery', 'gallery'),
        communityItems.length > 1 ? communityDropdown() : navlink('leadership', 'leadership'),
        navlink('guide', 'student-guide'),
        navlink('contact', 'contact')
      ]);

      const drawer = e('dialog', {
        className: 'mobile-drawer',
        tabindex: '-1',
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
          e('span', { className: 'mobile-drawer__section-label', text: t('community') }),
          ...communityItems.map(([k, f]) => navlink(k, f))
        ]),
        e('div', { className: 'mobile-drawer__foot' }, [
          langSwitch(true),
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
          openDialog(drawer);
          menuBtn.setAttribute('aria-expanded', 'true');
        }
      });
      drawer.addEventListener('close', () => {
        document.documentElement.style.overflow = '';
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.returnValue = '';
        if (menuBtn.isConnected) menuBtn.focus();
      });

      D.clear(headerHost);
      headerHost.append(
        e('header', { className: 'site-header' }, [
          e('div', { className: 'container site-header__bar' }, [
            brand(),
            nav,
            e('div', { className: 'site-header__actions' }, [
              langSwitch(false),
              mobileHeaderLang(),
              e('a', { href: 'membership.html', className: 'btn btn--white btn--sm header-join', text: t('joinUs') }),
              menuBtn
            ])
          ])
        ]),
        drawer
      );
      if (renderOpts.focusMenu && menuBtn.isConnected) menuBtn.focus();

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
            pageKey === 'contact' ? null : e('div', { className: 'footer-banner' }, [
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
                  e('h3', { className: 'site-footer__heading', text: t('resources') }),
                  navlink('guide', 'student-guide'),
                  hasAnnouncements ? navlink('announcements', 'announcements') : null,
                  navlink('membership', 'membership')
                ]),
                e('div', { className: 'site-footer__contact-col' }, [
                  e('h3', { className: 'site-footer__heading', text: t('contact') }),
                  navlink('contact', 'contact'),
                  global.COMU_AFRO.ContactIcons.iconRow(settings.contact, lang, 'compact') ||
                    e('p', { text: settings.contact?.email || 'afrocomu17@gmail.com' }),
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

      if (opts.onRender) await opts.onRender(settings, { setPageTitle, setMetaDescription });

      // Content is rendered after load, so jump to a #fragment ourselves.
      const hashId = D.getHashId();
      if (hashId) {
        const target = document.getElementById(hashId);
        if (target) target.scrollIntoView();
      }
    }

    await render();
  }

  global.COMU_AFRO.PublicShell = {
    initPublicPage,
    openLightbox,
    zoomable
  };
})(window);
