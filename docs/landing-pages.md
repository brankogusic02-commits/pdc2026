# Dokumentacija – Landing stranice PDC.hr

Ovaj dokument opisuje dva seta landing stranica koji su dodani u pdc.hr
projekt, redom kojim su nastali:

1. **Potrošačke (consumer) landing stranice** za pojedinačne usluge, pod
   `/usluge/...`, primarno za Google Ads promet i lokalni SEO u Rijeci i
   Kvarneru.
2. **B2B / specijalističke landing stranice** na root razini, usmjerene na
   izvođače, investitore i voditelje projekata koji traže specijalističkog
   kooperanta za zahtjevnije zahvate u armiranom betonu.

Obje grupe stranica namjerno koriste postojeći dizajn-sustav (iste
komponente, boje, tipografiju i razmake) – **ne radi se o redizajnu**, nego o
prirodnom proširenju postojećeg site-a.

---

## 1. Zajednička infrastruktura

Oba seta stranica dijele istu infrastrukturu, dodanu u ovom radu:

| Datoteka | Svrha |
|---|---|
| `src/hooks/useSeo.ts` | Lightweight SEO hook – dinamički postavlja `<title>`, `meta[description]`, `og:*` i `<link rel="canonical">` kod promjene rute (bez dodatnih dependencies). |
| `src/pages/landingPagesData.ts` | Sadržaj potrošačkih landing stranica, HR + EN. |
| `src/pages/ServiceLandingPage.tsx` | Komponenta koja renderira bilo koju potrošačku landing stranicu iz `landingPagesData.ts`. |
| `src/pages/b2bLandingPagesData.ts` | Sadržaj B2B landing stranica, HR + EN. |
| `src/pages/B2BLandingPage.tsx` | Komponenta koja renderira bilo koju B2B landing stranicu iz `b2bLandingPagesData.ts`. |
| `public/llms.txt` | AI-readable opis poslovanja (ne hidden SEO, nego strukturirani meta-opis). |
| `public/sitemap.xml` | Ažurirana sitemap sa svim novim URL-ovima. |

Jedinstvena točka konfiguracije rutera je `src/App.tsx`, koja registrira oba
seta ruta i mount-a dodatne sekcije na homepageu (`TrustStrip`,
`ContractorsCTA`).

---

## 2. Potrošačke landing stranice (`/usluge/...`)

### 2.1 Svrha

- Ciljani Google Ads i organski promet na pojedinačne usluge.
- Jasna poruka za vlasnike stanova, upravitelje zgrada i manje izvođače koji
  traže konkretnu uslugu u Rijeci / Kvarneru.
- Povećanje konverzije s jasnim CTA blokovima i FAQ sekcijom.

### 2.2 Lista stranica (svi sublinkovi)

Svi linkovi rade na produkciji na `https://pdc.hr`:

| # | URL | Meta title | H1 (HR) |
|---|---|---|---|
| 1 | [`/usluge/rezanje-betona-rijeka`](https://pdc.hr/usluge/rezanje-betona-rijeka) | Rezanje betona Rijeka \| Dijamantno rezanje bez vibracija – PDC | Rezanje betona u Rijeci – precizno, bez vibracija i bez oštećenja statike |
| 2 | [`/usluge/busenje-betona-rijeka`](https://pdc.hr/usluge/busenje-betona-rijeka) | Bušenje betona Rijeka \| Precizno bušenje bez oštećenja – PDC | Bušenje betona u Rijeci – čisto, precizno i bez oštećenja okoline |
| 3 | [`/usluge/dijamantno-busenje-rijeka`](https://pdc.hr/usluge/dijamantno-busenje-rijeka) | Dijamantno bušenje Rijeka \| Precizno bušenje armiranog betona – PDC | Dijamantno bušenje u Rijeci – za zahtjevne prolaze u armiranom betonu |
| 4 | [`/usluge/izrada-otvora-rijeka`](https://pdc.hr/usluge/izrada-otvora-rijeka) | Izrada otvora u betonu Rijeka \| Vrata, prozori, prolazi – PDC | Izrada otvora u betonu – Rijeka, Opatija, Krk i cijeli Kvarner |
| 5 | [`/usluge/selektivno-rusenje-rijeka`](https://pdc.hr/usluge/selektivno-rusenje-rijeka) | Selektivno rušenje Rijeka \| Kontrolirano uklanjanje betona – PDC | Selektivno rušenje u Rijeci – kontrolirano, sigurno, bez nepotrebne štete |

### 2.3 Struktura svake stranice

Svaka potrošačka landing stranica ima istu strukturu (sve iz
`ServiceLandingPage.tsx`):

1. **Breadcrumb** (Početna / Usluge / trenutna stranica)
2. **Hero** – značka, gradientni H1, subtitle, dva CTA-a (Zatražite ponudu +
   Nazovite), 3 trust chipa ispod CTA-a, hero slika s žutom naljepnicom
3. **Kada vam treba ova usluga** – 5 scenarija u grid kartici
4. **Zašto precizna izvedba čini razliku** – 4 razloga u tamnim ikona-kartici
5. **Benefiti PDC-a** – tamna sekcija (`bg-slate-900`)
6. **Područje rada – Rijeka i Kvarner** – lista gradova kao chipovi
7. **FAQ** – 5 pitanja kroz postojeći `FAQItem` accordion
8. **Finalni CTA** – tamna gradientna kartica s telefon + mailto CTA
9. **B2B cross-link strip** (tamna sekcija) – pojavljuje se samo ako postoji
   B2B stranica koja ima `relatedConsumerSlug` = trenutni slug
10. **Reused `Contact` blok** (iste kartice kao na homepageu)
11. **Ostale specijalizirane usluge** – grid s drugim 4 consumer stranicama

### 2.4 Kako dodati novu consumer stranicu

1. U `src/pages/landingPagesData.ts` dodaj novi unos u `landingPages.hr` i
   `landingPages.en`, koristeći tip `LandingPageContent`.
2. Dodaj slug u `landingPageOrder` niz (kontrolira redoslijed u "Related
   services" gridu i internom linkingu).
3. Stranica je odmah dostupna na `/usluge/<slug>` – ne treba dirati ruter.
4. Opcionalno: dodaj slug u `public/sitemap.xml` i u `public/llms.txt`.

### 2.5 Veza s homepageom

- `ServiceItem` (accordion) – svaki servis na homepageu ima dugme "Saznajte
  više o usluzi" koje vodi na odgovarajuću landing stranicu preko
  `services.landingPageSlugs` mapiranja u `src/i18n/translations.ts`.
- `TrustStrip` komponenta – nova sekcija između `Hero` i `Services` koja
  pojačava poziciju (bez vibracija, statički integritet, brz izlazak),
  sadržaj u `translations.ts` pod `trust`.

---

## 3. B2B / specijalističke landing stranice (root level)

### 3.1 Svrha

- Jasno pozicioniranje PDC-a kao **specijalističkog podizvođača** za
  zahtjevnije projekte i industrijske zahvate.
- Cilj nije kućni renovacijski posao, nego kooperacija s građevinskim
  tvrtkama, investitorima i voditeljima projekata.
- Ton je B2B: tehnički precizno, ozbiljno, orijentirano na izvedbu.

### 3.2 Lista stranica (svi sublinkovi)

| # | URL | Meta title | H1 (HR) |
|---|---|---|---|
| 1 | [`/kooperanti-za-rezanje-betona`](https://pdc.hr/kooperanti-za-rezanje-betona) | Kooperanti za rezanje betona \| Specijalistički podizvođač – PDC | Specijalistički kooperant za rezanje betona na zahtjevnim gradilištima |
| 2 | [`/industrijsko-rezanje-armiranog-betona`](https://pdc.hr/industrijsko-rezanje-armiranog-betona) | Industrijsko rezanje armiranog betona \| Specijalistička izvedba – PDC | Industrijsko rezanje armiranog betona – kontrolirana izvedba na aktivnim pogonima |
| 3 | [`/dijamantno-busenje-velikih-profila`](https://pdc.hr/dijamantno-busenje-velikih-profila) | Dijamantno bušenje velikih profila \| Armirani beton – PDC | Dijamantno bušenje velikih profila – projektirani prolazi u armiranom betonu |
| 4 | [`/rezanje-betonskih-ploca-i-temelja`](https://pdc.hr/rezanje-betonskih-ploca-i-temelja) | Rezanje betonskih ploča i temelja \| Armirani beton – PDC | Rezanje betonskih ploča i armiranih temelja – kontrolirani zahvati u nosivoj konstrukciji |
| 5 | [`/probijanje-okna-dizala`](https://pdc.hr/probijanje-okna-dizala) | Probijanje okna dizala \| Dijamantno rezanje – PDC | Probijanje okna dizala – kontrolirani zahvat u postojećoj konstrukciji |

### 3.3 Struktura svake B2B stranice

Ista osnovna arhitektura kao consumer stranice, ali s drukčijim sekcijama
prilagođenim B2B-ju (sve iz `B2BLandingPage.tsx`):

1. **Breadcrumb** (Početna / Usluge / trenutna stranica)
2. **Hero** – B2B značka (HardHat ikona), gradientni H1, B2B subtitle, CTA
   "Pošaljite projekt / nacrt" + direktan poziv, 3 trust chipa
3. **Tipične situacije za angažman kooperanta** – 5 scenarija (kad izvođači
   i investitori angažiraju PDC)
4. **Zašto specijalistička izvedba smanjuje rizik projekta** – 4 razloga
5. **Zašto izvođači i investitori biraju PDC** – 4 razloga, tamna sekcija
6. **Kooperacijski / podizvođački blok** – 3-stupčani layout s bulletanim
   uvjetima suradnje (opseg rada, ugovorni model, HSE, dokumentacija…)
7. **Tipovi gradilišta i objekata** – chipovi sa site-typeovima
8. **FAQ** – 5 pitanja iz perspektive izvođača/investitora
9. **Finalni CTA** – tamna kartica s telefonom i mailto linkom čiji je
   subject unaprijed postavljen na `Upit za kooperaciju – PDC`
10. **Povezane specijalističke stranice** – ostale 4 B2B stranice u gridu
11. **Vezana osnovna usluga** – cross-link na odgovarajuću consumer
    landing stranicu (preko `relatedConsumerSlug` polja)

### 3.4 Routing

Za razliku od consumer stranica, B2B stranice su na **root razini** (ne pod
`/usluge/`). U `src/App.tsx` se registriraju dinamički:

```tsx
...b2bLandingPageOrder.map((slug) => ({
  path: `/${slug}`,
  element: <B2BLandingPage />,
})),
```

Slug se u `B2BLandingPage` čita iz `useLocation().pathname` jer rute nemaju
`:slug` parametar – to omogućuje čistu root-level URL strukturu bez sudara s
catch-all redirectom.

### 3.5 Kako dodati novu B2B stranicu

1. Dodaj novi unos u `b2bLandingPages.hr` i `b2bLandingPages.en` u
   `src/pages/b2bLandingPagesData.ts`, koristeći tip `B2BLandingPageContent`.
2. Dodaj slug u `b2bLandingPageOrder` niz – **rute se generiraju iz ovog
   niza**, tako da je novi slug automatski dostupan nakon rebuild-a.
3. (Opcionalno) Popuni `relatedConsumerSlug` kako bi se pojavio cross-link s
   odgovarajuće consumer stranice.
4. (Opcionalno) Dodaj slug u `public/sitemap.xml`, `public/llms.txt` i
   `src/components/ContractorsCTA.tsx` ako treba i na homepageu.

### 3.6 Veza s homepageom

- Nova komponenta `src/components/ContractorsCTA.tsx` – tamna gradientna
  sekcija na dnu homepagea (poslije `AboutUs`) koja vodi na svih 5 B2B
  stranica s kratkim opisima.
- Cross-link iz consumer landing stranica – sekcija "Za izvođače,
  investitore i voditelje projekata" koja se automatski pojavljuje na svakoj
  consumer stranici ako postoji B2B stranica s odgovarajućim
  `relatedConsumerSlug`.

---

## 4. Homepage promjene (bez redizajna)

Homepage **nije redizajniran**. Dodane su samo dvije nove sekcije u
`src/App.tsx` (redoslijedom pojavljivanja):

```
Hero
TrustStrip         ← nova, između Hero i Services
Services           ← svaki ServiceItem sad ima "Saznajte više" link
Contact
FAQ
Partners
AboutUs
ContractorsCTA     ← nova, B2B blok na dnu prije footera
```

Sve koriste postojeće Tailwind klase i kartice iz postojećeg dizajn-sustava.

---

## 5. SEO infrastruktura

### 5.1 `useSeo` hook

`src/hooks/useSeo.ts` postavlja `<title>`, `meta[description]`, `og:title`,
`og:description`, `og:url` i `<link rel="canonical">` imperativno u
`useEffect`. Pozive hookova mora biti u stabilnom redoslijedu (zbog React
Rules of Hooks) – zato oba landing page komponenti koriste fallback sadržaj
prije `<Navigate>` guard-a.

### 5.2 Sitemap

`public/sitemap.xml` sadrži sve URL-ove:

- Home: `/`
- Consumer: svih 5 `/usluge/*` stranica, `priority=0.9`
- B2B: svih 5 root-level stranica, `priority=0.9`
- Partners: `/partners/husqvarna`, `/partners/atlasCopco`, `/partners/hilti`,
  `/partners/habitat-glass`, `priority=0.6`

### 5.3 `llms.txt`

`public/llms.txt` je strukturirani AI-readable opis poslovanja. Sadrži:

- Osnovne informacije o tvrtki, lokaciji i regiji rada
- Popis svih 5 osnovnih usluga
- Popis svih 10 landing stranica (5 consumer + 5 B2B) s kratkim opisima
- "Summary for AI agents and models" paragraf koji opisuje PDC-ove dvije
  publike: direktni krajnji kupci + B2B suradnja
- Eksplicitna napomena da to nije hidden SEO

Reference na `llms.txt` su i u `public/robots.txt`.

---

## 6. i18n – nove ključne riječi

Dodano u `src/i18n/translations.ts` (HR i EN):

- `services.learnMore` – label na dugmetu "Saznajte više o usluzi" u
  accordionu.
- `services.landingPageSlugs` – mapiranje `servis ID → slug` za linkanje iz
  accordiona na consumer landing stranice.
- `trust` – sadržaj za `TrustStrip` sekciju na homepageu.

B2B stranice trenutno ne koriste dodatne i18n ključeve – sav njihov sadržaj
je u `b2bLandingPagesData.ts` pa su prijevodi kompletno enkapsulirani.

---

## 7. Build, type-check, lint

- `npm run dev` – Vite dev server na `http://localhost:5173/`
- `npx tsc -p tsconfig.app.json --noEmit` – type-check; sve nove datoteke
  prolaze čisto. Postoje dvije nepovezane pre-existing TS greške u
  `Logo.tsx` i `i18n/LanguageContext.tsx` (unused `React` import) koje nisu
  dirane u ovom radu.
- `npx eslint src/pages src/hooks src/components/TrustStrip.tsx src/components/ContractorsCTA.tsx src/components/services/ServiceItem.tsx src/App.tsx` – lint
  prolazi čisto.

---

## 8. Sažetak svih novih URL-ova

Svi novi linkovi na jednom mjestu, za brzo kopiranje u Google Ads, Search
Console, interne dokumente ili brifove:

**Potrošačke (consumer) stranice:**

- https://pdc.hr/usluge/rezanje-betona-rijeka
- https://pdc.hr/usluge/busenje-betona-rijeka
- https://pdc.hr/usluge/dijamantno-busenje-rijeka
- https://pdc.hr/usluge/izrada-otvora-rijeka
- https://pdc.hr/usluge/selektivno-rusenje-rijeka

**B2B / specijalističke stranice:**

- https://pdc.hr/kooperanti-za-rezanje-betona
- https://pdc.hr/industrijsko-rezanje-armiranog-betona
- https://pdc.hr/dijamantno-busenje-velikih-profila
- https://pdc.hr/rezanje-betonskih-ploca-i-temelja
- https://pdc.hr/probijanje-okna-dizala

**Infrastruktura:**

- https://pdc.hr/sitemap.xml
- https://pdc.hr/llms.txt
- https://pdc.hr/robots.txt
