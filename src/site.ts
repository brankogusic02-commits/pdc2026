// Single source of truth for business facts shown across the site.
export const SITE = {
  origin: 'https://pdc.hr',
  name: 'PDC – Professional Diamond Cutting',
  legalName: 'PDC d.o.o.',
  phone: '+385919451637',
  phoneDisplay: '+385 91 945 1637',
  email: 'info@pdc.hr',
  whatsapp: 'https://wa.me/385919451637',
  contactPerson: 'Branko Gušić',
  // Google Business Profile (reviews), link sent by the owner.
  googleReviews: 'https://share.google/YoymM3DvZFUOXnwY3',
  // Quoted word for word from the Google Business Profile (screenshots from the owner, 2026-12-06).
  reviews: [
    { name: 'Zoran Jurić', stars: 5, text: 'Velika preporuka za PDC! Branko je odradio sjajan posao s brušenjem betona vidi se iskustvo, pedantnost i posvećenost detaljima. Jako sam zadovoljan krajnjim rezultatom dvorišta!' },
    { name: 'Franz Art', stars: 5, text: 'Super usluga,jako sam zadovoljan. Radovi su prošli odlično! Korektni i dragi ljudi. Preporuke!!!!' },
  ],
  address: {
    street: 'Lučinići 19, Marinići',
    city: 'Viškovo',
    zip: '51216',
    country: 'HR',
  },
  geo: { lat: 45.3271, lng: 14.4422 },
  hours: 'Pon–Pet 07–17 h',
} as const;

// Google Ads conversion actions. Paste the "send_to" value from
// Google Ads > Goals > Conversions > (action) > Tag setup, e.g.
// 'AW-11553437567/AbCdEfGhIj'. Empty string = only the GA4 event is sent,
// which can be imported into Google Ads as a conversion instead.
export const ADS_CONVERSIONS = {
  call: '',
  whatsapp: '',
  email: '',
  lead: '',
} as const;
