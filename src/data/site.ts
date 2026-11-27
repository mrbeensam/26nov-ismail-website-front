// Store details shown across the site.
// TODO before going live: every value marked PLACEHOLDER must be replaced with the real one.
export const SITE = {
  name: 'Ismail Medical',
  fullName: 'Ismail Medical Stores',
  tagline: 'Pharmacy & Wellness',

  // Phone and WhatsApp use the same number. Update all four values together.
  phoneDisplay: '+91 97734 46896',
  phoneHref: 'tel:+919773446896',
  whatsappDisplay: '+91 97734 46896',
  // country code + number, digits only
  whatsappNumber: '919773446896',

  email: 'hello@ismailmedical.in',               // PLACEHOLDER
  address: 'G/BMR/1, Shop No. 1, G-Sector, Cheeta Camp, Trombay, Mumbai – 400088',
  // Drug licence numbers as printed on the store stamp
  drugLicences: ['20-MH-MZ3-149205', '21-MH-MZ3-149206', '20C-MH-MZ3-149207'],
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
