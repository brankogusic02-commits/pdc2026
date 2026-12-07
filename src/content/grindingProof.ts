import type { Language } from '../i18n/translations';

// Facts, figures and photos from the Husqvarna Superfloor(TM) brochure.
// Used with Husqvarna's written permission (per PDC). Keep the source lines.

// Environmental impact per m2 of floor, read from the chart in the brochure
// (Linkoping University 2019 LCA, Superfloor polished concrete vs. Peran SL epoxy).
export const ECO_DATA = [
  { key: 'GWP', epoxy: 39000, superfloor: 5800, unit: 'g CO2 eq' },
  { key: 'MAE', epoxy: 78400, superfloor: 7700, unit: 'kg 1,4-DB eq' },
  { key: 'AP', epoxy: 185, superfloor: 32, unit: 'g SO2 eq' },
  { key: 'EP', epoxy: 70, superfloor: 12.6, unit: 'g PO4 eq' },
] as const;

const hr = {
  trainedTitle: 'Husqvarna Superfloor™ izvođač',
  trainedText: 'Školovani u Husqvarna Experience Centru u Athu, Belgija (2026.): brušenje, poliranje i priprema betonskih podova po Husqvarna Superfloor™ postupku.',
  before: 'Prije',
  after: 'Poslije',
  beforeAfterCaption: 'Isto skladište prije i nakon brušenja i poliranja.',
  credit: 'Fotografije i podaci: Husqvarna Superfloor™',
  stats: [
    { v: 'do 117 %', l: 'veća otpornost na habanje od neobrađenog betona' },
    { v: '5–7 dana', l: 'nakon lijevanja novi beton je spreman za brušenje' },
    { v: 'A1fl', l: 'najviši EU razred reakcije na požar (Superfloor™ sustav)' },
  ],
  ecoTitle: 'Brušeni beton naspram epoksida',
  ecoLead:
    'Analiza životnog ciklusa Sveučilišta u Linköpingu usporedila je brušeni i polirani beton (Husqvarna Superfloor™) s epoksidnim podom. Po kvadratnom metru poda brušeni beton ima višestruko manji utjecaj na okoliš, jer nema debelog sloja smole koji se proizvodi, nanosi i jednog dana skida.',
  ecoMetrics: {
    GWP: 'Ugljični otisak',
    MAE: 'Morska ekotoksičnost',
    AP: 'Zakiseljavanje',
    EP: 'Eutrofikacija',
  } as Record<string, string>,
  ecoEpoxy: 'Epoksidni pod',
  ecoGround: 'Brušeni beton',
  ecoLess: 'manje',
  ecoSource:
    'Izvor: Lifecycle analysis for surface treatment of concrete floors, Linköping University 2019, prema brošuri Husqvarna Superfloor™. Vrijednosti očitane s grafa, po m² poda; epoksid = Peran SL.',
  standardsTitle: 'Superfloor™ sustav ispitan prema normama',
  standardsNote: 'Ispitivanja je provela Husqvarna na Superfloor™ sustavu. Svojstva vašeg poda ovise o betonu i odabranom postupku, pa ih potvrđujemo za konkretan pod.',
  standards: [
    { t: 'Reakcija na požar A1fl', d: 'Najviši EU razred reakcije na požar (EN 13501-1). Pod ne gori.' },
    { t: 'Protuklizno', d: 'Otpornost na klizanje ispitana prema ANSI A326.3 i EN 14617-3.' },
    { t: 'ESD', d: 'Odvodi statički elektricitet (IEC 61340-5-1). Za elektroniku i osjetljive pogone.' },
    { t: 'Kvaliteta zraka', d: 'Kemikalije za brušenje zadovoljavaju EMICODE i Eurofins Gold kriterije emisija.' },
  ],
  hallAlt: 'Velika hala s brušenim betonskim podom',
  maintenanceTitle: 'Održavanje samo vodom',
  maintenance:
    'Za svakodnevno čišćenje dovoljni su usisavač i mokri mop s čistom vodom, bez kemikalija. Na većim površinama pod se može prati strojem s dijamantnim padovima, koji ga usput dodatno polira.',
};

type ProofCopy = typeof hr;

const en: ProofCopy = {
  trainedTitle: 'Husqvarna Superfloor™ contractor',
  trainedText: 'Trained at the Husqvarna Experience Center in Ath, Belgium (2026): grinding, polishing and preparing concrete floors the Husqvarna Superfloor™ way.',
  before: 'Before',
  after: 'After',
  beforeAfterCaption: 'The same warehouse before and after grinding and polishing.',
  credit: 'Photos and data: Husqvarna Superfloor™',
  stats: [
    { v: 'up to 117%', l: 'higher wear resistance than untreated concrete' },
    { v: '5–7 days', l: 'after casting, new concrete is ready for grinding' },
    { v: 'A1fl', l: 'highest EU fire class (Superfloor™ system)' },
  ],
  ecoTitle: 'Polished concrete vs. epoxy',
  ecoLead:
    'A life-cycle analysis by Linköping University compared ground and polished concrete (Husqvarna Superfloor™) with an epoxy floor. Per square metre, polished concrete has a several times lower environmental impact, because there is no thick resin layer to produce, apply and one day remove.',
  ecoMetrics: { GWP: 'Carbon footprint', MAE: 'Marine ecotoxicity', AP: 'Acidification', EP: 'Eutrophication' },
  ecoEpoxy: 'Epoxy floor',
  ecoGround: 'Polished concrete',
  ecoLess: 'less',
  ecoSource:
    'Source: Lifecycle analysis for surface treatment of concrete floors, Linköping University 2019, as published in the Husqvarna Superfloor™ brochure. Values read from the chart, per m² of floor; epoxy = Peran SL.',
  standardsTitle: 'The Superfloor™ system, tested to standards',
  standardsNote: 'Tests were carried out by Husqvarna on the Superfloor™ system. Your floor’s properties depend on the concrete and the chosen process, so we confirm them for the specific floor.',
  standards: [
    { t: 'Fire class A1fl', d: 'Highest EU reaction-to-fire class (EN 13501-1). The floor does not burn.' },
    { t: 'Slip resistant', d: 'Slip resistance tested to ANSI A326.3 and EN 14617-3.' },
    { t: 'ESD', d: 'Dissipates static electricity (IEC 61340-5-1). For electronics and sensitive production.' },
    { t: 'Indoor air', d: 'Grinding chemicals meet EMICODE and Eurofins Gold emission criteria.' },
  ],
  hallAlt: 'Large hall with a ground concrete floor',
  maintenanceTitle: 'Cleaned with water only',
  maintenance:
    'For daily cleaning a vacuum and a wet mop with clean water are enough, no chemicals. On larger areas the floor can be machine-scrubbed with diamond pads, which also polishes it further.',
};

const de: ProofCopy = {
  trainedTitle: 'Husqvarna Superfloor™ Verarbeiter',
  trainedText: 'Geschult im Husqvarna Experience Center in Ath, Belgien (2026): Schleifen, Polieren und Vorbereiten von Betonböden nach dem Husqvarna-Superfloor™-Verfahren.',
  before: 'Vorher',
  after: 'Nachher',
  beforeAfterCaption: 'Dieselbe Lagerhalle vor und nach dem Schleifen und Polieren.',
  credit: 'Fotos und Daten: Husqvarna Superfloor™',
  stats: [
    { v: 'bis 117 %', l: 'höhere Verschleißfestigkeit als unbehandelter Beton' },
    { v: '5–7 Tage', l: 'nach dem Gießen ist neuer Beton schleifbereit' },
    { v: 'A1fl', l: 'höchste EU-Brandklasse (Superfloor™-System)' },
  ],
  ecoTitle: 'Polierter Beton vs. Epoxid',
  ecoLead:
    'Eine Ökobilanz der Universität Linköping verglich geschliffenen und polierten Beton (Husqvarna Superfloor™) mit einem Epoxidboden. Pro Quadratmeter ist die Umweltbelastung um ein Vielfaches geringer, weil keine dicke Harzschicht hergestellt, aufgetragen und später entfernt werden muss.',
  ecoMetrics: { GWP: 'CO₂-Fußabdruck', MAE: 'Meeres-Ökotoxizität', AP: 'Versauerung', EP: 'Eutrophierung' },
  ecoEpoxy: 'Epoxidboden',
  ecoGround: 'Polierter Beton',
  ecoLess: 'weniger',
  ecoSource:
    'Quelle: Lifecycle analysis for surface treatment of concrete floors, Universität Linköping 2019, laut Husqvarna-Superfloor™-Broschüre. Werte aus dem Diagramm abgelesen, pro m² Boden; Epoxid = Peran SL.',
  standardsTitle: 'Das Superfloor™-System, nach Normen geprüft',
  standardsNote: 'Die Prüfungen hat Husqvarna am Superfloor™-System durchgeführt. Die Eigenschaften Ihres Bodens hängen vom Beton und vom gewählten Verfahren ab, wir bestätigen sie für den konkreten Boden.',
  standards: [
    { t: 'Brandklasse A1fl', d: 'Höchste EU-Brandklasse (EN 13501-1). Der Boden brennt nicht.' },
    { t: 'Rutschhemmend', d: 'Rutschhemmung geprüft nach ANSI A326.3 und EN 14617-3.' },
    { t: 'ESD', d: 'Leitet statische Elektrizität ab (IEC 61340-5-1). Für Elektronik und sensible Fertigung.' },
    { t: 'Raumluft', d: 'Schleifchemie erfüllt die Emissionskriterien von EMICODE und Eurofins Gold.' },
  ],
  hallAlt: 'Große Halle mit geschliffenem Betonboden',
  maintenanceTitle: 'Pflege nur mit Wasser',
  maintenance:
    'Für die tägliche Reinigung genügen Staubsauger und feuchter Mopp mit klarem Wasser, ohne Chemie. Größere Flächen können mit Scheuermaschine und Diamantpads gereinigt werden, was den Boden zusätzlich poliert.',
};

type CityNote = { title: string; text: string };
export const CITY_NOTES: Record<string, Record<'hr' | 'en' | 'de', CityNote>> = {
  rijeka: {
    hr: { title: 'Brušenje betona u Rijeci', text: 'U Rijeci najčešće brusimo podove garaža, skladišta, radionica i lokala, te stanove kod adaptacije, kad se ispod starih pločica ili parketa pojavi betonska ploča. Iz Viškova smo u gradu za dvadesetak minuta.' },
    en: { title: 'Concrete grinding in Rijeka', text: 'In Rijeka we mostly grind floors in garages, warehouses, workshops and shops, and in flats during renovation when the concrete slab appears under old tiles or parquet. From Viškovo we are in town in about twenty minutes.' },
    de: { title: 'Betonschleifen in Rijeka', text: 'In Rijeka schleifen wir vor allem Böden in Garagen, Lagern, Werkstätten und Läden, sowie Wohnungen bei der Renovierung, wenn unter alten Fliesen oder Parkett die Betonplatte zum Vorschein kommt. Von Viškovo sind wir in etwa zwanzig Minuten in der Stadt.' },
  },
  opatija: {
    hr: { title: 'Brušenje betona u Opatiji', text: 'U Opatiji i okolici radimo za vile, apartmane, hotele i restorane. Polirani beton ovdje se najčešće bira za dnevne boravke, recepcije i natkrivene terase. Radove planiramo izvan turističke sezone kad god je moguće.' },
    en: { title: 'Concrete grinding in Opatija', text: 'In Opatija and the surrounding area we work for villas, apartments, hotels and restaurants. Polished concrete is mostly chosen here for living rooms, receptions and covered terraces. Where possible we schedule the work outside the tourist season.' },
    de: { title: 'Betonschleifen in Opatija', text: 'In Opatija und Umgebung arbeiten wir für Villen, Apartments, Hotels und Restaurants. Polierter Beton wird hier meist für Wohnräume, Rezeptionen und überdachte Terrassen gewählt. Wo möglich, planen wir die Arbeiten außerhalb der Saison.' },
  },
  krk: {
    hr: { title: 'Brušenje betona na Krku', text: 'Na Krku najčešće brusimo podove kuća za odmor i apartmana, te garaža i spremišta. Preko mosta dolazimo sa svom opremom, uključujući agregat ako na objektu još nema struje. Termine je najbolje dogovoriti prije sezone.' },
    en: { title: 'Concrete grinding on Krk', text: 'On Krk we mostly grind floors in holiday homes and apartments, garages and storerooms. We come over the bridge with all the equipment, including a generator if the building has no power yet. It is best to book before the season.' },
    de: { title: 'Betonschleifen auf Krk', text: 'Auf Krk schleifen wir vor allem Böden in Ferienhäusern und Apartments, Garagen und Lagerräumen. Wir kommen mit der ganzen Ausrüstung über die Brücke, auch mit Generator, falls noch kein Strom anliegt. Termine am besten vor der Saison vereinbaren.' },
  },
  crikvenica: {
    hr: { title: 'Brušenje betona u Crikvenici', text: 'U Crikvenici i Vinodolu radimo za apartmane, restorane, lokale i obiteljske kuće. Česta je priprema podloge za mikrocement ili epoksid u kupaonicama i lokalima, te polirani beton u novogradnji.' },
    en: { title: 'Concrete grinding in Crikvenica', text: 'In Crikvenica and Vinodol we work for apartments, restaurants, shops and family homes. Common jobs are substrate preparation for microcement or epoxy in bathrooms and shops, and polished concrete in new builds.' },
    de: { title: 'Betonschleifen in Crikvenica', text: 'In Crikvenica und Vinodol arbeiten wir für Apartments, Restaurants, Läden und Einfamilienhäuser. Häufig sind Untergrundvorbereitung für Mikrozement oder Epoxid in Bädern und Läden sowie polierter Beton im Neubau.' },
  },
  viskovo: {
    hr: { title: 'Brušenje betona u Viškovu', text: 'U Viškovu se gradi mnogo novih obiteljskih kuća, a brušeni beton tu ima smisla kao gotov pod u garaži, podrumu, natkrivenoj terasi ili cijelom prizemlju. Novu ploču moguće je brusiti već 5–7 dana nakon lijevanja. Sjedište nam je u Viškovu, pa na pregled poda dolazimo brzo.' },
    en: { title: 'Concrete grinding in Viškovo', text: 'Many new family houses are being built in Viškovo, and ground concrete makes sense here as the finished floor of a garage, basement, covered terrace or a whole ground floor. A new slab can be ground as early as 5–7 days after pouring. We are based in Viškovo, so we come to look at the floor quickly.' },
    de: { title: 'Betonschleifen in Viškovo', text: 'In Viškovo entstehen viele neue Einfamilienhäuser, und geschliffener Beton ist hier als fertiger Boden in Garage, Keller, überdachter Terrasse oder im ganzen Erdgeschoss sinnvoll. Eine neue Platte kann schon 5–7 Tage nach dem Gießen geschliffen werden. Unser Sitz ist in Viškovo, daher sind wir schnell zur Besichtigung da.' },
  },
  kastav: {
    hr: { title: 'Brušenje betona u Kastvu', text: 'U Kastvu i susjednim Matuljima mnogo je obiteljskih kuća s garažama, podrumima i terasama, a kod adaptacije starijih kuća ispod obloga često se pojavi stara betonska ploča. Brušenjem je možemo očistiti od ljepila i premaza i pripremiti za novi pod, ili od nje napraviti brušeni beton koji ostaje vidljiv.' },
    en: { title: 'Concrete grinding in Kastav', text: 'Kastav and neighbouring Matulji have many family houses with garages, basements and terraces, and when older houses are renovated an old concrete slab often appears under the coverings. Grinding can clean it of adhesive and coatings and prepare it for a new floor, or turn it into ground concrete that stays visible.' },
    de: { title: 'Betonschleifen in Kastav', text: 'In Kastav und im benachbarten Matulji gibt es viele Einfamilienhäuser mit Garagen, Kellern und Terrassen; bei der Renovierung älterer Häuser kommt unter den Belägen oft eine alte Betonplatte zum Vorschein. Durch Schleifen wird sie von Kleber und Beschichtungen befreit und für einen neuen Boden vorbereitet, oder sie wird zu sichtbarem geschliffenem Beton.' },
  },
  'novi-vinodolski': {
    hr: { title: 'Brušenje betona u Novom Vinodolskom', text: 'U apartmanima i kućama za odmor uz more brušeni beton ima dvije prednosti: nema fuga u kojima se skuplja pijesak i lako se pere vodom. Pod brusimo suho, uz industrijski usisavač, pa se može raditi i u prostoru koji je već uređen. Termin je najbolje dogovoriti prije sezone.' },
    en: { title: 'Concrete grinding in Novi Vinodolski', text: 'In seaside apartments and holiday homes ground concrete has two advantages: there are no grout lines to trap sand, and it washes easily with water. We grind dry with an industrial vacuum, so the work can be done in a space that is already furnished. It is best to book before the season.' },
    de: { title: 'Betonschleifen in Novi Vinodolski', text: 'In Ferienwohnungen und -häusern am Meer hat geschliffener Beton zwei Vorteile: keine Fugen, in denen sich Sand sammelt, und einfache Reinigung mit Wasser. Wir schleifen trocken mit Industriesauger, daher auch in bereits eingerichteten Räumen. Termine am besten vor der Saison.' },
  },
};

export const proofCopy: Record<Language, ProofCopy> = { hr, en, de };
