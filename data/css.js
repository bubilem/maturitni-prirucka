window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.css = {
  id: 'css',
  name: 'CSS',
  badge: 'CSS3',
  order: 2,
  color: '#2563eb',
  shortDesc: 'Selektory, Box Model, Flexbox, CSS Grid, responzivita a ladění rozvržení.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'anatomie-pravidla',
          title: 'Anatomie CSS pravidla (selektor, vlastnost, hodnota)',
          summary: 'Základní stavba CSS zápisu, deklaračního bloku a komentářů.',
          keywords: ['anatomie', 'pravidlo', 'selektor', 'vlastnost', 'hodnota', 'deklarace', 'strednik', 'komentar', 'syntaxe'],
          explanation: 'Každé CSS pravidlo určuje **selektorem**, na které HTML prvky se styly použijí, a uvnitř složených závorek `{ }` obsahuje seznam **deklarací** ve tvaru `vlastnost: hodnota;`.',
          code: `/* Selektor vybírá všechny prvky s třídou "karta" */
.karta {
  background-color: #ffffff;  /* vlastnost: hodnota; */
  padding: 16px;              /* každá deklarace končí středníkem */
  border: 1px solid #cbd5e1;  /* zkrácená vlastnost s více hodnotami */
}`,
          lang: 'css',
          table: {
            headers: ['Část pravidla', 'Příklad', 'Význam'],
            rows: [
              ['Selektor', '`.karta`, `h1`, `#menu`', 'Určuje, které HTML prvky se budou stylovat'],
              ['Deklarační blok', '`{ ... }`', 'Složené závorky uzavírající všechny styly pro daný selektor'],
              ['Vlastnost (`property`)', '`background-color`, `padding`', 'Co konkrétně měníme (píše se malými písmeny s pomlčkami)'],
              ['Hodnota (`value`)', '`#ffffff`, `16px`, `center`', 'Jakou hodnotu vlastnosti nastavujeme (za dvojtečkou `:`)'],
              ['Středník', '`;`', 'Odděluje jednotlivé deklarace (pište i za poslední řádek)']
            ]
          },
          warning: 'Chybějící středník `;` na konci řádku způsobí, že prohlížeč ignoruje danou i následující deklaraci. V CSS fungují jen komentáře `/* ... */`, ne `//`.'
        },
        {
          id: 'selektory-specificita',
          title: 'Selektory, kombinátory a specificita',
          summary: 'Jak cílit na HTML prvky a které pravidlo vyhraje při konfliktu.',
          keywords: ['selektor', 'trida', 'class', 'id', 'specificita', 'priorita', 'kombinator'],
          explanation: 'Pravidlo s vyšší specificitou přepíše pravidlo s nižší specificitou: `id` (`#`) je silnější než třída (`.`), třída je silnější než samotný tag. Při stejné specificitě vyhrává pravidlo napsané níže.',
          code: `p { color: #334155; }             /* tag (nejnižší) */
.karta { padding: 16px; }         /* třída */
#hlavicka { background: #fff; }   /* ID (vysoká) */
nav a { text-decoration: none; }  /* libovolný potomek */
ul > li { margin-bottom: 4px; }   /* přímý potomek */`,
          lang: 'css',
          tip: 'Pro stylování preferujte třídy (`.nazev`) – vyhnete se potížím s přepisováním pravidel přes `#id` nebo `!important`.'
        },
        {
          id: 'box-model-schema',
          title: 'Názorný Box Model (margin, border, padding)',
          summary: 'Vizuální přehled čtyř vrstev každého HTML prvku a zkrácený zápis hodnot.',
          keywords: ['box model', 'schema', 'diagram', 'margin', 'padding', 'border', 'content', 'odsazeni', 'okraj', 'ramecek'],
          explanation: 'Každý blokový prvek v CSS je obdélník složený ze 4 soustředných vrstev od středu ven: **obsah** (`width`/`height`), **padding** (vnitřní odsazení uvnitř rámečku), **border** (rámeček) a **margin** (vnější mezera od okolních prvků).',
          visual: 'css-box-model',
          code: `/* Zkrácený zápis (platí pro margin i padding) */
.box {
  padding: 16px;              /* všechny 4 strany stejně */
  margin: 12px 24px;          /* nahoře+dole 12px | vlevo+vpravo 24px */
  padding: 8px 16px 12px 20px;/* po směru hodin: nahoře, vpravo, dole, vlevo */
  border: 2px solid #0284c7;  /* tloušťka | styl | barva */
}`,
          lang: 'css',
          tip: 'Pořadí 4 hodnot si snadno zapamatujete jako hodinové ručičky od 12 hodin: **nahoře → vpravo → dole → vlevo**.'
        },
        {
          id: 'box-model',
          title: 'Box Model a box-sizing: border-box',
          summary: 'Vztah mezi obsahem, vnitřním odsazením (padding), okrajem (border) a vnějším okrajem (margin).',
          keywords: ['box model', 'box-sizing', 'border-box', 'padding', 'margin', 'border', 'width', 'reset'],
          explanation: 'S `box-sizing: border-box` se `padding` i `border` započítávají do zadané šířky `width`, takže prvek se šířkou `100%` a `padding: 16px` nepřeteče ze svého rodiče.',
          code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

.box {
  width: 300px;
  padding: 16px;       /* vnitřní odsazení */
  border: 1px solid #cbd5e1;
  margin: 0 auto 20px; /* auto vlevo/vpravo = vycentrování bloku */
}`,
          lang: 'css',
          tip: 'Pravidlo `*, *::before, *::after { box-sizing: border-box; }` dejte vždy hned na začátek `style.css`.'
        },
        {
          id: 'typografie',
          title: 'Stylování textu a typografie (font, zarovnání, řádkování)',
          summary: 'Základní vlastnosti pro čitelné písmo, barvu textu a vzhled odkazů.',
          keywords: ['font-family', 'font-size', 'font-weight', 'line-height', 'text-align', 'text-decoration', 'color', 'pismo', 'typografie', 'text'],
          explanation: 'Čitelný text dělá zejména bezpatkový systémový font, dostatečné řádkování (`line-height: 1.5–1.6`) a rozumná maximální šířka odstavce.',
          code: `body {
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #0f172a;
}

h1 {
  font-weight: 700;
  text-align: center;
}

a {
  color: #0284c7;
  text-decoration: none;   /* zruší podtržení odkazu */
}`,
          lang: 'css'
        },
        {
          id: 'promenne-a-jednotky',
          title: 'CSS proměnné a základní jednotky',
          summary: 'Centralizace barev přes :root a volba správných jednotek velikosti.',
          keywords: ['var', 'root', 'promenne', 'px', 'rem', 'em', 'procenta', 'vh', 'vw', 'jednotky'],
          explanation: 'CSS proměnné definované v `:root` umožňují snadno změnit barvu na jednom místě. Jednotka `rem` vychází z velikosti písma kořenového `<html>` (obvykle `16px`).',
          code: `:root {
  --primarni: #0284c7;
  --text: #0f172a;
}

body {
  color: var(--text);
  font-size: 1rem;     /* 16px */
  min-height: 100vh;   /* minimálně celá výška okna */
}

.tlacitko {
  background: var(--primarni);
  padding: 0.5rem 1rem;
}`,
          lang: 'css'
        },
        {
          id: 'interaktivni-stavy',
          title: 'Interaktivní stavy (:hover, :focus, :active, :nth-child)',
          summary: 'Vizuální odezva na myš, klávesnici a výběr sudých/lichých řádků.',
          keywords: ['hover', 'focus', 'active', 'nth-child', 'pseudotrida', 'stav', 'tlacitko'],
          explanation: 'Pseudotřídy reagují na stav prvku bez JavaScriptu. `:focus` je důležitý pro ovládání formulářů klávesnicí (`Tab`).',
          code: `.tlacitko:hover {
  background: #0369a1;
}

input:focus {
  outline: 2px solid #0284c7;
  outline-offset: 2px;
}

tr:nth-child(even) {
  background: #f8fafc;
}`,
          lang: 'css'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Layout, responzivita a animace',
      items: [
        {
          id: 'flexbox',
          title: 'Flexbox – jednosměrné rozvržení a zarovnání',
          summary: 'Řazení prvků vedle sebe nebo pod sebe, centrování a mezery pomocí gap.',
          keywords: ['flexbox', 'display flex', 'justify-content', 'align-items', 'gap', 'flex-wrap', 'vycentrovat', 'stred', 'vedle sebe'],
          explanation: 'Flexbox se nastavuje na rodičovském kontejneru. `justify-content` zarovnává podél hlavní osy (výchozí vodorovná), `align-items` podél příčné osy (svislá).',
          visual: 'css-flexbox',
          code: `.radek {
  display: flex;
  justify-content: space-between; /* rozložení do šířky */
  align-items: center;            /* svislé vycentrování */
  flex-wrap: wrap;                /* zalomení na další řádek */
  gap: 16px;                      /* mezera mezi potomky */
}

/* Rychlé vycentrování jednoho prvku na střed */
.stred {
  display: flex;
  justify-content: center;
  align-items: center;
}`,
          lang: 'css',
          tip: 'Mezery mezi prvky řešte pomocí `gap` na rodiči místo ručního `margin-right` na každém potomkovi.'
        },
        {
          id: 'css-grid',
          title: 'CSS Grid – dvousměrná mřížka',
          summary: 'Rozdělení prostoru do rovnoměrných nebo responzivních sloupců pomocí fr.',
          keywords: ['grid', 'display grid', 'grid-template-columns', 'repeat', 'fr', 'minmax', 'auto-fit', 'mrizka', 'sloupce'],
          explanation: 'Jednotka `fr` znamená podíl volného prostoru. Kombinace `repeat(auto-fit, minmax(240px, 1fr))` automaticky mění počet sloupců podle šířky okna bez `@media`.',
          code: `/* Pevné 3 stejné sloupce */
.mrizka-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* Automaticky responzivní mřížka (sloupec min. 240px) */
.mrizka-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}`,
          lang: 'css'
        },
        {
          id: 'responzivita-media',
          title: 'Responzivní design (@media)',
          summary: 'Úprava stylů pro menší okna a mobilní zařízení.',
          keywords: ['media', 'responzivita', 'breakpoint', 'max-width', 'min-width', 'mobil'],
          explanation: 'Pravidla uvnitř `@media (max-width: 768px)` se použijí pouze tehdy, když je šířka okna prohlížeče 768 px nebo méně.',
          code: `.layout {
  display: flex;
  gap: 24px;
}

@media (max-width: 768px) {
  .layout {
    flex-direction: column;
  }
}`,
          lang: 'css',
          warning: 'Aby `@media` správně fungovala, musí mít HTML v `<head>` tag `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.'
        },
        {
          id: 'animace',
          title: 'Animace a plynulé přechody (transition, transform, @keyframes)',
          summary: 'Jemné přechody při najetí myší, posuny/zvětšení a vlastní klíčové snímky.',
          keywords: ['animace', 'animation', 'transition', 'transform', 'keyframes', 'scale', 'translate', 'rotate', 'prechod', 'hover'],
          explanation: 'Pro jednoduchou reakci na změnu stavu (např. `:hover`) použijte **`transition`**. Pro samostatnou nebo opakovanou animaci definujte kroky v **`@keyframes`** a připojte je vlastností **`animation`**.',
          code: `/* 1) Plynulý přechod při najetí myší */
.tlacitko {
  background: #0284c7;
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.tlacitko:hover {
  background: #0369a1;
  transform: translateY(-2px) scale(1.03);
}

/* 2) Vlastní animace přes @keyframes */
@keyframes objeveni {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

.karta {
  animation: objeveni 0.35s ease-out forwards;
}`,
          lang: 'css',
          table: {
            headers: ['Vlastnost / Pravidlo', 'Příklad', 'Význam'],
            rows: [
              ['`transition`', '`transform 0.2s ease`', 'Plynulý přechod při změně vlastnosti (např. `:hover`)'],
              ['`transform`', '`translateY(-4px)`, `scale(1.05)`, `rotate(45deg)`', 'Posun, zvětšení nebo otočení bez posunu okolních prvků'],
              ['`@keyframes`', '`0% { ... } 100% { ... }`', 'Definice jednotlivých fází animace'],
              ['`animation`', '`nazev 1s ease infinite`', 'Spuštění animace (délka, průběh, opakování `infinite`)']
            ]
          },
          tip: 'Pro plynulý chod animujte přednostně `transform` a `opacity` místo `width`, `height` nebo `top/left`.'
        },
        {
          id: 'pozicovani',
          title: 'Pozicování prvků (relative, absolute, fixed, sticky)',
          summary: 'Umístění prvku vůči rodiči, oknu prohlížeče nebo přichycení při scrollování.',
          keywords: ['position', 'relative', 'absolute', 'fixed', 'sticky', 'top', 'right', 'z-index', 'pozicovani'],
          explanation: 'Prvek s `position: absolute` se umisťuje vůči nejbližšímu předkovi, který má `position: relative` (jinak vůči celé stránce).',
          code: `.rodic {
  position: relative;
}

.stitek {
  position: absolute;
  top: 8px;
  right: 8px;
}

.horni-lista {
  position: sticky;
  top: 0;
  z-index: 10;
}`,
          lang: 'css'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'tahak-jednotky-barvy',
          title: 'Tahák: Jednotky velikostí a zápis barev',
          summary: 'Přehled nejpoužívanějších jednotek délky a formátů barev v CSS.',
          keywords: ['jednotky', 'barvy', 'px', 'rem', 'em', 'procenta', 'vh', 'vw', 'fr', 'hex', 'rgb', 'rgba', 'hsl', 'pruhlednost', 'tahak'],
          explanation: 'Pro písmo a odsazení preferujte `rem` (škáluje se podle základního písma), pro responzivní šířky `%` nebo `fr` v Gridu a pro tenké čáry `px`. Barvy lze zapisovat hexadecimálně, přes `rgb()`/`rgba()` nebo `hsl()`.',
          code: `.ukazka {
  font-size: 1.25rem;               /* 1.25× základní velikost písma */
  width: 80%;                       /* 80 % šířky rodiče */
  border: 1px solid #0284c7;        /* HEX barva */
  background: rgba(2, 132, 199, 0.15); /* barva s průhledností 15 % */
  color: hsl(200, 98%, 39%);        /* odstín, sytost, světlost */
}`,
          lang: 'css',
          table: {
            headers: ['Kategorie', 'Zápis / Jednotka', 'Význam a typické použití'],
            rows: [
              ['Velikost', '`px`', 'Pevné pixely – tenké rámečky (`1px`), drobné stíny, přesné ikony'],
              ['Velikost', '`rem`', 'Násobek písma kořenového `<html>` (výchozí `1rem = 16px`) – písmo, `padding`, `gap`'],
              ['Velikost', '`em`', 'Násobek písma aktuálního/rodičovského prvku – odsazení škálované s textem'],
              ['Velikost', '`%`', 'Procento z rozměru rodičovského prvku (např. `width: 100%`)'],
              ['Velikost', '`vw` / `vh`', '1 % šířky (`vw`) nebo výšky (`vh`) okna prohlížeče (např. `min-height: 100vh`)'],
              ['Velikost', '`fr`', 'Podíl volného prostoru v CSS Gridu (např. `1fr 2fr`)'],
              ['Barva', '`#0284c7` / `#fff`', 'Hexadecimální zápis (`#RRGGBB` nebo zkrácený `#RGB`)'],
              ['Barva', '`rgb(2, 132, 199)`', 'Červená, zelená, modrá složka v rozsahu `0–255`'],
              ['Barva', '`rgba(2, 132, 199, 0.5)`', 'RGB + alfa kanál průhlednosti (`0` = průhledná, `1` = plná)'],
              ['Barva', '`hsl(200, 98%, 39%)`', 'Odstín (`0–360`), sytost (`%`), světlost (`%`) – snadné ztmavení/zesvětlení'],
              ['Barva', '`transparent` / `currentColor`', 'Průhledná barva / převezme aktuální barvu textu (`color`)']
            ]
          }
        },
        {
          id: 'tahak-flexbox-grid',
          title: 'Tahák: Flexbox a Grid vlastnosti',
          summary: 'Rychlé porovnání vlastností pro zarovnání v kontejneru.',
          keywords: ['tahak', 'flexbox', 'grid', 'justify-content', 'align-items', 'flex-direction', 'prehled'],
          explanation: 'Pro řadu prvků (menu, tlačítka, formulářový řádek) zvolte **Flexbox**. Pro pravidelnou mřížku karet nebo celostránkový layout zvolte **Grid**.',
          table: {
            headers: ['Vlastnost', 'Hodnoty', 'Efekt'],
            rows: [
              ['`flex-direction`', '`row` | `column`', 'Směr hlavní osy (řádek / sloupec)'],
              ['`justify-content`', '`flex-start` | `center` | `space-between`', 'Zarovnání na hlavní ose'],
              ['`align-items`', '`stretch` | `center` | `flex-start`', 'Zarovnání na příčné ose'],
              ['`flex-wrap`', '`nowrap` | `wrap`', 'Zda se prvky zalomí na další řádek'],
              ['`gap`', '`16px` / `1rem`', 'Mezera mezi prvky (Flexbox i Grid)']
            ]
          }
        },
        {
          id: 'ladeni-css',
          title: 'Ladění rozvržení a časté chyby v CSS',
          summary: 'Jak rychle najít příčinu rozpadlého layoutu v Chrome DevTools.',
          keywords: ['ladeni', 'devtools', 'chyby', 'pretekani', 'overflow', 'img', 'specificita'],
          explanation: 'V Chrome otevřete DevTools (`F12`), klikněte na prvek na kartě **Elements** a vpravo v panelu **Styles** okamžitě vidíte, které pravidlo platí a které je přeškrtnuté.',
          table: {
            headers: ['Problém', 'Nejčastější příčina a oprava'],
            rows: [
              ['Vodorovný scrollbar', 'Velký obrázek nebo pevná `width`. Pomůže `img { max-width: 100%; height: auto; }` a `box-sizing: border-box`.'],
              ['Pravidlo se neprojevuje', 'Přebíjí ho specifičtější selektor, nebo je překlep v názvu třídy / vlastnosti.'],
              ['Změny v CSS se nenačetly', 'Prohlížeč drží starou verzi v cache – obnovte stránku přes `Ctrl+Shift+R`.']
            ]
          }
        }
      ]
    }
  ]
};
