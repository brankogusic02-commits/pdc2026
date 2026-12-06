import type { Language } from '../i18n/translations';

// Homepage copy. Facts only: every number here is also stated on the
// equipment pages (WS 482 HF 430 mm, DD 250-E / DD 150-U, max Ø 160 mm, QES 40 67 dB).

const hr = {
  nav: { services: 'Usluge', contractors: 'Za izvođače', gallery: 'Oprema', contact: 'Kontakt', call: 'Nazovite' },
  hero: {
    kicker: 'Dijamantno rezanje · bušenje · brušenje betona',
    titleA: 'Dijamantno rezanje, bušenje',
    titleB: 'i brušenje betona',
    lead:
      'Otvori za vrata i prozore, rupe za napu i instalacije, brušeni i polirani betonski podovi. Dijamantnim alatom, bez udaraca u konstrukciju i bez oblaka prašine po stanu. Rijeka, Opatija, Krk i cijeli Kvarner.',
    call: 'Nazovite',
    whatsapp: 'Pošaljite fotografiju na WhatsApp',
    note: 'Besplatna procjena · odgovor isti radni dan',
  },
  facts: [
    { value: '430', unit: 'mm', label: 'najveća dubina reza zidnom pilom' },
    { value: 'Ø 160', unit: 'mm', label: 'najveći promjer dijamantnog bušenja' },
    { value: '24–48', unit: 'h', label: 'izlazak na teren za hitne radove' },
    { value: '15+', unit: 'god.', label: 'iskustva s armiranim betonom' },
  ],
  services: {
    num: '01',
    title: 'Što radimo',
    lead: 'Svaka usluga ima svoju stranicu s detaljima, primjerima i čestim pitanjima.',
    more: 'Detalji',
    items: [
      { slug: 'rezanje-betona-rijeka', name: 'Rezanje betona', use: 'Zidovi, ploče i podovi. Otvori za vrata, prozore i prolaze.', spec: 'do 430 mm' },
      { slug: 'busenje-betona-rijeka', name: 'Bušenje betona', use: 'Rupe za napu, klimu, odvod, struju i vodu.', spec: 'Ø 32–160 mm' },
      { slug: 'dijamantno-busenje-rijeka', name: 'Dijamantno bušenje armiranog betona', use: 'Ventilacija, kanalizacija i prolazi kroz debeli armirani beton.', spec: 'do Ø 160 mm' },
      { slug: 'izrada-otvora-rijeka', name: 'Izrada otvora', use: 'Novi otvor u nosivom zidu ili ploči, rezan na mjeru i izvađen u blokovima.', spec: 'po projektu' },
      { slug: 'selektivno-rusenje-rijeka', name: 'Selektivno rušenje', use: 'Uklanjanje dijela konstrukcije bez štete na onome što ostaje.', spec: 'bez udaraca' },
      { slug: 'brusenje-i-poliranje-betona-rijeka', name: 'Brušenje i poliranje betona', use: 'Izravnavanje, priprema za epoksid i mikrocement, polirani beton.', spec: 'polirani beton' },
    ],
    cities: 'Brušenje i poliranje i u:',
  },
  process: {
    num: '03',
    title: 'Kako to ide',
    steps: [
      { t: 'Pošaljite fotografiju', d: 'Slikajte zid, ploču ili pod i napišite približne mjere. WhatsApp, e-mail ili obrazac ispod.' },
      { t: 'Procjena i ponuda', d: 'Javljamo se isti radni dan. Kad treba, dođemo izmjeriti na licu mjesta, bez naplate.' },
      { t: 'Rezanje, bušenje ili brušenje', d: 'Dijamantni alat s hlađenjem i usisom. Bez čekića, bez vibracija u konstrukciji i bez oblaka prašine po prostoru.' },
      { t: 'Čišćenje i predaja', d: 'Odnosimo izrezane blokove i otpad. Predajemo čist prostor, a brušeni pod spreman za korištenje.' },
    ],
  },
  equipment: {
    num: '04',
    title: 'Oprema',
    lead: 'Radimo vlastitim strojevima. Kad na gradilištu nema struje, donosimo i agregat.',
    items: [
      { name: 'Husqvarna WS 482 HF', role: 'Zidna pila', spec: 'rez do 430 mm', href: '/partners/husqvarna' },
      { name: 'Hilti DD 250-E / DD 150-U', role: 'Dijamantno bušenje', spec: 'krune do Ø 160 mm', href: '/partners/hilti' },
      { name: 'Husqvarna PG 5', role: 'Planetarna brusilica', spec: 'uz industrijski usisavač', href: '/usluge/brusenje-i-poliranje-betona-rijeka' },
      { name: 'Atlas Copco QES 40', role: 'Tihi agregat', spec: '40 kVA', href: '/partners/atlas-copco' },
    ],
  },
  contractors: {
    num: '05',
    title: 'Za izvođače i investitore',
    lead: 'Radimo kao specijalistički kooperant na gradilištima: rezanje po projektu, koordinacija s nadzorom, rad u fazama i izvan radnog vremena kad treba.',
    more: 'Otvori',
  },
  area: {
    num: '06',
    title: 'Gdje radimo',
    lead: 'Sjedište je u Viškovu, pa smo u Rijeci i okolici najbrže. Za veće projekte dolazimo bilo gdje u Hrvatskoj.',
    places: ['Rijeka', 'Viškovo', 'Kastav', 'Opatija', 'Matulji', 'Kostrena', 'Bakar', 'Crikvenica', 'Novi Vinodolski', 'Krk', 'Gorski kotar', 'Istra'],
  },
  faq: { num: '07', title: 'Česta pitanja' },
  contact: {
    num: '08',
    title: 'Pošaljite upit',
    lead: 'Najbrže je telefonom ili WhatsAppom. Ako vam je lakše pisati, ispunite obrazac i javit ćemo se isti radni dan.',
    phone: 'Telefon',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    address: 'Adresa',
    hours: 'Radno vrijeme',
    hoursValue: 'Pon–Pet 07–17 h, hitni radovi i izvan radnog vremena po dogovoru',
  },
  form: {
    name: 'Ime i prezime',
    phone: 'Telefon',
    email: 'E-mail',
    location: 'Mjesto radova',
    service: 'Što treba',
    serviceOptions: ['Rezanje betona', 'Bušenje rupa', 'Izrada otvora', 'Brušenje / poliranje', 'Nešto drugo'],
    message: 'Opis posla (debljina zida, mjere, kat...)',
    messageGrinding: 'Opis posla (kvadratura, stanje poda, željeni izgled...)',
    servicePick: 'Odaberite…',
    photo: 'Fotografija (nije obavezno)',
    submit: 'Pošalji upit',
    sending: 'Šaljem…',
    ok: 'Hvala! Upit je stigao, javit ćemo se danas ili prvi sljedeći radni dan.',
    err: 'Slanje nije uspjelo. Nazovite nas na',
    privacy: 'Podatke koristimo samo za odgovor na ovaj upit.',
  },
  footer: { services: 'Usluge', contractors: 'Za izvođače', company: 'PDC', rights: 'Sva prava pridržana.' },
};

type HomeCopy = typeof hr;

const en: HomeCopy = {
  nav: { services: 'Services', contractors: 'Contractors', gallery: 'Equipment', contact: 'Contact', call: 'Call' },
  hero: {
    kicker: 'Diamond cutting · core drilling · concrete grinding',
    titleA: 'Diamond concrete cutting,',
    titleB: 'drilling and grinding',
    lead:
      'Openings for doors and windows, holes for extractor hoods and services, ground and polished concrete floors. Diamond tools, no impact on the structure, no dust cloud in your home. Rijeka, Opatija, Krk and all of Kvarner.',
    call: 'Call',
    whatsapp: 'Send a photo on WhatsApp',
    note: 'Free estimate · same-day reply',
  },
  facts: [
    { value: '430', unit: 'mm', label: 'max. wall saw cutting depth' },
    { value: 'Ø 160', unit: 'mm', label: 'largest core drilling diameter' },
    { value: '24–48', unit: 'h', label: 'on site for urgent jobs' },
    { value: '15+', unit: 'yrs', label: 'working with reinforced concrete' },
  ],
  services: {
    num: '01',
    title: 'What we do',
    lead: 'Each service has its own page with details, examples and common questions.',
    more: 'Details',
    items: [
      { slug: 'rezanje-betona-rijeka', name: 'Concrete cutting', use: 'Walls, slabs and floors. Openings for doors, windows and passages.', spec: 'up to 430 mm' },
      { slug: 'busenje-betona-rijeka', name: 'Concrete drilling', use: 'Holes for hoods, AC, drains, power and water.', spec: 'Ø 32–160 mm' },
      { slug: 'dijamantno-busenje-rijeka', name: 'Core drilling in reinforced concrete', use: 'Ventilation, sewage and passages through thick reinforced concrete.', spec: 'up to Ø 160 mm' },
      { slug: 'izrada-otvora-rijeka', name: 'Openings', use: 'A new opening in a load-bearing wall or slab, cut to size and lifted out in blocks.', spec: 'to drawings' },
      { slug: 'selektivno-rusenje-rijeka', name: 'Selective demolition', use: 'Removing part of a structure without harming what stays.', spec: 'no impact' },
      { slug: 'brusenje-i-poliranje-betona-rijeka', name: 'Concrete grinding & polishing', use: 'Levelling, prep for epoxy and microcement, polished concrete.', spec: 'dust-free' },
    ],
    cities: 'Grinding & polishing also in:',
  },
  process: {
    num: '03',
    title: 'How it works',
    steps: [
      { t: 'Send a photo', d: 'Snap the wall, slab or floor and add rough dimensions. WhatsApp, e-mail or the form below.' },
      { t: 'Estimate and quote', d: 'We reply the same day. If needed we measure on site, free of charge.' },
      { t: 'Cut, drill or grind', d: 'Diamond tools with cooling and extraction. No hammering, no vibration in the structure, no dust in the room.' },
      { t: 'Clean-up and handover', d: 'We take away cut blocks and waste and hand over a clean space, or a ground floor ready to use.' },
    ],
  },
  equipment: {
    num: '04',
    title: 'Equipment',
    lead: 'We work with our own machines. Where there is no power on site, we bring a generator.',
    items: [
      { name: 'Husqvarna WS 482 HF', role: 'Wall saw', spec: 'cuts up to 430 mm', href: '/partners/husqvarna' },
      { name: 'Hilti DD 250-E / DD 150-U', role: 'Core drilling', spec: 'bits up to Ø 160 mm', href: '/partners/hilti' },
      { name: 'Husqvarna PG 5', role: 'Planetary grinder', spec: 'with industrial vacuum', href: '/usluge/brusenje-i-poliranje-betona-rijeka' },
      { name: 'Atlas Copco QES 40', role: 'Silent generator', spec: '40 kVA', href: '/partners/atlas-copco' },
    ],
  },
  contractors: {
    num: '05',
    title: 'For contractors and developers',
    lead: 'We work as a specialist subcontractor: cutting to drawings, coordination with supervision, phased work and off-hours when needed.',
    more: 'Open',
  },
  area: {
    num: '06',
    title: 'Where we work',
    lead: 'We are based in Viškovo, so Rijeka and surroundings are fastest. For larger projects we travel anywhere in Croatia.',
    places: hr.area.places,
  },
  faq: { num: '07', title: 'Common questions' },
  contact: {
    num: '08',
    title: 'Send an enquiry',
    lead: 'Phone or WhatsApp is fastest. If you prefer writing, fill in the form and we will reply the same working day.',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    address: 'Address',
    hours: 'Hours',
    hoursValue: 'Mon–Fri 07–17, urgent jobs outside hours',
  },
  form: {
    name: 'Name',
    phone: 'Phone',
    email: 'E-mail',
    location: 'Job location',
    service: 'What you need',
    serviceOptions: ['Concrete cutting', 'Drilling holes', 'New opening', 'Grinding / polishing', 'Something else'],
    message: 'Describe the job (wall thickness, size, floor...)',
    messageGrinding: 'Describe the job (floor area, condition, desired look...)',
    servicePick: 'Choose…',
    photo: 'Photo (optional)',
    submit: 'Send enquiry',
    sending: 'Sending…',
    ok: 'Thank you! We received your enquiry and will reply today or the next working day.',
    err: 'Sending failed. Please call us on',
    privacy: 'We only use your details to answer this enquiry.',
  },
  footer: { services: 'Services', contractors: 'Contractors', company: 'PDC', rights: 'All rights reserved.' },
};

const de: HomeCopy = {
  ...en,
  nav: { services: 'Leistungen', contractors: 'Für Bauunternehmen', gallery: 'Ausrüstung', contact: 'Kontakt', call: 'Anrufen' },
  hero: {
    kicker: 'Diamantschneiden · Kernbohrung · Betonschleifen',
    titleA: 'Diamant-Betonschneiden,',
    titleB: 'Kernbohren und Schleifen',
    lead:
      'Öffnungen für Türen und Fenster, Bohrungen für Dunstabzug und Leitungen, geschliffene und polierte Betonböden. Mit Diamantwerkzeug, ohne Schläge in die Konstruktion und ohne Staub in der Wohnung. Rijeka, Opatija, Krk und die ganze Kvarner-Bucht.',
    call: 'Anrufen',
    whatsapp: 'Foto per WhatsApp senden',
    note: 'Kostenlose Einschätzung · Antwort am selben Tag',
  },
  facts: [
    { value: '430', unit: 'mm', label: 'max. Schnitttiefe der Wandsäge' },
    { value: 'Ø 160', unit: 'mm', label: 'größter Kernbohrdurchmesser' },
    { value: '24–48', unit: 'h', label: 'vor Ort bei dringenden Aufträgen' },
    { value: '15+', unit: 'J.', label: 'Erfahrung mit Stahlbeton' },
  ],
  services: {
    ...en.services,
    title: 'Leistungen',
    lead: 'Jede Leistung hat eine eigene Seite mit Details, Beispielen und häufigen Fragen.',
    more: 'Details',
    items: [
      { slug: 'rezanje-betona-rijeka', name: 'Betonschneiden', use: 'Wände, Decken und Böden. Öffnungen für Türen, Fenster und Durchgänge.', spec: 'bis 430 mm' },
      { slug: 'busenje-betona-rijeka', name: 'Betonbohren', use: 'Bohrungen für Dunstabzug, Klima, Abfluss, Strom und Wasser.', spec: 'Ø 32–160 mm' },
      { slug: 'dijamantno-busenje-rijeka', name: 'Kernbohrung in Stahlbeton', use: 'Lüftung, Kanal und Durchbrüche durch dicken Stahlbeton.', spec: 'bis Ø 160 mm' },
      { slug: 'izrada-otvora-rijeka', name: 'Wandöffnungen', use: 'Neue Öffnung in tragender Wand oder Decke, maßgenau geschnitten und in Blöcken entfernt.', spec: 'nach Plan' },
      { slug: 'selektivno-rusenje-rijeka', name: 'Selektiver Rückbau', use: 'Teile der Konstruktion entfernen, ohne den Rest zu beschädigen.', spec: 'erschütterungsfrei' },
      { slug: 'brusenje-i-poliranje-betona-rijeka', name: 'Betonschleifen & Polieren', use: 'Nivellieren, Vorbereitung für Epoxid und Mikrozement, polierter Beton.', spec: 'staubfrei' },
    ],
    cities: 'Schleifen & Polieren auch in:',
  },
  process: {
    num: '03',
    title: 'Ablauf',
    steps: [
      { t: 'Foto senden', d: 'Wand, Decke oder Boden fotografieren und ungefähre Maße angeben. WhatsApp, E-Mail oder Formular.' },
      { t: 'Einschätzung und Angebot', d: 'Antwort am selben Tag. Bei Bedarf messen wir kostenlos vor Ort.' },
      { t: 'Schneiden, Bohren oder Schleifen', d: 'Diamantwerkzeug mit Kühlung und Absaugung. Kein Stemmen, keine Erschütterung, kein Staub.' },
      { t: 'Reinigung und Übergabe', d: 'Wir entfernen Blöcke und Abfall und übergeben einen sauberen Raum oder einen fertig geschliffenen Boden.' },
    ],
  },
  equipment: { ...en.equipment, title: 'Ausrüstung', lead: 'Wir arbeiten mit eigenen Maschinen. Ohne Strom auf der Baustelle bringen wir einen Generator mit.' },
  contractors: { ...en.contractors, title: 'Für Bauunternehmen und Investoren', lead: 'Wir arbeiten als spezialisierter Subunternehmer: Schneiden nach Plan, Abstimmung mit der Bauleitung, Arbeit in Phasen und außerhalb der Arbeitszeit.' },
  area: { ...en.area, title: 'Einsatzgebiet', lead: 'Unser Sitz ist in Viškovo, daher sind wir in Rijeka und Umgebung am schnellsten. Größere Projekte in ganz Kroatien.' },
  faq: { num: '07', title: 'Häufige Fragen' },
  contact: { ...en.contact, title: 'Anfrage senden', lead: 'Am schnellsten per Telefon oder WhatsApp. Oder füllen Sie das Formular aus, wir antworten am selben Arbeitstag.', phone: 'Telefon', email: 'E-Mail', address: 'Adresse', hours: 'Arbeitszeit', hoursValue: 'Mo–Fr 07–17 Uhr, dringende Fälle auch außerhalb' },
  form: { ...en.form, name: 'Name', phone: 'Telefon', email: 'E-Mail', location: 'Ort der Arbeiten', service: 'Was wird benötigt', serviceOptions: ['Betonschneiden', 'Bohrungen', 'Neue Öffnung', 'Schleifen / Polieren', 'Etwas anderes'], message: 'Beschreibung (Wandstärke, Maße, Stockwerk...)', messageGrinding: 'Beschreibung (Fläche, Zustand des Bodens, gewünschte Optik...)', servicePick: 'Bitte wählen…', photo: 'Foto (optional)', submit: 'Anfrage senden', sending: 'Wird gesendet…', ok: 'Danke! Ihre Anfrage ist angekommen, wir melden uns heute oder am nächsten Arbeitstag.', err: 'Senden fehlgeschlagen. Rufen Sie uns an:', privacy: 'Ihre Daten nutzen wir nur zur Beantwortung dieser Anfrage.' },
  footer: { services: 'Leistungen', contractors: 'Für Bauunternehmen', company: 'PDC', rights: 'Alle Rechte vorbehalten.' },
};

export const homeCopy: Record<Language, HomeCopy> = { hr, en, de };
export type { HomeCopy };
