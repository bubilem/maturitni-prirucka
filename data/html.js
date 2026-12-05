window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.html = {
  id: 'html',
  name: 'HTML',
  badge: 'HTML5',
  order: 1,
  color: '#ea580c',
  shortDesc: 'Struktura dokumentu, sémantické značky, formuláře s validací a tabulky.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'anatomie-znacky',
          title: 'Anatomie HTML značky (tag, atributy, párovost)',
          summary: 'Z čeho se skládá HTML prvek, jak zapisovat atributy a rozdíl mezi párovou a nepárovou značkou.',
          keywords: ['anatomie', 'tag', 'znacka', 'element', 'prvek', 'atribut', 'hodnota', 'parovy', 'neparovy', 'zanorovani'],
          explanation: 'HTML dokument tvoří prvky (elementy) zapsané pomocí značek v ostrých závorkách `< >`. **Párová značka** má otevírací i uzavírací část a obaluje obsah; **nepárová značka** (`<img>`, `<input>`, `<br>`, `<meta>`) obsah nemá a neuzavírá se.',
          code: `<!-- Párová značka: otevírací tag + atributy + obsah + uzavírací tag -->
<a href="detail.html" class="odkaz">Zobrazit detail</a>

<!-- Nepárová (prázdná) značka: nemá obsah ani uzavírací tag -->
<img src="img/logo.png" alt="Logo projektu">

<!-- Zanořování: co se otevře jako poslední, zavírá se jako první -->
<p>Text se <strong>zvýrazněným</strong> slovem.</p>`,
          lang: 'html',
          table: {
            headers: ['Část zápisu', 'Příklad', 'Význam'],
            rows: [
              ['Otevírací tag', '`<a ...>`', 'Určuje začátek prvku a jeho typ (`a` = odkaz)'],
              ['Atribut a hodnota', '`href="detail.html"`', 'Doplňující nastavení prvku (vždy v otevíracím tagu, hodnota v uvozovkách)'],
              ['Obsah prvku', '`Zobrazit detail`', 'Viditelný text nebo další vnořené HTML značky'],
              ['Uzavírací tag', '`</a>`', 'Ukončuje párový prvek (obsahuje lomítko `/`)'],
              ['Logický atribut', '`required`, `checked`', 'Atribut bez hodnoty – stačí jeho přítomnost v tagu']
            ]
          },
          warning: 'Značky se nikdy nesmí křížit: `<p><strong>text</p></strong>` je chyba, správně je `<p><strong>text</strong></p>`.'
        },
        {
          id: 'kostra-dokumentu',
          title: 'Kostra HTML5 dokumentu',
          summary: 'Povinný základ každé webové stránky s kódováním UTF-8 a responzivním viewportem.',
          keywords: ['doctype', 'html5', 'head', 'body', 'meta', 'utf-8', 'viewport', 'kostra', 'zaklad stranky'],
          explanation: 'Deklarace `<!DOCTYPE html>` přepne prohlížeč do standardního režimu. Atribut `lang="cs"` určuje jazyk stránky a meta tag `viewport` zajišťuje správné měřítko na menších displejích.',
          code: `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Název stránky</title>
</head>
<body>
  <h1>Hlavní nadpis</h1>
</body>
</html>`,
          lang: 'html',
          tip: 'Ve VS Code vygenerujete tuto kostru okamžitě napsáním `!` a stiskem `Tab`.'
        },
        {
          id: 'semanticke-znacky',
          title: 'Sémantické značky rozvržení',
          summary: 'Logické rozdělení obsahu stránky místo generických kontejnerů <div>.',
          keywords: ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'semantika', 'struktura'],
          explanation: 'Sémantické tagy jasně popisují roli jednotlivých částí dokumentu pro prohlížeč, čtečky obrazovky i přehlednost kódu.',
          code: `<!-- Záhlaví a hlavní navigace -->
<header>
  <nav>
    <a href="index.html">Domů</a>
    <a href="kontakt.html">Kontakt</a>
  </nav>
</header>

<main>
  <section>
    <h2>Sekce obsahu</h2>
    <article>
      <div class="karta">Obsah s <span class="stitek">zvýrazněním</span>.</div>
    </article>
  </section>
  <aside>Doplňkový boční panel</aside>
</main>

<footer>&copy; 2026 Název projektu</footer>`,
          lang: 'html',
          tip: 'Na jedné stránce by měl být vždy jen jeden prvek `<main>` a jeden hlavní nadpis `<h1>`.'
        },
        {
          id: 'text-odkazy-obrazky-seznamy',
          title: 'Text, odkazy, obrázky a seznamy',
          summary: 'Základní obsahové prvky pro formátování textu, navigaci a média.',
          keywords: ['h1', 'p', 'strong', 'em', 'br', 'hr', 'a', 'href', 'img', 'src', 'alt', 'ul', 'ol', 'li', 'odkaz', 'obrazek', 'seznam'],
          explanation: 'Odkazy používají atribut `href`, obrázky jsou nepárové a vyžadují `src` (cesta) a `alt` (alternativní popis). Seznamy jsou nečíslované (`<ul>`) nebo číslované (`<ol>`).',
          code: `<h2>Odkaz, text a obrázek</h2>
<p>Odstavec s <strong>důležitým</strong> a <em>zdůrazněným</em> textem.<br>Druhý řádek.</p>
<hr>

<a href="detail.php?id=5">Zobrazit detail</a>
<img src="img/ukazka.png" alt="Popis obrázku" width="320">

<ul>
  <li>Odrážková položka</li>
</ul>
<ol>
  <li>První číslovaný krok</li>
  <li>Druhý číslovaný krok</li>
</ol>`,
          lang: 'html',
          warning: 'U obrázků vždy vyplňte atribut `alt`. Pokud se obrázek nenačte, zobrazí se právě tento text.'
        },
        {
          id: 'propojeni-css-js',
          title: 'Propojení externího CSS a JavaScriptu',
          summary: 'Správné připojení stylů do <head> a skriptů s atributem defer.',
          keywords: ['link', 'stylesheet', 'script', 'defer', 'css', 'js', 'propojeni', 'pripojeni'],
          explanation: 'CSS se připojuje tagem `<link>` v hlavičce `<head>`. JavaScript připojujte s atributem `defer` (nebo na konec `<body>`), aby při spuštění už existovaly HTML prvky v DOM.',
          code: `<head>
  <meta charset="UTF-8">
  <title>Stránka</title>
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>`,
          lang: 'html',
          warning: 'Tag `<script>` je vždy párový – musí končit `</script>`, nestačí `<script src="app.js" />`.'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'formular-a-vstupy',
          title: 'Formulář a vazba label + input',
          summary: 'Základní struktura formuláře pro odesílání dat metodou GET nebo POST.',
          keywords: ['form', 'action', 'method', 'post', 'get', 'label', 'input', 'name', 'id', 'button', 'formular'],
          explanation: 'Atribut `name` určuje klíč, pod kterým se hodnota odešle na server (např. `$_POST[\'email\']`). Propojení `for` u `<label>` a `id` u `<input>` umožňuje kliknout na popisek a aktivovat pole.',
          code: `<form action="zpracuj.php" method="post">
  <label for="uzivatel-email">E-mail:</label>
  <input type="email" id="uzivatel-email" name="email" placeholder="jan@example.cz">

  <label for="pocet">Počet kusů:</label>
  <input type="number" id="pocet" name="pocet" value="1">

  <button type="submit">Odeslat</button>
</form>`,
          lang: 'html',
          warning: 'Pole bez atributu `name` prohlížeč při odeslání formuláře vůbec nepošle na server.'
        },
        {
          id: 'vyberove-prvky',
          title: 'Výběrové prvky (select, textarea, checkbox, radio)',
          summary: 'Rozbalovací seznam, víceřádkový text a přepínače volby.',
          keywords: ['select', 'option', 'textarea', 'checkbox', 'radio', 'vyber', 'zaskrtavaci pole'],
          explanation: 'Přepínače `radio` patřící do jedné skupiny musí mít stejný atribut `name`. U `<textarea>` se výchozí hodnota píše mezi otevírací a uzavírací tag.',
          code: `<label for="kategorie">Kategorie:</label>
<select id="kategorie" name="kategorie">
  <option value="knihy">Knihy</option>
  <option value="skripta" selected>Skripta</option>
</select>

<label><input type="radio" name="doprava" value="osobne" checked> Osobně</label>
<label><input type="radio" name="doprava" value="posta"> Poštou</label>

<label><input type="checkbox" name="souhlas" value="1"> Souhlasím</label>
<textarea name="poznamka" rows="3"></textarea>`,
          lang: 'html'
        },
        {
          id: 'html5-validace',
          title: 'HTML5 validační atributy',
          summary: 'Vestavěná kontrola povinných polí, rozsahů a vzorů ještě před odesláním.',
          keywords: ['required', 'min', 'max', 'minlength', 'maxlength', 'pattern', 'step', 'validace', 'kontrola'],
          explanation: 'Prohlížeč umí zkontrolovat vstup bez jediného řádku JavaScriptu. Validace v HTML slouží pro uživatelský komfort, na serveru (PHP) je ale nutné data vždy ověřit znovu.',
          code: `<input type="text" name="jmeno" required minlength="2" maxlength="50">
<input type="number" name="vek" required min="1" max="120">
<input type="text" name="psc" pattern="[0-9]{5}" title="Zadejte 5 číslic">`,
          lang: 'html',
          tip: 'U atributu `pattern` přidejte vždy `title`, prohlížeč ho zobrazí uživateli při chybném formátu.'
        },
        {
          id: 'tabulky',
          title: 'Tabulky (table, thead, tbody, tr, th, td)',
          summary: 'Přehledné zobrazení strukturovaných dat do řádků a sloupců.',
          keywords: ['table', 'thead', 'tbody', 'tr', 'th', 'td', 'colspan', 'tabulka'],
          explanation: 'Hlavičku tabulky vkládejte do `<thead>` s buňkami `<th>`, datové řádky do `<tbody>` s buňkami `<td>`.',
          code: `<table>
  <thead>
    <tr>
      <th>ID</th>
      <th>Název</th>
      <th>Cena</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>Sešit A4</td>
      <td>35 Kč</td>
    </tr>
  </tbody>
</table>`,
          lang: 'html'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'prehled-znacek',
          title: 'Přehled všech HTML značek',
          summary: 'Abecedně/tematicky uspořádaný seznam základních HTML tagů s přímým odkazem na vysvětlení.',
          keywords: ['prehled', 'seznam znacek', 'tagy', 'html tagy', 'tahak', 'reference', 'doctype', 'header', 'nav', 'main', 'form', 'input', 'table', 'a', 'img', 'div', 'span'],
          explanation: 'Kliknutím na název libovolné značky skočíte přímo na kartu s ukázkou jejího použití.',
          table: {
            headers: ['Značka', 'K čemu slouží'],
            rows: [
              ['[`<!DOCTYPE html>`](#html/kostra-dokumentu)', 'Deklarace HTML5 dokumentu (vždy první řádek souboru)'],
              ['[`<html>`](#html/kostra-dokumentu)', 'Kořenový prvek celé stránky (obsahuje atribut `lang="cs"`)'],
              ['[`<head>`](#html/kostra-dokumentu)', 'Hlavička s metadaty, titulkem a odkazy na CSS/JS'],
              ['[`<meta>`](#html/kostra-dokumentu)', 'Metadata dokumentu (kódování `charset="UTF-8"`, `viewport`)'],
              ['[`<title>`](#html/kostra-dokumentu)', 'Název stránky zobrazený v záložce prohlížeče'],
              ['[`<body>`](#html/kostra-dokumentu)', 'Viditelný obsah webové stránky'],
              ['[`<link>`](#html/propojeni-css-js)', 'Připojení externího CSS souboru (`rel="stylesheet"`)'],
              ['[`<script>`](#html/propojeni-css-js)', 'Připojení nebo zápis JavaScriptu (doporučeno s `defer`)'],
              ['[`<header>`](#html/semanticke-znacky)', 'Záhlaví stránky nebo sekce (logo, úvodní navigace)'],
              ['[`<nav>`](#html/semanticke-znacky)', 'Hlavní navigační blok s odkazy'],
              ['[`<main>`](#html/semanticke-znacky)', 'Hlavní unikátní obsah stránky (jen 1× na stránku)'],
              ['[`<section>`](#html/semanticke-znacky)', 'Tematický oddíl obsahu (obvykle s vlastním nadpisem)'],
              ['[`<article>`](#html/semanticke-znacky)', 'Samostatný celek (článek, karta položky, příspěvek)'],
              ['[`<aside>`](#html/semanticke-znacky)', 'Doplňkový boční obsah (postranní panel, poznámka)'],
              ['[`<footer>`](#html/semanticke-znacky)', 'Zápatí stránky nebo sekce (autor, odkazy)'],
              ['[`<div>`](#html/semanticke-znacky) / [`<span>`](#html/semanticke-znacky)', 'Obecný blokový (`div`) a řádkový (`span`) kontejner pro stylování'],
              ['[`<!-- ... -->`](#html/semanticke-znacky)', 'Komentář v HTML kódu (prohlížeč ho nezobrazí)'],
              ['[`<h1>`–`<h6>`](#html/text-odkazy-obrazky-seznamy)', 'Nadpisy 1. až 6. úrovně (`<h1>` je hlavní nadpis stránky)'],
              ['[`<p>`](#html/text-odkazy-obrazky-seznamy)', 'Odstavec textu'],
              ['[`<strong>`](#html/text-odkazy-obrazky-seznamy) / [`<em>`](#html/text-odkazy-obrazky-seznamy)', 'Důležitý text (tučně) a zdůrazněný text (kurzíva)'],
              ['[`<br>`](#html/text-odkazy-obrazky-seznamy) / [`<hr>`](#html/text-odkazy-obrazky-seznamy)', 'Zalomení řádku (`br`) a vodorovná oddělovací čára (`hr`)'],
              ['[`<a>`](#html/text-odkazy-obrazky-seznamy)', 'Hypertextový odkaz na jinou stránku nebo kotvu (`href`)'],
              ['[`<img>`](#html/text-odkazy-obrazky-seznamy)', 'Vložení obrázku (`src` + povinný popis `alt`)'],
              ['[`<ul>`](#html/text-odkazy-obrazky-seznamy) / [`<ol>`](#html/text-odkazy-obrazky-seznamy)', 'Nečíslovaný (odrážkový) a číslovaný seznam'],
              ['[`<li>`](#html/text-odkazy-obrazky-seznamy)', 'Jedna položka uvnitř seznamu `<ul>` nebo `<ol>`'],
              ['[`<form>`](#html/formular-a-vstupy)', 'Formulář pro odeslání uživatelských dat (`action`, `method`)'],
              ['[`<label>`](#html/formular-a-vstupy)', 'Popisek formulářového pole propojený přes `for` a `id`'],
              ['[`<input>`](#html/formular-a-vstupy)', 'Vstupní pole různých typů (`text`, `email`, `number`, `checkbox`…)'],
              ['[`<button>`](#html/formular-a-vstupy)', 'Klikatelné tlačítko (`type="submit"` nebo `type="button"`)'],
              ['[`<select>`](#html/vyberove-prvky) / [`<option>`](#html/vyberove-prvky)', 'Rozbalovací výběrový seznam a jeho jednotlivé položky'],
              ['[`<textarea>`](#html/vyberove-prvky)', 'Víceřádkové textové pole'],
              ['[`<table>`](#html/tabulky)', 'Obal celé datové tabulky'],
              ['[`<thead>`](#html/tabulky) / [`<tbody>`](#html/tabulky)', 'Hlavičková a datová část tabulky'],
              ['[`<tr>`](#html/tabulky)', 'Jeden řádek tabulky'],
              ['[`<th>`](#html/tabulky) / [`<td>`](#html/tabulky)', 'Hlavičková buňka (`th`) a běžná datová buňka (`td`)']
            ]
          }
        },
        {
          id: 'tahak-input-typy',
          title: 'Tahák: Nejpoužívanější typy <input>',
          summary: 'Rychlý přehled hodnot atributu type u prvku <input>.',
          keywords: ['input', 'type', 'text', 'email', 'password', 'number', 'date', 'hidden', 'file', 'tahak'],
          explanation: 'Správný typ vstupu zajišťuje automatickou validaci formátu i vhodný ovládací prvek v prohlížeči.',
          table: {
            headers: ['Typ (`type="..."`)', 'Použití'],
            rows: [
              ['`text`', 'Jednořádkový obecný text'],
              ['`email`', 'E-mailová adresa (kontroluje `@`)'],
              ['`password`', 'Heslo (skryté znaky)'],
              ['`number`', 'Číselná hodnota (podporuje `min`, `max`, `step`)'],
              ['`date`', 'Výběr data z kalendáře (odesílá `YYYY-MM-DD`)'],
              ['`checkbox` / `radio`', 'Více možností (`checkbox`) vs. jedna volba (`radio`)'],
              ['`hidden`', 'Skrytá hodnota (např. přenos `id` záznamu při úpravě)']
            ]
          }
        },
        {
          id: 'caste-chyby-html',
          title: 'Časté chyby v HTML',
          summary: 'Typické drobnosti, kvůli kterým nefunguje formulář nebo se rozpadne rozvržení.',
          keywords: ['chyby', 'ladeni', 'name', 'cesty', 'neuzavreny tag', 'duplicitni id'],
          explanation: 'Většinu chyb v HTML odhalíte pohledem na kartu **Elements** v Chrome DevTools (`F12`), kde prohlížeč zvýrazní i špatně zanořené tagy.',
          table: {
            headers: ['Problém', 'Příčina a řešení'],
            rows: [
              ['Formulář neodesílá pole', 'Chybí atribut `name="..."` u `<input>`, `<select>` nebo `<textarea>`.'],
              ['Špatné `id` v dokumentu', 'Hodnota `id` musí být na stránce unikátní; pro opakované prvky použijte `class`.'],
              ['Obrázek/CSS se nenačte', 'Zkontrolujte relativní cestu a velikost písmen (Linux rozlišuje `Style.css` vs `style.css`).'],
              ['Tlačítko nechtěně odešle formulář', 'Tlačítko uvnitř `<form>` má výchozí `type="submit"`. Pro obyčejné tlačítko napište `type="button"`.']
            ]
          }
        }
      ]
    }
  ]
};
