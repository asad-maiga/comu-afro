(function (global) {
  'use strict';
  const { DOM: D, I18n: I, DataService: Data, PublicShell: S } = global.COMU_AFRO;

  async function renderGalleryPage() {
    const host = document.getElementById('main-content');
    if (!host) return;
    D.clear(host);

    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const e = D.el;
    const [albums, media] = await Promise.all([Data.getAlbums(), Data.getMedia()]);

    host.appendChild(
      e('section', { className: 'page-header' }, [
        e('div', { className: 'container' }, [
          e('span', { className: 'eyebrow', text: I.t('clubBadge', lang) }),
          e('h1', { className: 'page-header__title', text: I.t('gallery.title', lang) }),
          e('p', { className: 'page-header__lead', text: I.t('gallery.lead', lang) })
        ])
      ])
    );

    const albumCards = await Promise.all(
      albums.map(async (alb) => {
        const count = media.filter((m) => m.albumId === alb.id).length;
        const coverMedia = await Data.getMediaById(alb.coverMediaId);
        const cover = coverMedia?.src || 'assets/images/photos/tanitim-gunleri-01.webp';
        return e('article', { className: 'event-item-card event-item-card--album' }, [
          // The cover opens the album too; the title link is the one for keyboards and screen readers.
          e('a', { className: 'event-item-card__media', href: 'album.html?id=' + encodeURIComponent(alb.id), tabindex: '-1', 'aria-hidden': 'true' }, [
            D.thumbImg(cover, { alt: '', focus: coverMedia?.pos, loading: 'lazy' })
          ]),
          e('div', { className: 'event-item-card__body' }, [
            e('div', {}, [
              e('span', { className: 'tag', text: `${count} ${I.t('gallery.photosCount', lang)}` }),
              e('h2', { className: 'card-title-lg' }, [
                e('a', { href: 'album.html?id=' + encodeURIComponent(alb.id), text: pick(alb.title) })
              ]),
              e('p', { className: 'muted-text event-item-card__summary', text: pick(alb.description) })
            ]),
            e('a', { href: 'album.html?id=' + encodeURIComponent(alb.id), className: 'action-link event-item-card__more' }, [
              I.t('common.readMore', lang) + ' ',
              D.arrow('→')
            ])
          ])
        ]);
      })
    );

    host.appendChild(
      e('section', { className: 'page-body' }, [
        e('div', { className: 'container' }, [
          e('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;margin-block:0 var(--space-4);', text: I.t('gallery.albumsHeading', lang) }),
          e('div', { className: 'card-grid card-grid--albums' }, albumCards),
          e('h2', { style: 'font-family:var(--font-display);font-size:1.35rem;margin-block:0 var(--space-4);', text: I.t('gallery.allPhotosHeading', lang) }),
          e(
            'div',
            { className: 'contact-sheet' },
            media.map((item, idx) =>
              e(
                'button',
                {
                  type: 'button',
                  className: 'contact-sheet__item',
                  onClick: () => S.openLightbox(media, idx, lang)
                },
                [
                  D.thumbImg(item.src, { alt: pick(item.alt), focus: item.pos, loading: 'lazy' }),
                  e('div', { className: 'contact-sheet__meta', text: pick(item.caption) })
                ]
              )
            )
          )
        ])
      ])
    );
  }

  async function renderAlbumDetail(_settings, helpers) {
    const host = document.getElementById('main-content');
    if (!host) return;
    D.clear(host);

    const lang = D.getLang();
    const pick = (o) => D.pickLocalized(o, lang);
    const e = D.el;
    const key = D.getQueryParam('id') || D.getQueryParam('slug');
    const albums = await Data.getAlbums();
    const album = (key ? await Data.getAlbumBySlugOrId(key) : null) || albums[0];

    if (!album) {
      if (helpers) helpers.setPageTitle(I.t('gallery.title', lang));
      host.appendChild(
        e('section', { className: 'page-body' }, [
          e('div', { className: 'container--narrow' }, [
            e('div', { className: 'empty-state' }, [
              e('h1', { text: I.t('gallery.title', lang) }),
              e('a', { href: 'gallery.html', className: 'btn btn--primary', text: I.t('gallery.backToGallery', lang) })
            ])
          ])
        ])
      );
      return;
    }

    if (helpers) {
      helpers.setPageTitle(pick(album.title));
      helpers.setMetaDescription(pick(album.description));
    }

    const items = await Data.getMedia({ albumId: album.id });

    host.appendChild(
      e('section', { className: 'page-header' }, [
        e('div', { className: 'container' }, [
          e('a', { href: 'gallery.html', className: 'action-link', style: 'margin-block-end:0.8rem;' }, [
            D.arrow('←'),
            ' ' + I.t('gallery.backToGallery', lang)
          ]),
          e('h1', { className: 'page-header__title', text: pick(album.title) }),
          e('p', { className: 'page-header__lead', text: pick(album.description) })
        ])
      ])
    );

    host.appendChild(
      e('section', { className: 'page-body' }, [
        e('div', { className: 'container' }, [
          e(
            'div',
            { className: 'contact-sheet' },
            items.map((item, idx) =>
              e(
                'button',
                {
                  type: 'button',
                  className: 'contact-sheet__item',
                  onClick: () => S.openLightbox(items, idx, lang)
                },
                [
                  D.thumbImg(item.src, { alt: pick(item.alt), focus: item.pos, loading: 'lazy' }),
                  e('div', { className: 'contact-sheet__meta', text: pick(item.caption) })
                ]
              )
            )
          )
        ])
      ])
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (page === 'gallery') {
      S.initPublicPage('gallery', renderGalleryPage);
    } else {
      S.initPublicPage('gallery', renderAlbumDetail);
    }
  });
})(window);
