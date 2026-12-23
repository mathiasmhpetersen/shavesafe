/* ═══════════════════════════════════════════════════════════
   ARTIKEL-REGISTER — Sund Hverdag
   Én linje pr. artikel. Forside, kategorier, "Nyeste", "Læs også",
   ticker og forrige/næste bygges automatisk herfra.

   Ny artikel = 1) mappe i /artikler/<slug>/index.html (kopiér _skabelon/artikel.html)
                2) billede i /img/  3) ét objekt herunder.
   Artikler med en dato i fremtiden vises først på den dag (kan bruges til planlægning).

   Felter:
     slug        mappenavn under /artikler/ (små bogstaver, a-z, 0-9 og bindestreg; æ=ae, ø=oe, å=aa)
     titel       overskrift (samme som <h1>)
     teaser      1–2 sætninger, maks ca. 160 tegn
     kategori    hud-pleje | sundhed | kost-motion | soevn | familie
     dato        ÅÅÅÅ-MM-DD
     billede     filnavn i /img/ (3:2, ca. 1400 px bred, .jpg)
     sponsoreret true for annoncørbetalt indhold (vises med "Sponsoreret"-mærkat)
   ═══════════════════════════════════════════════════════════ */
window.ARTIKLER = [
  {
    slug: 'roede-knopper-efter-barbering',
    titel: 'Røde knopper efter barbering: Derfor opstår de – og sådan undgår du dem',
    teaser: 'Barberknopper er et af de mest udbredte hudproblemer. Her er forklaringen på, hvorfor de kommer, og hvad der faktisk hjælper.',
    kategori: 'hud-pleje',
    dato: '2026-12-18',
    billede: 'barbering-irriteret-hud.jpg'
  },
  {
    slug: 'vinterhud-toer-hud-kulde',
    titel: 'Vinterhud: Derfor bliver huden tør og sprukken, når det bliver koldt',
    teaser: 'Kulde udenfor og tør varme indenfor er hård ved huden. Sådan hjælper du den gennem vinteren.',
    kategori: 'hud-pleje',
    dato: '2026-12-15',
    billede: 'vinterhud.jpg'
  },
  {
    slug: 'd-vitamin-om-vinteren',
    titel: 'D-vitamin om vinteren: Hvem bør tage tilskud – og hvor meget?',
    teaser: 'Fra oktober til april kan solen ikke give os D-vitamin i Danmark. Her er Sundhedsstyrelsens anbefalinger.',
    kategori: 'sundhed',
    dato: '2026-12-11',
    billede: 'd-vitamin-vinter.jpg'
  },
  {
    slug: 'bedre-soevn-syv-vaner',
    titel: 'Syv vaner, der kan give dig bedre nætter',
    teaser: 'Du kan ikke tvinge søvnen frem – men du kan gøre det meget lettere for kroppen at falde til ro.',
    kategori: 'soevn',
    dato: '2026-12-09',
    billede: 'soevn-sovevaerelse.jpg'
  },
  {
    slug: 'indgroede-haar-myter',
    titel: 'Seks myter om indgroede hår – og hvad der faktisk virker',
    teaser: 'Skal man pille dem ud? Hjælper en skarpere skraber? Vi gennemgår de mest sejlivede misforståelser.',
    kategori: 'hud-pleje',
    dato: '2026-12-04',
    billede: 'creme-ben.jpg'
  },
  {
    slug: 'gaatur-hver-dag',
    titel: 'Den undervurderede gåtur: Derfor gør en daglig tur mere, end du tror',
    teaser: 'Du behøver ikke løbe eller melde dig ind i et fitnesscenter. En rask gåtur tæller også.',
    kategori: 'kost-motion',
    dato: '2026-12-02',
    billede: 'gaatur-skov.jpg'
  },
  {
    slug: 'teenager-hudpleje-guide',
    titel: 'Når teenageren får uren hud: Sådan hjælper du uden at gøre det værre',
    teaser: 'Hormoner, sociale medier og ti-trins-rutiner. En guide til forældre om enkel og skånsom hudpleje.',
    kategori: 'familie',
    dato: '2026-11-27',
    billede: 'teenager-hudpleje.jpg'
  },
  {
    slug: 'fuldkorn-i-hverdagen',
    titel: 'Fuldkorn: Sådan får du nok i hverdagen – uden at tænke over det',
    teaser: 'Rugbrød, havregryn og fuldkornspasta. Små skift i hverdagen kan bringe dig tættere på anbefalingen.',
    kategori: 'kost-motion',
    dato: '2026-11-20',
    billede: 'morgenmad-fuldkorn.jpg'
  },
  {
    slug: 'barbering-voks-laser-guide',
    titel: 'Barbering, voks eller laser? Sådan vælger du hårfjerning til følsom hud',
    teaser: 'Hver metode har fordele og ulemper. Her er overblikket, hvis din hud let bliver irriteret.',
    kategori: 'hud-pleje',
    dato: '2026-11-13',
    billede: 'haarfjerning-metoder.jpg'
  },
  {
    slug: 'roede-knopper-bikinilinjen',
    titel: 'Efter 12 år med røde knopper i bikinilinjen fandt hun ud af, at det aldrig havde handlet om hendes hud',
    teaser: 'Hun prøvede nye skrabere, cremer og voks. Svaret lå et helt andet sted – i de sekunder, barberingen tager.',
    kategori: 'hud-pleje',
    dato: '2026-09-08',
    billede: 'ba-bikini-hero.jpg',
    sponsoreret: true
  }
];
