// Single source of truth for business facts shown across the site.
export const SITE = {
  origin: 'https://pdc.hr',
  name: 'PDC – Professional Diamond Cutting',
  // PDC is the brand. The business is run by this sole trader (owner's details, 2026-12-07);
  // there is no PDC d.o.o.
  legalName: 'AUTOTAKSI MILE, obrt za usluge, vl. Mile Gušić',
  legalAddress: 'Josipa Jurja Strossmayera 3, 51500 Krk',
  oib: '58514309799',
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
    // Added 2026-12-07 from the owner's list of Google reviews. An empty text means a star rating without a comment.
    { name: 'Sebastian Lleshdedaj', stars: 5, text: 'Sve po dogovoru, dečki došli na vrijeme i odradili posao brzo i bez ikakvih problema. Rezanje betona vrhunski odrađeno i sve ostavljeno čisto i kako treba. Svaka čast ekipi iz PDC-a, definitivno preporučujem!' },
    { name: 'Renato Šutić', stars: 5, text: 'Profesionalno i uljudno osoblje, svaka preporuka' },
    { name: 'Lovro Skender', stars: 5, text: '' },
    { name: 'Tea Mlinarić', stars: 5, text: '' },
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
