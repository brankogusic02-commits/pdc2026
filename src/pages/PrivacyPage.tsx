import { useLanguage } from '../i18n';
import { SITE } from '../site';
import { OPEN_CONSENT_EVENT } from '../lib/consent';
import { Breadcrumb } from './LandingParts';

type Block = { h: string; p: string[] };

const addr = `${SITE.legalName}, ${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}`;

const COPY: Record<'hr' | 'en' | 'de', { title: string; lead: string; blocks: Block[]; settings: string }> = {
  hr: {
    title: 'Privatnost i kolačići',
    lead: 'Kratko i jasno: koje podatke prikupljamo na ovoj stranici, zašto i koliko dugo.',
    settings: 'Promijenite postavke kolačića',
    blocks: [
      { h: 'Tko obrađuje podatke', p: [`${addr}. E-mail: ${SITE.email}, telefon: ${SITE.phoneDisplay}.`] },
      {
        h: 'Obrazac za upit',
        p: [
          'Kad pošaljete upit, primamo ime, telefon, e-mail, mjesto radova, opis posla i fotografije koje priložite. Koristimo ih samo da odgovorimo na upit i pripremimo ponudu.',
          'Obrazac tehnički prima Netlify (pružatelj hostinga ove stranice), a kopija upita stiže nam e-mailom. Upit čuvamo dok traje dogovor oko posla, a ako posao ugovorimo, onoliko koliko propisi traže za poslovnu dokumentaciju.',
        ],
      },
      {
        h: 'Chat asistent',
        p: ['Poruke iz chata šaljemo Googleovom servisu Gemini kako bi asistent mogao odgovoriti. Ne upisujte u chat osobne podatke. Za ponudu nam se javite telefonom, WhatsAppom ili obrascem.'],
      },
      {
        h: 'Kolačići',
        p: [
          'Google Analytics i Google Ads koristimo da vidimo koliko ljudi posjećuje stranicu i preko kojih oglasa dolaze. Njihovi kolačići uključuju se tek kad kliknete „Prihvaćam“. Bez pristanka Google ne postavlja kolačiće i prima samo osnovne signale bez kolačića (npr. da je stranica otvorena).',
          'Ako ste pristali, isto vrijedi i za Meta Pixel (Facebook/Instagram oglasi), kad ga uključimo. Fontovi se učitavaju s našeg poslužitelja, ne s Googlea.',
          'U pregledniku pamtimo samo vaš izbor kolačića i odabrani jezik stranice.',
        ],
      },
      {
        h: 'Vaša prava',
        p: [
          `Možete zatražiti uvid u svoje podatke, ispravak ili brisanje te prigovoriti obradi, pišući na ${SITE.email}. Pritužbu možete podnijeti i Agenciji za zaštitu osobnih podataka (azop.hr).`,
        ],
      },
    ],
  },
  en: {
    title: 'Privacy and cookies',
    lead: 'In short: what data this site collects, why, and for how long.',
    settings: 'Change cookie settings',
    blocks: [
      { h: 'Who processes the data', p: [`${addr}, Croatia. E-mail: ${SITE.email}, phone: ${SITE.phoneDisplay}.`] },
      {
        h: 'Enquiry form',
        p: [
          'When you send an enquiry we receive your name, phone, e-mail, job location, description and any photos. We use them only to answer and prepare a quote.',
          'The form is received by Netlify (this site’s hosting provider) and a copy is e-mailed to us. We keep the enquiry while we discuss the job and, if we agree on it, as long as the law requires for business records.',
        ],
      },
      { h: 'Chat assistant', p: ['Chat messages are sent to Google’s Gemini service so the assistant can reply. Please do not type personal data in the chat.'] },
      {
        h: 'Cookies',
        p: [
          'We use Google Analytics and Google Ads to see how many people visit and which ads bring them. Their cookies are only turned on after you click “Accept”. Without consent Google sets no cookies and receives only basic cookieless signals (for example that a page was opened).',
          'If you agree, the same applies to the Meta Pixel (Facebook/Instagram ads) once we turn it on. Fonts are served from our own server, not from Google.',
          'In your browser we only store your cookie choice and the selected language.',
        ],
      },
      { h: 'Your rights', p: [`You can ask for access, correction or deletion of your data, or object to processing, by writing to ${SITE.email}. You may also complain to the Croatian data protection authority (azop.hr).`] },
    ],
  },
  de: {
    title: 'Datenschutz und Cookies',
    lead: 'Kurz gesagt: welche Daten diese Seite erhebt, wozu und wie lange.',
    settings: 'Cookie-Einstellungen ändern',
    blocks: [
      { h: 'Verantwortlicher', p: [`${addr}, Kroatien. E-Mail: ${SITE.email}, Telefon: ${SITE.phoneDisplay}.`] },
      {
        h: 'Anfrageformular',
        p: [
          'Mit Ihrer Anfrage erhalten wir Name, Telefon, E-Mail, Ort, Beschreibung und beigefügte Fotos. Wir nutzen sie nur, um zu antworten und ein Angebot zu erstellen.',
          'Das Formular empfängt Netlify (Hosting dieser Seite), eine Kopie erhalten wir per E-Mail. Wir bewahren die Anfrage auf, solange wir den Auftrag besprechen, und bei Auftrag so lange, wie es das Gesetz für Geschäftsunterlagen verlangt.',
        ],
      },
      { h: 'Chat-Assistent', p: ['Chat-Nachrichten werden an Googles Dienst Gemini gesendet, damit der Assistent antworten kann. Bitte geben Sie im Chat keine persönlichen Daten ein.'] },
      {
        h: 'Cookies',
        p: [
          'Google Analytics und Google Ads zeigen uns, wie viele Besucher kommen und über welche Anzeigen. Deren Cookies werden erst aktiviert, wenn Sie „Akzeptieren“ klicken. Ohne Zustimmung setzt Google keine Cookies und erhält nur einfache cookielose Signale (z. B. dass eine Seite geöffnet wurde).',
          'Mit Ihrer Zustimmung gilt dasselbe für das Meta Pixel (Facebook/Instagram-Anzeigen), sobald wir es aktivieren. Schriften werden von unserem eigenen Server geladen, nicht von Google.',
          'Im Browser speichern wir nur Ihre Cookie-Auswahl und die gewählte Sprache.',
        ],
      },
      { h: 'Ihre Rechte', p: [`Auskunft, Berichtigung, Löschung oder Widerspruch per E-Mail an ${SITE.email}. Beschwerden können Sie bei der kroatischen Datenschutzbehörde (azop.hr) einreichen.`] },
    ],
  },
};

export function PrivacyPage() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <>
      <Breadcrumb current={c.title} />
      <section className="tone-hall pb-20 pt-6 md:pt-12">
        <div className="wrap">
          <h1 className="display max-w-4xl text-[2rem] sm:text-5xl">{c.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-fg sm:text-xl">{c.lead}</p>
          <div className="mt-12 max-w-3xl">
            {c.blocks.map((b) => (
              <div key={b.h} className="border-t border-rule py-8">
                <h2 className="display-md text-xl sm:text-2xl">{b.h}</h2>
                {b.p.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-3 text-fg-2">{p}</p>
                ))}
              </div>
            ))}
            <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className="btn-ghost mt-2">
              {c.settings}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
