# Dizajn 08: Tamni premium stroj

## Ideja
Stranica je složena kao katalog vrhunske opreme: hala noću, strojevi pod gradilišnim reflektorom, podaci otisnuti kao na tipskoj pločici stroja. Tamno je, ali ne crno: tonovi su uzeti s plavo-čeličnih Husqvarna fotografija, a obrazac za upit stoji na jedinoj svijetloj plohi, "poliranom betonu". Brušenje je izvučeno naprijed: prvo u izborniku, prva kartica u uslugama i najveća sekcija naslovnice.

## Paleta
- Hala `#141D26` (osnova), Hala duboka `#0C141B` (zaglavlje, podnožje, oprema), Hala svjetlija `#1B2631`
- Petrol `#0F2429` (sve o brušenju: mokri beton)
- Polirani beton `#DDE2E3` (kontakt i obrazac, tamni tekst)
- PDC žuta `#F6C11F` iz loga: samo za radnje (poziv, klizač, oznake razine)
- Svjetlo reflektora `#FFE7B3`: mjere i brojke, da žuta ne nosi sve

## Fontovi
Jedna obitelj, Encode Sans (varijabilni, self-hostan u `public/fonts`, bez Google Fonts poziva): naslovi u širokom rezu (125 %), tekst u normalnom, mjere u uskom s tabličnim brojkama. Nema monospacea ni natpisa velikim slovima.

## Jedna upečatljiva stvar
Uzorci poda. Četiri Superfloor izgleda nacrtana su kao SVG uzorci: dubina brušenja određuje koliko se kamenog zrna vidi, razina poliranja koliko je oštar odraz prozora na podu. Kupac odmah vidi razliku između mat i visokog sjaja, bez ijedne izmišljene fotografije (uz uzorke piše da je prikaz shematski).

Uz to, jedini inscenirani pokret: pri otvaranju stranice fotografija u zaglavlju "upali se" kao halogeni reflektor (poštuje prefers-reduced-motion).

## Ostale odluke
- Činjenice s naslovnice su na "tipskoj pločici" sa zakovicama umjesto reda velikih brojki.
- Kataloške fotografije strojeva na bijeloj pozadini stoje na svijetlom postolju, da se ne režu i ne bodu s tamnom stranicom.
- Glavni gumb ima jedan odrezan kut, kao strojno obrađen dio.
- Na stranicama usluga dodana je druga fotografija niže na stranici, da dugi tekst ne ostane bez slike.

## Što sam namjerno izbjegao
- Gotovo crnu pozadinu (#0B0B0B, #111) s jednim kiselim akcentom
- Numerirane sekcije 01/02/03 (brojevi su ostali samo na stvarnim koracima postupka)
- Natpise velikim slovima iznad naslova, monospace etikete, točke-razdjelnike i strelice u tekstu
- Identične zaobljene kartice sa sjenom i ulazne animacije na svakoj sekciji
- Bojanje jedne riječi u naslovu

## Dorada po željama vlasnika (prosinac 2026.)
- **Crtež presjeka poda** (preuzet iz dizajna 01, `src/ui/FloorSection.tsx`): lijevo "Prije" s neravnom cementnom korom, desno "Poslije" sa žuto označenim skinutim slojem, crvenom linijom brušene površine (`#E03C18`) i zrnom prerezanim u ravnini. Beton je svijetlosiv, zrno u pet tonova s tamnim obrisom. Stoji na naslovnici ispod naslova "Beton koji je već tu, samo bolji" i na stranicama brušenja; na mobitelu je crtan u krupnijem mjerilu. Natpisi i legenda su HTML tekst od 16 do 18 px, na hr/en/de.
- **Recenzije odmah ispod heroja**, u traci koja polako klizi zdesna nalijevo (`src/ui/Reviews.tsx`, oko 20 px u sekundi). Staje na hover i fokus, ima gumb "Zaustavi traku", a uz prefers-reduced-motion je obična lista koja se skrola rukom. Kopije kartica za petlju su `aria-hidden`. Veličina slova prati duljinu recenzije, pa kratke i duge popune kartice iste visine. Ocjene bez teksta (Lovro Skender, Tea Mlinarić) dijele jednu karticu s imenom i zvjezdicama, bez izmišljenog teksta.
- **Fotografija klijenta** (`public/img/recenzija-zidna-pila`, 716 px): na kartici recenzije Sebastiana Lleshdedaja i, uz njegovu recenziju, kao zasebna sekcija na stranici Rezanje betona Rijeka. Potpis "Fotografija klijenta iz Google recenzije", nikad šira od 716 px.
- **Čitljivost**: osnovni tekst 18 px (bio 17), sitni tekst 16 px (bio 15), ništa ispod 15 px.
- **Mobitel**: niža fotografija u zaglavlju i niža traka za kolačiće, pa su gumbi za poziv i WhatsApp vidljivi u prvom ekranu i novom posjetitelju.

## Crteži koji se crtaju skrolanjem (prosinac 2026.)
Na vlasnikovu želju, po uzoru na stranice koje je pokazao, naslovnica je dobila tehničke crteže. Boje i font su ostali: svijetle linije na tamnoj hali, žuta za radnje, crvena (`#E03C18`) samo za rez.
- **Zaglavlje** (`HeroSheet` u `src/ui/blueprint/drawings.tsx`): umjesto fotografije stoji pogled na zid s novim otvorom, rupama i linijom brušenog poda. Crta se jednom, pri otvaranju stranice.
- **Što radimo** (`ServiceScenes.tsx`): rezanje, bušenje i brušenje su tri scene. Na velikom ekranu scena stoji na mjestu dok se crtež odvija skrolanjem; na mobitelu se crta dok prolazi ekranom. Tekstovi i linkovi usluga su isti kao prije.
- **Gdje radimo** (`AreaMap.tsx`): prvo se nacrta Hrvatska, zatim Kvarner s mjestima. Obris je iz javnih podataka Natural Earth (`src/content/croatiaMap.ts`), shematski.
- **Podnožje**: veliki natpis PDC koji se ispuni žutom, na svim stranicama.
- Bez JavaScripta i uz prefers-reduced-motion svi su crteži odmah gotovi i ništa se ne zaustavlja. Na mobitelu su sitne bilješke u crtežima skrivene, a mjere uvećane.
- Time su namjerno vraćene oznake u crtežima, koje je prvotni dizajn izbjegavao.

## Što nije dirano
Tekstovi i činjenice, SEO, praćenje, logika i polja obrasca, rute, CSP. U `src/site.ts` dodane su četiri Google recenzije koje je odobrio vlasnik (dvije s tekstom, dvije samo s ocjenom). Dodani su samo kratki UI natpisi (hr/en/de): napomena uz shematske uzorke, legenda crteža, potpis i opis fotografije klijenta, gumb za zaustavljanje trake i "Foto: Husqvarna".
