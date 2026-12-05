window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.slovnik = {
  id: 'slovnik',
  type: 'glossary',
  name: 'IT / DEV Slovník',
  badge: 'A–Z',
  order: 10,
  color: '#f59e0b',
  gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)',
  shortDesc: 'Abecední slovník důležitých vývojářských pojmů, zkratek a principů, které se mohou objevit v zadání.',
  terms: [
    // A
    {
      id: 'ajax',
      term: 'AJAX',
      full: 'Asynchronous JavaScript and XML',
      category: 'Web',
      desc: 'Technika, která umožňuje webové stránce načítat nebo odesílat data na pozadí (dnes nejčastěji přes `fetch()` a JSON) bez znovunačtení celé stránky.',
      link: '#js/async-await-fetch'
    },
    {
      id: 'algoritmus',
      term: 'Algoritmus',
      category: 'Programování',
      desc: 'Přesný, konečný postup kroků, který ze zadaných vstupních dat vytvoří požadovaný výstup (řešení problému).'
    },
    {
      id: 'api',
      term: 'API',
      full: 'Application Programming Interface',
      category: 'Web',
      desc: 'Rozhraní, přes které spolu komunikují dvě aplikace nebo moduly – definuje dostupné funkce, endpointy a formát dat (např. JSON).'
    },
    {
      id: 'ascii',
      term: 'ASCII',
      full: 'American Standard Code for Information Interchange',
      category: 'Programování',
      desc: 'Základní 7bitová znaková sada (128 znaků – anglická abeceda, číslice, základní znaky). Neobsahuje českou diakritiku; dnes se používá `UTF-8`.'
    },
    {
      id: 'autentizace',
      term: 'Autentizace',
      full: 'Authentication',
      category: 'Bezpečnost',
      desc: 'Ověření totožnosti uživatele – odpovídá na otázku **„Kdo jsi?“** (např. přihlášení jménem a heslem).',
      link: '#php/hesla-hash'
    },
    {
      id: 'autorizace',
      term: 'Autorizace',
      full: 'Authorization',
      category: 'Bezpečnost',
      desc: 'Ověření oprávnění přihlášeného uživatele – odpovídá na otázku **„Co smíš dělat?“** (např. role administrátor vs. běžný uživatel).'
    },

    // B
    {
      id: 'backend',
      term: 'Backend',
      category: 'Web',
      desc: 'Serverová část aplikace, kterou uživatel přímo nevidí – zpracovává logiku, formuláře, autentizaci a komunikaci s databází (např. PHP, Python, Node.js).'
    },
    {
      id: 'boolean',
      term: 'Boolean',
      category: 'Programování',
      desc: 'Logický datový typ, který nabývá pouze dvou hodnot: pravda (`true`/`True`) nebo nepravda (`false`/`False`).'
    },
    {
      id: 'box-model',
      term: 'Box Model',
      category: 'Web',
      desc: 'Model rozvržení každého HTML prvku v CSS složený ze 4 vrstev: obsah (`content`), vnitřní odsazení (`padding`), rámeček (`border`) a vnější okraj (`margin`).',
      link: '#css/box-model-schema'
    },
    {
      id: 'branch',
      term: 'Branch (větev)',
      category: 'Nástroje',
      desc: 'Oddělená linie vývoje v systému Git, která umožňuje pracovat na nové funkci bez rozbití hlavní funkční verze (`main`).'
    },
    {
      id: 'breakpoint',
      term: 'Breakpoint',
      category: 'Web',
      desc: 'Hraniční šířka obrazovky (např. `768px`), při které se přes CSS `@media` změní rozvržení stránky pro menší displej. V debuggeru bod pozastavení kódu.',
      link: '#css/responzivita-media'
    },

    // C
    {
      id: 'cache',
      term: 'Cache (mezipaměť)',
      category: 'Sítě',
      desc: 'Dočasné uložení často používaných souborů (CSS, JS, obrázky) v prohlížeči pro rychlejší načítání. Tvrdé obnovení bez cache provedete zkratkou `Ctrl+Shift+R`.'
    },
    {
      id: 'cizi-klic',
      term: 'Cizí klíč (FK)',
      full: 'Foreign Key',
      category: 'Databáze',
      desc: 'Sloupec v tabulce, který odkazuje na primární klíč jiné tabulky a zajišťuje referenční integritu dat.',
      link: '#sql/cizi-klice'
    },
    {
      id: 'clean-code',
      term: 'Clean Code',
      full: 'Čistý kód',
      category: 'Nástroje',
      desc: 'Soubor návyků pro psaní přehledného, srozumitelného kódu: výstižné názvy proměnných, malé funkce, žádné zbytečné duplicity a jednotné formátování.'
    },
    {
      id: 'cli',
      term: 'CLI',
      full: 'Command Line Interface',
      category: 'Nástroje',
      desc: 'Textové rozhraní příkazové řádky (terminál), ve kterém se systém a nástroje ovládají psaním příkazů (`cd`, `ls`, `php`, `python3`, `node`).',
      link: '#linux'
    },
    {
      id: 'commit',
      term: 'Commit',
      category: 'Nástroje',
      desc: 'Uložený bod (snímek) provedených změn v historii repozitáře Git doplněný krátkou popisnou zprávou.'
    },
    {
      id: 'cookie',
      term: 'Cookie',
      category: 'Sítě',
      desc: 'Malý textový záznam uložený v prohlížeči, který prohlížeč automaticky posílá serveru v hlavičce každého požadavku (např. ID relace `PHPSESSID`).'
    },
    {
      id: 'cors',
      term: 'CORS',
      full: 'Cross-Origin Resource Sharing',
      category: 'Bezpečnost',
      desc: 'Bezpečnostní mechanismus prohlížeče, který omezuje volání `fetch()` na jinou doménu, port nebo lokální soubory přes protokol `file://`.'
    },
    {
      id: 'crud',
      term: 'CRUD',
      full: 'Create, Read, Update, Delete',
      category: 'Databáze',
      desc: 'Čtyři základní operace nad daty: vytvoření (`INSERT`), čtení (`SELECT`), úprava (`UPDATE`) a smazání (`DELETE`).',
      link: '#sql/insert-update-delete'
    },
    {
      id: 'csrf',
      term: 'CSRF',
      full: 'Cross-Site Request Forgery',
      category: 'Bezpečnost',
      desc: 'Útok, kdy cizí stránka donutí prohlížeč přihlášeného uživatele odeslat nechtěný požadavek (např. smazání účtu). Brání se náhodným CSRF tokenem ve formuláři.'
    },
    {
      id: 'css',
      term: 'CSS',
      full: 'Cascading Style Sheets',
      category: 'Web',
      desc: 'Kaskádové styly určující vizuální vzhled a rozvržení HTML dokumentu (barvy, písmo, Flexbox, Grid, responzivita).',
      link: '#css'
    },
    {
      id: 'csv',
      term: 'CSV',
      full: 'Comma-Separated Values',
      category: 'Databáze',
      desc: 'Jednoduchý textový formát pro tabulková data, kde každý řádek představuje záznam a sloupce jsou odděleny čárkou nebo středníkem `;`.',
      link: '#python/soubory-txt-csv-json'
    },

    // D
    {
      id: 'ddl',
      term: 'DDL',
      full: 'Data Definition Language',
      category: 'Databáze',
      desc: 'Část jazyka SQL určená k definici a úpravě struktury tabulek (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`).',
      link: '#sql/ddl-dml'
    },
    {
      id: 'debugging',
      term: 'Debugging (Ladění)',
      category: 'Nástroje',
      desc: 'Proces hledání a opravování chyb v programu pomocí chybových výpisů, konzole (`console.log`, `var_dump`), tracebacku nebo krokování.'
    },
    {
      id: 'dedicnost',
      term: 'Dědičnost',
      full: 'Inheritance',
      category: 'Programování',
      desc: 'Princip OOP, kdy nová podtřída přebírá atributy a metody nadtřídy (vztah „je typem“, např. `Student` dědí z `Osoba`).',
      link: '#oop/dedicnost'
    },
    {
      id: 'dml',
      term: 'DML',
      full: 'Data Manipulation Language',
      category: 'Databáze',
      desc: 'Část jazyka SQL určená pro práci se samotnými řádky dat (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).',
      link: '#sql/ddl-dml'
    },
    {
      id: 'dns',
      term: 'DNS',
      full: 'Domain Name System',
      category: 'Sítě',
      desc: 'Systém překládající čitelné doménové názvy (např. `example.cz`) na číselné IP adresy serverů.'
    },
    {
      id: 'dom',
      term: 'DOM',
      full: 'Document Object Model',
      category: 'Web',
      desc: 'Stromová reprezentace HTML dokumentu v paměti prohlížeče, se kterou může JavaScript dynamicky pracovat (měnit text, třídy, přidávat prvky).',
      link: '#js/prace-s-dom'
    },
    {
      id: 'dry',
      term: 'DRY',
      full: "Don't Repeat Yourself",
      category: 'Programování',
      desc: 'Zásada „neopakuj se“ – každá logika nebo konfigurace by měla být v kódu na jednom místě (ve funkci, třídě nebo sdíleném souboru), ne zkopírovaná pětkrát.'
    },

    // E
    {
      id: 'endpoint',
      term: 'Endpoint',
      category: 'Web',
      desc: 'Konkrétní URL adresa na serveru (např. `/api/polozky`), která přijímá požadavky a vrací data nebo provádí určitou akci.'
    },
    {
      id: 'escapovani',
      term: 'Escapování',
      full: 'Escaping',
      category: 'Bezpečnost',
      desc: 'Převod speciálních znaků (např. `<`, `>`, `"`) na bezpečné entity (`&lt;`, `&gt;`), aby se zobrazily jako obyčejný text a nespustily se jako HTML/kód.',
      link: '#php/xss-a-presmerovani'
    },

    // F
    {
      id: 'flexbox',
      term: 'Flexbox',
      full: 'Flexible Box Layout',
      category: 'Web',
      desc: 'Jednosměrný systém rozvržení v CSS pro snadné zarovnávání prvků do řádku nebo sloupce s automatickým rozložením mezer.',
      link: '#css/flexbox'
    },
    {
      id: 'framework',
      term: 'Framework',
      category: 'Nástroje',
      desc: 'Předpřipravená kostra aplikace s pevně danou architekturou a sadou nástrojů (např. Laravel, Django, React), která urychluje vývoj větších projektů.'
    },
    {
      id: 'frontend',
      term: 'Frontend',
      category: 'Web',
      desc: 'Klientská část webové aplikace běžící v prohlížeči, se kterou uživatel přímo pracuje (HTML, CSS, JavaScript).'
    },

    // G
    {
      id: 'get-post',
      term: 'GET / POST',
      full: 'HTTP metody požadavku',
      category: 'Sítě',
      desc: '`GET` slouží ke čtení dat (parametry jsou viditelné v URL `?id=5`). `POST` slouží k odesílání a ukládání dat v těle požadavku (formuláře, hesla, zápis do DB).'
    },
    {
      id: 'git',
      term: 'Git',
      category: 'Nástroje',
      desc: 'Distribuovaný verzovací systém pro sledování historie změn ve zdrojovém kódu a spolupráci v týmu.'
    },
    {
      id: 'grid',
      term: 'CSS Grid',
      category: 'Web',
      desc: 'Dvousměrný systém rozvržení v CSS pracující současně s řádky i sloupci (ideální pro mřížky karet a celostránkové layouty).',
      link: '#css/css-grid'
    },

    // H
    {
      id: 'hashovani',
      term: 'Hashování',
      full: 'Hashing',
      category: 'Bezpečnost',
      desc: 'Jednosměrný matematický převod textu (např. hesla) na otisk pevné délky, ze kterého nelze původní heslo zpětně vyčíst (`password_hash`).',
      link: '#php/hesla-hash'
    },
    {
      id: 'html',
      term: 'HTML',
      full: 'HyperText Markup Language',
      category: 'Web',
      desc: 'Značkovací jazyk pro definici struktury a obsahu webových stránek (nadpisy, odstavce, formuláře, tabulky, odkazy).',
      link: '#html'
    },
    {
      id: 'http-https',
      term: 'HTTP / HTTPS',
      full: 'HyperText Transfer Protocol (Secure)',
      category: 'Sítě',
      desc: 'Základní protokol pro komunikaci mezi prohlížečem a webovým serverem. `HTTPS` přidává šifrování přenášených dat (TLS/SSL).'
    },
    {
      id: 'http-kody',
      term: 'HTTP stavové kódy',
      category: 'Sítě',
      desc: 'Tříciferný výsledek odpovědi serveru: `200 OK` (úspěch), `301/302` (přesměrování), `400` (chybný požadavek), `403` (zakázáno), `404` (nenalezeno), `500` (chyba serveru).'
    },

    // I
    {
      id: 'ide',
      term: 'IDE',
      full: 'Integrated Development Environment',
      category: 'Nástroje',
      desc: 'Vývojové prostředí spojující editor kódu, zvýrazňování syntaxe, terminál a ladicí nástroje (např. VS Code, PhpStorm, PyCharm).'
    },
    {
      id: 'index-db',
      term: 'Index (v databázi)',
      category: 'Databáze',
      desc: 'Pomocná datová struktura (obdoba rejstříku v knize), která výrazně zrychluje vyhledávání v tabulce podle určitého sloupce (primární klíč má index automaticky).'
    },
    {
      id: 'ip-adresa',
      term: 'IP adresa',
      full: 'Internet Protocol Address',
      category: 'Sítě',
      desc: 'Jedinečná číselná adresa zařízení v síti (např. IPv4 `192.168.1.10` nebo lokální `127.0.0.1`).'
    },

    // J
    {
      id: 'javascript',
      term: 'JavaScript (JS)',
      category: 'Programování',
      desc: 'Programovací jazyk webu – v prohlížeči zajišťuje interaktivitu a práci s DOM, mimo prohlížeč běží v prostředí Node.js.',
      link: '#js'
    },
    {
      id: 'join',
      term: 'JOIN',
      category: 'Databáze',
      desc: 'SQL operace pro spojení řádků ze dvou a více tabulek na základě společného klíče (`INNER JOIN`, `LEFT JOIN`).',
      link: '#sql/join-tabulek'
    },
    {
      id: 'json',
      term: 'JSON',
      full: 'JavaScript Object Notation',
      category: 'Web',
      desc: 'Lehký, člověkem čitelný textový formát pro výměnu a ukládání strukturovaných dat (objekty `{}` a pole `[]`).',
      link: '#js/json-localstorage'
    },

    // K
    {
      id: 'kiss',
      term: 'KISS',
      full: 'Keep It Simple, Stupid',
      category: 'Programování',
      desc: 'Vývojářská zásada upřednostňovat nejjednodušší funkční řešení před zbytečně překomplikovaným kódem.'
    },
    {
      id: 'kompozice',
      term: 'Kompozice (Skládání)',
      full: 'Composition',
      category: 'Programování',
      desc: 'Princip OOP, kdy složitější objekt obsahuje menší objekty jako své atributy (vztah „má / obsahuje“, např. `Kosik` má seznam `Polozka`).',
      link: '#oop/skladani-objektu'
    },

    // L
    {
      id: 'localhost',
      term: 'Localhost',
      full: '127.0.0.1',
      category: 'Sítě',
      desc: 'Speciální název odkazující vždy na vlastní počítač (lokální smyčku `127.0.0.1`). Používá se pro testování lokálních webových serverů.'
    },
    {
      id: 'localstorage',
      term: 'localStorage',
      category: 'Web',
      desc: 'Lokální úložiště v prohlížeči pro ukládání dvojic `klíč → text` (cca 5 MB), které přežije zavření i obnovení stránky.',
      link: '#js/json-localstorage'
    },

    // M
    {
      id: 'markdown',
      term: 'Markdown',
      category: 'Nástroje',
      desc: 'Jednoduchý značkovací jazyk pro psaní formátované technické dokumentace (`README.md`) v prostém textu.',
      link: '#markdown'
    },
    {
      id: 'mvc',
      term: 'MVC',
      full: 'Model – View – Controller',
      category: 'Programování',
      desc: 'Architektonický vzor oddělující data a databázi (**Model**), vzhled/šablonu (**View**) a řídicí logiku požadavků (**Controller**).'
    },
    {
      id: 'mysql',
      term: 'MySQL / MariaDB',
      category: 'Databáze',
      desc: 'Rozšířený relační databázový server (RDBMS) používaný zejména s PHP a webovými aplikacemi.',
      link: '#sql'
    },

    // N
    {
      id: 'nodejs',
      term: 'Node.js',
      category: 'Programování',
      desc: 'Běhové prostředí umožňující spouštět JavaScript mimo prohlížeč – v terminálu, pro práci se soubory (`fs`) nebo tvorbu serverů.',
      link: '#js/charakteristika-spousteni'
    },
    {
      id: 'normalizace',
      term: 'Normalizace databáze',
      category: 'Databáze',
      desc: 'Postup rozdělení dat do více propojených tabulek (1NF, 2NF, 3NF) tak, aby se data zbytečně neopakovala a dala se snadno udržovat.'
    },
    {
      id: 'null',
      term: 'NULL',
      category: 'Databáze',
      desc: 'Speciální hodnota označující neznámý nebo nevyplněný údaj (není to nula `0` ani prázdný řetězec `""`). V SQL se testuje přes `IS NULL`.',
      link: '#sql/operatory-vyhledavani'
    },

    // O
    {
      id: 'oop',
      term: 'OOP',
      full: 'Objektově orientované programování',
      category: 'Programování',
      desc: 'Paradigma stavějící program z objektů, které spojují data (atributy) a chování (metody). Hlavní pilíře: zapouzdření, dědičnost, polymorfismus a abstrakce.',
      link: '#oop'
    },

    // P
    {
      id: 'pdo',
      term: 'PDO',
      full: 'PHP Data Objects',
      category: 'Databáze',
      desc: 'Moderní a bezpečné rozhraní v PHP pro práci s databázemi (MySQL, SQLite…), které nativně podporuje parametrizované dotazy (*prepared statements*).',
      link: '#php/pdo-pripojeni'
    },
    {
      id: 'php',
      term: 'PHP',
      full: 'PHP: Hypertext Preprocessor',
      category: 'Programování',
      desc: 'Serverový skriptovací jazyk určený pro tvorbu dynamických webových stránek a práci s databázemi.',
      link: '#php'
    },
    {
      id: 'polymorfismus',
      term: 'Polymorfismus',
      category: 'Programování',
      desc: 'Schopnost různých objektů reagovat na volání stejně pojmenované metody vlastním způsobem (přepisování metod v potomcích).',
      link: '#oop/polymorfismus'
    },
    {
      id: 'port',
      term: 'Port (síťový)',
      category: 'Sítě',
      desc: 'Číslo identifikující konkrétní službu na serveru: např. `80` (HTTP), `443` (HTTPS), `3306` (MySQL), `8000` (lokální vývojový server).'
    },
    {
      id: 'prepared-statements',
      term: 'Prepared Statements',
      full: 'Parametrizované dotazy',
      category: 'Bezpečnost',
      desc: 'Způsob spouštění SQL dotazů, při kterém jsou příkaz a uživatelské hodnoty poslány odděleně (`?` / `:param`) – hlavní ochrana proti SQL Injection.',
      link: '#php/pdo-dotazy'
    },
    {
      id: 'prg',
      term: 'PRG',
      full: 'Post / Redirect / Get',
      category: 'Web',
      desc: 'Vzor pro zpracování formulářů: po uložení `POST` požadavku server přesměruje prohlížeč (`header(\'Location: ...\')`) na `GET` stránku, aby obnovení (`F5`) neodeslalo formulář znovu.',
      link: '#php/xss-a-presmerovani'
    },
    {
      id: 'primarni-klic',
      term: 'Primární klíč (PK)',
      full: 'Primary Key',
      category: 'Databáze',
      desc: 'Sloupec (obvykle `id`), který jednoznačně identifikuje každý řádek v tabulce. Musí být unikátní a nesmí být `NULL`.',
      link: '#sql/integritni-omezeni'
    },
    {
      id: 'python',
      term: 'Python',
      category: 'Programování',
      desc: 'Univerzální interpretovaný jazyk s čistou syntaxí řízenou odsazením, vhodný pro skripty, zpracování dat (CSV/JSON), SQLite i web.',
      link: '#python'
    },

    // R
    {
      id: 'rdbms',
      term: 'RDBMS',
      full: 'Relational Database Management System',
      category: 'Databáze',
      desc: 'Systém řízení relačních databází, který ukládá data do propojených tabulek (např. MySQL, MariaDB, SQLite, PostgreSQL).'
    },
    {
      id: 'readme',
      term: 'README.md',
      category: 'Nástroje',
      desc: 'Úvodní dokumentační soubor projektu v Markdownu – popisuje účel aplikace, požadavky, postup spuštění a strukturu souborů.',
      link: '#markdown'
    },
    {
      id: 'refactoring',
      term: 'Refaktoring',
      category: 'Nástroje',
      desc: 'Úprava vnitřní struktury kódu za účelem zlepšení čitelnosti a udržovatelnosti bez změny jeho vnějšího chování.'
    },
    {
      id: 'relace',
      term: 'Relace (1:1, 1:N, M:N)',
      category: 'Databáze',
      desc: 'Vztah mezi dvěma tabulkami: **1:N** (jeden uživatel má více objednávek – cizí klíč na straně N), **M:N** (vyžaduje spojovací mezitabulku).'
    },
    {
      id: 'responzivni-design',
      term: 'Responzivní design',
      full: 'Responsive Web Design (RWD)',
      category: 'Web',
      desc: 'Návrh webu, který se plynule přizpůsobí velikosti obrazovky (mobil, tablet, monitor) pomocí viewportu, Flexboxu, Gridu a `@media` dotazů.',
      link: '#css/responzivita-media'
    },
    {
      id: 'rest',
      term: 'REST API',
      full: 'Representational State Transfer',
      category: 'Web',
      desc: 'Styl návrhu webových API využívající standardní HTTP metody (`GET`, `POST`, `PUT`, `DELETE`) nad adresami zdrojů a formát JSON.'
    },

    // S
    {
      id: 'sanitizace-validace',
      term: 'Sanitizace vs. Validace',
      category: 'Bezpečnost',
      desc: '**Validace** ověřuje, zda vstup splňuje pravidla (např. platný e-mail, číslo v rozsahu). **Sanitizace** vstup čistí nebo ošetřuje od nebezpečných znaků (`trim`, `htmlspecialchars`).'
    },
    {
      id: 'semanticke-html',
      term: 'Sémantické HTML',
      category: 'Web',
      desc: 'Používání značek podle jejich významu (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) místo samých `<div>` – pomáhá SEO i přístupnosti.',
      link: '#html/semanticke-znacky'
    },
    {
      id: 'seo',
      term: 'SEO',
      full: 'Search Engine Optimization',
      category: 'Web',
      desc: 'Optimalizace webu pro vyhledávače (správné nadpisy `<h1>`–`<h3>`, sémantické HTML, popisné `<title>`, atributy `alt` u obrázků, rychlost a responzivita).'
    },
    {
      id: 'session',
      term: 'Session (relace)',
      category: 'Web',
      desc: 'Mechanismus pro ukládání dat o konkrétním uživateli na straně serveru mezi jednotlivými načteními stránky (např. stav přihlášení v `$_SESSION`).',
      link: '#php/superglobalni-pole'
    },
    {
      id: 'solid',
      term: 'SOLID / SRP',
      full: 'Single Responsibility Principle aj.',
      category: 'Programování',
      desc: 'Pět zásad dobrého návrhu v OOP. Nejdůležitější v praxi je **SRP** (zásada jedné odpovědnosti) – každá třída nebo modul má řešit jeden jasný úkol.',
      link: '#oop/dobre-praktiky-oop'
    },
    {
      id: 'sql',
      term: 'SQL',
      full: 'Structured Query Language',
      category: 'Databáze',
      desc: 'Standardizovaný dotazovací jazyk pro vytváření tabulek a práci s daty v relačních databázích.',
      link: '#sql'
    },
    {
      id: 'sql-injection',
      term: 'SQL Injection',
      category: 'Bezpečnost',
      desc: 'Závažná bezpečnostní zranitelnost, kdy útočník přes nezabezpečený vstup vloží vlastní SQL kód. Řešením jsou vždy *prepared statements*.',
      link: '#sql/caste-chyby-sql'
    },
    {
      id: 'sqlite',
      term: 'SQLite',
      category: 'Databáze',
      desc: 'Lehká relační databáze uložená v jediném lokálním souboru (`.db`) bez nutnosti běžícího databázového serveru – v Pythonu vestavěná (`sqlite3`).',
      link: '#python/sqlite3-databaze'
    },
    {
      id: 'svg',
      term: 'SVG',
      full: 'Scalable Vector Graphics',
      category: 'Web',
      desc: 'XML formát pro vektorovou grafiku (ikony, loga, schémata), která zůstává dokonale ostrá při jakémkoliv zvětšení a lze ji stylovat přes CSS.',
      link: '#svg'
    },
    {
      id: 'syntax-vs-runtime',
      term: 'Syntax Error vs. Runtime Error',
      category: 'Programování',
      desc: '**Syntax Error** je chyba v zápisu jazyka (chybějící závorka, středník) – program se ani nespustí. **Runtime Error** nastane až za běhu (dělení nulou, chybějící soubor).'
    },

    // T
    {
      id: 'traceback',
      term: 'Traceback / Stack Trace',
      category: 'Nástroje',
      desc: 'Chybový výpis zobrazující posloupnost volání funkcí, která vedla k pádu programu, včetně názvu souboru a přesného čísla řádku.',
      link: '#python/traceback-chyby-py'
    },

    // U
    {
      id: 'ui-ux',
      term: 'UI vs. UX',
      full: 'User Interface / User Experience',
      category: 'Web',
      desc: '**UI** je vizuální rozhraní, na které uživatel kouká (tlačítka, barvy, formuláře). **UX** je celkový pocit a snadnost používání aplikace.'
    },
    {
      id: 'url',
      term: 'URL',
      full: 'Uniform Resource Locator',
      category: 'Sítě',
      desc: 'Přesná webová adresa zdroje skládající se z protokolu, domény, cesty a volitelných parametrů: `https://domena.cz:443/detail.php?id=5#uvod`.'
    },
    {
      id: 'utf8',
      term: 'UTF-8',
      full: 'Unicode Transformation Format – 8-bit',
      category: 'Web',
      desc: 'Standardní znakové kódování pro web, soubory i databáze (`utf8mb4`), které bez problémů podporuje českou diakritiku i emoji.'
    },

    // V
    {
      id: 'viewport',
      term: 'Viewport',
      category: 'Web',
      desc: 'Viditelná plocha okna prohlížeče. Meta tag `<meta name="viewport" content="width=device-width, initial-scale=1.0">` je nezbytný pro responzivní web.',
      link: '#html/kostra-dokumentu'
    },
    {
      id: 'vyjimka',
      term: 'Výjimka (Exception)',
      category: 'Programování',
      desc: 'Chybový stav vzniklý za běhu programu (např. neplatný vstup nebo výpadek DB), který lze zachytit a bezpečně ošetřit blokem `try / catch` (`try / except`).',
      link: '#python/vyjimky-try-except'
    },

    // W
    {
      id: 'w3c',
      term: 'W3C',
      full: 'World Wide Web Consortium',
      category: 'Web',
      desc: 'Mezinárodní organizace, která vytváří a spravuje otevřené webové standardy (HTML, CSS, přístupnost WCAG).'
    },
    {
      id: 'wcag',
      term: 'WCAG',
      full: 'Web Content Accessibility Guidelines',
      category: 'Web',
      desc: 'Standard přístupnosti webu pro uživatele se zrakovým či motorickým omezením (dostatečný kontrast barev, `alt` u obrázků, `<label>` u vstupů, ovládání klávesnicí).'
    },

    // X
    {
      id: 'xml',
      term: 'XML',
      full: 'eXtensible Markup Language',
      category: 'Web',
      desc: 'Značkovací jazyk s vlastními párovými tagy pro přenos strukturovaných dat (podobně jako JSON, ale upovídanější).'
    },
    {
      id: 'xss',
      term: 'XSS',
      full: 'Cross-Site Scripting',
      category: 'Bezpečnost',
      desc: 'Útok, kdy útočník podstrčí do webové stránky vlastní JavaScript přes neošetřený vstup. Obrana: `htmlspecialchars()` v PHP a `textContent` v JS.',
      link: '#php/xss-a-presmerovani'
    },

    // Z
    {
      id: 'zapouzdreni',
      term: 'Zapouzdření',
      full: 'Encapsulation',
      category: 'Programování',
      desc: 'Skrytí vnitřních dat objektu (`private` / `#`) a poskytování kontrolovaného přístupu přes gettery a settery s validací.',
      link: '#oop/zapouzdreni-gettery-settery'
    }
  ]
};
