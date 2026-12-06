import type { Language } from '../i18n/translations';

// Concrete grinding & polishing: homepage feature section and finish options.
// Own wording; no third-party brand names or test figures.

const hr = {
  num: '02',
  kicker: 'Brušenje i poliranje betona',
  title: 'Beton koji je već tu, samo bolji',
  lead:
    'Umjesto da na beton lijepite slabiji sloj, mi ga brusimo. Planetarnom brusilicom skidamo slabu cementnu površinu i otkrivamo zrno kamena ispod nje. Rezultat je ravan, tvrd pod koji se lako čisti i ne praši. Radimo suho, uz industrijski usisavač, bez blata i bez prašine po prostoru.',
  benefitsTitle: 'Zašto brušeni beton',
  benefits: [
    { t: 'Tvrđi od bilo kakve obloge', d: 'Beton je većinom kamen i pijesak. Brušenjem otkrivamo upravo taj kameni dio, pa pod podnosi viličare, vozila i godine prometa.' },
    { t: 'Ne praši se', d: 'Zatvorena, zbijena površina ne otpušta cementnu prašinu. Bolje za skladište, radionicu i dom.' },
    { t: 'Jednostavno održavanje', d: 'Dovoljni su voda i strojno ili ručno pranje. Nema voska, laka ni premaza koji se ljušte.' },
    { t: 'Ravno i bez vibracija', d: 'Brušenjem izravnavamo neravnine, pa se viličari i kolica kreću mirnije, a regali stoje ravno.' },
    { t: 'Novi ili stari pod', d: 'Novi beton možemo brusiti već nekoliko dana nakon lijevanja. Stari pod oslobodimo obloga, ljepila i boje pa ga obnovimo.' },
    { t: 'Može se obnoviti', d: 'Kad se nakon godina pojavi patina, pod se ponovno ispolira do prvotnog sjaja, bez rušenja i novih slojeva.' },
  ],
  finishTitle: 'Odaberite izgled poda',
  finishLead: 'Izgled određuju dvije stvari: koliko duboko brusimo (koliko se kamenog zrna vidi) i koliko poliramo (koliki je sjaj). Pokažemo vam uzorke prije početka.',
  finishes: [
    { name: 'Mat, plitko brušenje', aggregate: 1, gloss: 1, d: 'Ujednačena, gotovo bez vidljivog zrna. Garaže, radionice, podloga za epoksid ili mikrocement.' },
    { name: 'Satenski sjaj', aggregate: 2, gloss: 2, d: 'Djelomično vidljivo zrno, blagi sjaj. Trgovine, uredi, stambeni prostori.' },
    { name: 'Visoki sjaj, plitko', aggregate: 1, gloss: 3, d: 'Sjajan pod s malo zrna. Za podove koji su već ravni.' },
    { name: 'Visoki sjaj, duboko', aggregate: 3, gloss: 3, d: 'Puno vidljivog kamena i visoki sjaj. Najotporniji i najdojmljiviji izgled.' },
  ],
  aggregateLabel: 'Zrno',
  glossLabel: 'Sjaj',
  stepsTitle: 'Kako brusimo pod',
  steps: [
    { t: 'Priprema', d: 'Uklanjamo stare obloge, ljepilo i boju, popravljamo pukotine i rupe.' },
    { t: 'Grubo brušenje', d: 'Metalnim dijamantnim alatima izravnavamo pod i otvaramo zrno do odabrane dubine.' },
    { t: 'Učvršćivanje', d: 'Impregnacijom stvrdnjavamo površinski sloj betona i zatvaramo pore.' },
    { t: 'Fino brušenje i poliranje', d: 'Sve finijim alatima dovodimo pod do željenog sjaja.' },
    { t: 'Zaštita i predaja', d: 'Nanosimo zaštitu od mrlja i predajemo čist pod spreman za korištenje.' },
  ],
  usesTitle: 'Gdje se koristi',
  uses: ['Garaže i parkirališta', 'Skladišta i hale', 'Radionice i servisi', 'Trgovine i saloni', 'Uredi i restorani', 'Kuće i stanovi', 'Terase pod krovom', 'Priprema za epoksid i mikrocement'],
  cta: 'Detalji i cijene brušenja',
  ctaCall: 'Pitajte za vaš pod',
};

type GrindingCopy = typeof hr;

const en: GrindingCopy = {
  num: '02',
  kicker: 'Concrete grinding & polishing',
  title: 'The concrete you already have, made better',
  lead:
    'Instead of covering concrete with a weaker layer, we grind it. A planetary grinder removes the weak cement skin and exposes the stone aggregate underneath. The result is a level, hard floor that is easy to clean and does not dust. We work dry with an industrial vacuum: no slurry, no dust in the room.',
  benefitsTitle: 'Why ground concrete',
  benefits: [
    { t: 'Harder than any covering', d: 'Concrete is mostly stone and sand. Grinding exposes that stone, so the floor handles forklifts, vehicles and years of traffic.' },
    { t: 'No dusting', d: 'A closed, dense surface stops releasing cement dust. Better for warehouses, workshops and homes.' },
    { t: 'Easy upkeep', d: 'Water and a scrubber or mop are enough. No wax, varnish or coatings that peel.' },
    { t: 'Level and smooth', d: 'Grinding removes unevenness, so forklifts and trolleys run smoother and racking stands straight.' },
    { t: 'New or old floor', d: 'New concrete can be ground a few days after pouring. Old floors are stripped of coverings, glue and paint, then renewed.' },
    { t: 'Renewable', d: 'When a patina appears after years, the floor can be re-polished to its original shine, with no demolition and no new layers.' },
  ],
  finishTitle: 'Choose the look',
  finishLead: 'Two things set the look: how deep we grind (how much stone shows) and how far we polish (how much shine). We show you samples before we start.',
  finishes: [
    { name: 'Matt, shallow grind', aggregate: 1, gloss: 1, d: 'Even, almost no visible aggregate. Garages, workshops, base for epoxy or microcement.' },
    { name: 'Satin', aggregate: 2, gloss: 2, d: 'Some visible aggregate, soft sheen. Shops, offices, homes.' },
    { name: 'High gloss, shallow', aggregate: 1, gloss: 3, d: 'Glossy floor with little aggregate. For floors that are already level.' },
    { name: 'High gloss, deep', aggregate: 3, gloss: 3, d: 'Lots of exposed stone and high shine. The toughest and most striking finish.' },
  ],
  aggregateLabel: 'Stone',
  glossLabel: 'Shine',
  stepsTitle: 'How we grind a floor',
  steps: [
    { t: 'Preparation', d: 'We remove old coverings, glue and paint and repair cracks and holes.' },
    { t: 'Coarse grinding', d: 'Metal-bond diamond tools level the floor and open the aggregate to the chosen depth.' },
    { t: 'Densifying', d: 'An impregnating hardener strengthens the top layer and closes the pores.' },
    { t: 'Fine grinding and polishing', d: 'Ever finer tools bring the floor to the desired shine.' },
    { t: 'Protection and handover', d: 'We apply stain protection and hand over a clean floor ready to use.' },
  ],
  usesTitle: 'Where it works',
  uses: ['Garages and car parks', 'Warehouses and halls', 'Workshops', 'Shops and showrooms', 'Offices and restaurants', 'Houses and apartments', 'Covered terraces', 'Prep for epoxy and microcement'],
  cta: 'Grinding details and pricing',
  ctaCall: 'Ask about your floor',
};

const de: GrindingCopy = {
  ...en,
  kicker: 'Betonschleifen & Polieren',
  title: 'Ihr Beton, nur besser',
  lead:
    'Statt Beton mit einer schwächeren Schicht zu bedecken, schleifen wir ihn. Eine Planetenschleifmaschine entfernt die schwache Zementhaut und legt das Gesteinskorn darunter frei. Das Ergebnis ist ein ebener, harter Boden, der leicht zu reinigen ist und nicht staubt. Wir arbeiten trocken mit Industriesauger: kein Schlamm, kein Staub im Raum.',
  benefitsTitle: 'Warum geschliffener Beton',
  benefits: [
    { t: 'Härter als jeder Belag', d: 'Beton besteht größtenteils aus Stein und Sand. Schleifen legt diesen Stein frei, der Boden hält Stapler, Fahrzeuge und jahrelangen Verkehr aus.' },
    { t: 'Staubt nicht', d: 'Eine geschlossene, dichte Oberfläche gibt keinen Zementstaub mehr ab.' },
    { t: 'Einfache Pflege', d: 'Wasser und Scheuersaugmaschine oder Mopp genügen. Kein Wachs, kein Lack, nichts blättert ab.' },
    { t: 'Eben und ruhig', d: 'Schleifen beseitigt Unebenheiten, Stapler und Wagen laufen ruhiger.' },
    { t: 'Neu oder alt', d: 'Neuer Beton kann wenige Tage nach dem Gießen geschliffen werden. Alte Böden werden von Belägen, Kleber und Farbe befreit und erneuert.' },
    { t: 'Erneuerbar', d: 'Bildet sich nach Jahren eine Patina, wird der Boden wieder auf Hochglanz poliert – ohne Abbruch und neue Schichten.' },
  ],
  finishTitle: 'Wählen Sie die Optik',
  finishLead: 'Zwei Dinge bestimmen die Optik: wie tief wir schleifen (wie viel Stein sichtbar ist) und wie weit wir polieren (wie viel Glanz). Wir zeigen Ihnen vorher Muster.',
  finishes: [
    { name: 'Matt, flach geschliffen', aggregate: 1, gloss: 1, d: 'Gleichmäßig, kaum sichtbares Korn. Garagen, Werkstätten, Untergrund für Epoxid oder Mikrozement.' },
    { name: 'Seidenglanz', aggregate: 2, gloss: 2, d: 'Teilweise sichtbares Korn, sanfter Glanz. Geschäfte, Büros, Wohnungen.' },
    { name: 'Hochglanz, flach', aggregate: 1, gloss: 3, d: 'Glänzender Boden mit wenig Korn. Für bereits ebene Böden.' },
    { name: 'Hochglanz, tief', aggregate: 3, gloss: 3, d: 'Viel sichtbarer Stein und hoher Glanz. Die robusteste und eindrucksvollste Variante.' },
  ],
  aggregateLabel: 'Korn',
  glossLabel: 'Glanz',
  stepsTitle: 'So schleifen wir einen Boden',
  steps: [
    { t: 'Vorbereitung', d: 'Alte Beläge, Kleber und Farbe entfernen, Risse und Löcher ausbessern.' },
    { t: 'Grobschliff', d: 'Metallgebundene Diamantwerkzeuge nivellieren den Boden und öffnen das Korn bis zur gewählten Tiefe.' },
    { t: 'Verfestigen', d: 'Ein Imprägnierhärter verfestigt die Oberschicht und schließt die Poren.' },
    { t: 'Feinschliff und Polieren', d: 'Immer feinere Werkzeuge bringen den Boden auf den gewünschten Glanz.' },
    { t: 'Schutz und Übergabe', d: 'Fleckschutz auftragen, sauberer Boden bereit zur Nutzung.' },
  ],
  usesTitle: 'Einsatzbereiche',
  uses: ['Garagen und Parkhäuser', 'Lager und Hallen', 'Werkstätten', 'Geschäfte und Showrooms', 'Büros und Restaurants', 'Häuser und Wohnungen', 'Überdachte Terrassen', 'Vorbereitung für Epoxid und Mikrozement'],
  cta: 'Details und Preise zum Schleifen',
  ctaCall: 'Fragen Sie nach Ihrem Boden',
};

export const grindingCopy: Record<Language, GrindingCopy> = { hr, en, de };
