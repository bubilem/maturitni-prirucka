window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.sql = {
  id: 'sql',
  name: 'SQL',
  badge: 'SQL',
  order: 6,
  color: '#0284c7',
  shortDesc: 'Tvorba tabulek, cizí klíče, dotazy SELECT, agregace a spojování tabulek (MySQL / SQLite).',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'ddl-dml',
          title: 'Rozdělení SQL příkazů (DDL vs. DML)',
          summary: 'Rozdíl mezi příkazy pro strukturu databáze (DDL) a práci se samotnými daty (DML).',
          keywords: ['ddl', 'dml', 'create', 'alter', 'drop', 'select', 'insert', 'update', 'delete', 'rozdeleni'],
          explanation: 'Příkazy **DDL** (Data Definition Language: `CREATE`, `ALTER`, `DROP`) definují a mění strukturu tabulek. Příkazy **DML** (Data Manipulation Language: `SELECT`, `INSERT`, `UPDATE`, `DELETE`) pracují s řádky dat uvnitř tabulek.',
          code: `-- DDL: práce se strukturou tabulky
CREATE TABLE priklad (id INT PRIMARY KEY, nazev VARCHAR(100));

-- DML: práce s daty v tabulce
INSERT INTO priklad (id, nazev) VALUES (1, 'Ukázka');
SELECT id, nazev FROM priklad;`,
          lang: 'sql'
        },
        {
          id: 'datove-typy',
          title: 'Datové typy v SQL (čísla, texty, datum, ENUM/SET)',
          summary: 'Přehled celočíselných, desetinných, textových, časových i výčtových datových typů.',
          keywords: ['datove typy', 'tinyint', 'smallint', 'int', 'bigint', 'decimal', 'numeric', 'float', 'double', 'char', 'varchar', 'text', 'date', 'time', 'datetime', 'timestamp', 'enum', 'set', 'boolean', 'mysql', 'sqlite'],
          explanation: 'Správný datový typ šetří místo a hlídá platnost uložených hodnot. Níže jsou standardní typy pro **MySQL** (v SQLite se ukládají zjednodušeně jako `INTEGER`, `REAL` nebo `TEXT`).',
          code: `CREATE TABLE produkty (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  kod CHAR(6) NOT NULL,
  nazev VARCHAR(120) NOT NULL,
  popis TEXT,
  cena DECIMAL(10, 2) NOT NULL,
  skladem SMALLINT UNSIGNED DEFAULT 0,
  stav ENUM('aktivni', 'archiv') DEFAULT 'aktivni',
  stitky SET('novinka', 'akce', 'doporuceno'),
  vytvoreno TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
          lang: 'sql',
          table: {
            headers: ['Skupina', 'Datový typ', 'Rozsah / Použití'],
            rows: [
              ['Celá čísla', '`TINYINT` (1 B)', '`-128` až `127` (s `UNSIGNED` `0–255`), též `BOOLEAN` (`0`/`1`)'],
              ['Celá čísla', '`SMALLINT` (2 B)', '`-32 768` až `32 767` (s `UNSIGNED` do `65 535`)'],
              ['Celá čísla', '`INT` / `INTEGER` (4 B)', 'Do ±2,1 miliardy – běžná ID, počty, roky'],
              ['Celá čísla', '`BIGINT` (8 B)', 'Velmi velká celá čísla'],
              ['Desetinná', '`DECIMAL(p, s)` / `NUMERIC`', 'Přesná čísla (`p` cifer celkem, `s` za čárkou) – **vždy pro ceny a peníze**'],
              ['Desetinná', '`FLOAT` / `DOUBLE`', 'Přibližná desetinná čísla (vědecké výpočty, měření)'],
              ['Text', '`CHAR(n)`', 'Pevná délka `n` znaků (kódy, PSČ, zkratky států `CZ`)'],
              ['Text', '`VARCHAR(n)`', 'Proměnlivá délka do `n` znaků (jména, e-maily, názvy)'],
              ['Text', '`TEXT`', 'Dlouhý text bez nutnosti uvádět délku (popisy, články)'],
              ['Datum a čas', '`DATE` / `TIME`', 'Pouze datum (`YYYY-MM-DD`) / pouze čas (`HH:MM:SS`)'],
              ['Datum a čas', '`DATETIME`', 'Datum a čas (`YYYY-MM-DD HH:MM:SS`), bez vazby na časové pásmo'],
              ['Datum a čas', '`TIMESTAMP`', 'Časové razítko (uloženo v UTC, ideální pro `vytvoreno`/`upraveno`)'],
              ['Výčty', '`ENUM(\'a\', \'b\')`', 'Právě jedna povolená hodnota z pevného seznamu'],
              ['Výčty', '`SET(\'a\', \'b\')`', 'Žádná, jedna nebo více hodnot z pevného seznamu současně']
            ]
          },
          tip: 'Pro peněžní částky používejte v MySQL vždy `DECIMAL(10, 2)` místo `FLOAT`, vyhnete se chybám zaokrouhlování.'
        },
        {
          id: 'integritni-omezeni',
          title: 'Modifikátory a integritní omezení (NOT NULL, UNSIGNED, UNIQUE…)',
          summary: 'Pravidla na úrovni sloupců, kterými databáze sama hlídá správnost dat.',
          keywords: ['null', 'not null', 'unsigned', 'unique', 'auto_increment', 'autoincrement', 'default', 'primary key', 'foreign key', 'check', 'integritni omezeni', 'modifikatory'],
          explanation: 'Integritní omezení zajišťují, že se do tabulky nedostanou neplatná nebo neúplná data (prázdná povinná pole, duplicitní e-maily, záporná cena apod.).',
          code: `CREATE TABLE uzivatele (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(120) NOT NULL UNIQUE,
  vek TINYINT UNSIGNED NULL CHECK (vek >= 0),
  aktivni TINYINT(1) NOT NULL DEFAULT 1,
  vytvoreno DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);`,
          lang: 'sql',
          table: {
            headers: ['Modifikátor / Omezení', 'Význam'],
            rows: [
              ['`NULL` / `NOT NULL`', 'Povoluje (`NULL`, výchozí) nebo zakazuje (`NOT NULL`) prázdnou hodnotu'],
              ['`UNSIGNED`', 'Jen nezáporná čísla (`>= 0`) – u číselných typů zdvojnásobí horní limit'],
              ['`PRIMARY KEY`', 'Primární klíč – jednoznačně identifikuje řádek (automaticky `NOT NULL` + `UNIQUE`)'],
              ['`AUTO_INCREMENT`', 'Automaticky zvyšuje číslo o 1 při každém `INSERT` (v SQLite `AUTOINCREMENT`)'],
              ['`UNIQUE`', 'Hodnota ve sloupci se nesmí v tabulce opakovat (např. `email`, `login`)'],
              ['`DEFAULT hodnota`', 'Výchozí hodnota, pokud sloupec při `INSERT` nevyplníte (např. `DEFAULT 0`, `CURRENT_TIMESTAMP`)'],
              ['`CHECK (podmínka)`', 'Ověří vlastní pravidlo při zápisu (např. `CHECK (cena >= 0)`)'],
              ['`FOREIGN KEY`', 'Cizí klíč odkazující na `PRIMARY KEY` v jiné tabulce']
            ]
          },
          tip: 'Modifikátor `UNSIGNED` se píše hned za datový typ (`INT UNSIGNED`), ještě před `AUTO_INCREMENT` a `NOT NULL`.'
        },
        {
          id: 'create-alter-drop',
          title: 'Vytvoření a úprava tabulky (CREATE, ALTER, DROP)',
          summary: 'Definice sloupců, primárního klíče a omezení integrity dat.',
          keywords: ['create table', 'primary key', 'auto_increment', 'autoincrement', 'not null', 'unique', 'default', 'alter table', 'drop table', 'vytvoreni tabulky'],
          explanation: 'Každá tabulka by měla mít primární klíč (`PRIMARY KEY`) s automatickým číslováním. Omezení `NOT NULL` zakazuje prázdnou hodnotu a `UNIQUE` zaručí jedinečnost.',
          code: `-- Vytvoření tabulky (MySQL)
CREATE TABLE uzivatele (
  id INT AUTO_INCREMENT PRIMARY KEY,
  jmeno VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  aktivni BOOLEAN DEFAULT 1
);

-- Přidání sloupce do existující tabulky
ALTER TABLE uzivatele ADD COLUMN telefon VARCHAR(20);

-- Bezpečné smazání tabulky (neselže, pokud neexistuje)
DROP TABLE IF EXISTS docasna_tabulka;`,
          lang: 'sql',
          tip: 'V SQLite se místo `INT AUTO_INCREMENT PRIMARY KEY` píše `INTEGER PRIMARY KEY AUTOINCREMENT`.'
        },
        {
          id: 'cizi-klice',
          title: 'Cizí klíče a vazby (FOREIGN KEY)',
          summary: 'Propojení dvou tabulek a zachování referenční integrity.',
          keywords: ['foreign key', 'references', 'cizi klic', 'vazba', 'relace', 'on delete', 'cascade', 'propojeni'],
          explanation: 'Cizí klíč (`FOREIGN KEY`) odkazuje na primární klíč jiné tabulky. Databáze díky němu nepovolí vložit záznam s neexistujícím ID nadřazené tabulky.',
          code: `CREATE TABLE objednavky (
  id INT AUTO_INCREMENT PRIMARY KEY,
  uzivatel_id INT NOT NULL,
  castka DECIMAL(10, 2) NOT NULL,
  vytvoreno DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uzivatel_id) REFERENCES uzivatele(id)
    ON DELETE CASCADE
);`,
          lang: 'sql',
          tip: '`ON DELETE CASCADE` automaticky smaže podřízené záznamy při smazání rodiče. Chcete-li smazání rodiče raději zakázat, použijte `ON DELETE RESTRICT`.',
          warning: 'Datový typ cizího klíče (`uzivatel_id`) se musí přesně shodovat s typem primárního klíče (`uzivatele.id`).'
        },
        {
          id: 'insert-update-delete',
          title: 'Vkládání, úprava a mazání dat (INSERT, UPDATE, DELETE)',
          summary: 'Základní operace pro zápis, změnu a odstranění řádků v tabulce.',
          keywords: ['insert', 'insert into', 'values', 'update', 'set', 'delete', 'vlozeni', 'uprava', 'smazani', 'zmena dat'],
          explanation: 'Sloupec s `AUTO_INCREMENT` se při `INSERT` neuvádí – databáze ho doplní sama. U `UPDATE` a `DELETE` vždy určete podmínku `WHERE`.',
          code: `-- Vložení nového řádku
INSERT INTO uzivatele (jmeno, email)
VALUES ('Jana Nováková', 'jana@example.cz');

-- Úprava existujícího řádku podle ID
UPDATE uzivatele
SET jmeno = 'Jana Svobodová', aktivni = 1
WHERE id = 1;

-- Smazání konkrétního řádku
DELETE FROM uzivatele
WHERE id = 1;`,
          lang: 'sql',
          warning: '`UPDATE` nebo `DELETE` bez klauzule `WHERE` upraví nebo nenávratně smaže VŠECHNY řádky v tabulce!'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'select-zaklad',
          title: 'Výběr, filtrování a řazení (SELECT, WHERE, ORDER BY, LIMIT)',
          summary: 'Načtení vybraných sloupců, filtrování podmínkou a omezení počtu výsledků.',
          keywords: ['select', 'from', 'where', 'order by', 'asc', 'desc', 'limit', 'distinct', 'vyber', 'filtr', 'razeni', 'dotaz'],
          explanation: 'Vyjmenujte jen sloupce, které skutečně potřebujete. Řazení je vzestupné (`ASC`, výchozí) nebo sestupné (`DESC`). `DISTINCT` odstraní duplicitní hodnoty.',
          code: `SELECT id, nazev, cena
FROM polozky
WHERE skladem > 0 AND cena <= 500
ORDER BY cena ASC
LIMIT 5;

-- Pouze unikátní kategorie
SELECT DISTINCT kategorie FROM polozky;`,
          lang: 'sql',
          output: `id | nazev          | cena
---+----------------+-------
 4 | Sešit A4       |  35.00
 2 | Propiska modrá |  49.00`,
          tip: 'Pro kombinování podmínek s `AND` a `OR` používejte závorky, např. `WHERE skladem > 0 AND (kategorie = \'A\' OR kategorie = \'B\')`.'
        },
        {
          id: 'operatory-vyhledavani',
          title: 'Operátory vyhledávání (LIKE, IN, BETWEEN, IS NULL)',
          summary: 'Čitelnější podmínky pro hledání podřetězců, seznamů hodnot, rozsahů a prázdných polí.',
          keywords: ['like', 'in', 'between', 'is null', 'is not null', 'procento', 'vyhledavani', 'vzor', 'rozsah', 'prazdne'],
          explanation: 'Operátor `LIKE` porovnává text podle vzoru (`%` = libovolný počet znaků, `_` = právě jeden znak). `IN` nahrazuje více podmínek `OR`.',
          code: `-- Text obsahující slovo "SQL"
SELECT nazev FROM polozky WHERE nazev LIKE '%SQL%';

-- Výběr z výčtu hodnot a z rozsahu (včetně krajních hodnot)
SELECT nazev, cena FROM polozky
WHERE kategorie IN ('knihy', 'skripta')
  AND cena BETWEEN 100 AND 400;

-- Řádky bez vyplněného telefonu
SELECT jmeno FROM uzivatele WHERE telefon IS NULL;`,
          lang: 'sql',
          warning: 'Prázdnou hodnotu `NULL` nelze testovat pomocí `= NULL` ani `!= NULL`. Vždy použijte `IS NULL` nebo `IS NOT NULL`.'
        },
        {
          id: 'agregace-group-by',
          title: 'Agregační funkce a seskupování (COUNT, SUM, AVG, GROUP BY, HAVING)',
          summary: 'Výpočet souhrnných hodnot přes celou tabulku nebo po skupinách.',
          keywords: ['count', 'sum', 'avg', 'min', 'max', 'group by', 'having', 'agregace', 'seskupeni', 'soucet', 'prumer', 'pocet'],
          explanation: 'Agregační funkce sloučí více řádků do jedné hodnoty. S `GROUP BY` se výpočet provede zvlášť pro každou skupinu a `HAVING` filtruje až výsledné skupiny.',
          code: `-- Počet položek a průměrná cena podle kategorie
SELECT
  kategorie,
  COUNT(*) AS pocet,
  SUM(skladem) AS celkem_kusu,
  ROUND(AVG(cena), 2) AS prumerna_cena
FROM polozky
GROUP BY kategorie
HAVING COUNT(*) >= 2;`,
          lang: 'sql',
          output: `kategorie | pocet | celkem_kusu | prumerna_cena
----------+-------+-------------+--------------
knihy     |     4 |          28 |        345.00
skripta   |     2 |          15 |        180.00`,
          tip: 'Každý neagregovaný sloupec uvedený v `SELECT` musí být uveden také v `GROUP BY`.'
        },
        {
          id: 'funkce-text-datum',
          title: 'Textové a datumové funkce (CONCAT, LOWER, NOW, YEAR)',
          summary: 'Spojování řetězců, převod velikosti písmen a filtrování podle roku či aktuálního data.',
          keywords: ['concat', 'lower', 'upper', 'now', 'curdate', 'year', 'month', 'datum', 'funkce', 'text'],
          explanation: 'SQL umí texty i data upravovat přímo v dotazu. V MySQL spojíte sloupce přes `CONCAT()`, rok z data vytáhnete funkcí `YEAR()`.',
          code: `-- Spojení jména a příjmení do jednoho sloupce
SELECT CONCAT(jmeno, ' ', prijmeni) AS cele_jmeno, LOWER(email) AS email
FROM uzivatele;

-- Záznamy vytvořené v aktuálním roce (MySQL)
SELECT id, castka, vytvoreno
FROM objednavky
WHERE YEAR(vytvoreno) = YEAR(NOW());`,
          lang: 'sql',
          tip: 'V SQLite se pro spojení řetězců používá operátor `||` (`jmeno || \' \' || prijmeni`) a pro rok `strftime(\'%Y\', vytvoreno)`.'
        },
        {
          id: 'join-tabulek',
          title: 'Spojování tabulek (INNER JOIN, LEFT JOIN)',
          summary: 'Propojení souvisejících dat ze dvou tabulek přes cizí klíč.',
          keywords: ['join', 'inner join', 'left join', 'on', 'alias', 'spojeni tabulek', 'propojeni', 'vazba'],
          explanation: '`INNER JOIN` vrátí pouze řádky, které mají shodu v obou tabulkách. `LEFT JOIN` vrátí všechny řádky z levé tabulky – i ty, které v pravé tabulce žádný záznam nemají (doplní `NULL`).',
          code: `-- INNER JOIN: jen uživatelé, kteří mají objednávku
SELECT u.jmeno, o.castka, o.vytvoreno
FROM uzivatele u
INNER JOIN objednavky o ON o.uzivatel_id = u.id;

-- LEFT JOIN: všichni uživatelé a počet jejich objednávek (i 0)
SELECT u.jmeno, COUNT(o.id) AS pocet_objednavek
FROM uzivatele u
LEFT JOIN objednavky o ON o.uzivatel_id = u.id
GROUP BY u.id, u.jmeno;`,
          lang: 'sql',
          tip: 'Používejte krátké aliasy tabulek (`u`, `o`) a před názvy sloupců pište prefix (`u.id`), vyhnete se chybě `Ambiguous column`.'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'poradi-klauzuli',
          title: 'Tahák: Pevné pořadí klauzulí SELECT a WHERE vs. HAVING',
          summary: 'Přesné pořadí zápisu klauzulí v SQL dotazu a jejich logické vyhodnocení.',
          keywords: ['poradi', 'klauzule', 'where vs having', 'tahak', 'prehled', 'syntaxe select'],
          explanation: 'SQL vyžaduje striktní pořadí zápisu klauzulí. Pokud je prohodíte (např. `LIMIT` před `ORDER BY`), databáze nahlásí syntaktickou chybu.',
          code: `SELECT sloupec, COUNT(*) AS pocet   -- 1. Co vybrat
FROM tabulka_a a                    -- 2. Odkud
LEFT JOIN tabulka_b b ON b.a_id = a.id -- 3. Spojení
WHERE a.aktivni = 1                 -- 4. Filtr řádků (před seskupením)
GROUP BY sloupec                    -- 5. Seskupení
HAVING COUNT(*) > 1                 -- 6. Filtr skupin (po seskupení)
ORDER BY pocet DESC                 -- 7. Seřazení výsledku
LIMIT 10;                           -- 8. Omezení počtu řádků`,
          lang: 'sql',
          table: {
            headers: ['Klauzule', 'Kdy se vyhodnocuje', 'Může obsahovat `COUNT()` / `SUM()`?'],
            rows: [
              ['`WHERE`', 'Před seskupením (`GROUP BY`) – filtruje jednotlivé řádky', 'Ne'],
              ['`HAVING`', 'Po seskupení (`GROUP BY`) – filtruje celé skupiny', 'Ano']
            ]
          }
        },
        {
          id: 'caste-chyby-sql',
          title: 'Časté chyby a bezpečnost v SQL',
          summary: 'Nejčastější zdroje chyb u dotazů a zásady ochrany proti SQL injection.',
          keywords: ['chyby', 'ladeni', 'bezpecnost', 'sql injection', 'prepared statements', 'uvozovky', 'null', 'group by'],
          explanation: 'Při ladění složitějšího dotazu nejprve ověřte samotný `SELECT ... FROM ... JOIN ...` bez `GROUP BY`, a teprve potom přidejte agregace a filtry.',
          table: {
            headers: ['Chyba', 'Špatně', 'Správně'],
            rows: [
              ['Porovnání s `NULL`', '`WHERE telefon = NULL`', '`WHERE telefon IS NULL`'],
              ['Uvozovky u textu', '`WHERE stav = "aktivni"`', '`WHERE stav = \'aktivni\'`'],
              ['Chybějící `WHERE`', '`DELETE FROM polozky;`', '`DELETE FROM polozky WHERE id = 5;`'],
              ['`COUNT(*)` s `LEFT JOIN`', '`COUNT(*)` vrátí `1` i pro prázdný `NULL` řádek', '`COUNT(o.id)` vrátí správně `0`'],
              ['Skládání dotazu v PHP/Pythonu', '`"SELECT * FROM u WHERE id=" . $id`', 'Parametrizovaný dotaz (`?` nebo `:id`)']
            ]
          },
          warning: 'Nikdy nevkládejte uživatelský vstup přímo do řetězce SQL dotazu. V PHP (PDO) i Pythonu (`sqlite3`) vždy používejte *prepared statements*.'
        }
      ]
    }
  ]
};
