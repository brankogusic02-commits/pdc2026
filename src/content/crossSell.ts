// Each place page shows everything PDC does there: cutting/drilling pages get a
// grinding section, grinding pages get a cutting & drilling section. Every text
// is written for that place, so the two pages of one town do not repeat each other.

type Lang = 'hr' | 'en' | 'de';
type ByLang = Record<Lang, string>;

/** Grinding paragraph on the cutting & drilling page of each place. Key = town slug ('rijeka' for the Rijeka pages). */
export const GRIND_TEASER: Record<string, ByLang> = {
  rijeka: {
    hr: 'Osim rezanja i bušenja, u Rijeci brusimo i poliramo betonske podove: od garaža, skladišta i radionica do stanova i lokala. Brusimo suho, uz industrijski usisavač, pa je rad praktički bez prašine i u useljenom prostoru.',
    en: 'Besides cutting and drilling, in Rijeka we grind and polish concrete floors: from garages, warehouses and workshops to flats and shops. We grind dry with an industrial vacuum, so the work is virtually dust-free even in occupied spaces.',
    de: 'Neben Schneiden und Bohren schleifen und polieren wir in Rijeka Betonböden: von Garagen, Lagern und Werkstätten bis zu Wohnungen und Läden. Wir schleifen trocken mit Industriesauger, nahezu staubfrei auch in bewohnten Räumen.',
  },
  opatija: {
    hr: 'U vilama, apartmanima i hotelima Opatije brušeni beton je dobra zamjena za pločice: nema fuga, lako se čisti i lijepo se slaže s kamenom i starom arhitekturom. Na natkrivenim terasama ostavljamo mat završnu obradu, koja je sigurnija kad je mokro.',
    en: 'In Opatija’s villas, apartments and hotels, ground concrete is a good alternative to tiles: no grout lines, easy to clean, and it sits well with stone and old architecture. On covered terraces we leave a matte finish, which is safer when wet.',
    de: 'In Villen, Apartments und Hotels in Opatija ist geschliffener Beton eine gute Alternative zu Fliesen: keine Fugen, leicht zu reinigen und passend zu Stein und alter Architektur. Auf überdachten Terrassen lassen wir ein mattes Finish, das bei Nässe sicherer ist.',
  },
  krk: {
    hr: 'U kućama za odmor i apartmanima na Krku brušeni beton je praktičan pod: pijesak s plaže nema gdje zapeti, pod se pere vodom, a nakon nekoliko sezona može se ponovno ispolirati. Brusimo i garaže, spremišta i terase uz bazen.',
    en: 'In holiday homes and apartments on Krk, ground concrete is a practical floor: beach sand has nowhere to stick, the floor washes with water, and after a few seasons it can be re-polished. We also grind garages, storerooms and pool terraces.',
    de: 'In Ferienhäusern und Apartments auf Krk ist geschliffener Beton ein praktischer Boden: Strandsand bleibt nirgends hängen, der Boden wird mit Wasser gereinigt und kann nach einigen Saisons nachpoliert werden. Wir schleifen auch Garagen, Abstellräume und Poolterrassen.',
  },
  crikvenica: {
    hr: 'U lokalima, restoranima i apartmanima na crikveničkoj rivijeri brušenje služi za dvije stvari: kao gotov polirani pod ili kao priprema podloge za mikrocement i epoksid. Brusimo suho uz usisavač, pa se može raditi i u već uređenom prostoru.',
    en: 'In shops, restaurants and apartments on the Crikvenica riviera, grinding does two jobs: a finished polished floor, or preparing the base for microcement and epoxy. We grind dry with a vacuum, so it works even in a finished interior.',
    de: 'In Läden, Restaurants und Apartments an der Riviera von Crikvenica dient das Schleifen zwei Zwecken: als fertiger polierter Boden oder als Untergrund für Mikrozement und Epoxid. Wir schleifen trocken mit Sauger, auch in fertig eingerichteten Räumen.',
  },
  viskovo: {
    hr: 'Na novogradnjama u Viškovu brušeni beton može biti gotov pod garaže, podruma ili cijelog prizemlja, bez dodatnih obloga. Novu ploču moguće je brusiti već 5–7 dana nakon lijevanja, a do vas nam treba svega nekoliko minuta.',
    en: 'In new builds in Viškovo, ground concrete can be the finished floor of a garage, basement or whole ground floor, with no extra covering. A new slab can be ground 5–7 days after pouring, and we are only minutes away.',
    de: 'Im Neubau in Viškovo kann geschliffener Beton der fertige Boden von Garage, Keller oder ganzem Erdgeschoss sein, ohne weiteren Belag. Eine neue Platte kann 5–7 Tage nach dem Gießen geschliffen werden, und wir sind nur wenige Minuten entfernt.',
  },
  kastav: {
    hr: 'U kućama u Kastvu brusimo podove garaža, podruma i terasa, a kod preuređenja i stare betonske ploče nakon skidanja pločica. Ploča tada može dobiti novu oblogu ili ostati vidljiva kao brušeni beton.',
    en: 'In Kastav homes we grind garage, basement and terrace floors, and during renovations the old slab once the tiles are off. The slab can then take a new covering or stay visible as ground concrete.',
    de: 'In Häusern in Kastav schleifen wir Böden von Garagen, Kellern und Terrassen und beim Umbau die alte Platte nach dem Entfernen der Fliesen. Sie kann dann einen neuen Belag bekommen oder als geschliffener Beton sichtbar bleiben.',
  },
  'novi-vinodolski': {
    hr: 'Za apartmane uz more brušeni beton je praktičan pod: nema fuga, ne praši se i lako se pere. Brusimo i terase i stepenice, s mat završnom obradom za vanjske površine.',
    en: 'For seaside apartments ground concrete is a practical floor: no grout lines, no dust, easy to wash. We also grind terraces and stairs, with a matte finish outdoors.',
    de: 'Für Ferienwohnungen am Meer ist geschliffener Beton ein praktischer Boden: keine Fugen, kein Staub, leicht zu reinigen. Wir schleifen auch Terrassen und Treppen, außen mit mattem Finish.',
  },
  matulji: {
    hr: 'U Matuljima brusimo podove kuća, garaža i podruma, a kod obnove starih kuća skidamo ljepilo i stare premaze s betonskih ploča. Pod može ostati vidljiv kao brušeni beton ili postati čista podloga za novu oblogu.',
    en: 'In Matulji we grind floors in houses, garages and basements, and when old houses are restored we strip adhesive and old coatings from the slabs. The floor can stay visible as ground concrete or become a clean base for a new covering.',
    de: 'In Matulji schleifen wir Böden in Häusern, Garagen und Kellern und entfernen bei der Sanierung alter Häuser Kleber und alte Beschichtungen von den Platten. Der Boden kann als geschliffener Beton sichtbar bleiben oder sauberer Untergrund für einen neuen Belag werden.',
  },
  kostrena: {
    hr: 'U kućama uz more u Kostreni brušeni beton dobro služi na natkrivenim terasama, u prizemljima i apartmanima: zatvorena površina manje upija vodu i prljavštinu i lako se čisti. Za površine koje mogu biti mokre biramo mat izgled.',
    en: 'In Kostrena’s seaside houses ground concrete works well on covered terraces, ground floors and apartments: the closed surface absorbs less water and dirt and is easy to clean. Where the floor can get wet we choose a matte look.',
    de: 'In den Häusern am Meer in Kostrena bewährt sich geschliffener Beton auf überdachten Terrassen, im Erdgeschoss und in Apartments: Die geschlossene Oberfläche nimmt weniger Wasser und Schmutz auf. Wo es nass werden kann, wählen wir eine matte Optik.',
  },
  bakar: {
    hr: 'U halama, skladištima i radionicama u zoni Kukuljanovo brušeni pod rješava prašinu s betona i olakšava čišćenje, bez premaza koji se ljušti pod viličarima. U kućama u Bakru i okolici brusimo garaže, podrume i terase.',
    en: 'In halls, warehouses and workshops in the Kukuljanovo zone a ground floor ends concrete dust and makes cleaning easier, with no coating to peel under forklifts. In houses in Bakar and around we grind garages, basements and terraces.',
    de: 'In Hallen, Lagern und Werkstätten im Gewerbegebiet Kukuljanovo beendet ein geschliffener Boden den Betonstaub und erleichtert die Reinigung, ohne Beschichtung, die unter Staplern abblättert. In Häusern in Bakar und Umgebung schleifen wir Garagen, Keller und Terrassen.',
  },
  'gorski-kotar': {
    hr: 'U kućama i vikendicama u Gorskom kotaru brušeni beton dobro ide uz podno grijanje: beton dobro provodi i zadržava toplinu, a pod se lako čisti od blata i snijega. Brusimo i garaže, podrume i radionice.',
    en: 'In houses and cottages in Gorski kotar ground concrete suits underfloor heating: concrete conducts and holds heat well, and mud and snow clean off easily. We also grind garages, basements and workshops.',
    de: 'In Häusern und Ferienhäusern im Gorski kotar passt geschliffener Beton gut zur Fußbodenheizung: Beton leitet und speichert Wärme, und Schlamm und Schnee lassen sich leicht entfernen. Wir schleifen auch Garagen, Keller und Werkstätten.',
  },
  istra: {
    hr: 'U istarskim vilama i obnovljenim kamenim kućama brušeni beton se često bira za dnevne boravke, kuhinje i natkrivene terase, jer se lijepo slaže s kamenom i drvom. Dolazimo po dogovoru, za cijeli pod u jednom terminu.',
    en: 'In Istrian villas and restored stone houses, ground concrete is often chosen for living rooms, kitchens and covered terraces, as it goes well with stone and wood. We come by arrangement, for the whole floor in one booking.',
    de: 'In istrischen Villen und sanierten Steinhäusern wird geschliffener Beton oft für Wohnräume, Küchen und überdachte Terrassen gewählt, da er gut zu Stein und Holz passt. Wir kommen nach Vereinbarung, für den ganzen Boden an einem Termin.',
  },
};

/** Cutting & drilling paragraph on the grinding pages. Key = town slug; 'default' for the detailed grinding pages. */
export const CUT_TEASER: Record<string, ByLang> = {
  default: {
    hr: 'Osim brušenja, beton režemo i bušimo: otvore za vrata, prozore i stubišta, rupe za napu, klimu i instalacije. Bez udaraca u konstrukciju i s vodenim hlađenjem.',
    en: 'Besides grinding, we cut and drill concrete: openings for doors, windows and stairs, holes for hoods, air conditioning and services. No impact on the structure, water-cooled.',
    de: 'Neben dem Schleifen schneiden und bohren wir Beton: Öffnungen für Türen, Fenster und Treppen, Bohrungen für Dunstabzug, Klima und Leitungen. Erschütterungsfrei und wassergekühlt.',
  },
  rijeka: {
    hr: 'U Rijeci beton i režemo i bušimo: otvore kod spajanja prostorija u stanovima, rupe za napu i klimu, prolaze za instalacije u zgradama i halama. Dijamantna pila i kruna rade bez udaraca, pa susjedi ne osjete štemanje.',
    en: 'In Rijeka we also cut and drill concrete: openings when joining rooms in flats, holes for hoods and air conditioning, service passages in buildings and halls. Diamond saws and core bits work without impact, so the neighbours feel no hammering.',
    de: 'In Rijeka schneiden und bohren wir auch Beton: Öffnungen beim Verbinden von Räumen, Bohrungen für Dunstabzug und Klima, Durchbrüche in Gebäuden und Hallen. Diamantsäge und Bohrkrone arbeiten ohne Schläge.',
  },
  opatija: {
    hr: 'U Opatiji beton i režemo i bušimo, što je kod starih vila i hotela posebno važno: dijamantna pila i kruna ne udaraju u konstrukciju, pa ne pucaju žbuka i ukrasi na pročelju.',
    en: 'In Opatija we also cut and drill concrete, which matters in old villas and hotels: diamond saws and core bits do not strike the structure, so plaster and facade details stay intact.',
    de: 'In Opatija schneiden und bohren wir auch Beton, was bei alten Villen und Hotels wichtig ist: Diamantsäge und Bohrkrone schlagen nicht auf die Konstruktion, Putz und Fassadenschmuck bleiben heil.',
  },
  krk: {
    hr: 'Na Krku beton i režemo i bušimo: otvore kod pregradnje u apartmane, rupe za klimu u svakoj jedinici i prolaze za instalacije bazena. Kad dolazimo na otok, sve poslove napravimo u jednom dolasku.',
    en: 'On Krk we also cut and drill concrete: openings when converting to apartments, holes for air conditioning in every unit, passages for pool pipework. When we come to the island, we do everything in one visit.',
    de: 'Auf Krk schneiden und bohren wir auch Beton: Öffnungen beim Umbau zu Apartments, Bohrungen für Klimageräte und Durchbrüche für Poolleitungen. Auf der Insel erledigen wir alles bei einem Einsatz.',
  },
  crikvenica: {
    hr: 'U Crikvenici beton i režemo i bušimo: prolaze za nape i ventilaciju u restoranima, otvore za izloge i vrata u lokalima te rupe za klimu u apartmanima, najčešće između dvije sezone.',
    en: 'In Crikvenica we also cut and drill concrete: openings for hoods and ventilation in restaurants, shop windows and doors, and holes for air conditioning in apartments, usually between seasons.',
    de: 'In Crikvenica schneiden und bohren wir auch Beton: Durchbrüche für Dunstabzug und Lüftung in Restaurants, Öffnungen für Schaufenster und Türen und Bohrungen für Klimageräte, meist zwischen den Saisons.',
  },
  viskovo: {
    hr: 'U Viškovu beton i režemo i bušimo, najčešće na novogradnjama i dogradnjama: naknadne prolaze za instalacije kroz ploče i nove ili proširene otvore za vrata i prozore.',
    en: 'In Viškovo we also cut and drill concrete, mostly on new builds and extensions: late service holes through slabs and new or widened door and window openings.',
    de: 'In Viškovo schneiden und bohren wir auch Beton, meist im Neubau und bei Anbauten: nachträgliche Durchbrüche durch Decken und neue oder erweiterte Tür- und Fensteröffnungen.',
  },
  kastav: {
    hr: 'U Kastvu beton i režemo i bušimo: u staroj jezgri bez udaraca u kameni zid, a u novim naseljima otvore za vrata i prozore te rupe za klimu, napu i odvode.',
    en: 'In Kastav we also cut and drill concrete: in the old core without blows to stone walls, and in newer neighbourhoods door and window openings and holes for air conditioning, hoods and drains.',
    de: 'In Kastav schneiden und bohren wir auch Beton: im alten Ortskern ohne Schläge ins Mauerwerk, in den neuen Wohngebieten Tür- und Fensteröffnungen und Bohrungen für Klima, Dunstabzug und Abflüsse.',
  },
  'novi-vinodolski': {
    hr: 'U Novom Vinodolskom beton i režemo i bušimo: otvore između apartmana, balkonska vrata, rupe za klimu u svakoj sobi i rezanje betonskih ploča terasa i nadstrešnica.',
    en: 'In Novi Vinodolski we also cut and drill concrete: openings between apartments, balcony doors, holes for air conditioning in every room, and cutting terrace and canopy slabs.',
    de: 'In Novi Vinodolski schneiden und bohren wir auch Beton: Öffnungen zwischen Apartments, Balkontüren, Bohrungen für Klimageräte und das Schneiden von Terrassen- und Vordachplatten.',
  },
};
