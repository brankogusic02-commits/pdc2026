import type { Language } from '../i18n/translations';

type Faq = { question: string; answer: string }[];

const hr: Faq = [
  { question: 'Koja područja pokrivate?', answer: 'Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu, Krk, Gorski kotar i cijelu Primorsko-goransku županiju. Za veće projekte dolazimo bilo gdje u Hrvatskoj.' },
  { question: 'Bušite li rupe za napu u armiranom betonu?', answer: 'Da. Bušimo rupe od Ø 32 do Ø 160 mm, dubine do 60 cm, za napu, ventilaciju, klimu i instalacije, uz vodeno hlađenje i bez udaraca u konstrukciju.' },
  { question: 'Koliko debeo zid možete prerezati?', answer: 'Zidnom pilom režemo armirani beton do 730 mm debljine, u više prolaza. Za otvore u debljim elementima javite nam mjere pa predložimo rješenje.' },
  { question: 'Hoće li biti prašine u namještenom stanu?', answer: 'Kod rezanja i bušenja vodeno hlađenje veže prašinu, a vodu i mulj skupljamo. Pod brusimo suho, uz industrijski usisavač. Prašine po stanu praktički nema. Dodatnu zaštitu namještaja i podova dogovaramo prije početka.' },
  { question: 'Koliko brzo možete doći?', answer: 'Na upit odgovaramo isti radni dan. Za hitne radove izlazak na teren najčešće je u roku 24–48 sati.' },
  { question: 'Koliko traje posao?', answer: 'Rupa ili otvor u stanu najčešće se napravi u jednom danu. Brušenje poda ovisi o kvadraturi, stanju betona i željenom izgledu, pa rok dajemo uz ponudu.' },
  { question: 'Brusite li i novi beton?', answer: 'Da. Novi beton spreman je za brušenje 5–7 dana nakon lijevanja. Stari pod prvo oslobodimo obloga, ljepila i boje. Dosad smo brusili terase, stepenice, hale i hodnike.' },
  { question: 'Tko određuje smije li se rezati nosivi zid?', answer: 'Za otvor u nosivom zidu ili ploči rješenje određuje statičar (kod zida i nadvoj). Mi režemo točno prema tom rješenju, a odvoz izrezanih blokova dogovaramo unaprijed.' },
  { question: 'Što vam trebam poslati za ponudu?', answer: 'Fotografiju zida ili poda, približne mjere i mjesto radova. Najbrže je preko WhatsAppa. Procjena je besplatna.' },
];

const en: Faq = [
  { question: 'Which areas do you cover?', answer: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk, Gorski kotar and the whole Primorje-Gorski Kotar county. For larger projects we travel anywhere in Croatia.' },
  { question: 'Do you drill cooker hood holes in reinforced concrete?', answer: 'Yes. We drill holes from Ø 32 to Ø 160 mm, up to 60 cm deep, for cooker hoods, ventilation, air conditioning and services, with water cooling and no impact on the structure.' },
  { question: 'How thick a wall can you cut?', answer: 'Our wall saw cuts reinforced concrete up to 730 mm thick, in several passes. For thicker elements send us the dimensions and we will propose a solution.' },
  { question: 'Will there be dust in a furnished home?', answer: 'When cutting and drilling, water cooling binds the dust and we collect the water and slurry. Floors are ground dry with an industrial vacuum. There is practically no dust. Extra protection of furniture and floors is agreed before we start.' },
  { question: 'How soon can you come?', answer: 'We reply the same working day. For urgent jobs we are usually on site within 24–48 hours.' },
  { question: 'How long does a job take?', answer: 'A hole or opening in a flat is usually done in one day. Floor grinding depends on the area, the concrete and the desired look, so we give the timeline with the quote.' },
  { question: 'Do you grind new concrete?', answer: 'Yes. New concrete is ready for grinding 5–7 days after casting. Old floors are first stripped of coverings, glue and paint. So far we have ground terraces, stairs, halls and corridors.' },
  { question: 'Who decides whether a load-bearing wall may be cut?', answer: 'For an opening in a load-bearing wall or slab, a structural engineer decides on the solution and the lintel. We cut exactly to that design; removal of the cut blocks is agreed in advance.' },
  { question: 'What do I need to send for a quote?', answer: 'A photo of the wall or floor, rough dimensions and the location. WhatsApp is fastest. The estimate is free.' },
];

const de: Faq = [
  { question: 'Welche Gebiete decken Sie ab?', answer: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk, Gorski kotar und die ganze Gespanschaft Primorje-Gorski Kotar. Größere Projekte in ganz Kroatien.' },
  { question: 'Bohren Sie Löcher für Dunstabzüge in Stahlbeton?', answer: 'Ja. Wir bohren Ø 32 bis Ø 160 mm, bis 60 cm tief, für Dunstabzug, Lüftung, Klima und Installationen, wassergekühlt und ohne Schläge ins Bauwerk.' },
  { question: 'Wie dick darf die Wand sein?', answer: 'Unsere Wandsäge schneidet Stahlbeton bis 730 mm Stärke, in mehreren Durchgängen. Bei dickeren Bauteilen schicken Sie uns die Maße, wir schlagen eine Lösung vor.' },
  { question: 'Gibt es Staub in einer möblierten Wohnung?', answer: 'Beim Schneiden und Bohren bindet die Wasserkühlung den Staub, Wasser und Schlamm sammeln wir auf. Böden schleifen wir trocken mit Industriesauger. Es entsteht praktisch kein Staub. Zusätzlichen Schutz für Möbel und Böden vereinbaren wir vorab.' },
  { question: 'Wie schnell können Sie kommen?', answer: 'Wir antworten am selben Arbeitstag und sind bei dringenden Arbeiten meist innerhalb von 24–48 Stunden vor Ort.' },
  { question: 'Wie lange dauern die Arbeiten?', answer: 'Eine Bohrung oder Öffnung in einer Wohnung ist meist an einem Tag erledigt. Beim Bodenschleifen hängt die Dauer von Fläche, Beton und gewünschter Optik ab, den Zeitplan nennen wir mit dem Angebot.' },
  { question: 'Schleifen Sie auch neuen Beton?', answer: 'Ja. Neuer Beton ist 5–7 Tage nach dem Gießen schleifbereit. Alte Böden befreien wir zuerst von Belägen, Kleber und Farbe. Bisher haben wir Terrassen, Treppen, Hallen und Flure geschliffen.' },
  { question: 'Wer entscheidet, ob eine tragende Wand geschnitten werden darf?', answer: 'Bei Öffnungen in tragenden Wänden oder Decken legt ein Statiker Lösung und Sturz fest. Wir schneiden genau danach; den Abtransport der Blöcke vereinbaren wir vorab.' },
  { question: 'Was brauchen Sie für ein Angebot?', answer: 'Ein Foto der Wand oder des Bodens, ungefähre Maße und den Ort. Am schnellsten per WhatsApp. Die Einschätzung ist kostenlos.' },
];

export const homeFaq: Record<Language, Faq> = { hr, en, de };
