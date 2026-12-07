import { useLanguage } from '../i18n';
import { SITE } from '../site';
import { OPEN_CONSENT_EVENT } from '../lib/consent';
import { Breadcrumb } from './LandingParts';

type Row = [string, string, string, string];
type Block = { h: string; p: string[]; table?: { head: Row; rows: Row[] } };

const owner = `${SITE.legalName}, ${SITE.legalAddress}, OIB ${SITE.oib}`;

const COPY: Record<'hr' | 'en' | 'de', { title: string; lead: string; updated: string; blocks: Block[]; settings: string }> = {
  hr: {
    title: 'Politika privatnosti i kolačići',
    lead: 'Koje podatke prikupljamo na stranici pdc.hr, zašto, koliko ih dugo čuvamo i kako možete upravljati kolačićima.',
    updated: 'Zadnja izmjena: 7. 12. 2026.',
    settings: 'Promijenite postavke kolačića',
    blocks: [
      {
        h: 'Tko smo',
        p: [
          `PDC – Professional Diamond Cutting je naziv pod kojim radimo. Voditelj obrade osobnih podataka je ${owner}.`,
          `Za sva pitanja o privatnosti pišite na ${SITE.email} ili nazovite ${SITE.phoneDisplay}.`,
        ],
      },
      {
        h: 'Pregledavanje stranice',
        p: [
          'Stranicu možete pregledavati bez registracije i bez davanja osobnih podataka. Osobne podatke dobivamo samo ako nam ih sami pošaljete: obrascem, e-mailom, telefonom ili WhatsAppom.',
        ],
      },
      {
        h: 'Obrazac za upit',
        p: [
          'Kad pošaljete upit, primamo ime, telefon, e-mail, mjesto radova, opis posla i fotografije koje priložite. Koristimo ih samo da odgovorimo na upit i pripremimo ponudu. Pravna osnova je vaš zahtjev za ponudom (radnje prije sklapanja ugovora).',
          'Obrazac tehnički prima Netlify, pružatelj hostinga ove stranice, a kopija upita stiže nam e-mailom. Upit čuvamo dok traje dogovor oko posla, a ako posao ugovorimo, onoliko koliko propisi traže za poslovnu dokumentaciju. Na zahtjev ga brišemo ranije, ako nas propisi ne obvezuju da ga čuvamo.',
          'Podatke ne prodajemo i ne dajemo drugima za njihov marketing.',
        ],
      },
      {
        h: 'Telefon, e-mail i WhatsApp',
        p: [
          'Ako nam se javite telefonom, e-mailom ili WhatsAppom, koristimo vaš broj ili adresu i poruku samo za dogovor oko posla. Za poruke preko WhatsAppa vrijede i pravila tvrtke Meta, koja tu uslugu pruža.',
        ],
      },
      {
        h: 'Chat asistent',
        p: [
          'Poruke iz chata šaljemo Googleovom servisu Gemini kako bi asistent mogao odgovoriti. Ne upisujte u chat osobne podatke. Za ponudu nam se javite telefonom, WhatsAppom ili obrascem.',
        ],
      },
      {
        h: 'Što su kolačići',
        p: [
          'Kolačići su male tekstualne datoteke koje stranica sprema u vaš preglednik. Neki su nužni da stranica radi i pamti vaš izbor, a neki služe za mjerenje posjeta i oglasa.',
          'Kolačiće Google Analyticsa i Google Adsa uključujemo samo ako kliknete „Prihvaćam“ u traci koja se pojavi pri prvom posjetu. Ako kliknete „Samo nužni“, ti kolačići se ne postavljaju, a Google prima samo osnovne podatke bez kolačića (npr. da je stranica otvorena). Svoj izbor možete promijeniti bilo kada gumbom ispod ili poveznicom „Kolačići“ na dnu stranice.',
          'Pravna osnova za kolačiće za mjerenje je vaš pristanak. Pristanak možete povući jednako lako kao što ste ga dali.',
        ],
        table: {
          head: ['Naziv', 'Tko ga postavlja', 'Čemu služi', 'Trajanje'],
          rows: [
            ['pdc-consent', 'pdc.hr (spremnik preglednika)', 'Pamti vaš izbor kolačića. Nužan.', 'Dok ga ne obrišete'],
            ['pdc-lang', 'pdc.hr (spremnik preglednika)', 'Pamti odabrani jezik. Nužan.', 'Dok ga ne obrišete'],
            ['_ga, _ga_*', 'Google Analytics', 'Broji posjete i razlikuje posjetitelje. Samo uz pristanak.', '2 godine'],
            ['_gcl_au', 'Google Ads', 'Mjeri preko kojih oglasa stižu upiti. Samo uz pristanak.', '3 mjeseca'],
          ],
        },
      },
      {
        h: 'Kako obrisati kolačiće',
        p: [
          'Kolačiće možete obrisati ili blokirati u postavkama svog preglednika (Chrome, Safari, Firefox, Edge). Ako blokirate sve kolačiće, stranica će i dalje raditi, ali će vas traka za kolačiće pitati pri svakom posjetu.',
        ],
      },
      {
        h: 'Prijenos podataka izvan EU',
        p: [
          'Netlify i Google su američke tvrtke, pa se podaci mogu prenijeti u SAD. Ti pružatelji za takav prijenos koriste mehanizme koje propisuje Opća uredba o zaštiti podataka (GDPR), na primjer standardne ugovorne klauzule.',
        ],
      },
      {
        h: 'Vaša prava',
        p: [
          'Imate pravo na informaciju koje podatke o vama imamo, na ispravak, brisanje i ograničenje obrade, pravo na prenosivost podataka te pravo prigovora na obradu.',
          `Zahtjev pošaljite na ${SITE.email}. Odgovaramo najkasnije u roku od mjesec dana. Ako smatrate da vaše podatke obrađujemo nezakonito, možete podnijeti pritužbu Agenciji za zaštitu osobnih podataka (azop.hr).`,
        ],
      },
    ],
  },
  en: {
    title: 'Privacy policy and cookies',
    lead: 'What data pdc.hr collects, why, how long we keep it, and how you can control cookies.',
    updated: 'Last updated: 7 Dec 2026.',
    settings: 'Change cookie settings',
    blocks: [
      {
        h: 'Who we are',
        p: [
          `PDC – Professional Diamond Cutting is the name we trade under. The data controller is ${owner}, Croatia.`,
          `For any privacy question write to ${SITE.email} or call ${SITE.phoneDisplay}.`,
        ],
      },
      { h: 'Browsing the site', p: ['You can browse the site without registering or giving any personal data. We only receive personal data that you send us yourself: through the form, by e-mail, phone or WhatsApp.'] },
      {
        h: 'Enquiry form',
        p: [
          'When you send an enquiry we receive your name, phone, e-mail, job location, description and any photos. We use them only to answer and prepare a quote. The legal basis is your request for a quote (steps before entering a contract).',
          'The form is received by Netlify, this site’s hosting provider, and a copy is e-mailed to us. We keep the enquiry while we discuss the job and, if we agree on it, as long as the law requires for business records. On request we delete it earlier, unless the law requires us to keep it.',
          'We do not sell your data or pass it on to others for their marketing.',
        ],
      },
      { h: 'Phone, e-mail and WhatsApp', p: ['If you contact us by phone, e-mail or WhatsApp, we use your number or address and message only to arrange the job. Messages sent through WhatsApp are also subject to the terms of Meta, which provides that service.'] },
      { h: 'Chat assistant', p: ['Chat messages are sent to Google’s Gemini service so the assistant can reply. Please do not type personal data in the chat.'] },
      {
        h: 'What cookies are',
        p: [
          'Cookies are small text files a website stores in your browser. Some are needed for the site to work and remember your choice; others measure visits and ads.',
          'We only turn on Google Analytics and Google Ads cookies if you click “Accept” in the bar shown on your first visit. If you click “Necessary only”, those cookies are not set and Google receives only basic cookieless signals (for example that a page was opened). You can change your choice at any time with the button below or the “Cookies” link at the bottom of every page.',
          'The legal basis for measurement cookies is your consent, which you can withdraw as easily as you gave it.',
        ],
        table: {
          head: ['Name', 'Set by', 'Purpose', 'Duration'],
          rows: [
            ['pdc-consent', 'pdc.hr (browser storage)', 'Remembers your cookie choice. Necessary.', 'Until you delete it'],
            ['pdc-lang', 'pdc.hr (browser storage)', 'Remembers the chosen language. Necessary.', 'Until you delete it'],
            ['_ga, _ga_*', 'Google Analytics', 'Counts visits and tells visitors apart. Consent only.', '2 years'],
            ['_gcl_au', 'Google Ads', 'Measures which ads bring enquiries. Consent only.', '3 months'],
          ],
        },
      },
      { h: 'How to delete cookies', p: ['You can delete or block cookies in your browser settings (Chrome, Safari, Firefox, Edge). If you block all cookies the site still works, but the cookie bar will ask you on every visit.'] },
      { h: 'Transfers outside the EU', p: ['Netlify and Google are US companies, so data may be transferred to the USA. These providers use the safeguards required by the GDPR for such transfers, such as standard contractual clauses.'] },
      {
        h: 'Your rights',
        p: [
          'You have the right to know what data we hold about you, and to correction, deletion, restriction of processing, data portability and to object to processing.',
          `Send your request to ${SITE.email}. We reply within one month at the latest. You may also complain to the Croatian data protection authority (azop.hr).`,
        ],
      },
    ],
  },
  de: {
    title: 'Datenschutzerklärung und Cookies',
    lead: 'Welche Daten pdc.hr erhebt, wozu, wie lange wir sie speichern und wie Sie Cookies steuern können.',
    updated: 'Zuletzt geändert: 7. 12. 2026.',
    settings: 'Cookie-Einstellungen ändern',
    blocks: [
      {
        h: 'Wer wir sind',
        p: [
          `PDC – Professional Diamond Cutting ist unser Handelsname. Verantwortlicher ist ${owner}, Kroatien.`,
          `Bei Fragen zum Datenschutz schreiben Sie an ${SITE.email} oder rufen Sie ${SITE.phoneDisplay} an.`,
        ],
      },
      { h: 'Besuch der Website', p: ['Sie können die Website ohne Registrierung und ohne Angabe persönlicher Daten nutzen. Persönliche Daten erhalten wir nur, wenn Sie sie uns selbst senden: per Formular, E-Mail, Telefon oder WhatsApp.'] },
      {
        h: 'Anfrageformular',
        p: [
          'Mit Ihrer Anfrage erhalten wir Name, Telefon, E-Mail, Ort, Beschreibung und beigefügte Fotos. Wir nutzen sie nur, um zu antworten und ein Angebot zu erstellen. Rechtsgrundlage ist Ihre Anfrage (vorvertragliche Maßnahmen).',
          'Das Formular empfängt Netlify (Hosting dieser Seite), eine Kopie erhalten wir per E-Mail. Wir bewahren die Anfrage auf, solange wir den Auftrag besprechen, und bei Auftrag so lange, wie es das Gesetz für Geschäftsunterlagen verlangt. Auf Wunsch löschen wir sie früher, sofern keine gesetzliche Pflicht entgegensteht.',
          'Wir verkaufen Ihre Daten nicht und geben sie nicht für fremde Werbung weiter.',
        ],
      },
      { h: 'Telefon, E-Mail und WhatsApp', p: ['Wenn Sie uns per Telefon, E-Mail oder WhatsApp kontaktieren, nutzen wir Ihre Nummer oder Adresse und Nachricht nur zur Absprache des Auftrags. Für WhatsApp gelten zusätzlich die Bedingungen von Meta, das diesen Dienst anbietet.'] },
      { h: 'Chat-Assistent', p: ['Chat-Nachrichten werden an Googles Dienst Gemini gesendet, damit der Assistent antworten kann. Bitte geben Sie im Chat keine persönlichen Daten ein.'] },
      {
        h: 'Was Cookies sind',
        p: [
          'Cookies sind kleine Textdateien, die eine Website in Ihrem Browser speichert. Manche sind nötig, damit die Seite funktioniert und sich Ihre Auswahl merkt, andere messen Besuche und Anzeigen.',
          'Cookies von Google Analytics und Google Ads aktivieren wir nur, wenn Sie in der Leiste beim ersten Besuch „Akzeptieren“ klicken. Bei „Nur notwendige“ werden diese Cookies nicht gesetzt, und Google erhält nur einfache cookielose Signale (z. B. dass eine Seite geöffnet wurde). Sie können Ihre Auswahl jederzeit mit der Schaltfläche unten oder über den Link „Cookies“ unten auf jeder Seite ändern.',
          'Rechtsgrundlage für Mess-Cookies ist Ihre Einwilligung, die Sie so einfach widerrufen können, wie Sie sie erteilt haben.',
        ],
        table: {
          head: ['Name', 'Gesetzt von', 'Zweck', 'Dauer'],
          rows: [
            ['pdc-consent', 'pdc.hr (Browserspeicher)', 'Merkt sich Ihre Cookie-Auswahl. Notwendig.', 'Bis Sie ihn löschen'],
            ['pdc-lang', 'pdc.hr (Browserspeicher)', 'Merkt sich die gewählte Sprache. Notwendig.', 'Bis Sie ihn löschen'],
            ['_ga, _ga_*', 'Google Analytics', 'Zählt Besuche und unterscheidet Besucher. Nur mit Einwilligung.', '2 Jahre'],
            ['_gcl_au', 'Google Ads', 'Misst, über welche Anzeigen Anfragen kommen. Nur mit Einwilligung.', '3 Monate'],
          ],
        },
      },
      { h: 'Cookies löschen', p: ['Sie können Cookies in den Einstellungen Ihres Browsers löschen oder blockieren (Chrome, Safari, Firefox, Edge). Wenn Sie alle Cookies blockieren, funktioniert die Seite weiter, aber die Cookie-Leiste fragt bei jedem Besuch erneut.'] },
      { h: 'Übermittlung außerhalb der EU', p: ['Netlify und Google sind US-Unternehmen, daher können Daten in die USA übermittelt werden. Diese Anbieter nutzen dafür die von der DSGVO vorgesehenen Garantien, etwa Standardvertragsklauseln.'] },
      {
        h: 'Ihre Rechte',
        p: [
          'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.',
          `Senden Sie Ihre Anfrage an ${SITE.email}. Wir antworten spätestens innerhalb eines Monats. Beschwerden können Sie bei der kroatischen Datenschutzbehörde (azop.hr) einreichen.`,
        ],
      },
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
          <p className="small mt-3 text-fg-3">{c.updated}</p>
          <div className="mt-12 max-w-3xl">
            {c.blocks.map((b) => (
              <div key={b.h} className="border-t border-rule py-8">
                <h2 className="display-md text-xl sm:text-2xl">{b.h}</h2>
                {b.p.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-3 text-fg-2">{p}</p>
                ))}
                {b.table && (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-base">
                      <thead>
                        <tr>
                          {b.table.head.map((h) => (
                            <th key={h} scope="col" className="border-b border-rule py-2 pr-4 font-semibold text-fg">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.table.rows.map((r) => (
                          <tr key={r[0]}>
                            {r.map((cell, i) => (
                              <td key={i} className={`border-b border-rule py-2 pr-4 align-top ${i === 0 ? 'whitespace-nowrap font-semibold text-fg' : 'text-fg-2'}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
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
