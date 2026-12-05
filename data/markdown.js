window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.markdown = {
  id: 'markdown',
  name: 'Markdown',
  badge: 'MD',
  order: 7,
  color: '#475569',
  shortDesc: 'Čistá syntaxe pro maturitní dokumentaci README.md: nadpisy, seznamy, kód a tabulky.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'nadpisy-odstavce',
          title: 'Nadpisy, odstavce a oddělovače',
          summary: 'Strukturování dokumentu pomocí křížků (#) a vodorovné čáry (---).',
          keywords: ['nadpis', 'heading', 'odstavec', 'oddelovac', 'hr', 'readme', 'h1', 'h2'],
          explanation: 'Za znaky `#` musí vždy následovat mezera. Nový odstavec vytvoříte jedním prázdným řádkem.',
          code: `# Hlavní název projektu
## Podnadpis sekce
### Menší podnadpis

První odstavec popisu aplikace.

---

Druhý odstavec pod vodorovnou čárou.`,
          lang: 'markdown'
        },
        {
          id: 'formatovani-textu',
          title: 'Formátování textu a inline kód',
          summary: 'Tučné písmo, kurzíva, přeškrtnutí a zvýraznění názvů souborů či příkazů.',
          keywords: ['tucne', 'bold', 'kurziva', 'italic', 'preskrtnuti', 'inline kod', 'formatovani'],
          explanation: 'Názvy souborů, funkcí a příkazů v textu obalujte do zpětných apostrofů (`` `...` ``).',
          code: `**Tučný text** a *kurzíva* a ~~přeškrtnutý text~~.
Spusťte soubor \`index.html\` nebo příkaz \`python3 main.py\`.`,
          lang: 'markdown'
        },
        {
          id: 'seznamy-md',
          title: 'Seznamy (nečíslované, číslované, úkolové)',
          summary: 'Odrážky, číslované kroky postupu a zaškrtávací seznam funkcí.',
          keywords: ['seznam', 'odrazky', 'cislovany', 'ukolovy', 'checkbox', 'vnoreny'],
          explanation: 'Vnořenou úroveň seznamu vytvoříte odsazením o 2 nebo 4 mezery.',
          code: `- První bod
  - Vnořený podbod
- Druhý bod

1. První krok instalace
2. Druhý krok spuštění

- [x] Dokončená funkce
- [ ] Plánované rozšíření`,
          lang: 'markdown'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'odkazy-obrazky-md',
          title: 'Odkazy a obrázky',
          summary: 'Vložení klikatelného odkazu nebo náhledu obrazovky (screenshotu) do README.',
          keywords: ['odkaz', 'link', 'obrazek', 'image', 'screenshot', 'cesta'],
          explanation: 'Obrázek se od odkazu liší jen vykřičníkem `!` na začátku. Do hranatých závorek patří text odkazu (nebo alternativní popis obrázku).',
          code: `Více informací v [dokumentaci databáze](docs/schema.sql).

![Ukázka hlavního okna](img/nahled.png)`,
          lang: 'markdown'
        },
        {
          id: 'bloky-kodu-md',
          title: 'Bloky kódu se zvýrazněním syntaxe',
          summary: 'Víceřádkové ukázky kódu nebo příkazů terminálu pomocí tří zpětných apostrofů.',
          keywords: ['kod', 'code block', 'zvyrazneni', 'syntaxe', 'bash', 'php', 'sql', 'python'],
          explanation: 'Za první tři zpětné apostrofy napište název jazyka (`php`, `python`, `sql`, `bash`, `html`) pro barevné zvýraznění.',
          code: `\`\`\`bash
python3 main.py
\`\`\`

\`\`\`sql
SELECT id, nazev FROM polozky;
\`\`\``,
          lang: 'markdown'
        },
        {
          id: 'tabulky-md',
          title: 'Tabulky a zarovnání sloupců',
          summary: 'Přehled parametrů, souborů nebo testovacích účtů v tabulce.',
          keywords: ['tabulka', 'table', 'sloupce', 'zarovnani', 'pipe'],
          explanation: 'Druhý řádek odděluje hlavičku od dat pomocí pomlček (`---`). Dvojtečky určují zarovnání (`:---` vlevo, `:---:` na střed, `---:` vpravo).',
          code: `| Soubor     | Účel                 | Velikost |
| :---       | :---:                | ---:     |
| index.html | Vstupní stránka      | 4 KB     |
| app.js     | Klientská logika     | 12 KB    |`,
          lang: 'markdown'
        },
        {
          id: 'citace-md',
          title: 'Citace a zvýrazněná poznámka',
          summary: 'Vizuální oddělení důležité poznámky pomocí znaku >.',
          keywords: ['citace', 'blockquote', 'poznamka', 'upozorneni'],
          explanation: 'Znak `>` na začátku řádku vytvoří odsazený blok citace – hodí se např. pro důležité upozornění k nastavení databáze.',
          code: `> **Poznámka:** Před prvním spuštěním naimportujte soubor \`schema.sql\` do MySQL.`,
          lang: 'markdown'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'tahak-markdown',
          title: 'Tahák: Rychlá přehledová tabulka Markdownu',
          summary: 'Nejpoužívanější prvky pro tvorbu přehledného README.md na jednom místě.',
          keywords: ['tahak', 'prehled', 'readme', 'syntaxe', 'markdown'],
          explanation: 'Ve VS Code si můžete otevřít živý náhled Markdown souboru klávesovou zkratkou `Ctrl+Shift+V` (nebo vedle sebe `Ctrl+K V`).',
          table: {
            headers: ['Prvek', 'Zápis v Markdownu'],
            rows: [
              ['Nadpis 1. / 2. úrovně', '`# Nadpis` / `## Podnadpis`'],
              ['Tučné / Kurzíva', '`**tučné**` / `*kurzíva*`'],
              ['Inline kód', '`` `nazev_souboru.php` ``'],
              ['Odkaz / Obrázek', '`[text](cesta)` / `![popis](img/obr.png)`'],
              ['Odrážkový seznam', '`- položka`'],
              ['Blok kódu', 'Tři zpětné apostrofy + jazyk (```` ```sql ````)']
            ]
          }
        },
        {
          id: 'caste-chyby-md',
          title: 'Časté chyby v Markdownu',
          summary: 'Proč se nadpis, seznam nebo tabulka někdy nevykreslí správně.',
          keywords: ['chyby', 'mezera', 'escapovani', 'prazdny radek', 'nahled'],
          explanation: 'Většina chyb v Markdownu souvisí s chybějící mezerou nebo prázdným řádkem kolem bloku.',
          table: {
            headers: ['Problém', 'Řešení'],
            rows: [
              ['Nadpis se zobrazí jako `#Nadpis`', 'Doplňte mezeru mezi `#` a textem: `# Nadpis`.'],
              ['Seznam nebo tabulka se slije s odstavcem', 'Vložte prázdný řádek před i za seznam/tabulku.'],
              ['Potřebuji vypsat doslovnou `*` nebo `_`', 'Odescapujte znak zpětným lomítkem: `\\*` nebo `\\_`.']
            ]
          }
        }
      ]
    }
  ]
};
