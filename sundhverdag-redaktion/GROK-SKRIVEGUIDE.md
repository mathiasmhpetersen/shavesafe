# Sund Hverdag — skriveguide til ugentlige artikler

Denne guide er til den, der skriver nye artikler til Sund Hverdag (fx Grok). Følg den præcist, så artiklerne passer ind i sitet uden manuelt arbejde.

Sitet ligger i mappen `sundhverdag/`. Alle stier herunder er relative til den mappe. Guiden og redaktionsplanen ligger med vilje uden for sitet (`sundhverdag-redaktion/`), så de ikke bliver offentlige, når sitet kommer på eget domæne.

## Ugens opgave

Skriv **1 ny redaktionel artikel om ugen** (gerne 2). Vælg det øverste emne fra `REDAKTIONSPLAN.md`, som ikke er skrevet endnu, og markér det som skrevet.

Lever altid tre ting:

1. **HTML-filen** `artikler/<slug>/index.html`, lavet ud fra `_skabelon/artikel.html`.
2. **Ét nyt objekt** øverst i listen i `artikler.js`.
3. **Ét billede** i `img/<filnavn>.jpg`, eller en billedprompt, hvis du ikke selv kan lave billedet.

## 1. Slug og filer

- Slug = kort udgave af titlen med små bogstaver, tal og bindestreg. Erstat æ med ae, ø med oe og å med aa. Eksempel: "Søvn og stress" → `soevn-og-stress`.
- Kopiér `_skabelon/artikel.html` til `artikler/<slug>/index.html`.
- Udfyld alt, der står med STORE BOGSTAVER eller er markeret med `▼ UDFYLD`. Slet derefter skabelonens hjælpekommentarer.
- Rør ikke ved Meta Pixel-koden, sidebaren, "Læs også", share/prevnext eller script-linjerne nederst.

## 2. Registrér artiklen i `artikler.js`

Tilføj øverst i listen:

```js
{
  slug: 'soevn-og-stress',
  titel: 'Præcis samme tekst som <h1>',
  teaser: 'Samme tekst som meta description. 1–2 sætninger, maks ca. 160 tegn.',
  kategori: 'soevn',          // hud-pleje | sundhed | kost-motion | soevn | familie
  dato: '2027-01-06',         // ÅÅÅÅ-MM-DD. En fremtidig dato vises først den dag.
  billede: 'soevn-og-stress.jpg'
},
```

Forside, kategorisider, "Nyeste", "Læs også", nyhedstickeren og forrige/næste opdaterer sig selv ud fra listen.

## 3. Billede

- Format 3:2, ca. 1400 × 933 px, `.jpg`, kvalitet ca. 80 (under 250 KB).
- Stil: realistisk redaktionelt pressefoto. Skandinaviske mennesker og omgivelser, naturligt dagslys, dæmpede farver.
- Ingen tekst, logoer eller brands i billedet. Skrabere, tuber og flasker skal være neutrale (hvide/umærkede).
- **Brug aldrig billeder fra annoncøren** (produktbilleder, før/efter-billeder eller fotos fra annoncørens egne shoots) i redaktionelle artikler. De billeder hører kun til den sponsorerede artikel. Lav altid nye billeder til redaktionelle artikler.
- Promptskabelon: *"Editorial news photograph, [scene], Scandinavian, natural daylight, muted natural colours, realistic, documentary health journalism style, no text, no logos"*.

## 4. Artiklens opbygning

| Element | Regel |
|---|---|
| `<h1>` titel | 50–100 tegn. Konkret og nysgerrighedsvækkende, ikke clickbait. Fx "Derfor …", "Sådan …", "X myter om …", "Hvem bør …?" |
| `.manchet` | 1–3 sætninger. Hvad lærer læseren, og hvorfor er det relevant nu? |
| Byline | **Af Julie Petersen** (uden billede). Læsetid = antal ord / 200, rundet op. |
| Hero + billedtekst | Én kort beskrivende billedtekst. |
| Brødtekst | 650–900 ord, korte afsnit (1–3 sætninger). Første afsnit har `class="dropcap"`. |
| Mellemrubrikker | 3–6 `<h2>`. |
| Faktaboks | Præcis én `.faktaboks` med de vigtigste råd eller tal som punktliste. |
| Pullquote | Højst én. Kun en pointe fra artiklen, **aldrig** et opdigtet citat fra en navngiven person. |
| Kilder | 2–4 rigtige kilder, angivet med organisation + sidetitel (+ år). |
| Disclaimer | Behold standardteksten om at artiklen ikke erstatter lægerådgivning. |

### Opskrifter

En opskrift følger samme skabelon, men faktaboksen indeholder **ingredienslisten** (antal personer øverst). Fremgangsmåden står som en nummereret liste (`<ol>`) i brødteksten. Skriv 2–3 afsnit om, hvorfor retten er god i hverdagen, og udelad kildelisten, hvis der ikke henvises til fakta.

## 5. Tone

- Dansk, varm og journalistisk som et dagblads sundhedssektion. Skriv "du" til læseren.
- Forklar hvorfor, ikke kun hvad. Slut med konkrete råd, der kan bruges i morgen.
- Ingen pegefinger, ingen skræmmekampagne og ingen overdrivelser ("mirakel", "revolutionerende").

## 6. Faktaregler (skal overholdes)

- Skriv kun veletablerede fakta. **Opfind aldrig** studier, procenter, statistik, eksperter eller citater.
- Er du i tvivl om et tal, så skriv det generelt ("de fleste", "mange") eller udelad det.
- Officielle anbefalinger (Sundhedsstyrelsen, Fødevarestyrelsen/de officielle kostråd, sundhed.dk, WHO) skal gengives korrekt. Tjek dem, før du skriver dem.
- Ved symptomer: henvis til egen læge, når det er relevant (vedvarende, forværring, feber, smerter).
- Ingen behandlingsløfter. Skriv "kan hjælpe" og "kan mindske" frem for "kurerer".

## 7. Redaktionelt eller sponsoreret

- **Redaktionelle artikler nævner aldrig produkter, brands eller webshops** og linker ikke til sponsorerede artikler. Sitet skal fremstå som et neutralt sundhedsmagasin.
- Sitet har kun én sponsoreret artikel (`artikler/roede-knopper-bikinilinjen/`). Skriv ikke flere sponsorerede artikler, medmindre det er bestilt.
- Hvis en sponsoreret artikel bestilles, skal den have `sponsoreret: true` i `artikler.js` og mærkningen "Sponsoreret · Annoncørbetalt indhold" øverst. Mærkningen er lovpligtig og må ikke fjernes.

## 8. Tjekliste før levering

- [ ] `<title>`, `og:title` og `<h1>` er ens og matcher `titel` i `artikler.js`.
- [ ] `meta description`, `og:description` og `teaser` er ens.
- [ ] `data-slug` matcher mappenavnet, og `data-kategori` er en gyldig kategori.
- [ ] Billedet ligger i `img/` og har en beskrivende `alt`-tekst.
- [ ] Der er ingen rester af skabelonen. Søg efter TITEL, SLUG, KATEGORI, BILLEDE, UDFYLD og "X min".
- [ ] Ingen brands i redaktionelle artikler. Ingen opdigtede tal eller citater.
