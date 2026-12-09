import type { Language } from '../i18n/translations';

// Plain, factual copy for the equipment and partner pages. Overrides the
// older marketing text in translations.ts.

type Equip = { description: string; mainDescription: string; features: string[]; accessories: string[] };
type Habitat = { subtitle: string; intro: string[]; portfolioTitle: string; portfolioNote: string };
type Copy = { husqvarna: Equip; hilti: Equip; atlasCopco: Equip; habitatGlass: Habitat };

const hr: Copy = {
  husqvarna: {
    description:
      'Husqvarna Construction je švedski proizvođač strojeva i dijamantnog alata za rezanje, bušenje i brušenje betona. Od Husqvarne imamo zidnu pilu i brusilicu za podove, a školovali smo se u Husqvarna Experience Centru u Athu (Belgija) 2026.',
    mainDescription:
      'Zidna pila visoke frekvencije koju vodimo po tračnici pričvršćenoj na zid ili ploču. Režemo armirani beton, kamen i ciglu do 730 mm debljine, u više prolaza i uz vodeno hlađenje. Koristimo je za otvore za vrata, prozore, stubišta i instalacije.',
    features: [
      'Rez do 730 mm debljine',
      'Električni pogon, bez ispušnih plinova u zatvorenom prostoru',
      'Rez bez udaraca i vibracija u konstrukciji',
      'Ravan rub koji ne treba dodatno obrađivati',
    ],
    accessories: ['Tračnica za vođenje pile', 'Dijamantni listovi različitih promjera', 'Vodeno hlađenje koje veže prašinu', 'Visokofrekventni pogonski agregat'],
  },
  hilti: {
    description:
      'Hilti je proizvođač profesionalnih alata za građevinu iz Lihtenštajna. Hilti dijamantne bušilice koristimo za rupe u armiranom betonu, cigli i kamenu.',
    mainDescription:
      'Dijamantne bušilice na stalku za rupe do Ø 160 mm: napa, ventilacija, klima, vodovod, odvod i sidrenja. Krunom se armatura presijeca bez udaraca, pa beton oko rupe ostaje čitav. Bušimo uz vodeno hlađenje.',
    features: ['Rupe do Ø 160 mm', 'Bušilica sama prilagođava snagu, pa kruna ne zapinje u armaturi', 'Bušenje okomito, vodoravno i pod kutom', 'Rub rupe čist, bez ispucalog betona'],
    accessories: ['Dijamantne krune do Ø 160 mm', 'Stalak s vakuumskim ili sidrenim pričvršćenjem', 'Vodeno hlađenje', 'Skupljanje vode i mulja'],
  },
  atlasCopco: {
    description: 'Atlas Copco je švedski proizvođač kompresora i agregata. Njihov agregat niske buke nosimo na gradilišta gdje nema struje ili je priključak preslab.',
    mainDescription:
      'Dizelski agregat niske buke, snage 40 kVA. Napaja zidnu pilu, bušilice i usisavače kad na gradilištu nema dovoljno jakog priključka, pa ne ovisimo o mreži objekta.',
    features: ['Snaga 40 kVA, dovoljno za pilu i usisavač istovremeno', 'Niska buka, prikladan za naselja', 'Rad bez priključka na mrežu', 'Kompaktan za prijevoz'],
    accessories: ['Automatska regulacija napona', 'Veliki spremnik goriva', 'Priključci za više alata'],
  },
  habitatGlass: {
    subtitle: 'PDC priprema otvore u betonu, Habitat Glass ugrađuje staklene sustave.',
    intro: [
      'Kod projekata sa staklenim fasadama, ogradama i stijenama surađujemo s tvrtkom Habitat Glass. PDC izvodi otvore i prolaze u armiranom betonu dijamantnim rezanjem i bušenjem, a Habitat Glass projektira i ugrađuje staklo.',
      'Investitor tako dobiva otvore točno po mjeri staklenog sustava i jednog sugovornika za koordinaciju obaju radova.',
    ],
    portfolioTitle: 'Reference Habitat Glassa',
    portfolioNote: 'Projekti u nastavku su međunarodne reference tvrtke Habitat Glass, a ne radovi PDC-a. Fotografije: Habitat Glass.',
  },
};

const en: Copy = {
  husqvarna: {
    description:
      'Husqvarna Construction is a Swedish maker of machines and diamond tools for cutting, drilling and grinding concrete. Our wall saw and floor grinder are Husqvarna, and we trained at the Husqvarna Experience Center in Ath, Belgium, in 2026.',
    mainDescription:
      'A high-frequency wall saw that runs on a track fixed to the wall or slab. It cuts reinforced concrete, stone and brick up to 730 mm thick, in several passes with water cooling. We use it for door, window, stair and service openings.',
    features: ['Cuts up to 730 mm thick', 'Electric drive, no exhaust indoors', 'No impact or vibration in the structure', 'Straight edge that needs no finishing'],
    accessories: ['Track for guiding the saw', 'Diamond blades in several diameters', 'Water cooling that binds dust', 'High-frequency power pack'],
  },
  hilti: {
    description: 'Hilti is a Liechtenstein maker of professional construction tools. We use Hilti diamond drills for holes in reinforced concrete, brick and stone.',
    mainDescription:
      'Stand-mounted diamond drills for holes up to Ø 160 mm: cooker hoods, ventilation, air conditioning, plumbing, drainage and anchors. The core bit cuts rebar without impact, so the concrete around the hole stays intact. We drill with water cooling.',
    features: ['Holes up to Ø 160 mm', 'The drill adjusts its power, so the bit does not jam on rebar', 'Vertical, horizontal and angled drilling', 'Clean hole edge, no spalled concrete'],
    accessories: ['Diamond core bits up to Ø 160 mm', 'Stand with vacuum or anchor fixing', 'Water cooling', 'Water and slurry collection'],
  },
  atlasCopco: {
    description: 'Atlas Copco is a Swedish maker of compressors and generators. We bring their low-noise generator to sites with no power or too weak a connection.',
    mainDescription: 'A low-noise 40 kVA diesel generator. It powers the wall saw, drills and vacuums when the site has no strong enough supply, so we do not depend on the building mains.',
    features: ['40 kVA, enough for saw and vacuum at once', 'Low noise, suitable for residential areas', 'Works off-grid', 'Compact to transport'],
    accessories: ['Automatic voltage regulation', 'Large fuel tank', 'Outlets for several tools'],
  },
  habitatGlass: {
    subtitle: 'PDC prepares the openings in concrete, Habitat Glass installs the glass systems.',
    intro: [
      'On projects with glass façades, balustrades and partitions we work with Habitat Glass. PDC makes the openings and passages in reinforced concrete by diamond cutting and drilling, and Habitat Glass designs and installs the glass.',
      'The client gets openings that fit the glass system exactly, and one point of contact to coordinate both jobs.',
    ],
    portfolioTitle: 'Habitat Glass references',
    portfolioNote: 'The projects below are international references of Habitat Glass, not PDC work. Photos: Habitat Glass.',
  },
};

const de: Copy = {
  husqvarna: {
    description:
      'Husqvarna Construction ist ein schwedischer Hersteller von Maschinen und Diamantwerkzeugen zum Schneiden, Bohren und Schleifen von Beton. Unsere Wandsäge und Bodenschleifmaschine sind von Husqvarna, geschult wurden wir 2026 im Husqvarna Experience Center in Ath (Belgien).',
    mainDescription:
      'Hochfrequenz-Wandsäge auf einer Schiene, die an Wand oder Decke befestigt wird. Sie schneidet Stahlbeton, Stein und Ziegel bis 730 mm Stärke, in mehreren Durchgängen und wassergekühlt. Für Tür-, Fenster-, Treppen- und Installationsöffnungen.',
    features: ['Schnitte bis 730 mm Stärke', 'Elektroantrieb, keine Abgase in Innenräumen', 'Keine Schläge oder Vibrationen im Bauwerk', 'Gerade Kante ohne Nacharbeit'],
    accessories: ['Führungsschiene', 'Diamantsägeblätter in mehreren Durchmessern', 'Wasserkühlung, die Staub bindet', 'Hochfrequenz-Antriebseinheit'],
  },
  hilti: {
    description: 'Hilti ist ein Hersteller professioneller Bauwerkzeuge aus Liechtenstein. Mit Hilti-Diamantbohrgeräten bohren wir in Stahlbeton, Ziegel und Stein.',
    mainDescription:
      'Ständergeführte Diamantbohrgeräte für Bohrungen bis Ø 160 mm: Dunstabzug, Lüftung, Klima, Wasser, Abwasser und Verankerungen. Die Bohrkrone schneidet Bewehrung ohne Schlag, der Beton um die Bohrung bleibt intakt. Wir bohren wassergekühlt.',
    features: ['Bohrungen bis Ø 160 mm', 'Die Bohrmaschine passt die Leistung an, die Krone klemmt nicht an der Bewehrung', 'Senkrecht, waagerecht und schräg', 'Saubere Bohrkante ohne Abplatzungen'],
    accessories: ['Diamantbohrkronen bis Ø 160 mm', 'Ständer mit Vakuum- oder Dübelbefestigung', 'Wasserkühlung', 'Auffangen von Wasser und Schlamm'],
  },
  atlasCopco: {
    description: 'Atlas Copco ist ein schwedischer Hersteller von Kompressoren und Stromerzeugern. Den geräuscharmen Generator bringen wir auf Baustellen ohne oder mit zu schwachem Stromanschluss.',
    mainDescription: 'Geräuscharmer Diesel-Generator mit 40 kVA. Er versorgt Wandsäge, Bohrgeräte und Sauger, wenn die Baustelle keinen ausreichenden Anschluss hat.',
    features: ['40 kVA, genug für Säge und Sauger gleichzeitig', 'Geräuscharm, geeignet für Wohngebiete', 'Netzunabhängig', 'Kompakt zu transportieren'],
    accessories: ['Automatische Spannungsregelung', 'Großer Kraftstofftank', 'Anschlüsse für mehrere Geräte'],
  },
  habitatGlass: {
    subtitle: 'PDC bereitet die Öffnungen im Beton vor, Habitat Glass montiert die Glassysteme.',
    intro: [
      'Bei Projekten mit Glasfassaden, Geländern und Trennwänden arbeiten wir mit Habitat Glass zusammen. PDC erstellt Öffnungen und Durchbrüche in Stahlbeton durch Diamantschneiden und -bohren, Habitat Glass plant und montiert das Glas.',
      'Der Bauherr erhält Öffnungen passgenau zum Glassystem und einen Ansprechpartner für beide Gewerke.',
    ],
    portfolioTitle: 'Referenzen von Habitat Glass',
    portfolioNote: 'Die folgenden Projekte sind internationale Referenzen von Habitat Glass, keine Arbeiten von PDC. Fotos: Habitat Glass.',
  },
};

export const partnerCopy: Record<Language, Copy> = { hr, en, de };
