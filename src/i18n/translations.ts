// Translations for Croatian (HR) and English (EN)
export type Language = 'hr' | 'en';

export const translations = {
    hr: {
        // Header & Navigation
        nav: {
            services: 'Usluge',
            about: 'O nama',
            contact: 'Kontakt',
        },

        // Hero Section
        hero: {
            badge: 'Profesionalno Dijamantno Rezanje',
            title: 'Profesionalno rezanje i bušenje',
            description: 'Napredna dijamantna tehnologija za nenadmašnu točnost i učinkovitost vaših projekata.',
            cta: 'Zatražite ponudu',
            secondary: 'Naše usluge',
            certified: 'Certificirani profesionalci',
            standards: 'Vodeći standardi u industriji',
        },

        // Services Section
        services: {
            title: 'Naše Usluge',
            subtitle: 'Sveobuhvatna rješenja dijamantnog rezanja prilagođena vašim građevinskim potrebama',
            items: [
                {
                    id: 'diamond-cutting',
                    title: 'Dijamantno Zidno Piljenje',
                    description: 'Precizno rezanje betonskih površina pomoću najsuvremenije dijamantne tehnologije za čiste i točne rezultate.',
                    features: [
                        'Mogućnost rezanja zidova i podova',
                        'Precizno rezanje do 700mm dubine',
                        'Bez vibracija, bez oštećenja strukture',
                        'Savršeno za renovacije i adaptacije',
                        'Minimalna prašina i buka'
                    ]
                },
                {
                    id: 'concrete-drilling',
                    title: 'Dijamantno Bušenje',
                    description: 'Profesionalno bušenje rupa različitih promjera u armiranom betonu i drugim građevinskim materijalima.',
                    features: [
                        'Promjeri od 32mm do 202mm',
                        'Vertikalno i horizontalno bušenje',
                        'Minimalna prašina i buka',
                        'Idealno za instalacije',
                        'Čiste i precizne rupe svaki put'
                    ]
                },
                {
                    id: 'opening-creation',
                    title: 'Izrada Otvora',
                    description: 'Stručna izrada otvora za prozore, vrata i instalacije u betonskim konstrukcijama s preciznošću.',
                    features: [
                        'Laserski precizna mjerenja',
                        'Analiza strukturalnog integriteta',
                        'Brza realizacija projekta',
                        'Čisti završni rezovi',
                        'Sveobuhvatni sigurnosni protokoli'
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
                    answer: 'Pokrivamo cijelu riječku regiju i okolna područja. Za veće projekte djelujemo diljem Hrvatske i možemo prihvatiti međunarodne projekte.'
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
        },

        // Hero Section
        hero: {
            badge: 'Professional Diamond Cutting',
            title: 'Precision cutting for modern construction',
            description: 'Advanced diamond technology delivering unmatched accuracy and efficiency for your projects.',
            cta: 'Get a Quote',
            secondary: 'Our Services',
            certified: 'Certified Professionals',
            standards: 'Industry Leading Standards',
        },

        // Services Section
        services: {
            title: 'Our Services',
            subtitle: 'Comprehensive diamond cutting solutions tailored to your construction needs',
            items: [
                {
                    id: 'diamond-cutting',
                    title: 'Diamond Wall Sawing',
                    description: 'Precision cutting of concrete surfaces using state-of-the-art diamond technology for clean, accurate results.',
                    features: [
                        'Wall and floor cutting capabilities',
                        'Precision cutting up to 700mm depth',
                        'Vibration-free, no structural damage',
                        'Perfect for renovation and adaptation projects',
                        'Minimal dust and noise generation'
                    ]
                },
                {
                    id: 'concrete-drilling',
                    title: 'Core Drilling',
                    description: 'Professional drilling of various diameter holes in reinforced concrete and other construction materials.',
                    features: [
                        'Diameters from 32mm to 202mm',
                        'Vertical and horizontal drilling',
                        'Minimal dust and noise',
                        'Ideal for utility installations',
                        'Clean, precise holes every time'
                    ]
                },
                {
                    id: 'opening-creation',
                    title: 'Opening Creation',
                    description: 'Expert creation of openings for windows, doors, and installations in concrete structures with precision.',
                    features: [
                        'Laser-accurate measurements',
                        'Structural integrity analysis',
                        'Fast project completion',
                        'Clean finishing cuts',
                        'Comprehensive safety protocols'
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
                    answer: 'We cover the entire Rijeka region and surrounding areas. For larger projects, we operate throughout Croatia and can accommodate projects internationally.'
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

        // Footer
        footer: {
            rights: 'All rights reserved.',
        }
    }
};
