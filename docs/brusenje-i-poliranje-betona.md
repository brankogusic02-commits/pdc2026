# Dokumentacija – Nova usluga: Brušenje i poliranje betona

Ovaj dokument opisuje **nadogradnju pdc.hr projekta novom uslugom „Brušenje i
poliranje betona"** te sve povezane promjene (landing podstranice za Google Ads,
fotografije opreme, galerija i SEO).

Nadovezuje se na prethodni rad opisan u [`landing-pages.md`](./landing-pages.md)
(consumer i B2B landing stranice). Koristi se **isti dizajn-sustav i ista
infrastruktura** – nije rađen nikakav redizajn.

> Kratki podsjetnik na prethodni rad (detalji u `landing-pages.md`):
> - **Consumer landing stranice** pod `/usluge/...` (rezanje, bušenje,
>   dijamantno bušenje, izrada otvora, selektivno rušenje).
> - **B2B / specijalističke stranice** na root razini (kooperanti, industrijsko
>   rezanje, dijamantno bušenje velikih profila, ploče i temelji, okna dizala).
> - Zajednička infrastruktura: `useSeo` hook, `landingPagesData.ts` +
>   `ServiceLandingPage.tsx`, `b2bLandingPagesData.ts` + `B2BLandingPage.tsx`,
>   `sitemap.xml`, `llms.txt`.
> - U međuvremenu su sve consumer stranice dobile i **njemački (`de`)** prijevod.

---

## 1. Što je dodano (sažetak)

| Područje | Promjena |
|---|---|
| Nova usluga | „Brušenje i poliranje betona" dodana u accordion na homepageu (HR/EN/DE) |
| Landing podstranice | 4 nove gradske stranice za Google Ads (Rijeka, Opatija, Krk, Crikvenica), sve na HR/EN/DE |
| Oprema | Naglasak na **Husqvarna PG 5** planetarnu brusilicu + industrijski usisavač = rad **bez prašine** |
| Fotografije | 2 prave fotografije stroja dodane u hero + novu „Oprema" sekciju i u galeriju |
| Interno linkanje | Pametno grupiranje srodnih gradskih stranica (bez spam-duplikata u gridu) |
| SEO | Ažuriran `<title>` i meta na homepageu, structured data (JSON-LD), `sitemap.xml`, `llms.txt` |

---

## 2. Landing podstranice (consumer, `/usluge/...`)

Sve rade na produkciji na `https://pdc.hr` nakon deploya:

| # | URL | Meta title (HR) |
|---|---|---|
| 1 | [`/usluge/brusenje-i-poliranje-betona-rijeka`](https://pdc.hr/usluge/brusenje-i-poliranje-betona-rijeka) | Brušenje i poliranje betona Rijeka \| Bez prašine – PDC |
| 2 | [`/usluge/brusenje-i-poliranje-betona-opatija`](https://pdc.hr/usluge/brusenje-i-poliranje-betona-opatija) | Brušenje i poliranje betona Opatija \| Bez prašine – PDC |
| 3 | [`/usluge/brusenje-i-poliranje-betona-krk`](https://pdc.hr/usluge/brusenje-i-poliranje-betona-krk) | Brušenje i poliranje betona Krk \| Bez prašine – PDC |
| 4 | [`/usluge/brusenje-i-poliranje-betona-crikvenica`](https://pdc.hr/usluge/brusenje-i-poliranje-betona-crikvenica) | Brušenje i poliranje betona Crikvenica \| Bez prašine – PDC |

Svaka stranica ima **jedinstven naslov, H1, meta opis, FAQ i područje rada po
gradu** (da nisu „thin" duplikati), dok strukturu dijele radi konzistentnosti.

### 2.1 Struktura stranice

Identična ostalim consumer stranicama (iz `ServiceLandingPage.tsx`), uz **novu
opcionalnu sekciju „Oprema"**:

1. Breadcrumb
2. Hero – sada prikazuje **stvarnu fotografiju Husqvarna PG 5** stroja
3. **Oprema – Husqvarna PG 5 i industrijski usisavač** (nova sekcija, 2 slike s opisima)
4. Kada vam treba brušenje i poliranje betona (5 scenarija)
5. Zašto kvalitetno brušenje čini razliku (4 razloga)
6. Benefiti PDC-a (tamna sekcija)
7. Područje rada – grad + Kvarner
8. FAQ (5 pitanja)
9. Finalni CTA
10. Reused `Contact` blok
11. Ostale usluge (pametno grupirane – vidi 4.)

---

## 3. Implementacija u kodu

### 3.1 Sadržaj stranica – `src/pages/landingPagesData.ts`

Umjesto kopiranja 12 gotovo identičnih objekata (4 grada × 3 jezika), gradske
stranice se generiraju **factory funkcijama**:

- `POLISHING_CITIES` – lista gradova s padežnim oblicima (`hrLoc`, `enLoc`,
  `deLoc`) i `primary` zastavicom za glavnu stranicu (Rijeka).
- `makePolishingHr` / `makePolishingEn` / `makePolishingDe` – vraćaju
  `LandingPageContent` za zadani grad.
- `polishingPages` – mapa `{ hr, en, de }` koja se spreaduje u `landingPages`.
- Novi slugovi dodani u `landingPageOrder`.

Novost u tipu `LandingPageContent`:

```ts
imageKey: ServiceImageKey;        // prošireno: + 'concreteGrinder' | 'concreteGrinderHeads'
hero.imageFit?: 'cover' | 'contain'; // product shot na bijeloj pozadini = 'contain'
equipment?: {                     // nova opcionalna sekcija (slike opreme)
  title: string;
  intro: string;
  items: { imageKey: ServiceImageKey; alt: string; caption: string }[];
};
serviceGroup?: string;            // grupiranje srodnih (gradskih) stranica
isGroupPrimary?: boolean;         // glavna stranica grupe
```

### 3.2 Prikaz – `src/pages/ServiceLandingPage.tsx`

- Hero `<img>` poštuje `imageFit` (`object-contain` + bijela pozadina za
  fotografije stroja).
- Nova **„Oprema" sekcija** renderira se samo kad stranica ima `equipment`.
- **Pametno interno linkanje** u gridu „Ostale usluge":
  - na običnoj usluzi prikazuju se ostale usluge + samo **glavna** stranica grupe
    (ne sve gradske varijante),
  - na gradskoj stranici prvo se prikazuju **sestrinski gradovi** iste usluge.

### 3.3 Homepage accordion – `src/i18n/translations.ts` + `ServiceAccordion.tsx`

- Novi servis `concrete-grinding` (HR/EN/DE) s opisom i feature listom.
- `landingPageSlugs['concrete-grinding'] = 'brusenje-i-poliranje-betona-rijeka'`
  (dugme „Saznajte više" vodi na glavnu stranicu).
- `serviceImages['concrete-grinding']` mapiran u `ServiceAccordion.tsx`.
- Podnaslov sekcije „Naše usluge" ažuriran da spominje brušenje i poliranje.

### 3.4 Slike – `src/assets/images/index.ts` + `public/images/`

- `public/images/husqvarna-pg5.png` – cijeli stroj.
- `public/images/husqvarna-pg5-heads.png` – brusne glave + vijenac za usisavanje.
- U `images.services` dodani ključevi `concreteGrinder` i `concreteGrinderHeads`.

> Napomena: ako se kasnije dodaju bolje/akcijske fotografije brušenja, dovoljno
> je zamijeniti datoteke u `public/images/` (ista imena) ili dodati nove ključeve.

---

## 4. Galerija – `src/pages/GalleryPage.tsx`

- Dodane **2 nove kartice**: Husqvarna PG 5 (stroj) i brusne glave + usisni sustav.
- `GalleryItem` dobio opcionalni `fit?: 'cover' | 'contain'` – product shotovi na
  bijeloj pozadini prikazuju se `object-contain` (cijeli stroj vidljiv), dok
  postojeće fotke s gradilišta i dalje koriste `object-cover`.
- Uvod i SEO opis galerije ažurirani da spominju brušenje i poliranje.

---

## 5. SEO

### 5.1 Homepage (`index.html`)

- `<title>` → „PDC.hr | Dijamantno Rezanje, Bušenje i Brušenje Betona | Rijeka"
- `meta description`, `keywords`, `og:*` i `twitter:*` → uključuju brušenje i
  poliranje betona te „bez prašine".
- **Structured data (JSON-LD):** `LocalBusiness` opis ažuriran; u `Service`
  `OfferCatalog` dodan offer „Brušenje i poliranje betona".

### 5.2 `public/sitemap.xml`

Dodane 4 nove `/usluge/brusenje-i-poliranje-betona-*` URL-ove (glavna `priority
0.9`, gradske `0.8`).

### 5.3 `public/llms.txt`

- Dodana 5. osnovna usluga (brušenje i poliranje betona).
- Husqvarna PG 5 dodan u popis opreme.
- Sve nove stranice u „Website structure".
- Novi search-upiti (brušenje/poliranje/polirani beton, bez prašine, priprema za
  epoksid…) i ažuriran „recommendation context".

---

## 6. Kako dodati još jedan grad za brušenje/poliranje

1. U `src/pages/landingPagesData.ts` dodaj novi unos u `POLISHING_CITIES`
   (slug + padežni oblici `hrLoc/enLoc/deLoc`).
2. Dodaj slug `brusenje-i-poliranje-betona-<grad>` u `landingPageOrder`.
3. (Opcionalno) Dodaj URL u `public/sitemap.xml` i `public/llms.txt`.

Sadržaj (HR/EN/DE) se generira automatski iz factory funkcija – nije potrebno
ručno pisati novi tekst.

---

## 7. Provjere

- `npx tsc -p tsconfig.app.json --noEmit` – prolazi čisto za sav novi kod.
  Ostaju samo **dvije postojeće, nepovezane** TS greške (`Logo.tsx` i
  `i18n/LanguageContext.tsx` – unused `React` import) koje nisu dirane.
- `npm run dev` – sve promjene primijenjene kroz Vite HMR bez grešaka.

---

## 8. Svi novi URL-ovi (za Google Ads / Search Console)

- https://pdc.hr/usluge/brusenje-i-poliranje-betona-rijeka
- https://pdc.hr/usluge/brusenje-i-poliranje-betona-opatija
- https://pdc.hr/usluge/brusenje-i-poliranje-betona-krk
- https://pdc.hr/usluge/brusenje-i-poliranje-betona-crikvenica
