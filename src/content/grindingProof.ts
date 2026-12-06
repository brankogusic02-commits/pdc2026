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
    { v: '0', l: 'premaza koji se ljušte. Održavanje samo vodom' },
  ],
  ecoTitle: 'Brušeni beton naspram epoksida',
  ecoLead:
    'Analiza životnog ciklusa Sveučilišta u Linköpingu usporedila je brušeni i polirani beton (Husqvarna Superfloor™) s epoksidnim podom. Po kvadratnom metru poda brušeni beton ima višestruko manji utjecaj na okoliš, jer nema debelog sloja smole koji se proizvodi, nanosi i jednom skida.',
  ecoMetrics: {
    GWP: 'Ugljični otisak',
    MAE: 'Toksičnost za more',
    AP: 'Zakiseljavanje',
    EP: 'Eutrofikacija',
  } as Record<string, string>,
  ecoEpoxy: 'Epoksidni pod',
  ecoGround: 'Brušeni beton',
  ecoLess: 'manje',
  ecoSource:
    'Izvor: Lifecycle analysis for surface treatment of concrete floors, Linköping University 2019, prema brošuri Husqvarna Superfloor™. Vrijednosti očitane s grafa, po m² poda; epoksid = Peran SL.',
  standardsTitle: 'Ispitano prema normama',
  standards: [
    { t: 'Vatrootpornost A1fl', d: 'Najviši EU razred reakcije na požar (EN 13501-1). Pod ne gori.' },
    { t: 'Protuklizno', d: 'Ispitano prema ANSI A326.3 i EN 14617-3. Polirani pod je sigurniji od mnogih podova, i kad je mokar.' },
    { t: 'ESD', d: 'Odvodi statički elektricitet (IEC 61340-5-1). Za elektroniku i osjetljive pogone.' },
    { t: 'Kvaliteta zraka', d: 'Kemikalije za brušenje zadovoljavaju EMICODE i Eurofins Gold kriterije emisija.' },
  ],
  finishesCaption: 'Dubina brušenja određuje koliko se zrna vidi, a poliranje koliki je sjaj.',
  galleryTitle: 'Od skladišta do dnevnog boravka',
  gallery: [
    { img: 'sf-warehouse', alt: 'Brušeni betonski pod u skladištu s viličarom' },
    { img: 'sf-shop', alt: 'Polirani beton u trgovačkom centru' },
    { img: 'sf-home', alt: 'Polirani betonski pod u dnevnom boravku' },
  ],
  hallAlt: 'Velika hala s brušenim betonskim podom',
  maintenanceTitle: 'Održavanje samo vodom',
  maintenance:
    'Pod se svakodnevno pere strojem s dijamantnim padovima i čistom vodom. Time se istovremeno čisti i dodatno polira, bez kemikalija. Ručno usisavanje ili mokri mop jednako su dobri.',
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
    { v: '0', l: 'coatings to peel. Maintenance with water only' },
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
  standardsTitle: 'Tested to standards',
  standards: [
    { t: 'Fire class A1fl', d: 'Highest EU reaction-to-fire class (EN 13501-1). The floor does not burn.' },
    { t: 'Slip resistant', d: 'Tested to ANSI A326.3 and EN 14617-3. Safer than many floors, even when wet.' },
    { t: 'ESD', d: 'Dissipates static electricity (IEC 61340-5-1). For electronics and sensitive production.' },
    { t: 'Indoor air', d: 'Grinding chemicals meet EMICODE and Eurofins Gold emission criteria.' },
  ],
  finishesCaption: 'Grinding depth sets how much stone shows; polishing sets the shine.',
  galleryTitle: 'From warehouse to living room',
  gallery: [
    { img: 'sf-warehouse', alt: 'Ground concrete floor in a warehouse with a forklift' },
    { img: 'sf-shop', alt: 'Polished concrete in a shopping centre' },
    { img: 'sf-home', alt: 'Polished concrete floor in a living room' },
  ],
  hallAlt: 'Large hall with a ground concrete floor',
  maintenanceTitle: 'Cleaned with water only',
  maintenance:
    'Daily cleaning is done with a scrubber, diamond pads and clean water, which cleans and micro-polishes the floor at the same time, with no chemicals. A vacuum or wet mop works too.',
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
    { v: '0', l: 'Beschichtungen, die abblättern. Pflege nur mit Wasser' },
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
  standardsTitle: 'Nach Normen geprüft',
  standards: [
    { t: 'Brandklasse A1fl', d: 'Höchste EU-Brandklasse (EN 13501-1). Der Boden brennt nicht.' },
    { t: 'Rutschhemmend', d: 'Geprüft nach ANSI A326.3 und EN 14617-3. Sicherer als viele Böden, auch im nassen Zustand.' },
    { t: 'ESD', d: 'Leitet statische Elektrizität ab (IEC 61340-5-1). Für Elektronik und sensible Fertigung.' },
    { t: 'Raumluft', d: 'Schleifchemie erfüllt die Emissionskriterien von EMICODE und Eurofins Gold.' },
  ],
  finishesCaption: 'Die Schleiftiefe bestimmt, wie viel Gestein sichtbar ist, die Politur den Glanz.',
  galleryTitle: 'Von der Lagerhalle bis ins Wohnzimmer',
  gallery: [
    { img: 'sf-warehouse', alt: 'Geschliffener Betonboden in einer Lagerhalle mit Stapler' },
    { img: 'sf-shop', alt: 'Polierter Beton in einem Einkaufszentrum' },
    { img: 'sf-home', alt: 'Polierter Betonboden im Wohnzimmer' },
  ],
  hallAlt: 'Große Halle mit geschliffenem Betonboden',
  maintenanceTitle: 'Pflege nur mit Wasser',
  maintenance:
    'Täglich wird mit einer Scheuermaschine, Diamantpads und klarem Wasser gereinigt. Das reinigt und poliert zugleich, ohne Chemie. Staubsauger oder Wischmopp gehen ebenso.',
};

export const proofCopy: Record<Language, ProofCopy> = { hr, en, de };
