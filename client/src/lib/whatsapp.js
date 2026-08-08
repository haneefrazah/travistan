export function whatsappUrl(whatsapp, text) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}

export function bookingMessage(name) {
  return `Hi ${name}, I found you on Travistan and would like to book your guide services for my trip to Northern Pakistan. Can you share your availability?`;
}

export function consultMessage(name) {
  return `Hi ${name}, I found you on Travistan and would like to plan my trip to Northern Pakistan. Could you help me with an itinerary and budget? My travel dates and preferences are below.`;
}

export function fillTemplate(template, name) {
  return (template || '').replace(/\{name\}/g, name);
}

export const BOOKING_TEMPLATE = bookingMessage('{name}');
export const CONSULT_TEMPLATE = consultMessage('{name}');
