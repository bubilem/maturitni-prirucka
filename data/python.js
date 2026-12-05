window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.python = {
  id: 'python',
  name: 'Python',
  badge: 'PY 3',
  order: 5,
  color: '#16a34a',
  shortDesc: 'Čistá syntaxe, seznamy a slovníky, práce se soubory (TXT, CSV, JSON), OOP, výjimky a SQLite3.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'charakteristika-spousteni-py',
          title: 'Charakteristika jazyka a spouštění skriptů (CLI)',
          summary: 'Interpretovaný jazyk s bloky řízenými odsazením (4 mezery), spouštěný přes python3.',
          keywords: ['python', 'python3', 'cli', 'spusteni', 'odsazeni', 'charakteristika', 'terminal', 'skript'],
          explanation: 'Python nepoužívá složené závorky ani středníky – bloky kódu určuje **odsazení** (standardně 4 mezery). Skripty se spouštějí z příkazové řádky (CLI) příkazem `python3`.',
          code: `# Ověření verze Pythonu
python3 --version

# Spuštění Python skriptu z příkazové řádky (CLI)
python3 main.py

# Spuštění interaktivní konzole Pythonu (ukončení přes exit())
python3`,
          lang: 'bash',
          tip: 'V souboru můžete obalit hlavní běh programu do `if __name__ == "__main__":`, aby se nespustil při importu z jiného skriptu.'
        },
        {
          id: 'promenne-typy-py',
          title: 'Proměnné a základní datové typy',
          summary: 'Dynamické typování, hlavní datové typy a zjištění typu přes type().',
          keywords: ['promenne', 'datove typy', 'int', 'float', 'str', 'bool', 'none', 'type'],
          explanation: 'Proměnné se vytvářejí prostým přiřazením (konvence `snake_case`). Pravdivostní hodnoty a prázdná hodnota se píší s velkým počátečním písmenem: `True`, `False`, `None`.',
          code: `jmeno = "Jana"      # str (text)
vek = 19            # int (celé číslo)
cena = 199.5        # float (desetinné číslo)
aktivni = True      # bool (True / False)
poznamka = None     # prázdná hodnota

print(type(vek), type(cena))`,
          lang: 'python',
          output: `<class 'int'> <class 'float'>`
        },
        {
          id: 'prace-s-cisly-py',
          title: 'Práce s čísly (aritmetika)',
          summary: 'Početní operátory včetně celočíselného dělení //, mocniny ** a zaokrouhlení.',
          keywords: ['cisla', 'aritmetika', 'deleni', 'modulo', 'mocnina', 'round', 'abs', 'int', 'float', 'random'],
          explanation: 'Klasické dělení `/` v Pythonu vrací vždy `float`. Pro celočíselné dělení slouží `//`, pro zbytek `%` a pro mocninu `**`.',
          code: `a = 10
b = 3

print(a + b, a - b, a * b)  # 13 7 30
print(a / b)                # 3.3333333333333335
print(a // b, a % b)        # 3 (celé dělení), 1 (zbytek)
print(2 ** 3)               # 8 (mocnina)
print(round(a / b, 2), abs(-5))  # 3.33 5

# Převod z textu na číslo
cislo = int("42")
desetinne = float("3.14")`,
          lang: 'python'
        },
        {
          id: 'prace-s-texty-py',
          title: 'Práce s texty (řetězci a f-stringy)',
          summary: 'Formátování přes f-stringy, délka, ořezání, dělení, nahrazování a řezy (slicing).',
          keywords: ['str', 'text', 'retezec', 'f-string', 'len', 'strip', 'lower', 'split', 'join', 'replace', 'slicing'],
          explanation: 'Pro vkládání hodnot do textu používejte `f"..."`. Formát `:.2f` zaokrouhlí číslo při výpisu na 2 desetinná místa.',
          code: `jmeno = "  Jan Novák  ".strip()
cena = 199.5

print(f"{jmeno}: {cena:.2f} Kč (délka {len(jmeno)})")
print(jmeno.lower(), jmeno.replace("Jan", "Petr"))
print(jmeno[0:3])               # "Jan" (řez / slicing)

slova = "jablko;hruška".split(";")
vystup = ", ".join(slova)       # "jablko, hruška"`,
          lang: 'python'
        },
        {
          id: 'vstup-vystup-py',
          title: 'Vstup a výstup (input, print)',
          summary: 'Načtení textu nebo čísla z klávesnice a formátovaný výpis do konzole.',
          keywords: ['input', 'print', 'vstup', 'vystup', 'sep', 'end', 'konzole'],
          explanation: 'Funkce `input()` vždy vrací text (`str`). Pokud očekáváte číslo, převeďte výsledek pomocí `int()` nebo `float()`.',
          code: `jmeno = input("Zadej jméno: ").strip()
vek = int(input("Zadej věk: "))

print("Uživatel:", jmeno, "Věk:", vek, sep=" | ")
print("Řádek bez odřádkování...", end=" ")
print("pokračování.")`,
          lang: 'python'
        },
        {
          id: 'podminky-py',
          title: 'Podmínky (if / elif / else)',
          summary: 'Větvení běhu programu a čitelné logické operátory and, or, not, in.',
          keywords: ['if', 'elif', 'else', 'and', 'or', 'not', 'in', 'podminka', 'porovnani'],
          explanation: 'Logické operátory se v Pythonu píší slovy (`and`, `or`, `not`). Operátor `in` ověří, zda se prvek nachází v seznamu nebo řetězci.',
          code: `body = 78

if body >= 90:
    znamka = 1
elif body >= 75:
    znamka = 2
else:
    znamka = 3

vek = 19
if 18 <= vek <= 65 and znamka in [1, 2]:
    print("Podmínka splněna")`,
          lang: 'python'
        },
        {
          id: 'cykly-py',
          title: 'Cykly (for, range, enumerate, while)',
          summary: 'Opakování s range(), průchod seznamem s pořadím a cyklus while.',
          keywords: ['for', 'range', 'enumerate', 'while', 'break', 'continue', 'cyklus', 'iterace'],
          explanation: '`range(1, 4)` generuje čísla `1, 2, 3` (horní mez není zahrnuta). Funkce `enumerate()` vrací současně pořadové číslo i hodnotu.',
          code: `for i in range(1, 4):
    print("Krok:", i)

jazyky = ["Python", "SQL", "HTML"]
for poradi, jazyk in enumerate(jazyky, start=1):
    print(f"{poradi}. {jazyk}")

pokusy = 3
while pokusy > 0:
    pokusy -= 1`,
          lang: 'python',
          output: `Krok: 1
Krok: 2
Krok: 3
1. Python
2. SQL
3. HTML`
        },
        {
          id: 'pole-seznamy-py',
          title: 'Pole / Seznamy (list)',
          summary: 'Vytvoření seznamu, indexování (i od konce), přidávání, mazání a řazení.',
          keywords: ['list', 'seznam', 'pole', 'append', 'remove', 'len', 'sorted', 'index'],
          explanation: 'V Pythonu plní roli pole datový typ `list`. Indexování začíná od `0`, záporný index `-1` vrací poslední prvek.',
          code: `cisla = [10, 5, 20]
cisla.append(15)            # přidá na konec → [10, 5, 20, 15]

print(cisla[0], cisla[-1])  # 10 15 (první a poslední prvek)
print(len(cisla))           # 4 (počet prvků)
print(sorted(cisla))        # [5, 10, 15, 20] (nový seřazený seznam)`,
          lang: 'python'
        },
        {
          id: 'funkce-py',
          title: 'Funkce (def, return, výchozí parametry)',
          summary: 'Rozdělení programu na přehledné funkce s návratovou hodnotou.',
          keywords: ['def', 'return', 'funkce', 'parametr', 'vychozi'],
          explanation: 'Funkce se definují klíčovým slovem `def`. Pokud funkce neobsahuje `return`, vrací automaticky `None`.',
          code: `def spocitej_cenu(zaklad, dph=0.21):
    return round(zaklad * (1 + dph), 2)

print(spocitej_cenu(100))       # 121.0
print(spocitej_cenu(100, 0.12)) # 112.0`,
          lang: 'python'
        },
        {
          id: 'soubory-txt-csv-json',
          title: 'Práce se soubory (TXT, CSV a JSON pomocí with open)',
          summary: 'Bezpečné čtení a zápis souborů v UTF-8 s automatickým zavřením.',
          keywords: ['with open', 'txt', 'csv', 'dictreader', 'json', 'load', 'dump', 'soubor', 'soubory', 'utf-8'],
          explanation: 'Blok `with open(...)` soubor automaticky zavře i při vzniku chyby. Vždy uvádějte `encoding="utf-8"`, jinak hrozí rozbitá česká diakritika.',
          code: `import csv
import json

# 1) TXT – čtení po řádcích
with open("pozn.txt", "r", encoding="utf-8") as f:
    radky = [r.strip() for r in f]

# 2) CSV – čtení jako slovníky podle hlavičky
with open("data.csv", "r", encoding="utf-8", newline="") as f:
    zaznamy = list(csv.DictReader(f, delimiter=";"))

# 3) JSON – uložení a načtení
with open("vystup.json", "w", encoding="utf-8") as f:
    json.dump(zaznamy, f, ensure_ascii=False, indent=2)`,
          lang: 'python',
          tip: 'Parametr `ensure_ascii=False` u `json.dump()` zajistí uložení čitelné češtiny místo kódů `\\u010d`.'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'datove-struktury',
          title: 'Další datové struktury (dict, tuple, set)',
          summary: 'Slovníky klíč-hodnota, neměnné n-tice a množiny bez duplicit.',
          keywords: ['dict', 'tuple', 'set', 'slovnik', 'ntice', 'mnozina', 'get', 'items'],
          explanation: 'Pro bezpečné čtení ze slovníku (`dict`) používejte `.get(klic, vychozi)` – nevyhodí `KeyError`. `set` automaticky odstraní duplicity.',
          code: `slovnik = {"jmeno": "Petr", "body": 85}
print(slovnik.get("email", "neuveden"))

for klic, hodnota in slovnik.items():
    print(f"{klic}: {hodnota}")

ntice = (1920, 1080)            # neměnná (tuple)
unikatni = set(["a", "b", "a"]) # {'a', 'b'}`,
          lang: 'python'
        },
        {
          id: 'list-comprehension',
          title: 'List comprehension (stručné filtrování a transformace)',
          summary: 'Vytvoření nového seznamu na jednom čitelném řádku.',
          keywords: ['list comprehension', 'filtrovani', 'transformace', 'seznam'],
          explanation: 'List comprehension nahrazuje krátký `for` cyklus s `.append()` jedním přehledným výrazem.',
          code: `cisla = [1, 2, 3, 4, 5, 6]
suda_na_druhou = [x ** 2 for x in cisla if x % 2 == 0]
print(suda_na_druhou)  # [4, 16, 36]`,
          lang: 'python'
        },
        {
          id: 'oop-class',
          title: 'Objektově orientované programování (class, __init__, __str__)',
          summary: 'Definice vlastní třídy s atributy, metodou a textovou reprezentací.',
          keywords: ['class', 'oop', 'init', 'str', 'self', 'trida', 'objekt', 'metoda'],
          explanation: 'První parametr každé metody třídy je `self` (odkaz na konkrétní instanci). Metoda `__init__` inicializuje atributy při vytvoření objektu a `__str__` určuje výpis přes `print()`.',
          code: `class Polozka:
    def __init__(self, nazev, cena):
        self.nazev = nazev
        self.cena = cena

    def s_dph(self):
        return round(self.cena * 1.21, 2)

    def __str__(self):
        return f"{self.nazev} ({self.cena} Kč)"

p = Polozka("Sešit", 40)
print(p, "→ s DPH:", p.s_dph())`,
          lang: 'python',
          output: `Sešit (40 Kč) → s DPH: 48.4`
        },
        {
          id: 'vyjimky-try-except',
          title: 'Ošetření výjimek (try / except / else / finally)',
          summary: 'Zachycení chyby vstupu nebo chybějícího souboru bez pádu programu.',
          keywords: ['try', 'except', 'else', 'finally', 'valueerror', 'filenotfounderror', 'vyjimka', 'chyba'],
          explanation: 'Zachytávejte vždy konkrétní typ chyby (např. `ValueError`, `FileNotFoundError`), ne prázdné `except:`, které by skrylo i překlepy v kódu.',
          code: `try:
    cislo = int(input("Zadej celé číslo: "))
except ValueError:
    print("Neplatný vstup – zadej prosím číslo.")
else:
    print(f"Dvojnásobek je {cislo * 2}")`,
          lang: 'python'
        },
        {
          id: 'datum-a-cas-py',
          title: 'Práce s datem a časem (datetime)',
          summary: 'Aktuální datum/čas, formátování přes strftime() a parsování textu přes strptime().',
          keywords: ['datetime', 'date', 'now', 'today', 'strftime', 'strptime', 'datum', 'cas'],
          explanation: 'Vestavěný modul `datetime` slouží pro práci s datem a časem. `strftime` převede datum na text, `strptime` převede text zpět na objekt `datetime`.',
          code: `from datetime import date, datetime

ted = datetime.now()
print(ted.strftime("%d.%m.%Y %H:%M"))   # např. 05.12.2026 13:30
print(date.today().isoformat())         # 2026-12-05

# Převod textu na datum
d = datetime.strptime("18.05.2026", "%d.%m.%Y").date()
print(d.year, d.month, d.day)           # 2026 5 18`,
          lang: 'python'
        },
        {
          id: 'sqlite3-databaze',
          title: 'SQLite3 – připojení, kurzor a parametrizovaný dotaz',
          summary: 'Práce s lokální souborovou databází přes vestavěný modul sqlite3.',
          keywords: ['sqlite3', 'connect', 'cursor', 'execute', 'fetchall', 'commit', 'databaze', 'sql'],
          explanation: 'Modul `sqlite3` je součástí Pythonu (nic se neinstaluje). Parametry do dotazu předávejte vždy jako n-tici přes zástupný znak `?` a po změnách (`INSERT`/`UPDATE`/`DELETE`) zavolejte `conn.commit()`.',
          code: `import sqlite3

with sqlite3.connect("aplikace.db") as conn:
    cur = conn.cursor()
    cur.execute(
        "CREATE TABLE IF NOT EXISTS polozky (id INTEGER PRIMARY KEY AUTOINCREMENT, nazev TEXT)"
    )
    cur.execute("INSERT INTO polozky (nazev) VALUES (?)", ("Sešit A4",))
    conn.commit()

    cur.execute("SELECT id, nazev FROM polozky WHERE id = ?", (1,))
    print(cur.fetchone())`,
          lang: 'python',
          warning: 'Jednoprvková n-tice v Pythonu musí mít čárku na konci: `("Sešit A4",)` – bez čárky jde jen o text v závorce a `execute()` vyhodí chybu.'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'tahak-kolekce-open',
          title: 'Tahák: Kolekce a módy open()',
          summary: 'Rychlé srovnání základních kolekcí a režimů otevírání souborů.',
          keywords: ['tahak', 'kolekce', 'list', 'dict', 'tuple', 'set', 'open', 'mody', 'r', 'w', 'a'],
          explanation: 'Volba správné kolekce a módu souboru ušetří zbytečný kód i ztrátu dat při zápisu.',
          table: {
            headers: ['Typ / Mód', 'Zápis', 'Vlastnosti'],
            rows: [
              ['`list`', '`[1, 2, 3]`', 'Uspořádaný, měnitelný, povoluje duplicity'],
              ['`dict`', '`{"k": "v"}`', 'Dvojice klíč → hodnota, rychlé vyhledání podle klíče'],
              ['`tuple`', '`(1, 2)`', 'Uspořádaná, neměnná'],
              ['`set`', '`{1, 2}`', 'Neuspořádaná, pouze unikátní prvky'],
              ['`open(..., "r")`', 'Čtení', 'Výchozí režim; selže, pokud soubor neexistuje'],
              ['`open(..., "w")`', 'Zápis', 'Vytvoří soubor nebo **přepíše** celý stávající obsah'],
              ['`open(..., "a")`', 'Připojení', 'Přidá nový obsah na konec souboru (nic nesmaže)']
            ]
          }
        },
        {
          id: 'traceback-chyby-py',
          title: 'Čtení tracebacku a časté chyby v Pythonu',
          summary: 'Jak číst chybový výpis Pythonu (odspodu) a rychle najít příčinu.',
          keywords: ['traceback', 'chyby', 'indentationerror', 'keyerror', 'valueerror', 'indexerror', 'commit', 'ladeni'],
          explanation: 'Chybový výpis (*Traceback*) v Pythonu čtěte **od posledního řádku** – tam je přesný typ chyby a její popis, řádek nad tím ukazuje soubor a číslo řádku.',
          table: {
            headers: ['Výjimka / Problém', 'Nejčastější příčina'],
            rows: [
              ['`IndentationError`', 'Špatné odsazení nebo smíchané tabulátory a mezery.'],
              ['`ValueError`', 'Převod nečíselného textu přes `int("abc")` nebo prázdný `input()`.'],
              ['`KeyError`', 'Přístup k neexistujícímu klíči ve slovníku (`d["x"]`) – použijte `d.get("x")`.'],
              ['`IndexError`', 'Index mimo rozsah seznamu (např. `seznam[5]` u 3prvkového seznamu).'],
              ['Data se neuložila do SQLite', 'Chybí `conn.commit()` po `INSERT` / `UPDATE` / `DELETE`.']
            ]
          }
        }
      ]
    }
  ]
};
