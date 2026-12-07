# Dizajn 03: Gradilišna signalizacija

## Ideja
Stranica govori jezikom koji svaki majstor i svaki investitor već zna čitati: gradilišna ploča, znakovi obveze, tipske pločice na strojevima. Naslovnica se otvara plavom gradilišnom pločom na kojoj piše tko izvodi radove, koje radove, gdje i na koji broj se zove. Sve ostalo su mirne bijele i sive plohe s vlastitim piktogramima.

## Paleta
| Boja | Hex | Čemu služi |
|---|---|---|
| Plava obveze | `#114B9B` | ploča u heroju, piktogrami, istaknuta pločica brušenja |
| Tamna plava | `#0B2E61` | samo blok "za izvođače" i podnožje |
| Pocinčani lim | `#E7EAEB` | podloga stranice |
| Bijela ploča | `#FFFFFF` | pločice, obrazac |
| Žuta s loga | `#F6C11F` | samo poziv (gumb "Nazovite", broj telefona) |
| Crvena zapreke | `#C3161C` | oznaka "Prije", obavezna polja, greške, zapreka na kraju naslovnice |
| Zelena | `#1B7448` | oznaka "Poslije", potvrda slanja obrasca |
| Tekst | `#15191D` | |

Boja uvijek nešto znači, kao na znakovima: plavo je informacija, žuto je poziv, crveno i zeleno su prije i poslije.

## Fontovi
- Sofia Sans Condensed (700/800): naslovi, natpisi na pločicama, gumbi. Uska i čitka poput slova na prometnim znakovima, s urednim č, ć, š, ž, đ.
- Sofia Sans (400/600): tekst.
- Bez verzala u natpisima i bez monospace fonta: sve je pisano kao ime mjesta na putokazu.

## Jedna upečatljiva stvar
Gradilišna ploča na vrhu svake stranice: plavo polje s bijelim rubom uvučenim od ivice (taj rub imaju još samo žuti gumbi za poziv), veliki naslov, žuti gumb za poziv i redovi "Radovi / Područje / Izvođač" s vlastitim piktogramima za rezanje, bušenje i brušenje. Isti piktogrami vode kroz cijelu stranicu (pločice usluga, zaglavlja podstranica).

Uz to: ključne brojke su složene kao tipska pločica stroja, koraci posla kao numerirani znakovi na liniji, a stranica 404 je znak slijepe ulice.

## Brušenje u prvom planu
Brušenje i poliranje je prva cjelina odmah ispod ploče: usporedba prije/poslije, Superfloor pločica, brojke, "gdje se koristi" (dosad neiskorišten postojeći tekst) i usporedba s epoksidom. Tek zatim slijedi popis svih usluga.

## Što sam namjerno izbjegao
- Husqvarninu narančastu i žuto-crne trake. Jedina traka je tanka crveno-bijela zapreka, samo na kraju naslovnice.
- Krem podlogu, crnu podlogu s jednim neonskim akcentom, sjene i gradijente.
- Male verzalne natpise iznad naslova, numeraciju 01/02/03 gdje nema redoslijeda (brojevi su ostali samo na stvarnim koracima), točkice između riječi i strelice u tekstu.
- Zakovice, pruge upozorenja i slične ukrase koji bi od ozbiljne firme napravili karikaturu.
- Ulazne animacije po sekcijama: nema nijedne, miče se samo ono što korisnik sam pomakne.

## Što nije dirano
Tekstovi, SEO, praćenje (data-track), Netlify obrazac i njegova logika, rute. Dodani su samo kratki natpisi sučelja na hr/en/de: polja na ploči (Radovi, Područje, Izvođač), "Zovete izravno", "Prije nego nazovete", "Fotografija 1–3" i napomena "Uzorci su ilustracija, ne fotografija".

## Dorada nakon ocjena (pobjednička verzija)

Plava ploča ostala je jedini jaki trenutak; sve ispod nje je smireno.

Popravci suca A, istim redom:
1. Recenzije su odmah ispod ploče i tipske pločice na naslovnici (obje, jednom). Na stranicama usluga jedna je recenzija ispod ploče (na brušenju ona o brušenju). Iz kontakta su maknute.
2. Dvostruki rub ostao je samo na ploči u heroju i na žutim gumbima za poziv. Sve ostale pločice su jedna ploha.
3. Zelena i crvena samo na oznakama Prije / Poslije i u stanjima obrasca. Graf epoksida je plav. Tamnoplava samo za blok za izvođače i podnožje; kontakt je sada svijetla sekcija, a "Zašto PDC" na stranicama usluga svijetloplava.
4. Mobitel, naslovnica: red "Radovi" je sažet u jedan red odmah ispod naslova, fotografija dolazi iza gumba, pa donja traka reže fotografiju, a ne tekst.
5. Mobitel, podstranice: redoslijed je naslov, gumbi, slika, pa tek onda dulji uvod i tri kvačice. WhatsApp je pravi gumb uz "Zatražite ponudu".
6. Na stranicama brušenja klizač prije/poslije je sama slika u ploči.
7. Četiri Superfloor izgleda nacrtana su kao pločice uzoraka (zrno i odraz prozora), uz natpis da je ilustracija. Na stranici brušenja s opisima, na naslovnici bez.
8. Nema teksta manjeg od 16 px (osim obavijesti o kolačićima na mobitelu, 15 px). Tekst dulji od jednog retka je Sofia Sans, Condensed je ostao za naslove i kratke oznake.
9. Chat je okrugli gumb izvan stupca sadržaja; natpis uz njega vidi se samo na vrlo širokim zaslonima i nestaje pri prvom skrolu, pa više ne prekriva "15+ god.".
10. "Što radimo": brušenje je prva i jedina velika plava pločica, ostalih pet usluga je obična lista s piktogramom.
11. "Brušenje" je prvo u izborniku i u redu "Radovi".
12. Strelice su maknute posvuda; poveznicu označava podcrtani naziv.
13. "Gdje radimo": Rijeka i Viškovo plavo, ostala mjesta obrubljena i manja.
14. Kontakt: veći razmak između broja i obrasca, gumb "Pošalji upit" je žut.
15. Odabir fotografija: tri tiha crtkana polja "Fotografija 1–3" umjesto preglednikovog gumba "Choose File". Polja obrasca i slanje su isti.
16. Zapreka je tanja i samo na naslovnici.
17. Svijetloplava na ploči posvijetljena na `#D3E1F5`. Izračunati kontrasti: bijela/plava 8,4; svijetloplava/plava 6,3; tekst/žuta 10,6; sporedni tekst/podloga 9,4; potpisi/podloga 5,3; potpisi/kontakt 4,8; bijela/crvena 6,1; bijela/zelena 5,8. Sve je iznad AA (4,5).
18. Sve sekcije koriste punu širinu; česta pitanja imaju naslov lijevo i pitanja desno; razmaci između sekcija su manji.

Preneseno iz drugih dizajna:
- d02: crtani uzorci izgleda poda.
- d04: "Zovete izravno: Branko Gušić" iznad žutog gumba i recenzija visoko.
- d10: "Prije nego nazovete", četiri pločice s postojećim pitanjima i odgovorima iz čestih pitanja (prašina, nosivi zid, rok dolaska, što poslati). Ta četiri pitanja zato nisu ponovljena u popisu na dnu naslovnice.

Fotografije ispod pregiba su opet lazy; nakon što se stranica učita dohvaćaju se u pozadini, da brzo skrolanje ne pokaže prazan okvir (ne i kad posjetitelj štedi podatke).
