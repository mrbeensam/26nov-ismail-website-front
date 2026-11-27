import { SITE } from './site';

// Placeholder policy text — have these reviewed and replaced with your own
// before going live.
export interface InfoPage { title: string; intro: string; sections: { heading: string; body: string }[] }

export const INFO_PAGES: Record<string, InfoPage> = {
  about: {
    title: `About ${SITE.name}`,
    intro: `${SITE.name} is a family pharmacy built on one simple idea: every customer should leave feeling looked after, not just served.`,
    sections: [
      { heading: 'What we stand for', body: 'We buy only from licensed distributors, check batch numbers and expiry dates on every pack, and never dispense a prescription medicine without a valid prescription checked by our pharmacist.' },
      { heading: 'How we help', body: `From monthly refills for elderly parents to a baby's first fever, we take the time to explain your medicines clearly. Reach us in store, by phone or on WhatsApp.` },
    ],
  },
  contact: {
    title: 'Get in Touch',
    intro: 'Questions about an order, a prescription or a product? We are just a message away.',
    sections: [
      { heading: 'Call', body: SITE.phoneDisplay },
      { heading: 'WhatsApp', body: SITE.whatsappDisplay },
      { heading: 'Email', body: SITE.email },
      { heading: 'Store address', body: SITE.address },
      { heading: 'Drug licence numbers', body: SITE.drugLicences.join('\n') },
    ],
  },
  faq: {
    title: 'Common Questions',
    intro: 'Quick answers about ordering from Ismail Medical.',
    sections: [
      { heading: 'How can I order a prescription medicine?', body: `Take a clear photo of your doctor's prescription and WhatsApp it to ${SITE.whatsappDisplay}, or call us. Our pharmacist will check it and confirm the medicines and total price with you before anything is sent out.` },
      { heading: 'How can I pay?', body: 'We currently accept Cash on Delivery.' },
      { heading: 'Do you charge for delivery?', body: `Delivery is free for orders of ₹${SITE.freeDeliveryAbove} and above. Smaller orders carry a small delivery charge.` },
      { heading: 'How do I track my order?', body: `We will call you to confirm your order. If you need an update at any time, call or WhatsApp us on ${SITE.phoneDisplay}.` },
      { heading: 'Can I order without visiting the store?', body: `Of course. Call ${SITE.phoneDisplay} or message ${SITE.whatsappDisplay} on WhatsApp and we will deliver to your home.` },
      { heading: 'How do I know the products are authentic?', body: 'Everything we sell comes from licensed distributors and manufacturers, and we check each pack before it leaves the store.' },
    ],
  },
  terms: {
    title: 'Terms of Use',
    intro: `By using the ${SITE.name} website or ordering from us, you agree to the terms below.`,
    sections: [
      { heading: 'Placing orders', body: 'Every order depends on stock and is confirmed by us before delivery. We may cancel an order if an item is out of stock or a prescription cannot be verified.' },
      { heading: 'Prescription-only medicines', body: 'As required by law, prescription-only medicines are supplied only on a valid prescription from a registered medical practitioner.' },
      { heading: 'Prices', body: 'All prices are in Indian Rupees and include applicable taxes. Prices can change without prior notice.' },
      { heading: 'Health information', body: 'Content on this website is general information only and does not replace advice from your doctor or pharmacist.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'Your health information is personal. Here is how we look after it.',
    sections: [
      { heading: 'Information we collect', body: 'Your name, phone number, delivery address, past orders and any prescriptions you send us.' },
      { heading: 'Why we use it', body: 'To prepare and deliver your orders, check prescriptions, and get in touch with you about your orders.' },
      { heading: 'Who we share it with', body: 'We never sell your information. We share only what a delivery partner needs to reach you, or what the law requires.' },
      { heading: 'Your rights', body: `To see or remove the information we hold about you, email us at ${SITE.email}.` },
    ],
  },
};
