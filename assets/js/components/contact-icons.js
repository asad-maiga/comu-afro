(function (global) {
  'use strict';
  const { DOM: D } = global.COMU_AFRO;

  const LABELS = {
    en: { email: 'Email', instagram: 'Instagram', phone: 'Call', whatsapp: 'WhatsApp' },
    fr: { email: 'E-mail', instagram: 'Instagram', phone: 'Appeler', whatsapp: 'WhatsApp' },
    tr: { email: 'E-posta', instagram: 'Instagram', phone: 'Ara', whatsapp: 'WhatsApp' },
    ar: { email: 'البريد', instagram: 'إنستغرام', phone: 'اتصال', whatsapp: 'واتساب' },
    pt: { email: 'E-mail', instagram: 'Instagram', phone: 'Ligar', whatsapp: 'WhatsApp' }
  };

  // Stroke icons (24×24). Each entry is a list of SVG child elements.
  const ICONS = {
    email: [
      ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2.5 }],
      ['path', { d: 'M3.5 6.5 12 13l8.5-6.5' }]
    ],
    instagram: [
      ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 5 }],
      ['circle', { cx: 12, cy: 12, r: 4 }],
      ['circle', { cx: 17.4, cy: 6.6, r: 0.9, fill: 'currentColor', stroke: 'none' }]
    ],
    phone: [
      ['path', { d: 'M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5C9.6 19 5 14.4 4.5 6.2A2.5 2.5 0 0 1 5 3.5Z' }]
    ],
    whatsapp: [
      ['path', { d: 'M3.5 20.5l1.3-4.1A8.6 8.6 0 1 1 8 19.3Z' }],
      ['path', { d: 'M9 8.2c.2-.5.5-.6.9-.6h.5l1 2.1-.7.9c.5 1 1.3 1.8 2.3 2.3l.9-.7 2.1 1v.5c0 .4-.1.7-.6.9-.6.3-1.6.4-3.1-.5a8 8 0 0 1-2.8-2.8c-.9-1.5-.8-2.5-.5-3.1Z', fill: 'currentColor', stroke: 'none' }]
    ]
  };

  function svgIcon(name) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    const base = { viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
    for (const [k, v] of Object.entries(base)) svg.setAttribute(k, String(v));
    for (const [tag, attrs] of ICONS[name]) {
      const node = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      svg.appendChild(node);
    }
    return svg;
  }

  function channels(contact) {
    const c = contact || {};
    const digits = (n) => String(n || '').replace(/[^\d+]/g, '');
    const list = [];
    if (c.email) list.push({ key: 'email', href: 'mailto:' + c.email, value: c.email });
    if (c.whatsapp) list.push({ key: 'whatsapp', href: 'https://wa.me/' + digits(c.whatsapp).replace('+', ''), value: c.whatsapp, external: true });
    if (c.phone) list.push({ key: 'phone', href: 'tel:' + digits(c.phone), value: c.phone });
    if (c.instagram) list.push({ key: 'instagram', href: 'https://www.instagram.com/' + encodeURIComponent(c.instagram) + '/', value: '@' + c.instagram, external: true });
    return list;
  }

  /**
   * Row of round icon buttons. variant 'labeled' shows a short caption under each icon;
   * 'compact' (footer) shows icons only. Every button has an accessible name and a tooltip.
   */
  function iconRow(contact, lang, variant = 'labeled') {
    const L = LABELS[lang] || LABELS.en;
    const items = channels(contact);
    if (!items.length) return null;
    return D.el(
      'ul',
      { className: 'contact-icons contact-icons--' + variant },
      items.map((it) =>
        D.el('li', {}, [
          D.el(
            'a',
            {
              href: it.href,
              className: 'contact-icon contact-icon--' + it.key,
              title: L[it.key] + ' · ' + it.value,
              'aria-label': L[it.key] + ': ' + it.value,
              target: it.external ? '_blank' : null,
              rel: it.external ? 'noopener noreferrer' : null
            },
            [
              D.el('span', { className: 'contact-icon__circle' }, [svgIcon(it.key)]),
              variant === 'labeled' ? D.el('span', { className: 'contact-icon__label', text: L[it.key] }) : null
            ]
          )
        ])
      )
    );
  }

  global.COMU_AFRO.ContactIcons = { iconRow, channels };
})(window);
