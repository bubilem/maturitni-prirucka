window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.js = {
  id: 'js',
  name: 'JavaScript',
  badge: 'JS / Node',
  order: 3,
  color: '#ca8a04',
  shortDesc: 'ES6+ syntaxe pro prohlížeč i Node.js, práce s poli, DOM, události, localStorage a fetch().',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'charakteristika-spousteni',
          title: 'Charakteristika jazyka a spouštění (prohlížeč i Node.js CLI)',
          summary: 'Kde JavaScript běží a jak spustit skript v terminálu (Node.js) nebo v prohlížeči.',
          keywords: ['javascript', 'nodejs', 'node', 'cli', 'spusteni', 'script', 'defer', 'charakteristika', 'prohlizec', 'terminal'],
          explanation: 'JavaScript je dynamicky typovaný jazyk pro interaktivitu v prohlížeči (připojení přes `<script src="app.js" defer></script>` v `<head>`) i pro spouštění skriptů v terminálu (CLI) pomocí **Node.js**.',
          code: `# Ověření verze Node.js
node -v

# Spuštění JS skriptu z příkazové řádky (CLI)
node skript.js

# Spuštění skriptu s argumentem (dostupný v process.argv[2])
node skript.js Petr`,
          lang: 'bash',
          tip: 'V prohlížeči otevřete vývojářskou konzoli klávesou `F12` → karta **Console**.'
        },
        {
          id: 'promenne-datove-typy',
          title: 'Proměnné a základní datové typy (const, let)',
          summary: 'Deklarace proměnných, primitivní typy a zjištění typu přes typeof.',
          keywords: ['const', 'let', 'promenna', 'datove typy', 'number', 'string', 'boolean', 'null', 'undefined', 'typeof'],
          explanation: 'Výchozí volbou je `const` (nelze přepsat odkaz). Použijte `let` jen tehdy, když se hodnota proměnné bude měnit. Staré `var` v moderním JS nepoužívejte.',
          code: `const jmeno = 'Jana';       // string (text)
let pocet = 3;              // number (celé i desetinné číslo)
const aktivni = true;       // boolean (true / false)
const prazdne = null;       // záměrně prázdná hodnota
let neurceno;               // undefined

pocet = pocet + 1;
console.log(typeof jmeno, typeof pocet, typeof aktivni);`,
          lang: 'js',
          output: `string number boolean`
        },
        {
          id: 'prace-s-cisly',
          title: 'Práce s čísly (aritmetika a Math)',
          summary: 'Základní početní operace, zaokrouhlování, náhodná čísla a převod z textu.',
          keywords: ['cisla', 'aritmetika', 'math', 'round', 'floor', 'ceil', 'random', 'number', 'parseint', 'tofixed', 'modulo'],
          explanation: 'JavaScript má jediný číselný typ `number`. Vstup z HTML formuláře nebo terminálu je vždy text – před počítáním ho převeďte pomocí `Number()`.',
          code: `const a = 10;
const b = 3;

console.log(a + b, a - b, a * b);   // 13, 7, 30
console.log(a / b, a % b, 2 ** 3);  // 3.333..., 1 (zbytek), 8 (mocnina)

// Zaokrouhlení a převod z textu
const cena = Number('49.90');       // 49.9 (NaN při chybném textu)
console.log(Math.round(4.6));       // 5
console.log(Math.floor(4.9));       // 4
console.log(cena.toFixed(2));       // "49.90" (vrací řetězec)

// Náhodné celé číslo od 1 do 6
const hod = Math.floor(Math.random() * 6) + 1;`,
          lang: 'js',
          warning: 'Sečtení textu a čísla provede spojení řetězců: `"5" + 2` dá `"52"`, ne `7`. Vždy převeďte vstup přes `Number()`.'
        },
        {
          id: 'prace-s-texty',
          title: 'Práce s texty (řetězci)',
          summary: 'Šablonové řetězce (`${}`), délka textu, ořezání mezer, hledání a dělení.',
          keywords: ['string', 'text', 'retezec', 'template literal', 'length', 'trim', 'tolowercase', 'split', 'includes', 'replace', 'slice'],
          explanation: 'Šablonové řetězce ve zpětných uvozovkách (`` `...` ``) umožňují vkládat proměnné přes `${...}`. Řetězce jsou neměnné – každá metoda vrací nový text.',
          code: `const jmeno = '  Jan Novák  ';
const ciste = jmeno.trim();                // "Jan Novák"

console.log(\`Ahoj \${ciste} (\${ciste.length} znaků)\`);
console.log(ciste.toLowerCase());          // "jan novák"
console.log(ciste.includes('Nov'));        // true
console.log(ciste.replace('Jan', 'Petr')); // "Petr Novák"

const slova = 'HTML,CSS,JS'.split(',');    // ['HTML', 'CSS', 'JS']`,
          lang: 'js'
        },
        {
          id: 'vstup-vystup',
          title: 'Vstup a výstup (prohlížeč i Node.js)',
          summary: 'Výpis do konzole či stránky a načtení vstupu z formuláře nebo argumentů Node.js.',
          keywords: ['vstup', 'vystup', 'console.log', 'input', 'value', 'textcontent', 'process.argv', 'prompt', 'nodejs'],
          explanation: 'V prohlížeči se vstup čte z formulářových polí (`.value`) a výstup se zapisuje do stránky (`.textContent`) nebo konzole. V Node.js se argumenty příkazové řádky čtou z `process.argv`.',
          code: `// Výstup do konzole (prohlížeč i Node.js)
console.log('Výsledek:', 42);

// Prohlížeč: čtení z <input id="jmeno"> a výpis do <p id="vystup">
const text = document.querySelector('#jmeno').value.trim();
document.querySelector('#vystup').textContent = \`Vítej, \${text}\`;

// Node.js: argumenty ze spuštění "node skript.js Petr"
const arg = process.argv[2] || 'host';
console.log(\`Argument z CLI: \${arg}\`);`,
          lang: 'js'
        },
        {
          id: 'podminky',
          title: 'Podmínky (if / else, switch, ===, ternární operátor)',
          summary: 'Větvení kódu, switch/case, přísné porovnání hodnot a logické operátory.',
          keywords: ['if', 'else', 'else if', 'switch', 'case', 'default', 'break', 'ternarni', 'podminka', 'porovnani', 'logicke operatory', 'and', 'or'],
          explanation: 'Pro porovnání hodnot používejte vždy přísné `===` a `!==` (kontrolují hodnotu i datový typ). Podmínky lze kombinovat pomocí `&&` (a zároveň), `||` (nebo) a `!` (negace). Pro více pevných hodnot slouží `switch`.',
          code: `const body = 78;

// Základní větvení if / else if / else
if (body >= 90) {
  console.log('Výborně');
} else if (body >= 60) {
  console.log('Splněno');
} else {
  console.log('Nesplněno');
}

// Větvení switch pro pevné hodnoty
const akce = 'upravit';
switch (akce) {
  case 'pridat':
    console.log('Nový záznam');
    break;
  case 'upravit':
    console.log('Úprava záznamu');
    break;
  default:
    console.log('Neznámá akce');
}

// Zkrácený (ternární) zápis pro jednoduché přiřazení
const stav = body >= 60 ? 'prošel' : 'neprošel';`,
          lang: 'js',
          warning: 'Operátor `==` automaticky převádí typy (`"5" == 5` je `true`). Vždy preferujte `===` a v každém `case` nezapomeňte na `break;`.'
        },
        {
          id: 'cykly',
          title: 'Cykly (for, for...of, while)',
          summary: 'Opakování kódu určitý početkrát, průchod polem a cyklus s podmínkou.',
          keywords: ['for', 'for of', 'while', 'break', 'continue', 'cyklus', 'iterace', 'opakovani'],
          explanation: 'Klasický `for` použijte, když potřebujete index `i`. Pro čitelný průchod prvky pole je ideální `for...of`. Cyklus `while` běží, dokud platí podmínka.',
          code: `// Klasický for cyklus s počítadlem
for (let i = 0; i < 3; i++) {
  console.log('Krok:', i);
}

// Průchod polem (for...of)
for (const jazyk of ['HTML', 'CSS', 'JS']) {
  console.log(jazyk);
}

// Cyklus while (lze přerušit přes break nebo přeskočit krok přes continue)
let pokusy = 3;
while (pokusy > 0) {
  pokusy--;
}`,
          lang: 'js',
          tip: 'U cyklu `while` vždy zajistěte, aby se podmínka mohla stát nepravdivou – jinak vznikne nekonečná smyčka.'
        },
        {
          id: 'pole-zaklad',
          title: 'Pole (vytvoření, indexování, push, length)',
          summary: 'Ukládání více hodnot do seznamu, přístup podle indexu a základní úpravy.',
          keywords: ['pole', 'array', 'index', 'push', 'pop', 'length', 'includes', 'seznam'],
          explanation: 'Pole v JavaScriptu se indexuje od `0`. I když je pole uložené v `const`, lze měnit jeho prvky (přidávat přes `push`, upravovat přes `pole[0] = ...`).',
          code: `const jazyky = ['HTML', 'CSS', 'JS'];

console.log(jazyky[0]);         // "HTML" (první prvek)
console.log(jazyky.length);     // 3 (počet prvků)

jazyky.push('SQL');             // přidá prvek na konec
jazyky[1] = 'CSS3';             // přepíše prvek na indexu 1
console.log(jazyky.includes('SQL')); // true`,
          lang: 'js'
        },
        {
          id: 'funkce-sipkove',
          title: 'Funkce a šipkové funkce (=>)',
          summary: 'Definice znovupoužitelných funkcí, výchozí parametry a stručný zápis =>.',
          keywords: ['function', 'arrow function', 'sipkova funkce', 'return', 'parametr', 'funkce'],
          explanation: 'Šipkové funkce jsou ideální pro krátké výpočty a callbacky (např. v `map`, `filter`, `addEventListener`).',
          code: `// Klasická funkce s výchozím parametrem
function spocitejDph(cena, sazba = 0.21) {
  return cena * (1 + sazba);
}

// Šipková funkce (jednořádková s automatickým return)
const naDvojnasobek = (x) => x * 2;

console.log(spocitejDph(100), naDvojnasobek(5));`,
          lang: 'js',
          output: `121 10`
        },
        {
          id: 'prace-se-soubory-js',
          title: 'Práce se soubory (Node.js fs a prohlížeč File API)',
          summary: 'Čtení a zápis souborů v Node.js (fs) a načtení vybraného souboru v prohlížeči.',
          keywords: ['soubor', 'soubory', 'fs', 'readfilesync', 'writefilesync', 'nodejs', 'input file', 'file text'],
          explanation: 'V **Node.js** má skript přímý přístup k souborům přes vestavěný modul `fs`. V **prohlížeči** nemá JS z bezpečnostních důvodů přímý přístup na disk – soubor musí vybrat uživatel přes `<input type="file">`.',
          code: `// 1) Node.js (vestavěný modul fs)
const fs = require('fs');
fs.writeFileSync('vystup.txt', 'Ahoj z Node.js\n', 'utf8');
const obsah = fs.readFileSync('vystup.txt', 'utf8');
console.log(obsah);

// 2) Prohlížeč: čtení textového souboru z <input type="file" id="soubor">
document.querySelector('#soubor').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  console.log(text);
});`,
          lang: 'js'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'metody-poli',
          title: 'Pokročilé metody polí (map, filter, find, forEach, reduce)',
          summary: 'Transformace, filtrování a vyhledávání v poli objektů bez ručních cyklů.',
          keywords: ['array', 'pole', 'map', 'filter', 'find', 'foreach', 'reduce', 'sort'],
          explanation: 'Metody `map` a `filter` původní pole nemění – vrací nové pole. `find` vrátí první vyhovující prvek (nebo `undefined`).',
          code: `const polozky = [
  { id: 1, nazev: 'Sešit', cena: 35 },
  { id: 2, nazev: 'Kniha', cena: 320 }
];

const drahe = polozky.filter((p) => p.cena > 100);
const nazvy = polozky.map((p) => p.nazev);
const nalezena = polozky.find((p) => p.id === 2);
const soucet = polozky.reduce((acc, p) => acc + p.cena, 0);`,
          lang: 'js'
        },
        {
          id: 'prace-s-dom',
          title: 'Práce s DOM (querySelector, getElementById, createElement, classList)',
          summary: 'Výběr prvků ze stránky, změna textu, tříd a bezpečné vytváření HTML uzlů.',
          keywords: ['dom', 'queryselector', 'queryselectorall', 'getelementbyid', 'textcontent', 'createelement', 'append', 'classlist'],
          explanation: 'Prvky lze vybrat přes CSS selektor (`querySelector`) nebo přímo podle ID (`getElementById`). Pro vkládání uživatelského textu používejte `textContent` místo `innerHTML` – zabráníte tím spuštění nechtěného HTML/skriptu (XSS).',
          code: `const seznam = document.getElementById('seznam'); // výběr podle ID (bez #)
const prvniPolozka = document.querySelector('#seznam li');

const polozka = document.createElement('li');
polozka.textContent = 'Nový záznam';
polozka.classList.add('aktivni');

seznam.append(polozka);`,
          lang: 'js',
          tip: '`classList.toggle(\'skryto\')` třídu přidá, pokud chybí, a odebere, pokud už na prvku je.'
        },
        {
          id: 'udalosti',
          title: 'Události (addEventListener, onclick, preventDefault)',
          summary: 'Reakce na kliknutí, odeslání formuláře nebo změnu vstupního pole.',
          keywords: ['addeventlistener', 'onclick', 'click', 'submit', 'input', 'change', 'keydown', 'domcontentloaded', 'preventdefault', 'event', 'target', 'udalost', 'udalosti'],
          explanation: 'Událost lze připojit přes `addEventListener()` (umožňuje více posluchačů na jednom prvku) nebo zkráceným zápisem přes vlastnost `onclick = () => {}`. U události `submit` zabrání `event.preventDefault()` znovunačtení stránky.',
          code: `// 1) Doporučený zápis přes addEventListener
const formular = document.querySelector('#formular');
formular.addEventListener('submit', (event) => {
  event.preventDefault();
  const hodnota = formular.elements.jmeno.value.trim();
  console.log('Odesláno:', hodnota);
});

// 2) Krátký zápis přes vlastnost onclick se šipkovou funkcí
const tlacitko = document.getElementById('tlacitko');
tlacitko.onclick = () => {
  console.log('Kliknuto na tlačítko');
};`,
          lang: 'js',
          table: {
            headers: ['Událost', 'Kdy nastane', 'Typické použití'],
            rows: [
              ['`click`', 'Kliknutí myší (nebo `Enter` na tlačítku)', 'Tlačítka, odkazy, přepínače'],
              ['`submit`', 'Odeslání formuláře (`<form>`)', 'Validace a zpracování dat s `preventDefault()`'],
              ['`input`', 'Okamžitě při každém napsaném znaku', 'Živé vyhledávání, počítadlo znaků'],
              ['`change`', 'Po změně hodnoty a opuštění pole', '`<select>`, `checkbox`, `radio`, `<input type="file">`'],
              ['`keydown`', 'Stisk klávesy na klávesnici (`event.key`)', 'Klávesové zkratky (`Escape`, `Enter`)'],
              ['`focus` / `blur`', 'Pole získá / ztratí zaměření (kurzor)', 'Zvýraznění nebo kontrola po opuštění pole'],
              ['`DOMContentLoaded`', 'HTML dokument je načtený v DOM', 'Bezpečný start skriptu bez `defer`']
            ]
          },
          tip: 'Rozdíl: `tlacitko.onclick = ...` přepíše předchozí `onclick`, zatímco `addEventListener` jich dovolí připojit více najednou.'
        },
        {
          id: 'json-localstorage',
          title: 'JSON a localStorage',
          summary: 'Převod objektů na text a uložení dat v prohlížeči mezi obnoveními stránky.',
          keywords: ['json', 'stringify', 'parse', 'localstorage', 'getitem', 'setitem', 'ulozeni'],
          explanation: '`localStorage` ukládá pouze textové řetězce. Pole a objekty proto před uložením převeďte pomocí `JSON.stringify()` a po načtení zpět přes `JSON.parse()`.',
          code: `const data = [{ id: 1, hotovo: true }];

// Uložení
localStorage.setItem('ukoly', JSON.stringify(data));

// Načtení s výchozí hodnotou prázdného pole
const ulozene = JSON.parse(localStorage.getItem('ukoly') || '[]');`,
          lang: 'js'
        },
        {
          id: 'datum-a-cas-js',
          title: 'Práce s datem a časem (Date)',
          summary: 'Získání aktuálního data, roku a české formátování pro výpis.',
          keywords: ['date', 'datum', 'cas', 'tolocaledatestring', 'getfullyear', 'iso', 'formatovani'],
          explanation: 'Objekt `new Date()` vrací aktuální datum a čas. Pro český formát výpisu je nejpohodlnější `toLocaleDateString(\'cs-CZ\')`.',
          code: `const ted = new Date();

console.log(ted.getFullYear());                // např. 2026
console.log(ted.toLocaleDateString('cs-CZ'));  // např. "5. 12. 2026"
console.log(ted.toLocaleTimeString('cs-CZ'));  // např. "13:30:00"

// ISO formát YYYY-MM-DD (vhodný pro <input type="date"> a SQL)
const isoDatum = ted.toISOString().slice(0, 10);`,
          lang: 'js',
          warning: 'Metoda `getMonth()` čísluje měsíce od `0` (leden = `0`, prosinec = `11`), proto pro číslo měsíce přičtěte `+ 1`.'
        },
        {
          id: 'async-await-fetch',
          title: 'Asynchronní požadavek (async/await a fetch)',
          summary: 'Načtení JSON dat ze serveru s ošetřením HTTP i síťových chyb.',
          keywords: ['fetch', 'async', 'await', 'promise', 'try', 'catch', 'api', 'json', 'ajax'],
          explanation: '`fetch()` nevyhodí výjimku při HTTP chybě (např. `404` nebo `500`), proto je nutné zkontrolovat `response.ok` před voláním `response.json()`.',
          code: `async function nactiData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP chyba: \${response.status}\`);
    }
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error('Nepodařilo se načíst data:', err.message);
  }
}`,
          lang: 'js'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'tahak-metody-js',
          title: 'Tahák: Nejpoužívanější metody polí a řetězců',
          summary: 'Rychlý přehled metod, které pokrývají většinu operací s daty v JS.',
          keywords: ['tahak', 'metody', 'pole', 'retezce', 'split', 'join', 'trim', 'includes', 'push'],
          explanation: 'Pozor na rozdíl mezi metodami, které pole mění na místě (`push`, `splice`, `sort`), a těmi, které vrací nové pole (`map`, `filter`, `slice`).',
          table: {
            headers: ['Metoda', 'Typ', 'Co dělá'],
            rows: [
              ['`arr.push(x)`', 'Pole', 'Přidá prvek na konec pole'],
              ['`arr.includes(x)`', 'Pole / Text', 'Vrátí `true`/`false`, zda obsahuje `x`'],
              ['`arr.filter(fn)`', 'Pole', 'Vrátí nové pole prvků splňujících podmínku'],
              ['`arr.map(fn)`', 'Pole', 'Převede každý prvek pole na novou hodnotu'],
              ['`str.trim()`', 'Text', 'Odstraní mezery na začátku a na konci'],
              ['`str.split(\',\')` / `arr.join(\',\')`', 'Text ↔ Pole', 'Rozdělí text na pole / spojí pole do textu']
            ]
          }
        },
        {
          id: 'ladeni-chyby-js',
          title: 'Ladění v konzoli a časté chyby v JS',
          summary: 'Použití DevTools konzole a nejčastější důvody, proč skript spadne.',
          keywords: ['console', 'log', 'table', 'chyby', 'ladeni', 'null', 'undefined', 'await', 'innerhtml'],
          explanation: 'Otevřete v Chrome konzoli (`F12` → **Console**). Pro výpis pole objektů je mimořádně přehledné `console.table(pole)`.',
          table: {
            headers: ['Chyba', 'Příčina a řešení'],
            rows: [
              ['`Cannot read properties of null`', '`querySelector` prvek nenašel – překlep v selektoru nebo chybí `defer` u `<script>`.'],
              ['`Promise { <pending> }` v konzoli', 'Zapomněli jste klíčové slovo `await` před `fetch()` nebo `response.json()`.'],
              ['`"5" + 2 === "52"`', 'Hodnota z `<input>.value` je vždy text – převeďte ji na číslo pomocí `Number(hodnota)`.'],
              ['Riziko XSS přes `innerHTML`', 'Pro čistý text od uživatele používejte vždy `element.textContent`.']
            ]
          }
        }
      ]
    }
  ]
};
