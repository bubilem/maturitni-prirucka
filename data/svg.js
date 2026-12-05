window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.svg = {
  id: 'svg',
  name: 'SVG',
  badge: 'SVG',
  order: 2.5,
  color: '#dc2626',
  shortDesc: 'Vektorová grafika pro web: viewBox, základní geometrické tvary, barvy, cesty <path> a stylování v CSS.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'kostra-viewbox',
          title: 'Kostra <svg> a souřadnicový systém (viewBox)',
          summary: 'Jak funguje vektorové plátno, proč je ostré při jakémkoliv zvětšení a k čemu slouží xmlns.',
          keywords: ['svg', 'viewbox', 'xmlns', 'vektor', 'platno', 'souradnice', 'width', 'height'],
          explanation: 'Atribut `viewBox="0 0 100 100"` definuje vnitřní souřadnicový systém (počátek `[0, 0]` je vlevo nahoře, šířka 100, výška 100). Samostatný soubor `.svg` musí mít atribut `xmlns="http://www.w3.org/2000/svg"`.',
          code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="120" height="120">
  <!-- Souřadnice [0,0] jsou vlevo nahoře, [50,50] přesně uprostřed -->
  <rect x="10" y="10" width="80" height="80" rx="12" fill="#0284c7" />
</svg>`,
          lang: 'svg',
          tip: 'Když nastavíte `viewBox`, můžete měnit `width` a `height` přes CSS a obrázek se plynule zvětší či zmenší bez ztráty ostrosti.'
        },
        {
          id: 'geometricke-tvary',
          title: 'Základní geometrické tvary (rect, circle, ellipse, line, polygon)',
          summary: 'Kreslení obdélníků, kruhů, elips, úseček a mnohoúhelníků pomocí souřadnic.',
          keywords: ['rect', 'circle', 'ellipse', 'line', 'polygon', 'polyline', 'tvary', 'kruh', 'obdelnik', 'cara', 'trojuhelnik'],
          explanation: 'Většinu jednoduchých ikon a log poskládáte z pěti základních tvarů. U `<rect>` přidá atribut `rx` zaoblené rohy; u `<polygon>` jsou body zapsány jako dvojice `x,y` oddělené mezerou.',
          code: `<svg viewBox="0 0 220 90" width="220" height="90">
  <!-- Obdélník se zaoblenými rohy -->
  <rect x="10" y="15" width="50" height="50" rx="8" fill="#0284c7" />

  <!-- Kruh (střed cx, cy a poloměr r) -->
  <circle cx="100" cy="40" r="25" fill="#16a34a" />

  <!-- Trojúhelník (body x,y) -->
  <polygon points="165,15 195,65 135,65" fill="#d97706" />

  <!-- Úsečka -->
  <line x1="10" y1="80" x2="205" y2="80" stroke="#475569" stroke-width="3" />
</svg>`,
          lang: 'svg'
        },
        {
          id: 'vypln-obrys-barvy',
          title: 'Výplň, obrys a barvy (fill, stroke, currentColor)',
          summary: 'Nastavení barvy výplně, tloušťky a zakončení čáry i dědění barvy textu z CSS.',
          keywords: ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'currentcolor', 'barvy', 'obrys'],
          explanation: 'Atribut `fill` určuje výplň (`fill="none"` vypne výplň), `stroke` barvu obrysu. Hodnota **`currentColor`** zajistí, že SVG automaticky převezme barvu textu (`color`) nadřazeného prvku z CSS.',
          code: `<svg viewBox="0 0 100 100" width="80" height="80">
  <circle
    cx="50" cy="50" r="36"
    fill="none"
    stroke="currentColor"
    stroke-width="8"
    stroke-linecap="round"
    opacity="0.9"
  />
</svg>`,
          lang: 'svg',
          tip: 'U ikon vložených přímo do tlačítek používejte `stroke="currentColor"` nebo `fill="currentColor"` – při `:hover` pak stačí změnit jen CSS `color`.'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Cesty, text, skupiny a stylování',
      items: [
        {
          id: 'cesty-path',
          title: 'Cesty (<path d="...">)',
          summary: 'Kreslení libovolných tvarů, šipek a křivek pomocí příkazů M, L, Q a Z.',
          keywords: ['path', 'cesta', 'krivek', 'sipka', 'fajfka', 'M', 'L', 'Q', 'Z'],
          explanation: 'Prvek `<path>` je nejuniverzálnější značka v SVG. Atribut `d` obsahuje posloupnost příkazů: `M x y` (přesun bez kreslení), `L x y` (čára do bodu), `Q cx cy x y` (kvadratická křivka) a `Z` (uzavření tvaru zpět na začátek).',
          code: `<svg viewBox="0 0 100 100" width="80" height="80">
  <!-- Fajfka kreslená jako cesta -->
  <path
    d="M 20 52 L 42 74 L 82 28"
    fill="none"
    stroke="#16a34a"
    stroke-width="10"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>`,
          lang: 'svg'
        },
        {
          id: 'skupiny-transformace-text',
          title: 'Skupiny (<g>), transformace a text (<text>)',
          summary: 'Seskupení více tvarů, jejich posun/otočení a vložení vektorového textu.',
          keywords: ['g', 'skupina', 'transform', 'translate', 'rotate', 'scale', 'text', 'text-anchor'],
          explanation: 'Tag `<g>` seskupí více tvarů, abyste na ně mohli aplikovat společnou barvu nebo `transform`. U `<text>` zarovná `text-anchor="middle"` text vodorovně na střed zadané souřadnice `x`.',
          code: `<svg viewBox="0 0 120 120" width="120" height="120">
  <g transform="translate(10, 10)">
    <rect x="0" y="0" width="100" height="100" rx="18" fill="#0f172a" />
    <text
      x="50" y="62"
      fill="#ffffff"
      font-size="34"
      font-family="sans-serif"
      font-weight="700"
      text-anchor="middle"
    >JS</text>
  </g>
</svg>`,
          lang: 'svg'
        },
        {
          id: 'pouziti-v-html-css',
          title: 'Použití SVG v HTML a stylování v CSS',
          summary: 'Rozdíl mezi vložením jako <img> a přímým (inline) vložením <svg> do HTML.',
          keywords: ['inline svg', 'img', 'css', 'hover', 'ikona', 'logo', 'vlozeni'],
          explanation: 'SVG vložené přes `<img>` funguje jako běžný obrázek (nelze mu z CSS měnit barvy uvnitř). **Inline `<svg>`** vložené přímo v HTML můžete stylovat v CSS včetně `:hover` a animací.',
          code: `<!-- 1) Externí soubor (jednoduché, kešuje se) -->
<img src="img/logo.svg" alt="Logo" width="140">

<!-- 2) Inline SVG v tlačítku (přebírá barvu textu z CSS) -->
<button class="btn">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
  Pokračovat
</button>`,
          lang: 'html'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění a rychlý tahák',
      items: [
        {
          id: 'tahak-svg-znacky',
          title: 'Tahák: Přehled SVG značek a příkazů <path>',
          summary: 'Rychlá reference nejčastěji používaných prvků a příkazů cest.',
          keywords: ['tahak', 'prehled', 'znacky', 'path', 'atributy', 'svg'],
          explanation: 'Velká písmena v `<path d="...">` značí absolutní souřadnice, malá písmena relativní posun od předchozího bodu.',
          table: {
            headers: ['Prvek / Příkaz', 'Hlavní atributy', 'Význam'],
            rows: [
              ['`<rect>`', '`x`, `y`, `width`, `height`, `rx`', 'Obdélník (s `rx` zaoblený)'],
              ['`<circle>`', '`cx`, `cy`, `r`', 'Kruh (střed a poloměr)'],
              ['`<ellipse>`', '`cx`, `cy`, `rx`, `ry`', 'Elipsa (vodorovný a svislý poloměr)'],
              ['`<line>`', '`x1`, `y1`, `x2`, `y2`', 'Úsečka mezi dvěma body (vyžaduje `stroke`)'],
              ['`<polygon>`', '`points="x1,y1 x2,y2 ..."`', 'Uzavřený mnohoúhelník'],
              ['`<path>` (`M`, `L`, `Q`, `Z`)', '`d="M ... L ... Z"`', 'Vlastní cesta (`M` přesun, `L` čára, `Q` křivka, `Z` zavřít)'],
              ['`<g>`', '`fill`, `stroke`, `transform`', 'Skupina prvků se společnými vlastnostmi'],
              ['`<text>`', '`x`, `y`, `font-size`, `text-anchor`', 'Vektorový text']
            ]
          }
        },
        {
          id: 'caste-chyby-svg',
          title: 'Časté chyby v SVG',
          summary: 'Proč se SVG nezobrazí, neškáluje nebo má uříznuté okraje.',
          keywords: ['chyby', 'ladeni', 'viewbox', 'xmlns', 'oriznuti', 'stroke'],
          explanation: 'Své SVG si můžete kdykoliv rychle otestovat a vykreslit na mřížce v [SVG Playgroundu](#nastroje/svg-playground).',
          table: {
            headers: ['Problém', 'Příčina a řešení'],
            rows: [
              ['Soubor `.svg` se nezobrazí v `<img>`', 'Chybí atribut `xmlns="http://www.w3.org/2000/svg"` v otevíracím tagu `<svg>`.'],
              ['Obrázek se při změně `width` ořízne', 'Chybí atribut `viewBox="0 0 šířka výška"`.'],
              ['Čára `<line>` není vidět', 'Úsečka nemá výplň – musíte nastavit `stroke` a `stroke-width`.'],
              ['Tlustý obrys je na okraji uříznutý', 'Obrys se kreslí napůl ven z tvaru – nechte od okraje `viewBox` rezervu alespoň `stroke-width / 2`.']
            ]
          }
        }
      ]
    }
  ]
};
