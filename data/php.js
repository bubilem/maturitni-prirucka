window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.php = {
  id: 'php',
  name: 'PHP',
  badge: 'PHP 8',
  order: 4,
  color: '#7c3aed',
  shortDesc: 'Serverové skriptování, formuláře, PDO dotazy do MySQL, session a bezpečnost.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'charakteristika-spousteni-php',
          title: 'Charakteristika jazyka a spouštění skriptů (web i CLI)',
          summary: 'PHP běží na serveru uvnitř <?php ?>, lze ho spustit i přímo z terminálu.',
          keywords: ['php', 'cli', 'server', 'spusteni', 'localhost', 'tagy', 'charakteristika', 'apache', 'terminal'],
          explanation: 'PHP kód se vykonává na straně serveru uvnitř značek `<?php ... ?>` – prohlížeč už dostane jen hotový HTML výstup. Příkazy končí středníkem `;`. Skript lze spustit i přímo z příkazové řádky (CLI).',
          code: `# Ověření verze PHP
php -v

# Přímé spuštění PHP skriptu z příkazové řádky (CLI)
php skript.php

# Spuštění lokálního webového serveru z aktuální složky
php -S localhost:8000`,
          lang: 'bash',
          tip: 'V souboru, který obsahuje pouze čisté PHP (bez HTML), vynechejte uzavírací tag `?>` – předejdete nechtěným mezerám před `header()`.'
        },
        {
          id: 'promenne-typy-php',
          title: 'Proměnné a základní datové typy',
          summary: 'Zápis proměnných se znakem $, dynamické typy a operátor ?? (null coalescing).',
          keywords: ['promenna', 'datove typy', 'int', 'float', 'string', 'bool', 'null', 'null coalescing', 'var_dump'],
          explanation: 'Každá proměnná v PHP začíná znakem `$`. Operátor `??` vrátí výchozí hodnotu, pokud proměnná nebo klíč v poli neexistuje či je `null`.',
          code: `<?php
$jmeno = 'Petr';         // string
$pocet = 3;              // int
$cena = 49.50;           // float
$aktivni = true;         // bool
$poznamka = null;        // null

$stranka = (int) ($_GET['stranka'] ?? 1);`,
          lang: 'php'
        },
        {
          id: 'prace-s-cisly-php',
          title: 'Práce s čísly (aritmetika a formátování)',
          summary: 'Základní výpočty, celočíselné dělení, zaokrouhlování a formátování ceny.',
          keywords: ['cisla', 'aritmetika', 'round', 'floor', 'ceil', 'intdiv', 'number_format', 'modulo', 'random_int'],
          explanation: 'Pro zaokrouhlení použijte `round()`, pro čitelný výpis cen v češtině `number_format()`. Náhodné celé číslo generujte pomocí `random_int()`.',
          code: `<?php
$a = 10;
$b = 3;

echo $a + $b;                 // 13
echo $a % $b;                 // 1 (zbytek po dělení)
echo intdiv($a, $b);          // 3 (celočíselné dělení)
echo round($a / $b, 2);       // 3.33
echo number_format(1290.5, 2, ',', ' ') . ' Kč'; // 1 290,50 Kč
$hod = random_int(1, 6);`,
          lang: 'php'
        },
        {
          id: 'prace-s-texty-php',
          title: 'Práce s texty (řetězci)',
          summary: 'Spojování tečkou, vkládání proměnných a běžné funkce pro český text (mb_*).',
          keywords: ['string', 'text', 'retezec', 'tecka', 'trim', 'mb_strlen', 'explode', 'implode', 'str_contains', 'str_replace'],
          explanation: 'Řetězce se v PHP spojují tečkou (`.`). V dvojitých uvozovkách `"..."` se proměnné vyhodnotí, v jednoduchých `\'...\'` se vypíší doslova. Pro českou diakritiku používejte funkce s prefixem `mb_`.',
          code: `<?php
$jmeno = trim('  Jana Nováková  ');
echo "Ahoj $jmeno!" . ' (' . mb_strlen($jmeno) . ' znaků)';

$obsahuje = str_contains($jmeno, 'Nov');        // true (PHP 8+)
$oprava = str_replace('Jana', 'Petra', $jmeno); // "Petra Nováková"
$casti = explode(' ', $jmeno);                  // ['Jana', 'Nováková']
$spojeno = implode(', ', $casti);               // "Jana, Nováková"`,
          lang: 'php'
        },
        {
          id: 'vstup-vystup-php',
          title: 'Vstup a výstup (echo, $_GET, $_POST)',
          summary: 'Čtení uživatelského vstupu z URL či formuláře a bezpečný výpis do HTML.',
          keywords: ['vstup', 'vystup', 'echo', 'get', 'post', 'htmlspecialchars', 'formular'],
          explanation: 'Výstup do HTML zajišťuje `echo`. Data od uživatele přicházejí přes `$_GET` (parametry v URL) nebo `$_POST` (odeslaný formulář) a při výpisu do HTML je vždy ošetřete pomocí `htmlspecialchars()`.',
          code: `<?php
// Čtení vstupu z URL (?hledat=kniha) nebo formuláře
$hledat = trim($_GET['hledat'] ?? '');

// Bezpečný výstup do HTML
if ($hledat !== '') {
  echo '<p>Hledaný výraz: ' . htmlspecialchars($hledat, ENT_QUOTES, 'UTF-8') . '</p>';
}`,
          lang: 'php'
        },
        {
          id: 'podminky-php',
          title: 'Podmínky (if / elseif / else, switch, ===, ?:)',
          summary: 'Větvení programu, přísné porovnání, switch/case a logické operátory.',
          keywords: ['if', 'elseif', 'else', 'switch', 'case', 'default', 'break', 'podminka', 'porovnani', 'ternarni', 'logicke operatory'],
          explanation: 'Pro porovnání používejte přísné `===` a `!==` (hodnota i typ). Logické operátory jsou `&&` (a zároveň), `||` (nebo) a `!` (negace). Pro více pevných hodnot jedné proměnné se hodí `switch`.',
          code: `<?php
$body = 82;

if ($body >= 90) {
  $znamka = 1;
} elseif ($body >= 75) {
  $znamka = 2;
} else {
  $znamka = 3;
}

// Větvení switch pro pevné hodnoty
$akce = 'upravit';
switch ($akce) {
  case 'pridat':
    echo 'Nový záznam';
    break;
  case 'upravit':
    echo 'Úprava záznamu';
    break;
  default:
    echo 'Neznámá akce';
}

// Ternární operátor
$stav = ($body >= 60) ? 'splněno' : 'nesplněno';`,
          lang: 'php',
          warning: 'Nezapomeňte na `break;` na konci každé větve `case`, jinak PHP provede i následující větev.'
        },
        {
          id: 'cykly-php',
          title: 'Cykly (for, foreach, while)',
          summary: 'Opakování s počítadlem, průchod polem a cyklus s podmínkou.',
          keywords: ['for', 'foreach', 'while', 'break', 'continue', 'cyklus', 'iterace'],
          explanation: 'Pro procházení polí (včetně výsledků z databáze `fetchAll()`) používejte `foreach`. Cykly lze přerušit přes `break` nebo přeskočit iteraci přes `continue`.',
          code: `<?php
// Klasický for
for ($i = 1; $i <= 3; $i++) {
  echo "Krok $i\n";
}

// Průchod polem (foreach)
foreach (['HTML', 'CSS', 'PHP'] as $jazyk) {
  echo "$jazyk\n";
}

// Průchod asociativním polem (klíč => hodnota)
foreach (['jmeno' => 'Jana', 'role' => 'student'] as $klic => $hodnota) {
  echo "$klic: $hodnota\n";
}`,
          lang: 'php'
        },
        {
          id: 'pole-php',
          title: 'Pole (indexované i asociativní)',
          summary: 'Seznamy hodnot i slovníky klíč => hodnota, přidání prvku a zjištění délky.',
          keywords: ['array', 'pole', 'asociativni', 'count', 'in_array', 'array_push', 'seznam'],
          explanation: 'V PHP slouží jeden typ `array` jak pro běžný seznam (indexy `0, 1, 2…`), tak pro slovník (`klíč => hodnota`). Nový prvek přidáte snadno zápisem `$pole[] = ...`.',
          code: `<?php
$jazyky = ['HTML', 'CSS'];
$jazyky[] = 'PHP';                    // přidá na konec
echo count($jazyky);                  // 3
$maPhp = in_array('PHP', $jazyky, true); // true

$uzivatel = [
  'jmeno' => 'Jana',
  'vek'   => 19
];
echo $uzivatel['jmeno'];              // "Jana"`,
          lang: 'php'
        },
        {
          id: 'funkce-require-php',
          title: 'Funkce a připojení souborů (function, require_once)',
          summary: 'Vlastní funkce s typy parametrů a načítání sdílených skriptů (např. db.php).',
          keywords: ['function', 'return', 'require_once', 'include', 'funkce', 'parametr', 'typ'],
          explanation: '`require_once` připojí soubor právě jednou a při jeho nenalezení okamžitě zastaví skript chybou (bezpečnější než `include`).',
          code: `<?php
require_once __DIR__ . '/db.php';

function spocitejDph(float $cena, float $sazba = 0.21): float {
  return round($cena * (1 + $sazba), 2);
}

echo spocitejDph(100); // 121`,
          lang: 'php'
        },
        {
          id: 'soubory-json-php',
          title: 'Práce se soubory a JSON',
          summary: 'Rychlé načtení a uložení textového nebo JSON souboru.',
          keywords: ['file_get_contents', 'file_put_contents', 'json_encode', 'json_decode', 'file_exists', 'soubor', 'json'],
          explanation: 'Parametr `true` v `json_decode($json, true)` převede JSON na asociativní pole. Příznak `JSON_UNESCAPED_UNICODE` zachová v souboru čitelnou českou diakritiku.',
          code: `<?php
$cesta = __DIR__ . '/data.json';

// Uložení pole do JSON souboru
$polozky = [['nazev' => 'Kniha', 'cena' => 290]];
file_put_contents(
  $cesta,
  json_encode($polozky, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

// Bezpečné načtení zpět do pole
$nacteno = file_exists($cesta)
  ? json_decode(file_get_contents($cesta), true)
  : [];`,
          lang: 'php'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'superglobalni-pole',
          title: 'Formuláře, $_SERVER a práce se $_SESSION',
          summary: 'Rozlišení metody POST/GET a ukládání stavu uživatele mezi stránkami.',
          keywords: ['get', 'post', 'session', 'session_start', 'server', 'request_method', 'formular'],
          explanation: 'Pro práci se `$_SESSION` musí být na úplném začátku skriptu (před jakýmkoliv HTML výstupem) zavoláno `session_start()`.',
          code: `<?php
session_start();

$id = (int) ($_GET['id'] ?? 0);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $email = trim($_POST['email'] ?? '');
  $_SESSION['posledni_email'] = $email;
}`,
          lang: 'php'
        },
        {
          id: 'xss-a-presmerovani',
          title: 'Ochrana proti XSS (htmlspecialchars) a přesměrování',
          summary: 'Pomocná funkce pro bezpečný výpis do HTML a přesměrování po POST požadavku.',
          keywords: ['htmlspecialchars', 'xss', 'header', 'location', 'exit', 'presmerovani', 'sanitizace'],
          explanation: 'Každý text pocházející od uživatele nebo z databáze před vypsáním do HTML ošetřete pomocí `htmlspecialchars()`. Po `header(\'Location: ...\')` vždy volejte `exit`.',
          code: `<?php
function e(string $text): string {
  return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

// Bezpečný výpis do HTML
echo '<p>' . e($uzivatel['jmeno']) . '</p>';

// Přesměrování po zpracování POST formuláře (vzor PRG)
header('Location: seznam.php');
exit;`,
          lang: 'php',
          warning: 'Funkce `header()` selže, pokud skript před jejím zavoláním už vypsal jakýkoliv text nebo i jen prázdný řádek před `<?php`.'
        },
        {
          id: 'pdo-pripojeni',
          title: 'PDO – bezpečné připojení k MySQL',
          summary: 'Vytvoření připojení přes PDO se správným kódováním UTF-8 a výjimkami.',
          keywords: ['pdo', 'mysql', 'dsn', 'pripojeni', 'databaze', 'try', 'catch', 'attr_errmode'],
          explanation: 'Zapnutí `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION` zajistí, že každá chyba v SQL vyhodí srozumitelnou výjimku místo tichého selhání.',
          code: `<?php
$dsn = 'mysql:host=localhost;dbname=maturita;charset=utf8mb4';

try {
  $pdo = new PDO($dsn, 'root', '', [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
  ]);
} catch (PDOException $e) {
  exit('Chyba připojení k databázi: ' . $e->getMessage());
}`,
          lang: 'php'
        },
        {
          id: 'pdo-dotazy',
          title: 'PDO – parametrizované dotazy (prepare + execute)',
          summary: 'Bezpečné čtení (fetch / fetchAll) i zápis dat (INSERT / UPDATE / DELETE).',
          keywords: ['pdo', 'prepare', 'execute', 'fetch', 'fetchall', 'select', 'insert', 'update', 'delete', 'prepared statements'],
          explanation: 'Místo dosazování proměnných do SQL použijte zástupné znaky (`:nazev` nebo `?`) a hodnoty předejte v poli do `execute()`.',
          code: `<?php
// SELECT jednoho záznamu
$stmt = $pdo->prepare('SELECT id, jmeno FROM uzivatele WHERE id = :id');
$stmt->execute([':id' => $id]);
$uzivatel = $stmt->fetch(); // nebo $stmt->fetchAll() pro více řádků

// INSERT nového záznamu
$stmt = $pdo->prepare('INSERT INTO uzivatele (jmeno, email) VALUES (?, ?)');
$stmt->execute([$jmeno, $email]);`,
          lang: 'php',
          tip: 'Po `INSERT` získáte nově vygenerované ID pomocí `$pdo->lastInsertId()`.'
        },
        {
          id: 'datum-a-cas-php',
          title: 'Práce s datem a časem (date, DateTime)',
          summary: 'Aktuální datum/čas a přeformátování data z databáze do českého formátu.',
          keywords: ['date', 'datetime', 'datum', 'cas', 'format', 'strtotime', 'formatovani'],
          explanation: 'Funkce `date()` formátuje aktuální čas. Pro převod data načteného z MySQL (`YYYY-MM-DD`) do českého zápisu (`d. m. Y`) použijte objekt `DateTime`.',
          code: `<?php
// Aktuální datum a čas
echo date('d. m. Y H:i');           // např. 05. 12. 2026 13:30
echo date('Y-m-d');                 // formát pro SQL a <input type="date">

// Přeformátování data z databáze
$dt = new DateTime('2026-05-18');
echo $dt->format('j. n. Y');        // 18. 5. 2026`,
          lang: 'php'
        },
        {
          id: 'hesla-hash',
          title: 'Bezpečné hashování a ověření hesla',
          summary: 'Ukládání hesel pomocí password_hash() a kontrola přes password_verify().',
          keywords: ['password_hash', 'password_verify', 'heslo', 'autentizace', 'prihlaseni', 'bezpecnost'],
          explanation: 'Hesla se do databáze nikdy neukládají v čitelné podobě ani přes `md5`/`sha1`. `password_hash()` automaticky přidává náhodnou sůl.',
          code: `<?php
// Při registraci (sloupec v DB musí mít alespoň VARCHAR(255))
$hash = password_hash($hesloZFormulare, PASSWORD_DEFAULT);

// Při přihlášení (porovnání zadaného hesla s hashem z DB)
if (password_verify($hesloZFormulare, $uzivatel['heslo_hash'])) {
  // Heslo souhlasí
}`,
          lang: 'php'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'ladeni-php',
          title: 'Zapnutí výpisu chyb a ladění (var_dump)',
          summary: 'Jak zobrazit chyby místo bílé obrazovky a prohlédnout obsah proměnných.',
          keywords: ['error_reporting', 'display_errors', 'var_dump', 'ladeni', 'bila stranka', 'chyby'],
          explanation: 'Pokud PHP zobrazí jen prázdnou bílou stránku (HTTP 500), zapněte na začátku souboru zobrazování chyb.',
          code: `<?php
ini_set('display_errors', '1');
error_reporting(E_ALL);

// Přehledný výpis obsahu pole nebo proměnné
echo '<pre>';
var_dump($_POST);
echo '</pre>';`,
          lang: 'php'
        },
        {
          id: 'isset-empty-null-php',
          title: 'Tahák: Rozdíl isset() vs. empty() vs. ??',
          summary: 'Jak bezpečně kontrolovat existenci a vyplnění hodnot z formuláře.',
          keywords: ['isset', 'empty', 'null coalescing', 'prazdne', 'kontrola', 'tahak', 'nula'],
          explanation: 'Pozor na chování `empty()` u čísla `0` a textu `"0"` – v obou případech vrací `true`, což může nechtěně odmítnout platný vstup.',
          table: {
            headers: ['Hodnota `$x`', '`isset($x)`', '`empty($x)`', '`$x ?? \'výchozí\'`'],
            rows: [
              ['neexistuje / `null`', '`false`', '`true`', '`\'výchozí\'`'],
              ['`\'\'` (prázdný text)', '`true`', '`true`', '`\'\'`'],
              ['`0` nebo `\'0\'`', '`true`', '`true` *(pozor!)*', '`0` / `\'0\'`'],
              ['`\'text\'` nebo `42`', '`true`', '`false`', '`\'text\'` / `42`']
            ]
          },
          tip: 'Pro text z formuláře nejčastěji stačí: `$hodnota = trim($_POST[\'pole\'] ?? \'\');` a poté kontrola `if ($hodnota === \'\')`.'
        },
        {
          id: 'bezpecnostni-checklist-php',
          title: 'Tahák: Bezpečnostní checklist v PHP',
          summary: 'Pět zásad, které v každé PHP aplikaci zkontrolovat před odevzdáním.',
          keywords: ['tahak', 'bezpecnost', 'checklist', 'xss', 'sql injection', 'session', 'exit'],
          explanation: 'Dodržení těchto pěti pravidel pokryje drtivou většinu bezpečnostních a funkčních chyb v PHP aplikacích.',
          table: {
            headers: ['Oblast', 'Správná praxe'],
            rows: [
              ['SQL dotazy', 'Vždy `prepare()` + `execute()`, nikdy `"... $promenna ..."`'],
              ['Výpis do HTML', 'Vždy `htmlspecialchars($text, ENT_QUOTES, \'UTF-8\')`'],
              ['Hesla', 'Vždy `password_hash()` + `password_verify()`, sloupec `VARCHAR(255)`'],
              ['Přesměrování', 'Za každým `header(\'Location: ...\')` napsat `exit;`'],
              ['Session', 'Volat `session_start()` úplně nahoře před jakýmkoliv HTML výstupem']
            ]
          }
        }
      ]
    }
  ]
};
