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
      breadcrumb: 'Kooperanti za rezanje betona',
      meta: {
        title: 'Kooperanti za rezanje betona | Specijalistički podizvođač – PDC',
        description:
          'PDC kao specijalistički kooperant za rezanje betona i armiranog betona na zahtjevnim gradilištima. Brza mobilizacija, kontrolirana izvedba, koordinacija s izvođačima.',
      },
      hero: {
        badge: 'Kooperanti i podizvođači',
        h1: 'Specijalistički kooperant za rezanje betona na zahtjevnim gradilištima',
        subtitle:
          'PDC se uključuje u projekte kao fokusirani podizvođač za dijamantno rezanje armiranog betona – za planirane faze, urgentne intervencije i tehnički osjetljive zahvate na aktivnim gradilištima.',
        ctaPrimary: 'Pošaljite opis projekta',
        ctaSecondary: 'Nazovite voditelja',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Brza mobilizacija tima i opreme',
          'Koordinacija s ostalim izvođačima',
          'Izvedba prema projektu i statici',
        ],
      },
      scenarios: {
        title: 'Tipične situacije za angažman kooperanta',
        intro:
          'Izvođači i investitori angažiraju PDC ondje gdje je potrebna specijalizirana dijamantna tehnika koju vlastiti resursi ne pokrivaju – bilo zbog opreme, iskustva ili vremenskih rokova.',
        items: [
          {
            title: 'Tehnički osjetljive faze izvedbe',
            description:
              'Rezanje armiranog betona u fazama gdje udarne tehnike nisu opcija – u naseljenim zgradama, aktivnim poslovnim prostorima ili u blizini osjetljive opreme.',
          },
          {
            title: 'Pokrivanje vršnog opterećenja gradilišta',
            description:
              'Dolazimo kao dodatni resurs kad se termini stežu i vlastiti tim ne može istovremeno pokriti sve betonske intervencije.',
          },
          {
            title: 'Urgentne intervencije i sanacije',
            description:
              'Brza mobilizacija za hitna rezanja zbog izmjena projekta, grešaka u izvedbi ili otkrivenih problema tijekom građevinskih radova.',
          },
          {
            title: 'Specijalizirani zahvati izvan standardnog repertoara',
            description:
              'Rezovi do 430 mm debljine, zahtjevne pozicije, rad u visinama, suženim prostorima i drugim uvjetima koji zahtijevaju dijamantnu opremu i iskusne operatere.',
          },
          {
            title: 'Dugoročna podrška kao stalni kooperant',
            description:
              'Kontinuirana suradnja s građevinskim tvrtkama koje redovito trebaju dijamantno rezanje i bušenje kao dio svojih projekata.',
          },
          {
            title: 'Brušenje i priprema betonskih podova',
            description:
              'Brušenje podova i priprema podloge za epoksid, mikrocement ili završne obloge, te polirani beton po Husqvarna Superfloor™ postupku za skladišta, garaže i poslovne prostore.',
          },
        ],
      },
      whySpecialist: {
        title: 'Zašto specijalistička izvedba smanjuje rizik projekta',
        intro:
          'Rezanje armiranog betona je jedan od onih zahvata gdje se posljedice loše izvedbe vide tek kasnije – u statici, rokovima i dodatnim troškovima sanacije.',
        items: [
          {
            title: 'Kontrolirani utjecaj na konstrukciju',
            description:
              'Dijamantna tehnika ne prenosi udarne vibracije na okolne elemente, što je ključno kod zahvata na aktivnim objektima, u blizini opreme ili na starijim konstrukcijama.',
          },
          {
            title: 'Precizna izvedba prema dokumentaciji',
            description:
              'Rezovi se izvode prema izvedbenom projektu i statičkim crtežima – bez improvizacije koja bi kasnije komplicirala oslonce, armaturu ili nastavak radova.',
          },
          {
            title: 'Manje zastoja na gradilištu',
            description:
              'Čisti, precizni rezovi znače manje dodatne obrade i manje blokiranja ostalih struka – stolarija, instalateri i zidari nastavljaju rad bez čekanja.',
          },
          {
            title: 'Predvidiv ishod za voditelja projekta',
            description:
              'Specijalist donosi iskustvo u procjeni rizika i vremena izvedbe, što voditeljima projekta olakšava planiranje termina i resursa drugih izvođača.',
          },
        ],
      },
      whyChoose: {
        title: 'Zašto izvođači i investitori odabiru PDC',
        items: [
          {
            title: 'Fokus na dijamantnu tehniku',
            description:
              'PDC ne radi sve. Bavimo se dijamantnim rezanjem, bušenjem i brušenjem betona, pa su oprema i iskustvo posvećeni točno tome.',
          },
          {
            title: 'Brza mobilizacija na Kvarneru',
            description:
              'Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk. Za urgentne intervencije najčešće izlazimo u roku od 24–48 sati.',
          },
          {
            title: 'Koordinacija s ostalim izvođačima',
            description:
              'Navikli smo raditi kao dio većeg tima – termin izlaska, pristup, zaštita okolnih elemenata i čišćenje usklađuju se s voditeljem gradilišta.',
          },
          {
            title: 'Profesionalna oprema za zahtjevne zadatke',
            description:
              'Husqvarna zidne pile i Hilti sustavi dijamantnog bušenja za rad u armiranom betonu, uz aktivnu kontrolu momenta i vodeno hlađenje.',
          },
        ],
      },
      cooperation: {
        title: 'PDC kao specijalistički podizvođač',
        intro:
          'PDC se angažira kao fokusirani kooperant za betonske intervencije – bez preuzimanja dijelova posla koji ne spadaju u specijalnost. Time se zadržava jasna odgovornost između izvođača, specijalista i nadzora.',
        bullets: [
          'Jasno definiran opseg rada i odgovornost',
          'Ugovorni model prilagođen podizvođačkoj suradnji',
          'Koordinacija s voditeljem gradilišta i ostalim strukama',
          'Fleksibilnost kod planiranih i neplaniranih termina',
          'Pridržavanje HSE standarda i sigurnosnih protokola gradilišta',
          'Dokumentacija izvedbe na zahtjev investitora ili nadzora',
        ],
      },
      siteTypes: {
        title: 'Tipovi gradilišta na kojima PDC redovito radi',
        intro:
          'Projekti na kojima nas angažiraju kreću se od stambenih višekatnica do industrijskih pogona i infrastrukture.',
        items: [
          'Stambene višekatnice u rekonstrukciji i nadogradnji',
          'Poslovni i trgovački objekti u adaptaciji',
          'Industrijski pogoni i proizvodne hale',
          'Podzemne garaže i logistički centri',
          'Javni i institucionalni objekti',
          'Infrastrukturni objekti i tehnički prostori',
          'Hotelski i turistički kompleksi',
        ],
      },
      faq: {
        title: 'Česta pitanja izvođača i investitora',
        items: [
          {
            question: 'Možete li doći na gradilište samo za specifičnu fazu?',
            answer:
              'Da. Angažiramo se točno za onaj dio posla koji zahtijeva specijalističku dijamantnu tehniku – bez preuzimanja drugih struka. Opseg i termin definiraju se s voditeljem gradilišta.',
          },
          {
            question: 'Kako se dogovara suradnja i ugovorni odnos?',
            answer:
              'Radimo i kao direktni podizvođač glavnom izvođaču i kao specijalistički kooperant prema potpisanom ugovoru s investitorom. Ugovorni model se prilagođava projektu.',
          },
          {
            question: 'Koliko brzo možete mobilizirati tim?',
            answer:
              'Za projekte u Rijeci i na Kvarneru najčešće u roku od 24–48 sati za urgentne intervencije. Veći planirani zahvati usuglašavaju se prema terminu gradilišta.',
          },
          {
            question: 'Radite li po izvedbenom projektu i statici?',
            answer:
              'Da. Rezovi se planiraju prema projektnoj dokumentaciji i statičkim crtežima. Po potrebi se koordiniramo s projektantom i nadzornim inženjerom prije početka zahvata.',
          },
          {
            question: 'Pružate li dokumentaciju izvedbe?',
            answer:
              'Na zahtjev investitora ili nadzora dostavljamo izvještaj o izvedenim radovima, fotografije i osnovne zapise o opsegu zahvata.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate specijalističkog kooperanta za rezanje betona?',
        description:
          'Pošaljite opis projekta, projektnu dokumentaciju ili kratki opis faze u kojoj nas trebate. Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'industrijsko-rezanje-armiranog-betona': {
      slug: 'industrijsko-rezanje-armiranog-betona',
      breadcrumb: 'Industrijsko rezanje armiranog betona',
      meta: {
        title: 'Industrijsko rezanje armiranog betona | Specijalistička izvedba – PDC',
        description:
          'Industrijsko dijamantno rezanje armiranog betona u proizvodnim pogonima, halama i infrastrukturnim objektima. Bez prekidanja susjednih procesa.',
      },
      hero: {
        badge: 'Industrijsko rezanje',
        h1: 'Industrijsko rezanje armiranog betona – kontrolirana izvedba na aktivnim pogonima',
        subtitle:
          'Dijamantno rezanje armiranog betona u proizvodnim halama, industrijskim pogonima, logističkim centrima i infrastrukturnim objektima – uz kontrolirani utjecaj na susjedne procese i opremu.',
        ctaPrimary: 'Pošaljite projekt',
        ctaSecondary: 'Nazovite voditelja',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Rad bez udarnih vibracija',
          'Minimalan utjecaj na pogon',
          'Dokumentirana izvedba',
        ],
      },
      scenarios: {
        title: 'Kada je potrebno industrijsko rezanje betona',
        intro:
          'Industrijsko rezanje traži kontrolirani pristup – pogon često radi, oprema je osjetljiva, a svaki prekid proizvodnje stvara štetu. Tipične situacije:',
        items: [
          {
            title: 'Rezanje industrijskih podova i ploča',
            description:
              'Otvori i rezovi u debelim armiranim industrijskim podovima za nove temelje, kanale, revizione otvore i instalacijske prolaze.',
          },
          {
            title: 'Modifikacije proizvodnih hala',
            description:
              'Zahvati u armiranom betonu prilikom preuređenja proizvodnih linija, dodavanja nove opreme ili preraspodjele prostora.',
          },
          {
            title: 'Infrastrukturne intervencije',
            description:
              'Rezanje betona u energetskim, vodoopskrbnim i prometnim objektima, uz poštivanje ograničenja i sigurnosnih pravila operatera.',
          },
          {
            title: 'Logistički centri i garaže',
            description:
              'Zahvati u podzemnim garažama, skladištima i logističkim centrima, često u uvjetima ograničene visine i pristupa.',
          },
          {
            title: 'Zahvati u fazama bez prekida pogona',
            description:
              'Izvedba u smjenama, vikendom ili noćnim terminima kako bi se zadržala proizvodnja u okolnim zonama.',
          },
        ],
      },
      whySpecialist: {
        title: 'Zašto industrijski zahvati traže specijalističku izvedbu',
        intro:
          'U industrijskim uvjetima trošak pogreške nije samo građevinski – mjeri se i u zastoju proizvodnje, opreme i logistike.',
        items: [
          {
            title: 'Minimalan utjecaj na okolnu opremu',
            description:
              'Dijamantna tehnika ne generira udarne vibracije koje bi mogle utjecati na osjetljive strojeve, mjernu opremu ili susjedne betonske konstrukcije.',
          },
          {
            title: 'Predvidiva izvedba prema rasporedu',
            description:
              'Planira se točan vremenski okvir zahvata, uključujući mobilizaciju, izvedbu, čišćenje i dokumentaciju – što je ključno za voditelje pogona.',
          },
          {
            title: 'Kontrola prašine i mulja',
            description:
              'Vodeno hlađenje i prihvat mulja omogućuju rad u zonama gdje čistoća prostora ima operativni i higijenski značaj.',
          },
          {
            title: 'Sigurnost u kompleksnim uvjetima',
            description:
              'Rad u blizini opreme, cjevovoda, kabela i medijskih vodova zahtijeva iskustvo i discipliniran pristup sigurnosnim pravilima pogona.',
          },
        ],
      },
      whyChoose: {
        title: 'Zašto voditelji industrijskih projekata biraju PDC',
        items: [
          {
            title: 'Oprema za armirani beton velike debljine',
            description:
              'Husqvarna zidne pile visoke frekvencije za rezove do 430 mm dubine, za realne industrijske debljine konstrukcije.',
          },
          {
            title: 'Rad prema HSE pravilima pogona',
            description:
              'Navikli smo raditi u pogonima s jasnim sigurnosnim protokolima, dozvolama za rad i koordinacijom s operaterom.',
          },
          {
            title: 'Fleksibilnost kod smjena i noćnog rada',
            description:
              'Kad proizvodnja ne smije stati, izvedbu organiziramo u dogovorenim terminima izvan redovne smjene.',
          },
          {
            title: 'Čist završetak radnog mjesta',
            description:
              'Nakon izvedbe prostor ostaje spreman za nastavak operacija – bez šute, bez mulja i bez naknadnog čišćenja na teret operatera.',
          },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant na industrijskim projektima',
        intro:
          'Na industrijskim zahvatima PDC se najčešće angažira kao specijalistički kooperant glavnog izvođača ili direktno od operatera pogona, za jasno definirani segment rada.',
        bullets: [
          'Tehničko usklađivanje s voditeljem pogona i glavnim izvođačem',
          'Rad u dogovorenim terminima bez prekida proizvodnje',
          'Poštivanje sigurnosnih protokola i dozvola za rad',
          'Priprema prostora, zaštita opreme i čišćenje nakon izvedbe',
          'Dokumentacija izvedbe i fotografije po potrebi',
          'Jasna podjela odgovornosti u ugovornom odnosu',
        ],
      },
      siteTypes: {
        title: 'Tipovi industrijskih objekata',
        intro:
          'Na ovakvim projektima redovito surađujemo s voditeljima održavanja, projektnim timovima i glavnim izvođačima.',
        items: [
          'Proizvodne hale i industrijski pogoni',
          'Logistički centri i skladišta',
          'Podzemne garaže i javni parkinzi',
          'Energetski i infrastrukturni objekti',
          'Prehrambena i farmaceutska industrija',
          'Prometni objekti (luke, terminali)',
          'Postrojenja za tretman voda',
        ],
      },
      faq: {
        title: 'Česta pitanja za industrijske zahvate',
        items: [
          {
            question: 'Možete li raditi u pogonu koji ne smije stati?',
            answer:
              'Da. Zahvate planiramo u dogovorenim terminima, uključujući smjene izvan radnog vremena, vikend i noćne termine, u skladu s rasporedom operatera.',
          },
          {
            question: 'Kako štitite okolnu opremu tijekom izvedbe?',
            answer:
              'Prije početka pripremamo zaštitu okolne opreme, koristimo prihvat mulja i vodenog hlađenja, te odabiremo tehniku reza koja minimizira utjecaj na susjedne strojeve i konstrukcije.',
          },
          {
            question: 'Možete li raditi prema HSE pravilima pogona?',
            answer:
              'Radimo prema pravilima pogona, uključujući dozvole za rad, upotrebu osobne zaštitne opreme i koordinaciju s voditeljem sigurnosti na projektu.',
          },
          {
            question: 'Dostavljate li dokumentaciju izvedbe?',
            answer:
              'Na zahtjev pripremamo fotografije i sažetak izvedenih radova za potrebe investitora, operatera i nadzora.',
          },
          {
            question: 'Radite li izvan Rijeke?',
            answer:
              'Za veće industrijske projekte izlazimo i izvan Kvarnera, uz dogovor oko termina i uvjeta mobilizacije.',
          },
        ],
      },
      finalCta: {
        title: 'Planirate industrijski zahvat u betonu?',
        description:
          'Pošaljite osnovne informacije o projektu – tip objekta, debljine konstrukcije, očekivani termin. Javljamo se s prijedlogom izvedbe, terminima i ponudom.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'dijamantno-busenje-velikih-profila': {
      slug: 'dijamantno-busenje-velikih-profila',
      breadcrumb: 'Dijamantno bušenje prolaza do Ø 160 mm',
      meta: {
        title: 'Dijamantno bušenje prolaza do Ø 160 mm | Armirani beton – PDC',
        description:
          'Dijamantno bušenje prolaza do Ø 160 mm u armiranom betonu za instalacije, odvodnju, ventilaciju i sidrenja. Serije rupa prema projektu i statici. Veći prolazi rezanjem zidnom pilom.',
      },
      hero: {
        badge: 'Bušenje do Ø 160 mm',
        h1: 'Dijamantno bušenje prolaza do Ø 160 mm u armiranom betonu',
        subtitle:
          'Serije rupa do Ø 160 mm za instalacije, odvodnju, ventilaciju i sidrenja, prema izvedbenom projektu i statičkim crtežima. Veće otvore izvodimo rezanjem zidnom pilom.',
        ctaPrimary: 'Pošaljite nacrt',
        ctaSecondary: 'Nazovite voditelja',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Aktivna kontrola momenta',
          'Izvedba prema statičkoj dokumentaciji',
          'Rad bez udarnih vibracija',
        ],
      },
      scenarios: {
        title: 'Kada izvođači trebaju serije dijamantnih bušenja',
        intro:
          'Instalacije u novogradnji i rekonstrukciji traže mnogo točno postavljenih rupa kroz ploče i zidove, bez oštećenja armature i okolnog betona.',
        items: [
          {
            title: 'Ventilacija i protupožarni sustavi',
            description:
              'Prolazi do Ø 160 mm kroz ploče i zidove za ventilacijske cijevi, odvod i protupožarne sustave. Veće kanale izvodimo rezanjem.',
          },
          {
            title: 'Kanalizacija i odvodnja',
            description:
              'Prolazi za vertikale kanalizacije, oborinske odvodnje i tehničke spojeve u novogradnji i rekonstrukciji.',
          },
          {
            title: 'Energetski i telekom prolazi',
            description:
              'Prolazi za kabele, zaštitne cijevi i instalacijske trase u poslovnim i infrastrukturnim objektima.',
          },
          {
            title: 'Konstrukcijski spojevi i sidrenja',
            description:
              'Bušenje za ugradnju čeličnih konstrukcija, sidara i prolaznih elemenata između postojećih i novih dijelova konstrukcije.',
          },
          {
            title: 'Sanacije i dogradnje',
            description:
              'Prolazi između postojećih i novih dijelova objekta prilikom sanacije, dogradnje i dodavanja novih funkcionalnih cjelina.',
          },
        ],
      },
      whySpecialist: {
        title: 'Zašto bušenje u nosivom betonu traži specijalista',
        intro:
          'Bušenja u nosivim elementima imaju dvostruku težinu – ne samo tehničku, nego i statičku. Izvedba se ne improvizira na gradilištu.',
        items: [
          {
            title: 'Izvedba prema statičkoj analizi',
            description:
              'Pozicija, promjer i kut bušenja slijede izvedbeni projekt i statičke proračune – kako ne bi došlo do nedopuštenog slabljenja nosivog presjeka.',
          },
          {
            title: 'Čisto presijecanje armature',
            description:
              'Dijamantna kruna reže armaturu bez udaraca. Ne nastaje ispucavanje betona oko šipki, a nosivost presjeka ostaje predvidiva.',
          },
          {
            title: 'Kontrolirani utjecaj na okolnu konstrukciju',
            description:
              'Nema udarnih vibracija koje bi se prenijele na susjedne elemente, što je posebno važno kod zahvata u postojećoj konstrukciji pod opterećenjem.',
          },
          {
            title: 'Točnost u seriji',
            description:
              'Kad se u nizu buše deseci rupa, svaka mora biti na mjestu i pod pravim kutom. Bušilicu sidrimo na stalak i kontroliramo moment, pa serija ostaje ujednačena.',
          },
        ],
      },
      whyChoose: {
        title: 'Zašto voditelji projekata biraju PDC za dijamantno bušenje',
        items: [
          {
            title: 'Hilti dijamantne bušilice',
            description:
              'Profesionalne Hilti bušilice s kontrolom momenta i stabilnim stalkom, za rupe do Ø 160 mm u armiranom betonu.',
          },
          {
            title: 'Rad prema projektnoj dokumentaciji',
            description:
              'Bušenja se izvode prema nacrtima, izvedbenim detaljima i statičkim crtežima. Koordiniramo se s projektantom i nadzorom prije početka zahvata.',
          },
          {
            title: 'Iskustvo u zahtjevnim pozicijama',
            description:
              'Radimo i u suženim prostorima, na visini, u podrumima i tehničkim prostorijama – ondje gdje je pristup ograničen, a zahtjev tehnički složen.',
          },
          {
            title: 'Tih rad u urbanim zonama',
            description:
              'Razina buke omogućuje izvedbu u naseljenim zgradama i u zonama gdje druge struke paralelno rade.',
          },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant za dijamantno bušenje',
        intro:
          'Serijska bušenja najčešće su dio zahtjevnijih izvedbenih faza, gdje glavni izvođač angažira specijalista upravo zbog opreme i iskustva u armiranom betonu.',
        bullets: [
          'Izvedba po izvedbenom projektu i statičkim crtežima',
          'Koordinacija s projektantom, nadzorom i glavnim izvođačem',
          'Priprema pristupa i zaštita okolnih elemenata',
          'Dokumentacija izvedbe na zahtjev investitora',
          'Jasna odgovornost za segment rada u okviru podizvođačkog odnosa',
          'Brza reakcija na izmjene na gradilištu',
        ],
      },
      siteTypes: {
        title: 'Tipovi zahvata i objekata',
        intro:
          'Dijamantna bušenja potrebna su u najrazličitijim projektima – od stambene višekatnice do infrastrukture.',
        items: [
          'Stambene i poslovne višekatnice',
          'Hotelski i turistički objekti',
          'Industrijska postrojenja',
          'Podzemne garaže i logistika',
          'Objekti za tretman voda i medija',
          'Infrastrukturni i tehnički prostori',
          'Sanacije i dogradnje starijih objekata',
        ],
      },
      faq: {
        title: 'Česta pitanja o dijamantnom bušenju',
        items: [
          {
            question: 'Koji promjeri bušenja su mogući?',
            answer:
              'Bušimo rupe do Ø 160 mm u armiranom betonu, cigli i kamenu. Za veće prolaze režemo otvor zidnom pilom (do 430 mm debljine) ili kombiniramo rezanje i niz bušenja.',
          },
          {
            question: 'Radite li prema projektu i statici?',
            answer:
              'Da. Pozicija, promjer i kut bušenja slijede izvedbeni projekt i statičke crteže. Po potrebi koordiniramo s projektantom i nadzorom prije početka zahvata.',
          },
          {
            question: 'Može li se bušiti u nosivim elementima?',
            answer:
              'Može, ali isključivo u okviru statičke analize i prema projektnoj dokumentaciji. Kod zahvata u ključnim nosivim elementima obavezna je suglasnost projektanta.',
          },
          {
            question: 'Kako osiguravate točnost pozicije?',
            answer:
              'Prije bušenja provodimo precizno mjerenje i označavanje, stabiliziramo postolje i kontroliramo proces aktivnom kontrolom momenta na opremi.',
          },
          {
            question: 'Koliko traje izvedba kod većih projekata?',
            answer:
              'Izvedba se planira prema broju bušenja, promjerima i pristupu lokaciji. Termini se definiraju u dogovoru s voditeljem gradilišta.',
          },
        ],
      },
      finalCta: {
        title: 'Planirate prolaze za instalacije u armiranom betonu?',
        description:
          'Pošaljite projektnu dokumentaciju i opis zahvata. Javljamo se s prijedlogom izvedbe, procjenom trajanja i ponudom.',
      },
      relatedConsumerSlug: 'dijamantno-busenje-rijeka',
    },

    'rezanje-betonskih-ploca-i-temelja': {
      slug: 'rezanje-betonskih-ploca-i-temelja',
      breadcrumb: 'Rezanje ploča i temelja',
      meta: {
        title: 'Rezanje betonskih ploča i temelja | Armirani beton – PDC',
        description:
          'Dijamantno rezanje betonskih ploča i armiranih temelja u Rijeci i na Kvarneru. Kontrolirani zahvati u temeljnim konstrukcijama, podovima i nosivim pločama.',
      },
      hero: {
        badge: 'Ploče i temelji',
        h1: 'Rezanje betonskih ploča i armiranih temelja – kontrolirani zahvati u nosivoj konstrukciji',
        subtitle:
          'Dijamantno rezanje debelih betonskih ploča, podnih konstrukcija i armiranih temelja za otvore, sanacije, nove oslonce i instalacijske prolaze.',
        ctaPrimary: 'Pošaljite opis zahvata',
        ctaSecondary: 'Nazovite voditelja',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Precizni rezovi u debelom betonu',
          'Kontroliran utjecaj na statiku',
          'Čista izvedba bez udara',
        ],
      },
      scenarios: {
        title: 'Kada je potrebno rezanje ploča i temelja',
        intro:
          'Rezanje u pločama i temeljima traži iskustvo i dijamantnu opremu – klasične tehnike ovdje jednostavno ne rade. Tipične situacije:',
        items: [
          {
            title: 'Novi otvori u međukatnim pločama',
            description:
              'Rezanje otvora za dizala, stepeništa, tehničke kanale i velike instalacijske prolaze u postojećim međukatnim konstrukcijama.',
          },
          {
            title: 'Zahvati u armiranim temeljima',
            description:
              'Kontrolirano rezanje dijelova temeljnih konstrukcija kod sanacija, dogradnji i promjena koncepta temeljenja.',
          },
          {
            title: 'Industrijski podovi velikih debljina',
            description:
              'Rezanje u debelim armiranim industrijskim podovima za nove temelje strojeva, kanale i revizione otvore.',
          },
          {
            title: 'Sanacije oštećenih ploča',
            description:
              'Uklanjanje samo oštećenog dijela ploče ili temelja, uz zadržavanje i reintegraciju zdravog dijela konstrukcije.',
          },
          {
            title: 'Instalacijski prolazi u temeljnim zonama',
            description:
              'Precizni prolazi za kanalizaciju, vodovod, grijanje i ostale medije u podrumskim i temeljnim zonama.',
          },
        ],
      },
      whySpecialist: {
        title: 'Zašto su ploče i temelji poseban izazov',
        intro:
          'Ploče i temelji su najosjetljiviji dijelovi konstrukcije – svaka greška ovdje direktno utječe na ukupnu statiku objekta.',
        items: [
          {
            title: 'Velike debljine i puno armature',
            description:
              'Ploče i temelji često imaju više redova armature i značajnu debljinu – bez specijalizirane dijamantne opreme zahvat je dug i neprecizan.',
          },
          {
            title: 'Izravan utjecaj na statiku',
            description:
              'Svaki otvor u nosivoj ploči ili temelju mijenja način prijenosa opterećenja. Pozicija i dimenzije moraju biti usklađene s projektom.',
          },
          {
            title: 'Kontrolirana izvedba bez udaraca',
            description:
              'Udarne tehnike u temeljima stvaraju rizik od mikropukotina i prijenosa vibracija na okolne elemente. Dijamantno rezanje eliminira taj problem.',
          },
          {
            title: 'Priprema za daljnje radove',
            description:
              'Čisti rezovi pojednostavljuju pripremu novih betonskih elemenata, armature i spojeva sa zdravim dijelom postojeće konstrukcije.',
          },
        ],
      },
      whyChoose: {
        title: 'Zašto se investitori i projektanti oslanjaju na PDC',
        items: [
          {
            title: 'Oprema za velike debljine',
            description:
              'Zidne pile visoke frekvencije omogućuju rezove do 430 mm dubine, što pokriva najveći dio realnih ploča i temelja.',
          },
          {
            title: 'Planirana izvedba prema projektu',
            description:
              'Radimo prema izvedbenoj dokumentaciji, u koordinaciji s projektantom i nadzornim inženjerom, kad to zahtjev projekta nalaže.',
          },
          {
            title: 'Iskustvo u zahtjevnim zonama',
            description:
              'Radimo i u podrumskim prostorijama, tehničkim nivoima i skučenim uvjetima gdje je pristup ograničen.',
          },
          {
            title: 'Jasna koordinacija s glavnim izvođačem',
            description:
              'Termini izlaska, pristup i predaja radnog mjesta usklađuju se s voditeljem gradilišta za predvidiv tijek radova.',
          },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant za zahvate u nosivoj konstrukciji',
        intro:
          'Kod zahvata u pločama i temeljima obično smo angažirani od strane glavnog izvođača ili direktno od investitora, za jasno definirani opseg specijalističkog rada.',
        bullets: [
          'Izvedba prema izvedbenom projektu i statičkim crtežima',
          'Koordinacija s projektantom i nadzornim inženjerom',
          'Jasna podjela odgovornosti u ugovornom odnosu',
          'Dokumentacija izvedbe na zahtjev investitora',
          'Fleksibilnost u fazama rada na gradilištu',
          'Rad u skladu s HSE pravilima projekta',
        ],
      },
      siteTypes: {
        title: 'Tipovi zahvata',
        intro:
          'Na kojim projektima najčešće radimo rezove u pločama i temeljima:',
        items: [
          'Sanacije starih zgrada i infrastrukturnih objekata',
          'Dogradnje i nadogradnje postojećih objekata',
          'Dodavanje novih dizala i stepeništa',
          'Industrijske preinake i novi temelji strojeva',
          'Prenamjene poslovnih prostora',
          'Podrumske i tehničke zone',
          'Pripreme za nove instalacijske magistrale',
        ],
      },
      faq: {
        title: 'Česta pitanja o rezanju ploča i temelja',
        items: [
          {
            question: 'Do koje dubine možete rezati ploču?',
            answer:
              'Našom zidnom pilom izvodimo rezove do 430 mm. Za veće debljine koristimo kombinaciju rezanja i dijamantnog bušenja.',
          },
          {
            question: 'Je li potrebna statička analiza prije zahvata?',
            answer:
              'Kod zahvata u nosivim pločama i temeljima – da. Radimo isključivo prema projektu i statičkim crtežima, a po potrebi uključujemo projektanta u koordinaciju.',
          },
          {
            question: 'Možete li raditi u podrumskim i tehničkim prostorima?',
            answer:
              'Možemo. Navikli smo na skučene uvjete, ograničen pristup i paralelni rad drugih struka.',
          },
          {
            question: 'Kako izgleda rub reza?',
            answer:
              'Dijamantno rezanje daje ravne, čiste rubove bez izlomljenog betona, što olakšava pripremu armature i novih spojeva sa zdravim dijelom konstrukcije.',
          },
          {
            question: 'Koliko traje izvedba?',
            answer:
              'Termini ovise o debljini, količini armature i broju rezova. Prijedlog termina dajemo nakon pregleda dokumentacije ili uvida u gradilište.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate rezanje u ploči ili temeljima?',
        description:
          'Pošaljite opis zahvata i projektnu dokumentaciju – javljamo se s procjenom izvedbe, terminom i ponudom.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },

    'probijanje-okna-dizala': {
      slug: 'probijanje-okna-dizala',
      breadcrumb: 'Probijanje okna dizala',
      meta: {
        title: 'Probijanje okna dizala | Dijamantno rezanje – PDC',
        description:
          'Probijanje i izrada okna dizala u postojećim objektima. Kontrolirano rezanje međukatnih ploča i zidova uz očuvanje nosive konstrukcije.',
      },
      hero: {
        badge: 'Okno dizala u postojećem objektu',
        h1: 'Probijanje okna dizala – kontrolirani zahvat u postojećoj konstrukciji',
        subtitle:
          'Dijamantno rezanje međukatnih ploča i zidova za izradu okna dizala u postojećim stambenim, poslovnim i javnim objektima, uz jasan plan i koordinaciju s projektantom.',
        ctaPrimary: 'Pošaljite projekt okna',
        ctaSecondary: 'Nazovite voditelja',
        imageKey: 'openingCreation',
        trustPoints: [
          'Očuvanje nosive konstrukcije',
          'Rezovi prema izvedbenom projektu',
          'Rad u naseljenim zgradama',
        ],
      },
      scenarios: {
        title: 'Kada je potrebno probijanje okna dizala',
        intro:
          'Dodavanje dizala u postojeći objekt jedan je od tehnički najzahtjevnijih zahvata u građevini – svaki centimetar otvora u ploči mora biti dobro planiran.',
        items: [
          {
            title: 'Dogradnja dizala u stambenim zgradama',
            description:
              'Izrada okna u postojećim višekatnicama kao dio energetske obnove, prilagodbe osobama s invaliditetom ili podizanja standarda zgrade.',
          },
          {
            title: 'Dodavanje dizala u poslovne objekte',
            description:
              'Zahvati u uredskim i trgovačkim objektima prilikom prenamjene prostora ili proširenja kapaciteta vertikalne komunikacije.',
          },
          {
            title: 'Javni i institucionalni objekti',
            description:
              'Škole, domovi zdravlja, javne ustanove – izrada okna dizala u objektima koji često ostaju u funkciji tijekom zahvata.',
          },
          {
            title: 'Hotelski i turistički objekti',
            description:
              'Prenamjene, preuređenja i dogradnje hotelskih objekata u kojima je potrebno dodati dizalo ili proširiti postojeće okno.',
          },
          {
            title: 'Rekonstrukcije starih zgrada',
            description:
              'Zahvati u starijim betonskim konstrukcijama gdje je statička osjetljivost visoka, a svaki otvor zahtijeva pažljivu pripremu.',
          },
        ],
      },
      whySpecialist: {
        title: 'Zašto je izrada okna dizala poseban slučaj',
        intro:
          'Okno dizala prolazi kroz cijelu visinu objekta – to znači višestruke otvore u pločama i zidovima, u strogo definiranim pozicijama.',
        items: [
          {
            title: 'Očuvanje nosive konstrukcije',
            description:
              'Otvori u pločama direktno utječu na statiku objekta. Pozicija, dimenzije i priprema oslonaca moraju biti usklađeni s projektom.',
          },
          {
            title: 'Precizno poravnanje više razina',
            description:
              'Otvori na različitim katovima moraju se točno poklapati da bi se okno dizala moglo sastaviti. Dijamantno rezanje omogućuje upravo tu preciznost.',
          },
          {
            title: 'Kontrolirana izvedba u naseljenoj zgradi',
            description:
              'Zgrada najčešće ostaje u funkciji tijekom zahvata – rad mora biti tih, čist i organiziran tako da minimalno smeta korisnicima.',
          },
          {
            title: 'Čisti rubovi za nastavak radova',
            description:
              'Čisti, pravokutni rubovi otvora pojednostavljuju ugradnju vodilica dizala, opšava i dorade, bez naknadnog saniranja izlomljenog betona.',
          },
        ],
      },
      whyChoose: {
        title: 'Zašto izvođači biraju PDC za okna dizala',
        items: [
          {
            title: 'Iskustvo u vertikalnim zahvatima',
            description:
              'Godine rada na zahvatima u stambenim i poslovnim višekatnicama, uključujući zahvate u postojećim pločama i zidovima okna dizala.',
          },
          {
            title: 'Oprema za debele armirane ploče',
            description:
              'Husqvarna zidne pile i Hilti sustavi dijamantnog bušenja za rad u realnim debljinama konstrukcije bez udarnih vibracija.',
          },
          {
            title: 'Rad u koordinaciji s projektantom',
            description:
              'Radimo prema izvedbenom projektu dizala, u dogovoru s projektantom konstrukcije i nadzornim inženjerom.',
          },
          {
            title: 'Tih rad i čist prostor',
            description:
              'Razina buke i prašine omogućuje zahvate u zgradama koje ostaju u funkciji tijekom radova.',
          },
        ],
      },
      cooperation: {
        title: 'PDC kao kooperant za izradu okna dizala',
        intro:
          'Projekti okna dizala su timski rad – projektant, glavni izvođač, isporučitelj dizala i specijalist za dijamantnu tehniku moraju raditi usklađeno. PDC ulazi u taj tim kao fokusirani specijalist za rezanje ploča i zidova.',
        bullets: [
          'Koordinacija s projektantom i isporučiteljem dizala',
          'Izvedba prema izvedbenom projektu okna',
          'Planiranje zahvata u fazama, po etažama',
          'Zaštita zajedničkih prostora u naseljenim zgradama',
          'Dokumentacija izvedbe po potrebi',
          'Jasna odgovornost za segment rada',
        ],
      },
      siteTypes: {
        title: 'Tipovi objekata s oknima dizala',
        intro:
          'Projekti u kojima redovito radimo na oknima dizala:',
        items: [
          'Stambene višekatnice u energetskoj obnovi',
          'Poslovni i uredski objekti',
          'Trgovački centri i trgovine',
          'Hotelski i turistički objekti',
          'Škole, domovi i javne ustanove',
          'Rekonstrukcije starih zgrada',
          'Prilagodbe objekata pristupačnosti',
        ],
      },
      faq: {
        title: 'Česta pitanja o oknima dizala',
        items: [
          {
            question: 'Možete li raditi u zgradi koja je u funkciji?',
            answer:
              'Da. Rezanje se planira u fazama, uz zaštitu zajedničkih prostora i koordinaciju s korisnicima. Koristimo tehnike s niskom razinom prašine i bez udarnih vibracija.',
          },
          {
            question: 'Radite li prema izvedbenom projektu dizala?',
            answer:
              'Da. Rezovi se izvode prema izvedbenom projektu, u koordinaciji s projektantom konstrukcije, nadzornim inženjerom i isporučiteljem dizala.',
          },
          {
            question: 'Kako se osigurava poravnanje otvora na svim katovima?',
            answer:
              'Prije početka radova provodi se precizno mjerenje i označavanje po etažama. Dijamantno rezanje daje ravne i točne rubove, što osigurava poravnanje okna po visini.',
          },
          {
            question: 'Je li zahvat opasan za ostatak konstrukcije?',
            answer:
              'Uz ispravnu izvedbu i statičku analizu – nije. Ne koristimo udarne tehnike, a pozicija otvora slijedi projekt kako bi se očuvala nosivost zgrade.',
          },
          {
            question: 'Koliko traje izrada okna dizala?',
            answer:
              'Ovisi o broju etaža, debljini ploča i pristupu. Detaljan raspored definira se u koordinaciji s glavnim izvođačem i isporučiteljem dizala.',
          },
        ],
      },
      finalCta: {
        title: 'Planirate ugradnju dizala u postojeći objekt?',
        description:
          'Pošaljite izvedbeni projekt dizala ili opis zahvata – javljamo se s prijedlogom izvedbe okna, koordinacijom i ponudom.',
      },
      relatedConsumerSlug: 'izrada-otvora-rijeka',
    },
  },

  en: {
    'kooperanti-za-rezanje-betona': {
      slug: 'kooperanti-za-rezanje-betona',
      breadcrumb: 'Concrete cutting subcontractor',
      meta: {
        title: 'Concrete Cutting Subcontractor | Specialist Execution Partner – PDC',
        description:
          'PDC as a specialist subcontractor for concrete and reinforced concrete cutting on demanding construction sites. Fast mobilization, controlled execution.',
      },
      hero: {
        badge: 'Subcontractor cooperation',
        h1: 'Specialist subcontractor for concrete cutting on demanding construction sites',
        subtitle:
          'PDC joins projects as a focused subcontractor for diamond cutting of reinforced concrete – for planned phases, urgent interventions and technically sensitive works on active sites.',
        ctaPrimary: 'Send project details',
        ctaSecondary: 'Call the site manager',
        imageKey: 'diamondCutting',
        trustPoints: ['Fast team and equipment mobilization', 'Coordination with other trades', 'Execution per drawings and statics'],
      },
      scenarios: {
        title: 'Typical situations for subcontractor engagement',
        intro: 'Contractors and investors hire PDC where specialist diamond techniques exceed their own resources – due to equipment, experience or tight schedules.',
        items: [
          { title: 'Technically sensitive execution phases', description: 'Reinforced concrete cutting in phases where impact techniques are not an option – in occupied buildings, active commercial spaces or near sensitive equipment.' },
          { title: 'Peak load coverage on site', description: 'We come as an additional resource when deadlines are tight and the main team cannot cover all concrete interventions simultaneously.' },
          { title: 'Urgent interventions and repairs', description: 'Fast mobilization for urgent cutting due to project changes, execution errors or issues discovered during construction.' },
          { title: 'Specialized work outside standard scope', description: 'Large cutting depths, demanding positions, work at heights and in tight spaces that require diamond equipment and experienced operators.' },
          { title: 'Long-term cooperation as a regular subcontractor', description: 'Continuous cooperation with construction companies that regularly need diamond cutting and drilling as part of their projects.' },
          { title: 'Floor grinding and preparation', description: 'Floor grinding and substrate preparation for epoxy, microcement or final finishes, and polished concrete the Husqvarna Superfloor™ way for warehouses, garages and commercial spaces.' },
        ],
      },
      whySpecialist: {
        title: 'Why specialist execution reduces project risk',
        intro: 'Reinforced concrete cutting is the kind of work where a bad approach only shows its full cost later – in statics, deadlines and repair costs.',
        items: [
          { title: 'Controlled impact on structure', description: 'Diamond technique does not transfer impact vibrations to surrounding elements, which is critical in active buildings, near equipment and in older structures.' },
          { title: 'Execution per documentation', description: 'Cuts are executed per construction drawings and static drawings – no improvisation that would complicate supports, rebar or next trades.' },
          { title: 'Less site delays', description: 'Clean, precise cuts mean less rework and less blocking of other trades.' },
          { title: 'Predictable outcome for project managers', description: 'A specialist brings experience in risk assessment and execution time, which makes scheduling easier for project managers.' },
        ],
      },
      whyChoose: {
        title: 'Why contractors and investors choose PDC',
        items: [
          { title: 'Focus on diamond technique', description: 'PDC does not do everything. We do diamond cutting, drilling and grinding of concrete, so our equipment and experience are dedicated to exactly that.' },
          { title: 'Fast mobilization in Kvarner', description: 'We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk. For urgent interventions, we typically come within 24–48 hours.' },
          { title: 'Coordination with other trades', description: 'We are used to working as part of a larger team – schedule, access, protection and cleanup are coordinated with the site manager.' },
          { title: 'Professional equipment for demanding tasks', description: 'Husqvarna wall saws and Hilti diamond drilling systems, with active torque control and water cooling.' },
        ],
      },
      cooperation: {
        title: 'PDC as a specialist subcontractor',
        intro: 'PDC is engaged as a focused subcontractor for concrete interventions – without taking over work outside the specialty. This keeps clear responsibility between the main contractor, specialist and supervision.',
        bullets: [
          'Clearly defined scope and responsibility',
          'Contractual model adapted to subcontractor cooperation',
          'Coordination with the site manager and other trades',
          'Flexibility for planned and unplanned schedules',
          'Compliance with HSE standards and site safety protocols',
          'Execution documentation on request',
        ],
      },
      siteTypes: {
        title: 'Types of sites where PDC regularly works',
        intro: 'Projects range from residential high-rises to industrial facilities and infrastructure.',
        items: [
          'Residential high-rises under reconstruction',
          'Commercial and retail buildings under adaptation',
          'Industrial facilities and production halls',
          'Underground garages and logistics centers',
          'Public and institutional buildings',
          'Infrastructure and technical spaces',
          'Hotel and tourism complexes',
        ],
      },
      faq: {
        title: 'FAQ from contractors and investors',
        items: [
          { question: 'Can you come to site only for a specific phase?', answer: 'Yes. We engage for exactly the part of the job that requires specialist diamond technique – without taking over other trades.' },
          { question: 'How is the cooperation contractually organized?', answer: 'We work both as a direct subcontractor to the main contractor and as a specialist partner with a contract directly with the investor.' },
          { question: 'How fast can you mobilize the team?', answer: 'For projects in Rijeka and Kvarner, usually within 24–48 hours for urgent jobs. Larger planned interventions are scheduled per the site program.' },
          { question: 'Do you work from construction drawings and statics?', answer: 'Yes. Cuts are planned per project documentation and static drawings, with coordination with designers and supervising engineers when needed.' },
          { question: 'Do you provide execution documentation?', answer: 'On request, we provide an execution report, photos and basic records of the scope of work.' },
        ],
      },
      finalCta: {
        title: 'Need a specialist subcontractor for concrete cutting?',
        description: 'Send project details, drawings or a description of the phase where you need us. We respond with an execution proposal, schedule and quote.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },
    'industrijsko-rezanje-armiranog-betona': {
      slug: 'industrijsko-rezanje-armiranog-betona',
      breadcrumb: 'Industrial reinforced concrete cutting',
      meta: {
        title: 'Industrial Reinforced Concrete Cutting | Specialist Execution – PDC',
        description:
          'Industrial diamond cutting of reinforced concrete in production facilities, halls and infrastructure objects. Controlled execution without stopping operations.',
      },
      hero: {
        badge: 'Industrial cutting',
        h1: 'Industrial reinforced concrete cutting – controlled execution in active facilities',
        subtitle:
          'Diamond cutting of reinforced concrete in production halls, industrial facilities, logistics centers and infrastructure objects – with controlled impact on surrounding processes and equipment.',
        ctaPrimary: 'Send the project',
        ctaSecondary: 'Call the site manager',
        imageKey: 'diamondCutting',
        trustPoints: ['No impact vibrations', 'Minimal impact on operations', 'Documented execution'],
      },
      scenarios: {
        title: 'When industrial concrete cutting is needed',
        intro: 'Industrial cutting requires a controlled approach – the facility is often operational, equipment is sensitive and every downtime has a clear cost.',
        items: [
          { title: 'Industrial floor and slab cutting', description: 'Openings and cuts in thick reinforced industrial floors for new foundations, channels, inspection openings and installation passages.' },
          { title: 'Production hall modifications', description: 'Reinforced concrete interventions during production line rearrangement, adding new equipment or redistributing space.' },
          { title: 'Infrastructure interventions', description: 'Concrete cutting in energy, water supply and transport facilities, respecting operator limitations and safety rules.' },
          { title: 'Logistics centers and garages', description: 'Work in underground garages, warehouses and logistics centers, often in conditions of limited height and access.' },
          { title: 'Phased work without stopping operations', description: 'Execution in shifts, weekends or night slots to keep production running in surrounding zones.' },
        ],
      },
      whySpecialist: {
        title: 'Why industrial work requires specialist execution',
        intro: 'In industrial conditions the cost of a mistake is not only construction – it is measured in production, equipment and logistics downtime.',
        items: [
          { title: 'Minimal impact on surrounding equipment', description: 'Diamond technique does not generate impact vibrations that could affect sensitive machines, measurement equipment or surrounding concrete structures.' },
          { title: 'Predictable execution per schedule', description: 'A precise time frame is planned, including mobilization, execution, cleanup and documentation – critical for facility managers.' },
          { title: 'Dust and slurry control', description: 'Water cooling and slurry collection allow work in zones where cleanliness has operational and hygiene significance.' },
          { title: 'Safety in complex conditions', description: 'Work near equipment, pipelines, cables and media lines requires experience and disciplined adherence to facility safety rules.' },
        ],
      },
      whyChoose: {
        title: 'Why industrial project managers choose PDC',
        items: [
          { title: 'Equipment for thick reinforced concrete', description: 'Husqvarna high-frequency wall saws for cuts up to 430 mm in a single pass, matching real industrial structural thicknesses.' },
          { title: 'Work per HSE rules of the facility', description: 'We are used to working in facilities with strict safety protocols, work permits and coordination with operators.' },
          { title: 'Flexibility for shifts and night work', description: 'When production cannot stop, execution is organized in agreed slots outside regular shifts.' },
          { title: 'Clean handover of the workspace', description: 'After execution, the space is ready for resumed operations – no debris, no slurry, no cleanup burden for the operator.' },
        ],
      },
      cooperation: {
        title: 'PDC as a subcontractor on industrial projects',
        intro: 'On industrial projects, PDC is typically engaged as a specialist subcontractor of the main contractor, or directly by the facility operator, for a clearly defined segment of work.',
        bullets: [
          'Technical alignment with the facility and main contractor',
          'Work at agreed times without production downtime',
          'Compliance with safety protocols and work permits',
          'Workspace preparation, equipment protection and cleanup',
          'Execution documentation and photos on request',
          'Clear responsibility split in the contractual relationship',
        ],
      },
      siteTypes: {
        title: 'Types of industrial facilities',
        intro: 'On such projects we regularly cooperate with maintenance managers, project teams and main contractors.',
        items: [
          'Production halls and industrial facilities',
          'Logistics centers and warehouses',
          'Underground garages and public parking',
          'Energy and infrastructure objects',
          'Food and pharmaceutical industry',
          'Transport facilities (ports, terminals)',
          'Water treatment plants',
        ],
      },
      faq: {
        title: 'FAQ for industrial interventions',
        items: [
          { question: 'Can you work in a facility that cannot stop?', answer: 'Yes. Interventions are planned in agreed slots, including shifts outside working hours, weekends and night slots.' },
          { question: 'How do you protect surrounding equipment during execution?', answer: 'We prepare equipment protection, use slurry collection and water cooling, and select cutting techniques that minimize impact on surrounding machines and structures.' },
          { question: 'Can you work per facility HSE rules?', answer: 'We work under facility rules, including work permits, PPE usage and coordination with the project safety officer.' },
          { question: 'Do you deliver execution documentation?', answer: 'On request we prepare photos and a summary of the executed works for the investor, operator and supervision.' },
          { question: 'Do you work outside Rijeka?', answer: 'For larger industrial projects we also work outside Kvarner, by agreement on timing and mobilization conditions.' },
        ],
      },
      finalCta: {
        title: 'Planning an industrial concrete intervention?',
        description: 'Send basic information about the project – facility type, structural thickness, expected schedule. We respond with an execution proposal, timing and quote.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },
    'dijamantno-busenje-velikih-profila': {
      slug: 'dijamantno-busenje-velikih-profila',
      breadcrumb: 'Diamond drilling up to Ø 160 mm',
      meta: {
        title: 'Diamond Drilling up to Ø 160 mm | Reinforced Concrete – PDC',
        description:
          'Diamond drilling up to Ø 160 mm in reinforced concrete for services, drainage, ventilation and anchors. Series of holes per drawings and statics. Larger openings are cut with a wall saw.',
      },
      hero: {
        badge: 'Drilling up to Ø 160 mm',
        h1: 'Diamond drilling up to Ø 160 mm in reinforced concrete',
        subtitle:
          'Series of holes up to Ø 160 mm for services, drainage, ventilation and anchors, based on construction drawings and static documentation. Larger openings are cut with a wall saw.',
        ctaPrimary: 'Send drawings',
        ctaSecondary: 'Call the site manager',
        imageKey: 'concreteDrilling',
        trustPoints: ['Active torque control', 'Execution per static documentation', 'No impact vibrations'],
      },
      scenarios: {
        title: 'When contractors need series of diamond-drilled holes',
        intro: 'Services in new builds and refurbishments need many accurately placed holes through slabs and walls, without damaging rebar or the surrounding concrete.',
        items: [
          { title: 'Ventilation and fire protection systems', description: 'Holes up to Ø 160 mm through slabs and walls for ventilation pipes, drainage and fire protection. Larger ducts are cut.' },
          { title: 'Sewage and drainage', description: 'Passages for sewage risers, storm drainage and technical connections in new construction and reconstruction.' },
          { title: 'Energy and telecom passages', description: 'Passages for cables, conduits and service routes in commercial and infrastructure buildings.' },
          { title: 'Structural connections and anchoring', description: 'Drilling for steel structures, anchors and transition elements between existing and new structural parts.' },
          { title: 'Repairs and extensions', description: 'Passages between existing and new parts of the building during repair, extension and addition of new functional units.' },
        ],
      },
      whySpecialist: {
        title: 'Why drilling load-bearing concrete needs a specialist',
        intro: 'Drilling in load-bearing elements has both technical and static weight. Execution is not improvised on site.',
        items: [
          { title: 'Execution per static analysis', description: 'Position, diameter and angle follow the construction project and static calculations – to prevent unacceptable weakening of the load-bearing cross-section.' },
          { title: 'Clean rebar cutting', description: 'Diamond core bits cut rebar without impact. No concrete chipping around the bars, and section load-bearing remains predictable.' },
          { title: 'Controlled impact on surrounding structure', description: 'No impact vibrations transferred to surrounding elements, critical in existing structures under load.' },
          { title: 'Accuracy across a series', description: 'When dozens of holes are drilled in a row, each must be in place and at the right angle. The drill is anchored to a stand with torque control, so the series stays consistent.' },
        ],
      },
      whyChoose: {
        title: 'Why project managers choose PDC for diamond drilling',
        items: [
          { title: 'Hilti diamond drills', description: 'Professional Hilti drills with torque control and a rigid stand, for holes up to Ø 160 mm in reinforced concrete.' },
          { title: 'Work per project documentation', description: 'Drilling is executed per drawings, construction details and static drawings. We coordinate with the designer and supervision before the job.' },
          { title: 'Experience in demanding positions', description: 'We work in tight spaces, at heights, in basements and technical rooms – where access is limited and the task is technically complex.' },
          { title: 'Quiet operation in urban areas', description: 'Noise levels allow execution in occupied buildings and in zones where other trades work in parallel.' },
        ],
      },
      cooperation: {
        title: 'PDC as a subcontractor for diamond drilling',
        intro: 'Series drilling is usually part of demanding execution phases, where the main contractor engages a specialist precisely for equipment and experience in reinforced concrete.',
        bullets: [
          'Execution per construction and static drawings',
          'Coordination with designer, supervision and main contractor',
          'Access preparation and protection of surrounding elements',
          'Execution documentation on investor request',
          'Clear responsibility for the work segment',
          'Fast response to site changes',
        ],
      },
      siteTypes: {
        title: 'Types of interventions and facilities',
        intro: 'Diamond drilling is needed in the most diverse project types – from residential high-rises to infrastructure.',
        items: [
          'Residential and commercial high-rises',
          'Hotels and tourism buildings',
          'Industrial facilities',
          'Underground garages and logistics',
          'Water and media treatment facilities',
          'Infrastructure and technical spaces',
          'Repairs and extensions of older buildings',
        ],
      },
      faq: {
        title: 'FAQ about diamond drilling',
        items: [
          { question: 'What drilling diameters are possible?', answer: 'We drill holes up to Ø 160 mm in reinforced concrete, brick and stone. Larger passages are cut with a wall saw (up to 430 mm thick) or made by combining cutting with a series of holes.' },
          { question: 'Do you work from drawings and statics?', answer: 'Yes. Position, diameter and angle follow the construction project and static drawings, with coordination with designer and supervision as needed.' },
          { question: 'Can you drill in load-bearing elements?', answer: 'Yes, but only within static analysis and per project documentation. For interventions in critical elements, designer approval is required.' },
          { question: 'How do you ensure position accuracy?', answer: 'Before drilling we perform precise measurement and marking, stabilize the base mounting and control the process with active torque control.' },
          { question: 'How long does execution take on bigger projects?', answer: 'Execution is planned by number of holes, diameters and site access. Timing is defined in coordination with the site manager.' },
        ],
      },
      finalCta: {
        title: 'Planning service holes in reinforced concrete?',
        description: 'Send project documentation and a description of the job. We respond with an execution proposal, duration estimate and quote.',
      },
      relatedConsumerSlug: 'dijamantno-busenje-rijeka',
    },
    'rezanje-betonskih-ploca-i-temelja': {
      slug: 'rezanje-betonskih-ploca-i-temelja',
      breadcrumb: 'Slab and foundation cutting',
      meta: {
        title: 'Concrete Slab and Foundation Cutting | Reinforced Concrete – PDC',
        description:
          'Diamond cutting of concrete slabs and reinforced foundations in Rijeka and Kvarner. Controlled interventions in foundations, floors and load-bearing slabs.',
      },
      hero: {
        badge: 'Slabs and foundations',
        h1: 'Concrete slab and foundation cutting – controlled work in load-bearing structures',
        subtitle:
          'Diamond cutting of thick concrete slabs, floor structures and reinforced foundations for openings, repairs, new supports and installation passages.',
        ctaPrimary: 'Send the job description',
        ctaSecondary: 'Call the site manager',
        imageKey: 'diamondCutting',
        trustPoints: ['Precise cuts in thick concrete', 'Controlled impact on statics', 'Clean execution without impact'],
      },
      scenarios: {
        title: 'When slab and foundation cutting is needed',
        intro: 'Cutting slabs and foundations requires experience and diamond equipment – classic techniques simply do not work here.',
        items: [
          { title: 'New openings in intermediate slabs', description: 'Cutting openings for lifts, staircases, technical channels and large installation passages in existing intermediate structures.' },
          { title: 'Work in reinforced foundations', description: 'Controlled cutting of parts of foundation structures during repairs, extensions and foundation concept changes.' },
          { title: 'Thick industrial floors', description: 'Cutting in thick reinforced industrial floors for new machine foundations, channels and inspection openings.' },
          { title: 'Damaged slab repairs', description: 'Removing only the damaged part of a slab or foundation, while keeping and reintegrating the healthy part.' },
          { title: 'Installation passages in foundation zones', description: 'Precise passages for sewage, water, heating and other media in basement and foundation zones.' },
        ],
      },
      whySpecialist: {
        title: 'Why slabs and foundations are a special case',
        intro: 'Slabs and foundations are the most sensitive parts of the structure – every mistake here directly affects the overall building statics.',
        items: [
          { title: 'Large thickness and heavy rebar', description: 'Slabs and foundations often have multiple layers of rebar and significant thickness – without specialized diamond equipment the work is slow and imprecise.' },
          { title: 'Direct impact on statics', description: 'Every opening in a load-bearing slab or foundation changes how loads are transferred. Position and dimensions must be aligned with the project.' },
          { title: 'Controlled execution without impact', description: 'Impact techniques in foundations create risk of micro-cracks and vibration transfer. Diamond cutting eliminates that problem.' },
          { title: 'Preparation for next works', description: 'Clean cuts simplify preparation of new concrete elements, rebar and connections with the healthy part of the existing structure.' },
        ],
      },
      whyChoose: {
        title: 'Why investors and designers rely on PDC',
        items: [
          { title: 'Equipment for large thicknesses', description: 'High-frequency wall saws deliver cuts up to 430 mm in a single pass, covering most real slabs and foundations.' },
          { title: 'Planned execution per drawings', description: 'We work to construction documentation, coordinating with the designer and supervising engineer when the project requires it.' },
          { title: 'Experience in demanding zones', description: 'We work in basements, technical levels and tight conditions with limited access.' },
          { title: 'Clear coordination with the main contractor', description: 'Schedule, access and handover are aligned with the site manager for a predictable flow of works.' },
        ],
      },
      cooperation: {
        title: 'PDC as a subcontractor for load-bearing interventions',
        intro: 'For work in slabs and foundations, we are usually engaged by the main contractor or directly by the investor, for a clearly defined segment of specialist work.',
        bullets: [
          'Execution per construction and static drawings',
          'Coordination with the designer and supervision',
          'Clear responsibility split in the contract',
          'Execution documentation on investor request',
          'Flexibility across site work phases',
          'Compliance with project HSE rules',
        ],
      },
      siteTypes: {
        title: 'Types of interventions',
        intro: 'Projects where we most often cut slabs and foundations:',
        items: [
          'Repairs of old buildings and infrastructure',
          'Extensions and additions to existing buildings',
          'Adding new lifts and staircases',
          'Industrial modifications and new machine foundations',
          'Repurposing of commercial spaces',
          'Basement and technical zones',
          'Preparation for new installation backbones',
        ],
      },
      faq: {
        title: 'FAQ about slab and foundation cutting',
        items: [
          { question: 'What depth can you cut in a slab?', answer: 'Our wall saw delivers cuts up to 430 mm in a single pass. For larger thicknesses we combine cutting and diamond drilling.' },
          { question: 'Is a static analysis required before the work?', answer: 'For interventions in load-bearing slabs and foundations – yes. We work only per project and static drawings, with designer coordination when needed.' },
          { question: 'Can you work in basements and technical rooms?', answer: 'Yes. We are used to tight conditions, limited access and parallel work of other trades.' },
          { question: 'What do the cut edges look like?', answer: 'Diamond cutting delivers straight, clean edges without broken concrete, making preparation of rebar and new connections easier.' },
          { question: 'How long does execution take?', answer: 'Timing depends on thickness, amount of rebar and number of cuts. We provide a schedule proposal after reviewing documentation or visiting the site.' },
        ],
      },
      finalCta: {
        title: 'Need cutting in a slab or foundation?',
        description: 'Send a description of the job and project documentation – we respond with an execution estimate, timing and quote.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },
    'probijanje-okna-dizala': {
      slug: 'probijanje-okna-dizala',
      breadcrumb: 'Lift shaft opening',
      meta: {
        title: 'Lift Shaft Opening | Diamond Cutting in Existing Buildings – PDC',
        description:
          'Creating lift shaft openings in existing buildings. Controlled cutting of intermediate slabs and walls while preserving the load-bearing structure.',
      },
      hero: {
        badge: 'Lift shaft in existing building',
        h1: 'Lift shaft opening – controlled intervention in existing structures',
        subtitle:
          'Diamond cutting of intermediate slabs and walls to create lift shafts in existing residential, commercial and public buildings, with clear planning and designer coordination.',
        ctaPrimary: 'Send the lift shaft project',
        ctaSecondary: 'Call the site manager',
        imageKey: 'openingCreation',
        trustPoints: ['Load-bearing structure preserved', 'Cuts per construction drawings', 'Work in occupied buildings'],
      },
      scenarios: {
        title: 'When lift shaft openings are needed',
        intro: 'Adding a lift to an existing building is one of the most demanding interventions in construction – every centimeter of the slab opening must be well planned.',
        items: [
          { title: 'Adding lifts to residential buildings', description: 'Creating lift shafts in existing high-rises as part of energy renovation, accessibility upgrades or raising the building standard.' },
          { title: 'Adding lifts to commercial buildings', description: 'Work in office and retail buildings during repurposing or expansion of vertical circulation capacity.' },
          { title: 'Public and institutional buildings', description: 'Schools, health centers and public institutions – creating lift shafts in buildings that often remain operational during the work.' },
          { title: 'Hotels and tourism buildings', description: 'Repurposing, refurbishments and extensions of hotels that need to add a lift or extend an existing shaft.' },
          { title: 'Reconstruction of older buildings', description: 'Work in older concrete structures with high static sensitivity, where every opening requires careful preparation.' },
        ],
      },
      whySpecialist: {
        title: 'Why creating a lift shaft is a special case',
        intro: 'A lift shaft goes through the entire height of the building – multiple slab and wall openings in strictly defined positions.',
        items: [
          { title: 'Load-bearing structure preserved', description: 'Openings in slabs directly affect statics. Position, dimensions and support preparation must be aligned with the project.' },
          { title: 'Precise alignment across levels', description: 'Openings on different floors must match exactly so the lift shaft can be assembled. Diamond cutting enables exactly that precision.' },
          { title: 'Controlled execution in occupied buildings', description: 'The building usually stays operational during the work – execution must be quiet, clean and organized to minimize disturbance.' },
          { title: 'Clean edges for next trades', description: 'Clean, rectangular opening edges simplify the installation of lift guides, finishing and detailing without patching broken concrete.' },
        ],
      },
      whyChoose: {
        title: 'Why contractors choose PDC for lift shafts',
        items: [
          { title: 'Experience in vertical interventions', description: 'Years of work on interventions in residential and commercial high-rises, including work in existing slabs and walls of lift shafts.' },
          { title: 'Equipment for thick reinforced slabs', description: 'Husqvarna wall saws and Hilti diamond drilling systems for work in real structural thicknesses without impact vibrations.' },
          { title: 'Coordination with the designer', description: 'We work per construction project of the lift, in coordination with the structural designer and supervising engineer.' },
          { title: 'Quiet operation and clean space', description: 'Noise and dust levels allow work in buildings that stay operational during execution.' },
        ],
      },
      cooperation: {
        title: 'PDC as a subcontractor for lift shafts',
        intro: 'Lift shaft projects are team work – designer, main contractor, lift supplier and diamond technique specialist must work in sync. PDC joins that team as a focused specialist for slab and wall cutting.',
        bullets: [
          'Coordination with designer and lift supplier',
          'Execution per the lift shaft construction project',
          'Phased work planning by floor',
          'Protection of common areas in occupied buildings',
          'Execution documentation on request',
          'Clear responsibility for the work segment',
        ],
      },
      siteTypes: {
        title: 'Types of buildings with lift shafts',
        intro: 'Projects where we regularly work on lift shafts:',
        items: [
          'Residential high-rises in energy renovation',
          'Office buildings',
          'Shopping centers and retail',
          'Hotels and tourism buildings',
          'Schools, homes and public institutions',
          'Reconstruction of older buildings',
          'Accessibility adaptations',
        ],
      },
      faq: {
        title: 'FAQ about lift shafts',
        items: [
          { question: 'Can you work in a building that is in use?', answer: 'Yes. Cutting is planned in phases, with protection of common areas and coordination with users. We use low-dust techniques without impact vibrations.' },
          { question: 'Do you work per the lift construction project?', answer: 'Yes. Cuts are executed per the construction project, in coordination with the structural designer, supervising engineer and lift supplier.' },
          { question: 'How do you ensure alignment of openings across floors?', answer: 'Before the work we perform precise measurement and marking per floor. Diamond cutting delivers straight and exact edges, which ensures shaft alignment over the full height.' },
          { question: 'Is the intervention dangerous for the rest of the structure?', answer: 'With correct execution and static analysis – no. We do not use impact techniques, and the opening position follows the project to preserve building load-bearing capacity.' },
          { question: 'How long does the lift shaft take?', answer: 'Depends on number of floors, slab thickness and access. A detailed schedule is defined in coordination with the main contractor and lift supplier.' },
        ],
      },
      finalCta: {
        title: 'Planning to add a lift to an existing building?',
        description: 'Send the lift construction project or a description of the intervention – we respond with a shaft execution proposal, coordination plan and quote.',
      },
      relatedConsumerSlug: 'izrada-otvora-rijeka',
    },
  },

  de: {
    'kooperanti-za-rezanje-betona': {
      slug: 'kooperanti-za-rezanje-betona',
      breadcrumb: 'Subunternehmer für Betonschneiden',
      meta: {
        title: 'Subunternehmer für Betonschneiden | Spezialisierter Ausführungspartner – PDC',
        description:
          'PDC als spezialisierter Subunternehmer für das Schneiden von Beton und Stahlbeton auf anspruchsvollen Baustellen. Schnelle Mobilisierung, kontrollierte Ausführung.',
      },
      hero: {
        badge: 'Subunternehmer-Kooperation',
        h1: 'Spezialisierter Subunternehmer für Betonschneiden auf anspruchsvollen Baustellen',
        subtitle:
          'PDC beteiligt sich an Projekten als fokussierter Subunternehmer für das Diamantschneiden von Stahlbeton – für geplante Phasen, dringende Einsätze und technisch sensible Arbeiten auf aktiven Baustellen.',
        ctaPrimary: 'Projektbeschreibung senden',
        ctaSecondary: 'Bauleiter anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Schnelle Team- und Gerätemobilisierung', 'Koordination mit anderen Gewerken', 'Ausführung nach Plänen und Statik'],
      },
      scenarios: {
        title: 'Typische Situationen für den Einsatz eines Subunternehmers',
        intro: 'Auftragnehmer und Investoren beauftragen PDC dort, wo spezialisierte Diamanttechnik die eigenen Ressourcen übersteigt – aufgrund von Ausrüstung, Erfahrung oder knappen Terminen.',
        items: [
          { title: 'Technisch sensible Ausführungsphasen', description: 'Stahlbetonschneiden in Phasen, in denen Schlagtechniken keine Option sind – in bewohnten Gebäuden, aktiven Geschäftsräumen oder in der Nähe empfindlicher Geräte.' },
          { title: 'Abdeckung von Spitzenlasten auf der Baustelle', description: 'Wir kommen als zusätzliche Ressource, wenn Termine eng sind und das Hauptteam nicht alle Betonarbeiten gleichzeitig abdecken kann.' },
          { title: 'Dringende Einsätze und Sanierungen', description: 'Schnelle Mobilisierung für dringende Schnitte aufgrund von Projektänderungen, Ausführungsfehlern oder während der Bauarbeiten entdeckten Problemen.' },
          { title: 'Spezialarbeiten außerhalb des Standardumfangs', description: 'Große Schnitttiefen, anspruchsvolle Positionen, Arbeiten in der Höhe und in engen Räumen, die Diamantausrüstung und erfahrene Bediener erfordern.' },
          { title: 'Langfristige Zusammenarbeit als fester Subunternehmer', description: 'Kontinuierliche Zusammenarbeit mit Baufirmen, die regelmäßig Diamantschneiden und -bohren als Teil ihrer Projekte benötigen.' },
          { title: 'Bodenschleifen und Untergrundvorbereitung', description: 'Schleifen von Betonböden und Vorbereitung für Epoxid, Mikrozement oder Beläge, sowie polierter Beton nach dem Husqvarna-Superfloor™-Verfahren für Lager, Garagen und Gewerbeflächen.' },
        ],
      },
      whySpecialist: {
        title: 'Warum spezialisierte Ausführung das Projektrisiko reduziert',
        intro: 'Das Schneiden von Stahlbeton ist eine Arbeit, bei der ein schlechter Ansatz seine vollen Kosten erst später zeigt – in der Statik, bei Terminen und Sanierungskosten.',
        items: [
          { title: 'Kontrollierte Auswirkung auf die Konstruktion', description: 'Diamanttechnik überträgt keine Schlagvibrationen auf umliegende Elemente, was bei aktiven Gebäuden, in der Nähe von Geräten und bei älteren Konstruktionen entscheidend ist.' },
          { title: 'Ausführung nach Dokumentation', description: 'Schnitte werden nach Ausführungsplänen und Statikzeichnungen durchgeführt – ohne Improvisation, die Auflager, Bewehrung oder Folgegewerke komplizieren würde.' },
          { title: 'Weniger Verzögerungen auf der Baustelle', description: 'Saubere, präzise Schnitte bedeuten weniger Nacharbeit und weniger Blockierung anderer Gewerke.' },
          { title: 'Vorhersagbares Ergebnis für Projektleiter', description: 'Ein Spezialist bringt Erfahrung in der Risikobewertung und Zeitplanung mit, was die Terminplanung für Projektleiter erleichtert.' },
        ],
      },
      whyChoose: {
        title: 'Warum Auftragnehmer und Investoren PDC wählen',
        items: [
          { title: 'Fokus auf Diamanttechnik', description: 'PDC macht nicht alles. Wir schneiden, bohren und schleifen Beton mit Diamantwerkzeug, Ausrüstung und Erfahrung sind genau darauf ausgerichtet.' },
          { title: 'Schnelle Mobilisierung in Kvarner', description: 'Wir decken Rijeka, Viškovo, Kastav, Opatija, Crikvenica und Krk ab. Bei dringenden Einsätzen sind wir in der Regel innerhalb von 24–48 Stunden vor Ort.' },
          { title: 'Koordination mit anderen Gewerken', description: 'Wir sind es gewohnt, als Teil eines größeren Teams zu arbeiten – Zeitplan, Zugang, Schutz und Reinigung werden mit dem Bauleiter koordiniert.' },
          { title: 'Professionelle Ausrüstung für anspruchsvolle Aufgaben', description: 'Husqvarna Wandsägen und Hilti Diamantbohrsysteme mit aktiver Drehmomentkontrolle und Wasserkühlung.' },
        ],
      },
      cooperation: {
        title: 'PDC als spezialisierter Subunternehmer',
        intro: 'PDC wird als fokussierter Subunternehmer für Betonarbeiten eingesetzt – ohne Übernahme von Arbeiten außerhalb der Spezialisierung. Dies gewährleistet klare Verantwortlichkeiten zwischen Hauptauftragnehmer, Spezialist und Bauüberwachung.',
        bullets: [
          'Klar definierter Arbeitsumfang und Verantwortlichkeit',
          'Vertragsmodell angepasst an die Subunternehmer-Kooperation',
          'Koordination mit dem Bauleiter und anderen Gewerken',
          'Flexibilität bei geplanten und ungeplanten Terminen',
          'Einhaltung von HSE-Standards und Sicherheitsprotokollen der Baustelle',
          'Ausführungsdokumentation auf Anfrage',
        ],
      },
      siteTypes: {
        title: 'Baustellentypen, auf denen PDC regelmäßig arbeitet',
        intro: 'Projekte reichen von Wohnhochhäusern bis zu Industrieanlagen und Infrastruktur.',
        items: [
          'Wohnhochhäuser bei Sanierung und Aufstockung',
          'Geschäfts- und Einzelhandelsgebäude bei Umbau',
          'Industrieanlagen und Produktionshallen',
          'Tiefgaragen und Logistikzentren',
          'Öffentliche und institutionelle Gebäude',
          'Infrastruktur und technische Räume',
          'Hotel- und Tourismuskomplexe',
        ],
      },
      faq: {
        title: 'Häufige Fragen von Auftragnehmern und Investoren',
        items: [
          { question: 'Können Sie nur für eine bestimmte Phase auf die Baustelle kommen?', answer: 'Ja. Wir übernehmen genau den Teil der Arbeit, der spezialisierte Diamanttechnik erfordert – ohne Übernahme anderer Gewerke.' },
          { question: 'Wie wird die Zusammenarbeit vertraglich organisiert?', answer: 'Wir arbeiten sowohl als direkter Subunternehmer des Hauptauftragnehmers als auch als Kooperationspartner mit einem Vertrag direkt mit dem Investor.' },
          { question: 'Wie schnell können Sie das Team mobilisieren?', answer: 'Für Projekte in Rijeka und Kvarner in der Regel innerhalb von 24–48 Stunden bei dringenden Aufträgen. Größere geplante Einsätze werden nach Bauzeitplan terminiert.' },
          { question: 'Arbeiten Sie nach Ausführungsplänen und Statik?', answer: 'Ja. Schnitte werden nach Projektdokumentation und Statikzeichnungen geplant, bei Bedarf in Abstimmung mit Planern und prüfenden Ingenieuren.' },
          { question: 'Stellen Sie Ausführungsdokumentation bereit?', answer: 'Auf Anfrage liefern wir einen Ausführungsbericht, Fotos und grundlegende Aufzeichnungen zum Arbeitsumfang.' },
        ],
      },
      finalCta: {
        title: 'Benötigen Sie einen spezialisierten Subunternehmer für Betonschneiden?',
        description: 'Senden Sie Projektdetails, Zeichnungen oder eine Beschreibung der Phase, in der Sie uns benötigen. Wir melden uns mit einem Ausführungsvorschlag, Zeitplan und Angebot.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },
    'industrijsko-rezanje-armiranog-betona': {
      slug: 'industrijsko-rezanje-armiranog-betona',
      breadcrumb: 'Industrielles Stahlbetonschneiden',
      meta: {
        title: 'Industrielles Stahlbetonschneiden | Spezialisierte Ausführung – PDC',
        description:
          'Industrielles Diamantschneiden von Stahlbeton in Produktionsanlagen, Hallen und Infrastrukturobjekten. Kontrollierte Ausführung ohne Betriebsunterbrechung.',
      },
      hero: {
        badge: 'Industrielles Schneiden',
        h1: 'Industrielles Stahlbetonschneiden – kontrollierte Ausführung in aktiven Anlagen',
        subtitle:
          'Diamantschneiden von Stahlbeton in Produktionshallen, Industrieanlagen, Logistikzentren und Infrastrukturobjekten – mit kontrollierter Auswirkung auf umliegende Prozesse und Geräte.',
        ctaPrimary: 'Projekt senden',
        ctaSecondary: 'Bauleiter anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Keine Schlagvibrationen', 'Minimale Betriebsbeeinträchtigung', 'Dokumentierte Ausführung'],
      },
      scenarios: {
        title: 'Wann industrielles Betonschneiden erforderlich ist',
        intro: 'Industrielles Schneiden erfordert einen kontrollierten Ansatz – die Anlage ist oft in Betrieb, die Ausrüstung ist empfindlich und jeder Stillstand hat einen klaren Preis.',
        items: [
          { title: 'Industrie-Boden- und Deckenschnitte', description: 'Öffnungen und Schnitte in dicken armieren Industrieböden für neue Fundamente, Kanäle, Revisionsöffnungen und Installationsdurchführungen.' },
          { title: 'Modifikationen an Produktionshallen', description: 'Stahlbetonarbeiten bei Neuanordnung von Produktionslinien, Einbau neuer Geräte oder Neuaufteilung von Flächen.' },
          { title: 'Infrastruktureingriffe', description: 'Betonschneiden in Energie-, Wasserversorgungs- und Verkehrsanlagen unter Einhaltung der Betreibervorgaben und Sicherheitsregeln.' },
          { title: 'Logistikzentren und Garagen', description: 'Arbeiten in Tiefgaragen, Lagerhallen und Logistikzentren, oft unter Bedingungen mit begrenzter Höhe und Zugang.' },
          { title: 'Phasenweise Arbeiten ohne Betriebsunterbrechung', description: 'Ausführung in Schichten, an Wochenenden oder in Nachtschichten, um die Produktion in umliegenden Bereichen aufrechtzuerhalten.' },
        ],
      },
      whySpecialist: {
        title: 'Warum industrielle Arbeiten spezialisierte Ausführung erfordern',
        intro: 'Unter industriellen Bedingungen sind die Kosten eines Fehlers nicht nur baulicher Art – sie werden auch in Produktions-, Geräte- und Logistikausfallzeiten gemessen.',
        items: [
          { title: 'Minimale Auswirkung auf umliegende Geräte', description: 'Diamanttechnik erzeugt keine Schlagvibrationen, die empfindliche Maschinen, Messgeräte oder umliegende Betonkonstruktionen beeinträchtigen könnten.' },
          { title: 'Planbare Ausführung nach Zeitplan', description: 'Ein präziser Zeitrahmen wird geplant, einschließlich Mobilisierung, Ausführung, Reinigung und Dokumentation – entscheidend für Anlagenleiter.' },
          { title: 'Staub- und Schlammkontrolle', description: 'Wasserkühlung und Schlammaufnahme ermöglichen Arbeiten in Bereichen, wo Sauberkeit betriebliche und hygienische Bedeutung hat.' },
          { title: 'Sicherheit unter komplexen Bedingungen', description: 'Arbeiten in der Nähe von Geräten, Rohrleitungen, Kabeln und Medienleitungen erfordern Erfahrung und disziplinierte Einhaltung der Sicherheitsregeln der Anlage.' },
        ],
      },
      whyChoose: {
        title: 'Warum industrielle Projektleiter PDC wählen',
        items: [
          { title: 'Ausrüstung für dicken Stahlbeton', description: 'Husqvarna Hochfrequenz-Wandsägen für Schnitte bis 430 mm, passend für reale industrielle Konstruktionsstärken.' },
          { title: 'Arbeit nach HSE-Regeln der Anlage', description: 'Wir sind es gewohnt, in Anlagen mit strengen Sicherheitsprotokollen, Arbeitserlaubnissen und Koordination mit dem Betreiber zu arbeiten.' },
          { title: 'Flexibilität bei Schicht- und Nachtarbeit', description: 'Wenn die Produktion nicht stoppen darf, organisieren wir die Ausführung in vereinbarten Zeitfenstern außerhalb der regulären Schichten.' },
          { title: 'Saubere Übergabe des Arbeitsplatzes', description: 'Nach der Ausführung ist der Bereich bereit für die Wiederaufnahme des Betriebs – ohne Schutt, ohne Schlamm und ohne Reinigungsaufwand für den Betreiber.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer bei Industrieprojekten',
        intro: 'Bei industriellen Projekten wird PDC typischerweise als spezialisierter Subunternehmer des Hauptauftragnehmers oder direkt vom Anlagenbetreiber für ein klar definiertes Arbeitssegment beauftragt.',
        bullets: [
          'Technische Abstimmung mit Anlagenleitung und Hauptauftragnehmer',
          'Arbeit zu vereinbarten Zeiten ohne Produktionsunterbrechung',
          'Einhaltung von Sicherheitsprotokollen und Arbeitserlaubnissen',
          'Arbeitsplatzvorbereitung, Geräteschutz und Reinigung nach Ausführung',
          'Ausführungsdokumentation und Fotos auf Anfrage',
          'Klare Verantwortungsaufteilung im Vertragsverhältnis',
        ],
      },
      siteTypes: {
        title: 'Typen von Industrieanlagen',
        intro: 'Bei solchen Projekten arbeiten wir regelmäßig mit Instandhaltungsleitern, Projektteams und Hauptauftragnehmern zusammen.',
        items: [
          'Produktionshallen und Industrieanlagen',
          'Logistikzentren und Lagerhäuser',
          'Tiefgaragen und öffentliche Parkplätze',
          'Energie- und Infrastrukturobjekte',
          'Lebensmittel- und Pharmaindustrie',
          'Verkehrsanlagen (Häfen, Terminals)',
          'Wasseraufbereitungsanlagen',
        ],
      },
      faq: {
        title: 'Häufige Fragen zu industriellen Einsätzen',
        items: [
          { question: 'Können Sie in einer Anlage arbeiten, die nicht stoppen kann?', answer: 'Ja. Einsätze werden in vereinbarten Zeitfenstern geplant, einschließlich Schichten außerhalb der Arbeitszeit, Wochenenden und Nachtschichten.' },
          { question: 'Wie schützen Sie umliegende Geräte während der Ausführung?', answer: 'Wir bereiten den Geräteschutz vor, verwenden Schlammaufnahme und Wasserkühlung und wählen Schnitttechniken, die die Auswirkung auf umliegende Maschinen und Konstruktionen minimieren.' },
          { question: 'Können Sie nach den HSE-Regeln der Anlage arbeiten?', answer: 'Wir arbeiten nach den Regeln der Anlage, einschließlich Arbeitserlaubnissen, Verwendung persönlicher Schutzausrüstung und Koordination mit dem Sicherheitsbeauftragten des Projekts.' },
          { question: 'Liefern Sie Ausführungsdokumentation?', answer: 'Auf Anfrage erstellen wir Fotos und eine Zusammenfassung der ausgeführten Arbeiten für Investor, Betreiber und Bauüberwachung.' },
          { question: 'Arbeiten Sie auch außerhalb von Rijeka?', answer: 'Für größere Industrieprojekte arbeiten wir auch außerhalb von Kvarner, nach Vereinbarung über Termine und Mobilisierungsbedingungen.' },
        ],
      },
      finalCta: {
        title: 'Planen Sie einen industriellen Eingriff in Beton?',
        description: 'Senden Sie grundlegende Informationen zum Projekt – Anlagentyp, Konstruktionsstärken, erwarteter Zeitplan. Wir melden uns mit einem Ausführungsvorschlag, Terminen und Angebot.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },
    'dijamantno-busenje-velikih-profila': {
      slug: 'dijamantno-busenje-velikih-profila',
      breadcrumb: 'Diamantbohren bis Ø 160 mm',
      meta: {
        title: 'Diamantbohren bis Ø 160 mm | Stahlbeton – PDC',
        description:
          'Diamantbohren bis Ø 160 mm in Stahlbeton für Installationen, Entwässerung, Lüftung und Verankerungen. Bohrserien nach Plänen und Statik. Größere Öffnungen schneiden wir mit der Wandsäge.',
      },
      hero: {
        badge: 'Bohrungen bis Ø 160 mm',
        h1: 'Diamantbohren bis Ø 160 mm in Stahlbeton',
        subtitle:
          'Bohrserien bis Ø 160 mm für Installationen, Entwässerung, Lüftung und Verankerungen, nach Ausführungsplänen und Statik. Größere Öffnungen schneiden wir mit der Wandsäge.',
        ctaPrimary: 'Zeichnungen senden',
        ctaSecondary: 'Bauleiter anrufen',
        imageKey: 'concreteDrilling',
        trustPoints: ['Aktive Drehmomentkontrolle', 'Ausführung nach Statikdokumentation', 'Keine Schlagvibrationen'],
      },
      scenarios: {
        title: 'Wann Bauunternehmen Bohrserien brauchen',
        intro: 'Installationen in Neubau und Sanierung brauchen viele exakt gesetzte Bohrungen durch Decken und Wände, ohne Bewehrung und Beton zu beschädigen.',
        items: [
          { title: 'Lüftungs- und Brandschutzsysteme', description: 'Bohrungen bis Ø 160 mm durch Decken und Wände für Lüftungsrohre, Entwässerung und Brandschutz. Größere Kanäle werden geschnitten.' },
          { title: 'Kanalisation und Entwässerung', description: 'Durchführungen für Kanalisationssteigleitungen, Regenwasserabfluss und technische Anschlüsse bei Neubau und Sanierung.' },
          { title: 'Energie- und Telekommunikationsdurchführungen', description: 'Durchführungen für Kabel, Schutzrohre und Installationstrassen in Gewerbe- und Infrastrukturbauten.' },
          { title: 'Konstruktionsverbindungen und Verankerungen', description: 'Bohrungen für Stahlkonstruktionen, Anker und Übergangselemente zwischen bestehenden und neuen Konstruktionsteilen.' },
          { title: 'Sanierungen und Erweiterungen', description: 'Durchführungen zwischen bestehenden und neuen Gebäudeteilen bei Sanierung, Erweiterung und Hinzufügung neuer Funktionseinheiten.' },
        ],
      },
      whySpecialist: {
        title: 'Warum Bohren in tragendem Beton einen Spezialisten braucht',
        intro: 'Bohrungen in tragenden Elementen haben sowohl technisches als auch statisches Gewicht. Die Ausführung wird nicht auf der Baustelle improvisiert.',
        items: [
          { title: 'Ausführung nach statischer Analyse', description: 'Position, Durchmesser und Winkel folgen dem Ausführungsprojekt und den statischen Berechnungen – um eine unzulässige Schwächung des tragenden Querschnitts zu verhindern.' },
          { title: 'Sauberes Schneiden der Bewehrung', description: 'Diamantbohrkronen schneiden Bewehrung ohne Schlag. Kein Betonabplatzen um die Stäbe, und die Tragfähigkeit des Querschnitts bleibt vorhersagbar.' },
          { title: 'Kontrollierte Auswirkung auf die umgebende Konstruktion', description: 'Keine Schlagvibrationen, die auf umliegende Elemente übertragen werden, besonders wichtig bei Eingriffen in bestehende Konstruktionen unter Last.' },
          { title: 'Genauigkeit in der Serie', description: 'Bei Dutzenden Bohrungen in Reihe muss jede an ihrem Platz und im richtigen Winkel sitzen. Die Bohrmaschine wird auf einem Ständer verankert, das Drehmoment kontrolliert.' },
        ],
      },
      whyChoose: {
        title: 'Warum Projektleiter PDC für Diamantbohrungen wählen',
        items: [
          { title: 'Hilti-Diamantbohrgeräte', description: 'Professionelle Hilti-Bohrgeräte mit Drehmomentkontrolle und stabilem Ständer, für Bohrungen bis Ø 160 mm in Stahlbeton.' },
          { title: 'Arbeit nach Projektdokumentation', description: 'Bohrungen werden nach Zeichnungen, Ausführungsdetails und Statikplänen durchgeführt. Wir stimmen uns vor Arbeitsbeginn mit Planer und Bauüberwachung ab.' },
          { title: 'Erfahrung in anspruchsvollen Positionen', description: 'Wir arbeiten in engen Räumen, in der Höhe, in Kellern und Technikräumen – dort, wo der Zugang begrenzt und die Aufgabe technisch komplex ist.' },
          { title: 'Leiser Betrieb in städtischen Gebieten', description: 'Der Geräuschpegel ermöglicht die Ausführung in bewohnten Gebäuden und in Bereichen, wo andere Gewerke parallel arbeiten.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer für Diamantbohrungen',
        intro: 'Bohrserien sind meist Teil anspruchsvoller Ausführungsphasen, in denen der Hauptauftragnehmer einen Spezialisten genau wegen Ausrüstung und Erfahrung in Stahlbeton beauftragt.',
        bullets: [
          'Ausführung nach Ausführungs- und Statikplänen',
          'Koordination mit Planer, Bauüberwachung und Hauptauftragnehmer',
          'Zugangsvorbereitung und Schutz umliegender Elemente',
          'Ausführungsdokumentation auf Anfrage des Investors',
          'Klare Verantwortung für das Arbeitssegment',
          'Schnelle Reaktion auf Änderungen auf der Baustelle',
        ],
      },
      siteTypes: {
        title: 'Typen von Eingriffen und Objekten',
        intro: 'Diamantbohrungen werden in den unterschiedlichsten Projekttypen auf – von Wohnhochhäusern bis zur Infrastruktur.',
        items: [
          'Wohn- und Geschäftshochhäuser',
          'Hotel- und Tourismusgebäude',
          'Industrieanlagen',
          'Tiefgaragen und Logistik',
          'Wasser- und Medienaufbereitungsanlagen',
          'Infrastruktur und technische Räume',
          'Sanierungen und Erweiterungen älterer Gebäude',
        ],
      },
      faq: {
        title: 'Häufige Fragen zum Diamantbohren',
        items: [
          { question: 'Welche Bohrdurchmesser sind möglich?', answer: 'Wir bohren bis Ø 160 mm in Stahlbeton, Ziegel und Stein. Größere Durchführungen schneiden wir mit der Wandsäge (bis 430 mm Stärke) oder kombinieren Schneiden mit einer Bohrserie.' },
          { question: 'Arbeiten Sie nach Zeichnungen und Statik?', answer: 'Ja. Position, Durchmesser und Winkel folgen dem Ausführungsprojekt und den Statikplänen, bei Bedarf in Abstimmung mit Planer und Bauüberwachung.' },
          { question: 'Kann in tragenden Elementen gebohrt werden?', answer: 'Ja, aber nur im Rahmen der statischen Analyse und nach Projektdokumentation. Bei Eingriffen in kritische tragende Elemente ist die Zustimmung des Planers erforderlich.' },
          { question: 'Wie gewährleisten Sie die Positionsgenauigkeit?', answer: 'Vor dem Bohren führen wir präzise Messungen und Markierungen durch, stabilisieren das Stativ und kontrollieren den Prozess mit aktiver Drehmomentkontrolle.' },
          { question: 'Wie lange dauert die Ausführung bei größeren Projekten?', answer: 'Die Ausführung wird nach Anzahl der Bohrungen, Durchmessern und Zugang geplant. Die Termine werden in Abstimmung mit dem Bauleiter festgelegt.' },
        ],
      },
      finalCta: {
        title: 'Planen Sie Installationsdurchführungen in Stahlbeton?',
        description: 'Senden Sie Projektdokumentation und eine Beschreibung des Auftrags. Wir melden uns mit einem Ausführungsvorschlag, einer Dauerabschätzung und einem Angebot.',
      },
      relatedConsumerSlug: 'dijamantno-busenje-rijeka',
    },
    'rezanje-betonskih-ploca-i-temelja': {
      slug: 'rezanje-betonskih-ploca-i-temelja',
      breadcrumb: 'Decken- und Fundamentschneiden',
      meta: {
        title: 'Betondecken- und Fundamentschneiden | Stahlbeton – PDC',
        description:
          'Diamantschneiden von Betondecken und Stahlbetonfundamenten in Rijeka und Kvarner. Kontrollierte Eingriffe in Fundamente, Böden und tragende Decken.',
      },
      hero: {
        badge: 'Decken und Fundamente',
        h1: 'Betondecken- und Fundamentschneiden – kontrollierte Arbeiten in tragenden Konstruktionen',
        subtitle:
          'Diamantschneiden dicker Betondecken, Bodenkonstruktionen und Stahlbetonfundamente für Öffnungen, Sanierungen, neue Auflager und Installationsdurchführungen.',
        ctaPrimary: 'Auftragsbeschreibung senden',
        ctaSecondary: 'Bauleiter anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Präzise Schnitte in dickem Beton', 'Kontrollierte Auswirkung auf die Statik', 'Saubere Ausführung ohne Schlag'],
      },
      scenarios: {
        title: 'Wann Decken- und Fundamentschneiden erforderlich ist',
        intro: 'Das Schneiden von Decken und Fundamenten erfordert Erfahrung und Diamantausrüstung – klassische Techniken funktionieren hier einfach nicht.',
        items: [
          { title: 'Neue Öffnungen in Geschossdecken', description: 'Schneiden von Öffnungen für Aufzüge, Treppenhäuser, technische Kanäle und große Installationsdurchführungen in bestehenden Geschossdecken.' },
          { title: 'Arbeiten in Stahlbetonfundamenten', description: 'Kontrolliertes Schneiden von Teilen der Fundamentkonstruktion bei Sanierungen, Erweiterungen und Änderungen des Gründungskonzepts.' },
          { title: 'Dicke Industrieböden', description: 'Schneiden in dicken armierten Industrieböden für neue Maschinenfundamente, Kanäle und Revisionsöffnungen.' },
          { title: 'Sanierung beschädigter Decken', description: 'Entfernung nur des beschädigten Teils einer Decke oder eines Fundaments, unter Beibehaltung und Reintegration des gesunden Teils.' },
          { title: 'Installationsdurchführungen in Fundamentzonen', description: 'Präzise Durchführungen für Kanalisation, Wasserversorgung, Heizung und andere Medien in Keller- und Fundamentbereichen.' },
        ],
      },
      whySpecialist: {
        title: 'Warum Decken und Fundamente ein Sonderfall sind',
        intro: 'Decken und Fundamente sind die empfindlichsten Teile der Konstruktion – jeder Fehler hier wirkt sich direkt auf die Gesamtstatik des Gebäudes aus.',
        items: [
          { title: 'Große Dicken und starke Bewehrung', description: 'Decken und Fundamente haben oft mehrere Bewehrungslagen und erhebliche Dicke – ohne spezialisierte Diamantausrüstung ist die Arbeit langsam und unpräzise.' },
          { title: 'Direkter Einfluss auf die Statik', description: 'Jede Öffnung in einer tragenden Decke oder einem Fundament verändert die Lastübertragung. Position und Abmessungen müssen mit dem Projekt übereinstimmen.' },
          { title: 'Kontrollierte Ausführung ohne Schlag', description: 'Schlagtechniken in Fundamenten erzeugen das Risiko von Mikrorissen und Vibrationsübertragung. Diamantschneiden eliminiert dieses Problem.' },
          { title: 'Vorbereitung für Folgearbeiten', description: 'Saubere Schnitte vereinfachen die Vorbereitung neuer Betonelemente, Bewehrung und Anschlüsse an den gesunden Teil der bestehenden Konstruktion.' },
        ],
      },
      whyChoose: {
        title: 'Warum Investoren und Planer auf PDC vertrauen',
        items: [
          { title: 'Ausrüstung für große Dicken', description: 'Hochfrequenz-Wandsägen liefern Schnitte bis 430 mm und decken damit die meisten realen Decken und Fundamente ab.' },
          { title: 'Geplante Ausführung nach Zeichnungen', description: 'Wir arbeiten nach Ausführungsdokumentation, in Abstimmung mit dem Planer und prüfenden Ingenieur, wenn das Projekt es erfordert.' },
          { title: 'Erfahrung in anspruchsvollen Bereichen', description: 'Wir arbeiten in Kellern, technischen Ebenen und engen Verhältnissen mit begrenztem Zugang.' },
          { title: 'Klare Koordination mit dem Hauptauftragnehmer', description: 'Zeitplan, Zugang und Übergabe werden mit dem Bauleiter für einen vorhersehbaren Arbeitsablauf abgestimmt.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer für Eingriffe in tragende Konstruktionen',
        intro: 'Bei Arbeiten an Decken und Fundamenten werden wir in der Regel vom Hauptauftragnehmer oder direkt vom Investor für ein klar definiertes Segment spezialisierter Arbeit beauftragt.',
        bullets: [
          'Ausführung nach Ausführungs- und Statikplänen',
          'Koordination mit Planer und Bauüberwachung',
          'Klare Verantwortungsaufteilung im Vertrag',
          'Ausführungsdokumentation auf Anfrage des Investors',
          'Flexibilität über die Baustellenarbeitsphasen',
          'Einhaltung der HSE-Regeln des Projekts',
        ],
      },
      siteTypes: {
        title: 'Typen von Eingriffen',
        intro: 'Projekte, bei denen wir am häufigsten Decken und Fundamente schneiden:',
        items: [
          'Sanierungen alter Gebäude und Infrastruktur',
          'Erweiterungen und Aufstockungen bestehender Gebäude',
          'Einbau neuer Aufzüge und Treppenhäuser',
          'Industrieumbauten und neue Maschinenfundamente',
          'Umnutzung von Gewerbeflächen',
          'Keller- und Technikbereiche',
          'Vorbereitung für neue Installationshauptleitungen',
        ],
      },
      faq: {
        title: 'Häufige Fragen zum Decken- und Fundamentschneiden',
        items: [
          { question: 'Bis zu welcher Tiefe können Sie in einer Decke schneiden?', answer: 'Unsere Wandsäge liefert Schnitte bis 430 mm. Bei größeren Dicken kombinieren wir Schneiden und Diamantbohren.' },
          { question: 'Ist vor den Arbeiten eine statische Analyse erforderlich?', answer: 'Bei Eingriffen in tragende Decken und Fundamente – ja. Wir arbeiten nur nach Projekt und Statikplänen, bei Bedarf in Abstimmung mit dem Planer.' },
          { question: 'Können Sie in Kellern und Technikräumen arbeiten?', answer: 'Ja. Wir sind an enge Verhältnisse, begrenzten Zugang und parallele Arbeit anderer Gewerke gewöhnt.' },
          { question: 'Wie sehen die Schnittkanten aus?', answer: 'Diamantschneiden liefert gerade, saubere Kanten ohne gebrochenen Beton, was die Vorbereitung von Bewehrung und neuen Anschlüssen erleichtert.' },
          { question: 'Wie lange dauert die Ausführung?', answer: 'Die Dauer hängt von Dicke, Bewehrungsmenge und Anzahl der Schnitte ab. Wir liefern einen Terminvorschlag nach Prüfung der Dokumentation oder Besichtigung der Baustelle.' },
        ],
      },
      finalCta: {
        title: 'Benötigen Sie Schnitte in Decken oder Fundamenten?',
        description: 'Senden Sie eine Auftragsbeschreibung und Projektdokumentation – wir melden uns mit einer Ausführungseinschätzung, Terminen und Angebot.',
      },
      relatedConsumerSlug: 'rezanje-betona-rijeka',
    },
    'probijanje-okna-dizala': {
      slug: 'probijanje-okna-dizala',
      breadcrumb: 'Aufzugsschacht-Erstellung',
      meta: {
        title: 'Aufzugsschacht-Erstellung | Diamantschneiden in bestehenden Gebäuden – PDC',
        description:
          'Erstellung von Aufzugsschachtöffnungen in bestehenden Gebäuden. Kontrolliertes Schneiden von Geschossdecken und Wänden unter Erhaltung der tragenden Konstruktion.',
      },
      hero: {
        badge: 'Aufzugsschacht im Bestandsgebäude',
        h1: 'Aufzugsschacht-Erstellung – kontrollierter Eingriff in bestehende Konstruktionen',
        subtitle:
          'Diamantschneiden von Geschossdecken und Wänden zur Erstellung von Aufzugsschächten in bestehenden Wohn-, Geschäfts- und öffentlichen Gebäuden, mit klarer Planung und Abstimmung mit dem Planer.',
        ctaPrimary: 'Aufzugsschacht-Projekt senden',
        ctaSecondary: 'Bauleiter anrufen',
        imageKey: 'openingCreation',
        trustPoints: ['Tragende Konstruktion erhalten', 'Schnitte nach Ausführungsplänen', 'Arbeit in bewohnten Gebäuden'],
      },
      scenarios: {
        title: 'Wann Aufzugsschachtöffnungen erforderlich sind',
        intro: 'Der Einbau eines Aufzugs in ein bestehendes Gebäude ist einer der technisch anspruchsvollsten Eingriffe im Bauwesen – jeder Zentimeter der Deckenöffnung muss gut geplant sein.',
        items: [
          { title: 'Aufzugsnachrüstung in Wohngebäuden', description: 'Erstellung von Aufzugsschächten in bestehenden Mehrgeschossern im Rahmen energetischer Sanierung, Barrierefreiheit oder Standardanhebung des Gebäudes.' },
          { title: 'Aufzugseinbau in Geschäftsgebäuden', description: 'Arbeiten in Büro- und Handelsgebäuden bei Umnutzung oder Erweiterung der vertikalen Erschließungskapazität.' },
          { title: 'Öffentliche und institutionelle Gebäude', description: 'Schulen, Gesundheitszentren und öffentliche Einrichtungen – Erstellung von Aufzugsschächten in Gebäuden, die oft während der Arbeiten in Betrieb bleiben.' },
          { title: 'Hotel- und Tourismusgebäude', description: 'Umnutzungen, Renovierungen und Erweiterungen von Hotels, die einen Aufzug einbauen oder einen bestehenden Schacht erweitern müssen.' },
          { title: 'Sanierung älterer Gebäude', description: 'Arbeiten in älteren Betonkonstruktionen mit hoher statischer Empfindlichkeit, wo jede Öffnung sorgfältige Vorbereitung erfordert.' },
        ],
      },
      whySpecialist: {
        title: 'Warum die Erstellung eines Aufzugsschachts ein Sonderfall ist',
        intro: 'Ein Aufzugsschacht durchläuft die gesamte Gebäudehöhe – das bedeutet mehrere Decken- und Wandöffnungen in streng definierten Positionen.',
        items: [
          { title: 'Tragende Konstruktion erhalten', description: 'Öffnungen in Decken beeinflussen direkt die Statik. Position, Abmessungen und Auflagervorbereitung müssen mit dem Projekt übereinstimmen.' },
          { title: 'Präzise Ausrichtung über mehrere Ebenen', description: 'Öffnungen auf verschiedenen Geschossen müssen exakt übereinstimmen, damit der Aufzugsschacht zusammengebaut werden kann. Diamantschneiden ermöglicht genau diese Präzision.' },
          { title: 'Kontrollierte Ausführung in bewohnten Gebäuden', description: 'Das Gebäude bleibt in der Regel während der Arbeiten in Betrieb – die Ausführung muss leise, sauber und organisiert sein, um die Bewohner minimal zu stören.' },
          { title: 'Saubere Kanten für Folgegewerke', description: 'Saubere, rechtwinklige Öffnungskanten vereinfachen den Einbau von Aufzugsführungen, Verkleidungen und Nacharbeiten ohne Ausbesserung von gebrochenem Beton.' },
        ],
      },
      whyChoose: {
        title: 'Warum Auftragnehmer PDC für Aufzugsschächte wählen',
        items: [
          { title: 'Erfahrung bei vertikalen Eingriffen', description: 'Jahrelange Arbeit an Eingriffen in Wohn- und Geschäftshochhäusern, einschließlich Arbeiten in bestehenden Decken und Wänden von Aufzugsschächten.' },
          { title: 'Ausrüstung für dicke Stahlbetondecken', description: 'Husqvarna Wandsägen und Hilti Diamantbohrsysteme für Arbeiten in realen Konstruktionsstärken ohne Schlagvibrationen.' },
          { title: 'Koordination mit dem Planer', description: 'Wir arbeiten nach dem Ausführungsprojekt des Aufzugs, in Abstimmung mit dem Tragwerksplaner und prüfenden Ingenieur.' },
          { title: 'Leiser Betrieb und sauberer Raum', description: 'Lärm- und Staubpegel ermöglichen Arbeiten in Gebäuden, die während der Ausführung in Betrieb bleiben.' },
        ],
      },
      cooperation: {
        title: 'PDC als Subunternehmer für Aufzugsschächte',
        intro: 'Aufzugsschacht-Projekte sind Teamarbeit – Planer, Hauptauftragnehmer, Aufzugslieferant und Diamanttechnik-Spezialist müssen synchron arbeiten. PDC tritt diesem Team als fokussierter Spezialist für das Schneiden von Decken und Wänden bei.',
        bullets: [
          'Koordination mit Planer und Aufzugslieferant',
          'Ausführung nach dem Aufzugsschacht-Ausführungsprojekt',
          'Phasenweise Arbeitsplanung nach Geschossen',
          'Schutz von Gemeinschaftsflächen in bewohnten Gebäuden',
          'Ausführungsdokumentation auf Anfrage',
          'Klare Verantwortung für das Arbeitssegment',
        ],
      },
      siteTypes: {
        title: 'Gebäudetypen mit Aufzugsschächten',
        intro: 'Projekte, bei denen wir regelmäßig an Aufzugsschächten arbeiten:',
        items: [
          'Wohnhochhäuser bei energetischer Sanierung',
          'Bürogebäude',
          'Einkaufszentren und Einzelhandel',
          'Hotel- und Tourismusgebäude',
          'Schulen, Pflegeheime und öffentliche Einrichtungen',
          'Sanierung älterer Gebäude',
          'Barrierefreiheits-Anpassungen',
        ],
      },
      faq: {
        title: 'Häufige Fragen zu Aufzugsschächten',
        items: [
          { question: 'Können Sie in einem Gebäude arbeiten, das in Nutzung ist?', answer: 'Ja. Das Schneiden wird in Phasen geplant, mit Schutz der Gemeinschaftsflächen und Koordination mit den Nutzern. Wir verwenden staubarme Techniken ohne Schlagvibrationen.' },
          { question: 'Arbeiten Sie nach dem Aufzugs-Ausführungsprojekt?', answer: 'Ja. Schnitte werden nach dem Ausführungsprojekt durchgeführt, in Abstimmung mit dem Tragwerksplaner, prüfenden Ingenieur und Aufzugslieferanten.' },
          { question: 'Wie stellen Sie die Ausrichtung der Öffnungen über alle Geschosse sicher?', answer: 'Vor Arbeitsbeginn führen wir präzise Messungen und Markierungen pro Geschoss durch. Diamantschneiden liefert gerade und exakte Kanten, was die Schachtausrichtung über die gesamte Höhe sicherstellt.' },
          { question: 'Ist der Eingriff gefährlich für die übrige Konstruktion?', answer: 'Bei korrekter Ausführung und statischer Analyse – nein. Wir verwenden keine Schlagtechniken, und die Öffnungsposition folgt dem Projekt zur Erhaltung der Tragfähigkeit des Gebäudes.' },
          { question: 'Wie lange dauert die Erstellung eines Aufzugsschachts?', answer: 'Abhängig von der Geschossanzahl, Deckendicke und Zugang. Ein detaillierter Zeitplan wird in Abstimmung mit dem Hauptauftragnehmer und Aufzugslieferanten erstellt.' },
        ],
      },
      finalCta: {
        title: 'Planen Sie den Einbau eines Aufzugs in ein bestehendes Gebäude?',
        description: 'Senden Sie das Aufzugs-Ausführungsprojekt oder eine Beschreibung des Eingriffs – wir melden uns mit einem Ausführungsvorschlag für den Schacht, Koordinationsplan und Angebot.',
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
