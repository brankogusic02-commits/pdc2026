// Translations for Croatian (HR), English (EN) and German (DE)
export type Language = 'hr' | 'en' | 'de';

export const translations = {
    hr: {
        // Header & Navigation
        nav: {
            services: 'Usluge',
            about: 'O nama',
            contact: 'Kontakt',
            partners: 'Partneri',
            gallery: 'Galerija',
        },

        // Hero Section
        hero: {
            badge: 'Profesionalna dijamantna tehnika',
            title: 'Dijamantno rezanje, brušenje i bušenje betona',
            description: 'Čisti, kontrolirani rezovi, brušenje i bušenje armiranog betona — bez udarnih vibracija i bez nepotrebne štete. Brz izlazak na teren u Rijeci i cijelom Kvarneru.',
            cta: 'Zatražite ponudu',
            secondary: 'Naše usluge',
            certified: 'Certificirani profesionalci',
            standards: 'Vodeći standardi u industriji',
        },

        // Services Section
        services: {
            title: 'Naše Usluge',
            subtitle: 'Sveobuhvatna rješenja dijamantnog rezanja, bušenja te brušenja i poliranja betona prilagođena vašim građevinskim potrebama. Pružamo profesionalne usluge u Rijeci, Primorsko-goranskoj županiji i cijeloj Hrvatskoj.',
            learnMore: 'Saznajte više o usluzi',
            viewLandingPage: 'Pogledajte specijaliziranu stranicu',
            landingPageSlugs: {
                'diamond-cutting': 'rezanje-betona-rijeka',
                'concrete-drilling': 'busenje-betona-rijeka',
                'opening-creation': 'izrada-otvora-rijeka',
                'concrete-grinding': 'brusenje-i-poliranje-betona-rijeka',
            },
            items: [
                {
                    id: 'diamond-cutting',
                    title: 'Dijamantno Zidno Piljenje',
                    description: 'Profesionalno dijamantno rezanje betona i armiranog betona pomoću najsuvremenije dijamantne tehnologije. Naše usluge zidnog piljenja garantiraju čiste, precizne rezove bez vibracija i oštećenja okolne strukture. Idealno rješenje za renovacije, adaptacije stanova, rušenje zidova i sve vrste građevinskih radova u Rijeci i okolici.',
                    features: [
                        'Rezanje betonskih zidova i podova do 700mm dubine',
                        'Precizno dijamantno piljenje bez vibracija',
                        'Nema oštećenja postojeće strukture objekta',
                        'Savršeno za renovacije, adaptacije i rekonstrukcije',
                        'Minimalna prašina i buka - idealno za stambene objekte',
                        'Brza i efikasna realizacija projekta',
                        'Certificirana oprema i obučeni operateri'
                    ]
                },
                {
                    id: 'concrete-drilling',
                    title: 'Dijamantno Bušenje',
                    description: 'Profesionalno dijamantno bušenje rupa u armiranom betonu, cigli i kamenu. Koristimo dijamantne krune za precizno bušenje rupa različitih promjera za instalacije ventilacije, klima uređaja, elektrike, vodovoda i kanalizacije. Naša usluga bušenja betona dostupna je u Rijeci, Opatiji, Krku i cijeloj Primorsko-goranskoj županiji.',
                    features: [
                        'Bušenje rupa promjera od 32mm do 202mm',
                        'Vertikalno i horizontalno dijamantno bušenje',
                        'Bušenje u armiranom betonu, cigli i kamenu',
                        'Idealno za instalacije klime, ventilacije i vodovoda',
                        'Minimalna prašina i buka tijekom radova',
                        'Precizne i čiste rupe bez pucanja materijala',
                        'Mogućnost bušenja pod kutom'
                    ]
                },
                {
                    id: 'opening-creation',
                    title: 'Izrada Otvora',
                    description: 'Stručna izrada otvora za prozore, vrata, prolaze i instalacije u betonskim i armiranobetonskim konstrukcijama. Koristimo kombinaciju dijamantnog rezanja i bušenja za preciznu izradu otvora bilo koje veličine. Naši stručnjaci analiziraju strukturalni integritet prije početka radova za maksimalnu sigurnost.',
                    features: [
                        'Izrada otvora za prozore i vrata svih dimenzija',
                        'Laserski precizna mjerenja i označavanje',
                        'Analiza strukturalnog integriteta konstrukcije',
                        'Otvori za ventilacijske kanale i instalacije',
                        'Čisti završni rezovi bez dodatne obrade',
                        'Sveobuhvatni sigurnosni protokoli',
                        'Savjetovanje o optimalnom rješenju za vaš projekt'
                    ]
                },
                {
                    id: 'concrete-grinding',
                    title: 'Brušenje i Poliranje Betona',
                    description: 'Profesionalno strojno brušenje i poliranje betonskih podova za stanove, garaže, poslovne i industrijske prostore. Radimo Husqvarna PG 5 planetarnom brusilicom uz industrijski usisavač, pa brušenje izvodimo potpuno bez prašine – idealno za useljene prostore. Pripremamo podlogu za epoksid, mikrocement i druge obloge ili poliramo beton do visokog sjaja u Rijeci i cijelom Kvarneru.',
                    features: [
                        'Strojno brušenje i poliranje betonskih podova',
                        'Rad potpuno bez prašine (Husqvarna PG 5 + industrijski usisavač)',
                        'Priprema podloge za epoksid, mikrocement i obloge',
                        'Uklanjanje starih premaza, ljepila i boje',
                        'Izravnavanje neravnina i visokih točaka',
                        'Polirani beton od mat do visokog sjaja',
                        'Otporni industrijski podovi za garaže i skladišta'
                    ]
                }
            ]
        },

        // Contact Section
        contact: {
            title: 'Kontaktirajte Nas',
            subtitle: 'Spremni za početak projekta? Kontaktirajte nas već danas za besplatnu konzultaciju.',
            phone: 'Telefon',
            callUs: 'Nazovite nas →',
            email: 'Email',
            sendMessage: 'Pošaljite poruku →',
            location: 'Lokacija',
        },

        // FAQ Section
        faq: {
            title: 'Često Postavljana Pitanja',
            subtitle: 'Sve što trebate znati o našim uslugama',
            items: [
                {
                    question: 'Koja područja pokrivate?',
                    answer: 'Pokrivamo Rijeku, Opatiju, Crikvenicu, Krk, Gorski kotar i cijelu Primorsko-goransku županiju. Za veće projekte radimo na području cijele Hrvatske.'
                },
                {
                    question: 'Bušite li rupe za napu u armiranom betonu?',
                    answer: 'Da, specijalizirani smo za precizno dijamantno bušenje rupa za kuhinjske nape, ventilaciju i klima uređaje u armiranom betonu, bez vibracija i oštećenja okolne strukture.'
                },
                {
                    question: 'Možete li rezati beton bez prašine u namještenom stanu?',
                    answer: 'Naravno. Koristimo vrhunske sustave s vodenim hlađenjem i industrijskim usisavačima koji osiguravaju rad bez prašine, što je idealno za adaptacije već namještenih stanova.'
                },
                {
                    question: 'Koja je cijena bušenja po centimetru?',
                    answer: 'Cijena dijamantnog bušenja ovisi o promjeru rupe, dubini i čvrstoći materijala (npr. količini armature). Kontaktirajte nas za besplatnu procjenu i točan izračun.'
                },
                {
                    question: 'Koliko obično traje projekt?',
                    answer: 'Trajanje projekta ovisi o složenosti. Manji projekti obično se završavaju u 1-2 radna dana, dok veći građevinski projekti mogu trajati nekoliko tjedana. Detaljne rokove dajemo tijekom konzultacija.'
                },
                {
                    question: 'Koja je minimalna veličina projekta koju prihvaćate?',
                    answer: 'Prihvaćamo projekte svih veličina, od malih preciznih rezova do velikih građevinskih projekata. Minimalne cijene usluga variraju ovisno o vrsti posla.'
                },
                {
                    question: 'Kako se određuje cijena?',
                    answer: 'Cijena se temelji na nekoliko faktora: dubina rezanja, širina otvora, pristupačnost gradilišta i ukupni opseg projekta. Pružamo besplatne ponude nakon procjene na licu mjesta.'
                },
                {
                    question: 'Koju opremu koristite?',
                    answer: 'Koristimo najsuvremeniju dijamantnu tehnologiju rezanja i profesionalnu opremu kako bismo osigurali preciznost, učinkovitost i minimalno ometanje postojećih struktura.'
                }
            ]
        },

        // Partners Section
        partners: {
            title: 'Naši Partneri i Oprema',
            subtitle: 'Koristimo samo najbolju profesionalnu opremu renomiranih svjetskih proizvođača kako bismo osigurali vrhunsku kvalitetu i pouzdanost.',
            items: {
                husqvarna: {
                    title: 'Husqvarna Construction',
                    description: 'Husqvarna Construction je svjetski lider u proizvodnji profesionalne opreme za dijamantno rezanje i bušenje betona. Više od 330 godina iskustva u izradi alata čini Husqvarnu sinonimom za pouzdanost, inovaciju i vrhunsku kvalitetu. U PDC-u ponosno koristimo Husqvarna opremu jer znamo da svaki rez mora biti precizan, a svaki projekt izveden bez kompromisa.',
                    equipment: {
                        title: 'Naša Husqvarna oprema',
                        main: 'Husqvarna WS 482 HF – Profesionalna zidna pila',
                        mainDescription: 'Husqvarna WS 482 HF je vrhunska zidna pila visoke frekvencije, dizajnirana za najtežze zadatke dijamantnog rezanja. Ova pila omogućuje rezanje armiranog betona, kamena i cigle s izuzetnom preciznošću i minimalnim vibracijama. Idealna je za izradu velikih otvora za vrata, prozore, ventilacijske kanale i konstrukcijske prolaze.',
                        accessories: [
                            'Tračna vodilica za precizno vođenje pile',
                            'Dijamantni segmentirani rezni diskovi različitih promjera',
                            'Sustav za hlađenje vodom koji eliminira prašinu',
                            'Napajanje visokom frekvencijom za maksimalnu snagu'
                        ]
                    },
                    features: [
                        'Prime™ tehnologija visoke frekvencije za 30% veću snagu',
                        'Ergonomski dizajn s niskom razinom vibracija za sigurniji rad',
                        'Mogućnost rezanja do 730mm dubine u jednom prolazu',
                        'Električni pogon – bez ispušnih plinova, idealno za zatvorene prostore',
                        'Modularni sustav za brzu prilagodbu različitim uvjetima rada'
                    ],
                    image: '/images/partners/husqvarna-ws482hf.jpg'
                },
                atlasCopco: {
                    title: 'Atlas Copco',
                    description: 'Atlas Copco je globalni lider u proizvodnji industrijske opreme, kompresora i generatora. Osnovana 1873. godine u Stockholmu, tvrtka je poznata po svojoj predanosti inovacijama i održivosti. U PDC-u oslanjamo se na Atlas Copco opremu jer nam pruža pouzdanu energiju na svakom gradilištu – bilo da radimo u urbanim sredinama ili na udaljenim lokacijama bez pristupa električnoj mreži.',
                    equipment: {
                        title: 'Naša Atlas Copco oprema',
                        main: 'Atlas Copco QES 40 – Tihi dizel agregat',
                        mainDescription: 'Atlas Copco QES 40 je kompaktni, tihi dizel generator snage 40 kVA, dizajniran za profesionalnu primjenu na gradilištima. Ovaj generator napaja sve naše električne alate kada nema pristupa gradskoj mreži. Iznimno tih rad (samo 67 dB na 7m) čini ga idealnim za rad u urbanim sredinama, blizu stambenih objekata i noćne radove.',
                        accessories: [
                            'Automatska regulacija napona za stabilan rad alata',
                            'Veliki spremnik goriva za dugotrajni rad bez prekida',
                            'Kompaktne dimenzije za jednostavan transport',
                            'Niski troškovi održavanja i visoka pouzdanost'
                        ]
                    },
                    features: [
                        'Izlazna snaga 40 kVA – dovoljna za napajanje više alata istovremeno',
                        'Razina buke samo 67 dB – idealno za urbane sredine',
                        'Ekonomičan dizel motor s niskom potrošnjom goriva',
                        'Robustan dizajn za najteže uvjete na gradilištu',
                        'Jednostavno rukovanje i održavanje'
                    ],
                    image: '/images/partners/atlas-copco-qes40.jpg'
                },
                hilti: {
                    title: 'Hilti',
                    description: 'Hilti je sinonim za vrhunsku kvalitetu i inovacije u građevinskoj industriji. Od svog osnutka 1941. godine u Liechtensteinu, Hilti je postavio standarde za profesionalne alate i sustave pričvršćivanja. U PDC-u koristimo Hilti sustave za dijamantno bušenje jer zahtijevamo apsolutnu preciznost, pouzdanost i sigurnost pri svakom bušenju.',
                    equipment: {
                        title: 'Naša Hilti oprema',
                        main: 'Hilti DD 250-E i DD 150-U – Sustavi za dijamantno bušenje',
                        mainDescription: 'Hilti DD 250-E je naš glavni alat za bušenje velikih promjera u armiranom betonu. S mogućnošću bušenja rupa do 500mm promjera, ova mašina je idealna za instalacije ventilacijskih sustava, kanalizacije i velikih prolaza. Hilti DD 150-U koristimo za manje promjere i rad na uskim lokacijama, gdje je potrebna izuzetna preciznost i manevarski prostor.',
                        accessories: [
                            'Dijamantne krune promjera od 8mm do 500mm',
                            'DD-WC vodeno hlađenje s filterom za recirkulaciju',
                            'Vakuumske postolje za sigurno pričvršćivanje bez bušenja',
                            'Sustav za skupljanje vode i mulja za čisto radno mjesto'
                        ]
                    },
                    features: [
                        'Aktivna kontrola okretnog momenta (ATC) za zaštitu operatera',
                        'Bušenje pod kutom za specijalne instalacije',
                        'Integrirana dijagnostika alata za preventivno održavanje',
                        'Kompatibilnost s Hilti ON!Track sustavom praćenja opreme',
                        'Ergonomski dizajn za smanjenje zamora pri duljem radu'
                    ],
                    image: '/images/partners/hilti-jaibot.jpg'
                },
                habitatGlass: {
                    hero: {
                        title: 'Sinergija betona i stakla: PDC & Habitat Glass',
                        subtitle: 'Spoj 35 godina stručnosti u arhitektonskom staklu i vrhunske tehnologije rezanja betona.'
                    },
                    intro: [
                        'Partnerstvo između PDC-a i Habitat Glass-a donosi besprijekoran spoj inženjerske preciznosti i estetskog savršenstva. Dok PDC osigurava savršeno pripremljene otvore u armiranom betonu koristeći najnaprednije tehnike dijamantnog rezanja, Habitat Glass preuzima kormilo s vrhunskom ugradnjom staklenih sustava.',
                        'Naš zajednički rad rezultira rješenjima po principu "ključ u ruke" koja štede vrijeme i garantiraju vrhunsku kvalitetu. Habitat Glass u svaki projekt unosi švicarsku preciznost, od luksuznih stambenih objekata do kompleksnih komercijalnih fasada, osiguravajući da vizija arhitekta postane besprijekorna stvarnost.'
                    ],
                    services: [
                        'Samostojeće staklene ograde bez okvira (minimalistički dizajn)',
                        'Spider fasadni sustavi s točkastim fiksiranjem',
                        'Luksuzni interijeri s elementima mramora i stakla',
                        'Aluminijski sustavi visokih performansi s termičkim mostom (Termika)'
                    ],
                    portfolioTitle: 'Odabrani Međunarodni Projekti',
                    portfolio: [
                        { project: '785 Columbus Avenue', location: 'New York (SAD)' },
                        { project: 'Alto Vetro & AIB Bank', location: 'Dublin (Irska)' },
                        { project: 'Illum Rooftop', location: 'Kopenhagen (Danska)' },
                        { project: 'Hauptbahnhof SBB', location: 'Bern (Švicarska)' },
                        { project: 'Lidl Logistics Center', location: 'Sévaz (Švicarska)' }
                    ],
                    cta: 'Zatražite jedinstvenu ponudu za pripremu i ugradnju.'
                }
            }
        },

        // About Us Section
        aboutUs: {
            title: 'O nama',
            intro: [
                'PDC je specijalizirana građevinska tvrtka posvećena vrhunskoj izvedbi dijamantnog rezanja i bušenja betona. Naš fokus je jasan: pružiti maksimalnu preciznost uz minimalan utjecaj na statiku i okolinu objekta.',
                'Bilo da se radi o manjim adaptacijama u privatnim stanovima ili velikim infrastrukturnim projektima, pristupamo svakom zadatku s istom razinom profesionalnosti. Razumijemo da građevinski zahvati mogu biti stresni, stoga koristimo tehnologije koje omogućuju rad bez pretjerane buke, prašine i opasnih vibracija koje bi mogle oštetiti konstrukciju.'
            ],
            expertiseTitle: 'Naša stručnost i iskustvo',
            expertiseText: 'Iza nas stoji više od 15 godina iskustva u industriji dijamantne tehnike. Tijekom tog vremena susreli smo se s najzahtjevnijim izazovima na terenu – od preciznog rezanja otvora za dizala i stepeništa, do bušenja armiranog betona za složene instalacijske sustave. Naše dugogodišnje iskustvo jamstvo je da ćemo pronaći rješenje i za najkompliciranije situacije na gradilištu.',
            whyChooseTitle: 'Zašto investitori i voditelji projekata biraju PDC?',
            reasons: [
                {
                    title: 'Vrhunska tehnologija i oprema',
                    description: 'Ne pristajemo na kompromise kada je u pitanju alat. Koristimo isključivo najkvalitetniju opremu renomiranih svjetskih proizvođača (poput Hilti, Husqvarna, Tyrolit). To nam omogućuje bržu izvedbu, milimetarsku preciznost rezova i čišće gradilište nakon završenog posla.'
                },
                {
                    title: 'Sigurnost i očuvanje statike objekta',
                    description: 'Sigurnost na radu naš je apsolutni prioritet. Naši strogi sigurnosni protokoli štite ne samo naše djelatnike, već i vašu imovinu. Za razliku od klasičnog štemanja, dijamantno rezanje ne prenosi vibracije na ostatak konstrukcije, čime se čuva statička stabilnost zgrade – ključan faktor pri renovacijama starijih objekata i novogradnji.'
                },
                {
                    title: 'Certificirani stručni tim',
                    description: 'Strojevi su moćni samo onoliko koliko su vješti ljudi koji njima upravljaju. Naš tim čine certificirani profesionalci koji redovito prolaze edukacije o novim tehnikama rezanja i sigurnosnim standardima. Od prvog izvida lokacije do završnog čišćenja, naši operateri su efikasni, uredni i stručni.'
                }
            ],
            missionTitle: 'Naša misija',
            missionText: 'Cilj nam je ostati prvi izbor za dijamantnu tehniku u regiji, kontinuirano ulažući u ljude i tehnologiju. Vjerujemo da je kvalitetno odrađen posao najbolja reklama, a tisuće uspješno izrezanih metara betona govore u naše ime.'
        },

        // Trust / positioning strip shown on the homepage
        trust: {
            title: 'Zašto investitori i izvođači u Kvarneru biraju PDC',
            subtitle: 'Precizne intervencije u betonu koje ne ostavljaju nepotrebnu štetu iza sebe.',
            items: [
                {
                    title: 'Očuvanje statičkog integriteta',
                    description: 'Radimo bez udarnih vibracija, pa se ne narušava nosivost okolnih elemenata konstrukcije.',
                },
                {
                    title: 'Kontrolirana izvedba',
                    description: 'Svaki rez i bušenje planiraju se prema projektu i stvarnim dimenzijama, bez improvizacije na gradilištu.',
                },
                {
                    title: 'Rad bez prašine i vibracija',
                    description: 'Tamo gdje je tehnički moguće, koristimo vodeno hlađenje i usisavanje, idealno za namještene i aktivne prostore.',
                },
                {
                    title: 'Brz izlazak na teren',
                    description: 'Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk – hitne intervencije najčešće u roku od 24–48 sati.',
                },
                {
                    title: 'Manje nepotrebne štete',
                    description: 'Čisti, ravni rezovi znače manje popravaka, manje žbuke i uredniji nastavak radova za ostale izvođače.',
                },
                {
                    title: 'Čista i sigurna izvedba',
                    description: 'Radimo uz stroge sigurnosne protokole i uredno gradilište nakon završetka zahvata.',
                },
            ],
        },

        // Footer
        footer: {
            rights: 'Sva prava pridržana.',
        }
    },

    en: {
        // Header & Navigation
        nav: {
            services: 'Services',
            about: 'About',
            contact: 'Contact',
            partners: 'Partners',
            gallery: 'Gallery',
        },

        // Hero Section
        hero: {
            badge: 'Professional Diamond Techniques',
            title: 'Diamond cutting, grinding & drilling of concrete',
            description: 'Clean, controlled cutting, grinding and drilling of reinforced concrete — no impact vibration, no unnecessary damage. Fast on-site response across Rijeka and the Kvarner region.',
            cta: 'Get a Quote',
            secondary: 'Our Services',
            certified: 'Certified Professionals',
            standards: 'Industry Leading Standards',
        },

        // Services Section
        services: {
            title: 'Our Services',
            subtitle: 'Comprehensive diamond cutting, concrete drilling, grinding and polishing solutions tailored to your construction needs. Professional services available in Rijeka, Primorje-Gorski Kotar County, and throughout Croatia.',
            learnMore: 'Learn more about this service',
            viewLandingPage: 'View the dedicated page',
            landingPageSlugs: {
                'diamond-cutting': 'rezanje-betona-rijeka',
                'concrete-drilling': 'busenje-betona-rijeka',
                'opening-creation': 'izrada-otvora-rijeka',
                'concrete-grinding': 'brusenje-i-poliranje-betona-rijeka',
            },
            items: [
                {
                    id: 'diamond-cutting',
                    title: 'Diamond Wall Sawing',
                    description: 'Professional diamond concrete cutting and reinforced concrete sawing using state-of-the-art diamond blade technology. Our wall sawing services deliver clean, precise cuts without vibration or damage to surrounding structures. The ideal solution for renovations, apartment adaptations, wall demolition, and all types of construction work in Rijeka and surrounding areas.',
                    features: [
                        'Concrete wall and floor cutting up to 700mm depth',
                        'Precision diamond sawing without vibrations',
                        'No damage to existing building structure',
                        'Perfect for renovations, adaptations, and reconstructions',
                        'Minimal dust and noise - ideal for residential buildings',
                        'Fast and efficient project completion',
                        'Certified equipment and trained operators'
                    ]
                },
                {
                    id: 'concrete-drilling',
                    title: 'Core Drilling',
                    description: 'Professional diamond core drilling in reinforced concrete, brick, and stone. We use diamond core bits for precise hole drilling of various diameters for HVAC installations, air conditioning, electrical, plumbing, and sewage systems. Our concrete drilling service is available in Rijeka, Opatija, Krk, and throughout Primorje-Gorski Kotar County.',
                    features: [
                        'Hole drilling from 32mm to 202mm diameter',
                        'Vertical and horizontal diamond drilling',
                        'Drilling in reinforced concrete, brick, and stone',
                        'Ideal for HVAC, ventilation, and plumbing installations',
                        'Minimal dust and noise during work',
                        'Precise and clean holes without material cracking',
                        'Angle drilling capability'
                    ]
                },
                {
                    id: 'opening-creation',
                    title: 'Opening Creation',
                    description: 'Expert creation of openings for windows, doors, passageways, and installations in concrete and reinforced concrete structures. We use a combination of diamond cutting and drilling for precise opening creation of any size. Our specialists analyze structural integrity before starting work for maximum safety.',
                    features: [
                        'Window and door opening creation of all dimensions',
                        'Laser-precise measurements and marking',
                        'Structural integrity analysis of construction',
                        'Openings for ventilation ducts and installations',
                        'Clean finishing cuts without additional processing',
                        'Comprehensive safety protocols',
                        'Consultation on optimal solution for your project'
                    ]
                },
                {
                    id: 'concrete-grinding',
                    title: 'Concrete Grinding & Polishing',
                    description: 'Professional machine grinding and polishing of concrete floors for apartments, garages, commercial and industrial spaces. We use a Husqvarna PG 5 planetary grinder with an industrial vacuum, so grinding is completely dust-free – ideal for occupied spaces. We prepare the base for epoxy, microcement and other coatings, or polish concrete to a high gloss in Rijeka and across the Kvarner region.',
                    features: [
                        'Machine grinding and polishing of concrete floors',
                        'Completely dust-free (Husqvarna PG 5 + industrial vacuum)',
                        'Surface preparation for epoxy, microcement and coatings',
                        'Removal of old coatings, adhesives and paint',
                        'Levelling of high spots and unevenness',
                        'Polished concrete from matte to high gloss',
                        'Hard-wearing industrial floors for garages and warehouses'
                    ]
                }
            ]
        },

        // Contact Section
        contact: {
            title: 'Get In Touch',
            subtitle: 'Ready to start your project? Contact us today for a free consultation.',
            phone: 'Phone',
            callUs: 'Call us now →',
            email: 'Email',
            sendMessage: 'Send a message →',
            location: 'Location',
        },

        // FAQ Section
        faq: {
            title: 'Frequently Asked Questions',
            subtitle: 'Everything you need to know about our services',
            items: [
                {
                    question: 'What areas do you service?',
                    answer: 'We cover Rijeka, Opatija, Crikvenica, Krk, Gorski kotar, and the entire Primorje-Gorski Kotar County. For larger projects, we operate throughout Croatia.'
                },
                {
                    question: 'Do you drill holes for kitchen hoods in reinforced concrete?',
                    answer: 'Yes, we specialize in precision diamond core drilling for range hoods, ventilation, and air conditioning in reinforced concrete, without vibrations or damage to surrounding structures.'
                },
                {
                    question: 'Can you cut concrete without dust in a furnished apartment?',
                    answer: 'Absolutely. We use high-end water-cooled systems and industrial vacuums that ensure dust-free operations, making it ideal for renovations of already furnished apartments.'
                },
                {
                    question: 'What is the price of drilling per centimeter?',
                    answer: 'The price for diamond drilling depends on the hole diameter, depth, and material hardness (e.g., amount of rebar). Contact us for a free assessment and accurate quote.'
                },
                {
                    question: 'How long does a typical project take?',
                    answer: 'Project duration depends on complexity. Smaller projects typically complete within 1-2 business days, while larger construction projects may take several weeks. We provide detailed timelines during consultation.'
                },
                {
                    question: 'What is the minimum project size you accept?',
                    answer: 'We accept projects of all sizes, from small precision cuts to large-scale construction projects. Minimum service pricing varies based on the type of work required.'
                },
                {
                    question: 'How is pricing determined?',
                    answer: 'Pricing is based on several factors: cutting depth, opening width, site accessibility, and overall project scope. We provide free quotes after an on-site assessment.'
                },
                {
                    question: 'What equipment do you use?',
                    answer: 'We use state-of-the-art diamond cutting technology and professional-grade equipment to ensure precision, efficiency, and minimal disturbance to existing structures.'
                }
            ]
        },

        // Partners Section
        partners: {
            title: 'Our Partners & Equipment',
            subtitle: 'We use only the best professional equipment from world-renowned manufacturers to ensure top quality and reliability.',
            items: {
                husqvarna: {
                    title: 'Husqvarna Construction',
                    description: 'Husqvarna Construction is a world leader in professional diamond cutting and concrete drilling equipment. With over 330 years of tool-making expertise, Husqvarna is synonymous with reliability, innovation, and top-tier quality. At PDC, we proudly use Husqvarna equipment because we know every cut must be precise, and every project executed without compromise.',
                    equipment: {
                        title: 'Our Husqvarna Equipment',
                        main: 'Husqvarna WS 482 HF – Professional Wall Saw',
                        mainDescription: 'The Husqvarna WS 482 HF is a premium high-frequency wall saw designed for the toughest diamond cutting tasks. This saw enables cutting of reinforced concrete, stone, and brick with exceptional precision and minimal vibration. It is ideal for creating large openings for doors, windows, ventilation ducts, and structural passages.',
                        accessories: [
                            'Track guide system for precise saw guidance',
                            'Diamond segmented cutting blades of various diameters',
                            'Water cooling system that eliminates dust',
                            'High-frequency power supply for maximum power'
                        ]
                    },
                    features: [
                        'Prime™ high-frequency technology for 30% more power',
                        'Ergonomic design with low vibration levels for safer operation',
                        'Capable of cutting up to 730mm depth in a single pass',
                        'Electric drive – no exhaust fumes, ideal for enclosed spaces',
                        'Modular system for quick adaptation to different working conditions'
                    ],
                    image: '/images/partners/husqvarna-ws482hf.jpg'
                },
                atlasCopco: {
                    title: 'Atlas Copco',
                    description: 'Atlas Copco is a global leader in industrial equipment, compressors, and generators. Founded in 1873 in Stockholm, the company is known for its commitment to innovation and sustainability. At PDC, we rely on Atlas Copco equipment because it provides reliable power on every construction site – whether we work in urban areas or remote locations without access to the electrical grid.',
                    equipment: {
                        title: 'Our Atlas Copco Equipment',
                        main: 'Atlas Copco QES 40 – Silent Diesel Generator',
                        mainDescription: 'The Atlas Copco QES 40 is a compact, silent diesel generator with 40 kVA output, designed for professional use on construction sites. This generator powers all our electric tools when there is no access to the city grid. The extremely quiet operation (only 67 dB at 7m) makes it ideal for work in urban areas, near residential buildings, and night shifts.',
                        accessories: [
                            'Automatic voltage regulation for stable tool operation',
                            'Large fuel tank for extended operation without interruption',
                            'Compact dimensions for easy transport',
                            'Low maintenance costs and high reliability'
                        ]
                    },
                    features: [
                        'Output power of 40 kVA – sufficient to power multiple tools simultaneously',
                        'Noise level of only 67 dB – ideal for urban environments',
                        'Economical diesel engine with low fuel consumption',
                        'Robust design for the toughest construction site conditions',
                        'Easy operation and maintenance'
                    ],
                    image: '/images/partners/atlas-copco-qes40.jpg'
                },
                hilti: {
                    title: 'Hilti',
                    description: 'Hilti is synonymous with superior quality and innovation in the construction industry. Since its founding in 1941 in Liechtenstein, Hilti has set the standards for professional tools and fastening systems. At PDC, we use Hilti diamond drilling systems because we demand absolute precision, reliability, and safety with every drill.',
                    equipment: {
                        title: 'Our Hilti Equipment',
                        main: 'Hilti DD 250-E and DD 150-U – Diamond Drilling Systems',
                        mainDescription: 'The Hilti DD 250-E is our primary tool for drilling large diameters in reinforced concrete. With the ability to drill holes up to 500mm in diameter, this machine is ideal for installing ventilation systems, sewage, and large passages. We use the Hilti DD 150-U for smaller diameters and work in tight locations where exceptional precision and maneuverability are needed.',
                        accessories: [
                            'Diamond core bits from 8mm to 500mm diameter',
                            'DD-WC water cooling with recirculation filter',
                            'Vacuum base plates for secure mounting without drilling',
                            'Water and slurry collection system for a clean workspace'
                        ]
                    },
                    features: [
                        'Active Torque Control (ATC) for operator protection',
                        'Angle drilling for special installations',
                        'Integrated tool diagnostics for preventive maintenance',
                        'Compatibility with Hilti ON!Track equipment tracking system',
                        'Ergonomic design to reduce fatigue during extended work'
                    ],
                    image: '/images/partners/hilti-jaibot.jpg'
                },
                habitatGlass: {
                    hero: {
                        title: 'Concrete & Glass Synergy: PDC & Habitat Glass',
                        subtitle: 'A fusion of 35 years of architectural glass expertise and cutting-edge concrete technology.'
                    },
                    intro: [
                        'The partnership between PDC and Habitat Glass represents a seamless fusion of engineering precision and aesthetic perfection. While PDC ensures perfectly prepared openings in reinforced concrete using advanced diamond cutting techniques, Habitat Glass leads with premium installations of glass systems.',
                        'Our collaborative workflow provides a "turnkey" solution that saves time and guarantees top-tier quality. Habitat Glass delivers Swiss precision to every project, ranging from luxury residential properties to complex commercial facades, ensuring that the architect\'s vision becomes a flawless reality.'
                    ],
                    services: [
                        'Frameless Glass Railings (Minimalist Design)',
                        'Spider Glass Facade Systems (Point-fixed glazing)',
                        'Luxury Interiors featuring Marble and Glass integrations',
                        'High-performance Thermal Break Aluminum Systems'
                    ],
                    portfolioTitle: 'Selected International Projects',
                    portfolio: [
                        { project: '785 Columbus Avenue', location: 'New York (USA)' },
                        { project: 'Alto Vetro & AIB Bank', location: 'Dublin (Ireland)' },
                        { project: 'Illum Rooftop', location: 'Copenhagen (Denmark)' },
                        { project: 'Hauptbahnhof SBB', location: 'Bern (Switzerland)' },
                        { project: 'Lidl Logistics Center', location: 'Sévaz (Switzerland)' }
                    ],
                    cta: 'Request a unified quote for preparation and installation.'
                }
            }
        },

        // About Us Section
        aboutUs: {
            title: 'About Us',
            intro: [
                'PDC is a specialized construction company dedicated to the exceptional execution of diamond cutting and concrete drilling. Our focus is clear: to provide maximum precision with minimal impact on the structural integrity and surroundings of the building.',
                'Whether it\'s minor adaptations in private apartments or large infrastructure projects, we approach every task with the same level of professionalism. We understand that construction work can be stressful, which is why we use technologies that enable work without excessive noise, dust, and dangerous vibrations that could damage the structure.'
            ],
            expertiseTitle: 'Our Expertise and Experience',
            expertiseText: 'We have over 15 years of experience in the diamond cutting industry behind us. During that time, we have encountered the most demanding challenges in the field – from precise cutting of openings for elevators and staircases, to drilling reinforced concrete for complex installation systems. Our years of experience guarantee that we will find a solution even for the most complicated situations on the construction site.',
            whyChooseTitle: 'Why do investors and project managers choose PDC?',
            reasons: [
                {
                    title: 'Top Technology and Equipment',
                    description: 'We don\'t compromise when it comes to tools. We use only the highest quality equipment from world-renowned manufacturers (such as Hilti, Husqvarna, Tyrolit). This enables faster execution, millimeter precision of cuts, and a cleaner construction site after the job is done.'
                },
                {
                    title: 'Safety and Structural Preservation',
                    description: 'Workplace safety is our absolute priority. Our strict safety protocols protect not only our workers but also your property. Unlike traditional chiseling, diamond cutting does not transmit vibrations to the rest of the structure, preserving the static stability of the building – a key factor in renovations of older buildings and new construction.'
                },
                {
                    title: 'Certified Expert Team',
                    description: 'Machines are only as powerful as the skilled people who operate them. Our team consists of certified professionals who regularly undergo training on new cutting techniques and safety standards. From the first site inspection to the final cleanup, our operators are efficient, tidy, and professional.'
                }
            ],
            missionTitle: 'Our Mission',
            missionText: 'Our goal is to remain the first choice for diamond cutting technology in the region, continuously investing in people and technology. We believe that a job well done is the best advertisement, and thousands of successfully cut meters of concrete speak for us.'
        },

        // Trust / positioning strip shown on the homepage
        trust: {
            title: 'Why investors and contractors in Kvarner choose PDC',
            subtitle: 'Precise concrete interventions that do not leave unnecessary damage behind.',
            items: [
                {
                    title: 'Structural integrity preserved',
                    description: 'We work without impact vibrations, so the load-bearing function of surrounding elements is not compromised.',
                },
                {
                    title: 'Controlled execution',
                    description: 'Every cut and hole is planned to drawings and real dimensions, with no improvisation on site.',
                },
                {
                    title: 'Dust-free, vibration-free work',
                    description: 'Where technically possible, we use water cooling and vacuums – ideal for furnished and active spaces.',
                },
                {
                    title: 'Fast on-site response',
                    description: 'We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk – urgent jobs typically within 24–48 hours.',
                },
                {
                    title: 'Less unnecessary damage',
                    description: 'Clean, straight cuts mean less patching, less plaster work and a tidier handover to the next trade.',
                },
                {
                    title: 'Clean and safe delivery',
                    description: 'We work with strict safety protocols and leave the site tidy after the job is done.',
                },
            ],
        },

        // Footer
        footer: {
            rights: 'All rights reserved.',
        }
    },

    de: {
        // Header & Navigation
        nav: {
            services: 'Leistungen',
            about: 'Über uns',
            contact: 'Kontakt',
            partners: 'Partner',
            gallery: 'Galerie',
        },

        // Hero Section
        hero: {
            badge: 'Professionelle Diamanttechnik',
            title: 'Diamantschneiden, Schleifen und Bohren von Beton',
            description: 'Saubere, kontrollierte Schnitte, Schleifen und Bohren in Stahlbeton — ohne Schlagvibrationen und ohne unnötige Schäden. Schneller Vor-Ort-Einsatz in Rijeka und der gesamten Kvarner-Region.',
            cta: 'Angebot anfordern',
            secondary: 'Unsere Leistungen',
            certified: 'Zertifizierte Fachleute',
            standards: 'Branchenführende Standards',
        },

        // Services Section
        services: {
            title: 'Unsere Leistungen',
            subtitle: 'Umfassende Lösungen für Diamantschneiden, Betonbohren sowie Schleifen und Polieren von Beton, angepasst an Ihre Bauanforderungen. Professionelle Dienstleistungen in Rijeka, der Gespanschaft Primorje-Gorski Kotar und in ganz Kroatien.',
            learnMore: 'Mehr über diese Leistung erfahren',
            viewLandingPage: 'Spezialisierte Seite ansehen',
            landingPageSlugs: {
                'diamond-cutting': 'rezanje-betona-rijeka',
                'concrete-drilling': 'busenje-betona-rijeka',
                'opening-creation': 'izrada-otvora-rijeka',
                'concrete-grinding': 'brusenje-i-poliranje-betona-rijeka',
            },
            items: [
                {
                    id: 'diamond-cutting',
                    title: 'Diamant-Wandsägen',
                    description: 'Professionelles Diamantschneiden von Beton und Stahlbeton mit modernster Diamanttechnologie. Unsere Wandsägedienste liefern saubere, präzise Schnitte ohne Vibrationen oder Beschädigungen der umliegenden Strukturen. Die ideale Lösung für Renovierungen, Wohnungsumbauten, Wandabriss und alle Arten von Bauarbeiten in Rijeka und Umgebung.',
                    features: [
                        'Beton- und Bodenschneiden bis 700mm Tiefe',
                        'Präzises Diamantsägen ohne Vibrationen',
                        'Keine Beschädigung der bestehenden Gebäudestruktur',
                        'Perfekt für Renovierungen, Umbauten und Rekonstruktionen',
                        'Minimaler Staub und Lärm – ideal für Wohngebäude',
                        'Schnelle und effiziente Projektdurchführung',
                        'Zertifizierte Ausrüstung und geschulte Bediener'
                    ]
                },
                {
                    id: 'concrete-drilling',
                    title: 'Kernbohrungen',
                    description: 'Professionelles Diamantkernbohren in Stahlbeton, Ziegel und Stein. Wir verwenden Diamantkronen für präzises Bohren verschiedener Durchmesser für Klima-, Lüftungs-, Elektro-, Sanitär- und Abwasserinstallationen. Unser Betonbohrservice ist in Rijeka, Opatija, Krk und in der gesamten Gespanschaft Primorje-Gorski Kotar verfügbar.',
                    features: [
                        'Bohren von Löchern mit 32mm bis 202mm Durchmesser',
                        'Vertikales und horizontales Diamantbohren',
                        'Bohren in Stahlbeton, Ziegel und Stein',
                        'Ideal für Klima-, Lüftungs- und Sanitärinstallationen',
                        'Minimaler Staub und Lärm während der Arbeiten',
                        'Präzise und saubere Löcher ohne Materialrisse',
                        'Schrägbohrungen möglich'
                    ]
                },
                {
                    id: 'opening-creation',
                    title: 'Öffnungsherstellung',
                    description: 'Fachkundige Herstellung von Öffnungen für Fenster, Türen, Durchgänge und Installationen in Beton- und Stahlbetonkonstruktionen. Wir verwenden eine Kombination aus Diamantschneiden und Bohren für die präzise Herstellung von Öffnungen jeder Größe. Unsere Spezialisten analysieren die strukturelle Integrität vor Arbeitsbeginn für maximale Sicherheit.',
                    features: [
                        'Fenster- und Türöffnungen aller Abmessungen',
                        'Laserpräzise Messungen und Markierungen',
                        'Analyse der strukturellen Integrität',
                        'Öffnungen für Lüftungskanäle und Installationen',
                        'Saubere Endschnitte ohne Nachbearbeitung',
                        'Umfassende Sicherheitsprotokolle',
                        'Beratung zur optimalen Lösung für Ihr Projekt'
                    ]
                },
                {
                    id: 'concrete-grinding',
                    title: 'Beton schleifen & polieren',
                    description: 'Professionelles maschinelles Schleifen und Polieren von Betonböden für Wohnungen, Garagen, Gewerbe- und Industrieflächen. Wir arbeiten mit dem Husqvarna PG 5 Planetenschleifer und einem Industriesauger, sodass das Schleifen komplett staubfrei erfolgt – ideal für bewohnte Räume. Wir bereiten den Untergrund für Epoxid, Mikrozement und andere Beläge vor oder polieren Beton bis zum Hochglanz in Rijeka und der gesamten Kvarner-Region.',
                    features: [
                        'Maschinelles Schleifen und Polieren von Betonböden',
                        'Komplett staubfrei (Husqvarna PG 5 + Industriesauger)',
                        'Untergrundvorbereitung für Epoxid, Mikrozement und Beläge',
                        'Entfernen alter Beschichtungen, Kleber und Farbe',
                        'Nivellieren von Unebenheiten und Hochpunkten',
                        'Polierter Beton von matt bis Hochglanz',
                        'Strapazierfähige Industrieböden für Garagen und Lager'
                    ]
                }
            ]
        },

        // Contact Section
        contact: {
            title: 'Kontaktieren Sie uns',
            subtitle: 'Bereit, Ihr Projekt zu starten? Kontaktieren Sie uns noch heute für eine kostenlose Beratung.',
            phone: 'Telefon',
            callUs: 'Rufen Sie uns an →',
            email: 'E-Mail',
            sendMessage: 'Nachricht senden →',
            location: 'Standort',
        },

        // FAQ Section
        faq: {
            title: 'Häufig gestellte Fragen',
            subtitle: 'Alles, was Sie über unsere Leistungen wissen müssen',
            items: [
                {
                    question: 'Welche Gebiete decken Sie ab?',
                    answer: 'Wir decken Rijeka, Opatija, Crikvenica, Krk, Gorski Kotar und die gesamte Gespanschaft Primorje-Gorski Kotar ab. Für größere Projekte arbeiten wir in ganz Kroatien.'
                },
                {
                    question: 'Bohren Sie Löcher für Dunstabzugshauben in Stahlbeton?',
                    answer: 'Ja, wir sind spezialisiert auf präzises Diamantkernbohren für Dunstabzugshauben, Lüftung und Klimaanlagen in Stahlbeton, ohne Vibrationen oder Beschädigungen der umliegenden Struktur.'
                },
                {
                    question: 'Können Sie Beton staubfrei in einer möblierten Wohnung schneiden?',
                    answer: 'Selbstverständlich. Wir verwenden hochwertige wassergekühlte Systeme und Industriestaubsauger, die staubfreies Arbeiten gewährleisten – ideal für Umbauten bereits möblierter Wohnungen.'
                },
                {
                    question: 'Was kostet das Bohren pro Zentimeter?',
                    answer: 'Der Preis für Diamantbohren hängt vom Lochdurchmesser, der Tiefe und der Materialhärte ab (z.B. Menge der Bewehrung). Kontaktieren Sie uns für eine kostenlose Bewertung und ein genaues Angebot.'
                },
                {
                    question: 'Wie lange dauert ein typisches Projekt?',
                    answer: 'Die Projektdauer hängt von der Komplexität ab. Kleinere Projekte werden in der Regel innerhalb von 1-2 Werktagen abgeschlossen, während größere Bauprojekte mehrere Wochen dauern können. Detaillierte Zeitpläne geben wir während der Beratung.'
                },
                {
                    question: 'Was ist die Mindestprojektgröße, die Sie annehmen?',
                    answer: 'Wir nehmen Projekte jeder Größe an, von kleinen Präzisionsschnitten bis hin zu großen Bauprojekten. Mindestpreise variieren je nach Art der erforderlichen Arbeit.'
                },
                {
                    question: 'Wie wird der Preis bestimmt?',
                    answer: 'Der Preis basiert auf mehreren Faktoren: Schnitttiefe, Öffnungsbreite, Zugänglichkeit der Baustelle und Gesamtumfang des Projekts. Wir erstellen kostenlose Angebote nach einer Vor-Ort-Bewertung.'
                },
                {
                    question: 'Welche Ausrüstung verwenden Sie?',
                    answer: 'Wir verwenden modernste Diamantschneidtechnologie und professionelle Ausrüstung, um Präzision, Effizienz und minimale Störung bestehender Strukturen zu gewährleisten.'
                }
            ]
        },

        // Partners Section
        partners: {
            title: 'Unsere Partner & Ausrüstung',
            subtitle: 'Wir verwenden ausschließlich die beste professionelle Ausrüstung von weltweit renommierten Herstellern, um höchste Qualität und Zuverlässigkeit zu gewährleisten.',
            items: {
                husqvarna: {
                    title: 'Husqvarna Construction',
                    description: 'Husqvarna Construction ist ein Weltmarktführer bei professioneller Ausrüstung für Diamantschneiden und Betonbohren. Mit über 330 Jahren Erfahrung in der Werkzeugherstellung steht Husqvarna für Zuverlässigkeit, Innovation und Spitzenqualität. Bei PDC verwenden wir stolz Husqvarna-Ausrüstung, weil wir wissen, dass jeder Schnitt präzise sein muss und jedes Projekt ohne Kompromisse ausgeführt werden muss.',
                    equipment: {
                        title: 'Unsere Husqvarna-Ausrüstung',
                        main: 'Husqvarna WS 482 HF – Professionelle Wandsäge',
                        mainDescription: 'Die Husqvarna WS 482 HF ist eine Premium-Hochfrequenz-Wandsäge, die für die anspruchsvollsten Diamantschneidaufgaben entwickelt wurde. Diese Säge ermöglicht das Schneiden von Stahlbeton, Stein und Ziegel mit außergewöhnlicher Präzision und minimaler Vibration. Ideal für die Erstellung großer Öffnungen für Türen, Fenster, Lüftungskanäle und Konstruktionsdurchgänge.',
                        accessories: [
                            'Schienenführungssystem für präzise Sägeführung',
                            'Diamantsegmentierte Schneidblätter verschiedener Durchmesser',
                            'Wasserkühlsystem zur Staubbeseitigung',
                            'Hochfrequenz-Stromversorgung für maximale Leistung'
                        ]
                    },
                    features: [
                        'Prime™ Hochfrequenztechnologie für 30% mehr Leistung',
                        'Ergonomisches Design mit niedrigem Vibrationspegel für sicheres Arbeiten',
                        'Schnitttiefe bis zu 730mm in einem Durchgang',
                        'Elektrischer Antrieb – keine Abgase, ideal für geschlossene Räume',
                        'Modulares System zur schnellen Anpassung an verschiedene Arbeitsbedingungen'
                    ],
                    image: '/images/partners/husqvarna-ws482hf.jpg'
                },
                atlasCopco: {
                    title: 'Atlas Copco',
                    description: 'Atlas Copco ist ein globaler Marktführer bei Industrieausrüstung, Kompressoren und Generatoren. Gegründet 1873 in Stockholm, ist das Unternehmen bekannt für sein Engagement für Innovation und Nachhaltigkeit. Bei PDC verlassen wir uns auf Atlas Copco-Ausrüstung, weil sie auf jeder Baustelle zuverlässige Energie liefert – ob in städtischen Gebieten oder an abgelegenen Standorten ohne Stromnetz.',
                    equipment: {
                        title: 'Unsere Atlas Copco-Ausrüstung',
                        main: 'Atlas Copco QES 40 – Leiser Dieselgenerator',
                        mainDescription: 'Der Atlas Copco QES 40 ist ein kompakter, leiser Dieselgenerator mit 40 kVA Leistung, entwickelt für den professionellen Einsatz auf Baustellen. Dieser Generator versorgt alle unsere Elektrowerkzeuge, wenn kein Zugang zum Stromnetz besteht. Der extrem leise Betrieb (nur 67 dB bei 7m) macht ihn ideal für Arbeiten in städtischen Gebieten, in der Nähe von Wohngebäuden und bei Nachtarbeiten.',
                        accessories: [
                            'Automatische Spannungsregelung für stabilen Werkzeugbetrieb',
                            'Großer Kraftstofftank für längeren Betrieb ohne Unterbrechung',
                            'Kompakte Abmessungen für einfachen Transport',
                            'Niedrige Wartungskosten und hohe Zuverlässigkeit'
                        ]
                    },
                    features: [
                        'Ausgangsleistung von 40 kVA – ausreichend für mehrere Werkzeuge gleichzeitig',
                        'Lärmpegel von nur 67 dB – ideal für städtische Umgebungen',
                        'Sparsamer Dieselmotor mit niedrigem Kraftstoffverbrauch',
                        'Robustes Design für härteste Baustellenbedingungen',
                        'Einfache Bedienung und Wartung'
                    ],
                    image: '/images/partners/atlas-copco-qes40.jpg'
                },
                hilti: {
                    title: 'Hilti',
                    description: 'Hilti steht für überlegene Qualität und Innovation in der Bauindustrie. Seit seiner Gründung 1941 in Liechtenstein hat Hilti die Standards für professionelle Werkzeuge und Befestigungssysteme gesetzt. Bei PDC verwenden wir Hilti-Diamantbohrsysteme, weil wir absolute Präzision, Zuverlässigkeit und Sicherheit bei jeder Bohrung fordern.',
                    equipment: {
                        title: 'Unsere Hilti-Ausrüstung',
                        main: 'Hilti DD 250-E und DD 150-U – Diamantbohrsysteme',
                        mainDescription: 'Die Hilti DD 250-E ist unser Hauptwerkzeug für das Bohren großer Durchmesser in Stahlbeton. Mit der Fähigkeit, Löcher bis zu 500mm Durchmesser zu bohren, ist diese Maschine ideal für die Installation von Lüftungssystemen, Abwasser und großen Durchgängen. Die Hilti DD 150-U verwenden wir für kleinere Durchmesser und Arbeiten an engen Stellen, wo außergewöhnliche Präzision und Manövrierfähigkeit erforderlich sind.',
                        accessories: [
                            'Diamantkronen von 8mm bis 500mm Durchmesser',
                            'DD-WC Wasserkühlung mit Umwälzfilter',
                            'Vakuum-Grundplatten für sichere Befestigung ohne Bohren',
                            'Wasser- und Schlammsammelsystem für sauberen Arbeitsplatz'
                        ]
                    },
                    features: [
                        'Aktive Drehmomentkontrolle (ATC) zum Schutz des Bedieners',
                        'Schrägbohrungen für Spezialinstallationen',
                        'Integrierte Werkzeugdiagnose für vorbeugende Wartung',
                        'Kompatibilität mit Hilti ON!Track Geräteverfolgungssystem',
                        'Ergonomisches Design zur Ermüdungsreduzierung bei längerer Arbeit'
                    ],
                    image: '/images/partners/hilti-jaibot.jpg'
                },
                habitatGlass: {
                    hero: {
                        title: 'Synergie von Beton & Glas: PDC & Habitat Glass',
                        subtitle: 'Eine Verbindung von 35 Jahren Expertise in Architekturglas und modernster Betontechnologie.'
                    },
                    intro: [
                        'Die Partnerschaft zwischen PDC und Habitat Glass steht für eine nahtlose Verbindung von Ingenieurpräzision und ästhetischer Perfektion. Während PDC perfekt vorbereitete Öffnungen in Stahlbeton mit fortschrittlichen Diamantschneidtechniken gewährleistet, übernimmt Habitat Glass mit der Premium-Installation von Glassystemen.',
                        'Unser gemeinsamer Arbeitsablauf bietet eine „Schlüsselfertig"-Lösung, die Zeit spart und höchste Qualität garantiert. Habitat Glass bringt Schweizer Präzision in jedes Projekt – von luxuriösen Wohnimmobilien bis hin zu komplexen Gewerbesfassaden – und stellt sicher, dass die Vision des Architekten zur makellosen Realität wird.'
                    ],
                    services: [
                        'Rahmenlose Glasgeländer (minimalistisches Design)',
                        'Spider-Glasfassadensysteme (Punktbefestigung)',
                        'Luxuriöse Innenräume mit Marmor- und Glaselementen',
                        'Hochleistungs-Aluminiumsysteme mit Wärmebrücke'
                    ],
                    portfolioTitle: 'Ausgewählte internationale Projekte',
                    portfolio: [
                        { project: '785 Columbus Avenue', location: 'New York (USA)' },
                        { project: 'Alto Vetro & AIB Bank', location: 'Dublin (Irland)' },
                        { project: 'Illum Rooftop', location: 'Kopenhagen (Dänemark)' },
                        { project: 'Hauptbahnhof SBB', location: 'Bern (Schweiz)' },
                        { project: 'Lidl Logistics Center', location: 'Sévaz (Schweiz)' }
                    ],
                    cta: 'Fordern Sie ein einheitliches Angebot für Vorbereitung und Installation an.'
                }
            }
        },

        // About Us Section
        aboutUs: {
            title: 'Über uns',
            intro: [
                'PDC ist ein spezialisiertes Bauunternehmen, das sich der erstklassigen Ausführung von Diamantschneiden und Betonbohren widmet. Unser Fokus ist klar: maximale Präzision bei minimaler Beeinträchtigung der Tragfähigkeit und Umgebung des Gebäudes.',
                'Ob kleinere Anpassungen in Privatwohnungen oder große Infrastrukturprojekte – wir gehen jede Aufgabe mit dem gleichen Maß an Professionalität an. Wir verstehen, dass Bauarbeiten stressig sein können, deshalb setzen wir Technologien ein, die Arbeiten ohne übermäßigen Lärm, Staub und gefährliche Vibrationen ermöglichen.'
            ],
            expertiseTitle: 'Unsere Expertise und Erfahrung',
            expertiseText: 'Wir haben über 15 Jahre Erfahrung in der Diamantschneidbranche. In dieser Zeit haben wir die anspruchsvollsten Herausforderungen vor Ort gemeistert – vom präzisen Schneiden von Öffnungen für Aufzüge und Treppen bis hin zum Bohren von Stahlbeton für komplexe Installationssysteme. Unsere langjährige Erfahrung garantiert, dass wir auch für die kompliziertesten Situationen auf der Baustelle eine Lösung finden.',
            whyChooseTitle: 'Warum wählen Investoren und Projektleiter PDC?',
            reasons: [
                {
                    title: 'Spitzentechnologie und Ausrüstung',
                    description: 'Wir machen keine Kompromisse bei Werkzeugen. Wir verwenden ausschließlich hochwertigste Ausrüstung von weltweit renommierten Herstellern (wie Hilti, Husqvarna, Tyrolit). Dies ermöglicht schnellere Ausführung, millimetergenaue Schnitte und eine sauberere Baustelle nach Abschluss der Arbeiten.'
                },
                {
                    title: 'Sicherheit und Strukturerhaltung',
                    description: 'Arbeitssicherheit ist unsere absolute Priorität. Unsere strengen Sicherheitsprotokolle schützen nicht nur unsere Mitarbeiter, sondern auch Ihr Eigentum. Im Gegensatz zum herkömmlichen Meißeln überträgt Diamantschneiden keine Vibrationen auf den Rest der Konstruktion und bewahrt so die statische Stabilität des Gebäudes.'
                },
                {
                    title: 'Zertifiziertes Expertenteam',
                    description: 'Maschinen sind nur so leistungsfähig wie die Fachleute, die sie bedienen. Unser Team besteht aus zertifizierten Profis, die regelmäßig Schulungen zu neuen Schneidtechniken und Sicherheitsstandards absolvieren. Von der ersten Standortinspektion bis zur abschließenden Reinigung sind unsere Bediener effizient, ordentlich und professionell.'
                }
            ],
            missionTitle: 'Unsere Mission',
            missionText: 'Unser Ziel ist es, die erste Wahl für Diamantschneidtechnologie in der Region zu bleiben und kontinuierlich in Menschen und Technologie zu investieren. Wir glauben, dass gut ausgeführte Arbeit die beste Werbung ist, und Tausende erfolgreich geschnittene Meter Beton sprechen für uns.'
        },

        // Trust / positioning strip
        trust: {
            title: 'Warum Investoren und Auftragnehmer in Kvarner PDC wählen',
            subtitle: 'Präzise Betoneingriffe, die keinen unnötigen Schaden hinterlassen.',
            items: [
                {
                    title: 'Strukturelle Integrität bewahrt',
                    description: 'Wir arbeiten ohne Schlagvibrationen, sodass die Tragfähigkeit der umliegenden Elemente nicht beeinträchtigt wird.',
                },
                {
                    title: 'Kontrollierte Ausführung',
                    description: 'Jeder Schnitt und jede Bohrung wird nach Zeichnungen und realen Maßen geplant – ohne Improvisation auf der Baustelle.',
                },
                {
                    title: 'Staub- und vibrationsfreies Arbeiten',
                    description: 'Wo technisch möglich, verwenden wir Wasserkühlung und Absaugung – ideal für möblierte und aktive Räume.',
                },
                {
                    title: 'Schnelle Vor-Ort-Reaktion',
                    description: 'Wir decken Rijeka, Viškovo, Kastav, Opatija, Crikvenica und Krk ab – dringende Arbeiten in der Regel innerhalb von 24–48 Stunden.',
                },
                {
                    title: 'Weniger unnötige Schäden',
                    description: 'Saubere, gerade Schnitte bedeuten weniger Nachbesserungen, weniger Putzarbeiten und eine ordentlichere Übergabe an das nächste Gewerk.',
                },
                {
                    title: 'Saubere und sichere Ausführung',
                    description: 'Wir arbeiten mit strengen Sicherheitsprotokollen und hinterlassen die Baustelle nach Abschluss ordentlich.',
                },
            ],
        },

        // Footer
        footer: {
            rights: 'Alle Rechte vorbehalten.',
        }
    }
};
