// B2B landing page content for PDC.
// Audience: general contractors, investors, project managers, site managers,
// engineers and technical decision-makers. Tone is serious, project-oriented,
// B2B — not consumer/home-renovation.

export type B2BLandingPageContent = {
  slug: string;
  breadcrumb: string;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageKey: 'diamondCutting' | 'concreteDrilling' | 'openingCreation';
    trustPoints: string[]; // 3 compact badges
  };
  scenarios: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  whySpecialist: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  whyChoose: {
    title: string;
    items: { title: string; description: string }[];
  };
  cooperation: {
    title: string;
    intro: string;
    bullets: string[];
  };
  siteTypes: {
    title: string;
    intro: string;
    items: string[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    title: string;
    description: string;
  };
  // Cross-link to the related consumer landing page from the previous set.
  relatedConsumerSlug?: string;
};

type B2BPagesByLang = {
  hr: Record<string, B2BLandingPageContent>;
  en: Record<string, B2BLandingPageContent>;
  de: Record<string, B2BLandingPageContent>;
};

export const b2bLandingPages: B2BPagesByLang = {
  hr: {
    'kooperanti-za-rezanje-betona': {
      slug: 'kooperanti-za-rezanje-betona',
      breadcrumb: 'PDC kao kooperant',
      meta: {
        title: 'PDC kao kooperant za rezanje i bušenje betona | Rijeka, Kvarner',
        description:
          'PDC radi kao kooperant (podizvođač) za dijamantno rezanje i bušenje armiranog betona. Zidna pila do 430 mm, bušenje Ø 32–160 mm. Hitni radovi najčešće u roku 24–48 sati.',
      },
      hero: {
        badge: 'Za izvođače i investitore',
        h1: 'PDC kao kooperant za rezanje i bušenje betona',
        subtitle:
          'Glavni izvođač nas angažira za dio posla u armiranom betonu: rezanje zidnom pilom do 430 mm debljine, bušenje Ø 32–160 mm i brušenje podova. Ostale radove ne preuzimamo.',
        ctaPrimary: 'Pošaljite opis posla',
        ctaSecondary: 'Nazovite Branka Gušića',
        imageKey: 'diamondCutting',
        trustPoints: ['Hitni radovi najčešće u roku 24–48 h', 'Rezanje do 430 mm, bušenje do Ø 160 mm', 'Rad prema projektu i statici'],
      },
      scenarios: {
        title: 'Kada nas izvođači zovu',
        intro: 'Kad za posao treba dijamantna oprema koju nemaju ili kad im ponestane ljudi.',
        items: [
          { title: 'Zgrade koje se koriste', description: 'Rezanje i bušenje bez udaraca, tiše od štemanja, u stanovima, uredima i trgovinama koji rade.' },
          { title: 'Kad vašem timu fale ljudi', description: 'Preuzimamo rezanje i bušenje dok vaš tim radi ostalo.' },
          { title: 'Hitne intervencije', description: 'Izmjena projekta ili greška u izvedbi: za hitne radove dolazimo najčešće u roku 24–48 sati.' },
          { title: 'Zahtjevne pozicije', description: 'Rezovi do 430 mm debljine, rad na visini i u skučenim prostorima.' },
          { title: 'Brušenje betonskih podova', description: 'Priprema podloge za epoksid, mikrocement ili završne obloge te polirani beton. Husqvarna Superfloor™ izvođač, školovani u Husqvarna Experience Centru u Athu, Belgija (2026.).' },
        ],
      },
      whySpecialist: {
        title: 'Zašto dijamantna tehnika',
        intro: 'Pila i kruna režu beton i armaturu bez udaraca, pa se vibracije ne prenose na ostatak konstrukcije.',
        items: [
          { title: 'Bez udarnih vibracija', description: 'Važno u starijim zgradama i blizu osjetljive opreme.' },
          { title: 'Ravni rubovi', description: 'Manje dorade, pa stolari, instalateri i zidari mogu odmah nastaviti.' },
        ],
      },
      whyChoose: {
        title: 'Zašto PDC',
        items: [
          { title: 'Specijalizirani podizvođač', description: 'Bavimo se rezanjem, bušenjem i brušenjem betona te selektivnim rušenjem.' },
          { title: 'Rijeka i Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica i Krk. Hitni radovi najčešće u roku 24–48 sati.' },
          { title: 'Oprema', description: 'Zidna pila Husqvarna WS 482 HF (do 430 mm), bušilice Hilti DD 250-E, DD 150-U i Husqvarna DM 400 sa stalkom. Režemo i bušimo s vodenim hlađenjem.' },
          { title: 'Dogovor s voditeljem gradilišta', description: 'Termin, pristup, zaštitu i čišćenje dogovaramo s voditeljem gradilišta. Odvoz otpada po dogovoru.' },
        ],
      },
      cooperation: {
        title: 'Kako surađujemo',
        intro: 'Radimo kao podizvođač glavnog izvođača ili izravno za investitora, za točno dogovoreni dio posla.',
        bullets: [
          'Opseg posla i odgovornost dogovaramo unaprijed',
          'Termine usklađujemo s voditeljem gradilišta',
          'Radimo prema pravilima zaštite na radu gradilišta',
          'Fotografije i kratak opis izvedenih radova na zahtjev',
        ],
      },
      siteTypes: {
        title: 'Na kakvim gradilištima možemo raditi',
        intro: 'Stambeni, poslovni i industrijski objekti.',
        items: [
          'Stambene zgrade u obnovi i nadogradnji',
          'Poslovni i trgovački prostori',
          'Hoteli i turistički objekti',
          'Proizvodne hale i skladišta',
          'Podzemne garaže',
          'Javni objekti',
        ],
      },
      faq: {
        title: 'Česta pitanja izvođača i investitora',
        items: [
          { question: 'Možete li doći samo za jednu fazu?', answer: 'Da. Dolazimo za dogovoreno rezanje, bušenje ili brušenje; ostale radove ne preuzimamo.' },
          { question: 'Kako se dogovara suradnja?', answer: 'Radimo kao podizvođač glavnog izvođača ili izravno za investitora. Opseg i termin upisujemo u ponudu ili ugovor.' },
          { question: 'Koliko brzo možete doći?', answer: 'Za hitne radove u Rijeci i na Kvarneru najčešće u roku 24–48 sati. Planirane radove usklađujemo s rasporedom gradilišta.' },
          { question: 'Što ako je beton deblji od 430 mm?', answer: 'Zidnom pilom režemo do 430 mm debljine. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.' },
          { question: 'Radite li prema projektu i statici?', answer: 'Da. Za otvore u nosivim zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju.' },
        ],
      },
      finalCta: {
        title: 'Trebate kooperanta za rezanje ili bušenje betona?',
        description: 'Pošaljite opis posla, nacrt ili fotografije. Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'industrijsko-rezanje-armiranog-betona': {
      slug: 'industrijsko-rezanje-armiranog-betona',
      breadcrumb: 'Industrijsko rezanje armiranog betona',
      meta: {
        title: 'Industrijsko rezanje armiranog betona | PDC Rijeka',
        description:
          'Dijamantno rezanje armiranog betona u halama, skladištima i garažama, do 430 mm debljine. Bez udaraca, s vodenim hlađenjem, prema pravilima zaštite na radu objekta.',
      },
      hero: {
        badge: 'Industrijski objekti',
        h1: 'Industrijsko rezanje armiranog betona u objektima koji rade',
        subtitle:
          'Režemo podove, zidove i ploče u halama, skladištima i garažama. Radimo bez udaraca, s vodenim hlađenjem i prema pravilima zaštite na radu objekta.',
        ctaPrimary: 'Pošaljite opis posla',
        ctaSecondary: 'Nazovite Branka Gušića',
        imageKey: 'diamondCutting',
        trustPoints: ['Bez udarnih vibracija', 'Rezanje do 430 mm debljine', 'Termini izvan smjene po dogovoru'],
      },
      scenarios: {
        title: 'Tipični zahvati',
        intro: 'Hala ili skladište često radi dok režemo, pa posao planiramo s voditeljem objekta.',
        items: [
          { title: 'Otvori u industrijskim podovima', description: 'Za temelje strojeva, kanale, revizijske otvore i prolaze instalacija.' },
          { title: 'Preuređenje proizvodnje', description: 'Rezovi u zidovima i pločama kod premještanja linija ili ugradnje nove opreme.' },
          { title: 'Garaže i skladišta', description: 'Radimo i ondje gdje je strop nizak, a pristup ograničen.' },
          { title: 'Rad po fazama', description: 'Po zonama, u smjenama, vikendom ili noću, po dogovoru, da ostatak objekta radi.' },
        ],
      },
      whySpecialist: {
        title: 'Zašto dijamantna tehnika u industriji',
        intro: 'Ovdje greška ne košta samo popravak, nego i zastoj proizvodnje.',
        items: [
          { title: 'Bez udarnih vibracija', description: 'Strojevi, mjerna oprema i susjedne konstrukcije ne trpe udarce.' },
          { title: 'Vodeno hlađenje i prihvat mulja', description: 'Manje prašine nego kod štemanja, a mulj skupljamo tijekom rada.' },
          { title: 'Dogovoren termin', description: 'Trajanje, zaštitu opreme i čišćenje dogovaramo unaprijed.' },
        ],
      },
      whyChoose: {
        title: 'Zašto PDC',
        items: [
          { title: 'Zidna pila do 430 mm', description: 'Husqvarna WS 482 HF reže armirani beton do 430 mm debljine. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.' },
          { title: 'Pravila objekta', description: 'Radimo prema pravilima zaštite na radu i internim pravilima objekta, uz dozvole za rad i zaštitnu opremu.' },
          { title: 'Čišćenje nakon rada', description: 'Radno mjesto čistimo od mulja. Odvoz otpada po dogovoru.' },
        ],
      },
      cooperation: {
        title: 'Kako surađujemo na industrijskim projektima',
        intro: 'Angažira nas glavni izvođač ili izravno korisnik objekta, za dogovoreni dio posla.',
        bullets: [
          'Dogovor s voditeljem objekta i glavnim izvođačem',
          'Termini koji ne zaustavljaju proizvodnju',
          'Zaštita okolne opreme dogovorena prije početka',
          'Fotografije izvedenih radova na zahtjev',
        ],
      },
      siteTypes: {
        title: 'U kojim objektima možemo raditi',
        intro: 'U svakom objektu radimo prema njegovim pravilima zaštite na radu.',
        items: [
          'Proizvodne hale',
          'Skladišta i logistički centri',
          'Podzemne garaže i parkirališta',
          'Tehnički prostori i strojarnice',
          'Radionice i servisi',
        ],
      },
      faq: {
        title: 'Česta pitanja o industrijskim zahvatima',
        items: [
          { question: 'Možete li raditi u pogonu koji ne smije stati?', answer: 'Da. Radimo u dogovorenim terminima, i izvan radnog vremena, vikendom ili noću, prema rasporedu objekta.' },
          { question: 'Kako štitite opremu oko mjesta rezanja?', answer: 'Zaštitu okolne opreme dogovaramo prije početka. Režemo s vodenim hlađenjem i prihvatom mulja.' },
          { question: 'Radite li prema pravilima zaštite na radu objekta?', answer: 'Da: dozvole za rad, osobna zaštitna oprema i dogovor s osobom zaduženom za sigurnost.' },
          { question: 'Radite li izvan Rijeke?', answer: 'Za veće projekte i izvan Kvarnera, po dogovoru.' },
        ],
      },
      finalCta: {
        title: 'Planirate rezanje betona u industrijskom objektu?',
        description: 'Pošaljite vrstu objekta, debljinu betona i željeni termin. Javljamo se s prijedlogom izvedbe i ponudom.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'dijamantno-busenje-velikih-profila': {
      slug: 'dijamantno-busenje-velikih-profila',
      breadcrumb: 'Dijamantno bušenje prolaza do Ø 160 mm',
      meta: {
        title: 'Dijamantno bušenje prolaza do Ø 160 mm | Armirani beton – PDC',
        description:
          'Dijamantno bušenje prolaza Ø 32–160 mm, dubine do 60 cm, u armiranom betonu za instalacije, odvodnju, ventilaciju i sidrenja. Veće otvore režemo zidnom pilom.',
      },
      hero: {
        badge: 'Bušenje do Ø 160 mm',
        h1: 'Dijamantno bušenje prolaza do Ø 160 mm u armiranom betonu',
        subtitle:
          'Bušimo serije rupa Ø 32–160 mm, dubine do 60 cm, za instalacije, odvodnju, ventilaciju i sidrenja. Veće otvore režemo zidnom pilom.',
        ctaPrimary: 'Pošaljite nacrt',
        ctaSecondary: 'Nazovite Branka Gušića',
        imageKey: 'concreteDrilling',
        trustPoints: ['Ø 32–160 mm, dubina do 60 cm', 'Vodeno hlađenje, bez udaraca', 'Bušenje prema projektu'],
      },
      scenarios: {
        title: 'Za što bušimo',
        intro: 'Instalacije traže mnogo točno postavljenih rupa kroz ploče i zidove.',
        items: [
          { title: 'Ventilacija i protupožarni sustavi', description: 'Prolazi do Ø 160 mm kroz ploče i zidove. Veće kanale režemo zidnom pilom.' },
          { title: 'Kanalizacija i odvodnja', description: 'Prolazi za vertikale kanalizacije i oborinsku odvodnju.' },
          { title: 'Struja i telekomunikacije', description: 'Prolazi za kabele i zaštitne cijevi.' },
          { title: 'Sidrenja i spojevi', description: 'Rupe za sidra i čelične konstrukcije te za spojeve starog i novog dijela objekta.' },
        ],
      },
      whySpecialist: {
        title: 'Bušenje u nosivom betonu',
        intro: 'Rupa u nosivoj ploči ili zidu slabi presjek, pa položaj i promjer određuje projekt.',
        items: [
          { title: 'Položaj prema projektu', description: 'Položaj, promjer i kut bušenja slijede izvedbeni projekt i statičke crteže.' },
          { title: 'Armatura', description: 'Prije bušenja u nosivim elementima provjerimo položaj; kruna armaturu reže čisto, bez lomljenja betona oko rupe.' },
          { title: 'Bez udaraca', description: 'Vibracije se ne prenose na ostatak konstrukcije.' },
          { title: 'Ujednačena serija', description: 'Bušilicu učvrstimo na stalak, pa su rupe u seriji ravne i pod istim kutom.' },
        ],
      },
      whyChoose: {
        title: 'Zašto PDC za bušenje',
        items: [
          { title: 'Oprema', description: 'Hilti DD 250-E i DD 150-U te Husqvarna DM 400 sa stalkom. Bušimo s vodenim hlađenjem.' },
          { title: 'Rad prema dokumentaciji', description: 'Bušimo prema nacrtima i statičkim crtežima; po potrebi se prije početka dogovaramo s projektantom i nadzorom.' },
          { title: 'Skučeni prostori i rad na visini', description: 'Podrumi, tehničke prostorije i pozicije s ograničenim pristupom.' },
          { title: 'Tiše od štemanja', description: 'Možemo bušiti u zgradama koje se koriste i dok druge struke rade.' },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant za bušenje',
        intro: 'Glavni izvođač nas angažira za bušenje, a mi odgovaramo za taj dio posla.',
        bullets: [
          'Bušenje prema izvedbenom projektu',
          'Dogovor s projektantom, nadzorom i glavnim izvođačem',
          'Zaštita okolnih elemenata',
          'Brza prilagodba izmjenama na gradilištu',
        ],
      },
      siteTypes: {
        title: 'Gdje bušimo',
        intro: 'Bušenja su potrebna gotovo u svakom projektu s instalacijama.',
        items: [
          'Stambene i poslovne zgrade',
          'Hoteli',
          'Industrijski objekti',
          'Podzemne garaže',
          'Tehnički prostori',
          'Sanacije i dogradnje starijih zgrada',
        ],
      },
      faq: {
        title: 'Česta pitanja o dijamantnom bušenju',
        items: [
          { question: 'Koji promjeri i dubine su mogući?', answer: 'Promjeri Ø 32–160 mm, dubina do 60 cm, u armiranom betonu, opeci i kamenu. Za veće prolaze otvor režemo zidnom pilom (do 430 mm debljine).' },
          { question: 'Što ako je element deblji?', answer: 'Bušimo do 60 cm dubine, a zidnom pilom režemo do 430 mm debljine. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.' },
          { question: 'Može li se bušiti u nosivim elementima?', answer: 'Može, prema projektu i statičkim crtežima. Prije bušenja u nosivim elementima provjerimo položaj; kruna armaturu reže čisto, bez lomljenja betona oko rupe.' },
          { question: 'Koliko traje posao?', answer: 'Ovisi o broju rupa, promjerima i pristupu. Termin dogovaramo s voditeljem gradilišta.' },
        ],
      },
      finalCta: {
        title: 'Trebate prolaze za instalacije kroz armirani beton?',
        description: 'Pošaljite nacrt ili popis rupa s promjerima. Javljamo se s prijedlogom izvedbe, trajanjem i ponudom.',
      },
      relatedConsumerSlug: 'dijamantno-busenje-rijeka',
    },

    'rezanje-betonskih-ploca-i-temelja': {
      slug: 'rezanje-betonskih-ploca-i-temelja',
      breadcrumb: 'Rezanje ploča i temelja',
      meta: {
        title: 'Rezanje betonskih ploča i temelja | Armirani beton – PDC',
        description:
          'Dijamantno rezanje betonskih ploča i armiranih temelja do 430 mm debljine u Rijeci i na Kvarneru. Otvori, sanacije i prolazi instalacija prema projektu.',
      },
      hero: {
        badge: 'Ploče i temelji',
        h1: 'Rezanje betonskih ploča i armiranih temelja',
        subtitle:
          'Režemo ploče, podove i temelje do 430 mm debljine za otvore, sanacije i prolaze instalacija. Za deblji beton pošaljite mjere i fotografije, predložit ćemo rješenje.',
        ctaPrimary: 'Pošaljite opis zahvata',
        ctaSecondary: 'Nazovite Branka Gušića',
        imageKey: 'diamondCutting',
        trustPoints: ['Rezanje do 430 mm debljine', 'Rad prema projektu i statici', 'Bez udarnih vibracija'],
      },
      scenarios: {
        title: 'Kada režemo ploče i temelje',
        intro: 'U pločama i temeljima ima mnogo armature, a klasične tehnike ovdje ne daju rezultat.',
        items: [
          { title: 'Otvori u međukatnim pločama', description: 'Za dizala, stubišta, tehničke kanale i prolaze instalacija.' },
          { title: 'Zahvati u temeljima', description: 'Rezanje dijelova temelja kod sanacija, dogradnji i promjene načina temeljenja.' },
          { title: 'Industrijski podovi', description: 'Za nove temelje strojeva, kanale i revizijske otvore.' },
          { title: 'Sanacija oštećene ploče', description: 'Izrežemo samo oštećeni dio, a zdravi dio ostaje.' },
        ],
      },
      whySpecialist: {
        title: 'Zašto su ploče i temelji zahtjevni',
        intro: 'Svaki otvor u nosivoj ploči ili temelju mijenja prijenos opterećenja.',
        items: [
          { title: 'Statika', description: 'Položaj i mjere otvora određuje statičar (projektant); mi režemo prema tom rješenju.' },
          { title: 'Puno armature', description: 'Dijamantna pila reže beton i armaturu u istom rezu.' },
          { title: 'Bez udaraca', description: 'Nema udarnih vibracija koje bi se prenijele na okolne elemente.' },
          { title: 'Ravni rubovi', description: 'Lakše je nastaviti armaturu i betonirati nove elemente.' },
        ],
      },
      whyChoose: {
        title: 'Zašto PDC',
        items: [
          { title: 'Rezovi do 430 mm', description: 'Zidna pila Husqvarna WS 482 HF reže do 430 mm debljine. Za deblje ploče i temelje pošaljite mjere i fotografije, predložit ćemo rješenje.' },
          { title: 'Podrumi i skučeni prostori', description: 'Radimo i ondje gdje je pristup ograničen.' },
          { title: 'Dogovor s glavnim izvođačem', description: 'Termin, pristup i predaju radnog mjesta usklađujemo s voditeljem gradilišta.' },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant za ploče i temelje',
        intro: 'Angažira nas glavni izvođač ili izravno investitor, za dogovoreni dio posla.',
        bullets: [
          'Rezanje prema izvedbenom projektu i statičkim crtežima',
          'Dogovor s projektantom i nadzornim inženjerom',
          'Rad po fazama gradilišta',
          'Rad prema pravilima zaštite na radu gradilišta',
        ],
      },
      siteTypes: {
        title: 'Tipični zahvati',
        intro: 'Ploče i temelji režu se najčešće kod:',
        items: [
          'Sanacija starijih zgrada',
          'Dogradnji i nadogradnji',
          'Ugradnje dizala i stubišta',
          'Novih temelja strojeva',
          'Prenamjene poslovnih prostora',
          'Novih glavnih vodova instalacija',
        ],
      },
      faq: {
        title: 'Česta pitanja o rezanju ploča i temelja',
        items: [
          { question: 'Koliko debelu ploču možete prerezati?', answer: 'Do 430 mm. Za deblje ploče i temelje pošaljite mjere i fotografije, predložit ćemo rješenje.' },
          { question: 'Treba li statička analiza?', answer: 'Za nosive ploče i temelje treba. Rješenje određuje statičar (projektant); mi režemo prema tom rješenju.' },
          { question: 'Možete li raditi u podrumima?', answer: 'Možemo, i u skučenim prostorima i dok druge struke rade.' },
          { question: 'Koliko traje posao?', answer: 'Ovisi o debljini, armaturi i broju rezova. Termin predlažemo nakon pregleda nacrta ili gradilišta.' },
        ],
      },
      finalCta: {
        title: 'Trebate rezanje ploče ili temelja?',
        description: 'Pošaljite opis, mjere i nacrt. Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'probijanje-okna-dizala': {
      slug: 'probijanje-okna-dizala',
      breadcrumb: 'Probijanje okna dizala',
      meta: {
        title: 'Probijanje okna dizala | Dijamantno rezanje – PDC',
        description:
          'Izrada okna dizala u postojećim zgradama: dijamantno rezanje međukatnih ploča i zidova do 430 mm debljine, prema projektu i rješenju statičara.',
      },
      hero: {
        badge: 'Okno dizala u postojećoj zgradi',
        h1: 'Probijanje okna dizala u postojećoj zgradi',
        subtitle:
          'Režemo međukatne ploče i zidove za okno dizala u stambenim, poslovnim i javnim zgradama, prema projektu dizala i rješenju statičara.',
        ctaPrimary: 'Pošaljite projekt okna',
        ctaSecondary: 'Nazovite Branka Gušića',
        imageKey: 'openingCreation',
        trustPoints: ['Rezanje prema projektu i statici', 'Rezovi do 430 mm debljine', 'Tiše od štemanja'],
      },
      scenarios: {
        title: 'Kada se probija okno dizala',
        intro: 'Okno prolazi kroz sve etaže, pa otvori na svakom katu moraju biti točno jedan iznad drugoga.',
        items: [
          { title: 'Stambene zgrade', description: 'Dogradnja dizala u postojeće višekatnice, npr. uz energetsku obnovu ili radi pristupačnosti.' },
          { title: 'Poslovne zgrade', description: 'Kod prenamjene prostora ili kad zgradi treba novo dizalo.' },
          { title: 'Javne zgrade i hoteli', description: 'Škole, domovi zdravlja i hoteli, često dok se zgrada koristi.' },
          { title: 'Starije zgrade', description: 'U starijim konstrukcijama svaki otvor traži pažljivu pripremu.' },
        ],
      },
      whySpecialist: {
        title: 'Zašto je okno dizala poseban slučaj',
        intro: 'Okno znači otvor u ploči na svakoj etaži, na strogo određenom mjestu.',
        items: [
          { title: 'Nosiva konstrukcija', description: 'Za otvore u nosivim pločama i zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju.' },
          { title: 'Otvori jedan iznad drugoga', description: 'Položaj mjerimo i označavamo na svakoj etaži prije rezanja.' },
          { title: 'Zgrada u uporabi', description: 'Režemo bez udaraca i tiše od štemanja, a raspored rada dogovaramo sa stanarima ili korisnicima.' },
          { title: 'Ravni rubovi', description: 'Olakšavaju ugradnju vodilica i opšava te doradu, bez popravljanja izlomljenog betona.' },
        ],
      },
      whyChoose: {
        title: 'Zašto PDC za okna dizala',
        items: [
          { title: 'Oprema', description: 'Zidna pila Husqvarna WS 482 HF (do 430 mm debljine) i dijamantne bušilice. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.' },
          { title: 'Rad s projektantom', description: 'Režemo prema projektu dizala, u dogovoru s projektantom konstrukcije i nadzornim inženjerom.' },
          { title: 'Manje prašine, tiše od štemanja', description: 'Vodeno hlađenje i rad bez udaraca omogućuju rad u zgradi koja se koristi.' },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant za okno dizala',
        intro: 'Na oknu rade projektant, glavni izvođač i isporučitelj dizala. Mi režemo ploče i zidove.',
        bullets: [
          'Dogovor s projektantom i isporučiteljem dizala',
          'Rezanje prema izvedbenom projektu okna',
          'Rad etažu po etažu',
          'Zaštita zajedničkih prostora po dogovoru',
        ],
      },
      siteTypes: {
        title: 'Zgrade u koje se ugrađuju dizala',
        intro: 'Tipični objekti:',
        items: [
          'Stambene zgrade u energetskoj obnovi',
          'Poslovne i uredske zgrade',
          'Trgovine i trgovački centri',
          'Hoteli',
          'Škole, domovi i javne ustanove',
          'Prilagodba objekata radi pristupačnosti',
        ],
      },
      faq: {
        title: 'Česta pitanja o oknima dizala',
        items: [
          { question: 'Možete li raditi u zgradi koja se koristi?', answer: 'Da. Režemo po fazama, bez udaraca i tiše od štemanja. Zaštitu zajedničkih prostora dogovaramo unaprijed.' },
          { question: 'Radite li prema projektu dizala?', answer: 'Da, u dogovoru s projektantom konstrukcije, nadzornim inženjerom i isporučiteljem dizala.' },
          { question: 'Kako se poklapaju otvori na svim katovima?', answer: 'Prije rezanja mjerimo i označavamo položaj na svakoj etaži. Dijamantni rez daje ravne rubove.' },
          { question: 'Koliko traje izrada okna?', answer: 'Ovisi o broju etaža, debljini ploča i pristupu. Raspored dogovaramo s glavnim izvođačem i isporučiteljem dizala.' },
        ],
      },
      finalCta: {
        title: 'Planirate ugradnju dizala u postojeću zgradu?',
        description: 'Pošaljite projekt dizala ili opis zahvata. Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
      relatedConsumerSlug: 'izrada-otvora-rijeka',
    },
  },
  en: {
    'kooperanti-za-rezanje-betona': {
      slug: 'kooperanti-za-rezanje-betona',
      breadcrumb: 'PDC as a subcontractor',
      meta: {
        title: 'PDC as a Subcontractor for Concrete Cutting and Drilling | Rijeka, Kvarner',
        description:
          'PDC works as a subcontractor for diamond cutting and drilling of reinforced concrete. Wall saw up to 430 mm, core drilling Ø 32–160 mm. Urgent jobs usually within 24–48 hours.',
      },
      hero: {
        badge: 'For contractors and investors',
        h1: 'PDC as a subcontractor for concrete cutting and drilling',
        subtitle:
          'Main contractors hire us for one part of the reinforced concrete work: wall sawing up to 430 mm thick, core drilling Ø 32–160 mm and floor grinding. We do not take over other trades.',
        ctaPrimary: 'Send job details',
        ctaSecondary: 'Call Branko Gušić',
        imageKey: 'diamondCutting',
        trustPoints: ['Urgent jobs usually within 24–48 h', 'Cutting up to 430 mm, drilling up to Ø 160 mm', 'Work per drawings and statics'],
      },
      scenarios: {
        title: 'When contractors call us',
        intro: 'When the job needs diamond equipment they do not have, or when they run short of people.',
        items: [
          { title: 'Buildings in use', description: 'Cutting and drilling without impact, quieter than jackhammering, in flats, offices and shops that stay open.' },
          { title: 'When your team is short-handed', description: 'We take over cutting and drilling while your team does the rest.' },
          { title: 'Urgent jobs', description: 'Design change or execution error: for urgent work we usually arrive within 24–48 hours.' },
          { title: 'Difficult positions', description: 'Cuts up to 430 mm thick, work at height and in tight spaces.' },
          { title: 'Concrete floor grinding', description: 'Substrate preparation for epoxy, microcement or final finishes, and polished concrete. Husqvarna Superfloor™ contractor, trained at the Husqvarna Experience Center in Ath, Belgium (2026).' },
        ],
      },
      whySpecialist: {
        title: 'Why diamond technique',
        intro: 'The saw and core bit cut concrete and rebar without impact, so no vibration is passed on to the rest of the structure.',
        items: [
          { title: 'No impact vibration', description: 'Important in older buildings and near sensitive equipment.' },
          { title: 'Straight edges', description: 'Less finishing work, so carpenters, installers and masons can continue straight away.' },
        ],
      },
      whyChoose: {
        title: 'Why PDC',
        items: [
          { title: 'Specialist subcontractor', description: 'We do concrete cutting, drilling, grinding and selective demolition.' },
          { title: 'Rijeka and Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk. Urgent jobs usually within 24–48 hours.' },
          { title: 'Equipment', description: 'Husqvarna WS 482 HF wall saw (up to 430 mm), Hilti DD 250-E and DD 150-U drills and a Husqvarna DM 400 with stand. Cutting and drilling are water-cooled.' },
          { title: 'Agreed with the site manager', description: 'Schedule, access, protection and cleanup are agreed with the site manager. Waste removal by arrangement.' },
        ],
      },
      cooperation: {
        title: 'How we work with you',
        intro: 'We work as a subcontractor to the main contractor or directly for the investor, for an exactly agreed part of the job.',
        bullets: [
          'Scope and responsibility agreed in advance',
          'Schedule coordinated with the site manager',
          'We follow the site health and safety rules',
          'Photos and a short work summary on request',
        ],
      },
      siteTypes: {
        title: 'Sites where we can work',
        intro: 'Residential, commercial and industrial buildings.',
        items: [
          'Residential buildings under renovation or extension',
          'Offices and retail spaces',
          'Hotels and tourist buildings',
          'Production halls and warehouses',
          'Underground garages',
          'Public buildings',
        ],
      },
      faq: {
        title: 'FAQ from contractors and investors',
        items: [
          { question: 'Can you come for one phase only?', answer: 'Yes. We come for the agreed cutting, drilling or grinding; we do not take over other trades.' },
          { question: 'How is the cooperation arranged?', answer: 'We work as a subcontractor to the main contractor or directly for the investor. Scope and schedule go into the quote or contract.' },
          { question: 'How fast can you come?', answer: 'For urgent jobs in Rijeka and Kvarner, usually within 24–48 hours. Planned work follows the site schedule.' },
          { question: 'What if the concrete is thicker than 430 mm?', answer: 'Our wall saw cuts up to 430 mm. For thicker elements, send dimensions and photos and we will propose a solution.' },
          { question: 'Do you work per drawings and statics?', answer: 'Yes. For openings in load-bearing walls, the structural engineer (designer) specifies the solution and the lintel; we cut according to that solution.' },
        ],
      },
      finalCta: {
        title: 'Need a subcontractor for concrete cutting or drilling?',
        description: 'Send a job description, drawing or photos. We reply with an execution proposal, schedule and quote.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'industrijsko-rezanje-armiranog-betona': {
      slug: 'industrijsko-rezanje-armiranog-betona',
      breadcrumb: 'Industrial reinforced concrete cutting',
      meta: {
        title: 'Industrial Reinforced Concrete Cutting | PDC Rijeka',
        description:
          'Diamond cutting of reinforced concrete in halls, warehouses and garages, up to 430 mm thick. No impact, water-cooled, following the facility’s health and safety rules.',
      },
      hero: {
        badge: 'Industrial facilities',
        h1: 'Industrial reinforced concrete cutting in operating facilities',
        subtitle:
          'We cut floors, walls and slabs in halls, warehouses and garages. No impact, water-cooled, following the facility’s health and safety rules.',
        ctaPrimary: 'Send job details',
        ctaSecondary: 'Call Branko Gušić',
        imageKey: 'diamondCutting',
        trustPoints: ['No impact vibration', 'Cutting up to 430 mm thick', 'Off-shift work by arrangement'],
      },
      scenarios: {
        title: 'Typical jobs',
        intro: 'The hall or warehouse often keeps running while we cut, so we plan the job with the facility manager.',
        items: [
          { title: 'Openings in industrial floors', description: 'For machine foundations, channels, inspection openings and service penetrations.' },
          { title: 'Production changes', description: 'Cuts in walls and slabs when lines are moved or new equipment is installed.' },
          { title: 'Garages and warehouses', description: 'We also work where ceilings are low and access is limited.' },
          { title: 'Work in phases', description: 'Zone by zone, in shifts, at weekends or at night, by arrangement, so the rest of the facility keeps running.' },
        ],
      },
      whySpecialist: {
        title: 'Why diamond technique in industry',
        intro: 'Here a mistake costs not only the repair but also production downtime.',
        items: [
          { title: 'No impact vibration', description: 'Machines, measuring equipment and adjacent structures are not hit by impact.' },
          { title: 'Water cooling and slurry collection', description: 'Less dust than jackhammering, and slurry is collected as we work.' },
          { title: 'Agreed schedule', description: 'Duration, equipment protection and cleanup are agreed in advance.' },
        ],
      },
      whyChoose: {
        title: 'Why PDC',
        items: [
          { title: 'Wall saw up to 430 mm', description: 'The Husqvarna WS 482 HF cuts reinforced concrete up to 430 mm thick. For thicker elements, send dimensions and photos and we will propose a solution.' },
          { title: 'Facility rules', description: 'We follow the facility’s health and safety and internal rules, with work permits and protective equipment.' },
          { title: 'Cleanup after work', description: 'We clean slurry from the work area. Waste removal by arrangement.' },
        ],
      },
      cooperation: {
        title: 'How we work on industrial projects',
        intro: 'We are hired by the main contractor or directly by the facility owner, for an agreed part of the job.',
        bullets: [
          'Coordination with the facility manager and main contractor',
          'Work times that do not stop production',
          'Protection of nearby equipment agreed before start',
          'Photos of completed work on request',
        ],
      },
      siteTypes: {
        title: 'Facilities where we can work',
        intro: 'In every facility we follow its health and safety rules.',
        items: [
          'Production halls',
          'Warehouses and logistics centres',
          'Underground garages and car parks',
          'Plant rooms and technical spaces',
          'Workshops and service centres',
        ],
      },
      faq: {
        title: 'FAQ on industrial work',
        items: [
          { question: 'Can you work in a plant that cannot stop?', answer: 'Yes. We work at agreed times, including outside working hours, at weekends or at night, following the facility schedule.' },
          { question: 'How do you protect equipment near the cut?', answer: 'Protection of nearby equipment is agreed before we start. We cut with water cooling and slurry collection.' },
          { question: 'Do you follow the facility’s health and safety rules?', answer: 'Yes: work permits, personal protective equipment and coordination with the person responsible for safety.' },
          { question: 'Do you work outside Rijeka?', answer: 'For larger projects also outside Kvarner, by arrangement.' },
        ],
      },
      finalCta: {
        title: 'Planning concrete cutting in an industrial facility?',
        description: 'Send the type of facility, concrete thickness and preferred dates. We reply with an execution proposal and quote.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'dijamantno-busenje-velikih-profila': {
      slug: 'dijamantno-busenje-velikih-profila',
      breadcrumb: 'Diamond drilling up to Ø 160 mm',
      meta: {
        title: 'Diamond Drilling up to Ø 160 mm | Reinforced Concrete – PDC',
        description:
          'Diamond core drilling Ø 32–160 mm, up to 60 cm deep, in reinforced concrete for services, drainage, ventilation and anchoring. Larger openings are cut with a wall saw.',
      },
      hero: {
        badge: 'Drilling up to Ø 160 mm',
        h1: 'Diamond drilling up to Ø 160 mm in reinforced concrete',
        subtitle:
          'We drill series of holes Ø 32–160 mm, up to 60 cm deep, for services, drainage, ventilation and anchoring. Larger openings are cut with a wall saw.',
        ctaPrimary: 'Send a drawing',
        ctaSecondary: 'Call Branko Gušić',
        imageKey: 'concreteDrilling',
        trustPoints: ['Ø 32–160 mm, up to 60 cm deep', 'Water-cooled, no impact', 'Drilling per design'],
      },
      scenarios: {
        title: 'What we drill for',
        intro: 'Building services need many accurately placed holes through slabs and walls.',
        items: [
          { title: 'Ventilation and fire protection', description: 'Penetrations up to Ø 160 mm through slabs and walls. Larger ducts are cut with a wall saw.' },
          { title: 'Sewage and drainage', description: 'Penetrations for sewage stacks and stormwater drainage.' },
          { title: 'Power and telecom', description: 'Penetrations for cables and conduits.' },
          { title: 'Anchoring and connections', description: 'Holes for anchors and steel structures, and for connecting old and new parts of a building.' },
        ],
      },
      whySpecialist: {
        title: 'Drilling in load-bearing concrete',
        intro: 'A hole in a load-bearing slab or wall weakens the section, so position and diameter follow the design.',
        items: [
          { title: 'Position per design', description: 'Position, diameter and angle follow the construction drawings and structural drawings.' },
          { title: 'Rebar', description: 'Before drilling in load-bearing elements we check the position; the core bit cuts rebar cleanly, without breaking the concrete around the hole.' },
          { title: 'No impact', description: 'No vibration is passed on to the rest of the structure.' },
          { title: 'Consistent series', description: 'The drill is fixed to a stand, so holes in a series are straight and at the same angle.' },
        ],
      },
      whyChoose: {
        title: 'Why PDC for drilling',
        items: [
          { title: 'Equipment', description: 'Hilti DD 250-E and DD 150-U and a Husqvarna DM 400 with stand. All drilling is water-cooled.' },
          { title: 'Work per documentation', description: 'We drill per drawings and structural drawings; where needed we coordinate with the designer and supervision before starting.' },
          { title: 'Tight spaces and work at height', description: 'Basements, plant rooms and positions with limited access.' },
          { title: 'Quieter than jackhammering', description: 'We can drill in occupied buildings and while other trades are working.' },
        ],
      },
      cooperation: {
        title: 'PDC as a drilling subcontractor',
        intro: 'The main contractor hires us for the drilling, and we are responsible for that part of the job.',
        bullets: [
          'Drilling per construction drawings',
          'Coordination with designer, supervision and main contractor',
          'Protection of surrounding elements',
          'Quick response to changes on site',
        ],
      },
      siteTypes: {
        title: 'Where we drill',
        intro: 'Almost every project with building services needs drilling.',
        items: [
          'Residential and office buildings',
          'Hotels',
          'Industrial buildings',
          'Underground garages',
          'Plant rooms',
          'Repairs and extensions of older buildings',
        ],
      },
      faq: {
        title: 'FAQ on diamond drilling',
        items: [
          { question: 'What diameters and depths are possible?', answer: 'Diameters Ø 32–160 mm, depth up to 60 cm, in reinforced concrete, brick and stone. For larger openings we cut with a wall saw (up to 430 mm thick).' },
          { question: 'What if the element is thicker?', answer: 'We drill up to 60 cm deep and saw up to 430 mm thick. For thicker elements, send dimensions and photos and we will propose a solution.' },
          { question: 'Can you drill in load-bearing elements?', answer: 'Yes, per design and structural drawings. Before drilling in load-bearing elements we check the position; the core bit cuts rebar cleanly, without breaking the concrete around the hole.' },
          { question: 'How long does the job take?', answer: 'It depends on the number of holes, diameters and access. The schedule is agreed with the site manager.' },
        ],
      },
      finalCta: {
        title: 'Need service penetrations through reinforced concrete?',
        description: 'Send a drawing or a list of holes with diameters. We reply with an execution proposal, duration and quote.',
      },
      relatedConsumerSlug: 'dijamantno-busenje-rijeka',
    },

    'rezanje-betonskih-ploca-i-temelja': {
      slug: 'rezanje-betonskih-ploca-i-temelja',
      breadcrumb: 'Slab and foundation cutting',
      meta: {
        title: 'Concrete Slab and Foundation Cutting | Reinforced Concrete – PDC',
        description:
          'Diamond cutting of concrete slabs and reinforced foundations up to 430 mm thick in Rijeka and Kvarner. Openings, repairs and service penetrations per design.',
      },
      hero: {
        badge: 'Slabs and foundations',
        h1: 'Cutting concrete slabs and reinforced foundations',
        subtitle:
          'We cut slabs, floors and foundations up to 430 mm thick for openings, repairs and service penetrations. For thicker concrete, send dimensions and photos and we will propose a solution.',
        ctaPrimary: 'Send job details',
        ctaSecondary: 'Call Branko Gušić',
        imageKey: 'diamondCutting',
        trustPoints: ['Cutting up to 430 mm thick', 'Work per design and statics', 'No impact vibration'],
      },
      scenarios: {
        title: 'When we cut slabs and foundations',
        intro: 'Slabs and foundations are heavily reinforced, and conventional methods do not give results here.',
        items: [
          { title: 'Openings in floor slabs', description: 'For lifts, stairs, technical shafts and service penetrations.' },
          { title: 'Work on foundations', description: 'Cutting parts of foundations for repairs, extensions and changes to the foundation design.' },
          { title: 'Industrial floors', description: 'For new machine foundations, channels and inspection openings.' },
          { title: 'Repairing a damaged slab', description: 'We cut out only the damaged part; the sound part stays.' },
        ],
      },
      whySpecialist: {
        title: 'Why slabs and foundations are demanding',
        intro: 'Every opening in a load-bearing slab or foundation changes how loads are carried.',
        items: [
          { title: 'Statics', description: 'The structural engineer (designer) specifies the position and size of the opening; we cut according to that solution.' },
          { title: 'Heavy reinforcement', description: 'The diamond saw cuts concrete and rebar in the same cut.' },
          { title: 'No impact', description: 'No impact vibration is passed on to surrounding elements.' },
          { title: 'Straight edges', description: 'Easier to extend rebar and cast new elements.' },
        ],
      },
      whyChoose: {
        title: 'Why PDC',
        items: [
          { title: 'Cuts up to 430 mm', description: 'The Husqvarna WS 482 HF wall saw cuts up to 430 mm thick. For thicker slabs and foundations, send dimensions and photos and we will propose a solution.' },
          { title: 'Basements and tight spaces', description: 'We also work where access is limited.' },
          { title: 'Coordination with the main contractor', description: 'Schedule, access and handover of the work area are agreed with the site manager.' },
        ],
      },
      cooperation: {
        title: 'PDC as a subcontractor for slabs and foundations',
        intro: 'We are hired by the main contractor or directly by the investor, for an agreed part of the job.',
        bullets: [
          'Cutting per construction and structural drawings',
          'Coordination with designer and supervising engineer',
          'Work in site phases',
          'We follow the site health and safety rules',
        ],
      },
      siteTypes: {
        title: 'Typical jobs',
        intro: 'Slabs and foundations are most often cut for:',
        items: [
          'Repairs of older buildings',
          'Extensions and added storeys',
          'New lifts and stairs',
          'New machine foundations',
          'Change of use of commercial spaces',
          'New main service lines',
        ],
      },
      faq: {
        title: 'FAQ on slab and foundation cutting',
        items: [
          { question: 'How thick a slab can you cut?', answer: 'Up to 430 mm. For thicker slabs and foundations, send dimensions and photos and we will propose a solution.' },
          { question: 'Is a structural analysis needed?', answer: 'For load-bearing slabs and foundations, yes. The structural engineer (designer) specifies the solution; we cut according to it.' },
          { question: 'Can you work in basements?', answer: 'Yes, including tight spaces and while other trades are working.' },
          { question: 'How long does the job take?', answer: 'It depends on thickness, reinforcement and number of cuts. We propose a schedule after reviewing the drawings or the site.' },
        ],
      },
      finalCta: {
        title: 'Need a slab or foundation cut?',
        description: 'Send a description, dimensions and drawing. We reply with an execution proposal, schedule and quote.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'probijanje-okna-dizala': {
      slug: 'probijanje-okna-dizala',
      breadcrumb: 'Lift shaft opening',
      meta: {
        title: 'Lift Shaft Openings | Diamond Cutting – PDC',
        description:
          'Lift shafts in existing buildings: diamond cutting of floor slabs and walls up to 430 mm thick, per design and the structural engineer’s solution.',
      },
      hero: {
        badge: 'Lift shaft in an existing building',
        h1: 'Cutting a lift shaft in an existing building',
        subtitle:
          'We cut floor slabs and walls for lift shafts in residential, commercial and public buildings, per the lift design and the structural engineer’s solution.',
        ctaPrimary: 'Send the shaft design',
        ctaSecondary: 'Call Branko Gušić',
        imageKey: 'openingCreation',
        trustPoints: ['Cutting per design and statics', 'Cuts up to 430 mm thick', 'Quieter than jackhammering'],
      },
      scenarios: {
        title: 'When a lift shaft is cut',
        intro: 'The shaft runs through all floors, so the openings on each floor must line up exactly.',
        items: [
          { title: 'Residential buildings', description: 'Adding a lift to existing apartment blocks, e.g. with an energy renovation or for accessibility.' },
          { title: 'Commercial buildings', description: 'When the use changes or the building needs a new lift.' },
          { title: 'Public buildings and hotels', description: 'Schools, health centres and hotels, often while the building is in use.' },
          { title: 'Older buildings', description: 'In older structures every opening needs careful preparation.' },
        ],
      },
      whySpecialist: {
        title: 'Why a lift shaft is a special case',
        intro: 'A shaft means an opening in the slab on every floor, in an exactly defined position.',
        items: [
          { title: 'Load-bearing structure', description: 'For openings in load-bearing slabs and walls, the structural engineer (designer) specifies the solution and the lintel; we cut according to that solution.' },
          { title: 'Openings aligned', description: 'We measure and mark the position on every floor before cutting.' },
          { title: 'Building in use', description: 'We cut without impact and quieter than jackhammering, and agree the work schedule with residents or users.' },
          { title: 'Straight edges', description: 'They make it easier to install guide rails and cladding and to finish, with no broken concrete to repair.' },
        ],
      },
      whyChoose: {
        title: 'Why PDC for lift shafts',
        items: [
          { title: 'Equipment', description: 'Husqvarna WS 482 HF wall saw (up to 430 mm thick) and diamond core drills. For thicker elements, send dimensions and photos and we will propose a solution.' },
          { title: 'Work with the designer', description: 'We cut per the lift design, in coordination with the structural designer and supervising engineer.' },
          { title: 'Less dust, quieter than jackhammering', description: 'Water cooling and impact-free cutting allow work in a building that is in use.' },
        ],
      },
      cooperation: {
        title: 'PDC as a subcontractor for lift shafts',
        intro: 'The designer, main contractor and lift supplier all work on the shaft. We cut the slabs and walls.',
        bullets: [
          'Coordination with the designer and lift supplier',
          'Cutting per the shaft construction drawings',
          'Work floor by floor',
          'Protection of common areas by arrangement',
        ],
      },
      siteTypes: {
        title: 'Buildings that get new lifts',
        intro: 'Typical buildings:',
        items: [
          'Apartment blocks under energy renovation',
          'Office and commercial buildings',
          'Shops and shopping centres',
          'Hotels',
          'Schools, care homes and public institutions',
          'Accessibility upgrades',
        ],
      },
      faq: {
        title: 'FAQ on lift shafts',
        items: [
          { question: 'Can you work in a building that is in use?', answer: 'Yes. We cut in phases, without impact and quieter than jackhammering. Protection of common areas is agreed in advance.' },
          { question: 'Do you work per the lift design?', answer: 'Yes, in coordination with the structural designer, supervising engineer and lift supplier.' },
          { question: 'How do the openings line up on every floor?', answer: 'Before cutting we measure and mark the position on each floor. Diamond cutting gives straight edges.' },
          { question: 'How long does a shaft take?', answer: 'It depends on the number of floors, slab thickness and access. The schedule is agreed with the main contractor and lift supplier.' },
        ],
      },
      finalCta: {
        title: 'Planning a lift in an existing building?',
        description: 'Send the lift design or a description of the work. We reply with an execution proposal, schedule and quote.',
      },
      relatedConsumerSlug: 'izrada-otvora-rijeka',
    },
  },
  de: {
    'kooperanti-za-rezanje-betona': {
      slug: 'kooperanti-za-rezanje-betona',
      breadcrumb: 'PDC als Subunternehmer',
      meta: {
        title: 'PDC als Subunternehmer für Betonschneiden und Kernbohren | Rijeka, Kvarner',
        description:
          'PDC arbeitet als Subunternehmer für Diamantschneiden und Kernbohren in Stahlbeton. Wandsäge bis 430 mm, Kernbohrungen Ø 32–160 mm. Dringende Arbeiten meist innerhalb von 24–48 Stunden.',
      },
      hero: {
        badge: 'Für Bauunternehmen und Bauherren',
        h1: 'PDC als Subunternehmer für Betonschneiden und Kernbohren',
        subtitle:
          'Generalunternehmer beauftragen uns mit einem Teil der Stahlbetonarbeiten: Wandsägen bis 430 mm Stärke, Kernbohrungen Ø 32–160 mm und Bodenschleifen. Andere Gewerke übernehmen wir nicht.',
        ctaPrimary: 'Auftrag beschreiben',
        ctaSecondary: 'Branko Gušić anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Dringende Arbeiten meist in 24–48 h', 'Schneiden bis 430 mm, Bohren bis Ø 160 mm', 'Nach Plan und Statik'],
      },
      scenarios: {
        title: 'Wann Bauunternehmen uns rufen',
        intro: 'Wenn für die Arbeit Diamanttechnik nötig ist, die sie nicht haben, oder wenn Leute fehlen.',
        items: [
          { title: 'Genutzte Gebäude', description: 'Schneiden und Bohren ohne Schläge, leiser als Stemmen, in Wohnungen, Büros und Geschäften im laufenden Betrieb.' },
          { title: 'Wenn Ihrem Team Leute fehlen', description: 'Wir übernehmen Schneiden und Bohren, Ihr Team erledigt den Rest.' },
          { title: 'Dringende Einsätze', description: 'Planänderung oder Ausführungsfehler: Bei dringenden Arbeiten sind wir meist innerhalb von 24–48 Stunden vor Ort.' },
          { title: 'Schwierige Positionen', description: 'Schnitte bis 430 mm Stärke, Arbeit in der Höhe und auf engem Raum.' },
          { title: 'Betonbodenschleifen', description: 'Untergrundvorbereitung für Epoxid, Mikrozement oder Beläge sowie polierter Beton. Husqvarna Superfloor™ Ausführer, geschult im Husqvarna Experience Center in Ath, Belgien (2026).' },
        ],
      },
      whySpecialist: {
        title: 'Warum Diamanttechnik',
        intro: 'Säge und Bohrkrone schneiden Beton und Bewehrung ohne Schläge, daher werden keine Vibrationen auf das übrige Bauwerk übertragen.',
        items: [
          { title: 'Keine Schlagvibrationen', description: 'Wichtig in älteren Gebäuden und in der Nähe empfindlicher Anlagen.' },
          { title: 'Gerade Kanten', description: 'Weniger Nacharbeit, sodass Tischler, Installateure und Maurer sofort weiterarbeiten können.' },
        ],
      },
      whyChoose: {
        title: 'Warum PDC',
        items: [
          { title: 'Spezialisierter Subunternehmer', description: 'Wir machen Betonschneiden, Kernbohren, Betonschleifen und selektiven Rückbau.' },
          { title: 'Rijeka und Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica und Krk. Dringende Arbeiten meist innerhalb von 24–48 Stunden.' },
          { title: 'Ausrüstung', description: 'Wandsäge Husqvarna WS 482 HF (bis 430 mm), Bohrgeräte Hilti DD 250-E und DD 150-U sowie Husqvarna DM 400 mit Ständer. Schneiden und Bohren mit Wasserkühlung.' },
          { title: 'Abstimmung mit der Bauleitung', description: 'Termin, Zugang, Schutz und Reinigung stimmen wir mit der Bauleitung ab. Abfallentsorgung nach Vereinbarung.' },
        ],
      },
      cooperation: {
        title: 'So arbeiten wir zusammen',
        intro: 'Wir arbeiten als Subunternehmer des Generalunternehmers oder direkt für den Bauherrn, für einen genau vereinbarten Teil der Arbeit.',
        bullets: [
          'Umfang und Verantwortung vorab vereinbart',
          'Termine abgestimmt mit der Bauleitung',
          'Wir halten die Arbeitsschutzregeln der Baustelle ein',
          'Fotos und kurze Leistungsbeschreibung auf Anfrage',
        ],
      },
      siteTypes: {
        title: 'Wo wir arbeiten können',
        intro: 'Wohn-, Gewerbe- und Industriegebäude.',
        items: [
          'Wohngebäude in Sanierung oder Aufstockung',
          'Büro- und Ladenflächen',
          'Hotels und touristische Gebäude',
          'Produktionshallen und Lager',
          'Tiefgaragen',
          'Öffentliche Gebäude',
        ],
      },
      faq: {
        title: 'Häufige Fragen von Bauunternehmen und Bauherren',
        items: [
          { question: 'Können Sie nur für eine Phase kommen?', answer: 'Ja. Wir kommen für das vereinbarte Schneiden, Bohren oder Schleifen; andere Gewerke übernehmen wir nicht.' },
          { question: 'Wie wird die Zusammenarbeit geregelt?', answer: 'Wir arbeiten als Subunternehmer des Generalunternehmers oder direkt für den Bauherrn. Umfang und Termin stehen im Angebot oder Vertrag.' },
          { question: 'Wie schnell können Sie kommen?', answer: 'Bei dringenden Arbeiten in Rijeka und im Kvarner meist innerhalb von 24–48 Stunden. Geplante Arbeiten richten sich nach dem Bauzeitenplan.' },
          { question: 'Was, wenn der Beton dicker als 430 mm ist?', answer: 'Mit der Wandsäge schneiden wir bis 430 mm. Bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { question: 'Arbeiten Sie nach Plan und Statik?', answer: 'Ja. Bei Öffnungen in tragenden Wänden legt der Statiker (Planer) Lösung und Sturz fest; wir schneiden nach dieser Lösung.' },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie einen Subunternehmer für Betonschneiden oder Kernbohren?',
        description: 'Senden Sie eine Beschreibung, einen Plan oder Fotos. Wir melden uns mit Ausführungsvorschlag, Termin und Angebot.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'industrijsko-rezanje-armiranog-betona': {
      slug: 'industrijsko-rezanje-armiranog-betona',
      breadcrumb: 'Industrielles Stahlbetonschneiden',
      meta: {
        title: 'Industrielles Stahlbetonschneiden | PDC Rijeka',
        description:
          'Diamantschneiden von Stahlbeton in Hallen, Lagern und Garagen, bis 430 mm Stärke. Ohne Schläge, wassergekühlt, nach den Arbeitsschutzregeln des Betriebs.',
      },
      hero: {
        badge: 'Industriegebäude',
        h1: 'Industrielles Stahlbetonschneiden im laufenden Betrieb',
        subtitle:
          'Wir schneiden Böden, Wände und Decken in Hallen, Lagern und Garagen. Ohne Schläge, wassergekühlt und nach den Arbeitsschutzregeln des Betriebs.',
        ctaPrimary: 'Auftrag beschreiben',
        ctaSecondary: 'Branko Gušić anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Keine Schlagvibrationen', 'Schneiden bis 430 mm Stärke', 'Arbeit außerhalb der Schicht nach Vereinbarung'],
      },
      scenarios: {
        title: 'Typische Arbeiten',
        intro: 'Halle oder Lager laufen oft weiter, während wir schneiden. Deshalb planen wir die Arbeit mit der Betriebsleitung.',
        items: [
          { title: 'Öffnungen in Industrieböden', description: 'Für Maschinenfundamente, Kanäle, Revisionsöffnungen und Leitungsdurchführungen.' },
          { title: 'Umbau der Produktion', description: 'Schnitte in Wänden und Decken beim Verlegen von Linien oder Einbau neuer Anlagen.' },
          { title: 'Garagen und Lager', description: 'Wir arbeiten auch bei niedriger Deckenhöhe und eingeschränktem Zugang.' },
          { title: 'Arbeit in Phasen', description: 'Zone für Zone, im Schichtbetrieb, am Wochenende oder nachts, nach Vereinbarung, damit der übrige Betrieb weiterläuft.' },
        ],
      },
      whySpecialist: {
        title: 'Warum Diamanttechnik in der Industrie',
        intro: 'Hier kostet ein Fehler nicht nur die Reparatur, sondern auch Produktionsausfall.',
        items: [
          { title: 'Keine Schlagvibrationen', description: 'Maschinen, Messgeräte und angrenzende Bauteile bekommen keine Schläge ab.' },
          { title: 'Wasserkühlung und Schlammauffang', description: 'Weniger Staub als beim Stemmen; der Schlamm wird während der Arbeit aufgefangen.' },
          { title: 'Vereinbarter Termin', description: 'Dauer, Schutz der Anlagen und Reinigung werden vorab vereinbart.' },
        ],
      },
      whyChoose: {
        title: 'Warum PDC',
        items: [
          { title: 'Wandsäge bis 430 mm', description: 'Die Husqvarna WS 482 HF schneidet Stahlbeton bis 430 mm Stärke. Bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { title: 'Regeln des Betriebs', description: 'Wir arbeiten nach den Arbeitsschutz- und internen Regeln des Betriebs, mit Arbeitsfreigaben und Schutzausrüstung.' },
          { title: 'Reinigung nach der Arbeit', description: 'Den Arbeitsbereich reinigen wir vom Schlamm. Abfallentsorgung nach Vereinbarung.' },
        ],
      },
      cooperation: {
        title: 'So arbeiten wir bei Industrieprojekten',
        intro: 'Uns beauftragt der Generalunternehmer oder direkt der Betreiber, für einen vereinbarten Teil der Arbeit.',
        bullets: [
          'Abstimmung mit Betriebsleitung und Generalunternehmer',
          'Arbeitszeiten, die die Produktion nicht stoppen',
          'Schutz benachbarter Anlagen vor Beginn vereinbart',
          'Fotos der ausgeführten Arbeiten auf Anfrage',
        ],
      },
      siteTypes: {
        title: 'Wo wir arbeiten können',
        intro: 'In jedem Betrieb arbeiten wir nach dessen Arbeitsschutzregeln.',
        items: [
          'Produktionshallen',
          'Lager und Logistikzentren',
          'Tiefgaragen und Parkhäuser',
          'Technikräume',
          'Werkstätten',
        ],
      },
      faq: {
        title: 'Häufige Fragen zu Industriearbeiten',
        items: [
          { question: 'Können Sie in einem Betrieb arbeiten, der nicht stehen darf?', answer: 'Ja. Wir arbeiten zu vereinbarten Zeiten, auch außerhalb der Arbeitszeit, am Wochenende oder nachts, nach dem Plan des Betriebs.' },
          { question: 'Wie schützen Sie Anlagen in der Nähe des Schnitts?', answer: 'Den Schutz benachbarter Anlagen vereinbaren wir vor Beginn. Wir schneiden mit Wasserkühlung und Schlammauffang.' },
          { question: 'Halten Sie die Arbeitsschutzregeln des Betriebs ein?', answer: 'Ja: Arbeitsfreigaben, persönliche Schutzausrüstung und Abstimmung mit der für Sicherheit zuständigen Person.' },
          { question: 'Arbeiten Sie auch außerhalb von Rijeka?', answer: 'Bei größeren Projekten auch außerhalb des Kvarner, nach Vereinbarung.' },
        ],
      },
      finalCta: {
        title: 'Planen Sie Betonschneiden in einem Industriegebäude?',
        description: 'Senden Sie Art des Gebäudes, Betonstärke und Wunschtermin. Wir melden uns mit Ausführungsvorschlag und Angebot.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'dijamantno-busenje-velikih-profila': {
      slug: 'dijamantno-busenje-velikih-profila',
      breadcrumb: 'Diamantbohren bis Ø 160 mm',
      meta: {
        title: 'Diamantbohren bis Ø 160 mm | Stahlbeton – PDC',
        description:
          'Kernbohrungen Ø 32–160 mm, bis 60 cm tief, in Stahlbeton für Installationen, Entwässerung, Lüftung und Verankerungen. Größere Öffnungen schneiden wir mit der Wandsäge.',
      },
      hero: {
        badge: 'Bohren bis Ø 160 mm',
        h1: 'Diamantbohren bis Ø 160 mm in Stahlbeton',
        subtitle:
          'Wir bohren Serien von Löchern Ø 32–160 mm, bis 60 cm tief, für Installationen, Entwässerung, Lüftung und Verankerungen. Größere Öffnungen schneiden wir mit der Wandsäge.',
        ctaPrimary: 'Plan senden',
        ctaSecondary: 'Branko Gušić anrufen',
        imageKey: 'concreteDrilling',
        trustPoints: ['Ø 32–160 mm, bis 60 cm tief', 'Wassergekühlt, ohne Schläge', 'Bohren nach Plan'],
      },
      scenarios: {
        title: 'Wofür wir bohren',
        intro: 'Haustechnik braucht viele genau gesetzte Löcher durch Decken und Wände.',
        items: [
          { title: 'Lüftung und Brandschutz', description: 'Durchführungen bis Ø 160 mm durch Decken und Wände. Größere Kanäle schneiden wir mit der Wandsäge.' },
          { title: 'Abwasser und Entwässerung', description: 'Durchführungen für Fallleitungen und Regenentwässerung.' },
          { title: 'Strom und Telekommunikation', description: 'Durchführungen für Kabel und Schutzrohre.' },
          { title: 'Verankerungen und Anschlüsse', description: 'Löcher für Anker und Stahlkonstruktionen sowie für Verbindungen zwischen Alt- und Neubau.' },
        ],
      },
      whySpecialist: {
        title: 'Bohren in tragendem Beton',
        intro: 'Ein Loch in einer tragenden Decke oder Wand schwächt den Querschnitt, daher bestimmt der Plan Lage und Durchmesser.',
        items: [
          { title: 'Lage nach Plan', description: 'Lage, Durchmesser und Winkel folgen den Ausführungs- und Statikplänen.' },
          { title: 'Bewehrung', description: 'Vor dem Bohren in tragenden Bauteilen prüfen wir die Lage; die Bohrkrone schneidet die Bewehrung sauber, ohne den Beton um das Loch auszubrechen.' },
          { title: 'Ohne Schläge', description: 'Es werden keine Vibrationen auf das übrige Bauwerk übertragen.' },
          { title: 'Gleichmäßige Serie', description: 'Das Bohrgerät wird auf einem Ständer befestigt, sodass die Löcher einer Serie gerade und im gleichen Winkel sind.' },
        ],
      },
      whyChoose: {
        title: 'Warum PDC zum Bohren',
        items: [
          { title: 'Ausrüstung', description: 'Hilti DD 250-E und DD 150-U sowie Husqvarna DM 400 mit Ständer. Wir bohren mit Wasserkühlung.' },
          { title: 'Arbeit nach Unterlagen', description: 'Wir bohren nach Plänen und Statikplänen; bei Bedarf stimmen wir uns vorab mit Planer und Bauüberwachung ab.' },
          { title: 'Enge Räume und Arbeit in der Höhe', description: 'Keller, Technikräume und Positionen mit eingeschränktem Zugang.' },
          { title: 'Leiser als Stemmen', description: 'Wir können in genutzten Gebäuden bohren und während andere Gewerke arbeiten.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer für Kernbohrungen',
        intro: 'Der Generalunternehmer beauftragt uns mit den Bohrungen, und wir verantworten diesen Teil der Arbeit.',
        bullets: [
          'Bohren nach Ausführungsplan',
          'Abstimmung mit Planer, Bauüberwachung und Generalunternehmer',
          'Schutz umliegender Bauteile',
          'Schnelle Reaktion auf Änderungen auf der Baustelle',
        ],
      },
      siteTypes: {
        title: 'Wo wir bohren',
        intro: 'Fast jedes Projekt mit Haustechnik braucht Kernbohrungen.',
        items: [
          'Wohn- und Bürogebäude',
          'Hotels',
          'Industriegebäude',
          'Tiefgaragen',
          'Technikräume',
          'Sanierung und Erweiterung älterer Gebäude',
        ],
      },
      faq: {
        title: 'Häufige Fragen zum Diamantbohren',
        items: [
          { question: 'Welche Durchmesser und Tiefen sind möglich?', answer: 'Durchmesser Ø 32–160 mm, Tiefe bis 60 cm, in Stahlbeton, Ziegel und Stein. Größere Öffnungen schneiden wir mit der Wandsäge (bis 430 mm Stärke).' },
          { question: 'Was, wenn das Bauteil dicker ist?', answer: 'Wir bohren bis 60 cm tief und sägen bis 430 mm Stärke. Bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { question: 'Kann in tragenden Bauteilen gebohrt werden?', answer: 'Ja, nach Plan und Statik. Vor dem Bohren in tragenden Bauteilen prüfen wir die Lage; die Bohrkrone schneidet die Bewehrung sauber, ohne den Beton um das Loch auszubrechen.' },
          { question: 'Wie lange dauert die Arbeit?', answer: 'Das hängt von Anzahl der Löcher, Durchmessern und Zugang ab. Den Termin stimmen wir mit der Bauleitung ab.' },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie Durchführungen durch Stahlbeton?',
        description: 'Senden Sie einen Plan oder eine Liste der Löcher mit Durchmessern. Wir melden uns mit Ausführungsvorschlag, Dauer und Angebot.',
      },
      relatedConsumerSlug: 'dijamantno-busenje-rijeka',
    },

    'rezanje-betonskih-ploca-i-temelja': {
      slug: 'rezanje-betonskih-ploca-i-temelja',
      breadcrumb: 'Decken- und Fundamentschneiden',
      meta: {
        title: 'Schneiden von Betondecken und Fundamenten | Stahlbeton – PDC',
        description:
          'Diamantschneiden von Betondecken und Stahlbetonfundamenten bis 430 mm Stärke in Rijeka und im Kvarner. Öffnungen, Sanierungen und Leitungsdurchführungen nach Plan.',
      },
      hero: {
        badge: 'Decken und Fundamente',
        h1: 'Schneiden von Betondecken und Stahlbetonfundamenten',
        subtitle:
          'Wir schneiden Decken, Böden und Fundamente bis 430 mm Stärke für Öffnungen, Sanierungen und Leitungsdurchführungen. Bei dickerem Beton senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.',
        ctaPrimary: 'Auftrag beschreiben',
        ctaSecondary: 'Branko Gušić anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Schneiden bis 430 mm Stärke', 'Nach Plan und Statik', 'Keine Schlagvibrationen'],
      },
      scenarios: {
        title: 'Wann wir Decken und Fundamente schneiden',
        intro: 'Decken und Fundamente sind stark bewehrt, herkömmliche Methoden führen hier nicht zum Ergebnis.',
        items: [
          { title: 'Öffnungen in Geschossdecken', description: 'Für Aufzüge, Treppen, Technikschächte und Leitungsdurchführungen.' },
          { title: 'Arbeiten an Fundamenten', description: 'Schneiden von Fundamentteilen bei Sanierungen, Anbauten und geänderter Gründung.' },
          { title: 'Industrieböden', description: 'Für neue Maschinenfundamente, Kanäle und Revisionsöffnungen.' },
          { title: 'Sanierung beschädigter Decken', description: 'Wir schneiden nur den beschädigten Teil heraus, der intakte bleibt.' },
        ],
      },
      whySpecialist: {
        title: 'Warum Decken und Fundamente anspruchsvoll sind',
        intro: 'Jede Öffnung in einer tragenden Decke oder einem Fundament ändert die Lastabtragung.',
        items: [
          { title: 'Statik', description: 'Lage und Maße der Öffnung legt der Statiker (Planer) fest; wir schneiden nach dieser Lösung.' },
          { title: 'Viel Bewehrung', description: 'Die Diamantsäge schneidet Beton und Bewehrung im selben Schnitt.' },
          { title: 'Ohne Schläge', description: 'Keine Schlagvibrationen, die sich auf umliegende Bauteile übertragen.' },
          { title: 'Gerade Kanten', description: 'Bewehrung lässt sich leichter anschließen und neue Bauteile leichter betonieren.' },
        ],
      },
      whyChoose: {
        title: 'Warum PDC',
        items: [
          { title: 'Schnitte bis 430 mm', description: 'Die Wandsäge Husqvarna WS 482 HF schneidet bis 430 mm Stärke. Bei dickeren Decken und Fundamenten senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { title: 'Keller und enge Räume', description: 'Wir arbeiten auch bei eingeschränktem Zugang.' },
          { title: 'Abstimmung mit dem Generalunternehmer', description: 'Termin, Zugang und Übergabe des Arbeitsbereichs stimmen wir mit der Bauleitung ab.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer für Decken und Fundamente',
        intro: 'Uns beauftragt der Generalunternehmer oder direkt der Bauherr, für einen vereinbarten Teil der Arbeit.',
        bullets: [
          'Schneiden nach Ausführungs- und Statikplänen',
          'Abstimmung mit Planer und Bauüberwachung',
          'Arbeit in Bauphasen',
          'Wir halten die Arbeitsschutzregeln der Baustelle ein',
        ],
      },
      siteTypes: {
        title: 'Typische Arbeiten',
        intro: 'Decken und Fundamente werden meist geschnitten bei:',
        items: [
          'Sanierung älterer Gebäude',
          'Anbauten und Aufstockungen',
          'Einbau von Aufzügen und Treppen',
          'Neuen Maschinenfundamenten',
          'Umnutzung von Gewerbeflächen',
          'Neuen Hauptleitungen der Haustechnik',
        ],
      },
      faq: {
        title: 'Häufige Fragen zum Decken- und Fundamentschneiden',
        items: [
          { question: 'Wie dick darf die Decke sein?', answer: 'Bis 430 mm. Bei dickeren Decken und Fundamenten senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { question: 'Ist eine statische Berechnung nötig?', answer: 'Bei tragenden Decken und Fundamenten ja. Die Lösung legt der Statiker (Planer) fest; wir schneiden danach.' },
          { question: 'Können Sie im Keller arbeiten?', answer: 'Ja, auch auf engem Raum und während andere Gewerke arbeiten.' },
          { question: 'Wie lange dauert die Arbeit?', answer: 'Das hängt von Stärke, Bewehrung und Anzahl der Schnitte ab. Einen Termin schlagen wir nach Durchsicht der Pläne oder Besichtigung vor.' },
        ],
      },
      finalCta: {
        title: 'Muss eine Decke oder ein Fundament geschnitten werden?',
        description: 'Senden Sie Beschreibung, Maße und Plan. Wir melden uns mit Ausführungsvorschlag, Termin und Angebot.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'probijanje-okna-dizala': {
      slug: 'probijanje-okna-dizala',
      breadcrumb: 'Aufzugsschacht-Erstellung',
      meta: {
        title: 'Aufzugsschacht im Bestand | Diamantschneiden – PDC',
        description:
          'Aufzugsschächte in bestehenden Gebäuden: Diamantschneiden von Geschossdecken und Wänden bis 430 mm Stärke, nach Plan und Lösung des Statikers.',
      },
      hero: {
        badge: 'Aufzugsschacht im Bestand',
        h1: 'Aufzugsschacht in einem bestehenden Gebäude schneiden',
        subtitle:
          'Wir schneiden Geschossdecken und Wände für Aufzugsschächte in Wohn-, Gewerbe- und öffentlichen Gebäuden, nach Aufzugsplanung und Lösung des Statikers.',
        ctaPrimary: 'Schachtplanung senden',
        ctaSecondary: 'Branko Gušić anrufen',
        imageKey: 'openingCreation',
        trustPoints: ['Schneiden nach Plan und Statik', 'Schnitte bis 430 mm Stärke', 'Leiser als Stemmen'],
      },
      scenarios: {
        title: 'Wann ein Aufzugsschacht geschnitten wird',
        intro: 'Der Schacht geht durch alle Geschosse, daher müssen die Öffnungen genau übereinander liegen.',
        items: [
          { title: 'Wohngebäude', description: 'Nachrüstung eines Aufzugs in bestehenden Mehrfamilienhäusern, z. B. bei energetischer Sanierung oder für Barrierefreiheit.' },
          { title: 'Gewerbegebäude', description: 'Bei Umnutzung oder wenn das Gebäude einen neuen Aufzug braucht.' },
          { title: 'Öffentliche Gebäude und Hotels', description: 'Schulen, Gesundheitszentren und Hotels, oft während das Gebäude genutzt wird.' },
          { title: 'Ältere Gebäude', description: 'In älteren Konstruktionen braucht jede Öffnung sorgfältige Vorbereitung.' },
        ],
      },
      whySpecialist: {
        title: 'Warum ein Aufzugsschacht ein Sonderfall ist',
        intro: 'Ein Schacht bedeutet eine Deckenöffnung in jedem Geschoss, an einer genau festgelegten Stelle.',
        items: [
          { title: 'Tragwerk', description: 'Bei Öffnungen in tragenden Decken und Wänden legt der Statiker (Planer) Lösung und Sturz fest; wir schneiden nach dieser Lösung.' },
          { title: 'Öffnungen übereinander', description: 'Vor dem Schneiden messen und markieren wir die Lage in jedem Geschoss.' },
          { title: 'Gebäude in Nutzung', description: 'Wir schneiden ohne Schläge und leiser als Stemmen und stimmen den Ablauf mit Bewohnern oder Nutzern ab.' },
          { title: 'Gerade Kanten', description: 'Sie erleichtern den Einbau von Führungsschienen und Verkleidungen sowie die Nacharbeit, ohne ausgebrochenen Beton.' },
        ],
      },
      whyChoose: {
        title: 'Warum PDC für Aufzugsschächte',
        items: [
          { title: 'Ausrüstung', description: 'Wandsäge Husqvarna WS 482 HF (bis 430 mm Stärke) und Kernbohrgeräte. Bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { title: 'Arbeit mit dem Planer', description: 'Wir schneiden nach der Aufzugsplanung, in Abstimmung mit Tragwerksplaner und Bauüberwachung.' },
          { title: 'Weniger Staub, leiser als Stemmen', description: 'Wasserkühlung und schlagfreies Schneiden erlauben die Arbeit in einem genutzten Gebäude.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer für Aufzugsschächte',
        intro: 'Am Schacht arbeiten Planer, Generalunternehmer und Aufzugslieferant. Wir schneiden Decken und Wände.',
        bullets: [
          'Abstimmung mit Planer und Aufzugslieferant',
          'Schneiden nach Ausführungsplanung des Schachts',
          'Arbeit Geschoss für Geschoss',
          'Schutz der Gemeinschaftsflächen nach Vereinbarung',
        ],
      },
      siteTypes: {
        title: 'Gebäude, die Aufzüge nachrüsten',
        intro: 'Typische Gebäude:',
        items: [
          'Wohngebäude in energetischer Sanierung',
          'Büro- und Gewerbegebäude',
          'Geschäfte und Einkaufszentren',
          'Hotels',
          'Schulen, Pflegeheime und öffentliche Einrichtungen',
          'Barrierefreie Umbauten',
        ],
      },
      faq: {
        title: 'Häufige Fragen zu Aufzugsschächten',
        items: [
          { question: 'Können Sie in einem genutzten Gebäude arbeiten?', answer: 'Ja. Wir schneiden in Phasen, ohne Schläge und leiser als Stemmen. Den Schutz der Gemeinschaftsflächen vereinbaren wir vorab.' },
          { question: 'Arbeiten Sie nach der Aufzugsplanung?', answer: 'Ja, in Abstimmung mit Tragwerksplaner, Bauüberwachung und Aufzugslieferant.' },
          { question: 'Wie liegen die Öffnungen in allen Geschossen übereinander?', answer: 'Vor dem Schneiden messen und markieren wir die Lage in jedem Geschoss. Diamantschneiden ergibt gerade Kanten.' },
          { question: 'Wie lange dauert ein Schacht?', answer: 'Das hängt von Geschosszahl, Deckenstärke und Zugang ab. Den Ablauf stimmen wir mit Generalunternehmer und Aufzugslieferant ab.' },
        ],
      },
      finalCta: {
        title: 'Planen Sie einen Aufzug in einem bestehenden Gebäude?',
        description: 'Senden Sie die Aufzugsplanung oder eine Beschreibung. Wir melden uns mit Ausführungsvorschlag, Termin und Angebot.',
      },
      relatedConsumerSlug: 'izrada-otvora-rijeka',
    },
  },
};

// Ordered list of B2B slugs used in routing, sitemap and internal linking.
export const b2bLandingPageOrder = [
  'kooperanti-za-rezanje-betona',
  'industrijsko-rezanje-armiranog-betona',
  'dijamantno-busenje-velikih-profila',
  'rezanje-betonskih-ploca-i-temelja',
  'probijanje-okna-dizala',
] as const;

export type B2BLandingPageSlug = (typeof b2bLandingPageOrder)[number];
