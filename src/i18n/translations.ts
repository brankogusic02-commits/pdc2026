// Translations for Croatian (HR) and English (EN)
export type Language = 'hr' | 'en';

export const translations = {
    hr: {
        // Header & Navigation
        nav: {
            services: 'Usluge',
            about: 'O nama',
            contact: 'Kontakt',
            partners: 'Partneri',
        },

        // Hero Section
        hero: {
            badge: 'Profesionalno Dijamantno Rezanje',
            title: 'PDC.hr | Profesionalno dijamantno rezanje i bušenje',
            description: 'Napredna dijamantna tehnologija za nenadmašnu točnost i učinkovitost vaših projekata.',
            cta: 'Zatražite ponudu',
            secondary: 'Naše usluge',
            certified: 'Certificirani profesionalci',
            standards: 'Vodeći standardi u industriji',
        },

        // Services Section
        services: {
            title: 'Naše Usluge',
            subtitle: 'Sveobuhvatna rješenja dijamantnog rezanja i bušenja betona prilagođena vašim građevinskim potrebama. Pružamo profesionalne usluge u Rijeci, Primorsko-goranskoj županiji i cijeloj Hrvatskoj.',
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
                    description: 'Husqvarna Construction je svjetski lider u građevinskoj industriji, poznat po svojim inovativnim rješenjima za rezanje i bušenje betona. Koristimo njihove napredne zidne pile i sustave za bušenje koji osiguravaju maksimalnu preciznost i učinkovitost.',
                    features: [
                        'Napredna tehnologija visoke frekvencije (Prime™)',
                        'Ergonomski dizajn za sigurniji rad',
                        'Modularni sustavi za fleksibilnu primjenu',
                        'Eko-friendly električni motori bez ispušnih plinova'
                    ]
                },
                atlasCopco: {
                    title: 'Atlas Copco',
                    description: 'Atlas Copco pruža robusna i pouzdana rješenja za teške uvjete rada. Njihova oprema za komprimirani zrak i alati za rušenje ključni su za naše projekte koji zahtijevaju veliku snagu i izdržljivost.',
                    features: [
                        'Izdržljiva pneumatska oprema',
                        'Visoka učinkovitost i niska potrošnja energije',
                        'Dizajnirano za najteže uvjete rada',
                        'Pouzdana tehnologija za kontinuirani rad'
                    ]
                },
                hilti: {
                    title: 'Hilti',
                    description: 'Hilti je sinonim za kvalitetu i inovaciju u građevinarstvu. Njihovi sustavi za dijamantno bušenje i pričvršćivanje omogućuju nam izvođenje najzahtjevnijih preciznih radova s lakoćom.',
                    features: [
                        'Vrhunska preciznost dijamantnih kruna',
                        'Sustavi za upravljanje vodom i prašinom',
                        'Pametni alati s digitalnom povezivošću',
                        'Sigurnosne značajke (ATC) za zaštitu operatera'
                    ]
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
        },

        // Hero Section
        hero: {
            badge: 'Professional Diamond Cutting',
            title: 'PDC.hr | Professional Diamond Cutting & Drilling',
            description: 'Advanced diamond technology delivering unmatched accuracy and efficiency for your projects.',
            cta: 'Get a Quote',
            secondary: 'Our Services',
            certified: 'Certified Professionals',
            standards: 'Industry Leading Standards',
        },

        // Services Section
        services: {
            title: 'Our Services',
            subtitle: 'Comprehensive diamond cutting and concrete drilling solutions tailored to your construction needs. Professional services available in Rijeka, Primorje-Gorski Kotar County, and throughout Croatia.',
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
                    description: 'Husqvarna Construction is a world leader in the construction industry, known for its innovative solutions for concrete cutting and drilling. We use their advanced wall saws and drilling systems that ensure maximum precision and efficiency.',
                    features: [
                        'Advanced high-frequency technology (Prime™)',
                        'Ergonomic design for safer operation',
                        'Modular systems for flexible application',
                        'Eco-friendly electric motors with no exhaust emissions'
                    ]
                },
                atlasCopco: {
                    title: 'Atlas Copco',
                    description: 'Atlas Copco provides robust and reliable solutions for tough working conditions. Their compressed air equipment and demolition tools are crucial for our projects requiring high power and durability.',
                    features: [
                        'Durable pneumatic equipment',
                        'High efficiency and low energy consumption',
                        'Designed for the toughest working conditions',
                        'Reliable technology for continuous operation'
                    ]
                },
                hilti: {
                    title: 'Hilti',
                    description: 'Hilti is synonymous with quality and innovation in construction. Their diamond drilling and fastening systems allow us to perform the most demanding precision work with ease.',
                    features: [
                        'Superior precision of diamond core bits',
                        'Water and dust management systems',
                        'Smart tools with digital connectivity',
                        'Safety features (ATC) for operator protection'
                    ]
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

        // Footer
        footer: {
            rights: 'All rights reserved.',
        }
    }
};
