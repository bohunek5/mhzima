/**
 * MAZURY.HOLIDAY — Sezon Zimowo-Świąteczny 2026/27 & Zimowe Atrakcje
 * Odwracalny moduł nakładki sezonowej (Zero modyfikacji iDoBooking, zgód, GTM/Clarity/GreenSender)
 * Modern Web Guidance:
 * - Efficient background processing: content-visibility: auto + contentvisibilityautostatechange
 *   + IntersectionObserver fallback + visibilitychange + prefers-reduced-motion dla śniegu <canvas>
 * - Native <dialog closedby="any"> z top-layer exit fallback (data-closing + getAnimations)
 *   oraz Safari closedby light-dismiss fallback
 */
(function initMazuryHolidayWinter2026() {
  'use strict';
  if (window.__MH_WINTER_2026_INSTALLED__) return;
  window.__MH_WINTER_2026_INSTALLED__ = true;

  const ASSET_BASE = (() => {
    try {
      const s = document.currentScript?.src;
      if (!s) return '';
      const u = new URL(s, window.location.href);
      return u.pathname.replace(/\/winter-theme-2026\.js.*$/, '').replace(/\/+$/, '');
    } catch {
      return '';
    }
  })();

  function asset(p) {
    if (!p) return p;
    if (/^https?:\/\//i.test(p) || p.startsWith('data:')) return p;
    const clean = p.startsWith('/') ? p : '/' + p;
    return ASSET_BASE ? ASSET_BASE + clean : clean;
  }

  const HERO_LOGO_WHITE = asset('/images/winter/logo-poziom-white.svg');
  const HERO_LOGO_DARK = asset('/_next/static/media/logo-poziom.b4158175.svg');
  const HERO_VER = '?v=20261214-4k2';
  const HERO_DAY_SRC = asset('/images/winter/stranda-zima-dzien.webp') + HERO_VER;
  const HERO_DAY_1920_SRC = asset('/images/winter/stranda-zima-dzien-1920.webp') + HERO_VER;
  const HERO_NIGHT_SRC = asset('/images/winter/stranda-zima-noc.webp') + HERO_VER;
  const HERO_NIGHT_1920_SRC = asset('/images/winter/stranda-zima-noc-1920.webp') + HERO_VER;
  const LUKSUS_DAY_SRC = asset('/images/winter/luksus-zima-dzien.webp') + HERO_VER;
  const LUKSUS_DAY_1920_SRC = asset('/images/winter/luksus-zima-dzien-1920.webp') + HERO_VER;
  const LUKSUS_NIGHT_SRC = asset('/images/winter/luksus-zima-noc.webp') + HERO_VER;
  const LUKSUS_NIGHT_1920_SRC = asset('/images/winter/luksus-zima-noc-1920.webp') + HERO_VER;
  const CZARTER_WINTER_BG_SRC = asset('/images/winter/hero-04.webp') + HERO_VER;
  const CZARTER_WINTER_BG_1920_SRC = asset('/images/winter/hero-04-1920.webp') + HERO_VER;
  const NOW = new Date();
  const IS_HOLIDAY_PHASE = NOW.getMonth() === 11 || (NOW.getMonth() === 0 && NOW.getDate() <= 6);
  const SHOW_CHRISTMAS_MARKET = NOW <= new Date('2026-12-20T23:59:59+01:00');

  /* ==================== 1. 5-LANGUAGE COPY (PL / EN / DE / LT / CS) ==================== */
  const I18N = {
    pl: {
      ribbonTitleShort: IS_HOLIDAY_PHASE ? 'Sezon zimowy 2026/27 · Święta i Ferie' : 'Sezon zimowy 2026/27 · Ferie',
      ribbonTitle: IS_HOLIDAY_PHASE ? 'Sezon zimowy 2026/27 · Święta, Sylwester i Ferie na Mazurach' : 'Sezon zimowy 2026/27 · Zima i Ferie na Mazurach',
      ribbonCta: 'Zimowe atrakcje →',
      lightsOn: 'Lampki: Wł.',
      lightsOff: 'Lampki: Wył.',
      pauseBtn: 'Pauza',
      playBtn: 'Auto',
      prevSlide: 'Poprzednie tło',
      nextSlide: 'Następne tło',
      heroTitle: IS_HOLIDAY_PHASE ? 'Zima i Święta na Mazurach' : 'Zima i Ferie na Mazurach',
      heroSub: 'Całoroczne apartamenty z jacuzzi i domki nad jeziorami — cisza i zimowy spokój',
      heroWinterBtn: 'Zimowe atrakcje',
      secKicker: 'Sezon zimowy 2026/27 · Giżycko · Mikołajki · Ryn · Fuleda',
      secTitleA: 'Zima na Mazurach — ',
      secTitleB: 'co robić w okolicy?',
      secLead: 'Wybraliśmy wyłącznie sprawdzone zimowe atrakcje czynne w sezonie 2026/27 w pobliżu naszych apartamentów i domków (Stranda, Kisajno, Mikołajki, Fuleda, Skorupki).',
      filterAll: 'Wszystkie',
      filterIndoor: 'Na każdą pogodę (basen, lód, SPA)',
      filterOutdoor: 'Narty, bojery i zima w plenerze',
      filterHoliday: 'Święta i zabytki zimą',
      detailsBtn: 'Szczegóły i dojazd →',
      allAttractionsBtn: 'Wszystkie zimowe atrakcje (8) →',
      bookWinterBtn: 'Sprawdź wolne terminy na zimę',
      footNote: 'Wszystkie podane miejsca zweryfikowano pod kątem sezonu zimowego 2026/27. Przed wyjazdem warto potwierdzić bieżące godziny otwarcia obiektów, a przy stokach i bojerach — aktualne warunki pogodowe.',
      pageHeroTitle: 'Atrakcje zimowe na Mazurach',
      pageHeroSub: 'Sprawdzone miejsca czynne zimą 2026/27 w okolicy Giżycka, Mikołajek, Rynu i Fuledy',
      seasonBarTitle: 'Wybierz porę roku',
      seasonBarDesc: 'Zimą domyślnie pokazujemy wyłącznie sprawdzone, czynne atrakcje — bez obiektów zamkniętych poza sezonem letnim.',
      tabWinter: 'Zima 2026/27 (8)',
      tabSummer: 'Lato i cały rok (8)',
      summerOnlyBadge: 'Czynne głównie w sezonie letnim',
      advisoryTitle: 'Warto wiedzieć planując zimowy pobyt na Mazurach',
      advisoryItems: [
        'Zagroda Żubrów w Wolisku (Puszcza Borecka) jest zimą nieczynna — przyjmuje turystów wyłącznie od czerwca do września.',
        'Stok narciarski w Okrągłym (Ski Mazury) jest zamknięty na sezon zimowy — najbliższe działające stoki to Mikołajki (GołębiewSKI), Mrągowo (Góra Czterech Wiatrów) oraz Gołdap (Piękna Góra).',
        'Most Obrotowy w Giżycku zimą służy pieszym i kierowcom, ale nie jest otwierany dla jednostek pływających poza sezonem żeglarskim.',
      ],
      creditsSummary: 'Źródła zdjęć poglądowych atrakcji zimowych (licencje Creative Commons)',
      lblDistance: 'Odległość od obiektów',
      lblHours: 'Dostępność zimą',
      lblLocation: 'Lokalizacja',
      lblType: 'Charakter',
      mapsBtn: 'Otwórz w Mapach Google ↗',
      closeBtn: 'Zamknij',
    },
    en: {
      ribbonTitle: IS_HOLIDAY_PHASE ? 'Winter Season 2026/27 · Christmas, New Year & Winter Break in Masuria' : 'Winter Season 2026/27 · Winter Break in Masuria',
      ribbonCta: 'Winter attractions →',
      lightsOn: 'Lights: On',
      lightsOff: 'Lights: Off',
      pauseBtn: 'Pause',
      playBtn: 'Auto',
      prevSlide: 'Previous scene',
      nextSlide: 'Next scene',
      heroTitle: IS_HOLIDAY_PHASE ? 'Winter & Holidays in Masuria' : 'Winter Getaway in Masuria',
      heroSub: 'Year-round lakefront apartments with jacuzzi and cottages — peaceful winter escape',
      heroWinterBtn: 'Winter attractions',
      secKicker: 'Winter 2026/27 · Giżycko · Mikołajki · Ryn · Fuleda',
      secTitleA: 'Winter in Masuria — ',
      secTitleB: 'what to do nearby?',
      secLead: 'Verified winter activities open in the 2026/27 season close to our apartments and cottages (Stranda, Kisajno, Mikołajki, Fuleda, Skorupki).',
      filterAll: 'All',
      filterIndoor: 'All-weather (pool, ice, SPA)',
      filterOutdoor: 'Skiing, iceboats & outdoors',
      filterHoliday: 'Festive & heritage',
      detailsBtn: 'Details & directions →',
      allAttractionsBtn: 'All winter attractions (8) →',
      bookWinterBtn: 'Check winter availability',
      footNote: 'All listed places are verified for winter 2026/27. Ski slopes and iceboat sailing depend on freezing weather conditions.',
      pageHeroTitle: 'Winter Attractions in Masuria',
      pageHeroSub: 'Verified places open in winter 2026/27 around Giżycko, Mikołajki, Ryn & Fuleda',
      seasonBarTitle: 'Select season',
      seasonBarDesc: 'During winter we highlight verified open venues by default, excluding summer-only sites.',
      tabWinter: 'Winter 2026/27 (8)',
      tabSummer: 'Summer & Year-round (8)',
      summerOnlyBadge: 'Summer season only',
      advisoryTitle: 'Good to know for your winter trip',
      advisoryItems: [
        'Bison Reserve in Wolisko (Borecka Forest) is closed in winter (open June–September only).',
        'Okrągłe ski slope (Ski Mazury) is closed for winter — nearest active slopes are Mikołajki (GołębiewSKI), Mrągowo (Góra Czterech Wiatrów) and Gołdap (Piękna Góra).',
        'Giżycko Swing Bridge does not swing open for boats during the off-season.',
      ],
      creditsSummary: 'Winter attraction photo credits (Creative Commons)',
      lblDistance: 'Distance from stays',
      lblHours: 'Winter availability',
      lblLocation: 'Location',
      lblType: 'Category',
      mapsBtn: 'Open in Google Maps ↗',
      closeBtn: 'Close',
    },
    de: {
      ribbonTitle: IS_HOLIDAY_PHASE ? 'Wintersaison 2026/27 · Weihnachten, Silvester & Winterurlaub in Masuren' : 'Wintersaison 2026/27 · Winterurlaub in Masuren',
      ribbonCta: 'Winterattraktionen →',
      lightsOn: 'Lichter: An',
      lightsOff: 'Lichter: Aus',
      pauseBtn: 'Pause',
      playBtn: 'Auto',
      prevSlide: 'Vorheriges Motiv',
      nextSlide: 'Nächstes Motiv',
      heroTitle: IS_HOLIDAY_PHASE ? 'Winter & Weihnachten in Masuren' : 'Winterurlaub in Masuren',
      heroSub: 'Ganzjährige Apartments mit Whirlpool und Ferienhäuser am See — ruhige Wintertage',
      heroWinterBtn: 'Winterattraktionen',
      secKicker: 'Winter 2026/27 · Giżycko · Mikołajki · Ryn · Fuleda',
      secTitleA: 'Winter in Masuren — ',
      secTitleB: 'Erlebnisse in der Nähe',
      secLead: 'Geprüfte Winterattraktionen für die Saison 2026/27 in der Nähe unserer Apartments und Häuser (Stranda, Kisajno, Mikołajki, Fuleda, Skorupki).',
      filterAll: 'Alle',
      filterIndoor: 'Bei jedem Wetter (Bad, Eis, SPA)',
      filterOutdoor: 'Ski, Eissegeln & Natur',
      filterHoliday: 'Advent & Geschichte',
      detailsBtn: 'Details & Anfahrt →',
      allAttractionsBtn: 'Alle Winterattraktionen (8) →',
      bookWinterBtn: 'Wintertermine prüfen',
      footNote: 'Alle Orte sind für den Winter 2026/27 geprüft. Skihänge und Eissegeln hängen von Frost und Schneelage ab.',
      pageHeroTitle: 'Winterattraktionen in Masuren',
      pageHeroSub: 'Geprüfte Angebote im Winter 2026/27 rund um Giżycko, Mikołajki, Ryn und Fuleda',
      seasonBarTitle: 'Saison wählen',
      seasonBarDesc: 'Im Winter zeigen wir standardmäßig geöffnete Winterziele statt geschlossener Sommerattraktionen.',
      tabWinter: 'Winter 2026/27 (8)',
      tabSummer: 'Sommer & Ganzjährig (8)',
      summerOnlyBadge: 'Nur Sommersaison',
      advisoryTitle: 'Gut zu wissen für den Winterurlaub',
      advisoryItems: [
        'Das Wisentgehege in Wolisko ist im Winter geschlossen (geöffnet nur Juni–September).',
        'Der Skihang Okrągłe ist im Winter geschlossen — aktive Pisten finden Sie in Mikołajki, Mrągowo und Gołdap.',
        'Die Drehbrücke in Giżycko öffnet außerhalb der Segelsaison nicht für Boote.',
      ],
      creditsSummary: 'Bildnachweise der Winterfotos (Creative Commons)',
      lblDistance: 'Entfernung',
      lblHours: 'Winter-Öffnungszeiten',
      lblLocation: 'Ort',
      lblType: 'Kategorie',
      mapsBtn: 'In Google Maps öffnen ↗',
      closeBtn: 'Schließen',
    },
    lt: {
      ribbonTitle: 'Žiemos sezonas 2026/27 · Šventės ir žiema Mozūrijoje',
      ribbonCta: 'Žiemos pramogos →',
      lightsOn: 'Lemputės: Įj.',
      lightsOff: 'Lemputės: Išj.',
      pauseBtn: 'Pauzė',
      playBtn: 'Auto',
      prevSlide: 'Ankstesnis fonas',
      nextSlide: 'Kitas fonas',
      heroTitle: 'Žiema ir šventės Mozūrijoje',
      heroSub: 'Apartamentai su sūkurine vonia ir nameliai prie ežerų — ramus žiemos poilsis',
      heroWinterBtn: 'Žiemos pramogos',
      secKicker: 'Žiema 2026/27 · Giżycko · Mikołajki · Ryn · Fuleda',
      secTitleA: 'Žiema Mozūrijoje — ',
      secTitleB: 'ką veikti šalia?',
      secLead: 'Patikrintos 2026/27 m. žiemos pramogos šalia mūsų apartamentų ir namelių.',
      filterAll: 'Visos',
      filterIndoor: 'Bet kokiu oru (baseinas, ledas, SPA)',
      filterOutdoor: 'Slidinėjimas ir gamta',
      filterHoliday: 'Šventės ir istorija',
      detailsBtn: 'Išsamiau →',
      allAttractionsBtn: 'Visos žiemos pramogos (8) →',
      bookWinterBtn: 'Tikrinti žiemos datas',
      footNote: 'Visos vietos patikrintos 2026/27 m. žiemos sezonui. Slidinėjimo trasos priklauso nuo šalčio.',
      pageHeroTitle: 'Žiemos pramogos Mozūrijoje',
      pageHeroSub: 'Patikrintos vietos žiemą 2026/27 aplink Giżycko, Mikołajki ir Ryn',
      seasonBarTitle: 'Pasirinkite sezoną',
      seasonBarDesc: 'Žiemą rodome realiai veikiančias žiemos pramogas.',
      tabWinter: 'Žiema 2026/27 (8)',
      tabSummer: 'Vasara ir visi metai (8)',
      summerOnlyBadge: 'Tik vasaros sezonas',
      advisoryTitle: 'Verta žinoti žiemą',
      advisoryItems: [
        'Stumbrų aptvaras Wolisko žiemą neveikia (veikia birželį–rugsėjį).',
        'Okrągłe slidinėjimo trasa žiemą uždaryta — artimiausios trasos yra Mikołajki, Mrągowo ir Gołdap.',
        'Giżycko pasukamasis tiltas žiemą laivams nesukamas.',
      ],
      creditsSummary: 'Žiemos nuotraukų šaltiniai (Creative Commons)',
      lblDistance: 'Atstumas',
      lblHours: 'Darbo laikas žiemą',
      lblLocation: 'Vieta',
      lblType: 'Kategorija',
      mapsBtn: 'Atidaryti Google Maps ↗',
      closeBtn: 'Uždaryti',
    },
    cs: {
      ribbonTitle: 'Zimní sezóna 2026/27 · Svátky a zima na Mazurech',
      ribbonCta: 'Zimní atrakce →',
      lightsOn: 'Světla: Zap.',
      lightsOff: 'Světla: Vyp.',
      pauseBtn: 'Pauza',
      playBtn: 'Auto',
      prevSlide: 'Předchozí motiv',
      nextSlide: 'Další motiv',
      heroTitle: 'Zima a svátky na Mazurech',
      heroSub: 'Celoroční apartmány s vířivkou a domky u jezer — klidná zimní dovolená',
      heroWinterBtn: 'Zimní atrakce',
      secKicker: 'Zima 2026/27 · Giżycko · Mikołajki · Ryn · Fuleda',
      secTitleA: 'Zima na Mazurech — ',
      secTitleB: 'co dělat v okolí?',
      secLead: 'Ověřené zimní atrakce otevřené v sezóně 2026/27 poblíž našich apartmánů a domků.',
      filterAll: 'Všechny',
      filterIndoor: 'Za každého počasí (bazén, led, SPA)',
      filterOutdoor: 'Lyže, lední jachting a příroda',
      filterHoliday: 'Svátky a památky',
      detailsBtn: 'Detail a trasa →',
      allAttractionsBtn: 'Všechny zimní atrakce (8) →',
      bookWinterBtn: 'Ověřit zimní termíny',
      footNote: 'Všechna místa jsou ověřena pro zimu 2026/27. Lyžařské sjezdovky závisí na mrazivém počasí.',
      pageHeroTitle: 'Zimní atrakce na Mazurech',
      pageHeroSub: 'Ověřená místa otevřená v zimě 2026/27 v okolí Giżycka, Mikołajek a Rynu',
      seasonBarTitle: 'Vyberte sezónu',
      seasonBarDesc: 'V zimě zobrazujeme přednostně otevřené zimní cíle.',
      tabWinter: 'Zima 2026/27 (8)',
      tabSummer: 'Léto a celý rok (8)',
      summerOnlyBadge: 'Pouze letní sezóna',
      advisoryTitle: 'Dobré vědět v zimě',
      advisoryItems: [
        'Zubří obora Wolisko je v zimě uzavřená (otevřena červen–září).',
        'Sjezdovka Okrągłe je v zimě zavřená — nejbližší sjezdovky jsou v Mikołajkách, Mrągowě a Gołdapi.',
        'Otočný most v Giżycku se mimo plavební sezónu neotevírá.',
      ],
      creditsSummary: 'Zdroje zimních fotografií (Creative Commons)',
      lblDistance: 'Vzdálenost',
      lblHours: 'Zimní provoz',
      lblLocation: 'Lokalita',
      lblType: 'Kategorie',
      mapsBtn: 'Otevřít v Google Maps ↗',
      closeBtn: 'Zavřít',
    },
  };

  /* ==================== 2. 8 VERIFIED WINTER ATTRACTIONS (2026/27) ==================== */
  const WINTER_ATTRACTIONS = [
    {
      id: 'jarmark-gizycko',
      category: 'holiday',
      featuredOnHome: SHOW_CHRISTMAS_MARKET,
      eventOnlyUntil: '2026-12-20',
      image: '/images/winter/jarmark-swiateczny.webp',
      badge: { pl: '19–20 grudnia 2026', en: 'Dec 19–20, 2026', de: '19.–20. Dez. 2026', lt: 'Gruodžio 19–20 d.', cs: '19.–20. prosince 2026' },
      isEventBadge: true,
      distance: '~3 km od Strandy',
      location: 'Plac Grunwaldzki, Giżycko (+ kiermasz w Rynie 19.12)',
      hours: 'Sob. 19.12: 13:00–20:00 · Nd. 20.12: 13:00–18:00',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plac+Grunwaldzki+Gizycko',
      title: {
        pl: 'Jarmark Bożonarodzeniowy w Giżycku',
        en: 'Christmas Market in Giżycko',
        de: 'Weihnachtsmarkt in Giżycko',
        lt: 'Kalėdų mugė Giżycke',
        cs: 'Vánoční trhy v Giżycku',
      },
      shortDesc: {
        pl: 'Świąteczne stoiska z rękodziełem i regionalnymi smakami na Placu Grunwaldzkim, koncerty oraz wizyty Mikołaja dla dzieci.',
        en: 'Festive stalls with local crafts and regional flavors at Grunwaldzki Square, live concerts and Santa visits.',
        de: 'Festliche Stände mit Handwerk und regionalen Spezialitäten am Grunwaldzki-Platz, Konzerte und Nikolaus-Besuch.',
        lt: 'Šventiniai rankdarbių ir regioninių skonių stendai, koncertai ir Kalėdų Senelis vaikams.',
        cs: 'Vánoční stánky s řemesly a regionálními dobrotami na náměstí Grunwaldzki, koncerty a program pro děti.',
      },
      fullDesc: {
        pl: 'Tradycyjny Jarmark Bożonarodzeniowy w centrum Giżycka (zaledwie kilka minut jazdy ze Stranda Residence i Kisajna). W sobotę 19 grudnia od 13:00 do 20:00 program artystyczny GCK, wizyty Mikołajów (16:00 i 18:00) oraz koncert dla dzieci; w niedzielę 20 grudnia (13:00–18:00) strefa handlowa z ozdobami i przysmakami. Równolegle 19 grudnia odbywa się kameralny kiermasz w Rynie.',
        en: 'Traditional Christmas Market in central Giżycko, just minutes from Stranda Residence and Kisajno. Saturday Dec 19 (13:00–20:00) features concerts and Santa appearances; Sunday Dec 20 (13:00–18:00) focuses on artisan gifts and seasonal food.',
        de: 'Traditioneller Weihnachtsmarkt im Zentrum von Giżycko, nur wenige Minuten von Stranda Residence entfernt. Am Samstag (19.12., 13:00–20:00) mit Bühnenprogramm und Nikolaus, am Sonntag (20.12., 13:00–18:00) Kunsthandwerk und Spezialitäten.',
        lt: 'Tradicinė Kalėdų mugė Giżycko centre, vos kelios minutės nuo Stranda Residence.',
        cs: 'Tradiční vánoční trhy v centru Giżycka, jen pár minut od Stranda Residence.',
      },
      tip: {
        pl: 'Wskazówka: karta jarmarku zniknie automatycznie po 20 grudnia 2026 — na okres po Świętach zostają atrakcje całozimowe.',
        en: 'Tip: This seasonal event card automatically expires after December 20, 2026.',
        de: 'Hinweis: Diese Veranstaltungskarte blendet sich nach dem 20. Dezember 2026 automatisch aus.',
        lt: 'Patarimas: ši renginio kortelė automatiškai išnyks po 2026 m. gruodžio 20 d.',
        cs: 'Tip: Tato událost se po 20. prosinci 2026 automaticky skryje.',
      },
    },
    {
      id: 'lodowisko-mcsl',
      category: 'indoor',
      featuredOnHome: true,
      image: '/images/winter/lodowisko-mcsl.webp',
      badge: { pl: 'Pod dachem · Na każdą pogodę', en: 'Indoor · All-weather', de: 'Überdacht · Jedes Wetter', lt: 'Po stogu', cs: 'Kryté · Za každého počasí' },
      distance: '~3 km od Strandy',
      location: 'Mazurskie Centrum Sportów Lodowych, ul. Królowej Jadwigi 7D, Giżycko',
      hours: 'Pn–Pt 8:00–22:00 (ślizgawki głównie popołudniami) · Sob–Nd 9:00–22:00',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mazurskie+Centrum+Sportow+Lodowych+Gizycko',
      title: {
        pl: 'Kryte lodowisko MCSL Giżycko',
        en: 'MCSL Indoor Ice Rink Giżycko',
        de: 'Eishalle MCSL Giżycko',
        lt: 'Uždara čiuožykla MCSL Giżycko',
        cs: 'Krytý zimní stadion MCSL Giżycko',
      },
      shortDesc: {
        pl: 'Pełnowymiarowa zadaszona tafla lodowa z wypożyczalnią łyżew i chodzików dla dzieci — działa niezależnie od pogody.',
        en: 'Full-size indoor ice arena with skate rental and kid aids — guaranteed winter fun regardless of weather.',
        de: 'Große überdachte Eisfläche mit Schlittschuhverleih — wetterunabhängiger Winterspaß für Familien.',
        lt: 'Pilno dydžio dengta ledo arena su pačiūžų nuoma — veikia bet kokiu oru.',
        cs: 'Plnohodnotná krytá ledová plocha s půjčovnou bruslí — funguje za každého počasí.',
      },
      fullDesc: {
        pl: 'Nowoczesna kryta hala lodowa w Giżycku. Na miejscu działa wypożyczalnia łyżew, ostrzalnia oraz pomocniki do nauki jazdy dla najmłodszych. Idealna propozycja na popołudnie lub weekend — nawet gdy za oknem odwilż.',
        en: 'Modern indoor ice skating hall in Giżycko with skate rental, sharpening, and skating aids for kids. Works reliably even during milder winter days.',
        de: 'Moderne Eishalle in Giżycko mit Schlittschuhverleih und Laufhilfen für Kinder — ideal auch bei Tauwetter.',
        lt: 'Šiuolaikiška ledo arena Giżycke su pačiūžų nuoma.',
        cs: 'Moderní krytý zimní stadion v Giżycku s půjčovnou bruslí.',
      },
      tip: {
        pl: 'Przed wyjściem sprawdź tygodniowy grafik ślizgawek ogólnodostępnych na lodowiskogizycko.pl (w dni powszednie przed południem bywają treningi i szkoły).',
        en: 'Check the weekly public skating timetable on lodowiskogizycko.pl before heading out.',
        de: 'Prüfen Sie vorab den Wochenplan der öffentlichen Laufzeiten auf lodowiskogizycko.pl.',
        lt: 'Prieš vykdami patikrinkite viešojo čiuožimo grafiką lodowiskogizycko.pl.',
        cs: 'Před návštěvou zkontrolujte rozpis veřejného bruslení na lodowiskogizycko.pl.',
      },
    },
    {
      id: 'park-wodny-wilkasy',
      category: 'indoor',
      featuredOnHome: true,
      image: '/images/winter/basen-sauny-wilkasy.webp',
      badge: { pl: 'Basen i sauny', en: 'Pool & Saunas', de: 'Schwimmbad & Sauna', lt: 'Baseinas ir pirtys', cs: 'Bazén a sauny' },
      distance: '~4 km od Strandy i Kisajna',
      location: 'Park Wodny Wilkasy, ul. Olsztyńska 29A, Wilkasy k. Giżycka',
      hours: 'Pn–Sob 8:00–22:00 · Nd 11:00–20:00 (sauny Pn–Pt od 16:00, Sob od 14:00, Nd od 11:00)',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Park+Wodny+Wilkasy',
      title: {
        pl: 'Park Wodny Wilkasy — basen, jacuzzi i sauny',
        en: 'Wilkasy Water Park — Pool, Jacuzzi & Saunas',
        de: 'Erlebnisbad Wilkasy — Pool, Whirlpool & Saunen',
        lt: 'Wilkasy vandens parkas — baseinas ir pirtys',
        cs: 'Aquapark Wilkasy — bazén, vířivka a sauny',
      },
      shortDesc: {
        pl: 'Najbliższa kryta strefa wodna dla gości Strandy i Kisajna: basen sportowo-rekreacyjny, jacuzzi, zjeżdżalnia i strefa saun.',
        en: 'Closest indoor pool & sauna complex to Stranda and Kisajno: leisure pool, jacuzzi, slide and saunas included with ticket.',
        de: 'Nächstgelegenes Hallenbad ab Stranda & Kisajno: Schwimmbecken, Whirlpool, Rutsche und Saunabereich.',
        lt: 'Artimiausias uždaras baseinas su pirtimis ir sūkurine vonia šalia Stranda Residence.',
        cs: 'Nejbližší krytý bazén s vířivkou a saunami u Stranda Residence a Kisajna.',
      },
      fullDesc: {
        pl: 'Zaledwie 5–7 minut samochodem z Apartamentów Stranda Residence i Kisajno. Kryty basen, brodzik dla dzieci, zjeżdżalnia, wanny jacuzzi oraz sauny (zazwyczaj w cenie biletu wstępu na basen w godzinach pracy strefy saun). Obok działa też kręgielnia i ścianka wspinaczkowa.',
        en: 'Only 5–7 minutes by car from Stranda Residence and Kisajno. Features a lap & leisure pool, kids paddling pool, slide, jacuzzi tubs, and saunas (included in pool admission during sauna hours).',
        de: 'Nur 5–7 Autominuten von Stranda Residence entfernt. Schwimm- und Freizeitbecken, Kinderbecken, Rutsche, Whirlpool und Saunen.',
        lt: 'Vos 5–7 minutės automobiliu nuo Stranda Residence.',
        cs: 'Jen 5–7 minut autem od Stranda Residence.',
      },
      tip: {
        pl: 'Wskazówka: strefa saun działa w dni powszednie popołudniami (zazwyczaj od 16:00), w soboty od 14:00 i w niedziele od 11:00.',
        en: 'Tip: Saunas typically operate weekday afternoons from 16:00, Saturdays from 14:00, and Sundays from 11:00.',
        de: 'Tipp: Die Saunen öffnen werktags meist ab 16:00 Uhr, samstags ab 14:00 Uhr und sonntags ab 11:00 Uhr.',
        lt: 'Patarimas: pirtys darbo dienomis veikia po pietų (nuo 16:00), savaitgaliais — ilgiau.',
        cs: 'Tip: Sauny jsou v pracovní dny v provozu odpoledne (od 16:00), o víkendech déle.',
      },
    },
    {
      id: 'tropikana-mikolajki',
      category: 'indoor',
      featuredOnHome: true,
      image: '/images/winter/mikolajki-tropikana.webp',
      badge: { pl: 'Aquapark + Stok 700 m', en: 'Aquapark + 700m Ski Slope', de: 'Aquapark + 700m Skipiste', lt: 'Vandens parkas + trasa', cs: 'Aquapark + sjezdovka' },
      distance: '0 km Mikołajki · ~12 km Skorupki',
      location: 'Hotel Gołębiewski, ul. Mrągowska 34, Mikołajki',
      hours: 'Tropikana dla gości z zewnątrz: zazwyczaj Pn–Pt 11:00–16:00 · Stok zimą przy mrozach',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Park+Wodny+Tropikana+Mikolajki',
      title: {
        pl: 'Park Wodny Tropikana i Stok GołębiewSKI (Mikołajki)',
        en: 'Tropikana Water Park & GołębiewSKI Slope (Mikołajki)',
        de: 'Tropikana Erlebnisbad & Skipiste (Mikołajki)',
        lt: 'Tropikana vandens parkas ir slidinėjimo trasa (Mikołajki)',
        cs: 'Aquapark Tropikana a sjezdovka (Mikołajki)',
      },
      shortDesc: {
        pl: 'Duży kompleks basenów, saun, jacuzzi i groty solnej (dostępny biletowo dla gości z zewnątrz) oraz naśnieżany stok z 4-os. krzesłem.',
        en: 'Large indoor waterpark, saunas & salt cave open to outside visitors, plus a 700m artificially snowed ski slope with 4-seat chairlift.',
        de: 'Große Wasser- und Saunawelt (Tageskarten für externe Gäste) sowie 700 m beschneite Skipiste mit 4er-Sessellift.',
        lt: 'Didelis vandens parkas su pirtimis bei 700 m slidinėjimo trasa su keltuvu.',
        cs: 'Velký aquapark se saunami a 700m zasněžovaná sjezdovka se 4sedačkovou lanovkou.',
      },
      fullDesc: {
        pl: 'Idealna całodniowa baza zimowa dla gości Apartamentu w Mikołajkach oraz Domków Skorupki. Park Wodny Tropikana oferuje basen z falą, zjeżdżalnie, sauny suche i parowe, jacuzzi tematyczne i grotę solną (bilet z zewnątrz ok. 70 zł / 1,5 h dorosły, 35 zł ulgowy). Przy ujemnych temperaturach działa sąsiedni stok narciarski ok. 700 m z 4-osobową koleją linową i wypożyczalnią sprzętu.',
        en: 'Great winter hub for guests staying at Apartament Mikołajki and Domki Skorupki: wave pool, slides, dry & steam saunas, jacuzzi and salt cave, plus a 700m chairlift ski slope during freezing weather.',
        de: 'Perfekt für Gäste in Mikołajki und Skorupki: Wellenbad, Rutschen, Saunen, Salzgrotte sowie 700 m Piste mit Sessellift bei Frost.',
        lt: 'Puiki žiemos pramoga apsistojusiems Mikołajki ir Skorupki.',
        cs: 'Ideální celodenní program pro hosty v Mikołajkách a Skorupkách.',
      },
      tip: {
        pl: 'W okresach świątecznych i ferii warto potwierdzić telefonicznie w recepcji godziny wejść dla gości z zewnątrz oraz uruchomienie stoku.',
        en: 'During holidays and winter break, call reception to confirm non-hotel visitor hours and slope status.',
        de: 'In den Ferienzeiten empfiehlt sich ein kurzer Anruf für tagesaktuelle Einlasszeiten und Pistenstatus.',
        lt: 'Švenčių metu rekomenduojama telefonu pasitikslinti lankymo laiką.',
        cs: 'O svátcích a prázdninách doporučujeme ověřit otevírací dobu pro externí hosty telefonicky.',
      },
    },
    {
      id: 'zamek-ryn-spa',
      category: 'indoor',
      featuredOnHome: true,
      image: '/images/winter/zamek-ryn-zima.webp',
      badge: { pl: 'Zamek · SPA i kręgielnia', en: 'Castle · SPA & Bowling', de: 'Burg · SPA & Bowling', lt: 'Pilis · SPA ir boulingas', cs: 'Hrad · SPA a bowling' },
      distance: '~10 km Skorupki · ~20 km Giżycko',
      location: 'Hotel Zamek Ryn, Plac Wolności 2, Ryn',
      hours: 'Basen SPA Księżnej Anny: 8:00–22:00 · Kręgielnia: popołudnia i weekendy',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Zamek+Ryn',
      title: {
        pl: 'Zamek w Rynie — SPA Księżnej Anny i kręgielnia',
        en: 'Ryn Castle — Princess Anna SPA & Bowling',
        de: 'Burg Ryn — SPA Księżnej Anny & Bowling',
        lt: 'Ryn pilis — SPA ir boulingas',
        cs: 'Hrad Ryn — SPA a bowling',
      },
      shortDesc: {
        pl: 'XIV-wieczny zamek krzyżacki z basenem i saunarium w SPA Księżnej Anny oraz 3-torową kręgielnią w Zbrojowni — dostępne dla gości z zewnątrz.',
        en: '14th-century Teutonic castle with Princess Anna SPA pool & saunas plus a 3-lane bowling alley in the Armory, open to outside guests.',
        de: 'Ordensburg aus dem 14. Jh. mit Hallenbad & Saunarium im SPA Księżnej Anny sowie Bowlingbahn für externe Gäste.',
        lt: 'XIV a. pilis su baseinu, pirtimis ir 3 takelių boulingu svečiams.',
        cs: 'Křižácký hrad ze 14. století s bazénem, saunami a 3dráhovým bowlingem pro veřejnost.',
      },
      fullDesc: {
        pl: 'Świetny cel na zimowe popołudnie lub wieczór między Giżyckiem a Mikołajkami. Basen z saunarium w strefie SPA Księżnej Anny oraz trzytorowa kręgielnia w zamkowej Zbrojowni są udostępniane biletowo również gościom spoza hotelu. Na miejscu można także zwiedzić zamek z przewodnikiem.',
        en: 'A memorable winter afternoon between Giżycko and Mikołajki: the pool & saunarium in Princess Anna SPA and the 3-lane Armory bowling alley welcome outside visitors by ticket/reservation.',
        de: 'Ein stimmungsvolles Winterziel zwischen Giżycko und Mikołajki mit Pool, Saunarium, Bowlingbahn und Burgführungen.',
        lt: 'Puiki žiemos popietės idėja tarp Giżycko ir Mikołajki.',
        cs: 'Skvělý cíl na zimní odpoledne mezi Giżyckem a Mikołajkami.',
      },
      tip: {
        pl: 'Tor w kręgielni i wejście do strefy SPA Księżnej Anny warto zarezerwować z wyprzedzeniem (obowiązują godziny dedykowane dla dzieci do lat 16).',
        en: 'Reserve bowling lanes in advance and check children hours in the SPA pool.',
        de: 'Reservieren Sie die Bowlingbahn vorab und beachten Sie die Kinderzeiten im SPA-Pool.',
        lt: 'Boulingo takelį rekomenduojama rezervuoti iš anksto.',
        cs: 'Dráhu na bowling doporučujeme rezervovat předem.',
      },
    },
    {
      id: 'stoki-mragowo-goldap',
      category: 'outdoor',
      featuredOnHome: true,
      image: '/images/winter/stoki-piekna-gora.webp',
      badge: { pl: 'Narty i snowboard', en: 'Skiing & Snowboard', de: 'Ski & Snowboard', lt: 'Slidinėjimas', cs: 'Lyže a snowboard' },
      distance: '~22–40 km Mrągowo · ~55 km Gołdap',
      location: 'Góra Czterech Wiatrów (Mrągowo) & Piękna Góra (Gołdap)',
      hours: 'Czynne w sezonie zimowym przy ujemnych temperaturach (naśnieżanie)',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gora+Czterech+Wiatrow+Mragowo',
      title: {
        pl: 'Stoki narciarskie: Góra Czterech Wiatrów i Piękna Góra',
        en: 'Masurian Ski Slopes: Mrągowo & Piękna Góra (Gołdap)',
        de: 'Skigebiete: Góra Czterech Wiatrów & Piękna Góra',
        lt: 'Slidinėjimo trasos: Mrągowo ir Piękna Góra (Gołdap)',
        cs: 'Skiareály: Góra Czterech Wiatrów a Piękna Góra',
      },
      shortDesc: {
        pl: 'Dwa główne działające ośrodki narciarskie regionu: trasy nad jez. Czos w Mrągowie oraz krzesełko i obrotowa kawiarnia w Gołdapi.',
        en: 'Two main active ski resorts in the region: illuminated slopes by Lake Czos in Mrągowo and chairlift + revolving hilltop café in Gołdap.',
        de: 'Die zwei wichtigsten aktiven Skizentren der Region: Pisten am Czos-See in Mrągowo sowie Sessellift & Drehcafé in Gołdap.',
        lt: 'Du pagrindiniai veikiantys regiono slidinėjimo centrai su įrangos nuoma.',
        cs: 'Dva hlavní lyžařské areály v regionu s půjčovnou a večerním osvětlením.',
      },
      fullDesc: {
        pl: 'Na Mazurach też można pojeździć na nartach i desce. Góra Czterech Wiatrów w Mrągowie (~22 km od Domków Skorupki, ~40 km od Giżycka) oferuje kilka oświetlonych tras, wyciągi i wypożyczalnię sprzętu. Piękna Góra pod Gołdapią (~55 km od Giżycka) to ok. 2 km tras, 2-osobowa kolej krzesełkowa oraz jedyna w Polsce obrotowa kawiarnia na szczycie.',
        en: 'Yes, you can ski in Masuria! Góra Czterech Wiatrów in Mrągowo (~22 km from Skorupki) offers floodlit slopes and rental, while Piękna Góra in Gołdap (~55 km from Giżycko) features a chairlift and revolving panoramic café.',
        de: 'Góra Czterech Wiatrów in Mrągowo (~22 km ab Skorupki) bietet beleuchtete Pisten und Verleih; Piękna Góra in Gołdap (~55 km ab Giżycko) lockt mit Sessellift und Drehcafé.',
        lt: 'Mrągowo (~22 km nuo Skorupki) ir Piękna Góra Gołdape (~55 km nuo Giżycko).',
        cs: 'Mrągowo (~22 km ze Skorupek) a Piękna Góra u Gołdapi (~55 km z Giżycka).',
      },
      tip: {
        pl: 'Przed wyjazdem zawsze sprawdź kamery online i komunikat ośrodka — uruchomienie wyciągów zależy od ujemnych temperatur i naśnieżania.',
        en: 'Always check live webcams before driving — lift opening depends on freezing temperatures.',
        de: 'Prüfen Sie vor der Abfahrt die Live-Webcams — der Liftbetrieb hängt von Minustemperaturen ab.',
        lt: 'Prieš išvykdami patikrinkite kameras internete — trasų veikla priklauso nuo oro.',
        cs: 'Před odjezdem ověřte aktuální stav sjezdovek na webkamerách.',
      },
    },
    {
      id: 'boyen-wilczy-szaniec-zima',
      category: 'holiday',
      featuredOnHome: !SHOW_CHRISTMAS_MARKET,
      image: '/images/attractions/wilczy-szaniec.webp',
      badge: { pl: 'Czynne cały rok', en: 'Open year-round', de: 'Ganzjährig geöffnet', lt: 'Veikia visus metus', cs: 'Otevřeno celoročně' },
      distance: '2,5 km Stranda · 15 km Fuleda',
      location: 'Twierdza Boyen (Giżycko) & Wilczy Szaniec (Gierłoż)',
      hours: 'Boyen: 9:00–16:00 (kasa do 15:00) · Wilczy Szaniec: 8:00–16:00',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Twierdza+Boyen+Gizycko',
      title: {
        pl: 'Twierdza Boyen i Wilczy Szaniec zimą',
        en: 'Boyen Fortress & Wolf’s Lair in Winter',
        de: 'Festung Boyen & Wolfsschanze im Winter',
        lt: 'Boyen tvirtovė ir Vilko irštva žiemą',
        cs: 'Pevnost Boyen a Vlčí doupě v zimě',
      },
      shortDesc: {
        pl: 'Dwa najsłynniejsze zabytki Mazur otwarte przez całą zimę — ciche alejki, ceglane mury i monumentalne bunkry bez letnich kolejek.',
        en: 'Two iconic Masurian landmarks open all winter — snow-dusted brick walls and forest bunkers without summer queues.',
        de: 'Zwei Wahrzeichen Masurens ganzjährig begehbar — verschneite Festungswälle und Waldbunker ohne Sommerandrang.',
        lt: 'Dvi garsiausios Mozūrijos istorinės vietos, atviros visą žiemą be eilių.',
        cs: 'Dvě slavné mazurské památky otevřené celou zimu bez letních front.',
      },
      fullDesc: {
        pl: 'Oba historyczne kompleksy działają codziennie także zimą. W Twierdzy Boyen (2,5 km od Strandy) zimą zalecany jest odśnieżany szlak niebieski (9:00–16:00, kasa do 15:00). W Wilczym Szańcu w Gierłoży (15 km od Fuledy, 25 km od Giżycka) zwiedza się teren zewnętrzny z potężnymi ruinami schronów codziennie 8:00–16:00 (zimą bez ekspozycji wewnętrznych).',
        en: 'Both historic sites stay open daily in winter. Boyen Fortress (2.5 km from Stranda) recommends the winter Blue Trail (9:00–16:00, tickets until 15:00); Wolf’s Lair (15 km from Fuleda) opens its outdoor bunker trail daily 8:00–16:00.',
        de: 'Beide Anlagen sind auch im Winter täglich geöffnet: Festung Boyen 9:00–16:00 Uhr (blauer Winterweg), Wolfsschanze 8:00–16:00 Uhr (Außengelände).',
        lt: 'Boyen tvirtovė veikia 9:00–16:00, Vilko irštva — 8:00–16:00 (lauko teritorija).',
        cs: 'Pevnost Boyen 9:00–16:00, Vlčí doupě 8:00–16:00 (venkovní areál bunkrů).',
      },
      tip: {
        pl: 'Załóż ciepłe buty z dobrą podeszwą i zaplanuj wejście przed 14:30 (w grudniu zmrok zapada wcześnie; 24.12 i 1.01 godziny mogą być ograniczone).',
        en: 'Wear sturdy winter boots and arrive before 14:30 — winter dusk falls early.',
        de: 'Festes Winter-Schuhwerk anziehen und vor 14:30 Uhr starten (frühe Dämmerung).',
        lt: 'Avėkite šiltus batus ir atvykite iki 14:30.',
        cs: 'Vezměte si teplou obuv a přijďte před 14:30.',
      },
    },
    {
      id: 'bojery-morsowanie-biegowki',
      category: 'outdoor',
      featuredOnHome: false,
      image: '/images/winter/bojery-mazury.webp',
      badge: { pl: 'Bojery · Morsowanie · Kuligi', en: 'Iceboats · Cold Plunge · Sleighs', de: 'Eissegeln · Eisbaden · Schlitten', lt: 'Ledrogės ir gamta', cs: 'Lední jachty a běžky' },
      distance: '0–15 km (Kisajno, Niegocin, Las Miejski)',
      location: 'Jez. Kisajno i Niegocin · Las Miejski k. Giżycka · Puszcza Piska',
      hours: 'Zależnie od mrozu i pokrywy śnieżnej (grudzień–marzec)',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jezioro+Kisajno+Gizycko',
      title: {
        pl: 'Bojery na Niegocinie i Kisajnie, morsowanie, biegówki i kuligi',
        en: 'DN Iceboats on Lake Niegocin, Cold Plunging & Cross-Country Skiing',
        de: 'Eissegeln auf Niegocin & Kisajno, Eisbaden & Langlauf',
        lt: 'Ledrogės Niegocino ežere, maudynės eketėje ir lygumų slidės',
        cs: 'Lední jachting na Niegocinu, otužování a běžky',
      },
      shortDesc: {
        pl: 'Giżycko to polska stolica bojerów. Przy silnym mrozie jeziora zamieniają się w lodowe tory, a pobliskie lasy w trasy na biegówki i kuligi.',
        en: 'Giżycko is Poland’s iceboat capital. Deep frost transforms Lake Niegocin & Kisajno into ice-sailing tracks, while nearby forests invite cross-country skiing and horse sleigh rides.',
        de: 'Giżycko ist Polens Hauptstadt des Eissegelns. Bei starkem Frost sausen Eisjachten über die Seen, während die Wälder zum Langlauf und zu Kutschfahrten einladen.',
        lt: 'Giżycko — Lenkijos ledrogių sostinė, o aplinkiniai miškai puikiai tinka slidinėjimui.',
        cs: 'Giżycko je polské hlavní město ledního jachtingu; okolní lesy lákají na běžky a jízdy na saních.',
      },
      fullDesc: {
        pl: 'Prawdziwy klimat zimowych Mazur tuż za progiem naszych obiektów: zimowe spacery brzegiem zamarzającego Kisajna i Dobskiego, popularne spotkania morsów na giżyckich plażach, wytyczone dukty Lasu Miejskiego pod Giżyckiem idealne pod narty biegowe oraz kuligi z ogniskiem organizowane przez okoliczne stadniny. Gdy lód osiągnie bezpieczną grubość, na Niegocinie i Kisajnie pojawiają się regatowe bojery klasy DN.',
        en: 'Authentic Masurian winter right outside our doors: frozen lakeshore walks along Kisajno and Dobskie, local winter swimming clubs, forest trails for cross-country skiing, horse-drawn sleigh rides with bonfires, and DN-class iceboat regattas on frozen Lake Niegocin.',
        de: 'Echter masurischer Winter direkt vor der Haustür: Spaziergänge am zugefrorenen Kisajno-See, Eisbaden, Waldlauf-Loipen, Pferdeschlittenfahrten mit Lagerfeuer und DN-Eissegelregatten.',
        lt: 'Tikra žiemos Mozūrijos atmosfera šalia mūsų apartamentų ir namelių.',
        cs: 'Pravá zimní atmosféra Mazur přímo u našich objektů.',
      },
      tip: {
        pl: 'Bezpieczeństwo: na zamarzniętą taflę wchodź wyłącznie przy potwierdzonej grubości lodu i z lokalnym instruktorem bojerowym.',
        en: 'Safety first: only step onto lake ice when thickness is officially confirmed and with local guides.',
        de: 'Sicherheit: Betreten Sie Eisflächen nur bei bestätigter Eisstärke und mit erfahrenen Guides.',
        lt: 'Saugumas: ant ledo lipkite tik įsitikinę saugiu jo storiu.',
        cs: 'Bezpečnost: na zamrzlé jezero vstupujte jen při ověřené tloušťce ledu.',
      },
    },
  ];

  const PHOTO_CREDITS = [
    { label: 'Hero 01: Świąteczny półwysep', author: 'Norbert Nagel', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Badesee_Walldorf_-_M%C3%B6rfelden-Walldorf_-_Dezember_-_03.jpg' },
    { label: 'Hero 02: Zimowa rezydencja i choinki', author: 'Wilfredo Rodríguez', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Maison_Maizerets_with_lit_Christmas_trees_at_dusk,_Quebec_City.jpg' },
    { label: 'Hero 03: Zimowy półwysep (lot ptaka)', author: 'Ximonic (Simo Räsänen)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Vanhankyl%C3%A4nniemi_at_Tuusulanj%C3%A4rvi_in_J%C3%A4rvenp%C3%A4%C3%A4,_Uusimaa,_Finland,_2021_March.jpg' },
    { label: 'Hero 04: Leśne jezioro pod śniegiem', author: 'ArildV', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:S%C3%B6derbysj%C3%B6n_January_2026_01.jpg' },
    { label: 'Hero 05: Złoty zachód nad lodem', author: 'Yinan Chen', lic: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Sunset_Over_The_Frozen_Lake_(140612289).jpeg' },
    { label: 'Hero 06: Śnieżny pomost (Jez. Chodzieskie)', author: 'Stanley krawczyk', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Jezioro_Chodzieskie,_pomost_zim%C4%85_2.jpg' },
    { label: 'Hero 07: Mazury zimą (Jez. Zyzdrój Wielki)', author: 'Aga Viburno', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Jezioro_Zyzdr%C3%B3j_Wielki_-_zima_-_panoramio.jpg' },
    { label: 'Hero 08: Złoty świt nad borem', author: 'W.carter', lic: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Red_cottages_in_winter_mist_in_Brastad.jpg' },
    { label: 'Hero 09: Ośnieżony bór sosnowy', author: 'Aleks G', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Russia._Moscow_Region._Winter_pine_wood,_lake_Kratovskoe_area.JPG' },
    { label: 'Hero 10: Świąteczne gwiazdy 2700 K', author: 'Dietmar Rabich', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Marktstra%C3%9Fe,_Weihnachtsbeleuchtung_--_2021_--_9223.jpg' },
    { label: 'Jarmark Bożonarodzeniowy', author: 'Ludovic Delot', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Christmas_market_lights_over_the_stalls_at_night_in_Salzburg_(December_2026).jpg' },
    { label: 'Kryte lodowisko', author: 'Tim Sheerman-Chase', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Inside_Portsmouth_On_Ice.jpg' },
    { label: 'Basen i strefa relaksu', author: 'Kgbo', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Indoor_swimming_pool_at_Hotel_Mercure_Krynica_Zdroj_Resort_%26_Spa,_Poland,_2023,_02.jpg' },
    { label: 'Hotel Gołębiewski Mikołajki', author: 'GringoPL', lic: 'CC BY-SA 3.0 pl', url: 'https://commons.wikimedia.org/wiki/File:Miko%C5%82ajki_-_Go%C5%82%C4%99biewski.jpg' },
    { label: 'Zamek w Rynie', author: 'Dakorps', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Zamek_w_Rynie_z_lotu_ptaka.jpg' },
    { label: 'Stok narciarski nocą', author: 'Krzysztof Popławski', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Stok_narciarski,_G%C3%B3rka_%C5%9Arodulska,_Zima,_Sosnowiec.jpg' },
    { label: 'Bojery klasy DN', author: 'Raul Kern', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Dn_nasva_0750.jpg' },
  ];

  const SNOWFLAKE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;display:block;flex-shrink:0;" aria-hidden="true"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/><path d="M9.5 4.5 12 7l2.5-2.5"/><path d="M9.5 19.5 12 17l2.5 2.5"/><path d="M4.5 9.5 7 12l-2.5 2.5"/><path d="M19.5 9.5 17 12l2.5 2.5"/></svg>';

  // Golden smiling snowflake: outer crystalline arms rotate gently while the warm smiling medallion stays upright
  const SMILING_SNOWFLAKE_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="mh-w-gold-face" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FEF3C7"/>
          <stop offset="55%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#D97706"/>
        </radialGradient>
      </defs>
      <g class="mh-w-flake-rays" stroke="#FCD34D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="22" y1="3" x2="22" y2="41"/>
        <line x1="5.55" y1="12.5" x2="38.45" y2="31.5"/>
        <line x1="38.45" y1="12.5" x2="5.55" y2="31.5"/>
        <path d="M18.6 7.4 22 10.6 25.4 7.4"/>
        <path d="M18.6 36.6 22 33.4 25.4 36.6"/>
        <path d="M7.6 17.5 11.9 16.2 11.1 11.7"/>
        <path d="M36.4 26.5 32.1 27.8 32.9 32.3"/>
        <path d="M32.9 11.7 32.1 16.2 36.4 17.5"/>
        <path d="M11.1 32.3 11.9 27.8 7.6 26.5"/>
        <circle cx="22" cy="3" r="1.2" fill="#FEF3C7" stroke="none"/>
        <circle cx="22" cy="41" r="1.2" fill="#FEF3C7" stroke="none"/>
        <circle cx="5.55" cy="12.5" r="1.2" fill="#FEF3C7" stroke="none"/>
        <circle cx="38.45" cy="31.5" r="1.2" fill="#FEF3C7" stroke="none"/>
        <circle cx="38.45" cy="12.5" r="1.2" fill="#FEF3C7" stroke="none"/>
        <circle cx="5.55" cy="31.5" r="1.2" fill="#FEF3C7" stroke="none"/>
      </g>
      <g class="mh-w-flake-face">
        <circle cx="22" cy="22" r="8.4" fill="url(#mh-w-gold-face)" stroke="#FEF3C7" stroke-width="1.15"/>
        <circle cx="19.1" cy="20.6" r="1.15" fill="#0F172A"/>
        <circle cx="24.9" cy="20.6" r="1.15" fill="#0F172A"/>
        <circle cx="19.45" cy="20.2" r="0.4" fill="#FFFFFF"/>
        <circle cx="25.25" cy="20.2" r="0.4" fill="#FFFFFF"/>
        <circle cx="16.9" cy="22.4" r="1.05" fill="#EA580C" opacity="0.4"/>
        <circle cx="27.1" cy="22.4" r="1.05" fill="#EA580C" opacity="0.4"/>
        <path d="M18.6 23.4 Q22 26.7 25.4 23.4" stroke="#0F172A" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </g>
    </svg>
  `;

  /* ==================== 3. LANGUAGE & TOP-LAYER DIALOG HELPERS (MWG) ==================== */
  function getLang() {
    try {
      const saved = localStorage.getItem('mazury_lang');
      if (saved && I18N[saved]) return saved;
    } catch { /* ignore */ }
    const htmlLang = (document.documentElement.lang || 'pl').slice(0, 2).toLowerCase();
    return I18N[htmlLang] ? htmlLang : 'pl';
  }

  function tr(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.pl || obj.en || '';
  }

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
  }

  async function closeModalDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 380)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  let detailDialogEl = null;
  function ensureDetailDialog() {
    if (detailDialogEl && document.body.contains(detailDialogEl)) return detailDialogEl;
    const dlg = document.createElement('dialog');
    dlg.id = 'mh-w-detail-dialog';
    dlg.className = 'mh-w-dialog';
    dlg.setAttribute('closedby', 'any');
    dlg.setAttribute('aria-labelledby', 'mh-w-dlg-title');
    dlg.innerHTML = `
      <div class="mh-w-dialog__media">
        <img id="mh-w-dlg-img" src="" alt="" width="960" height="640">
        <button type="button" class="mh-w-dialog__close" id="mh-w-dlg-close" aria-label="Zamknij">&times;</button>
      </div>
      <div class="mh-w-dialog__body">
        <p class="mh-w-dialog__kicker" id="mh-w-dlg-kicker"></p>
        <h2 class="mh-w-dialog__title" id="mh-w-dlg-title"></h2>
        <p class="mh-w-dialog__desc" id="mh-w-dlg-desc"></p>
        <dl class="mh-w-dialog__grid" id="mh-w-dlg-grid"></dl>
        <p class="mh-w-dialog__tip" id="mh-w-dlg-tip"></p>
        <div class="mh-w-dialog__foot">
          <a class="mh-w-cta mh-w-cta--gold" id="mh-w-dlg-maps" href="#" target="_blank" rel="noopener noreferrer"></a>
          <button type="button" class="mh-w-page-card__btn" id="mh-w-dlg-close-foot"></button>
        </div>
      </div>
    `;
    document.body.appendChild(dlg);

    dlg.querySelector('#mh-w-dlg-close').addEventListener('click', () => closeModalDialog(dlg));
    dlg.querySelector('#mh-w-dlg-close-foot').addEventListener('click', () => closeModalDialog(dlg));
    dlg.addEventListener('cancel', (e) => {
      if (!supportsTopLayerExit() && e.cancelable) {
        e.preventDefault();
        closeModalDialog(dlg);
      }
    });

    // Safari fallback for closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let outsideDown = false;
      const isOutside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dlg.addEventListener('pointerdown', (e) => { outsideDown = isOutside(e); });
      dlg.addEventListener('pointerup', (e) => {
        if (outsideDown && isOutside(e)) closeModalDialog(dlg);
        outsideDown = false;
      });
    }

    detailDialogEl = dlg;
    return dlg;
  }

  function openAttractionDialog(item) {
    const lang = getLang();
    const copy = I18N[lang];
    const dlg = ensureDetailDialog();
    const img = dlg.querySelector('#mh-w-dlg-img');
    img.src = asset(item.image) + HERO_VER;
    img.alt = tr(item.title, lang);
    dlg.querySelector('#mh-w-dlg-kicker').textContent = tr(item.badge, lang);
    dlg.querySelector('#mh-w-dlg-title').textContent = tr(item.title, lang);
    dlg.querySelector('#mh-w-dlg-desc').textContent = tr(item.fullDesc, lang);
    dlg.querySelector('#mh-w-dlg-tip').textContent = tr(item.tip, lang);
    dlg.querySelector('#mh-w-dlg-maps').href = item.mapsUrl;
    dlg.querySelector('#mh-w-dlg-maps').textContent = copy.mapsBtn;
    dlg.querySelector('#mh-w-dlg-close-foot').textContent = copy.closeBtn;
    dlg.querySelector('#mh-w-dlg-close').setAttribute('aria-label', copy.closeBtn);

    const grid = dlg.querySelector('#mh-w-dlg-grid');
    grid.innerHTML = `
      <div><dt>${copy.lblDistance}</dt><dd>${item.distance}</dd></div>
      <div><dt>${copy.lblHours}</dt><dd>${item.hours}</dd></div>
      <div style="grid-column: 1 / -1"><dt>${copy.lblLocation}</dt><dd>${item.location}</dd></div>
    `;
    dlg.showModal();
  }

  /* ==================== 4. SHARP VECTOR LOGO + DAY/NIGHT WINTER SCENES (HERO, LUKSUS, CZARTER) ==================== */
  function isNightMode() {
    return document.documentElement.classList.contains('dark');
  }

  // Razor-sharp white vector logo over dark hero or in dark theme, original dark vector logo on scrolled light navbar
  let themeObserver = null;
  let observedNav = null;
  let scrollBound = false;
  function syncThemeBoundScenes() {
    const dark = isNightMode();

    // 1) Navbar logo sharpness (always white on transparent hero or dark mode; always original dark on scrolled white navbar)
    const nav = document.querySelector('nav.fixed');
    if (nav) {
      const logoImg = nav.querySelector('img[alt="Mazury.Holiday"]');
      if (logoImg) {
        const isTransparent = nav.classList.contains('bg-transparent') && window.scrollY <= 50;
        const wantsWhite = (isTransparent && (isHomePage() || isAttractionsPage())) || dark;
        const targetSrc = wantsWhite ? HERO_LOGO_WHITE : HERO_LOGO_DARK;
        if (logoImg.getAttribute('src') !== targetSrc) {
          logoImg.setAttribute('src', targetSrc);
        }
      }
      if (nav !== observedNav) {
        if (themeObserver) themeObserver.disconnect();
        themeObserver = new MutationObserver(() => syncThemeBoundScenes());
        themeObserver.observe(nav, { attributes: true, attributeFilter: ['class'] });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        observedNav = nav;
      }
    }
    if (!scrollBound) {
      scrollBound = true;
      window.addEventListener('scroll', () => {
        syncThemeBoundScenes();
        requestAnimationFrame(syncThemeBoundScenes);
      }, { passive: true });
    }

    // 2) Main Hero Day / Night winter image crossfade
    const hero = document.querySelector('.mh-w-hero-enhanced');
    if (hero) {
      hero.dataset.slideTone = dark ? 'dark' : 'bright';
      hero.dataset.winterMode = dark ? 'night' : 'day';
      const dayImg = hero.querySelector('.mh-w-hero-slide--day');
      const nightImg = hero.querySelector('.mh-w-hero-slide--night');
      if (dayImg) dayImg.classList.toggle('is-active', !dark);
      if (nightImg) {
        if (dark && nightImg.loading === 'lazy') nightImg.loading = 'eager';
        nightImg.classList.toggle('is-active', dark);
      }
    }

    // 3) "Luksus tkwi w szczegółach" Day / Night winter image crossfade
    const luksus = document.querySelector('.mh-w-luksus-enhanced');
    if (luksus) {
      luksus.dataset.winterMode = dark ? 'night' : 'day';
      const lDay = luksus.querySelector('.mh-w-luksus-slide--day');
      const lNight = luksus.querySelector('.mh-w-luksus-slide--night');
      if (lDay) lDay.classList.toggle('is-active', !dark);
      if (lNight) {
        if (dark && lNight.loading === 'lazy') lNight.loading = 'eager';
        lNight.classList.toggle('is-active', dark);
      }
    }
  }

  function mountHeroDayNight(heroSection) {
    const mediaBox = heroSection.querySelector(':scope > div:first-child');
    if (!mediaBox) return;

    if (!mediaBox.querySelector('.mh-w-hero-slides')) {
      const dark = isNightMode();
      const slidesWrap = document.createElement('div');
      slidesWrap.className = 'mh-w-hero-slides';
      slidesWrap.setAttribute('aria-hidden', 'true');

      const dayImg = document.createElement('img');
      dayImg.src = HERO_DAY_SRC;
      dayImg.srcset = `${HERO_DAY_1920_SRC} 1920w, ${HERO_DAY_SRC} 3840w`;
      dayImg.sizes = '100vw';
      dayImg.alt = '';
      dayImg.width = 3840;
      dayImg.height = 2160;
      dayImg.decoding = 'async';
      dayImg.setAttribute('fetchpriority', dark ? 'low' : 'high');
      if (dark) dayImg.loading = 'lazy';
      dayImg.className = 'mh-w-hero-slide mh-w-hero-slide--day' + (!dark ? ' is-active' : '');

      const nightImg = document.createElement('img');
      nightImg.src = HERO_NIGHT_SRC;
      nightImg.srcset = `${HERO_NIGHT_1920_SRC} 1920w, ${HERO_NIGHT_SRC} 3840w`;
      nightImg.sizes = '100vw';
      nightImg.alt = '';
      nightImg.width = 3840;
      nightImg.height = 2160;
      nightImg.decoding = 'async';
      nightImg.setAttribute('fetchpriority', dark ? 'high' : 'low');
      if (!dark) nightImg.loading = 'lazy';
      nightImg.className = 'mh-w-hero-slide mh-w-hero-slide--night' + (dark ? ' is-active' : '');

      slidesWrap.appendChild(dayImg);
      slidesWrap.appendChild(nightImg);
      mediaBox.appendChild(slidesWrap);
    }

    // Ultra-delicate CSS-only Night Snowfall (zero canvas loop; shown ONLY when html.dark is active)
    if (!mediaBox.querySelector('.mh-w-night-snow')) {
      const snowWrap = document.createElement('div');
      snowWrap.className = 'mh-w-night-snow';
      snowWrap.setAttribute('aria-hidden', 'true');
      const count = 16;
      let flakesHtml = '';
      for (let i = 0; i < count; i++) {
        const left = ((i * 37 + 11) % 98) + 1;
        const size = (2.2 + ((i * 19) % 24) / 10).toFixed(1);
        const dur = (11 + ((i * 7) % 11)).toFixed(1);
        const delay = (-((i * 2.3) % 16)).toFixed(1);
        const sway = (((i % 2 === 0 ? 1 : -1) * (12 + ((i * 5) % 18)))).toFixed(0);
        const opacity = (0.34 + ((i * 13) % 42) / 100).toFixed(2);
        flakesHtml += `<span class="mh-w-flake" style="left:${left}%;width:${size}px;height:${size}px;opacity:${opacity};animation-duration:${dur}s;animation-delay:${delay}s;--mh-sway:${sway}px"></span>`;
      }
      snowWrap.innerHTML = flakesHtml;
      mediaBox.appendChild(snowWrap);
    }
  }

  function mountLuksusDayNight() {
    const origImg = document.querySelector('main section img[src*="DJI_0017_optimized"], main section img[alt="Luxury background"]');
    const luksusSec = origImg?.closest('section');
    if (!luksusSec) return;
    luksusSec.classList.add('mh-w-luksus-enhanced');

    const imgWrap = origImg.parentElement;
    if (imgWrap && !imgWrap.querySelector('.mh-w-luksus-slides')) {
      const dark = isNightMode();
      const slidesWrap = document.createElement('div');
      slidesWrap.className = 'mh-w-luksus-slides';
      slidesWrap.setAttribute('aria-hidden', 'true');

      const dayImg = document.createElement('img');
      dayImg.src = LUKSUS_DAY_SRC;
      dayImg.srcset = `${LUKSUS_DAY_1920_SRC} 1920w, ${LUKSUS_DAY_SRC} 3840w`;
      dayImg.sizes = '100vw';
      dayImg.alt = '';
      dayImg.width = 3840;
      dayImg.height = 2160;
      dayImg.loading = 'lazy';
      dayImg.decoding = 'async';
      dayImg.className = 'mh-w-luksus-slide mh-w-luksus-slide--day' + (!dark ? ' is-active' : '');

      const nightImg = document.createElement('img');
      nightImg.src = LUKSUS_NIGHT_SRC;
      nightImg.srcset = `${LUKSUS_NIGHT_1920_SRC} 1920w, ${LUKSUS_NIGHT_SRC} 3840w`;
      nightImg.sizes = '100vw';
      nightImg.alt = '';
      nightImg.width = 3840;
      nightImg.height = 2160;
      nightImg.loading = 'lazy';
      nightImg.decoding = 'async';
      nightImg.className = 'mh-w-luksus-slide mh-w-luksus-slide--night' + (dark ? ' is-active' : '');

      slidesWrap.appendChild(dayImg);
      slidesWrap.appendChild(nightImg);
      imgWrap.appendChild(slidesWrap);
    }
  }

  function mountCzarterWinterHero() {
    const czarterSec = document.getElementById('czarter');
    if (!czarterSec) return;
    czarterSec.classList.add('mh-w-czarter-enhanced');
    // ONLY replace the full-bleed background hero image; keep the front Stillo 30 VIP tile completely untouched
    const bgImg = czarterSec.querySelector('img[alt="Charter background"]');
    if (bgImg && bgImg.getAttribute('src') !== CZARTER_WINTER_BG_SRC) {
      bgImg.setAttribute('srcset', `${CZARTER_WINTER_BG_1920_SRC} 1920w, ${CZARTER_WINTER_BG_SRC} 3840w`);
      bgImg.setAttribute('sizes', '100vw');
      bgImg.setAttribute('src', CZARTER_WINTER_BG_SRC);
      bgImg.loading = 'lazy';
      bgImg.decoding = 'async';
    }
  }

  /* ==================== 6. HOMEPAGE ENHANCEMENT (HERO + LUKSUS + CZARTER + #zima-atrakcje) ==================== */
  function stripBase(pathname) {
    let p = pathname || '/';
    if (ASSET_BASE && p.toLowerCase().startsWith(ASSET_BASE.toLowerCase())) {
      p = p.slice(ASSET_BASE.length) || '/';
    }
    return p.replace(/\/+$/, '') || '/';
  }

  function isHomePage() {
    const p = stripBase(window.location.pathname);
    return p === '/' || p === '/index.html';
  }

  function isAttractionsPage() {
    const p = stripBase(window.location.pathname);
    return p === '/atrakcje' || p === '/atrakcje/index.html';
  }

  function enhanceHomepage() {
    const main = document.querySelector('main');
    if (!main) return;
    const hero = main.querySelector('section');
    const about = document.getElementById('about');
    if (!hero || !about) return;

    const lang = getLang();
    const copy = I18N[lang];

    // 1) Hero Day / Night winter scenes + subtle night-only snow + adaptive scrim
    hero.classList.add('mh-w-hero-enhanced');
    if (!hero.querySelector('.mh-w-hero-scrim')) {
      const scrim = document.createElement('div');
      scrim.className = 'mh-w-hero-scrim';
      scrim.setAttribute('aria-hidden', 'true');
      hero.querySelector('div')?.appendChild(scrim);
    }
    mountHeroDayNight(hero);
    mountLuksusDayNight();
    mountCzarterWinterHero();
    syncThemeBoundScenes();

    // 2) Clean seasonal H1 text (NO duplicate top pill badge; keeps React's typewriter hidden via CSS so zero hydration errors!)
    hero.querySelectorAll('.mh-w-hero-badge').forEach((el) => el.remove());
    const h1 = hero.querySelector('h1');
    if (h1) {
      h1.classList.add('mh-w-hero-h1');

      let titleSpan = h1.querySelector('.mh-w-hero-title-text');
      if (!titleSpan) {
        titleSpan = document.createElement('span');
        titleSpan.className = 'mh-w-hero-title-text';
        h1.appendChild(titleSpan);
      }
      titleSpan.textContent = copy.heroTitle;
    }

    // 3) Subtitle replacement (non-destructive)
    const contentWrap = h1?.parentElement;
    if (contentWrap) {
      const origSub = [...contentWrap.children].find((el) => el.tagName === 'P' && !el.classList.contains('mh-w-hero-subtitle'));
      if (origSub) {
        origSub.classList.add('mh-w-hero-sub-original');
        let winterSub = contentWrap.querySelector('.mh-w-hero-subtitle');
        if (!winterSub) {
          winterSub = document.createElement('p');
          winterSub.className = 'mh-w-hero-subtitle';
          origSub.insertAdjacentElement('afterend', winterSub);
        }
        winterSub.textContent = copy.heroSub;
      }
    }

    // 4) Replace expired tourist-voucher pill with Winter Attractions scroll CTA & mark CTA wrapper for lower lake positioning
    const voucherLink = hero.querySelector('a[href*="czekwarmiamazury.pl"]');
    if (voucherLink?.parentElement) {
      voucherLink.parentElement.classList.add('mh-w-hero-cta-group');
    }
    let winterPill = hero.querySelector('.mh-w-hero-winter-pill');
    if (voucherLink && !winterPill) {
      voucherLink.style.display = 'none';
      winterPill = document.createElement('a');
      winterPill.href = '#zima-atrakcje';
      winterPill.className = voucherLink.className + ' mh-w-hero-winter-pill';
      winterPill.innerHTML = `
        <span class="p-1.5 bg-white/20 rounded-full group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors" style="width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;color:#ffffff;flex-shrink:0;">
          ${SNOWFLAKE_SVG}
        </span>
        <span class="mh-w-pill-label"></span>
      `;
      winterPill.addEventListener('click', (e) => {
        const target = document.getElementById('zima-atrakcje');
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
      voucherLink.insertAdjacentElement('afterend', winterPill);
    }
    if (winterPill) {
      winterPill.querySelector('.mh-w-pill-label').textContent = copy.heroWinterBtn;
    }

    // 5) Swap summer sun scroll icon for charming smiling golden snowflake
    const scrollBtn = [...hero.querySelectorAll('button')].find((b) => !b.closest('.mh-w-hero-picker'));
    if (scrollBtn) {
      scrollBtn.classList.add('mh-w-scroll-btn');
      scrollBtn.parentElement?.classList.add('mh-w-scroll-wrap');
      const sunSvg = scrollBtn.querySelector('svg:not(.mh-w-scroll-flake-svg)');
      if (sunSvg && !scrollBtn.querySelector('.mh-w-scroll-flake')) {
        sunSvg.style.display = 'none';
        const flakeHolder = document.createElement('span');
        flakeHolder.className = 'mh-w-scroll-flake';
        flakeHolder.innerHTML = SMILING_SNOWFLAKE_SVG;
        flakeHolder.querySelector('svg')?.classList.add('mh-w-scroll-flake-svg');
        sunSvg.insertAdjacentElement('afterend', flakeHolder);
      }
    }

    // 6) Inject or update Homepage Winter Attractions Showcase right after #about
    renderHomeWinterSection(about);
  }

  let activeHomeFilter = 'all';

  function renderHomeWinterSection(aboutSection) {
    const lang = getLang();
    const copy = I18N[lang];
    let sec = document.getElementById('zima-atrakcje');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'zima-atrakcje';
      sec.className = 'mh-w-section';
      sec.setAttribute('aria-labelledby', 'mh-w-home-title');
      aboutSection.insertAdjacentElement('afterend', sec);
    }

    const featured = WINTER_ATTRACTIONS.filter((a) => {
      if (a.eventOnlyUntil && !SHOW_CHRISTMAS_MARKET) return false;
      return a.featuredOnHome;
    }).slice(0, 6);

    sec.innerHTML = `
      <div class="mh-w-container">
        <div class="mh-w-head">
          <div class="mh-w-head__left">
            <p class="mh-w-kicker"><span aria-hidden="true">❄</span> ${copy.secKicker}</p>
            <h2 id="mh-w-home-title" class="mh-w-title">${copy.secTitleA}<span>${copy.secTitleB}</span></h2>
            <p class="mh-w-lead">${copy.secLead}</p>
          </div>
        </div>

        <div class="mh-w-filters" role="group" aria-label="${copy.secKicker}">
          <button type="button" class="mh-w-chip ${activeHomeFilter === 'all' ? 'is-active' : ''}" data-filter="all">${copy.filterAll}</button>
          <button type="button" class="mh-w-chip ${activeHomeFilter === 'indoor' ? 'is-active' : ''}" data-filter="indoor">${copy.filterIndoor}</button>
          <button type="button" class="mh-w-chip ${activeHomeFilter === 'outdoor' ? 'is-active' : ''}" data-filter="outdoor">${copy.filterOutdoor}</button>
          <button type="button" class="mh-w-chip ${activeHomeFilter === 'holiday' ? 'is-active' : ''}" data-filter="holiday">${copy.filterHoliday}</button>
        </div>

        <div class="mh-w-grid">
          ${featured.map((item) => `
            <article class="mh-w-card" data-cat="${item.category}" ${activeHomeFilter !== 'all' && item.category !== activeHomeFilter ? 'hidden' : ''}>
              <div class="mh-w-card__media">
                <img src="${asset(item.image) + HERO_VER}" alt="${tr(item.title, lang)}" width="1440" height="960" loading="lazy" decoding="async">
                <div class="mh-w-card__badges">
                  <span class="mh-w-badge ${item.isEventBadge ? 'mh-w-badge--event' : 'mh-w-badge--cat'}">${tr(item.badge, lang)}</span>
                  <span class="mh-w-badge mh-w-badge--dist">${item.distance}</span>
                </div>
              </div>
              <div class="mh-w-card__body">
                <h3 class="mh-w-card__title">${tr(item.title, lang)}</h3>
                <p class="mh-w-card__desc">${tr(item.shortDesc, lang)}</p>
                <div class="mh-w-card__meta">
                  <span>${item.location.split(',')[0]}</span>
                  <button type="button" class="mh-w-card__btn" data-open-id="${item.id}">${copy.detailsBtn}</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="mh-w-foot">
          <p class="mh-w-foot__note">${copy.footNote}</p>
          <div class="mh-w-foot__actions">
            <a href="${asset('/atrakcje/')}" class="mh-w-cta mh-w-cta--ghost">${copy.allAttractionsBtn}</a>
            <a href="https://engine37851.idobooking.com/index.php" target="_blank" rel="noopener noreferrer" class="mh-w-cta mh-w-cta--gold">${copy.bookWinterBtn}</a>
          </div>
        </div>
      </div>
    `;

    sec.querySelectorAll('.mh-w-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHomeFilter = btn.dataset.filter || 'all';
        sec.querySelectorAll('.mh-w-chip').forEach((c) => c.classList.toggle('is-active', c === btn));
        sec.querySelectorAll('.mh-w-card').forEach((card) => {
          card.hidden = activeHomeFilter !== 'all' && card.dataset.cat !== activeHomeFilter;
        });
      });
    });

    sec.querySelectorAll('[data-open-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = WINTER_ATTRACTIONS.find((x) => x.id === btn.dataset.openId);
        if (found) openAttractionDialog(found);
      });
    });
  }

  /* ==================== 7. /ATRAKCJE/ SEASONAL MODE (WINTER DEFAULT + SUMMER TOGGLE) ==================== */
  let activeSeasonTab = 'winter';

  function enhanceAttractionsPage() {
    const main = document.querySelector('main');
    if (!main) return;
    const sections = main.querySelectorAll(':scope > section');
    if (sections.length < 2) return;

    const heroSec = sections[0];
    const listSec = sections[1];
    const origGrid = listSec.querySelector(':scope > div.grid');
    if (!origGrid) return;

    const lang = getLang();
    const copy = I18N[lang];

    // 1) Update /atrakcje/ hero image & snow canvas in winter tab
    heroSec.classList.add('mh-w-atrakcje-hero');
    const heroImg = heroSec.querySelector('img[alt="Atrakcje Mazury"]');
    if (heroImg) {
      if (!heroImg.dataset.summerSrc) heroImg.dataset.summerSrc = heroImg.getAttribute('src') || asset('/images/attractions/gizycko-hero.webp');
      if (activeSeasonTab === 'winter') {
        heroImg.srcset = `${CZARTER_WINTER_BG_1920_SRC} 1920w, ${CZARTER_WINTER_BG_SRC} 3840w`;
        heroImg.sizes = '100vw';
        heroImg.src = CZARTER_WINTER_BG_SRC;
      } else {
        heroImg.removeAttribute('srcset');
        heroImg.removeAttribute('sizes');
        heroImg.src = heroImg.dataset.summerSrc;
      }
    }

    const heroH1 = heroSec.querySelector('h1');
    const heroP = heroSec.querySelector('p');
    if (heroH1) {
      if (!heroH1.dataset.summerText) heroH1.dataset.summerText = heroH1.textContent;
      heroH1.textContent = activeSeasonTab === 'winter' ? copy.pageHeroTitle : heroH1.dataset.summerText;
    }
    if (heroP) {
      if (!heroP.dataset.summerText) heroP.dataset.summerText = heroP.textContent;
      heroP.textContent = activeSeasonTab === 'winter' ? copy.pageHeroSub : heroP.dataset.summerText;
    }

    syncThemeBoundScenes();

    // 2) Add subtle "Sezon letni" tag to summer-only original cards (Zagroda Żubrów & Most Obrotowy)
    origGrid.querySelectorAll('img[alt*="Zagroda"], img[alt*="Most Obrotowy"]').forEach((img) => {
      const box = img.parentElement;
      if (box && !box.querySelector('.mh-w-summer-pill')) {
        const pill = document.createElement('span');
        pill.className = 'mh-w-summer-pill';
        pill.textContent = copy.summerOnlyBadge;
        box.appendChild(pill);
      } else if (box?.querySelector('.mh-w-summer-pill')) {
        box.querySelector('.mh-w-summer-pill').textContent = copy.summerOnlyBadge;
      }
    });

    // 3) Render Seasonal Switcher Bar
    let bar = document.getElementById('mh-w-season-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'mh-w-season-bar';
      bar.className = 'mh-w-season-bar';
      listSec.insertBefore(bar, origGrid);
    }
    bar.innerHTML = `
      <div class="mh-w-season-bar__info">
        <h2>${copy.seasonBarTitle}</h2>
        <p>${copy.seasonBarDesc}</p>
      </div>
      <div class="mh-w-segmented" role="tablist" aria-label="${copy.seasonBarTitle}">
        <button type="button" role="tab" class="mh-w-seg-btn ${activeSeasonTab === 'winter' ? 'is-active' : ''}" aria-selected="${activeSeasonTab === 'winter'}" data-season="winter">❄ ${copy.tabWinter}</button>
        <button type="button" role="tab" class="mh-w-seg-btn ${activeSeasonTab === 'summer' ? 'is-active' : ''}" aria-selected="${activeSeasonTab === 'summer'}" data-season="summer">☀ ${copy.tabSummer}</button>
      </div>
    `;

    bar.querySelectorAll('.mh-w-seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSeasonTab = btn.dataset.season || 'winter';
        enhanceAttractionsPage();
      });
    });

    // 4) Render Full 8-Card Winter Grid + Advisory + Photo Credits
    let winterWrap = document.getElementById('mh-w-page-winter-wrap');
    if (!winterWrap) {
      winterWrap = document.createElement('div');
      winterWrap.id = 'mh-w-page-winter-wrap';
      origGrid.insertAdjacentElement('beforebegin', winterWrap);
    }

    const visibleItems = WINTER_ATTRACTIONS.filter((a) => !a.eventOnlyUntil || SHOW_CHRISTMAS_MARKET);

    winterWrap.innerHTML = `
      <div class="mh-w-page-grid">
        ${visibleItems.map((item) => `
          <article class="mh-w-page-card">
            <div class="mh-w-card__media">
              <img src="${asset(item.image) + HERO_VER}" alt="${tr(item.title, lang)}" width="1440" height="960" loading="lazy" decoding="async">
              <div class="mh-w-card__badges">
                <span class="mh-w-badge ${item.isEventBadge ? 'mh-w-badge--event' : 'mh-w-badge--cat'}">${tr(item.badge, lang)}</span>
                <span class="mh-w-badge mh-w-badge--dist">${item.distance}</span>
              </div>
            </div>
            <div class="mh-w-page-card__body">
              <h3 class="mh-w-page-card__title">${tr(item.title, lang)}</h3>
              <p class="mh-w-page-card__desc">${tr(item.fullDesc, lang)}</p>
              <dl class="mh-w-page-card__facts">
                <div><dt>${copy.lblDistance}</dt><dd>${item.distance}</dd></div>
                <div><dt>${copy.lblHours}</dt><dd>${item.hours}</dd></div>
              </dl>
              <div class="mh-w-page-card__foot">
                <span style="font-size:0.82rem;color:#64748b;">${item.location}</span>
                <button type="button" class="mh-w-page-card__btn" data-open-id="${item.id}">${copy.detailsBtn}</button>
              </div>
            </div>
          </article>
        `).join('')}
      </div>

      <aside class="mh-w-advisory" aria-label="${copy.advisoryTitle}">
        <h3>${copy.advisoryTitle}</h3>
        <ul>
          ${copy.advisoryItems.map((line) => `<li>${line}</li>`).join('')}
        </ul>
      </aside>

      <details class="mh-w-credits">
        <summary>${copy.creditsSummary}</summary>
        <ul>
          ${PHOTO_CREDITS.map((c) => `<li><strong>${c.label}:</strong> autor ${c.author}, licencja ${c.lic} (<a href="${c.url}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, wykadrowano i przekonwertowano do WebP).</li>`).join('')}
        </ul>
      </details>
    `;

    winterWrap.querySelectorAll('[data-open-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = WINTER_ATTRACTIONS.find((x) => x.id === btn.dataset.openId);
        if (found) openAttractionDialog(found);
      });
    });

    winterWrap.hidden = activeSeasonTab !== 'winter';
    origGrid.style.display = activeSeasonTab === 'winter' ? 'none' : '';
  }

  /* ==================== 8. LIFECYCLE, SPA ROUTING & LANGUAGE SYNC ==================== */
  let lastLang = getLang();
  let lastPath = '';
  let syncTimer = null;

  function applyWinterOverlay() {
    document.body.classList.add('mh-winter-active');
    syncThemeBoundScenes();

    if (isHomePage()) {
      enhanceHomepage();
    } else if (isAttractionsPage()) {
      enhanceAttractionsPage();
    }

    lastLang = getLang();
    lastPath = window.location.pathname;
  }

  function scheduleApply(delay = 140) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(applyWinterOverlay, delay);
  }

  // Wait briefly for Next.js hydration to finish cleanly (zero React #418 mismatch; winter hero is already baked into HTML from frame 0!)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => scheduleApply(220), { once: true });
  } else {
    scheduleApply(220);
  }
  window.addEventListener('load', () => {
    applyWinterOverlay();
    syncThemeBoundScenes();
  }, { once: true });

  // Detect Next.js SPA route changes
  const origPush = history.pushState;
  history.pushState = function (...args) {
    const res = origPush.apply(this, args);
    scheduleApply(260);
    return res;
  };
  window.addEventListener('popstate', () => scheduleApply(260));

  // Detect language switch via Mazury.Holiday's localStorage key or flag button click
  const origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    const res = origSetItem.apply(this, arguments);
    if (k === 'mazury_lang') scheduleApply(120);
    return res;
  };

  document.addEventListener('click', (e) => {
    if (ASSET_BASE) {
      const a = e.target?.closest?.('a[href]');
      if (a && !a.target) {
        const rawHref = a.getAttribute('href') || '';
        if (rawHref.startsWith('/') && !rawHref.startsWith('//') && !rawHref.startsWith(ASSET_BASE + '/')) {
          const cleanPath = rawHref === '/' ? `${ASSET_BASE}/` : `${ASSET_BASE}${rawHref}`;
          e.preventDefault();
          e.stopPropagation();
          window.location.assign(cleanPath);
          return;
        }
      }
    }
    if (e.target?.closest?.('button[title="Polski"], button[title="English"], button[title="Deutsch"], button[title="Lietuvių"], button[title="Čeština"], nav a')) {
      scheduleApply(220);
    }
  }, true);

  // Light periodic sanity sync if Next.js re-renders hero/section after dynamic chunk mount
  const mo = new MutationObserver(() => {
    const currentLang = getLang();
    const pathChanged = window.location.pathname !== lastPath;
    const homeNeedsMount = isHomePage() && document.getElementById('about') && !document.getElementById('zima-atrakcje');
    const atrakcjeNeedsMount = isAttractionsPage() && document.querySelector('main > section:nth-of-type(2) > div.grid') && !document.getElementById('mh-w-season-bar');
    if (currentLang !== lastLang || pathChanged || homeNeedsMount || atrakcjeNeedsMount) {
      scheduleApply(120);
    }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
