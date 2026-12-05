# Maturitní vývojářská příručka

**Živá online verze:** https://bubilem.github.io/maturitni-prirucka/

Moderní, rychlá a plně **offline** webová referenční příručka pro studenty střední školy u praktické maturitní zkoušky z vývoje aplikací. Funguje jak online přes **GitHub Pages**, tak lokálně na virtuálním stroji bez internetu a bez webového serveru (otevřením `index.html` přes protokol `file://`).

Příručka je navržena jako férová referenční dokumentace – obsahuje základní syntaxi, krátké atomické stavební bloky, ladění, přehledové taháky a slovník pojmů (bez hotových řešení konkrétních maturitních zadání).

---

## Použití

### 1. Online (GitHub Pages)
Příručka je dostupná přímo v prohlížeči na adrese:
https://bubilem.github.io/maturitni-prirucka/

### 2. Offline na maturitním VM (`file://`)
1. Stáhněte repozitář jako ZIP (*Code → Download ZIP*) nebo naklonujte příkazem:
   ```bash
   git clone https://github.com/bubilem/maturitni-prirucka.git
   ```
2. Rozbalte složku a otevřete soubor **`index.html`** dvojklikem v prohlížeči (Chrome, Edge, Firefox).
3. Nevyžaduje žádný build, internetové připojení ani spuštěný webový server.

---

## Obsah příručky (11 kategorií)

| # | Kategorie | Soubor | Obsah |
|---|---|---|---|
| 1 | **HTML** | `data/html.js` | Anatomie značky, kostra HTML5, sémantika, formuláře, validace, tabulky, kompletní přehled 41 značek s odkazy |
| 2 | **CSS** | `data/css.js` | Anatomie pravidla, typografie, vizuální Box Model a Flexbox, CSS Grid, `@media`, pozicování, jednotky a barvy |
| 3 | **JavaScript / Node.js** | `data/js.js` | 10 karet základní syntaxe (vč. Node.js CLI, `fs`, `switch`), metody polí, DOM, události + tahák, `Date`, `localStorage`, `fetch()` |
| 4 | **PHP 8** | `data/php.js` | 10 karet základní syntaxe (`php -S`, CLI, `switch`, `mb_*`, soubory/JSON), `$_SESSION`, XSS/PRG, PDO MySQL, `DateTime`, hesla, `isset`/`empty` |
| 5 | **Python 3** | `data/python.js` | 10 karet základní syntaxe (`python3`, aritmetika, f-stringy, `with open` TXT/CSV/JSON), kolekce, OOP, výjimky, `datetime`, SQLite3 |
| 6 | **OOP** | `data/oop.js` | Obecné vysvětlení OOP (třída, konstruktor, gettery/settery, dědičnost, polymorfismus, kompozice, abstrakce, magické metody) s přepínatelnými ukázkami **Python / PHP / JS** |
| 7 | **SQL** | `data/sql.js` | DDL vs. DML, datové typy, integritní omezení, `CREATE`/`ALTER`/`DROP`, cizí klíče, CRUD, `SELECT`, agregace, textové/datumové funkce, `JOIN`, pořadí klauzulí |
| 8 | **Markdown** | `data/markdown.js` | Nadpisy, formátování, seznamy, odkazy, obrázky, bloky kódu, tabulky a časté chyby pro tvorbu `README.md` |
| 9 | **Linux CLI** | `data/linux.js` | Orientace (`pwd`, `ls`, `cd`), správa souborů (`cp`, `mv`, `rm`, `mkdir`), `cat`/`grep`/`find`, `zip`/`unzip`/`tar`, `chmod`, lokální servery, VS Code zkratky |
| 10 | **IT / DEV Slovník** | `data/slovnik.js` | 92 abecedně seřazených vývojářských pojmů a zkratek (`CRUD`, `DRY`, `SEO`, `WCAG`, `W3C`, `URL`, `XSS`, `PDO`…) s okamžitou filtrací a odkazy do příručky |
| 11 | **Nástroje** | `data/nastroje.js`, `tools.js` | 7 offline nástrojů: HTML entity, Color Picker + WCAG kontrast, JSON validátor/formátovač, `px ↔ rem`, Lorem Ipsum, HTML/URL enkodér a Regex tester |

---

## Hlavní funkce
- **Zero-build & Zero-server:** Čisté HTML5, CSS3 a Vanilla JavaScript (ES6+), žádné externí CDN ani `fetch()` blokované CORS pod `file://`.
- **Command Palette vyhledávání (`Ctrl+K` nebo `/`):** Okamžité fulltextové vyhledávání napříč všemi 10 kategoriemi (i bez české diakritiky) se zvýrazněním shod a klávesovou navigací.
- **Flexibilní prostředí:** Plynule nastavitelná šířka levého menu tažením (dvojklik vrátí výchozí), skrytí menu klávesou `B`, dynamický scroll-spy v navigaci, připínání/odepínání záložek, světlý i tmavý režim a tiskový styl (`@media print`).
- **Vlastní zvýrazňovač syntaxe a kopírování:** Lehký single-pass highlighter pro všech 8 jazyků a tlačítko *Kopírovat* s fallbackem funkčním i přes `file://`.

---

## Struktura projektu

```text
maturitni-prirucka/
├── index.html          # Hlavní vstupní bod aplikace
├── style.css           # Styly (světlý/tmavý režim, layout, responzivita, tisk)
├── app.js              # Navigace, scroll-spy, vyhledávání, záložky, highlighter
├── tools.js            # Logika 7 interaktivních offline nástrojů
├── .nojekyll           # Vypíná zpracování Jekyllem na GitHub Pages
├── .gitignore
├── LICENSE             # MIT licence
├── README.md
└── data/
    ├── html.js
    ├── css.js
    ├── js.js
    ├── php.js
    ├── python.js
    ├── oop.js
    ├── sql.js
    ├── markdown.js
    ├── linux.js
    ├── slovnik.js
    └── nastroje.js
```

## Úprava nebo přidání obsahu
Jednotlivé kategorie jsou uložené jako běžné JS soubory ve složce `data/`, které zapisují do globálního objektu `window.MANUAL_DATA`. Po úpravě libovolného souboru v `data/` stačí obnovit `index.html` v prohlížeči – žádný překlad ani build není potřeba.

## Licence
Tento projekt je licencován pod licencí **MIT** – viz soubor [LICENSE](LICENSE).

