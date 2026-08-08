import { whatsappUrl, fillTemplate, BOOKING_TEMPLATE, CONSULT_TEMPLATE } from './whatsapp';

const DEFAULT_BUTTONS = [
  {
    labelKey: 'guides.bookOnWhatsApp',
    type: 'whatsapp',
    message: BOOKING_TEMPLATE,
    icon: 'whatsapp',
    color: 'whatsapp',
  },
  {
    labelKey: 'guides.consultOnWhatsApp',
    type: 'whatsapp',
    message: CONSULT_TEMPLATE,
    icon: 'whatsapp',
    color: 'accent',
  },
  {
    labelKey: 'guides.call',
    type: 'call',
    icon: 'phone',
    color: 'outline',
  },
];

export function resolveButton(button, guide) {
  const b = button || {};
  if (b.enabled === false) return null;

  if (b.type === 'whatsapp') {
    if (!guide.whatsapp) return null;
    return {
      id: b.id || 'whatsapp',
      label: b.label || null,
      labelKey: b.label ? null : 'guides.whatsapp',
      href: whatsappUrl(guide.whatsapp, fillTemplate(b.message, guide.name)),
      icon: b.icon || 'whatsapp',
      color: b.color || 'whatsapp',
      external: true,
    };
  }

  if (b.type === 'call') {
    if (!guide.phone) return null;
    return {
      id: b.id || 'call',
      label: b.label || null,
      labelKey: b.label ? null : 'guides.call',
      href: `tel:${guide.phone}`,
      icon: b.icon || 'phone',
      color: b.color || 'outline',
      external: false,
    };
  }

  if (b.type === 'custom') {
    if (!b.href) return null;
    return {
      id: b.id || 'custom',
      label: b.label || 'Custom',
      labelKey: null,
      href: b.href,
      icon: b.icon || 'globe',
      color: b.color || 'primary',
      external: true,
    };
  }

  return null;
}

export function getEffectiveButtons(guide) {
  const configured = Array.isArray(guide?.buttons) && guide.buttons.length > 0;
  const source = configured ? guide.buttons : DEFAULT_BUTTONS;
  return source.map((b) => resolveButton(b, guide)).filter(Boolean);
}
