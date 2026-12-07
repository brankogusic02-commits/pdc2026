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
- Recenzije s Googlea (samo dvije postojeće) dobile su vlastitu sekciju na naslovnici, odmah nakon brušenja.
- Na stranicama usluga dodana je druga fotografija niže na stranici, da dugi tekst ne ostane bez slike.

## Što sam namjerno izbjegao
- Gotovo crnu pozadinu (#0B0B0B, #111) s jednim kiselim akcentom
- Numerirane sekcije 01/02/03 (brojevi su ostali samo na stvarnim koracima postupka)
- Natpise velikim slovima iznad naslova, monospace etikete, točke-razdjelnike i strelice u tekstu
- Identične zaobljene kartice sa sjenom i ulazne animacije na svakoj sekciji
- Bojanje jedne riječi u naslovu

## Što nije dirano
Tekstovi i činjenice, SEO, praćenje, logika i polja obrasca, rute, CSP. Dodani su samo kratki UI natpisi (hr/en/de): napomena uz shematske uzorke, opis jedne fotografije i "Foto: Husqvarna".
