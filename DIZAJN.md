# Dizajn 03: Gradilišna signalizacija

## Ideja
Stranica govori jezikom koji svaki majstor i svaki investitor već zna čitati: gradilišna ploča, znakovi obveze, tipske pločice na strojevima. Naslovnica se otvara plavom gradilišnom pločom na kojoj piše tko izvodi radove, koje radove, gdje i na koji broj se zove. Sve ostalo su mirne bijele i sive plohe s vlastitim piktogramima.

## Paleta
| Boja | Hex | Čemu služi |
|---|---|---|
| Plava obveze | `#114B9B` | glavni blok boje: ploča, piktogrami, kontakt |
| Tamna plava | `#0B2E61` | blokovi "za izvođače", podnožje |
| Pocinčani lim | `#E7EAEB` | podloga stranice |
| Bijela ploča | `#FFFFFF` | pločice, obrazac |
| Žuta s loga | `#F6C11F` | samo poziv (gumb "Nazovite", broj telefona) |
| Crvena zapreke | `#C3161C` | "prije", obavezna polja, greške, kraj stranice |
| Zelena | `#1B7448` | "poslije", potvrda slanja, usporedba s epoksidom |
| Tekst | `#15191D` | |

Boja uvijek nešto znači, kao na znakovima: plavo je informacija, žuto je poziv, crveno i zeleno su prije i poslije.

## Fontovi
- Sofia Sans Condensed (700/800): naslovi, natpisi na pločicama, gumbi. Uska i čitka poput slova na prometnim znakovima, s urednim č, ć, š, ž, đ.
- Sofia Sans (400/600): tekst.
- Bez verzala u natpisima i bez monospace fonta: sve je pisano kao ime mjesta na putokazu.

## Jedna upečatljiva stvar
Gradilišna ploča na vrhu svake stranice: plavo polje s bijelim rubom uvučenim od ivice, veliki naslov, žuti gumb za poziv i redovi "Radovi / Područje / Izvođač" s vlastitim piktogramima za rezanje, bušenje i brušenje. Isti piktogrami vode kroz cijelu stranicu (pločice usluga, zaglavlja podstranica).

Uz to: ključne brojke su složene kao tipska pločica stroja, koraci posla kao numerirani znakovi na liniji, a stranica 404 je znak slijepe ulice.

## Brušenje u prvom planu
Brušenje i poliranje je prva cjelina odmah ispod ploče: usporedba prije/poslije, Superfloor pločica, brojke, "gdje se koristi" (dosad neiskorišten postojeći tekst) i usporedba s epoksidom. Tek zatim slijedi popis svih usluga.

## Što sam namjerno izbjegao
- Husqvarninu narančastu i žuto-crne trake. Jedina traka je crveno-bijela zapreka, jednom, na kraju stranice.
- Krem podlogu, crnu podlogu s jednim neonskim akcentom, sjene i gradijente.
- Male verzalne natpise iznad naslova, numeraciju 01/02/03 gdje nema redoslijeda (brojevi su ostali samo na stvarnim koracima), točkice između riječi i strelice u tekstu.
- Zakovice, pruge upozorenja i slične ukrase koji bi od ozbiljne firme napravili karikaturu.
- Ulazne animacije po sekcijama: nema nijedne, miče se samo ono što korisnik sam pomakne.

## Što nije dirano
Tekstovi, SEO, praćenje (data-track), Netlify obrazac i njegova logika, rute. Dodani su samo kratki natpisi polja na ploči (Radovi, Područje, Izvođač) na hr/en/de.
