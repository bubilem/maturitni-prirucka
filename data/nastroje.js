window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.nastroje = {
  id: 'nastroje',
  type: 'tools',
  name: 'Nástroje',
  badge: 'TOOLS',
  order: 11,
  color: '#0891b2',
  gradient: 'linear-gradient(135deg, #06b6d4, #6366f1)',
  shortDesc: 'Offline vývojářské nástroje: HTML entity, výběr barev + WCAG kontrast, JSON formátovač, px/rem, Lorem Ipsum, enkodér, Regex a SVG Playground.',
  tools: [
    {
      id: 'html-entity',
      title: 'HTML entity a symboly',
      summary: 'Kliknutím zkopírujete HTML kód (&copy;, &amp;, šipky…) nebo samotný znak.',
      keywords: ['entity', 'symboly', 'znaky', 'copy', 'amp', 'nbsp', 'times', 'sipky', 'uvozovky', 'pomlcka', 'euro', 'html']
    },
    {
      id: 'barvy',
      title: 'Výběr barvy (Color Picker) a WCAG kontrast',
      summary: 'Převod barvy na HEX, RGB, RGBA, HSL a kontrola čitelnosti textu podle WCAG.',
      keywords: ['barva', 'barvy', 'color picker', 'hex', 'rgb', 'rgba', 'hsl', 'wcag', 'kontrast', 'pristupnost', 'css']
    },
    {
      id: 'json',
      title: 'JSON validátor a formátovač',
      summary: 'Kontrola syntaxe JSON, přehledné odsazení (Pretty Print) a minifikace.',
      keywords: ['json', 'validator', 'formatovac', 'pretty', 'minify', 'chyba', 'data']
    },
    {
      id: 'px-rem',
      title: 'Převodník CSS jednotek (px ↔ rem)',
      summary: 'Rychlý přepočet pixelů na rem podle základní velikosti písma a tahák hodnot.',
      keywords: ['px', 'rem', 'prevodnik', 'jednotky', 'css', 'velikost', 'pismo']
    },
    {
      id: 'lorem',
      title: 'Generátor výplňového textu (Lorem Ipsum)',
      summary: 'Okamžité vygenerování 1–5 odstavců nebo vět (volitelně obalených v <p>).',
      keywords: ['lorem', 'ipsum', 'vyplnovy text', 'generator', 'odstavce', 'testovaci text']
    },
    {
      id: 'encoder',
      title: 'HTML & URL Encoder / Decoder',
      summary: 'Převod speciálních znaků do bezpečných HTML entit nebo URL formátu.',
      keywords: ['encoder', 'decoder', 'url', 'html', 'escape', 'encodeuricomponent', 'xss']
    },
    {
      id: 'regex',
      title: 'Tester regulárních výrazů (Regex)',
      summary: 'Ověření regulárního výrazu (např. HTML pattern, JS/PHP/Python) na testovacím textu.',
      keywords: ['regex', 'regularni vyraz', 'pattern', 'test', 'validace', 'shoda']
    },
    {
      id: 'svg-playground',
      title: 'SVG Playground (živý náhled a tvary)',
      summary: 'Živé kreslení SVG kódu na souřadnicové mřížce, vkládání tvarů, kopírování i stažení .svg.',
      keywords: ['svg', 'playground', 'editor', 'vektor', 'ikona', 'logo', 'viewbox', 'stahnout', 'nahled']
    }
  ],
  entities: [
    // Základní & HTML
    { char: '&', code: '&amp;', name: 'Ampersand (and)', cat: 'Základní' },
    { char: '<', code: '&lt;', name: 'Menší než (levá špičatá)', cat: 'Základní' },
    { char: '>', code: '&gt;', name: 'Větší než (pravá špičatá)', cat: 'Základní' },
    { char: '"', code: '&quot;', name: 'Dvojitá uvozovka', cat: 'Základní' },
    { char: "'", code: '&#39;', name: 'Apostrof', cat: 'Základní' },
    { char: '\u00A0', code: '&nbsp;', name: 'Nezlomitelná mezera', cat: 'Základní', preview: '␣' },
    { char: '©', code: '&copy;', name: 'Copyright', cat: 'Základní' },
    { char: '®', code: '&reg;', name: 'Registrovaná známka', cat: 'Základní' },
    { char: '™', code: '&trade;', name: 'Trademark', cat: 'Základní' },

    // Typografie
    { char: '–', code: '&ndash;', name: 'Krátká pomlčka (en-dash)', cat: 'Typografie' },
    { char: '—', code: '&mdash;', name: 'Dlouhá pomlčka (em-dash)', cat: 'Typografie' },
    { char: '…', code: '&hellip;', name: 'Trojtečka (výpustka)', cat: 'Typografie' },
    { char: '„', code: '&bdquo;', name: 'Česká otevírací uvozovka', cat: 'Typografie' },
    { char: '“', code: '&ldquo;', name: 'Česká zavírací uvozovka', cat: 'Typografie' },
    { char: '•', code: '&bull;', name: 'Odrážka (tečka)', cat: 'Typografie' },
    { char: '·', code: '&middot;', name: 'Středová tečka', cat: 'Typografie' },
    { char: '§', code: '&sect;', name: 'Paragraf', cat: 'Typografie' },

    // Šipky
    { char: '←', code: '&larr;', name: 'Šipka vlevo', cat: 'Šipky' },
    { char: '→', code: '&rarr;', name: 'Šipka vpravo', cat: 'Šipky' },
    { char: '↑', code: '&uarr;', name: 'Šipka nahoru', cat: 'Šipky' },
    { char: '↓', code: '&darr;', name: 'Šipka dolů', cat: 'Šipky' },
    { char: '↔', code: '&harr;', name: 'Obousměrná šipka', cat: 'Šipky' },
    { char: '↵', code: '&crarr;', name: 'Enter / zalomení', cat: 'Šipky' },
    { char: '«', code: '&laquo;', name: 'Dvojitá šipka vlevo', cat: 'Šipky' },
    { char: '»', code: '&raquo;', name: 'Dvojitá šipka vpravo', cat: 'Šipky' },

    // Matematika & Měny
    { char: '×', code: '&times;', name: 'Násobení / zavřít (křížek)', cat: 'Matematika & Měny' },
    { char: '÷', code: '&divide;', name: 'Dělení', cat: 'Matematika & Měny' },
    { char: '±', code: '&plusmn;', name: 'Plus mínus', cat: 'Matematika & Měny' },
    { char: '≠', code: '&ne;', name: 'Nerovná se', cat: 'Matematika & Měny' },
    { char: '≤', code: '&le;', name: 'Menší nebo rovno', cat: 'Matematika & Měny' },
    { char: '≥', code: '&ge;', name: 'Větší nebo rovno', cat: 'Matematika & Měny' },
    { char: '°', code: '&deg;', name: 'Stupeň (°C)', cat: 'Matematika & Měny' },
    { char: '²', code: '&sup2;', name: 'Na druhou (m²)', cat: 'Matematika & Měny' },
    { char: '€', code: '&euro;', name: 'Euro', cat: 'Matematika & Měny' },
    { char: '£', code: '&pound;', name: 'Libra', cat: 'Matematika & Měny' },

    // UI symboly
    { char: '✓', code: '&#10003;', name: 'Fajfka (OK)', cat: 'UI symboly' },
    { char: '✕', code: '&#10005;', name: 'Křížek (Zavřít / Chyba)', cat: 'UI symboly' },
    { char: '★', code: '&#9733;', name: 'Plná hvězdička', cat: 'UI symboly' },
    { char: '☆', code: '&#9734;', name: 'Prázdná hvězdička', cat: 'UI symboly' },
    { char: '♥', code: '&hearts;', name: 'Srdce', cat: 'UI symboly' },
    { char: '☀', code: '&#9728;', name: 'Slunce (světlý režim)', cat: 'UI symboly' },
    { char: '☾', code: '&#9790;', name: 'Měsíc (tmavý režim)', cat: 'UI symboly' },
    { char: '☰', code: '&#9776;', name: 'Hamburger menu', cat: 'UI symboly' }
  ],
  loremParagraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.',
    'Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi.',
    'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.'
  ]
};
