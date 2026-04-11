// Landing page content for service-specific pages.
// Each landing page reuses the homepage design system (colors, typography, cards).
// Content is written for Google Ads traffic and local SEO in the Rijeka / Kvarner area.

export type LandingPageContent = {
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
    trustPoints: string[]; // 3 short badges under the hero
  };
  useCases: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  whyPrecise: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  benefits: {
    title: string;
    items: { title: string; description: string }[];
  };
  serviceArea: {
    title: string;
    intro: string;
    cities: string[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    title: string;
    description: string;
  };
};

type LandingPagesByLang = {
  hr: Record<string, LandingPageContent>;
  en: Record<string, LandingPageContent>;
};

const KVARNER_CITIES = ['Rijeka', 'Viškovo', 'Kastav', 'Opatija', 'Crikvenica', 'Krk', 'Kvarner'];

export const landingPages: LandingPagesByLang = {
  hr: {
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Rezanje betona Rijeka',
      meta: {
        title: 'Rezanje betona Rijeka | Dijamantno rezanje bez vibracija – PDC',
        description:
          'Precizno dijamantno rezanje betona i armiranog betona u Rijeci i Kvarneru. Bez vibracija, bez oštećenja statike, brz izlazak na teren. Zatražite ponudu.',
      },
      hero: {
        badge: 'Dijamantno rezanje betona',
        h1: 'Rezanje betona u Rijeci – precizno, bez vibracija i bez oštećenja statike',
        subtitle:
          'Dijamantno rezanje armiranog betona za adaptacije, nove otvore i zahtjevne građevinske zahvate u Rijeci, Viškovu, Kastvu, Opatiji, Crikvenici i na Krku.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Bez vibracija i štemanja',
          'Očuvanje nosive strukture',
          'Brz izlazak na teren u Kvarneru',
        ],
      },
      useCases: {
        title: 'Kada vam treba dijamantno rezanje betona',
        intro:
          'Rezanje betona koristi se kad klasično štemanje nije opcija – bilo zbog buke, prašine, vibracija ili rizika za nosivu strukturu. Tipične situacije u kojima nas investitori i izvođači zovu:',
        items: [
          {
            title: 'Adaptacije stanova i kuća',
            description:
              'Uklanjanje dijelova betonskih zidova kod spajanja prostorija, premještanja kupaonica ili otvaranja kuhinje prema dnevnom boravku – bez oštećenja susjednih stanova.',
          },
          {
            title: 'Novi otvori u armiranom betonu',
            description:
              'Izrada otvora za vrata, prozore, dizala i stepeništa u postojećim betonskim konstrukcijama, uz kontroliranu pripremu oslonca.',
          },
          {
            title: 'Rezovi za instalacije',
            description:
              'Precizni utori i prolazi za ventilaciju, grijanje, vodovod i elektriku kroz betonske ploče i zidove.',
          },
          {
            title: 'Rekonstrukcije i sanacije',
            description:
              'Kontrolirano uklanjanje oštećenih dijelova konstrukcije, temelja, nadvoja i greda kod sanacije starijih objekata.',
          },
          {
            title: 'Industrijski i infrastrukturni projekti',
            description:
              'Rezanje podova, temelja i zidova u proizvodnim pogonima, garažama i javnim objektima bez prekida susjednih procesa.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto precizna izvedba rezanja betona čini razliku',
        intro:
          'Kod rezanja betona razlika između dobrog i lošeg pristupa vidi se tek nakon što su radovi završeni – u statici, rokovima i troškovima saniranja nepotrebne štete.',
        items: [
          {
            title: 'Očuvanje statičkog integriteta',
            description:
              'Dijamantno rezanje ne prenosi udarne vibracije na ostatak konstrukcije, pa se ne stvaraju mikropukotine u susjednim elementima niti se narušava nosivost ploče ili zida.',
          },
          {
            title: 'Kontrolirana izvedba po mjeri',
            description:
              'Rez se planira milimetarski, prema statičkom proračunu i stvarnim dimenzijama otvora. Nema “probijanja koliko ispadne” – rez ide točno ondje gdje je predviđen.',
          },
          {
            title: 'Manje nepotrebne štete',
            description:
              'Čisti, ravni rezovi znače manje popravaka, manje žbuke, manje saniranja i znatno čišći nastavak radova za ostale izvođače.',
          },
          {
            title: 'Sigurnost tijekom adaptacije',
            description:
              'Radovi se izvode na način koji štiti stanare, namještaj i susjedne prostore – što je posebno važno kod zahvata u naseljenim stambenim zgradama.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad rezanje betona povjerite PDC-u',
        items: [
          {
            title: 'Brz izlazak na teren u Kvarneru',
            description:
              'Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk. Kod hitnih intervencija obično izlazimo u roku od 24–48 sati od poziva.',
          },
          {
            title: 'Rad bez prašine gdje je tehnički moguće',
            description:
              'Koristimo sustave s vodenim hlađenjem i industrijskim usisavanjem, što omogućuje rad u namještenim stanovima, uredima i aktivnim poslovnim prostorima.',
          },
          {
            title: 'Profesionalna dijamantna oprema',
            description:
              'Husqvarna zidne pile visoke frekvencije omogućuju rezove do 730 mm dubine u jednom prolazu, uz kontrolirane vibracije i minimalnu buku.',
          },
          {
            title: 'Čista i precizna izvedba',
            description:
              'Ravni, pravokutni rezovi bez dodatne obrade – spremni za nastavak radova drugih izvođača bez zastoja i popravaka.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Primarno područje rada je Rijeka i okolica, no redovito izlazimo i izvan gradskih granica na području cijelog Kvarnera.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o rezanju betona u Rijeci',
        items: [
          {
            question: 'Može li se beton rezati u namještenom stanu bez prašine?',
            answer:
              'Da. Kod dijamantnog rezanja koristimo vodeno hlađenje i industrijsko usisavanje, tako da u stambenim prostorima radimo praktički bez prašine. Namještaj se dodatno zaštićuje folijom po dogovoru.',
          },
          {
            question: 'Hoće li rezanje ugroziti statiku zgrade?',
            answer:
              'Rezanje se planira prema statičkom proračunu i stvarnom rasporedu armature. Dijamantno rezanje ne prenosi udarne vibracije na okolnu konstrukciju, za razliku od štemanja, pa je puno sigurnije kod zahvata u starijim i višekatnim objektima.',
          },
          {
            question: 'Koliko brzo možete izaći u Rijeku ili Opatiju?',
            answer:
              'Kod hitnih intervencija na području Rijeke, Viškova, Kastva i Opatije najčešće izlazimo u roku od 24 do 48 sati. Za veće projekte termin se dogovara tijekom procjene na licu mjesta.',
          },
          {
            question: 'Do koje dubine možete rezati beton?',
            answer:
              'Našom opremom izvodimo rezove u armiranom betonu do približno 700 mm dubine u jednom prolazu. Za veće debljine koristimo kombinaciju rezanja i dijamantnog bušenja.',
          },
          {
            question: 'Kako se određuje cijena rezanja betona?',
            answer:
              'Cijena ovisi o debljini betona, količini armature, pristupačnosti gradilišta i ukupnoj dužini reza. Ponudu dajemo nakon uvida u projekt ili izlaska na lokaciju – procjena je besplatna.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate rezanje betona u Rijeci ili Kvarneru?',
        description:
          'Pošaljite nam nacrt, fotografije ili kratki opis zahvata. Javljamo se s konkretnim prijedlogom izvedbe i ponudom.',
      },
    },

    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Bušenje betona Rijeka',
      meta: {
        title: 'Bušenje betona Rijeka | Precizno bušenje bez oštećenja – PDC',
        description:
          'Profesionalno bušenje betona i armiranog betona u Rijeci i Kvarneru. Rupe za instalacije, nape, klime i ventilaciju – čisto, precizno i bez vibracija.',
      },
      hero: {
        badge: 'Bušenje betona',
        h1: 'Bušenje betona u Rijeci – čisto, precizno i bez oštećenja okoline',
        subtitle:
          'Bušenje rupa u armiranom betonu za instalacije, ventilaciju, vodovod, elektriku i klimatizaciju – u stambenim i poslovnim objektima diljem Rijeke i Kvarnera.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Bez pucanja i oštećenja oko rupe',
          'Bez prašine u stambenim prostorima',
          'Rad u naseljenim zgradama',
        ],
      },
      useCases: {
        title: 'Kada vam treba bušenje betona',
        intro:
          'Bušenje betona je najčišći način da kroz ploču ili zid provedete instalaciju bez oštećenja konstrukcije i okolnih prostora. Najčešće situacije:',
        items: [
          {
            title: 'Rupe za kuhinjsku napu i ventilaciju',
            description:
              'Precizne rupe kroz armirani beton za odvod zraka iz kuhinje, kupaonice ili ventilacijskih kanala – bez lomljenja pločica i žbuke oko rupe.',
          },
          {
            title: 'Instalacije klima uređaja',
            description:
              'Bušenje prolaza za bakrene cijevi i odvod kondenzata split-sustava kod ugradnje klima uređaja u stanove i poslovne prostore.',
          },
          {
            title: 'Vodovod, kanalizacija i grijanje',
            description:
              'Vertikalni i horizontalni prolazi kroz betonske ploče i zidove za cijevi vodovoda, kanalizacije i sustava centralnog grijanja.',
          },
          {
            title: 'Elektro i telekom instalacije',
            description:
              'Rupe za provlačenje kablova i zaštitnih cijevi kroz nosive betonske zidove, bez oštećenja okolne strukture i armature.',
          },
          {
            title: 'Sidrenja i konstrukcijski spojevi',
            description:
              'Precizno bušenje za kemijska i mehanička sidra kod ugradnje nosača, ograda, čeličnih konstrukcija i montažnih elemenata.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto je način bušenja važniji nego što se misli',
        intro:
          'Loše bušenje rupe kroz beton stvara probleme koji se vide tek kasnije – od lomljenja pločica do presječene armature u nosivom zidu.',
        items: [
          {
            title: 'Bez pucanja betona oko rupe',
            description:
              'Dijamantnom krunom rupa se reže, a ne razbija. Ne nastaju mikropukotine ni odlomljeni rubovi, a susjedne pločice i žbuka ostaju netaknuti.',
          },
          {
            title: 'Kontrolirano bušenje kroz armaturu',
            description:
              'Dijamantno bušenje presijeca armaturu čisto, bez povlačenja i trganja. Time se štiti okolni beton i ne ugrožava se nosivost zida.',
          },
          {
            title: 'Precizan promjer i položaj',
            description:
              'Rupa izlazi točno ondje gdje je predviđena, promjera točno onoga koji instalater treba. Nema naknadnog proširivanja i krpanja.',
          },
          {
            title: 'Čisto gradilište i namještaj',
            description:
              'Vodeno hlađenje i prihvat mulja omogućuju rad u namještenim stanovima, uredima i trgovinama bez posljedica po prostor.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad bušenje betona povjerite PDC-u',
        items: [
          {
            title: 'Brz izlazak na teren u Kvarneru',
            description:
              'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – područje pokrivamo redovito, pa je i hitno bušenje najčešće moguće u roku od jednog do dva dana.',
          },
          {
            title: 'Bušenje bez vibracija i prašine',
            description:
              'Koristimo profesionalne dijamantne bušilice s vodenim hlađenjem. Rad je tih, čist i prihvatljiv i u stambenim zgradama pod normalnim korištenjem.',
          },
          {
            title: 'Širok raspon promjera',
            description:
              'Izvodimo rupe od manjih profila do velikih otvora za ventilacijske sustave – vertikalno, horizontalno i pod kutom.',
          },
          {
            title: 'Stručna procjena prije izvedbe',
            description:
              'Prije bušenja provjeravamo raspored armature, instalacija i nosivih elemenata – da ne dođe do neugodnih iznenađenja tijekom rada.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Bušenje betona izvodimo diljem Kvarnera. Redovito radimo u Rijeci i široj okolici, ali izlazimo i na udaljenije lokacije na području županije.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o bušenju betona',
        items: [
          {
            question: 'Možete li izbušiti rupu za napu u armiranom betonu?',
            answer:
              'Da. Specijalizirani smo za izradu prolaza za kuhinjske nape, ventilaciju i klima uređaje u armiranom betonu – bez lomljenja pločica i žbuke oko rupe te bez oštećenja nosive konstrukcije.',
          },
          {
            question: 'Radi li vaša oprema bez prašine?',
            answer:
              'Dijamantno bušenje koristi vodeno hlađenje, što eliminira prašinu tijekom rada. Kod suhih sustava rabimo industrijske usisavače. U oba slučaja prostor ostaje čist za daljnji rad.',
          },
          {
            question: 'Možete li bušiti u nenosivim i nosivim zidovima?',
            answer:
              'Možemo, ali kod nosivih zidova prije bušenja procijenimo raspored armature i statičku funkciju elementa kako bi rupa bila sigurno pozicionirana.',
          },
          {
            question: 'Koliko brzo možete izaći na lokaciju?',
            answer:
              'U Rijeci, Viškovu, Kastvu i Opatiji najčešće izlazimo unutar 24–48 sati. Točan termin potvrđujemo čim dobijemo osnovne informacije o zahvatu.',
          },
          {
            question: 'Koliko košta bušenje rupe u betonu?',
            answer:
              'Cijena ovisi o promjeru rupe, dubini i količini armature u betonu. Za konkretan iznos javite nam što točno treba izbušiti – ponuda je besplatna.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate bušenje betona u Rijeci ili okolici?',
        description:
          'Recite nam promjer, dubinu i lokaciju rupe – javljamo se s terminom izlaska i okvirnim troškom.',
      },
    },

    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Dijamantno bušenje Rijeka',
      meta: {
        title: 'Dijamantno bušenje Rijeka | Precizno bušenje armiranog betona – PDC',
        description:
          'Dijamantno bušenje armiranog betona u Rijeci i Kvarneru za zahtjevne instalacije i konstrukcijske prolaze. Čisto, tiho, bez vibracija. Zatražite ponudu.',
      },
      hero: {
        badge: 'Dijamantno bušenje',
        h1: 'Dijamantno bušenje u Rijeci – za zahtjevne prolaze u armiranom betonu',
        subtitle:
          'Specijalizirano dijamantno bušenje za projektirane prolaze kroz armirani beton, temelje i nosive zidove. Precizno, tiho i bez rizika za konstrukciju.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Bušenje kroz armaturu bez trganja',
          'Tih rad u naseljenim zgradama',
          'Precizna izvedba prema nacrtu',
        ],
      },
      useCases: {
        title: 'Kada se koristi dijamantno bušenje',
        intro:
          'Dijamantno bušenje je rješenje za situacije u kojima klasična bušilica više nije opcija – kroz debeli armirani beton, pod kontroliranim vibracijama i prema projektu.',
        items: [
          {
            title: 'Projektirani prolazi kroz nosive zidove',
            description:
              'Bušenje predviđeno statičkim projektom kroz nosive zidove, grede i stupove – uz minimalni utjecaj na konstrukciju.',
          },
          {
            title: 'Instalacijski prolazi velikih promjera',
            description:
              'Prolazi za ventilaciju, odvodnju, protupožarne sustave i telekom kabele u novogradnji i rekonstrukcijama.',
          },
          {
            title: 'Temelji, ploče i podrumski zidovi',
            description:
              'Bušenje kroz debele betonske ploče, podne konstrukcije i armirane temelje kod sanacija i dogradnji.',
          },
          {
            title: 'Bušenje pod kutom i u skučenim uvjetima',
            description:
              'Izvedba nestandardnih bušenja – pod određenim kutom ili u prostorima s ograničenim pristupom, gdje je potrebna posebna oprema.',
          },
          {
            title: 'Industrijski i infrastrukturni zahvati',
            description:
              'Radovi u proizvodnim pogonima, podzemnim garažama, mostovima i drugim objektima gdje je potrebno bušenje bez prekidanja okolnih procesa.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto je dijamantna tehnika prava izvedba za armirani beton',
        intro:
          'U armiranom betonu svaka rupa prolazi kroz barem nekoliko željeznih šipki. Način na koji se bušilica odnosi prema armaturi direktno utječe na nosivost elementa.',
        items: [
          {
            title: 'Čisto presijecanje armature',
            description:
              'Dijamantna kruna presijeca armaturu glatko, bez udaraca i trzaja. Ne nastaje ispucavanje betona oko šipki, a nosivost elementa ostaje predvidiva.',
          },
          {
            title: 'Rupa prema projektu',
            description:
              'Pozicija, promjer i kut bušenja slijede statički projekt i izvedbenu dokumentaciju. To je ključno kad investitor i nadzor traže točnu dokumentaciju izvedbe.',
          },
          {
            title: 'Bez udarnih vibracija na objekt',
            description:
              'Dijamantno bušenje ne prenosi udare na okolnu konstrukciju, što je presudno kod starijih zgrada, višekatnica i objekata u kojima su aktivni drugi procesi.',
          },
          {
            title: 'Tih rad za urbane lokacije',
            description:
              'Razina buke omogućuje izvedbu i u stambenim zonama te u objektima gdje druge struke paralelno rade.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate angažiranjem PDC-a za dijamantno bušenje',
        items: [
          {
            title: 'Oprema za zahtjevne zadatke',
            description:
              'Hilti DD 250-E i DD 150-U – profesionalni sustavi dijamantnog bušenja s aktivnom kontrolom momenta, vodenim hlađenjem i stabilnom postoljem.',
          },
          {
            title: 'Izvedba prema dokumentaciji',
            description:
              'Radimo po nacrtima i statičkim proračunima. Po potrebi koordiniramo s projektantima i nadzorom prije zahvata.',
          },
          {
            title: 'Brzo pokrivanje Rijeke i Kvarnera',
            description:
              'Redovito izlazimo u Rijeci, Viškovu, Kastvu, Opatiji, Crikvenici i na Krku – i za jednokratne zahvate i za velike projekte.',
          },
          {
            title: 'Kontrolirana i uredna izvedba',
            description:
              'Rad s vodenim hlađenjem, prihvat mulja i čišćenje radnog mjesta nakon izvedbe – spremno za nastavak drugih radova.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Dijamantno bušenje izvodimo primarno u Rijeci i okolici, ali redovito radimo i na području cijelog Kvarnera.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o dijamantnom bušenju',
        items: [
          {
            question: 'Po čemu se dijamantno bušenje razlikuje od običnog bušenja?',
            answer:
              'Dijamantna kruna reže beton i armaturu, umjesto da ih razbija udarcem. To znači preciznu rupu, bez oštećenja okoline, bez udarnih vibracija i s kontroliranim utjecajem na nosivost elementa.',
          },
          {
            question: 'Možete li raditi po izvedbenom projektu i statici?',
            answer:
              'Da. Radimo prema nacrtima, izvedbenim detaljima i statičkom proračunu. Po potrebi se koordiniramo s projektantom i nadzornim inženjerom prije početka bušenja.',
          },
          {
            question: 'Je li dijamantno bušenje primjenjivo u naseljenim zgradama?',
            answer:
              'Jest. Razina buke i odsutnost udarnih vibracija omogućuju rad u stambenim objektima, uredima i poslovnim prostorima bez značajnih smetnji za korisnike.',
          },
          {
            question: 'Koje dubine i promjere možete izvesti?',
            answer:
              'Našom opremom izvodimo širok raspon promjera u armiranom betonu, uključujući velike prolaze za ventilaciju i infrastrukturu. Za specifične dimenzije javite nam detalje projekta.',
          },
          {
            question: 'Koliko traje izvedba?',
            answer:
              'Manje intervencije obično završimo u istom danu. Veći projekti s više bušenja planiraju se prema rasporedu gradilišta i logistici pristupa lokaciji.',
          },
        ],
      },
      finalCta: {
        title: 'Dijamantno bušenje po projektu – Rijeka i Kvarner',
        description:
          'Pošaljite nam projektnu dokumentaciju ili opis zahvata. Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
    },

    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Izrada otvora Rijeka',
      meta: {
        title: 'Izrada otvora u betonu Rijeka | Vrata, prozori, prolazi – PDC',
        description:
          'Izrada otvora za vrata, prozore i prolaze u armiranom betonu u Rijeci i Kvarneru. Kontrolirana izvedba uz očuvanje statike objekta. Zatražite ponudu.',
      },
      hero: {
        badge: 'Izrada otvora u betonu',
        h1: 'Izrada otvora u betonu – Rijeka, Opatija, Krk i cijeli Kvarner',
        subtitle:
          'Novi otvori za vrata, prozore i prolaze u armiranom betonu, izvedeni precizno i kontrolirano, uz očuvanje nosivosti i statičkog integriteta zgrade.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'openingCreation',
        trustPoints: [
          'Očuvanje statike objekta',
          'Precizni rubovi bez dorade',
          'Planirana izvedba prema nacrtu',
        ],
      },
      useCases: {
        title: 'Kada vam treba izrada otvora u betonu',
        intro:
          'Svaka veća adaptacija prije ili kasnije završava na istom pitanju – kako probiti otvor u betonu bez da se ugrozi zgrada. Najčešći slučajevi:',
        items: [
          {
            title: 'Novi otvori za vrata i prozore',
            description:
              'Probijanje novih otvora za ulazna i unutarnja vrata, francuske prozore i balkonska vrata u postojećim betonskim zidovima.',
          },
          {
            title: 'Spajanje prostorija',
            description:
              'Širenje postojećih otvora ili izrada novih prolaza kod spajanja kuhinje i dnevnog boravka, dodavanja dressing roomova i sličnih zahvata.',
          },
          {
            title: 'Otvori za dizala i stepeništa',
            description:
              'Izrada otvora u ploči za dodavanje dizala, stepeništa ili vertikalnih kanala u stambenim i poslovnim objektima.',
          },
          {
            title: 'Tehnički otvori i prolazi',
            description:
              'Otvori za ventilaciju, tehnički spojevi između prostorija i prolazi za veće instalacijske sustave kroz betonske zidove i ploče.',
          },
          {
            title: 'Sanacije i rekonstrukcije',
            description:
              'Zamjena oštećenih dijelova betonskog zida ili dodavanje novih otvora kod kompleksnih sanacija starijih objekata.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto kod otvora svaki milimetar ima težinu',
        intro:
          'Otvor u betonu nije samo šupljina u zidu – to je zahvat u nosivoj konstrukciji. Način izvedbe direktno utječe na statiku i troškove saniranja.',
        items: [
          {
            title: 'Očuvanje statike objekta',
            description:
              'Prije zahvata analizira se uloga zida u nosivoj konstrukciji. Otvor se izrađuje tako da ne ugrozi prijenos opterećenja, uz pripremu pravilnog oslonca iznad otvora.',
          },
          {
            title: 'Čisti rubovi bez naknadne dorade',
            description:
              'Dijamantno rezanje daje ravne, pravokutne rubove otvora – spremne za ugradnju stolarije bez dodatne obrade i bez velike količine žbuke.',
          },
          {
            title: 'Kontroliran utjecaj na susjedne prostore',
            description:
              'Rezanje bez udarnih vibracija štiti susjedne stanove, pločice, žbuku i instalacije – što je posebno bitno kod zahvata u naseljenim višekatnicama.',
          },
          {
            title: 'Precizna priprema za daljnje radove',
            description:
              'Otvor izlazi točno u dimenzijama i na poziciji predviđenoj projektom, tako da stolarija i ostale struke nastavljaju rad bez zastoja.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad izradu otvora povjerite PDC-u',
        items: [
          {
            title: 'Planirana, a ne improvizirana izvedba',
            description:
              'Otvor se prije početka pozicionira i odmjerava, a zahvat se koordinira s ostalim izvođačima kako ne bi došlo do zastoja na gradilištu.',
          },
          {
            title: 'Precizna dijamantna oprema',
            description:
              'Profesionalna Husqvarna oprema za zidno piljenje i Hilti sustavi dijamantnog bušenja omogućuju izvedbu otvora bilo koje standardne veličine.',
          },
          {
            title: 'Čist rad u namještenim objektima',
            description:
              'Otvori se mogu izvesti i u namještenim stanovima i aktivnim poslovnim prostorima, bez kritičnih razina prašine i buke.',
          },
          {
            title: 'Dostupnost u cijelom Kvarneru',
            description:
              'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – redovito pokrivamo cijelu regiju, uz brz odaziv na hitne zahvate.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Izradu otvora u betonu izvodimo u Rijeci i cijelom Kvarneru, od gradskih naselja do udaljenijih lokacija po županiji.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o izradi otvora',
        items: [
          {
            question: 'Mogu li dobiti novi otvor za vrata u nosivom zidu?',
            answer:
              'Da, ali prije zahvata treba utvrditi ulogu zida u konstrukciji i pripremiti rješenje za oslonac iznad otvora. Kod nosivih zidova radimo isključivo uz adekvatnu statičku analizu.',
          },
          {
            question: 'Kako izgleda rub otvora nakon izvedbe?',
            answer:
              'Dijamantno rezanje daje ravne, čiste rubove. Nema lomljenog betona i velikih količina žbuke – otvor je spreman za ugradnju stolarije uz minimalnu završnu obradu.',
          },
          {
            question: 'Ugrožava li izrada otvora ostatak zgrade?',
            answer:
              'Uz ispravan pristup ne ugrožava. Ne koristimo udarne tehnike, pa se ne prenose vibracije na ostatak zgrade, a otvor se pozicionira tako da se ne naruši statika.',
          },
          {
            question: 'Koliko obično traje izrada otvora?',
            answer:
              'Standardni otvor za vrata najčešće se izvodi u jednom radnom danu. Veći otvori i zahvati u ploči planiraju se prema složenosti projekta.',
          },
          {
            question: 'Možete li raditi u zgradi dok stanari žive u njoj?',
            answer:
              'Možemo. Radimo tehnikama s niskom razinom prašine i buke, uz zaštitu zajedničkih prostora, tako da stanari mogu nastaviti normalno koristiti svoje prostore.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate novi otvor u betonskom zidu?',
        description:
          'Pošaljite nam nacrt ili fotografiju zida – javljamo se s procjenom izvedbe, rokom i ponudom.',
      },
    },

    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selektivno rušenje Rijeka',
      meta: {
        title: 'Selektivno rušenje Rijeka | Kontrolirano uklanjanje betona – PDC',
        description:
          'Selektivno i kontrolirano rušenje betona u Rijeci i Kvarneru. Uklanjanje dijelova konstrukcije bez rizika za ostatak objekta. Zatražite ponudu.',
      },
      hero: {
        badge: 'Selektivno rušenje',
        h1: 'Selektivno rušenje u Rijeci – kontrolirano, sigurno, bez nepotrebne štete',
        subtitle:
          'Uklanjanje točno određenih dijelova betonske konstrukcije bez ugrožavanja ostatka objekta. Rješenje za adaptacije, rekonstrukcije i zahtjevne sanacije.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Kontrolirano uklanjanje bez udara',
          'Očuvanje ostatka konstrukcije',
          'Manje otpada i manje dorade',
        ],
      },
      useCases: {
        title: 'Kada vam treba selektivno rušenje',
        intro:
          'Selektivno rušenje je pravi pristup kad se treba ukloniti samo dio konstrukcije, bez da pritom strada ostatak objekta. Najčešće situacije:',
        items: [
          {
            title: 'Uklanjanje pregradnih i nenosivih zidova',
            description:
              'Precizno uklanjanje dijelova zidova kod spajanja prostorija ili prerade tlocrta, bez štete za susjedne prostore.',
          },
          {
            title: 'Djelomično uklanjanje ploča i podova',
            description:
              'Kontrolirano probijanje dijelova betonskih ploča za novi otvor, dizalo, stepenište ili sanaciju instalacija ispod poda.',
          },
          {
            title: 'Sanacije oštećenih elemenata',
            description:
              'Uklanjanje samo oštećenog dijela betonskog elementa (greda, stup, nadvoj) uz zadržavanje i ponovnu integraciju zdravog dijela konstrukcije.',
          },
          {
            title: 'Adaptacije u naseljenim objektima',
            description:
              'Rušenje u stambenim zgradama i poslovnim prostorima gdje stanari ili zaposlenici moraju ostati u funkciji tijekom izvedbe radova.',
          },
          {
            title: 'Priprema za dogradnje i rekonstrukcije',
            description:
              'Ciljano uklanjanje dijelova postojeće konstrukcije kao priprema za nove betonske elemente, čelične konstrukcije ili nove instalacijske sustave.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto kontrolirana izvedba rušenja čuva projekt',
        intro:
          'Brutalno rušenje stvara više problema nego što ih rješava – od ugrožene statike do nepotrebnog otpada i popravaka. Kontrolirani pristup štiti i objekt i budžet.',
        items: [
          {
            title: 'Očuvanje statičkog integriteta',
            description:
              'Svaki rez se planira tako da se opterećenja ne prenesu na nepredviđene elemente i da se ne stvore pukotine u dijelovima konstrukcije koji se zadržavaju.',
          },
          {
            title: 'Kontrolirana izvedba bez udaraca',
            description:
              'Kombinacijom rezanja i bušenja uklanja se točno ono što treba – bez udara bagerom, bez nekontroliranog probijanja i bez riziničnih vibracija.',
          },
          {
            title: 'Manje otpada i manje troškova sanacije',
            description:
              'Precizno uklanjanje znači manje odvoza šute, manje oštećenja instalacija i manje dodatnih popravaka nakon završetka rušenja.',
          },
          {
            title: 'Sigurnost za ljude i okolinu',
            description:
              'Kontrolirano rušenje omogućuje rad i u objektima koji su pod korištenjem, uz minimalne smetnje za ostale stanare i djelatnike.',
          },
        ],
      },
      benefits: {
        title: 'Zašto investitori biraju PDC za selektivno rušenje',
        items: [
          {
            title: 'Iskustvo u zahtjevnim uvjetima',
            description:
              'Više od desetljeće iskustva u izvedbi selektivnog rušenja u Rijeci i Kvarneru – od manjih adaptacija do velikih rekonstrukcija.',
          },
          {
            title: 'Kombinacija rezanja i bušenja',
            description:
              'Koristimo istu opremu kao za rezanje i dijamantno bušenje, što omogućuje kontrolirano odvajanje točno definiranih dijelova konstrukcije.',
          },
          {
            title: 'Koordinacija s drugim izvođačima',
            description:
              'Rad planiramo tako da se ne blokiraju ostale struke na gradilištu – stolari, instalateri i zidari mogu nastaviti posao bez nepotrebnog čekanja.',
          },
          {
            title: 'Brz izlazak i pokrivenost regije',
            description:
              'Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk, uz brz odaziv na hitne zahvate sanacije i rekonstrukcije.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Selektivno rušenje izvodimo u Rijeci i na području cijelog Kvarnera, i u stambenim i u poslovnim objektima.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o selektivnom rušenju',
        items: [
          {
            question: 'Je li selektivno rušenje sigurno za ostatak zgrade?',
            answer:
              'Jest, pod uvjetom da se izvodi kontroliranim tehnikama i nakon analize statičke uloge elementa koji se uklanja. Upravo po tome se razlikuje od klasičnog rušenja.',
          },
          {
            question: 'Možete li raditi u zgradi koja je u funkciji?',
            answer:
              'Možemo. Koristimo tehnike s niskom razinom buke i bez udarnih vibracija, a rad organiziramo tako da minimalno smeta korisnicima susjednih prostora.',
          },
          {
            question: 'Uključuje li usluga i odvoz šute?',
            answer:
              'Prema dogovoru. U ponudi se može definirati je li odvoz šute i zbrinjavanje otpada uključeno u uslugu ili ga preuzima drugi izvođač.',
          },
          {
            question: 'Trebam li statičara prije rušenja?',
            answer:
              'Kod zahvata u nosivoj konstrukciji – da. Ako trebate, možemo ukazati na potrebu statičke analize i uskladiti izvedbu s projektantom ili nadzorom.',
          },
          {
            question: 'Koliko traje selektivno rušenje?',
            answer:
              'Ovisi o veličini i kompleksnosti zahvata. Manji zahvati najčešće se završavaju u jednom do dva dana, dok se veće rekonstrukcije planiraju etapno.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate kontrolirano rušenje u Kvarneru?',
        description:
          'Opišite što treba ukloniti i u kojem roku – javljamo se s prijedlogom izvedbe, koordinacijom i ponudom.',
      },
    },
  },

  en: {
    // English versions use the same structure.
    // Since the primary market is Croatian, the EN copy is shorter and mirrors the HR pages.
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Concrete Cutting Rijeka',
      meta: {
        title: 'Concrete Cutting Rijeka | Vibration-free Diamond Sawing – PDC',
        description:
          'Precision diamond concrete cutting in Rijeka and the Kvarner region. No vibrations, no damage to structural integrity, fast on-site response.',
      },
      hero: {
        badge: 'Diamond concrete cutting',
        h1: 'Concrete cutting in Rijeka – precise, vibration-free, statics-safe',
        subtitle:
          'Diamond cutting of reinforced concrete for renovations, new openings and demanding construction works in Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'diamondCutting',
        trustPoints: [
          'No vibrations or chiseling',
          'Structural integrity preserved',
          'Fast response across Kvarner',
        ],
      },
      useCases: {
        title: 'When concrete cutting is the right approach',
        intro:
          'Concrete cutting is used whenever traditional chiseling is not an option – because of noise, dust, vibration or structural risk.',
        items: [
          {
            title: 'Apartment and house renovations',
            description:
              'Removing parts of concrete walls when merging rooms, relocating bathrooms or opening up a kitchen – without damaging neighbouring units.',
          },
          {
            title: 'New openings in reinforced concrete',
            description:
              'Creating openings for doors, windows, lifts and staircases in existing concrete structures, with a controlled support preparation.',
          },
          {
            title: 'Cuts for installations',
            description:
              'Precise channels and passages for HVAC, heating, water and electrical systems through concrete slabs and walls.',
          },
          {
            title: 'Reconstructions and repairs',
            description:
              'Controlled removal of damaged parts of the structure during renovations of older buildings.',
          },
          {
            title: 'Industrial and infrastructure projects',
            description:
              'Cutting of floors, foundations and walls in production facilities, garages and public buildings without halting surrounding processes.',
          },
        ],
      },
      whyPrecise: {
        title: 'Why precise cutting makes the difference',
        intro:
          'With concrete cutting, the difference between a good and a bad approach only shows after the work is done – in statics, deadlines and repair costs.',
        items: [
          {
            title: 'Structural integrity preserved',
            description:
              'Diamond cutting does not transmit impact vibrations to the rest of the structure, so no micro-cracks are created and the load-bearing function of slabs and walls is not compromised.',
          },
          {
            title: 'Controlled, measured execution',
            description:
              'Each cut is planned to the millimeter, based on static analysis and real opening dimensions – no improvised breakthroughs.',
          },
          {
            title: 'Less unnecessary damage',
            description:
              'Clean, straight cuts mean less patching, less plaster work, less repair and a significantly cleaner site for the next contractor.',
          },
          {
            title: 'Safety during renovations',
            description:
              'Work is carried out in a way that protects tenants, furniture and neighbouring spaces – which is especially important in occupied residential buildings.',
          },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your concrete cutting',
        items: [
          {
            title: 'Fast response in Kvarner',
            description:
              'We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk. Urgent jobs are typically addressed within 24–48 hours.',
          },
          {
            title: 'Dust-free work where technically possible',
            description:
              'Water-cooled systems and industrial vacuums allow work in furnished apartments, offices and active commercial spaces.',
          },
          {
            title: 'Professional diamond equipment',
            description:
              'Husqvarna high-frequency wall saws deliver cuts up to 730 mm depth in a single pass, with controlled vibration and minimal noise.',
          },
          {
            title: 'Clean, precise execution',
            description:
              'Straight, rectangular cuts with no further processing – ready for the next contractor without delays and rework.',
          },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro:
          'Our primary service area is Rijeka and its surroundings, with regular coverage across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete cutting in Rijeka',
        items: [
          {
            question: 'Can concrete be cut in a furnished apartment without dust?',
            answer:
              'Yes. Diamond cutting uses water cooling and industrial vacuums, so work in residential spaces is practically dust-free. Furniture can be additionally covered on request.',
          },
          {
            question: 'Will cutting compromise the building statics?',
            answer:
              'Cuts are planned based on static analysis and the actual rebar layout. Diamond cutting does not transmit impact vibrations, which makes it much safer than chiseling in older and multi-storey buildings.',
          },
          {
            question: 'How fast can you come to Rijeka or Opatija?',
            answer:
              'For urgent jobs in Rijeka, Viškovo, Kastav and Opatija, we typically come within 24 to 48 hours. Larger projects are scheduled after an on-site assessment.',
          },
          {
            question: 'How deep can you cut concrete?',
            answer:
              'Our equipment delivers cuts up to approximately 700 mm in a single pass. For thicker elements, we combine cutting and diamond drilling.',
          },
          {
            question: 'How is the price determined?',
            answer:
              'Price depends on concrete thickness, amount of rebar, site accessibility and total cut length. We provide quotes after reviewing the project – assessment is free of charge.',
          },
        ],
      },
      finalCta: {
        title: 'Need concrete cutting in Rijeka or Kvarner?',
        description:
          'Send us a drawing, photo or short description of the job. We respond with a concrete execution proposal and quote.',
      },
    },
    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Concrete Drilling Rijeka',
      meta: {
        title: 'Concrete Drilling Rijeka | Precision Core Drilling – PDC',
        description:
          'Professional concrete core drilling in Rijeka and Kvarner. Holes for installations, range hoods, AC units and ventilation – clean, precise, vibration-free.',
      },
      hero: {
        badge: 'Concrete drilling',
        h1: 'Concrete drilling in Rijeka – clean, precise, no surrounding damage',
        subtitle:
          'Drilling holes in reinforced concrete for installations, ventilation, plumbing, electrical and HVAC systems across Rijeka and the Kvarner region.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'No cracking around the hole',
          'Dust-free in residential spaces',
          'Works in occupied buildings',
        ],
      },
      useCases: {
        title: 'When concrete drilling is needed',
        intro: 'The cleanest way to route installations through a slab or wall without damaging the structure or surrounding spaces.',
        items: [
          { title: 'Range hood and ventilation holes', description: 'Precise holes through reinforced concrete for kitchen hoods, bathroom extractors and ventilation ducts – without breaking tiles and plaster around the hole.' },
          { title: 'AC installations', description: 'Drilling passages for copper piping and condensate lines of split AC systems in apartments and commercial spaces.' },
          { title: 'Plumbing, sewage and heating', description: 'Vertical and horizontal passages through slabs and walls for water, sewage and central heating pipes.' },
          { title: 'Electrical and telecom', description: 'Holes for cables and protective conduits through load-bearing concrete walls without damaging the surrounding structure.' },
          { title: 'Anchors and structural connections', description: 'Precise drilling for chemical and mechanical anchors for brackets, railings, steel structures and prefabricated elements.' },
        ],
      },
      whyPrecise: {
        title: 'Why the drilling method matters more than it seems',
        intro: 'Poor drilling creates problems that only show later – from broken tiles to severed rebar in a load-bearing wall.',
        items: [
          { title: 'No cracking around the hole', description: 'A diamond core drill cuts the hole instead of breaking it. No micro-cracks, no chipped edges, and surrounding tiles and plaster stay intact.' },
          { title: 'Controlled drilling through rebar', description: 'Diamond drilling cuts through rebar cleanly, protecting the surrounding concrete and not compromising wall load-bearing.' },
          { title: 'Exact diameter and position', description: 'The hole ends up exactly where it is needed, at exactly the diameter the installer requires. No enlargement or patching later.' },
          { title: 'Clean site and furniture', description: 'Water cooling and slurry collection make it possible to work in furnished apartments, offices and shops without affecting the space.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your concrete drilling',
        items: [
          { title: 'Fast response in Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – we cover the region regularly, so urgent drilling is usually possible within one to two days.' },
          { title: 'No vibrations, no dust', description: 'Professional diamond core drills with water cooling. Quiet, clean and acceptable even in fully occupied residential buildings.' },
          { title: 'Wide range of diameters', description: 'From smaller profiles to large openings for ventilation systems – vertically, horizontally and at an angle.' },
          { title: 'Expert assessment before execution', description: 'Before drilling we verify the rebar and installation layout so there are no unpleasant surprises during the work.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We provide concrete drilling across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete drilling',
        items: [
          { question: 'Can you drill a hole for a range hood in reinforced concrete?', answer: 'Yes. We specialize in creating passages for kitchen hoods, ventilation and AC units in reinforced concrete – without breaking the tiles and plaster around the hole or damaging the structure.' },
          { question: 'Is your equipment dust-free?', answer: 'Diamond drilling uses water cooling, which eliminates dust during work. For dry systems we use industrial vacuums. In both cases the space remains clean for further work.' },
          { question: 'Can you drill in both non-load-bearing and load-bearing walls?', answer: 'Yes, but for load-bearing walls we first assess the rebar layout and static role of the element to position the hole safely.' },
          { question: 'How fast can you come to site?', answer: 'In Rijeka, Viškovo, Kastav and Opatija we usually come within 24–48 hours. We confirm the exact time after receiving basic information about the job.' },
          { question: 'How much does drilling cost?', answer: 'The price depends on hole diameter, depth and the amount of rebar. Let us know what needs to be drilled and we will send you a quote – assessment is free.' },
        ],
      },
      finalCta: {
        title: 'Need concrete drilling in Rijeka or Kvarner?',
        description: 'Tell us the diameter, depth and location – we respond with a time slot and a price estimate.',
      },
    },
    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Diamond Drilling Rijeka',
      meta: {
        title: 'Diamond Drilling Rijeka | Precision Drilling in Reinforced Concrete – PDC',
        description:
          'Specialized diamond drilling in reinforced concrete in Rijeka and Kvarner – demanding installations and structural passages. Clean, quiet, vibration-free.',
      },
      hero: {
        badge: 'Diamond drilling',
        h1: 'Diamond drilling in Rijeka – for demanding passages in reinforced concrete',
        subtitle:
          'Specialized diamond drilling for designed passages through reinforced concrete, foundations and load-bearing walls. Precise, quiet, with no risk to the structure.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'concreteDrilling',
        trustPoints: ['Clean cuts through rebar', 'Quiet work in occupied buildings', 'Execution per drawings'],
      },
      useCases: {
        title: 'When diamond drilling is used',
        intro: 'Diamond drilling is the answer when a standard drill is not an option – through thick reinforced concrete, under controlled vibration, based on a drawing.',
        items: [
          { title: 'Designed passages through load-bearing walls', description: 'Drilling specified in static design through load-bearing walls, beams and columns – with minimal impact on the structure.' },
          { title: 'Large-diameter installation passages', description: 'Passages for ventilation, drainage, fire protection systems and telecom cables in new construction and reconstruction.' },
          { title: 'Foundations, slabs and basement walls', description: 'Drilling through thick slabs, floor structures and reinforced foundations during repairs and extensions.' },
          { title: 'Angled drilling and tight spaces', description: 'Non-standard drilling – at an angle or in areas with limited access, where specialized equipment is required.' },
          { title: 'Industrial and infrastructure work', description: 'Work in production facilities, underground garages, bridges and other objects where drilling must not interrupt surrounding processes.' },
        ],
      },
      whyPrecise: {
        title: 'Why diamond technique is the right approach for reinforced concrete',
        intro: 'In reinforced concrete, every hole goes through at least several steel bars. How the drill treats the rebar directly affects the element load-bearing capacity.',
        items: [
          { title: 'Clean cuts through rebar', description: 'Diamond core bits cut rebar smoothly, without impacts or jerks. No concrete chipping around the bars, and the element load-bearing capacity remains predictable.' },
          { title: 'Hole per drawings', description: 'Position, diameter and angle follow the static design and construction drawings. Critical when the investor and supervisor require accurate execution documentation.' },
          { title: 'No impact vibrations on the building', description: 'Diamond drilling does not transfer impacts to the surrounding structure, which is essential in older buildings and high-rises.' },
          { title: 'Quiet operation for urban sites', description: 'Noise levels allow execution in residential zones and in buildings where other trades work in parallel.' },
        ],
      },
      benefits: {
        title: 'What you get by hiring PDC for diamond drilling',
        items: [
          { title: 'Equipment for demanding tasks', description: 'Hilti DD 250-E and DD 150-U – professional diamond drilling systems with active torque control, water cooling and stable base mounting.' },
          { title: 'Execution per documentation', description: 'We work to drawings and static analyses. We coordinate with designers and supervision as needed before the job.' },
          { title: 'Fast Rijeka / Kvarner coverage', description: 'We regularly work in Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk – for single jobs and large projects.' },
          { title: 'Controlled, tidy execution', description: 'Water cooling, slurry collection and site cleanup after the job – ready for the next trades.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We perform diamond drilling primarily in Rijeka and surroundings, with regular coverage of the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about diamond drilling',
        items: [
          { question: 'How is diamond drilling different from regular drilling?', answer: 'A diamond core bit cuts concrete and rebar, instead of breaking them by impact. That means a precise hole, no damage to the surroundings, no impact vibrations and a controlled influence on the load-bearing element.' },
          { question: 'Can you work from construction drawings and statics?', answer: 'Yes. We work from drawings, construction details and static analyses. We coordinate with the designer and supervising engineer before drilling when required.' },
          { question: 'Can diamond drilling be used in occupied buildings?', answer: 'Yes. Noise levels and the absence of impact vibrations allow work in residential buildings, offices and commercial spaces without significant disturbance.' },
          { question: 'What depths and diameters can you handle?', answer: 'Our equipment covers a wide range of diameters in reinforced concrete, including large passages for ventilation and infrastructure. Share your project details and we will confirm.' },
          { question: 'How long does it take?', answer: 'Smaller jobs are usually done on the same day. Larger projects are scheduled based on site logistics.' },
        ],
      },
      finalCta: {
        title: 'Diamond drilling per drawings – Rijeka and Kvarner',
        description: 'Send us the project documentation or a description of the job. We respond with an execution proposal, time slot and quote.',
      },
    },
    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Openings in Concrete Rijeka',
      meta: {
        title: 'Concrete Openings Rijeka | Doors, Windows, Passages – PDC',
        description:
          'Creating openings for doors, windows and passages in reinforced concrete in Rijeka and Kvarner. Controlled execution with structural integrity preserved.',
      },
      hero: {
        badge: 'Concrete openings',
        h1: 'Creating openings in concrete – Rijeka, Opatija, Krk and the whole Kvarner',
        subtitle:
          'New openings for doors, windows and passages in reinforced concrete, delivered precisely and with full preservation of structural integrity.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'openingCreation',
        trustPoints: ['Structural integrity preserved', 'Precise edges, no rework', 'Planned execution per drawings'],
      },
      useCases: {
        title: 'When you need an opening in concrete',
        intro: 'Every major renovation eventually faces the same question – how to break through concrete without compromising the building. Typical cases:',
        items: [
          { title: 'New door and window openings', description: 'Creating new openings for entrance and internal doors, French windows and balcony doors in existing concrete walls.' },
          { title: 'Merging rooms', description: 'Widening existing openings or creating new passages when merging kitchen and living room, adding dressing rooms and similar layout changes.' },
          { title: 'Openings for lifts and staircases', description: 'Creating openings in slabs for new lifts, staircases or vertical shafts in residential and commercial buildings.' },
          { title: 'Technical openings and passages', description: 'Openings for ventilation, technical connections between rooms and passages for larger installation systems.' },
          { title: 'Repairs and reconstructions', description: 'Replacing damaged parts of a concrete wall or adding new openings in complex renovations of older buildings.' },
        ],
      },
      whyPrecise: {
        title: 'Why every millimeter matters with openings',
        intro: 'An opening in concrete is not just a hole in a wall – it is an intervention in a load-bearing structure. The execution method directly affects statics and repair costs.',
        items: [
          { title: 'Structural integrity preserved', description: 'Before the work, we analyze the wall role in the load-bearing structure. The opening is made so that load transfer is not compromised, with a proper support above the opening.' },
          { title: 'Clean edges, no rework', description: 'Diamond cutting delivers straight, rectangular opening edges – ready for carpentry installation without extra processing and without large amounts of plaster.' },
          { title: 'Controlled impact on neighbouring spaces', description: 'Cutting without impact vibrations protects neighbouring apartments, tiles, plaster and installations – especially important in occupied buildings.' },
          { title: 'Precise preparation for next trades', description: 'The opening matches drawings exactly, so carpentry and other trades continue without delays.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your openings',
        items: [
          { title: 'Planned, not improvised execution', description: 'The opening is positioned and measured in advance, and the job is coordinated with other contractors to avoid site delays.' },
          { title: 'Precise diamond equipment', description: 'Husqvarna wall sawing equipment and Hilti diamond drilling systems enable openings of any standard size.' },
          { title: 'Clean work in occupied buildings', description: 'Openings can be made in furnished apartments and active commercial spaces without critical dust and noise levels.' },
          { title: 'Availability across Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – we cover the whole region with fast response for urgent jobs.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We create openings in concrete in Rijeka and the whole Kvarner region, from urban neighbourhoods to more remote locations.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete openings',
        items: [
          { question: 'Can I get a new door opening in a load-bearing wall?', answer: 'Yes, but before the work we determine the wall role and prepare a support solution above the opening. We only work on load-bearing walls with adequate static analysis.' },
          { question: 'What does the opening edge look like?', answer: 'Diamond cutting delivers straight, clean edges. No broken concrete and no large amounts of plaster – the opening is ready for carpentry installation with minimal finishing.' },
          { question: 'Does creating an opening compromise the rest of the building?', answer: 'Not with the right approach. We do not use impact techniques, so no vibrations are transferred to the rest of the building, and the opening is positioned to preserve statics.' },
          { question: 'How long does it usually take?', answer: 'A standard door opening is typically made in one working day. Larger openings and slab interventions are scheduled based on project complexity.' },
          { question: 'Can you work while tenants live in the building?', answer: 'Yes. We work with low dust and noise techniques, protecting common areas so that tenants can continue to use their spaces normally.' },
        ],
      },
      finalCta: {
        title: 'Need a new opening in a concrete wall?',
        description: 'Send us a drawing or a photo of the wall – we respond with an execution estimate, schedule and quote.',
      },
    },
    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selective Demolition Rijeka',
      meta: {
        title: 'Selective Demolition Rijeka | Controlled Concrete Removal – PDC',
        description:
          'Selective and controlled concrete demolition in Rijeka and Kvarner. Removing parts of a structure without risk to the rest of the building.',
      },
      hero: {
        badge: 'Selective demolition',
        h1: 'Selective demolition in Rijeka – controlled, safe, minimal collateral damage',
        subtitle:
          'Removing specific parts of a concrete structure without endangering the rest of the building. The right approach for renovations, reconstructions and complex repairs.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'diamondCutting',
        trustPoints: ['Controlled removal, no impact', 'Rest of structure preserved', 'Less waste, less rework'],
      },
      useCases: {
        title: 'When selective demolition is needed',
        intro: 'Selective demolition is the right approach when only part of a structure needs to be removed without damaging the rest of the building.',
        items: [
          { title: 'Removing partition and non-load-bearing walls', description: 'Precise removal of wall parts when merging rooms or reshaping a layout, without damaging neighbouring spaces.' },
          { title: 'Partial slab and floor removal', description: 'Controlled breakthrough of slab parts for new openings, lifts, staircases or repairs of installations below the floor.' },
          { title: 'Repairs of damaged elements', description: 'Removing only the damaged part of a concrete element (beam, column, lintel) while keeping and reintegrating the healthy part of the structure.' },
          { title: 'Renovations in occupied buildings', description: 'Demolition in residential buildings and commercial spaces where tenants or employees must remain operational during the works.' },
          { title: 'Preparation for extensions and reconstructions', description: 'Targeted removal of parts of the existing structure as preparation for new concrete elements, steel structures or new installation systems.' },
        ],
      },
      whyPrecise: {
        title: 'Why controlled demolition saves the project',
        intro: 'Brutal demolition creates more problems than it solves – from compromised statics to unnecessary waste and rework. A controlled approach protects both the building and the budget.',
        items: [
          { title: 'Structural integrity preserved', description: 'Every cut is planned so that loads are not transferred to unintended elements and no cracks are formed in parts of the structure that remain.' },
          { title: 'Controlled, impact-free execution', description: 'A combination of cutting and drilling removes exactly what is needed – no excavator impacts, no uncontrolled breakthroughs, no risky vibrations.' },
          { title: 'Less waste and less repair cost', description: 'Precise removal means less debris, less damage to installations and less additional repair after demolition is finished.' },
          { title: 'Safety for people and surroundings', description: 'Controlled demolition enables work in buildings that remain in use, with minimal disturbance to tenants and staff.' },
        ],
      },
      benefits: {
        title: 'Why investors choose PDC for selective demolition',
        items: [
          { title: 'Experience in demanding conditions', description: 'More than a decade of selective demolition experience in Rijeka and Kvarner – from small renovations to large reconstructions.' },
          { title: 'Combining cutting and drilling', description: 'We use the same equipment as for cutting and diamond drilling, which enables controlled separation of precisely defined parts of the structure.' },
          { title: 'Coordination with other trades', description: 'The job is planned so that other trades on site are not blocked – carpenters, installers and masons can continue their work without unnecessary waiting.' },
          { title: 'Fast response and regional coverage', description: 'We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk, with fast response for urgent repairs and reconstructions.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We perform selective demolition in Rijeka and the whole Kvarner region, in residential and commercial buildings.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about selective demolition',
        items: [
          { question: 'Is selective demolition safe for the rest of the building?', answer: 'Yes, provided it is carried out with controlled techniques and after analysis of the static role of the removed element. That is precisely what differentiates it from traditional demolition.' },
          { question: 'Can you work in a building that is in use?', answer: 'Yes. We use low-noise techniques with no impact vibrations and organize the work to minimize disturbance for neighbouring spaces.' },
          { question: 'Does the service include debris removal?', answer: 'By agreement. The quote can define whether debris removal and waste handling are included in the service or handled by another contractor.' },
          { question: 'Do I need a structural engineer before demolition?', answer: 'For interventions in load-bearing structures – yes. If needed, we can indicate when static analysis is required and align the execution with the designer or supervising engineer.' },
          { question: 'How long does selective demolition take?', answer: 'Depends on size and complexity. Smaller jobs are typically done in one to two days, while larger reconstructions are scheduled in phases.' },
        ],
      },
      finalCta: {
        title: 'Need controlled demolition in Kvarner?',
        description: 'Describe what needs to be removed and by when – we respond with an execution proposal, coordination plan and quote.',
      },
    },
  },
};

// Ordered list used in navigation, sitemap and internal linking.
export const landingPageOrder = [
  'rezanje-betona-rijeka',
  'busenje-betona-rijeka',
  'dijamantno-busenje-rijeka',
  'izrada-otvora-rijeka',
  'selektivno-rusenje-rijeka',
] as const;

export type LandingPageSlug = (typeof landingPageOrder)[number];
