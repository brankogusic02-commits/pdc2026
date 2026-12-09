// Local pages: concrete cutting & drilling per town, extra grinding towns,
// and detailed grinding pages (Superfloor, terraces & stairs, halls & garages).
//
// Every town page has its own intro, use cases and FAQ written for that town,
// so the pages are not copies with the town name swapped. Shared parts only
// state the true equipment limits: wall saw Husqvarna WS 482 HF, cut up to
// 730 mm; core drill Husqvarna DM 400, Ø 32–160 mm, depth up to 60 cm.
// No prices anywhere (owner's rule).

import type { LandingPageContent } from './landingPagesData';

type Lang = 'hr' | 'en' | 'de';
type QA = { question: string; answer: string };
type Item = { title: string; description: string };

export const CUTTING_GROUP = 'local-cutting';
export const POLISHING_GROUP = 'concrete-polishing';

type TownCopy = {
  name: string;
  loc: string; // "u Opatiji" / "in Opatija" / "in Opatija"
  sub: string;
  trust: string;
  introTitle: string;
  intro: string;
  uses: [Item, Item];
  faq: [QA, QA];
};

type Town = {
  slug: string;
  // Towns without their own grinding page (cutting & drilling page only).
  noGrinding?: boolean;
  nearby: string[];
  copy: Record<Lang, TownCopy>;
};

export const TOWNS: Town[] = [
  {
    slug: 'opatija',
    nearby: ['Opatija', 'Lovran', 'Ika', 'Ičići', 'Volosko', 'Matulji', 'Rijeka'],
    copy: {
      hr: {
        name: 'Opatija',
        loc: 'u Opatiji',
        sub: 'Dijamantno rezanje i bušenje betona za adaptacije vila, apartmana, hotela i stanova u Opatiji, Lovranu, Iki i Matuljima. Bez udaraca u staru konstrukciju, s vodenim hlađenjem i praktički bez prašine.',
        trust: 'Bez udaraca u staru konstrukciju',
        introTitle: 'Rezanje i bušenje betona u Opatiji',
        intro:
          'Velik dio Opatije čine vile i hoteli s kraja 19. i početka 20. stoljeća, kojima su kasnije dodavane betonske ploče, stubišta i terase. Kod takvih zgrada štemanje je rizično, jer se udarci prenose kroz zidove i otvaraju pukotine u žbuci i ukrasima na pročelju. Dijamantna pila i kruna beton režu bez udaraca.',
        uses: [
          {
            title: 'Adaptacije vila i apartmana',
            description:
              'Novi prolazi između prostorija, otvori za vrata i prozore te uklanjanje dograđenih betonskih dijelova kod preuređenja u apartmane.',
          },
          {
            title: 'Hoteli i restorani izvan sezone',
            description:
              'Prolazi za ventilaciju, klimatizaciju i kuhinjske nape u hotelima i restoranima. Radove planiramo za mirniji dio godine, kad posao ne smeta gostima.',
          },
        ],
        faq: [
          {
            question: 'Možete li raditi u Opatiji tijekom ljeta?',
            answer:
              'Primorski gradovi u turističkoj sezoni često ograničavaju građevinske radove svojim odlukama o komunalnom redu. Prije dogovora termina provjerite što vrijedi za vašu adresu ili pitajte upravitelja zgrade, a mi radimo u dopušteno vrijeme.',
          },
          {
            question: 'Kako dolazite do kuće u uskoj ulici ili na strmini?',
            answer:
              'Opremu do mjesta rada nosimo u dijelovima, pa ne treba prilaz vozilom do samih vrata. Javite nam koliko je daleko najbliže parkiralište i ima li stuba, da dođemo pripremljeni.',
          },
        ],
      },
      en: {
        name: 'Opatija',
        loc: 'in Opatija',
        sub: 'Diamond cutting and core drilling of concrete for renovating villas, apartments, hotels and flats in Opatija, Lovran, Ika and Matulji. No impact on old structures, water-cooled and virtually dust-free.',
        trust: 'No impact on old structures',
        introTitle: 'Concrete cutting and drilling in Opatija',
        intro:
          'Much of Opatija is villas and hotels from the late 19th and early 20th century, with concrete slabs, stairs and terraces added later. In buildings like these, breaking concrete with a hammer is risky: the blows travel through the walls and crack plaster and facade details. A diamond saw and core bit cut concrete without impact.',
        uses: [
          { title: 'Renovating villas and apartments', description: 'New passages between rooms, openings for doors and windows, and removal of added concrete parts when converting to holiday apartments.' },
          { title: 'Hotels and restaurants off-season', description: 'Openings for ventilation, air conditioning and kitchen hoods in hotels and restaurants. We plan the work for the quieter part of the year, when it does not disturb guests.' },
        ],
        faq: [
          { question: 'Can you work in Opatija during the summer?', answer: 'Coastal towns often restrict building work during the tourist season through their local regulations. Check what applies to your address or ask your building manager before we set a date, and we work within the permitted hours.' },
          { question: 'How do you reach a house on a narrow street or a steep slope?', answer: 'We carry the equipment to the work spot in parts, so no vehicle access to the door is needed. Tell us how far the nearest parking is and whether there are stairs, so we come prepared.' },
        ],
      },
      de: {
        name: 'Opatija',
        loc: 'in Opatija',
        sub: 'Diamantschneiden und Kernbohren in Beton für die Renovierung von Villen, Apartments, Hotels und Wohnungen in Opatija, Lovran, Ika und Matulji. Erschütterungsfrei für alte Bausubstanz, wassergekühlt und nahezu staubfrei.',
        trust: 'Erschütterungsfrei für alte Bausubstanz',
        introTitle: 'Betonschneiden und -bohren in Opatija',
        intro:
          'Ein großer Teil von Opatija besteht aus Villen und Hotels vom Ende des 19. und Anfang des 20. Jahrhunderts, denen später Betondecken, Treppen und Terrassen hinzugefügt wurden. Stemmen ist hier riskant: Die Schläge laufen durch die Wände und reißen Putz und Fassadenschmuck. Diamantsäge und Bohrkrone schneiden Beton ohne Schläge.',
        uses: [
          { title: 'Umbau von Villen und Apartments', description: 'Neue Durchgänge, Öffnungen für Türen und Fenster und Entfernen angebauter Betonteile beim Umbau zu Ferienwohnungen.' },
          { title: 'Hotels und Restaurants außerhalb der Saison', description: 'Durchbrüche für Lüftung, Klimaanlage und Dunstabzug in Hotels und Restaurants. Wir planen die Arbeiten für die ruhigere Jahreszeit, damit Gäste nicht gestört werden.' },
        ],
        faq: [
          { question: 'Können Sie in Opatija im Sommer arbeiten?', answer: 'Küstenorte beschränken Bauarbeiten in der Saison oft per Gemeindeverordnung. Prüfen Sie vor der Terminvereinbarung, was für Ihre Adresse gilt, oder fragen Sie die Hausverwaltung; wir arbeiten in den erlaubten Zeiten.' },
          { question: 'Wie kommen Sie zu einem Haus in einer engen Gasse oder am Hang?', answer: 'Wir tragen die Ausrüstung in Teilen zum Arbeitsplatz, eine Zufahrt bis zur Tür ist nicht nötig. Sagen Sie uns, wie weit der nächste Parkplatz ist und ob es Treppen gibt.' },
        ],
      },
    },
  },
  {
    slug: 'krk',
    nearby: ['Krk', 'Malinska', 'Omišalj', 'Njivice', 'Punat', 'Baška', 'Vrbnik', 'Dobrinj'],
    copy: {
      hr: {
        name: 'Krk',
        loc: 'na Krku',
        sub: 'Rezanje i bušenje betona u Krku, Malinskoj, Omišlju, Njivicama, Puntu, Baški i Vrbniku. Preko Krčkog mosta dolazimo sa zidnom pilom i bušilicom, za kuće za odmor, apartmane i novogradnje.',
        trust: 'Dolazak na cijeli otok',
        introTitle: 'Rezanje i bušenje betona na Krku',
        intro:
          'Na Krku se mnogo gradi i preuređuje za iznajmljivanje: kuće za odmor s bazenima, apartmani i dogradnje. Zato su česti otvori za nova vrata i prozore, prolazi za klima uređaje u svakoj smještajnoj jedinici te rupe za instalacije bazena i strojarnica. Mnoge otočne općine ljeti ograničavaju građevinske radove, pa je termin najbolje dogovoriti od jeseni do proljeća.',
        uses: [
          {
            title: 'Kuće za odmor i bazeni',
            description:
              'Prolazi kroz betonske zidove i ploče za cijevi bazena, strojarnice, odvodnju i solarne instalacije.',
          },
          {
            title: 'Apartmani i dogradnje',
            description:
              'Otvori za vrata i prozore kod pregradnje u apartmane te rupe za klima uređaje i ventilaciju u svakoj jedinici.',
          },
        ],
        faq: [
          {
            question: 'Dolazite li na Krk i za manji posao?',
            answer:
              'Dolazimo. Ako imate više rupa ili rezova, javite sve odjednom, pa ćemo ih napraviti u istom dolasku. Tako lakše uskladimo i termin.',
          },
          {
            question: 'Trebaju li vam voda i struja na objektu?',
            answer:
              'Režemo i bušimo s vodenim hlađenjem, pa nam trebaju priključak vode i struja. Ako ih na novogradnji još nema, javite unaprijed, da se dogovorimo kako ćemo raditi.',
          },
        ],
      },
      en: {
        name: 'Krk',
        loc: 'on Krk',
        sub: 'Concrete cutting and drilling in Krk town, Malinska, Omišalj, Njivice, Punat, Baška and Vrbnik. We cross the Krk bridge with the wall saw and core drill, for holiday homes, apartments and new builds.',
        trust: 'We cover the whole island',
        introTitle: 'Concrete cutting and drilling on Krk',
        intro:
          'A lot is built and converted for rental on Krk: holiday homes with pools, apartments and extensions. Typical jobs are openings for new doors and windows, holes for air conditioning in every unit, and passages for pool and plant-room pipework. Many island municipalities restrict building work in summer, so it is best to book between autumn and spring.',
        uses: [
          { title: 'Holiday homes and pools', description: 'Holes through concrete walls and slabs for pool pipework, plant rooms, drainage and solar installations.' },
          { title: 'Apartments and extensions', description: 'Openings for doors and windows when converting to apartments, and holes for air conditioning and ventilation in every unit.' },
        ],
        faq: [
          { question: 'Do you come to Krk for smaller jobs too?', answer: 'Yes. If you have several holes or cuts, send them all at once and we will do them in the same visit. That also makes scheduling easier.' },
          { question: 'Do you need water and power on site?', answer: 'We cut and drill with water cooling, so we need a water connection and power. If a new build has neither yet, tell us in advance so we can plan the work.' },
        ],
      },
      de: {
        name: 'Krk',
        loc: 'auf Krk',
        sub: 'Betonschneiden und -bohren in Krk-Stadt, Malinska, Omišalj, Njivice, Punat, Baška und Vrbnik. Wir kommen mit Wandsäge und Kernbohrgerät über die Krk-Brücke, für Ferienhäuser, Apartments und Neubauten.',
        trust: 'Einsatz auf der ganzen Insel',
        introTitle: 'Betonschneiden und -bohren auf Krk',
        intro:
          'Auf Krk wird viel für die Vermietung gebaut und umgebaut: Ferienhäuser mit Pool, Apartments und Anbauten. Typisch sind Öffnungen für neue Türen und Fenster, Bohrungen für Klimageräte in jeder Einheit und Durchbrüche für Pool- und Technikleitungen. Viele Inselgemeinden beschränken Bauarbeiten im Sommer, daher Termine am besten zwischen Herbst und Frühjahr.',
        uses: [
          { title: 'Ferienhäuser und Pools', description: 'Durchbrüche in Betonwänden und -decken für Poolleitungen, Technikräume, Entwässerung und Solaranlagen.' },
          { title: 'Apartments und Anbauten', description: 'Öffnungen für Türen und Fenster beim Umbau zu Apartments sowie Bohrungen für Klima und Lüftung in jeder Einheit.' },
        ],
        faq: [
          { question: 'Kommen Sie auch für kleinere Arbeiten nach Krk?', answer: 'Ja. Wenn Sie mehrere Bohrungen oder Schnitte haben, nennen Sie uns alle auf einmal, dann erledigen wir sie bei einem Einsatz.' },
          { question: 'Brauchen Sie Wasser und Strom vor Ort?', answer: 'Wir schneiden und bohren wassergekühlt und brauchen daher Wasser- und Stromanschluss. Falls der Neubau noch keinen hat, sagen Sie es uns vorher.' },
        ],
      },
    },
  },
  {
    slug: 'crikvenica',
    nearby: ['Crikvenica', 'Selce', 'Dramalj', 'Jadranovo', 'Kraljevica', 'Bribir', 'Grižane', 'Novi Vinodolski'],
    copy: {
      hr: {
        name: 'Crikvenica',
        loc: 'u Crikvenici',
        sub: 'Dijamantno rezanje i bušenje betona u Crikvenici, Selcu, Dramlju, Jadranovu i Vinodolu. Za apartmane, restorane, lokale i obiteljske kuće, bez udaraca i praktički bez prašine.',
        trust: 'Crikvenica, Selce, Vinodol',
        introTitle: 'Rezanje i bušenje betona u Crikvenici',
        intro:
          'Crikvenička rivijera živi od turizma, pa se apartmani, restorani i lokali uglavnom preuređuju između dvije sezone. Tada je važno da posao bude gotov brzo i čisto, a da susjedi i stanari ne trpe udarce i prašinu kakve ostavlja štemanje.',
        uses: [
          {
            title: 'Restorani, kafići i lokali',
            description:
              'Prolazi za kuhinjske nape, ventilaciju i odvode te otvori za nova vrata, izloge i pultove.',
          },
          {
            title: 'Apartmani i obiteljske kuće',
            description:
              'Spajanje prostorija, otvori za balkonska vrata te rupe za klimu i vodovod kod preuređenja.',
          },
        ],
        faq: [
          {
            question: 'Kada je najbolje dogovoriti radove u Crikvenici?',
            answer:
              'Ako preuređujete apartman ili lokal za sezonu, javite se što ranije, od jeseni do proljeća. Tada lakše uskladimo termin s vašim majstorima, a radovi ne smetaju gostima.',
          },
          {
            question: 'Hoće li rezanje smetati susjedima?',
            answer:
              'Dijamantna pila i kruna rade bez udaraca, pa se zidovi ne tresu kao kod štemanja. Buke ima, ali je ravnomjernija i kraće traje, a vrijeme rada prilagođavamo kućnom redu zgrade.',
          },
        ],
      },
      en: {
        name: 'Crikvenica',
        loc: 'in Crikvenica',
        sub: 'Diamond cutting and core drilling of concrete in Crikvenica, Selce, Dramalj, Jadranovo and Vinodol. For apartments, restaurants, shops and family homes, without impact and virtually dust-free.',
        trust: 'Crikvenica, Selce, Vinodol',
        introTitle: 'Concrete cutting and drilling in Crikvenica',
        intro:
          'The Crikvenica riviera lives from tourism, so apartments, restaurants and shops are mostly renovated between two seasons. Then the job has to be done fast and clean, without neighbours and residents suffering the blows and dust that jackhammering leaves.',
        uses: [
          { title: 'Restaurants, cafés and shops', description: 'Openings for kitchen hoods, ventilation and drains, and new doors, shop windows and counters.' },
          { title: 'Apartments and family homes', description: 'Joining rooms, openings for balcony doors, and holes for air conditioning and plumbing during renovation.' },
        ],
        faq: [
          { question: 'When is the best time to book work in Crikvenica?', answer: 'If you are renovating an apartment or shop for the season, contact us early, between autumn and spring. It is easier to fit in with your other trades, and the work does not disturb guests.' },
          { question: 'Will cutting disturb the neighbours?', answer: 'Diamond saws and core bits work without impact, so walls do not shake as with jackhammering. There is noise, but it is steadier and shorter, and we adapt our hours to the building rules.' },
        ],
      },
      de: {
        name: 'Crikvenica',
        loc: 'in Crikvenica',
        sub: 'Diamantschneiden und Kernbohren in Beton in Crikvenica, Selce, Dramalj, Jadranovo und Vinodol. Für Apartments, Restaurants, Läden und Einfamilienhäuser, erschütterungsfrei und nahezu staubfrei.',
        trust: 'Crikvenica, Selce, Vinodol',
        introTitle: 'Betonschneiden und -bohren in Crikvenica',
        intro:
          'Die Riviera von Crikvenica lebt vom Tourismus, daher werden Apartments, Restaurants und Läden meist zwischen zwei Saisons umgebaut. Dann muss die Arbeit schnell und sauber erledigt sein, ohne dass Nachbarn unter Schlägen und Staub wie beim Stemmen leiden.',
        uses: [
          { title: 'Restaurants, Cafés und Läden', description: 'Durchbrüche für Dunstabzug, Lüftung und Abflüsse sowie neue Türen, Schaufenster und Theken.' },
          { title: 'Apartments und Einfamilienhäuser', description: 'Räume verbinden, Öffnungen für Balkontüren, Bohrungen für Klima und Sanitär beim Umbau.' },
        ],
        faq: [
          { question: 'Wann sollte man Arbeiten in Crikvenica planen?', answer: 'Wenn Sie ein Apartment oder Lokal für die Saison umbauen, melden Sie sich früh, zwischen Herbst und Frühjahr. Dann lässt sich der Termin leichter mit anderen Handwerkern abstimmen.' },
          { question: 'Stört das Schneiden die Nachbarn?', answer: 'Diamantsäge und Bohrkrone arbeiten ohne Schläge, die Wände zittern nicht wie beim Stemmen. Lärm gibt es, aber gleichmäßiger und kürzer, und wir richten uns nach der Hausordnung.' },
        ],
      },
    },
  },
  {
    slug: 'viskovo',
    nearby: ['Viškovo', 'Marinići', 'Mladenići', 'Sroki', 'Saršoni', 'Kastav', 'Rijeka', 'Klana'],
    copy: {
      hr: {
        name: 'Viškovo',
        loc: 'u Viškovu',
        sub: 'Ovdje nam je sjedište, pa smo u Viškovu, Marinićima, Mladenićima, Srokima i Saršonima najbrže na terenu. Rezanje i bušenje betona za nove kuće, dogradnje i poslovne prostore.',
        trust: 'Sjedište u Viškovu, najbrži dolazak',
        introTitle: 'Rezanje i bušenje betona u Viškovu',
        intro:
          'Viškovo je posljednjih godina jedno od mjesta na Kvarneru u kojima se najviše gradi: nove obiteljske kuće, stambene zgrade, dogradnje i poslovni prostori. Na novogradnjama se često naknadno buše prolazi za instalacije koji nisu ostavljeni u oplati, ili se reže otvor koji je u projektu promijenjen.',
        uses: [
          {
            title: 'Naknadni prolazi na novogradnji',
            description:
              'Rupe kroz betonske ploče i zidove za vodovod, odvodnju, ventilaciju i struju kad prolaz nije ostavljen u oplati.',
          },
          {
            title: 'Dogradnje i promjene otvora',
            description:
              'Novi otvori za vrata i prozore, proširenje postojećih otvora i spajanje stare kuće s dogradnjom.',
          },
        ],
        faq: [
          {
            question: 'Koliko brzo možete doći u Viškovo?',
            answer:
              'Sjedište nam je u Marinićima, pa za hitne radove u Viškovu najčešće dolazimo u roku 24–48 sati. Nazovite i dogovorit ćemo točan termin.',
          },
          {
            question: 'Možete li izbušiti prolaz kroz armiranobetonsku ploču novogradnje?',
            answer:
              'Možemo. Krunom bušimo prolaze do Ø 160 mm i do 60 cm dubine. Prije bušenja kroz nosive elemente provjerite s projektantom smije li se na tom mjestu presjeći armatura.',
          },
        ],
      },
      en: {
        name: 'Viškovo',
        loc: 'in Viškovo',
        sub: 'This is where we are based, so we are fastest on site in Viškovo, Marinići, Mladenići, Sroki and Saršoni. Concrete cutting and drilling for new houses, extensions and commercial buildings.',
        trust: 'Based in Viškovo, fastest arrival',
        introTitle: 'Concrete cutting and drilling in Viškovo',
        intro:
          'In recent years Viškovo has been one of the busiest building areas in Kvarner: new family houses, apartment blocks, extensions and commercial units. On new builds, holes for services that were not left in the formwork often have to be drilled afterwards, or an opening changed in the design has to be cut.',
        uses: [
          { title: 'Late service holes in new builds', description: 'Holes through concrete slabs and walls for plumbing, drainage, ventilation and power when no sleeve was left in the formwork.' },
          { title: 'Extensions and changed openings', description: 'New door and window openings, widening existing ones, and joining an old house to its extension.' },
        ],
        faq: [
          { question: 'How quickly can you come to Viškovo?', answer: 'We are based in Marinići, so for urgent work in Viškovo we usually arrive within 24–48 hours. Call us to agree the exact time.' },
          { question: 'Can you drill through a reinforced concrete slab in a new build?', answer: 'Yes. We core drill up to Ø 160 mm and up to 60 cm deep. Before drilling through load-bearing elements, check with the structural engineer that the rebar may be cut at that spot.' },
        ],
      },
      de: {
        name: 'Viškovo',
        loc: 'in Viškovo',
        sub: 'Hier ist unser Sitz, daher sind wir in Viškovo, Marinići, Mladenići, Sroki und Saršoni am schnellsten vor Ort. Betonschneiden und -bohren für Neubauten, Anbauten und Gewerbeflächen.',
        trust: 'Sitz in Viškovo, schnellste Anfahrt',
        introTitle: 'Betonschneiden und -bohren in Viškovo',
        intro:
          'Viškovo gehört seit einigen Jahren zu den Orten in der Kvarner-Region, in denen am meisten gebaut wird: Einfamilienhäuser, Wohnanlagen, Anbauten und Gewerbeflächen. Im Neubau müssen oft nachträglich Durchbrüche für Leitungen gebohrt werden, die in der Schalung fehlen, oder eine geänderte Öffnung geschnitten werden.',
        uses: [
          { title: 'Nachträgliche Durchbrüche im Neubau', description: 'Bohrungen durch Betondecken und -wände für Wasser, Abwasser, Lüftung und Strom, wenn keine Aussparung vorgesehen war.' },
          { title: 'Anbauten und geänderte Öffnungen', description: 'Neue Tür- und Fensteröffnungen, Erweitern bestehender Öffnungen und Verbinden von Altbau und Anbau.' },
        ],
        faq: [
          { question: 'Wie schnell sind Sie in Viškovo?', answer: 'Unser Sitz ist in Marinići, bei dringenden Arbeiten in Viškovo sind wir meist innerhalb von 24–48 Stunden da. Rufen Sie an, wir vereinbaren den genauen Termin.' },
          { question: 'Können Sie durch eine Stahlbetondecke im Neubau bohren?', answer: 'Ja. Wir kernbohren bis Ø 160 mm und bis 60 cm tief. Klären Sie vor dem Bohren durch tragende Bauteile mit dem Statiker, ob die Bewehrung an dieser Stelle durchtrennt werden darf.' },
        ],
      },
    },
  },
  {
    slug: 'kastav',
    nearby: ['Kastav', 'Rubeši', 'Spinčići', 'Brnčići', 'Matulji', 'Viškovo', 'Rijeka'],
    copy: {
      hr: {
        name: 'Kastav',
        loc: 'u Kastvu',
        sub: 'Rezanje i bušenje betona u Kastvu, Rubešima, Spinčićima i Brnčićima te u susjednim Matuljima i Viškovu. Od našeg sjedišta u Viškovu do vas je nekoliko minuta.',
        trust: 'Nekoliko minuta od našeg sjedišta',
        introTitle: 'Rezanje i bušenje betona u Kastvu',
        intro:
          'U Kastvu se susreću stara jezgra s kamenim kućama na brežuljku i nova naselja obiteljskih kuća oko nje. U starim kućama betonske ploče i grede dodavane su kroz desetljeća, pa je kod novih otvora važno rezati bez udaraca koji bi oštetili kameni zid.',
        uses: [
          {
            title: 'Obnova kuća u staroj jezgri',
            description:
              'Rezanje betonskih ploča i greda dodanih u kamene kuće te otvori za stubišta i instalacije bez udaraca u kameni zid.',
          },
          {
            title: 'Obiteljske kuće i zgrade',
            description:
              'Otvori za vrata i prozore te prolazi za klimu, napu i odvode u kućama i stanovima u novim naseljima.',
          },
        ],
        faq: [
          {
            question: 'Možete li rezati i kamen, ne samo beton?',
            answer:
              'Dijamantni alat reže i prirodni kamen. Kod starih kamenih zidova najprije pogledamo zid i spojeve, jer o vezivu i stanju zida ovisi kako ćemo raditi.',
          },
          {
            question: 'Dolazite li u staru jezgru, gdje je pristup autom ograničen?',
            answer:
              'Dolazimo. Opremu nosimo u dijelovima, pa ne treba prilaz vozilom do samih vrata. Javite nam gdje se najbliže može parkirati.',
          },
        ],
      },
      en: {
        name: 'Kastav',
        loc: 'in Kastav',
        sub: 'Concrete cutting and drilling in Kastav, Rubeši, Spinčići and Brnčići and in neighbouring Matulji and Viškovo. We are a few minutes away from our base in Viškovo.',
        trust: 'A few minutes from our base',
        introTitle: 'Concrete cutting and drilling in Kastav',
        intro:
          'Kastav combines an old hilltop core of stone houses with newer neighbourhoods of family homes around it. Old houses have had concrete slabs and beams added over the decades, so new openings must be cut without blows that would damage the stone walls.',
        uses: [
          { title: 'Restoring houses in the old core', description: 'Cutting concrete slabs and beams added to stone houses, and openings for stairs and services without impact on the stone walls.' },
          { title: 'Family homes and apartment blocks', description: 'Door and window openings and holes for air conditioning, hoods and drains in houses and flats in the newer neighbourhoods.' },
        ],
        faq: [
          { question: 'Can you cut stone as well as concrete?', answer: 'Diamond tools cut natural stone too. With old stone walls we first look at the wall and its joints, because the mortar and the state of the wall decide how we work.' },
          { question: 'Do you come into the old core where car access is limited?', answer: 'Yes. We carry the equipment in parts, so no vehicle access to the door is needed. Tell us where the nearest parking is.' },
        ],
      },
      de: {
        name: 'Kastav',
        loc: 'in Kastav',
        sub: 'Betonschneiden und -bohren in Kastav, Rubeši, Spinčići und Brnčići sowie in den Nachbarorten Matulji und Viškovo. Von unserem Sitz in Viškovo sind es nur wenige Minuten.',
        trust: 'Wenige Minuten von unserem Sitz',
        introTitle: 'Betonschneiden und -bohren in Kastav',
        intro:
          'In Kastav treffen ein alter Ortskern mit Steinhäusern auf dem Hügel und neue Wohngebiete mit Einfamilienhäusern aufeinander. In alte Häuser wurden über Jahrzehnte Betondecken und -balken eingebaut; neue Öffnungen müssen daher ohne Schläge geschnitten werden, die das Mauerwerk beschädigen.',
        uses: [
          { title: 'Sanierung im alten Ortskern', description: 'Schneiden eingebauter Betondecken und -balken in Steinhäusern, Öffnungen für Treppen und Leitungen ohne Schläge ins Mauerwerk.' },
          { title: 'Einfamilienhäuser und Wohnanlagen', description: 'Tür- und Fensteröffnungen sowie Durchbrüche für Klima, Dunstabzug und Abflüsse in den neuen Wohngebieten.' },
        ],
        faq: [
          { question: 'Schneiden Sie auch Naturstein?', answer: 'Diamantwerkzeug schneidet auch Naturstein. Bei alten Steinmauern sehen wir uns zuerst Mauer und Fugen an, denn Mörtel und Zustand bestimmen, wie wir arbeiten.' },
          { question: 'Kommen Sie in den Ortskern, wo die Zufahrt eingeschränkt ist?', answer: 'Ja. Wir tragen die Ausrüstung in Teilen, eine Zufahrt bis zur Tür ist nicht nötig. Sagen Sie uns, wo man am nächsten parken kann.' },
        ],
      },
    },
  },
  {
    slug: 'novi-vinodolski',
    nearby: ['Novi Vinodolski', 'Klenovica', 'Povile', 'Smokvica', 'Bribir', 'Crikvenica', 'Senj'],
    copy: {
      hr: {
        name: 'Novi Vinodolski',
        loc: 'u Novom Vinodolskom',
        sub: 'Rezanje i bušenje betona u Novom Vinodolskom, Klenovici, Povilima i Smokvici. Za apartmane, kuće i poslovne prostore uz more i u zaleđu.',
        trust: 'Novi Vinodolski i okolica',
        introTitle: 'Rezanje i bušenje betona u Novom Vinodolskom',
        intro:
          'U Novom Vinodolskom i okolnim mjestima prevladavaju obiteljske kuće s apartmanima, od kojih se mnoge dograđuju i preuređuju. Tu se najčešće traže novi otvori kod spajanja prostorija, rupe za klimu i instalacije te rezanje betonskih ploča terasa i nadstrešnica.',
        uses: [
          {
            title: 'Kuće s apartmanima',
            description:
              'Otvori za vrata između jedinica, balkonska vrata i prozori te rupe za klimu u svakoj sobi.',
          },
          {
            title: 'Terase, nadstrešnice i stubišta',
            description:
              'Rezanje betonskih ploča terasa, nadstrešnica i stubišta kad se mijenja raspored ili uklanja dotrajali dio.',
          },
        ],
        faq: [
          {
            question: 'Dolazite li i u Novi Vinodolski?',
            answer:
              'Dolazimo. Iz Viškova je to manje od sat vremena vožnje, pa je dobro unaprijed poslati fotografije i mjere, da dođemo s pravom opremom i posao završimo u jednom dolasku.',
          },
          {
            question: 'Što trebam pripremiti prije vašeg dolaska?',
            answer:
              'Ispraznite prostor oko mjesta reza ili bušenja, osigurajte priključak vode i struju te, ako se radi o nosivom zidu ili ploči, rješenje projektanta. Zaštita namještaja i odvoz šute po dogovoru.',
          },
        ],
      },
      en: {
        name: 'Novi Vinodolski',
        loc: 'in Novi Vinodolski',
        sub: 'Concrete cutting and drilling in Novi Vinodolski, Klenovica, Povile and Smokvica. For apartments, houses and commercial premises by the sea and inland.',
        trust: 'Novi Vinodolski and surroundings',
        introTitle: 'Concrete cutting and drilling in Novi Vinodolski',
        intro:
          'Novi Vinodolski and the villages around it are mostly family houses with holiday apartments, many of them being extended and converted. Typical requests are new openings when joining rooms, holes for air conditioning and services, and cutting concrete terrace and canopy slabs.',
        uses: [
          { title: 'Houses with apartments', description: 'Door openings between units, balcony doors and windows, and holes for air conditioning in every room.' },
          { title: 'Terraces, canopies and stairs', description: 'Cutting concrete slabs of terraces, canopies and stairs when the layout changes or a worn part is removed.' },
        ],
        faq: [
          { question: 'Do you come to Novi Vinodolski?', answer: 'Yes. It is less than an hour from Viškovo, so send photos and measurements in advance so we bring the right equipment and finish in one visit.' },
          { question: 'What should I prepare before you come?', answer: 'Clear the area around the cut or hole, provide water and power, and for a load-bearing wall or slab the engineer’s solution. Furniture protection and rubble removal by arrangement.' },
        ],
      },
      de: {
        name: 'Novi Vinodolski',
        loc: 'in Novi Vinodolski',
        sub: 'Betonschneiden und -bohren in Novi Vinodolski, Klenovica, Povile und Smokvica. Für Apartments, Häuser und Gewerbeflächen am Meer und im Hinterland.',
        trust: 'Novi Vinodolski und Umgebung',
        introTitle: 'Betonschneiden und -bohren in Novi Vinodolski',
        intro:
          'In Novi Vinodolski und den Nachbarorten überwiegen Einfamilienhäuser mit Ferienwohnungen, von denen viele erweitert und umgebaut werden. Gefragt sind vor allem neue Öffnungen beim Verbinden von Räumen, Bohrungen für Klima und Leitungen sowie das Schneiden von Terrassen- und Vordachplatten.',
        uses: [
          { title: 'Häuser mit Apartments', description: 'Türöffnungen zwischen Einheiten, Balkontüren und Fenster sowie Bohrungen für Klimageräte in jedem Zimmer.' },
          { title: 'Terrassen, Vordächer und Treppen', description: 'Schneiden von Betonplatten an Terrassen, Vordächern und Treppen bei geändertem Grundriss oder beschädigten Teilen.' },
        ],
        faq: [
          { question: 'Kommen Sie auch nach Novi Vinodolski?', answer: 'Ja. Von Viškovo ist es weniger als eine Stunde; schicken Sie vorab Fotos und Maße, damit wir mit der richtigen Ausrüstung kommen und an einem Tag fertig werden.' },
          { question: 'Was muss ich vor Ihrem Besuch vorbereiten?', answer: 'Den Bereich um Schnitt oder Bohrung freiräumen, Wasser und Strom bereitstellen und bei tragenden Wänden oder Decken die Lösung des Statikers. Möbelschutz und Schuttabfuhr nach Vereinbarung.' },
        ],
      },
    },
  },
  {
    slug: 'matulji',
    noGrinding: true,
    nearby: ['Matulji', 'Jušići', 'Jurdani', 'Rukavac', 'Mihotići', 'Opatija', 'Kastav'],
    copy: {
      hr: {
        name: 'Matulji',
        loc: 'u Matuljima',
        sub: 'Rezanje i bušenje betona u Matuljima, Jušićima, Jurdanima, Rukavcu i ostalim mjestima općine, između Kastva i Opatije. Za obiteljske kuće, dogradnje i poslovne prostore.',
        trust: 'Između Kastva i Opatije',
        introTitle: 'Rezanje i bušenje betona u Matuljima',
        intro:
          'Općina Matulji spaja gusto naseljeno područje uz Opatiju i Kastav sa selima na obroncima Učke. Uz mora se uglavnom dograđuju i preuređuju obiteljske kuće s apartmanima, a u selima se obnavljaju stare kamene kuće kojima su kasnije dodavane betonske ploče i serklaži.',
        uses: [
          {
            title: 'Dogradnje i kuće s apartmanima',
            description: 'Otvori za vrata i prozore kod spajanja stare kuće s dogradnjom te prolazi za klimu i instalacije u svakoj jedinici.',
          },
          {
            title: 'Obnova starih kuća u selima',
            description: 'Rezanje betonskih ploča i serklaža dodanih u kamene kuće, bez udaraca koji bi oštetili kameni zid.',
          },
        ],
        faq: [
          {
            question: 'Dolazite li i u sela iznad Matulja?',
            answer: 'Dolazimo. Javite nam kakav je pristup do kuće i ima li vode i struje na objektu, jer režemo i bušimo s vodenim hlađenjem.',
          },
          {
            question: 'Koliko brzo možete doći u Matulje?',
            answer: 'Iz Viškova smo u Matuljima brzo, pa za hitne radove najčešće dolazimo u roku 24–48 sati. Za veće zahvate termin dogovaramo nakon pregleda.',
          },
        ],
      },
      en: {
        name: 'Matulji',
        loc: 'in Matulji',
        sub: 'Concrete cutting and drilling in Matulji, Jušići, Jurdani, Rukavac and the other villages of the municipality, between Kastav and Opatija. For family homes, extensions and commercial premises.',
        trust: 'Between Kastav and Opatija',
        introTitle: 'Concrete cutting and drilling in Matulji',
        intro:
          'Matulji combines a built-up area next to Opatija and Kastav with villages on the slopes of Učka. Family houses with apartments are extended and converted, and in the villages old stone houses with concrete slabs and ring beams added later are being restored.',
        uses: [
          { title: 'Extensions and houses with apartments', description: 'Door and window openings when joining an old house to its extension, and holes for air conditioning and services in each unit.' },
          { title: 'Restoring old village houses', description: 'Cutting concrete slabs and ring beams added to stone houses, without blows that would damage the stone walls.' },
        ],
        faq: [
          { question: 'Do you come to the villages above Matulji?', answer: 'Yes. Tell us what access to the house is like and whether there is water and power, since we cut and drill with water cooling.' },
          { question: 'How quickly can you come to Matulji?', answer: 'Matulji is close to Viškovo, so for urgent work we usually arrive within 24–48 hours. For larger jobs we set a date after a site visit.' },
        ],
      },
      de: {
        name: 'Matulji',
        loc: 'in Matulji',
        sub: 'Betonschneiden und -bohren in Matulji, Jušići, Jurdani, Rukavac und den anderen Orten der Gemeinde, zwischen Kastav und Opatija. Für Einfamilienhäuser, Anbauten und Gewerbeflächen.',
        trust: 'Zwischen Kastav und Opatija',
        introTitle: 'Betonschneiden und -bohren in Matulji',
        intro:
          'Die Gemeinde Matulji verbindet dicht bebaute Gebiete bei Opatija und Kastav mit Dörfern an den Hängen des Učka. Einfamilienhäuser mit Apartments werden erweitert und umgebaut, in den Dörfern werden alte Steinhäuser mit später eingebauten Betondecken und Ringankern saniert.',
        uses: [
          { title: 'Anbauten und Häuser mit Apartments', description: 'Tür- und Fensteröffnungen beim Verbinden von Altbau und Anbau sowie Bohrungen für Klima und Leitungen in jeder Einheit.' },
          { title: 'Sanierung alter Dorfhäuser', description: 'Schneiden eingebauter Betondecken und Ringanker in Steinhäusern, ohne Schläge ins Mauerwerk.' },
        ],
        faq: [
          { question: 'Kommen Sie auch in die Dörfer oberhalb von Matulji?', answer: 'Ja. Sagen Sie uns, wie die Zufahrt ist und ob Wasser und Strom vorhanden sind, denn wir arbeiten wassergekühlt.' },
          { question: 'Wie schnell sind Sie in Matulji?', answer: 'Matulji liegt nah an Viškovo, bei dringenden Arbeiten sind wir meist innerhalb von 24–48 Stunden da. Größere Arbeiten planen wir nach einer Besichtigung.' },
        ],
      },
    },
  },
  {
    slug: 'kostrena',
    noGrinding: true,
    nearby: ['Kostrena', 'Sveta Lucija', 'Sveta Barbara', 'Žuknica', 'Rijeka', 'Bakar'],
    copy: {
      hr: {
        name: 'Kostrena',
        loc: 'u Kostreni',
        sub: 'Rezanje i bušenje betona u Kostreni, od granice s Rijekom do Bakarskog zaljeva. Za obiteljske kuće uz more, apartmane i dogradnje.',
        trust: 'Odmah uz istočni dio Rijeke',
        introTitle: 'Rezanje i bušenje betona u Kostreni',
        intro:
          'Kostrena je niz obiteljskih kuća i apartmana na strmom terenu prema moru, istočno od Rijeke. Kuće su često građene u etažama s betonskim pločama i potpornim zidovima, pa su česti novi otvori prema terasi i moru, prolazi za instalacije kroz ploče i rezanje kod preuređenja prizemlja u apartmane.',
        uses: [
          {
            title: 'Otvori prema terasi i moru',
            description: 'Proširenje prozora u balkonska vrata i novi otvori u betonskim zidovima prema terasi, prema rješenju statičara.',
          },
          {
            title: 'Preuređenje prizemlja i podruma',
            description: 'Otvori i prolazi kad se prizemlje, garaža ili podrum pretvaraju u stambeni prostor ili apartman.',
          },
        ],
        faq: [
          {
            question: 'Kako dolazite do kuće na strmom terenu uz more?',
            answer: 'Opremu do mjesta rada nosimo u dijelovima, pa ne treba prilaz vozilom do samih vrata. Javite nam ima li stuba i koliko je daleko parkiralište.',
          },
          {
            question: 'Može li se rezati i potporni zid?',
            answer: 'Može, ali samo prema rješenju projektanta, jer potporni zid drži teren. Dijamantna pila ne prenosi udarce na zid, pa ga ne slabi više nego što sam rez zahtijeva.',
          },
        ],
      },
      en: {
        name: 'Kostrena',
        loc: 'in Kostrena',
        sub: 'Concrete cutting and drilling in Kostrena, from the Rijeka border to Bakar Bay. For seaside family homes, apartments and extensions.',
        trust: 'Right next to eastern Rijeka',
        introTitle: 'Concrete cutting and drilling in Kostrena',
        intro:
          'Kostrena is a string of family houses and apartments on steep ground down to the sea, east of Rijeka. Houses are often built in levels with concrete slabs and retaining walls, so typical jobs are new openings towards the terrace and sea, holes through slabs for services, and cutting when ground floors are turned into apartments.',
        uses: [
          { title: 'Openings towards the terrace and sea', description: 'Turning windows into balcony doors and new openings in concrete walls towards the terrace, to the engineer’s design.' },
          { title: 'Converting ground floors and basements', description: 'Openings and holes when a ground floor, garage or basement becomes living space or an apartment.' },
        ],
        faq: [
          { question: 'How do you reach a house on steep ground by the sea?', answer: 'We carry the equipment in parts, so no vehicle access to the door is needed. Tell us about stairs and how far the parking is.' },
          { question: 'Can a retaining wall be cut?', answer: 'Yes, but only to the engineer’s design, because a retaining wall holds the ground. A diamond saw passes no blows to the wall, so it weakens it no more than the cut itself.' },
        ],
      },
      de: {
        name: 'Kostrena',
        loc: 'in Kostrena',
        sub: 'Betonschneiden und -bohren in Kostrena, von der Grenze zu Rijeka bis zur Bucht von Bakar. Für Einfamilienhäuser am Meer, Apartments und Anbauten.',
        trust: 'Direkt neben dem Osten von Rijeka',
        introTitle: 'Betonschneiden und -bohren in Kostrena',
        intro:
          'Kostrena ist eine Reihe von Einfamilienhäusern und Apartments am steilen Hang zum Meer, östlich von Rijeka. Die Häuser sind oft in Ebenen mit Betondecken und Stützmauern gebaut; typisch sind neue Öffnungen zur Terrasse, Durchbrüche durch Decken und Schnitte beim Umbau von Erdgeschossen zu Apartments.',
        uses: [
          { title: 'Öffnungen zur Terrasse und zum Meer', description: 'Fenster zu Balkontüren erweitern und neue Öffnungen in Betonwänden zur Terrasse, nach Vorgabe des Statikers.' },
          { title: 'Umbau von Erdgeschoss und Keller', description: 'Öffnungen und Durchbrüche, wenn Erdgeschoss, Garage oder Keller zu Wohnraum oder Apartment werden.' },
        ],
        faq: [
          { question: 'Wie kommen Sie zu einem Haus am steilen Hang?', answer: 'Wir tragen die Ausrüstung in Teilen, eine Zufahrt bis zur Tür ist nicht nötig. Sagen Sie uns, ob es Treppen gibt und wie weit der Parkplatz ist.' },
          { question: 'Kann man eine Stützmauer schneiden?', answer: 'Ja, aber nur nach Vorgabe des Statikers, denn die Stützmauer hält das Gelände. Die Diamantsäge überträgt keine Schläge und schwächt die Mauer nicht mehr als der Schnitt selbst.' },
        ],
      },
    },
  },
  {
    slug: 'bakar',
    noGrinding: true,
    nearby: ['Bakar', 'Kukuljanovo', 'Škrljevo', 'Hreljin', 'Praputnjak', 'Krasica', 'Kostrena', 'Kraljevica'],
    copy: {
      hr: {
        name: 'Bakar',
        loc: 'u Bakru',
        sub: 'Rezanje i bušenje betona u Bakru, Kukuljanovu, Škrljevu, Hreljinu, Praputnjaku i Krasici. Za obiteljske kuće, stare kuće u Bakru i hale u poslovnoj zoni Kukuljanovo.',
        trust: 'Bakar i zona Kukuljanovo',
        introTitle: 'Rezanje i bušenje betona u Bakru',
        intro:
          'Grad Bakar čine dvije vrlo različite cjeline: stari grad uz zaljev s kamenim kućama i poslovna zona Kukuljanovo s halama, skladištima i proizvodnim pogonima. U starim kućama važno je rezati bez udaraca, a u halama su česti rezovi i prolazi u debelim armiranobetonskim podovima i zidovima.',
        uses: [
          {
            title: 'Hale i pogoni u Kukuljanovu',
            description: 'Rezanje podova za kanale i temelje strojeva, otvori za nova vrata i prolazi za instalacije kroz armirani beton.',
          },
          {
            title: 'Kuće u starom Bakru i okolnim mjestima',
            description: 'Otvori, stubišta i prolazi za instalacije u kućama kojima su kasnije dodavane betonske ploče, bez udaraca u kameni zid.',
          },
        ],
        faq: [
          {
            question: 'Možete li raditi u hali dok pogon radi?',
            answer: 'Najčešće možemo. Dijamantno rezanje i bušenje ne stvara udarce ni oblak prašine, a mulj od vodenog hlađenja skupljamo. Raspored i zaštitu prostora dogovaramo s vama prije početka.',
          },
          {
            question: 'Koliko debeo pod ili zid možete prerezati?',
            answer: 'Zidnom pilom režemo armirani beton do 730 mm debljine, a krunom bušimo rupe do Ø 160 mm i do 60 cm dubine. Za deblje elemente pošaljite mjere, predložit ćemo rješenje.',
          },
        ],
      },
      en: {
        name: 'Bakar',
        loc: 'in Bakar',
        sub: 'Concrete cutting and drilling in Bakar, Kukuljanovo, Škrljevo, Hreljin, Praputnjak and Krasica. For family homes, old houses in Bakar and halls in the Kukuljanovo business zone.',
        trust: 'Bakar and the Kukuljanovo zone',
        introTitle: 'Concrete cutting and drilling in Bakar',
        intro:
          'Bakar has two very different parts: the old town on the bay with stone houses, and the Kukuljanovo business zone with halls, warehouses and plants. In old houses the cutting must be free of blows; in halls, cuts and holes in thick reinforced concrete floors and walls are common.',
        uses: [
          { title: 'Halls and plants in Kukuljanovo', description: 'Cutting floors for channels and machine bases, openings for new doors and holes for services through reinforced concrete.' },
          { title: 'Houses in old Bakar and nearby villages', description: 'Openings, stairs and service holes in houses with concrete slabs added later, without blows to the stone walls.' },
        ],
        faq: [
          { question: 'Can you work in a hall while it is running?', answer: 'Usually yes. Diamond cutting and drilling create no blows or dust cloud, and we collect the cooling slurry. We agree the schedule and protection before starting.' },
          { question: 'How thick a floor or wall can you cut?', answer: 'We wall-saw reinforced concrete up to 730 mm thick and core drill up to Ø 160 mm and 60 cm deep. For thicker elements send measurements.' },
        ],
      },
      de: {
        name: 'Bakar',
        loc: 'in Bakar',
        sub: 'Betonschneiden und -bohren in Bakar, Kukuljanovo, Škrljevo, Hreljin, Praputnjak und Krasica. Für Einfamilienhäuser, Altbauten in Bakar und Hallen im Gewerbegebiet Kukuljanovo.',
        trust: 'Bakar und Gewerbegebiet Kukuljanovo',
        introTitle: 'Betonschneiden und -bohren in Bakar',
        intro:
          'Bakar besteht aus zwei sehr verschiedenen Teilen: der Altstadt an der Bucht mit Steinhäusern und dem Gewerbegebiet Kukuljanovo mit Hallen, Lagern und Betrieben. In Altbauten muss ohne Schläge geschnitten werden, in Hallen sind Schnitte und Bohrungen in dicken Stahlbetonböden und -wänden üblich.',
        uses: [
          { title: 'Hallen und Betriebe in Kukuljanovo', description: 'Bodenschnitte für Kanäle und Maschinenfundamente, Öffnungen für neue Tore und Durchbrüche für Leitungen durch Stahlbeton.' },
          { title: 'Häuser in der Altstadt und Umgebung', description: 'Öffnungen, Treppen und Durchbrüche in Häusern mit später eingebauten Betondecken, ohne Schläge ins Mauerwerk.' },
        ],
        faq: [
          { question: 'Können Sie in einer Halle im laufenden Betrieb arbeiten?', answer: 'Meist ja. Diamantschneiden und -bohren erzeugt keine Schläge und keine Staubwolke, den Kühlschlamm sammeln wir. Ablauf und Schutz stimmen wir vorher ab.' },
          { question: 'Wie dick darf Boden oder Wand sein?', answer: 'Mit der Wandsäge schneiden wir Stahlbeton bis 730 mm, Kernbohrungen bis Ø 160 mm und 60 cm Tiefe. Für dickere Bauteile senden Sie uns Maße.' },
        ],
      },
    },
  },
  {
    slug: 'gorski-kotar',
    noGrinding: true,
    nearby: ['Delnice', 'Čabar', 'Vrbovsko', 'Fužine', 'Lokve', 'Skrad', 'Ravna Gora', 'Mrkopalj'],
    copy: {
      hr: {
        name: 'Gorski kotar',
        loc: 'u Gorskom kotaru',
        sub: 'Rezanje i bušenje betona u Delnicama, Fužinama, Lokvama, Čabru, Vrbovskom, Skradu, Ravnoj Gori i Mrkoplju. Za kuće, vikendice i obnovu starih objekata.',
        trust: 'Delnice, Fužine, Čabar i okolica',
        introTitle: 'Rezanje i bušenje betona u Gorskom kotaru',
        intro:
          'U Gorskom kotaru mnogo je starijih obiteljskih kuća i vikendica koje se obnavljaju, često s debelim zidovima od kamena i betona. Česti su novi otvori kod preuređenja, prolazi za dimnjake, peći i grijanje te rupe za instalacije kod uvođenja kupaonica i toplinskih pumpi.',
        uses: [
          {
            title: 'Obnova kuća i vikendica',
            description: 'Novi otvori za vrata i prozore te spajanje prostorija kod preuređenja starijih kuća.',
          },
          {
            title: 'Grijanje, dimnjaci i instalacije',
            description: 'Prolazi kroz zidove i ploče za dimovodne cijevi, grijanje, toplinske pumpe, vodovod i odvodnju.',
          },
        ],
        faq: [
          {
            question: 'Možete li raditi zimi?',
            answer: 'Unutra možemo. Režemo i bušimo s vodenim hlađenjem, pa vanjski radovi na temperaturi ispod nule nisu mogući. Njih planiramo za topliji dio godine.',
          },
          {
            question: 'Dolazite li u Gorski kotar?',
            answer: 'Dolazimo. Autocestom je Gorski kotar blizu Rijeke, ali pošaljite fotografije i mjere unaprijed, da dođemo s pravom opremom i posao napravimo u jednom dolasku.',
          },
        ],
      },
      en: {
        name: 'Gorski kotar',
        loc: 'in Gorski kotar',
        sub: 'Concrete cutting and drilling in Delnice, Fužine, Lokve, Čabar, Vrbovsko, Skrad, Ravna Gora and Mrkopalj. For houses, holiday cottages and renovation of older buildings.',
        trust: 'Delnice, Fužine, Čabar and around',
        introTitle: 'Concrete cutting and drilling in Gorski kotar',
        intro:
          'Gorski kotar has many older family houses and holiday cottages being renovated, often with thick stone and concrete walls. Typical jobs are new openings, holes for chimneys, stoves and heating, and service holes when bathrooms and heat pumps are added.',
        uses: [
          { title: 'Renovating houses and cottages', description: 'New door and window openings and joining rooms when older houses are converted.' },
          { title: 'Heating, chimneys and services', description: 'Holes through walls and slabs for flue pipes, heating, heat pumps, plumbing and drainage.' },
        ],
        faq: [
          { question: 'Can you work in winter?', answer: 'Indoors, yes. We cut and drill with water cooling, so outdoor work below freezing is not possible; we plan it for the warmer part of the year.' },
          { question: 'Do you come to Gorski kotar?', answer: 'Yes. It is close to Rijeka by motorway, but send photos and measurements in advance so we bring the right equipment and finish in one visit.' },
        ],
      },
      de: {
        name: 'Gorski kotar',
        loc: 'im Gorski kotar',
        sub: 'Betonschneiden und -bohren in Delnice, Fužine, Lokve, Čabar, Vrbovsko, Skrad, Ravna Gora und Mrkopalj. Für Häuser, Ferienhäuser und die Sanierung älterer Gebäude.',
        trust: 'Delnice, Fužine, Čabar und Umgebung',
        introTitle: 'Betonschneiden und -bohren im Gorski kotar',
        intro:
          'Im Gorski kotar werden viele ältere Einfamilien- und Ferienhäuser saniert, oft mit dicken Wänden aus Stein und Beton. Typisch sind neue Öffnungen, Durchbrüche für Kamine, Öfen und Heizung sowie Bohrungen für Leitungen beim Einbau von Bädern und Wärmepumpen.',
        uses: [
          { title: 'Sanierung von Häusern und Ferienhäusern', description: 'Neue Tür- und Fensteröffnungen und das Verbinden von Räumen beim Umbau älterer Häuser.' },
          { title: 'Heizung, Kamine und Leitungen', description: 'Durchbrüche in Wänden und Decken für Rauchrohre, Heizung, Wärmepumpen, Wasser und Abwasser.' },
        ],
        faq: [
          { question: 'Arbeiten Sie auch im Winter?', answer: 'Innen ja. Wir arbeiten wassergekühlt, daher sind Außenarbeiten bei Frost nicht möglich; diese planen wir für die wärmere Jahreszeit.' },
          { question: 'Kommen Sie in den Gorski kotar?', answer: 'Ja. Über die Autobahn ist es nah an Rijeka, aber senden Sie vorab Fotos und Maße, damit wir mit der richtigen Ausrüstung kommen.' },
        ],
      },
    },
  },
  {
    slug: 'istra',
    noGrinding: true,
    nearby: ['Pula', 'Rovinj', 'Poreč', 'Pazin', 'Labin', 'Umag', 'Buzet', 'Opatija'],
    copy: {
      hr: {
        name: 'Istra',
        loc: 'u Istri',
        sub: 'Rezanje i bušenje betona u Puli, Rovinju, Poreču, Pazinu, Labinu i ostatku Istre. Za obnovu kamenih kuća, vile s bazenima i veće građevinske zahvate.',
        trust: 'Po dogovoru u cijeloj Istri',
        introTitle: 'Rezanje i bušenje betona u Istri',
        intro:
          'Kroz tunel Učka Istra nam je blizu. U Istri se mnogo obnavljaju stare kamene kuće i grade vile s bazenima za iznajmljivanje, pa su česti novi otvori u kamenim i betonskim zidovima, rezanje betonskih ploča kod pregradnje i prolazi za instalacije bazena i klimatizacije. U Istru dolazimo po dogovoru, najlakše kad se u jednom dolasku napravi cijeli posao.',
        uses: [
          {
            title: 'Obnova kamenih kuća',
            description: 'Novi otvori i proširenja u kamenim zidovima i betonskim pločama dodanim kroz godine, bez udaraca u stari zid.',
          },
          {
            title: 'Vile s bazenima i apartmani',
            description: 'Prolazi za cijevi bazena, strojarnice i klimatizaciju te otvori za staklene stijene prema terasi.',
          },
        ],
        faq: [
          {
            question: 'Dolazite li u Istru i za manji posao?',
            answer: 'Dolazimo po dogovoru. Pošaljite fotografije i mjere svih rezova i rupa, pa ćemo ih napraviti u jednom dolasku i lakše uskladiti termin.',
          },
          {
            question: 'Možete li rezati kameni zid?',
            answer: 'Dijamantni alat reže i prirodni kamen. Kod starih zidova najprije pogledamo zid i spojeve, jer o vezivu i stanju zida ovisi kako ćemo raditi. Za otvor u nosivom zidu treba rješenje statičara.',
          },
        ],
      },
      en: {
        name: 'Istria',
        loc: 'in Istria',
        sub: 'Concrete cutting and drilling in Pula, Rovinj, Poreč, Pazin, Labin and the rest of Istria. For renovating stone houses, villas with pools and larger building jobs.',
        trust: 'All of Istria by arrangement',
        introTitle: 'Concrete cutting and drilling in Istria',
        intro:
          'Through the Učka tunnel, Istria is close to us. Many old stone houses are being restored there and villas with pools built for rental, so new openings in stone and concrete walls, cutting slabs during conversions and holes for pool and air-conditioning services are common. We come to Istria by arrangement, ideally doing the whole job in one visit.',
        uses: [
          { title: 'Restoring stone houses', description: 'New and widened openings in stone walls and concrete slabs added over the years, without blows to the old wall.' },
          { title: 'Villas with pools and apartments', description: 'Holes for pool pipework, plant rooms and air conditioning, and openings for glass walls towards the terrace.' },
        ],
        faq: [
          { question: 'Do you come to Istria for smaller jobs?', answer: 'By arrangement. Send photos and measurements of all cuts and holes, and we do them in one visit.' },
          { question: 'Can you cut a stone wall?', answer: 'Diamond tools cut natural stone too. With old walls we first look at the wall and joints, because the mortar and condition decide how we work. An opening in a load-bearing wall needs an engineer’s design.' },
        ],
      },
      de: {
        name: 'Istrien',
        loc: 'in Istrien',
        sub: 'Betonschneiden und -bohren in Pula, Rovinj, Poreč, Pazin, Labin und im übrigen Istrien. Für die Sanierung von Steinhäusern, Villen mit Pool und größere Bauvorhaben.',
        trust: 'Ganz Istrien nach Vereinbarung',
        introTitle: 'Betonschneiden und -bohren in Istrien',
        intro:
          'Durch den Učka-Tunnel ist Istrien nah. Dort werden viele alte Steinhäuser saniert und Villen mit Pool für die Vermietung gebaut; häufig sind neue Öffnungen in Stein- und Betonwänden, Schnitte in Decken beim Umbau und Durchbrüche für Pool- und Klimatechnik. Nach Istrien kommen wir nach Vereinbarung, am besten für den ganzen Auftrag an einem Termin.',
        uses: [
          { title: 'Sanierung von Steinhäusern', description: 'Neue und erweiterte Öffnungen in Steinmauern und später eingebauten Betondecken, ohne Schläge ins alte Mauerwerk.' },
          { title: 'Villen mit Pool und Apartments', description: 'Durchbrüche für Poolleitungen, Technikräume und Klimaanlagen sowie Öffnungen für Glaswände zur Terrasse.' },
        ],
        faq: [
          { question: 'Kommen Sie auch für kleinere Arbeiten nach Istrien?', answer: 'Nach Vereinbarung. Senden Sie Fotos und Maße aller Schnitte und Bohrungen, dann erledigen wir alles bei einem Einsatz.' },
          { question: 'Können Sie eine Steinmauer schneiden?', answer: 'Diamantwerkzeug schneidet auch Naturstein. Bei alten Mauern prüfen wir zuerst Mauer und Fugen. Für eine Öffnung in einer tragenden Wand ist die Lösung eines Statikers nötig.' },
        ],
      },
    },
  },
];

const SHARED: Record<
  Lang,
  {
    breadcrumb: (n: string) => string;
    title: (n: string) => string;
    // Towns without their own grinding page: the page covers all three services.
    allBreadcrumb: (n: string) => string;
    allTitle: (n: string) => string;
    allH1: (t: TownCopy) => string;
    subGrind: string;
    trustGrind: string;
    description: (t: TownCopy) => string;
    badge: string;
    h1: (t: TownCopy) => string;
    cta: [string, string];
    trust: [string, string];
    usesTitle: (t: TownCopy) => string;
    uses: [Item, Item];
    whyTitle: string;
    whyIntro: string;
    why: Item[];
    benefitsTitle: string;
    benefits: Item[];
    areaTitle: (n: string) => string;
    areaIntro: (t: TownCopy) => string;
    faqTitle: (t: TownCopy) => string;
    faq: QA[];
    grindFaq: (t: TownCopy) => QA;
    ctaTitle: (t: TownCopy) => string;
    ctaText: string;
  }
> = {
  hr: {
    breadcrumb: (n) => `Rezanje i bušenje betona ${n}`,
    allBreadcrumb: (n) => `Rezanje, bušenje i brušenje betona ${n}`,
    allTitle: (n) => `Rezanje, bušenje i brušenje betona ${n} | PDC`,
    allH1: (t) => `Rezanje, bušenje i brušenje betona ${t.loc}`,
    subGrind: 'Brusimo i poliramo i betonske podove: garaže, terase, stepenice, hale i stanove.',
    trustGrind: 'Brušenje i poliranje podova',
    title: (n) => `Rezanje i bušenje betona ${n} | Dijamantno rezanje – PDC`,
    description: (t) =>
      `Dijamantno rezanje, bušenje i brušenje betona ${t.loc}: otvori za vrata i prozore, rupe za klimu i instalacije, brušeni podovi. Rez do 730 mm, rupe Ø 32–160 mm.`,
    badge: 'Rezanje, bušenje i brušenje betona',
    h1: (t) => `Rezanje i bušenje betona ${t.loc}`,
    cta: ['Zatražite ponudu', 'Nazovite odmah'],
    trust: ['Rez do 730 mm debljine', 'Rupe Ø 32–160 mm, do 60 cm'],
    usesTitle: (t) => `Što najčešće režemo i bušimo ${t.loc}`,
    uses: [
      {
        title: 'Otvori za vrata, prozore i stubišta',
        description:
          'Zidnom pilom Husqvarna WS 482 HF režemo armirani beton do 730 mm debljine. Za otvore u nosivim zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju.',
      },
      {
        title: 'Rupe za napu, klimu i instalacije',
        description:
          'Dijamantnom krunom bušimo rupe od Ø 32 do Ø 160 mm i do 60 cm dubine, kroz zidove i ploče, bez lomljenja pločica i žbuke oko rupe.',
      },
    ],
    whyTitle: 'Zašto dijamantno rezanje umjesto štemanja',
    whyIntro: 'Dijamantni alat beton reže, a ne razbija, pa se ostatak zgrade ne trese, a rub ostaje ravan.',
    why: [
      {
        title: 'Bez udaraca u konstrukciju',
        description: 'Pila i kruna ne prenose udarne vibracije na susjedne zidove i ploče, pa ne nastaju pukotine kakve ostavlja štemanje.',
      },
      {
        title: 'Ravan rub bez dorade',
        description: 'Rezovi su ravni i pravokutni, a rupe okrugle i čiste, pa sljedeći majstor nastavlja bez dodatnog popravljanja.',
      },
      {
        title: 'Vodeno hlađenje',
        description: 'Voda veže prašinu, a mulj skupljamo, pa radimo i u useljenim stanovima. Zaštita namještaja i podova po dogovoru.',
      },
    ],
    benefitsTitle: 'Oprema s kojom dolazimo',
    benefits: [
      {
        title: 'Zidna pila Husqvarna WS 482 HF',
        description: 'Reže armirani beton do 730 mm debljine, tiše i čišće od štemanja. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.',
      },
      {
        title: 'Bušilica Husqvarna DM 400 na stalku',
        description: 'Rupe od Ø 32 do Ø 160 mm i do 60 cm dubine, s vodenim hlađenjem, kroz zidove i ploče.',
      },
    ],
    areaTitle: (n) => `Područje rada – ${n} i okolica`,
    areaIntro: (t) => `Režemo, bušimo i brusimo ${t.loc} i u okolnim mjestima, a po dogovoru i na cijelom Kvarneru.`,
    faqTitle: (t) => `Česta pitanja o rezanju, bušenju i brušenju betona ${t.loc}`,
    faq: [
      {
        question: 'Do koje debljine režete i koliko velike rupe bušite?',
        answer:
          'Zidnom pilom režemo armirani beton do 730 mm debljine. Krunom bušimo rupe od Ø 32 do Ø 160 mm i do 60 cm dubine. Za veće zahvate pošaljite mjere i fotografije.',
      },
      {
        question: 'Je li odvoz šute uključen?',
        answer: 'Po dogovoru. U ponudi piše je li odvoz uključen ili ga preuzima drugi izvođač.',
      },
    ],
    grindFaq: (t) => ({ question: `Brusite li i betonske podove ${t.loc}?`, answer: 'Brusimo. Podove brusimo i poliramo Husqvarna PG 5 brusilicom spojenom na industrijski usisavač, praktički bez prašine: garaže, terase, stepenice, hale i stanove. Pošaljite približnu kvadraturu i fotografije poda.' }),
    ctaTitle: (t) => `Trebate rezanje, bušenje ili brušenje betona ${t.loc}?`,
    ctaText: 'Za rezanje i bušenje pošaljite fotografije i mjere, a za brušenje kvadraturu i fotografije poda. Javljamo se s prijedlogom izvedbe i ponudom.',
  },
  en: {
    breadcrumb: (n) => `Concrete cutting & drilling ${n}`,
    allBreadcrumb: (n) => `Concrete cutting, drilling & grinding ${n}`,
    allTitle: (n) => `Concrete Cutting, Drilling & Grinding ${n} | PDC`,
    allH1: (t) => `Concrete cutting, drilling and grinding ${t.loc}`,
    subGrind: 'We also grind and polish concrete floors: garages, terraces, stairs, halls and homes.',
    trustGrind: 'Floor grinding and polishing',
    title: (n) => `Concrete Cutting & Core Drilling ${n} | PDC`,
    description: (t) =>
      `Diamond cutting, core drilling and grinding of concrete ${t.loc}: door and window openings, holes for air conditioning and services, ground floors. Cuts up to 730 mm, holes Ø 32–160 mm.`,
    badge: 'Concrete cutting, drilling & grinding',
    h1: (t) => `Concrete cutting and core drilling ${t.loc}`,
    cta: ['Request a quote', 'Call us'],
    trust: ['Cuts up to 730 mm thick', 'Holes Ø 32–160 mm, up to 60 cm'],
    usesTitle: (t) => `What we cut and drill most often ${t.loc}`,
    uses: [
      {
        title: 'Openings for doors, windows and stairs',
        description:
          'With the Husqvarna WS 482 HF wall saw we cut reinforced concrete up to 730 mm thick. For openings in load-bearing walls, the structural engineer defines the solution and lintel; we cut to that design.',
      },
      {
        title: 'Holes for hoods, air conditioning and services',
        description: 'We core drill holes from Ø 32 to Ø 160 mm and up to 60 cm deep through walls and slabs, without breaking tiles or plaster around the hole.',
      },
    ],
    whyTitle: 'Why diamond cutting instead of jackhammering',
    whyIntro: 'Diamond tools cut concrete rather than break it, so the rest of the building does not shake and the edge stays straight.',
    why: [
      { title: 'No impact on the structure', description: 'Saws and core bits do not pass shock vibration to neighbouring walls and slabs, so there are no cracks like those from jackhammering.' },
      { title: 'Clean edges, no rework', description: 'Cuts are straight and square and holes are round and clean, so the next trade can carry on without repairs.' },
      { title: 'Water cooling', description: 'Water binds the dust and we collect the slurry, so we can work in lived-in homes. Furniture protection by arrangement.' },
    ],
    benefitsTitle: 'The equipment we bring',
    benefits: [
      { title: 'Husqvarna WS 482 HF wall saw', description: 'Cuts reinforced concrete up to 730 mm thick, quieter and cleaner than jackhammering. For thicker elements send measurements and photos.' },
      { title: 'Husqvarna DM 400 core drill on stand', description: 'Holes from Ø 32 to Ø 160 mm and up to 60 cm deep, water-cooled, through walls and slabs.' },
    ],
    areaTitle: (n) => `Service area – ${n} and surroundings`,
    areaIntro: (t) => `We cut, drill and grind ${t.loc} and nearby, and by arrangement across Kvarner.`,
    faqTitle: (t) => `FAQ about concrete cutting, drilling and grinding ${t.loc}`,
    faq: [
      { question: 'How thick can you cut and how large can you drill?', answer: 'We wall-saw reinforced concrete up to 730 mm thick and core drill holes from Ø 32 to Ø 160 mm, up to 60 cm deep. For larger jobs send measurements and photos.' },
      { question: 'Is rubble removal included?', answer: 'By arrangement. The quote states whether removal is included or handled by another contractor.' },
    ],
    grindFaq: (t) => ({ question: `Do you also grind concrete floors ${t.loc}?`, answer: 'Yes. We grind and polish floors with a Husqvarna PG 5 grinder connected to an industrial vacuum, virtually dust-free: garages, terraces, stairs, halls and homes. Send the approximate area and photos of the floor.' }),
    ctaTitle: (t) => `Need concrete cutting, drilling or grinding ${t.loc}?`,
    ctaText: 'For cutting and drilling send photos and measurements; for grinding, the floor area and photos of the floor. We reply with a proposal and a quote.',
  },
  de: {
    breadcrumb: (n) => `Betonschneiden & Kernbohren ${n}`,
    allBreadcrumb: (n) => `Beton schneiden, bohren & schleifen ${n}`,
    allTitle: (n) => `Beton schneiden, bohren & schleifen ${n} | PDC`,
    allH1: (t) => `Beton schneiden, bohren und schleifen ${t.loc}`,
    subGrind: 'Wir schleifen und polieren auch Betonböden: Garagen, Terrassen, Treppen, Hallen und Wohnungen.',
    trustGrind: 'Böden schleifen und polieren',
    title: (n) => `Betonschneiden & Kernbohren ${n} | PDC`,
    description: (t) =>
      `Diamantschneiden, Kernbohren und Schleifen von Beton ${t.loc}: Öffnungen für Türen und Fenster, Bohrungen für Klima und Leitungen, geschliffene Böden. Schnitt bis 730 mm, Bohrungen Ø 32–160 mm.`,
    badge: 'Beton schneiden, bohren & schleifen',
    h1: (t) => `Betonschneiden und Kernbohren ${t.loc}`,
    cta: ['Angebot anfordern', 'Rufen Sie uns an'],
    trust: ['Schnitt bis 730 mm Stärke', 'Bohrungen Ø 32–160 mm, bis 60 cm'],
    usesTitle: (t) => `Was wir ${t.loc} am häufigsten schneiden und bohren`,
    uses: [
      {
        title: 'Öffnungen für Türen, Fenster und Treppen',
        description:
          'Mit der Wandsäge Husqvarna WS 482 HF schneiden wir Stahlbeton bis 730 mm Stärke. Bei tragenden Wänden legt der Statiker Lösung und Sturz fest; wir schneiden danach.',
      },
      {
        title: 'Bohrungen für Dunstabzug, Klima und Leitungen',
        description: 'Kernbohrungen von Ø 32 bis Ø 160 mm und bis 60 cm tief durch Wände und Decken, ohne Fliesen und Putz rund um das Loch zu beschädigen.',
      },
    ],
    whyTitle: 'Warum Diamantschneiden statt Stemmen',
    whyIntro: 'Diamantwerkzeug schneidet Beton, statt ihn zu zerschlagen: Das Gebäude zittert nicht und die Kante bleibt gerade.',
    why: [
      { title: 'Keine Schläge auf die Konstruktion', description: 'Säge und Bohrkrone übertragen keine Schlagvibrationen auf Nachbarwände und Decken, es entstehen keine Risse wie beim Stemmen.' },
      { title: 'Saubere Kanten ohne Nacharbeit', description: 'Schnitte sind gerade und rechtwinklig, Bohrungen rund und sauber, der nächste Handwerker kann direkt weitermachen.' },
      { title: 'Wasserkühlung', description: 'Wasser bindet den Staub, den Schlamm sammeln wir auf, daher auch in bewohnten Räumen. Möbelschutz nach Vereinbarung.' },
    ],
    benefitsTitle: 'Unsere Ausrüstung',
    benefits: [
      { title: 'Wandsäge Husqvarna WS 482 HF', description: 'Schneidet Stahlbeton bis 730 mm Stärke, leiser und sauberer als Stemmen. Für dickere Bauteile senden Sie uns Maße und Fotos.' },
      { title: 'Kernbohrgerät Husqvarna DM 400 im Ständer', description: 'Bohrungen von Ø 32 bis Ø 160 mm und bis 60 cm tief, wassergekühlt, durch Wände und Decken.' },
    ],
    areaTitle: (n) => `Einsatzgebiet – ${n} und Umgebung`,
    areaIntro: (t) => `Wir schneiden, bohren und schleifen ${t.loc} und Umgebung, nach Vereinbarung in der ganzen Kvarner-Region.`,
    faqTitle: (t) => `Häufige Fragen zum Schneiden, Bohren und Schleifen von Beton ${t.loc}`,
    faq: [
      { question: 'Wie dick schneiden und wie groß bohren Sie?', answer: 'Mit der Wandsäge schneiden wir Stahlbeton bis 730 mm Stärke, Kernbohrungen von Ø 32 bis Ø 160 mm und bis 60 cm tief. Für größere Arbeiten senden Sie uns Maße und Fotos.' },
      { question: 'Ist der Schuttabtransport enthalten?', answer: 'Nach Vereinbarung. Im Angebot steht, ob der Abtransport enthalten ist oder von einem anderen Unternehmer übernommen wird.' },
    ],
    grindFaq: (t) => ({ question: `Schleifen Sie auch Betonböden ${t.loc}?`, answer: 'Ja. Wir schleifen und polieren Böden mit dem Husqvarna PG 5 und angeschlossenem Industriesauger, nahezu staubfrei: Garagen, Terrassen, Treppen, Hallen und Wohnungen. Senden Sie ungefähre Fläche und Fotos des Bodens.' }),
    ctaTitle: (t) => `Benötigen Sie Betonschneiden, Kernbohren oder Betonschleifen ${t.loc}?`,
    ctaText: 'Für Schneiden und Bohren senden Sie Fotos und Maße, fürs Schleifen Fläche und Fotos des Bodens. Wir melden uns mit Vorschlag und Angebot.',
  },
};

export const cuttingSlug = (town: string) => `rezanje-i-busenje-betona-${town}`;

function makeCuttingPage(town: Town, lang: Lang): LandingPageContent {
  const t = town.copy[lang];
  const s = SHARED[lang];
  return {
    slug: cuttingSlug(town.slug),
    breadcrumb: s.allBreadcrumb(t.name),
    serviceGroup: CUTTING_GROUP,
    town: town.slug,
    meta: { title: s.allTitle(t.name), description: s.description(t) },
    hero: {
      badge: s.badge,
      h1: s.allH1(t),
      subtitle: `${t.sub} ${s.subGrind}`,
      ctaPrimary: s.cta[0],
      ctaSecondary: s.cta[1],
      imageKey: 'diamondCutting',
      trustPoints: [t.trust, s.trust[0], s.trustGrind],
    },
    localIntro: { title: t.introTitle, text: t.intro },
    useCases: {
      title: s.usesTitle(t),
      intro: '',
      items: [...t.uses, ...s.uses],
    },
    whyPrecise: { title: s.whyTitle, intro: s.whyIntro, items: s.why },
    benefits: { title: s.benefitsTitle, items: s.benefits },
    serviceArea: { title: s.areaTitle(t.name), intro: s.areaIntro(t), cities: town.nearby },
    faq: { title: s.faqTitle(t), items: [...t.faq, s.grindFaq(t), ...s.faq] },
    finalCta: { title: s.ctaTitle(t), description: s.ctaText },
  };
}

export const townCuttingOrder = TOWNS.map((t) => cuttingSlug(t.slug));

export const townCuttingPages: Record<Lang, Record<string, LandingPageContent>> = {
  hr: Object.fromEntries(TOWNS.map((t) => [cuttingSlug(t.slug), makeCuttingPage(t, 'hr')])),
  en: Object.fromEntries(TOWNS.map((t) => [cuttingSlug(t.slug), makeCuttingPage(t, 'en')])),
  de: Object.fromEntries(TOWNS.map((t) => [cuttingSlug(t.slug), makeCuttingPage(t, 'de')])),
};

// One extra FAQ per grinding town page, written for that town.
export const POLISHING_TOWN_FAQ: Record<string, Record<Lang, QA>> = {
  rijeka: {
    hr: { question: 'Možete li brusiti pod u stanu u zgradi?', answer: 'Možemo. Brusilica je spojena na industrijski usisavač, pa je rad praktički bez prašine i zgrada se ne zapraši. Javite nam ima li zgrada dizalo i kakvo je stubište, da stroj sigurno unesemo.' },
    en: { question: 'Can you grind a floor in a flat in an apartment block?', answer: 'Yes. The grinder is connected to an industrial vacuum, so the work is virtually dust-free and the building stays clean. Tell us whether there is a lift and what the staircase is like, so we can bring the machine in safely.' },
    de: { question: 'Können Sie einen Boden in einer Etagenwohnung schleifen?', answer: 'Ja. Der Schleifer ist an einen Industriesauger angeschlossen, die Arbeit ist nahezu staubfrei. Sagen Sie uns, ob es einen Aufzug gibt und wie das Treppenhaus ist, damit wir die Maschine sicher hineinbringen.' },
  },
  opatija: {
    hr: { question: 'Može li polirani beton na natkrivenu terasu uz more?', answer: 'Može. Na terasama i površinama koje mogu biti mokre ne poliramo do visokog sjaja, nego ostavljamo mat ili polumat završnu obradu, koja je na mokrom sigurnija.' },
    en: { question: 'Can polished concrete go on a covered seaside terrace?', answer: 'Yes. On terraces and surfaces that can get wet we do not polish to high gloss; we leave a matte or satin finish, which is safer when wet.' },
    de: { question: 'Eignet sich polierter Beton für eine überdachte Terrasse am Meer?', answer: 'Ja. Auf Terrassen und Flächen, die nass werden können, polieren wir nicht auf Hochglanz, sondern lassen ein mattes oder seidenmattes Finish, das bei Nässe sicherer ist.' },
  },
  krk: {
    hr: { question: 'Dolazite li s brusilicom u sva mjesta na Krku?', answer: 'Dolazimo na cijeli otok. Za brušenje nam treba struja na objektu, pa javite unaprijed kakav je priključak, da dođemo pripremljeni.' },
    en: { question: 'Do you bring the grinder to every village on Krk?', answer: 'We cover the whole island. Grinding needs power on site, so tell us in advance what connection there is, and we come prepared.' },
    de: { question: 'Kommen Sie mit dem Schleifer in alle Orte auf Krk?', answer: 'Wir kommen auf die ganze Insel. Zum Schleifen brauchen wir Strom vor Ort; sagen Sie uns vorher, welcher Anschluss vorhanden ist.' },
  },
  crikvenica: {
    hr: { question: 'Je li brušenje dobra priprema za mikrocement ili epoksid?', answer: 'Jest, i to je čest razlog brušenja. Brušenjem skidamo slabu površinu i otvaramo pore betona, pa mikrocement ili epoksid bolje prianjaju.' },
    en: { question: 'Is grinding good preparation for microcement or epoxy?', answer: 'Yes, and it is a common reason for grinding. It removes the weak surface layer and opens the pores, so microcement or epoxy bonds better.' },
    de: { question: 'Ist Schleifen eine gute Vorbereitung für Mikrozement oder Epoxid?', answer: 'Ja, das ist ein häufiger Grund. Schleifen entfernt die schwache Oberschicht und öffnet die Poren, so haftet Mikrozement oder Epoxid besser.' },
  },
  viskovo: {
    hr: { question: 'Kada se nova betonska ploča može brusiti?', answer: 'Prema podacima Husqvarne, novi beton je spreman za brušenje 5–7 dana nakon lijevanja. Ako želite brušeni beton kao završni pod, javite se prije betoniranja, da se na vrijeme dogovori kako ploču zaštititi tijekom gradnje.' },
    en: { question: 'When can a new concrete slab be ground?', answer: 'According to Husqvarna, new concrete is ready for grinding 5–7 days after pouring. If you want ground concrete as the final floor, contact us before the pour so the slab can be protected during construction.' },
    de: { question: 'Wann kann eine neue Betonplatte geschliffen werden?', answer: 'Laut Husqvarna ist neuer Beton 5–7 Tage nach dem Gießen schleifbereit. Wenn Sie geschliffenen Beton als fertigen Boden wollen, melden Sie sich vor dem Betonieren, damit die Platte während des Baus geschützt wird.' },
  },
  kastav: {
    hr: { question: 'Može li se brusiti stara betonska ploča ispod pločica?', answer: 'Može. Nakon skidanja pločica grubim alatima uklanjamo ljepilo i izravnavamo ploču. Ako je ploča napukla ili šuplja, to se vidi nakon skidanja, pa predlažemo popravak prije brušenja.' },
    en: { question: 'Can an old slab under tiles be ground?', answer: 'Yes. After the tiles come off we remove the adhesive with coarse tools and level the slab. If it is cracked or hollow, that shows once it is uncovered, and we propose a repair before grinding.' },
    de: { question: 'Kann eine alte Betonplatte unter Fliesen geschliffen werden?', answer: 'Ja. Nach dem Entfernen der Fliesen tragen wir den Kleber mit groben Werkzeugen ab und ebnen die Platte. Ist sie gerissen oder hohl, schlagen wir vor dem Schleifen eine Reparatur vor.' },
  },
  'novi-vinodolski': {
    hr: { question: 'Je li brušeni beton dobar pod za apartmane?', answer: 'Jest. Nema fuga u kojima se skuplja pijesak, ne praši se i čisti se vodom. Kad se nakon nekoliko sezona pojavi patina, pod se ponovno ispolira bez novih slojeva.' },
    en: { question: 'Is ground concrete a good floor for holiday apartments?', answer: 'Yes. There are no grout lines to trap sand, it does not dust and it cleans with water. When a patina appears after a few seasons, the floor can be re-polished without new layers.' },
    de: { question: 'Ist geschliffener Beton ein guter Boden für Ferienwohnungen?', answer: 'Ja. Keine Fugen, in denen sich Sand sammelt, kein Staub, Reinigung mit Wasser. Zeigt sich nach einigen Saisons Patina, wird der Boden ohne neue Schichten nachpoliert.' },
  },
};

// ---------------------------------------------------------------------------
// Detailed grinding pages. Rendered with the grinding layout (GrindingPageBody),
// which shows useCases, finishes, steps, equipment, standards and the FAQ.

const KVARNER = ['Rijeka', 'Viškovo', 'Kastav', 'Opatija', 'Crikvenica', 'Krk', 'Novi Vinodolski', 'Kvarner'];

const GRINDER_EQUIPMENT: Record<Lang, NonNullable<LandingPageContent['equipment']>> = {
  hr: {
    title: 'Oprema – Husqvarna PG 5 i industrijski usisavač',
    intro: 'Brusimo Husqvarna PG 5 planetarnom brusilicom spojenom na industrijski usisavač s finom filtracijom. Prašina se skuplja na izvoru, pa je rad praktički bez prašine.',
    items: [
      { imageKey: 'concreteGrinder', alt: 'Husqvarna PG 5 planetarna brusilica za beton', caption: 'Husqvarna PG 5 – planetarna brusilica za ravnomjerno brušenje i poliranje.' },
      { imageKey: 'concreteGrinderHeads', alt: 'Brusne glave i zaštitni vijenac za usisavanje prašine', caption: 'Rotirajuće brusne glave i vijenac spojen na usisavač.' },
    ],
  },
  en: {
    title: 'Equipment – Husqvarna PG 5 and industrial vacuum',
    intro: 'We grind with a Husqvarna PG 5 planetary grinder connected to an industrial vacuum with fine filtration. Dust is captured at the source, so the work is virtually dust-free.',
    items: [
      { imageKey: 'concreteGrinder', alt: 'Husqvarna PG 5 planetary concrete grinder', caption: 'Husqvarna PG 5 – planetary grinder for even grinding and polishing.' },
      { imageKey: 'concreteGrinderHeads', alt: 'Grinding heads and dust-extraction skirt', caption: 'Rotating grinding heads and a skirt connected to the vacuum.' },
    ],
  },
  de: {
    title: 'Ausrüstung – Husqvarna PG 5 und Industriesauger',
    intro: 'Wir schleifen mit dem Husqvarna PG 5 Planetenschleifer, angeschlossen an einen Industriesauger mit Feinfilter. Der Staub wird an der Quelle erfasst, die Arbeit ist nahezu staubfrei.',
    items: [
      { imageKey: 'concreteGrinder', alt: 'Husqvarna PG 5 Planeten-Betonschleifer', caption: 'Husqvarna PG 5 – Planetenschleifer für gleichmäßiges Schleifen und Polieren.' },
      { imageKey: 'concreteGrinderHeads', alt: 'Schleifköpfe und Absaugschürze', caption: 'Rotierende Schleifköpfe und eine an den Sauger angeschlossene Schürze.' },
    ],
  },
};

type GrindingTopic = {
  slug: string;
  copy: Record<
    Lang,
    {
      breadcrumb: string;
      title: string;
      description: string;
      badge: string;
      h1: string;
      subtitle: string;
      trust: string[];
      usesTitle: string;
      usesIntro: string;
      uses: Item[];
      faqTitle: string;
      faq: QA[];
      ctaTitle: string;
      ctaText: string;
    }
  >;
};

const CTA = { hr: ['Zatražite ponudu', 'Nazovite odmah'], en: ['Request a quote', 'Call us'], de: ['Angebot anfordern', 'Rufen Sie uns an'] } as const;
const AREA = {
  hr: { title: 'Područje rada – Rijeka i Kvarner', intro: 'Brusimo u Rijeci i okolici te na cijelom Kvarneru.' },
  en: { title: 'Service area – Rijeka and Kvarner', intro: 'We grind in Rijeka and the surrounding area, and across Kvarner.' },
  de: { title: 'Einsatzgebiet – Rijeka und Kvarner', intro: 'Wir schleifen in Rijeka und Umgebung sowie in der ganzen Kvarner-Region.' },
};

const GRINDING_TOPICS: GrindingTopic[] = [
  {
    slug: 'husqvarna-superfloor-polirani-beton',
    copy: {
      hr: {
        breadcrumb: 'Husqvarna Superfloor™ polirani beton',
        title: 'Husqvarna Superfloor™ polirani beton | Rijeka i Kvarner – PDC',
        description:
          'Brušeni i polirani betonski podovi po Husqvarna Superfloor™ postupku: četiri izgleda, od mat do visokog sjaja. Izvođač školovan u Husqvarna centru u Belgiji (2026.).',
        badge: 'Husqvarna Superfloor™',
        h1: 'Husqvarna Superfloor™ – polirani beton po propisanom postupku',
        subtitle:
          'Superfloor™ je Husqvarnin sustav brušenja i poliranja betona: za svaki od četiri izgleda poda propisani su alati, redoslijed, impregnacija i završna zaštita. PDC je Husqvarna Superfloor™ izvođač, školovan u Husqvarna centru u Belgiji (2026.).',
        trust: ['Školovani u Husqvarna centru, Belgija (2026.)', 'Četiri izgleda: Satin, Silver, Gold, Platinum', 'Praktički bez prašine'],
        usesTitle: 'Što je Superfloor™ i po čemu se razlikuje',
        usesIntro:
          'Beton se može brusiti na mnogo načina. Superfloor™ propisuje svaki korak, pa je rezultat predvidljiv: unaprijed znate koliko će se vidjeti kamenog zrna i koliki će biti sjaj.',
        uses: [
          { title: 'Propisan postupak', description: 'Za svaki izgled poda određeni su alati, redoslijed brušenja, impregnacija i završna zaštita, pa rezultat ne ovisi o improvizaciji.' },
          { title: 'Četiri izgleda poda', description: 'Satin, Silver, Gold i Platinum razlikuju se po dubini brušenja (koliko se vidi kameno zrno) i po sjaju. Izgled odaberete prije početka.' },
          { title: 'Ispitana svojstva', description: 'Husqvarna je sustav ispitala na reakciju na požar (A1fl), otpornost na klizanje, odvođenje statičkog elektriciteta i emisije u zrak.' },
          { title: 'Školovani izvođač', description: 'Postupak smo učili u Husqvarna Experience Centru u Athu u Belgiji 2026.: brušenje, poliranje i pripremu betonskih podova.' },
        ],
        faqTitle: 'Česta pitanja o Husqvarna Superfloor™ podovima',
        faq: [
          { question: 'Je li Superfloor™ premaz ili novi sloj na podu?', answer: 'Nije. Superfloor™ je brušenje i poliranje samog betona. Impregnacija ulazi u beton i stvrdnjava ga, a završna zaštita od mrlja je vrlo tanka, pa pod ostaje beton.' },
          { question: 'Koji izgled odabrati?', answer: 'Za garaže, hale i jako opterećene podove obično se bira duboko brušenje (Silver ili Platinum). Za stambene i poslovne prostore u kojima je pod već ravan dobar je Gold. Odluku donosimo zajedno, nakon što pogledamo vaš beton.' },
          { question: 'Može li Superfloor™ na stari beton?', answer: 'Može, ako je ploča dovoljno čvrsta. Stari pod najprije oslobodimo obloga, ljepila i premaza, popravimo pukotine, a onda brusimo po odabranom postupku.' },
          { question: 'Kako se Superfloor™ pod održava?', answer: 'Za svakodnevno čišćenje dovoljan je mop s čistom vodom. Kad se nakon godina pojavi patina, pod se ponovno ispolira, bez rušenja i novih slojeva.' },
        ],
        ctaTitle: 'Želite Superfloor™ pod?',
        ctaText: 'Pošaljite kvadraturu, fotografije poda i koji vam se izgled sviđa. Javljamo se s prijedlogom izvedbe i ponudom.',
      },
      en: {
        breadcrumb: 'Husqvarna Superfloor™ polished concrete',
        title: 'Husqvarna Superfloor™ Polished Concrete | Rijeka & Kvarner – PDC',
        description: 'Ground and polished concrete floors to the Husqvarna Superfloor™ method: four looks from matte to high gloss. Contractor trained at the Husqvarna centre in Belgium (2026).',
        badge: 'Husqvarna Superfloor™',
        h1: 'Husqvarna Superfloor™ – polished concrete by a defined method',
        subtitle: 'Superfloor™ is Husqvarna’s system for grinding and polishing concrete: for each of four floor looks it defines the tools, sequence, densifier and final protection. PDC is a Husqvarna Superfloor™ contractor, trained at the Husqvarna centre in Belgium (2026).',
        trust: ['Trained at the Husqvarna centre, Belgium (2026)', 'Four looks: Satin, Silver, Gold, Platinum', 'Virtually dust-free'],
        usesTitle: 'What Superfloor™ is and how it differs',
        usesIntro: 'Concrete can be ground in many ways. Superfloor™ defines every step, so the result is predictable: you know in advance how much stone will show and how glossy the floor will be.',
        uses: [
          { title: 'A defined method', description: 'Each floor look has set tools, grinding sequence, densifier and final protection, so the result does not depend on improvisation.' },
          { title: 'Four floor looks', description: 'Satin, Silver, Gold and Platinum differ in grinding depth (how much aggregate shows) and gloss. You choose the look before we start.' },
          { title: 'Tested properties', description: 'Husqvarna tested the system for reaction to fire (A1fl), slip resistance, static dissipation and indoor air emissions.' },
          { title: 'Trained contractor', description: 'We learned the method at the Husqvarna Experience Center in Ath, Belgium, in 2026: grinding, polishing and preparing concrete floors.' },
        ],
        faqTitle: 'FAQ about Husqvarna Superfloor™ floors',
        faq: [
          { question: 'Is Superfloor™ a coating or a new layer?', answer: 'No. Superfloor™ is grinding and polishing the concrete itself. The densifier penetrates and hardens the concrete and the stain guard is very thin, so the floor stays concrete.' },
          { question: 'Which look should I choose?', answer: 'Garages, halls and heavily used floors usually get deep grinding (Silver or Platinum). For homes and offices where the floor is already flat, Gold works well. We decide together after seeing your concrete.' },
          { question: 'Can Superfloor™ be done on old concrete?', answer: 'Yes, if the slab is sound. We first strip coverings, adhesive and coatings, repair cracks, then grind to the chosen method.' },
          { question: 'How is a Superfloor™ floor maintained?', answer: 'A mop with clean water is enough day to day. When a patina appears after years, the floor is re-polished without demolition or new layers.' },
        ],
        ctaTitle: 'Want a Superfloor™ floor?',
        ctaText: 'Send the floor area, photos and the look you like. We reply with a proposal and a quote.',
      },
      de: {
        breadcrumb: 'Husqvarna Superfloor™ polierter Beton',
        title: 'Husqvarna Superfloor™ polierter Beton | Rijeka & Kvarner – PDC',
        description: 'Geschliffene und polierte Betonböden nach dem Husqvarna Superfloor™-Verfahren: vier Optiken von matt bis Hochglanz. Ausführung geschult im Husqvarna-Zentrum in Belgien (2026).',
        badge: 'Husqvarna Superfloor™',
        h1: 'Husqvarna Superfloor™ – polierter Beton nach festgelegtem Verfahren',
        subtitle: 'Superfloor™ ist Husqvarnas System zum Schleifen und Polieren von Beton: Für jede der vier Bodenoptiken sind Werkzeuge, Reihenfolge, Verfestiger und Schutz festgelegt. PDC ist Husqvarna Superfloor™-Ausführer, geschult im Husqvarna-Zentrum in Belgien (2026).',
        trust: ['Geschult im Husqvarna-Zentrum, Belgien (2026)', 'Vier Optiken: Satin, Silver, Gold, Platinum', 'Nahezu staubfrei'],
        usesTitle: 'Was Superfloor™ ist und was es unterscheidet',
        usesIntro: 'Beton lässt sich auf viele Arten schleifen. Superfloor™ legt jeden Schritt fest, das Ergebnis ist vorhersehbar: Sie wissen vorher, wie viel Korn sichtbar wird und wie stark der Glanz ist.',
        uses: [
          { title: 'Festgelegtes Verfahren', description: 'Für jede Optik sind Werkzeuge, Schleiffolge, Verfestiger und Schutz vorgegeben, das Ergebnis hängt nicht von Improvisation ab.' },
          { title: 'Vier Bodenoptiken', description: 'Satin, Silver, Gold und Platinum unterscheiden sich in Schleiftiefe (sichtbares Korn) und Glanz. Sie wählen die Optik vor Beginn.' },
          { title: 'Geprüfte Eigenschaften', description: 'Husqvarna hat das System auf Brandverhalten (A1fl), Rutschhemmung, Ableitfähigkeit und Emissionen geprüft.' },
          { title: 'Geschulter Ausführer', description: 'Das Verfahren haben wir 2026 im Husqvarna Experience Center in Ath, Belgien, gelernt: Schleifen, Polieren und Vorbereiten von Betonböden.' },
        ],
        faqTitle: 'Häufige Fragen zu Husqvarna Superfloor™-Böden',
        faq: [
          { question: 'Ist Superfloor™ eine Beschichtung?', answer: 'Nein. Superfloor™ ist das Schleifen und Polieren des Betons selbst. Der Verfestiger dringt ein und härtet, der Fleckschutz ist sehr dünn, der Boden bleibt Beton.' },
          { question: 'Welche Optik soll ich wählen?', answer: 'Garagen, Hallen und stark beanspruchte Böden erhalten meist tiefen Schliff (Silver oder Platinum). Für Wohn- und Büroräume mit ebenem Boden eignet sich Gold. Wir entscheiden gemeinsam, nachdem wir Ihren Beton gesehen haben.' },
          { question: 'Geht Superfloor™ auch auf altem Beton?', answer: 'Ja, wenn die Platte tragfähig ist. Zuerst entfernen wir Beläge, Kleber und Beschichtungen, reparieren Risse und schleifen dann nach dem gewählten Verfahren.' },
          { question: 'Wie wird ein Superfloor™-Boden gepflegt?', answer: 'Im Alltag genügt ein Mopp mit klarem Wasser. Zeigt sich nach Jahren Patina, wird nachpoliert, ohne Abriss und ohne neue Schichten.' },
        ],
        ctaTitle: 'Möchten Sie einen Superfloor™-Boden?',
        ctaText: 'Senden Sie Fläche, Fotos und die gewünschte Optik. Wir melden uns mit Vorschlag und Angebot.',
      },
    },
  },
  {
    slug: 'brusenje-terasa-i-stepenica',
    copy: {
      hr: {
        breadcrumb: 'Brušenje terasa i stepenica',
        title: 'Brušenje terasa i stepenica od betona | Rijeka i Kvarner – PDC',
        description: 'Brušenje betonskih terasa, balkona i stepenica: skidanje starih premaza i ljepila, izravnavanje i završna obrada koja nije skliska. Rijeka, Opatija, Krk, Crikvenica.',
        badge: 'Brušenje terasa i stepenica',
        h1: 'Brušenje betonskih terasa, balkona i stepenica',
        subtitle: 'Terase, balkoni i stepenice od betona najčešće trebaju isto: skinuti stari premaz ili ljepilo, izravnati površinu i dobiti pod koji nije sklizak kad je mokar. Brusimo strojno, uz industrijski usisavač, praktički bez prašine.',
        trust: ['Terase, balkoni, stepenice', 'Mat završna obrada za vanjske površine', 'Praktički bez prašine'],
        usesTitle: 'Što radimo na terasama i stepenicama',
        usesIntro: 'Dosad smo brusili terase, stepenice, hale i hodnike. Na terasama i stubištima najčešće je riječ o ovome:',
        uses: [
          { title: 'Skidanje starih premaza i ljepila', description: 'Uklanjamo boje i premaze koji se ljušte, ostatke ljepila nakon skidanja pločica i tanke slojeve koji su počeli otpadati.' },
          { title: 'Izravnavanje i obnova terase', description: 'Brušenjem skidamo izbočine, prijelaze i istrošen površinski sloj. Postojeći pad za odvod vode ostaje, jer se skida samo tanak sloj.' },
          { title: 'Stepenice i podesti', description: 'Gazišta, čela i podeste brusimo ujednačeno s ostatkom poda. Uz rubove i zidove, gdje velika brusilica ne dohvaća, radimo manjim strojem.' },
          { title: 'Priprema za novi premaz ili oblogu', description: 'Ako na terasu ide nova hidroizolacija, premaz ili pločice, brušenjem dobivamo čistu podlogu na koju novi sloj dobro prianja.' },
        ],
        faqTitle: 'Česta pitanja o brušenju terasa i stepenica',
        faq: [
          { question: 'Je li brušena terasa skliska kad pada kiša?', answer: 'Vanjske površine ne poliramo do visokog sjaja. Ostavljamo mat ili polumat površinu, koja je na mokrom sigurnija od sjajne.' },
          { question: 'Može li se brušenjem popraviti pad terase?', answer: 'Ne. Brušenje skida tek nekoliko milimetara i uklanja manje neravnine. Ako voda stoji na terasi zbog krivog pada, treba izravnavajuća masa ili novi estrih, a rješenje predlažemo nakon pregleda.' },
          { question: 'Brusite li i stepenice u stambenoj zgradi?', answer: 'Brusimo. Unutarnje stepenice i hodnike brusimo uz usisavač, pa se zgrada ne zapraši. Raspored dogovaramo tako da stanari mogu prolaziti.' },
          { question: 'Kada se terasa može koristiti nakon brušenja?', answer: 'Po brušenoj površini može se hodati odmah. Ako nakon brušenja nanosimo impregnaciju ili zaštitu, reći ćemo vam koliko treba pričekati prije korištenja i pranja.' },
        ],
        ctaTitle: 'Trebate obnoviti terasu ili stepenice?',
        ctaText: 'Pošaljite fotografije, približnu kvadraturu ili broj stuba i kratak opis. Javljamo se s prijedlogom i ponudom.',
      },
      en: {
        breadcrumb: 'Terrace & stair grinding',
        title: 'Concrete Terrace & Stair Grinding | Rijeka & Kvarner – PDC',
        description: 'Grinding of concrete terraces, balconies and stairs: removing old coatings and adhesive, levelling, and a finish that is not slippery. Rijeka, Opatija, Krk, Crikvenica.',
        badge: 'Terrace & stair grinding',
        h1: 'Grinding concrete terraces, balconies and stairs',
        subtitle: 'Concrete terraces, balconies and stairs usually need the same: remove an old coating or adhesive, level the surface and get a floor that is not slippery when wet. We machine-grind with an industrial vacuum, virtually dust-free.',
        trust: ['Terraces, balconies, stairs', 'Matte finish for outdoor surfaces', 'Virtually dust-free'],
        usesTitle: 'What we do on terraces and stairs',
        usesIntro: 'So far we have ground terraces, stairs, halls and corridors. On terraces and staircases the work is usually this:',
        uses: [
          { title: 'Removing old coatings and adhesive', description: 'We remove peeling paint and coatings, adhesive left after tiles come off, and thin layers that have started to break away.' },
          { title: 'Levelling and renewing a terrace', description: 'Grinding removes high spots, transitions and the worn surface. The existing drainage fall stays, as only a thin layer is removed.' },
          { title: 'Stairs and landings', description: 'Treads, risers and landings are ground to match the rest of the floor. Along edges and walls, where the big grinder cannot reach, we use a smaller machine.' },
          { title: 'Preparing for a new coating or tiles', description: 'If new waterproofing, coating or tiles go on the terrace, grinding leaves a clean base the new layer bonds to.' },
        ],
        faqTitle: 'FAQ about terrace and stair grinding',
        faq: [
          { question: 'Is a ground terrace slippery in the rain?', answer: 'We do not polish outdoor surfaces to high gloss. We leave a matte or satin finish, which is safer when wet.' },
          { question: 'Can grinding fix the fall of a terrace?', answer: 'No. Grinding removes only a few millimetres and minor unevenness. If water pools because of a wrong fall, a levelling compound or new screed is needed; we propose a solution after seeing it.' },
          { question: 'Do you grind stairs in apartment buildings?', answer: 'Yes. Indoor stairs and corridors are ground with the vacuum attached, so the building stays clean. We plan the work so residents can get through.' },
          { question: 'When can the terrace be used after grinding?', answer: 'You can walk on a ground surface straight away. If we apply a densifier or protection afterwards, we tell you how long to wait before use and washing.' },
        ],
        ctaTitle: 'Need your terrace or stairs renewed?',
        ctaText: 'Send photos, the approximate area or number of steps, and a short description. We reply with a proposal and a quote.',
      },
      de: {
        breadcrumb: 'Terrassen & Treppen schleifen',
        title: 'Betonterrassen & Treppen schleifen | Rijeka & Kvarner – PDC',
        description: 'Schleifen von Betonterrassen, Balkonen und Treppen: alte Beschichtungen und Kleber entfernen, ebnen und ein Finish, das nicht rutschig ist. Rijeka, Opatija, Krk, Crikvenica.',
        badge: 'Terrassen & Treppen schleifen',
        h1: 'Betonterrassen, Balkone und Treppen schleifen',
        subtitle: 'Terrassen, Balkone und Treppen aus Beton brauchen meist dasselbe: alte Beschichtung oder Kleber entfernen, die Fläche ebnen und einen Boden, der bei Nässe nicht rutschig ist. Wir schleifen maschinell mit Industriesauger, nahezu staubfrei.',
        trust: ['Terrassen, Balkone, Treppen', 'Mattes Finish für Außenflächen', 'Nahezu staubfrei'],
        usesTitle: 'Was wir auf Terrassen und Treppen machen',
        usesIntro: 'Bisher haben wir Terrassen, Treppen, Hallen und Flure geschliffen. Auf Terrassen und Treppen geht es meist darum:',
        uses: [
          { title: 'Alte Beschichtungen und Kleber entfernen', description: 'Wir entfernen abblätternde Farben und Beschichtungen, Kleberreste nach dem Fliesenabbruch und dünne Schichten, die sich lösen.' },
          { title: 'Terrasse ebnen und erneuern', description: 'Schleifen entfernt Hochpunkte, Übergänge und die abgenutzte Oberfläche. Das Gefälle bleibt, da nur eine dünne Schicht abgetragen wird.' },
          { title: 'Treppen und Podeste', description: 'Trittstufen, Setzstufen und Podeste schleifen wir passend zum übrigen Boden. An Kanten und Wänden arbeiten wir mit einer kleineren Maschine.' },
          { title: 'Vorbereitung für neue Beschichtung oder Fliesen', description: 'Kommt neue Abdichtung, Beschichtung oder Fliese auf die Terrasse, schafft das Schleifen einen sauberen Untergrund mit guter Haftung.' },
        ],
        faqTitle: 'Häufige Fragen zum Schleifen von Terrassen und Treppen',
        faq: [
          { question: 'Ist eine geschliffene Terrasse bei Regen rutschig?', answer: 'Außenflächen polieren wir nicht auf Hochglanz, sondern lassen sie matt oder seidenmatt, was bei Nässe sicherer ist.' },
          { question: 'Lässt sich das Gefälle durch Schleifen korrigieren?', answer: 'Nein. Schleifen trägt nur wenige Millimeter ab. Steht Wasser wegen falschem Gefälle, braucht es Ausgleichsmasse oder neuen Estrich; eine Lösung schlagen wir nach der Besichtigung vor.' },
          { question: 'Schleifen Sie auch Treppen in Wohnhäusern?', answer: 'Ja. Innentreppen und Flure schleifen wir mit Absaugung, das Haus bleibt sauber. Wir planen so, dass Bewohner durchgehen können.' },
          { question: 'Wann kann die Terrasse nach dem Schleifen genutzt werden?', answer: 'Begehbar ist sie sofort. Tragen wir danach Verfestiger oder Schutz auf, sagen wir Ihnen, wie lange Sie vor Nutzung und Reinigung warten sollten.' },
        ],
        ctaTitle: 'Soll Ihre Terrasse oder Treppe erneuert werden?',
        ctaText: 'Senden Sie Fotos, ungefähre Fläche oder Stufenzahl und eine kurze Beschreibung. Wir melden uns mit Vorschlag und Angebot.',
      },
    },
  },
  {
    slug: 'brusenje-podova-hala-i-garaza',
    copy: {
      hr: {
        breadcrumb: 'Brušenje podova hala i garaža',
        title: 'Brušenje podova hala, garaža i skladišta | Rijeka – PDC',
        description: 'Brušeni i polirani betonski podovi za hale, garaže, skladišta, radionice i hodnike: pod koji se ne praši, lako se čisti i podnosi promet. Rijeka i Kvarner.',
        badge: 'Podovi hala i garaža',
        h1: 'Brušenje betonskih podova hala, garaža i skladišta',
        subtitle: 'Betonski pod koji se praši, upija ulje i teško se čisti možemo pretvoriti u tvrd, zatvoren pod bez premaza koji se ljušti. Brusimo i poliramo podove hala, garaža, skladišta, radionica i hodnika, praktički bez prašine.',
        trust: ['Pod koji se ne praši', 'Bez premaza koji se ljušti', 'Rad u fazama, dio po dio'],
        usesTitle: 'Gdje brušeni pod najviše vrijedi',
        usesIntro: 'Brušenjem najviše dobivaju podovi s puno prometa i prašine:',
        uses: [
          { title: 'Skladišta i hale', description: 'Pod podnosi viličare i paletare, ne otpušta cementnu prašinu na robu i police i lako se strojno pere.' },
          { title: 'Garaže', description: 'Zatvorena površina manje upija ulje i vodu s guma i lakše se čisti od neobrađenog betona.' },
          { title: 'Radionice i servisi', description: 'Umjesto premaza koji se s vremenom ljušti pod udarcima i vrućim gumama, brušeni beton nema sloja koji može otpasti.' },
          { title: 'Hodnici i zajednički prostori', description: 'Hodnici zgrada, poslovnih prostora i ustanova: ujednačen izgled, bez fuga, jednostavno održavanje.' },
        ],
        faqTitle: 'Česta pitanja o brušenju podova hala i garaža',
        faq: [
          { question: 'Možete li brusiti halu u kojoj se radi?', answer: 'Možemo raditi u fazama, dio po dio, tako da ostatak hale radi. Brusimo uz industrijski usisavač, pa prašina ne ide na robu i strojeve.' },
          { question: 'Mogu li se ukloniti mrlje od ulja?', answer: 'Površinske mrlje uklanjaju se brušenjem. Ulje koje je duboko ušlo u beton može ostati djelomično vidljivo, a to procijenimo na probnom dijelu poda.' },
          { question: 'Što je s reškama i pukotinama u podu?', answer: 'Dilatacijske reške ostaju gdje jesu, a možemo ih očistiti i zapuniti. Pukotine i oštećenja popravljamo prije brušenja.' },
          { question: 'Može li se stari epoksid skinuti i pod pretvoriti u brušeni beton?', answer: 'Može. Grubim dijamantnim alatima skidamo epoksid i ostatke ljepila, a zatim pod brusimo i poliramo kao brušeni beton.' },
        ],
        ctaTitle: 'Trebate brušenje poda hale ili garaže?',
        ctaText: 'Pošaljite kvadraturu, fotografije poda i kako se prostor koristi. Javljamo se s prijedlogom izvedbe i ponudom.',
      },
      en: {
        breadcrumb: 'Hall & garage floor grinding',
        title: 'Hall, Garage & Warehouse Floor Grinding | Rijeka – PDC',
        description: 'Ground and polished concrete floors for halls, garages, warehouses, workshops and corridors: a floor that does not dust, cleans easily and takes traffic. Rijeka and Kvarner.',
        badge: 'Hall & garage floors',
        h1: 'Grinding concrete floors in halls, garages and warehouses',
        subtitle: 'A concrete floor that dusts, soaks up oil and is hard to clean can become a hard, closed floor with no coating to peel. We grind and polish floors in halls, garages, warehouses, workshops and corridors, virtually dust-free.',
        trust: ['A floor that does not dust', 'No coating to peel', 'Work in phases, section by section'],
        usesTitle: 'Where a ground floor pays off most',
        usesIntro: 'Floors with heavy traffic and dust gain most from grinding:',
        uses: [
          { title: 'Warehouses and halls', description: 'The floor takes forklifts and pallet trucks, stops shedding cement dust on goods and racking, and machine-cleans easily.' },
          { title: 'Garages', description: 'A closed surface absorbs less oil and water from tyres and is easier to clean than raw concrete.' },
          { title: 'Workshops and service bays', description: 'Instead of a coating that peels under impacts and hot tyres, ground concrete has no layer that can come off.' },
          { title: 'Corridors and common areas', description: 'Corridors in buildings, offices and institutions: an even look, no grout lines, simple maintenance.' },
        ],
        faqTitle: 'FAQ about hall and garage floor grinding',
        faq: [
          { question: 'Can you grind a hall that is in use?', answer: 'We can work in phases, section by section, so the rest of the hall keeps working. We grind with an industrial vacuum, so dust does not settle on goods and machines.' },
          { question: 'Can oil stains be removed?', answer: 'Surface stains are removed by grinding. Oil that has soaked deep may stay partly visible; we assess it on a test area.' },
          { question: 'What about joints and cracks?', answer: 'Expansion joints stay where they are; we can clean and fill them. Cracks and damage are repaired before grinding.' },
          { question: 'Can old epoxy be removed and the floor turned into ground concrete?', answer: 'Yes. Coarse diamond tools remove the epoxy and adhesive, then we grind and polish the floor as ground concrete.' },
        ],
        ctaTitle: 'Need a hall or garage floor ground?',
        ctaText: 'Send the floor area, photos and how the space is used. We reply with a proposal and a quote.',
      },
      de: {
        breadcrumb: 'Hallen- & Garagenböden schleifen',
        title: 'Hallen-, Garagen- & Lagerböden schleifen | Rijeka – PDC',
        description: 'Geschliffene und polierte Betonböden für Hallen, Garagen, Lager, Werkstätten und Flure: staubfrei, leicht zu reinigen und belastbar. Rijeka und Kvarner.',
        badge: 'Hallen- & Garagenböden',
        h1: 'Betonböden in Hallen, Garagen und Lagern schleifen',
        subtitle: 'Ein Betonboden, der staubt, Öl aufsaugt und schwer zu reinigen ist, wird zu einem harten, geschlossenen Boden ohne abblätternde Beschichtung. Wir schleifen und polieren Böden in Hallen, Garagen, Lagern, Werkstätten und Fluren, nahezu staubfrei.',
        trust: ['Boden, der nicht staubt', 'Keine abblätternde Beschichtung', 'Arbeit in Etappen'],
        usesTitle: 'Wo sich ein geschliffener Boden am meisten lohnt',
        usesIntro: 'Am meisten profitieren Böden mit viel Verkehr und Staub:',
        uses: [
          { title: 'Lager und Hallen', description: 'Der Boden verträgt Stapler und Hubwagen, gibt keinen Zementstaub auf Ware und Regale ab und lässt sich maschinell reinigen.' },
          { title: 'Garagen', description: 'Die geschlossene Oberfläche nimmt weniger Öl und Wasser von Reifen auf und ist leichter zu reinigen als roher Beton.' },
          { title: 'Werkstätten', description: 'Statt einer Beschichtung, die unter Schlägen und heißen Reifen abblättert, hat geschliffener Beton keine Schicht, die sich lösen kann.' },
          { title: 'Flure und Gemeinschaftsflächen', description: 'Flure in Wohnhäusern, Büros und Einrichtungen: gleichmäßige Optik, keine Fugen, einfache Pflege.' },
        ],
        faqTitle: 'Häufige Fragen zum Schleifen von Hallen- und Garagenböden',
        faq: [
          { question: 'Können Sie eine Halle im Betrieb schleifen?', answer: 'Wir arbeiten in Etappen, Abschnitt für Abschnitt, der Rest der Halle läuft weiter. Mit Industriesauger setzt sich kein Staub auf Ware und Maschinen.' },
          { question: 'Lassen sich Ölflecken entfernen?', answer: 'Oberflächliche Flecken verschwinden beim Schleifen. Tief eingedrungenes Öl kann teilweise sichtbar bleiben; das prüfen wir an einer Probefläche.' },
          { question: 'Was ist mit Fugen und Rissen?', answer: 'Dehnfugen bleiben, wir können sie reinigen und verfüllen. Risse und Schäden reparieren wir vor dem Schleifen.' },
          { question: 'Kann altes Epoxid entfernt und der Boden zu geschliffenem Beton werden?', answer: 'Ja. Grobe Diamantwerkzeuge tragen Epoxid und Kleber ab, danach schleifen und polieren wir den Boden.' },
        ],
        ctaTitle: 'Soll Ihr Hallen- oder Garagenboden geschliffen werden?',
        ctaText: 'Senden Sie Fläche, Fotos und die Nutzung des Raums. Wir melden uns mit Vorschlag und Angebot.',
      },
    },
  },
];

function makeTopicPage(topic: GrindingTopic, lang: Lang): LandingPageContent {
  const c = topic.copy[lang];
  return {
    slug: topic.slug,
    breadcrumb: c.breadcrumb,
    serviceGroup: POLISHING_GROUP,
    meta: { title: c.title, description: c.description },
    hero: {
      badge: c.badge,
      h1: c.h1,
      subtitle: c.subtitle,
      ctaPrimary: CTA[lang][0],
      ctaSecondary: CTA[lang][1],
      imageKey: 'concreteGrinder',
      trustPoints: c.trust,
    },
    useCases: { title: c.usesTitle, intro: c.usesIntro, items: c.uses },
    // Not shown by the grinding layout; kept for the shared page type.
    whyPrecise: { title: '', intro: '', items: [] },
    benefits: { title: '', items: [] },
    serviceArea: { title: AREA[lang].title, intro: AREA[lang].intro, cities: KVARNER },
    faq: { title: c.faqTitle, items: c.faq },
    finalCta: { title: c.ctaTitle, description: c.ctaText },
    equipment: GRINDER_EQUIPMENT[lang],
  };
}

export const grindingTopicOrder = GRINDING_TOPICS.map((t) => t.slug);

export const grindingTopicPages: Record<Lang, Record<string, LandingPageContent>> = {
  hr: Object.fromEntries(GRINDING_TOPICS.map((t) => [t.slug, makeTopicPage(t, 'hr')])),
  en: Object.fromEntries(GRINDING_TOPICS.map((t) => [t.slug, makeTopicPage(t, 'en')])),
  de: Object.fromEntries(GRINDING_TOPICS.map((t) => [t.slug, makeTopicPage(t, 'de')])),
};
