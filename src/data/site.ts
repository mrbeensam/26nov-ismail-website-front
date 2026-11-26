// Store details shown across the site.
// TODO before going live: every value marked PLACEHOLDER must be replaced with the real one.
export const SITE = {
  name: 'Ismail Medical',
  fullName: 'Ismail Medical',
  tagline: 'Pharmacy & Wellness',

  // PLACEHOLDER — contact number not set yet. Replace all four phone/WhatsApp values together.
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+910000000000',
  whatsappDisplay: '+91 XXXXX XXXXX',
  // country code + number, digits only
  whatsappNumber: '910000000000',

  email: 'hello@ismailmedical.in',               // PLACEHOLDER
  address: 'Ismail Medical, Your Street, Your City – 000000', // PLACEHOLDER
  supportHours: '9:00 AM – 10:00 PM',            // PLACEHOLDER — confirm real timings
  freeDeliveryAbove: 499,
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    x: 'https://x.com/',
  },
};

export const whatsappLink = (text = `Hello ${SITE.name}, I'd like to order some medicines.`) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
