window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.oop = {
  id: 'oop',
  name: 'OOP',
  badge: 'OOP',
  order: 5.5,
  color: '#db2777',
  shortDesc: 'Objektově orientované programování: třídy, konstruktory, zapouzdření, dědičnost, polymorfismus, kompozice a abstrakce (Python / PHP / JS).',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe a principy',
      items: [
        {
          id: 'trida-atributy-metody',
          title: 'Třída, atributy a metody',
          summary: 'Třída jako šablona (předpis) pro objekty – data v atributech a chování v metodách.',
          keywords: ['oop', 'trida', 'class', 'objekt', 'instance', 'atribut', 'vlastnost', 'metoda', 'self', 'this'],
          explanation: '**Třída** (`class`) je předpis, podle kterého vytváříme konkrétní **objekty (instance)**. Data objektu se nazývají **atributy** (vlastnosti) a funkce uvnitř třídy jsou **metody**. K aktuální instanci se přistupuje přes `self` (Python) nebo `this` / `$this` (JS / PHP).',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Kniha:
    def __init__(self, nazev, stran):
        self.nazev = nazev      # atribut instance
        self.stran = stran

    def popis(self):            # metoda
        return f"{self.nazev} ({self.stran} stran)"`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Kniha {
  public string $nazev;         // atribut (vlastnost)
  public int $stran;

  public function __construct(string $nazev, int $stran) {
    $this->nazev = $nazev;
    $this->stran = $stran;
  }

  public function popis(): string { // metoda
    return "{$this->nazev} ({$this->stran} stran)";
  }
}`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Kniha {
  constructor(nazev, stran) {
    this.nazev = nazev;         // atribut instance
    this.stran = stran;
  }

  popis() {                     // metoda
    return \`\${this.nazev} (\${this.stran} stran)\`;
  }
}`
            }
          ],
          tip: 'Názvy tříd se ve všech třech jazycích píší konvencí `PascalCase` (např. `BankovniUcet`, `Student`).'
        },
        {
          id: 'konstruktor-objekty',
          title: 'Konstruktor a vytváření objektů',
          summary: 'Automatická inicializace nového objektu a volání jeho metod.',
          keywords: ['konstruktor', 'constructor', '__init__', '__construct', 'new', 'vytvoreni objektu', 'instance'],
          explanation: '**Konstruktor** je speciální metoda, která se spustí automaticky při vytvoření nové instance třídy. Slouží k nastavení počátečního stavu (povinných atributů). V PHP a JS se objekt vytváří klíčovým slovem `new`, v Pythonu prostým zavoláním názvu třídy.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `# Vytvoření dvou nezávislých objektů (instancí)
k1 = Kniha("Základy SQL", 180)
k2 = Kniha("Python v praxi", 240)

print(k1.nazev)      # čtení atributu → Základy SQL
print(k2.popis())    # volání metody  → Python v praxi (240 stran)`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
// Vytvoření objektů pomocí new (PHP 8 umí i zkrácený konstruktor)
$k1 = new Kniha('Základy SQL', 180);
$k2 = new Kniha('Python v praxi', 240);

echo $k1->nazev;     // přístup k atributu přes šipku ->
echo $k2->popis();   // volání metody přes šipku ->`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `// Vytvoření objektů pomocí klíčového slova new
const k1 = new Kniha('Základy SQL', 180);
const k2 = new Kniha('Python v praxi', 240);

console.log(k1.nazev);   // Základy SQL
console.log(k2.popis()); // Python v praxi (240 stran)`
            }
          ]
        },
        {
          id: 'zapouzdreni-gettery-settery',
          title: 'Zapouzdření, gettery a settery',
          summary: 'Skrytí vnitřního stavu objektu a kontrolovaný přístup přes get/set s validací.',
          keywords: ['zapouzdreni', 'encapsulation', 'private', 'protected', 'public', 'getter', 'setter', 'property', 'validace'],
          explanation: '**Zapouzdření** chrání data objektu před neplatnou změnou zvenčí (např. zápornou cenou). Soukromý atribut se čte **getterem** a mění **setterem**, který hodnotu před uložením zkontroluje.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Polozka:
    def __init__(self, cena):
        self._cena = 0        # konvence: interní atribut
        self.cena = cena      # použije setter s validací

    @property
    def cena(self):           # getter
        return self._cena

    @cena.setter
    def cena(self, hodnota):  # setter
        if hodnota < 0:
            raise ValueError("Cena nesmí být záporná")
        self._cena = hodnota`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Polozka {
  private float $cena = 0;    // přístupné jen uvnitř třídy

  public function __construct(float $cena) {
    $this->setCena($cena);
  }

  public function getCena(): float {
    return $this->cena;
  }

  public function setCena(float $hodnota): void {
    if ($hodnota < 0) {
      throw new InvalidArgumentException('Cena nesmí být záporná');
    }
    $this->cena = $hodnota;
  }
}`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Polozka {
  #cena = 0;                  // skutečně soukromý atribut (#)

  constructor(cena) {
    this.cena = cena;         // zavolá setter
  }

  get cena() {
    return this.#cena;
  }

  set cena(hodnota) {
    if (hodnota < 0) throw new Error('Cena nesmí být záporná');
    this.#cena = hodnota;
  }
}`
            }
          ],
          tip: 'V PHP značí `public` (přístupné všude), `protected` (třída + její potomci) a `private` (pouze uvnitř dané třídy).'
        },
        {
          id: 'staticke-cleny',
          title: 'Statické (třídní) atributy a metody',
          summary: 'Data a pomocné metody patřící samotné třídě – lze je volat i bez vytvoření objektu.',
          keywords: ['static', 'staticke', 'tridni', 'classmethod', 'staticmethod', 'pocitadlo', 'self::'],
          explanation: '**Statický (třídní) atribut** je společný pro všechny instance dané třídy (např. počítadlo vytvořených objektů nebo konstanta DPH). **Statickou metodu** zavoláte přímo na třídě bez `new`.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Uzivatel:
    pocet = 0                 # třídní atribut (sdílený)

    def __init__(self, jmeno):
        self.jmeno = jmeno
        Uzivatel.pocet += 1

    @classmethod
    def zjisti_pocet(cls):    # třídní metoda (má přístup k cls)
        return cls.pocet

    @staticmethod
    def je_platny_email(text): # pomocná statická metoda
        return "@" in text

print(Uzivatel.je_platny_email("a@b.cz"))`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Uzivatel {
  public static int $pocet = 0;

  public function __construct(public string $jmeno) {
    self::$pocet++;
  }

  public static function jePlatnyEmail(string $text): bool {
    return str_contains($text, '@');
  }
}

echo Uzivatel::jePlatnyEmail('a@b.cz') ? 'OK' : 'Chyba';
echo Uzivatel::$pocet;`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Uzivatel {
  static pocet = 0;           // statický atribut třídy

  constructor(jmeno) {
    this.jmeno = jmeno;
    Uzivatel.pocet++;
  }

  static jePlatnyEmail(text) { // statická metoda
    return text.includes('@');
  }
}

console.log(Uzivatel.jePlatnyEmail('a@b.cz')); // true`
            }
          ]
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Pokročilé OOP koncepty (atomické bloky)',
      items: [
        {
          id: 'dedicnost',
          title: 'Dědičnost (rozšíření třídy a volání předka)',
          summary: 'Podtřída přebírá atributy a metody nadtřídy a přidává vlastní chování.',
          keywords: ['dedicnost', 'dedeni', 'inheritance', 'extends', 'super', 'parent', 'predek', 'potomek'],
          explanation: '**Dědičnost** vyjadřuje vztah **„je typem“** (např. `Student` *je* `Osoba`). Potomek zdědí všechny veřejné/chráněné atributy a metody předka a může přes `super()` / `parent::` zavolat jeho konstruktor nebo metodu.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Osoba:
    def __init__(self, jmeno):
        self.jmeno = jmeno

class Student(Osoba):         # Student dědí z Osoba
    def __init__(self, jmeno, trida):
        super().__init__(jmeno) # zavolá konstruktor předka
        self.trida = trida`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Osoba {
  public function __construct(protected string $jmeno) {}
}

class Student extends Osoba { // dědičnost přes extends
  public function __construct(string $jmeno, public string $trida) {
    parent::__construct($jmeno); // zavolá konstruktor předka
  }
}`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Osoba {
  constructor(jmeno) {
    this.jmeno = jmeno;
  }
}

class Student extends Osoba { // dědičnost přes extends
  constructor(jmeno, trida) {
    super(jmeno);             // musí být před prvním použitím this
    this.trida = trida;
  }
}`
            }
          ],
          warning: 'V JavaScriptu musíte v konstruktoru potomka vždy zavolat `super(...)` dříve, než poprvé použijete `this`.'
        },
        {
          id: 'polymorfismus',
          title: 'Polymorfismus (přepisování metod)',
          summary: 'Různé objekty reagují na stejné volání metody každá po svém.',
          keywords: ['polymorfismus', 'polymorphism', 'override', 'prepisovani', 'spolecne rozhrani'],
          explanation: '**Polymorfismus** umožňuje pracovat s různými typy objektů jednotně (např. v jednom cyklu), protože všechny implementují stejně pojmenovanou metodu, ale každá třída si ji **přepíše** (*override*) podle své logiky.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Zvire:
    def zvuk(self):
        return "..."

class Pes(Zvire):
    def zvuk(self): return "Haf!"

class Kocka(Zvire):
    def zvuk(self): return "Mňau!"

for z in [Pes(), Kocka()]:
    print(z.zvuk())           # každá instance použije svou verzi`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Zvire {
  public function zvuk(): string { return '...'; }
}
class Pes extends Zvire {
  public function zvuk(): string { return 'Haf!'; }
}
class Kocka extends Zvire {
  public function zvuk(): string { return 'Mňau!'; }
}

foreach ([new Pes(), new Kocka()] as $z) {
  echo $z->zvuk() . "\n";
}`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Zvire {
  zvuk() { return '...'; }
}
class Pes extends Zvire {
  zvuk() { return 'Haf!'; }
}
class Kocka extends Zvire {
  zvuk() { return 'Mňau!'; }
}

for (const z of [new Pes(), new Kocka()]) {
  console.log(z.zvuk());      // Haf!, Mňau!
}`
            }
          ]
        },
        {
          id: 'skladani-objektu',
          title: 'Skládání objektů (kompozice – „má“ vs. „je“)',
          summary: 'Větší objekt obsahuje menší objekty jako své atributy místo dědění.',
          keywords: ['kompozice', 'skladani', 'composition', 'agregace', 'has-a', 'objekt v objektu'],
          explanation: '**Kompozice (skládání)** vyjadřuje vztah **„má / obsahuje“** (např. `Objednavka` *má* `Zakaznik` a seznam `Polozka`). Často je čistší a pružnější než dědičnost.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Polozka:
    def __init__(self, nazev, cena):
        self.nazev = nazev
        self.cena = cena

class Kosik:
    def __init__(self):
        self.polozky = []     # Kosik OBSAHUJE objekty Polozka

    def pridej(self, polozka):
        self.polozky.append(polozka)

    def celkem(self):
        return sum(p.cena for p in self.polozky)`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Polozka {
  public function __construct(public string $nazev, public float $cena) {}
}

class Kosik {
  /** @var Polozka[] */
  private array $polozky = [];

  public function pridej(Polozka $p): void {
    $this->polozky[] = $p;
  }

  public function celkem(): float {
    return array_sum(array_map(fn($p) => $p->cena, $this->polozky));
  }
}`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Polozka {
  constructor(nazev, cena) {
    this.nazev = nazev;
    this.cena = cena;
  }
}

class Kosik {
  constructor() {
    this.polozky = [];        // Kosik OBSAHUJE objekty Polozka
  }
  pridej(polozka) {
    this.polozky.push(polozka);
  }
  celkem() {
    return this.polozky.reduce((s, p) => s + p.cena, 0);
  }
}`
            }
          ]
        },
        {
          id: 'abstraktni-tridy',
          title: 'Abstraktní třídy a metody',
          summary: 'Společná šablona, ze které nelze přímo vytvořit objekt – potomci musí doplnit abstraktní metody.',
          keywords: ['abstraktni', 'abstract', 'abc', 'abstractmethod', 'interface', 'kontrakt', 'sablona'],
          explanation: '**Abstraktní třída** definuje společný základ a vynucuje, aby každý potomek implementoval povinné (abstraktní) metody. Přímo z abstraktní třídy nelze vytvořit instanci.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `from abc import ABC, abstractmethod

class Tvar(ABC):
    @abstractmethod
    def obsah(self):          # potomek MUSÍ tuto metodu napsat
        pass

class Ctverec(Tvar):
    def __init__(self, a):
        self.a = a
    def obsah(self):
        return self.a * self.a`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
abstract class Tvar {
  abstract public function obsah(): float; // bez těla – povinné pro potomky
}

class Ctverec extends Tvar {
  public function __construct(private float $a) {}

  public function obsah(): float {
    return $this->a * $this->a;
  }
}`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `// JS nemá klíčové slovo abstract – hlídá se v konstruktoru a metodě
class Tvar {
  constructor() {
    if (new.target === Tvar) {
      throw new Error('Abstraktní třídu Tvar nelze přímo vytvořit');
    }
  }
  obsah() {
    throw new Error('Metoda obsah() musí být implementována v potomkovi');
  }
}

class Ctverec extends Tvar {
  constructor(a) { super(); this.a = a; }
  obsah() { return this.a * this.a; }
}`
            }
          ]
        },
        {
          id: 'magicke-metody',
          title: 'Magické (speciální) metody',
          summary: 'Metody volané jazykem automaticky při tisku objektu, porovnávání nebo převodu na text.',
          keywords: ['magicke metody', 'dunder', '__str__', '__repr__', '__eq__', '__len__', '__tostring', 'tostring'],
          explanation: '**Magické metody** se nevolají přímo jménem, ale spouští je jazyk automaticky v určité situaci – nejčastěji při převodu objektu na text (`print()`, `echo`, šablona řetězce) nebo při porovnání `==`.',
          codeTabs: [
            {
              lang: 'python',
              label: 'Python',
              code: `class Bod:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __str__(self):        # volá se při print(bod) / str(bod)
        return f"[{self.x}, {self.y}]"

    def __eq__(self, jiny):   # volá se při porovnání b1 == b2
        return isinstance(jiny, Bod) and self.x == jiny.x and self.y == jiny.y`
            },
            {
              lang: 'php',
              label: 'PHP',
              code: `<?php
class Bod {
  public function __construct(public int $x, public int $y) {}

  // Volá se automaticky při echo $bod nebo (string) $bod
  public function __toString(): string {
    return "[{$this->x}, {$this->y}]";
  }
}

echo new Bod(3, 4); // [3, 4]`
            },
            {
              lang: 'js',
              label: 'JavaScript',
              code: `class Bod {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  // Volá se automaticky při převodu na text (např. \`Bod: \${b}\`)
  toString() {
    return \`[\${this.x}, \${this.y}]\`;
  }
}

console.log(\`Souřadnice: \${new Bod(3, 4)}\`); // Souřadnice: [3, 4]`
            }
          ],
          table: {
            headers: ['Situace', 'Python', 'PHP', 'JavaScript'],
            rows: [
              ['Vytvoření objektu', '`__init__`', '`__construct`', '`constructor`'],
              ['Převod na čitelný text', '`__str__`', '`__toString`', '`toString()`'],
              ['Porovnání `==`', '`__eq__`', 'metoda `equals()`', 'metoda `equals()`'],
              ['Délka objektu', '`__len__` (`len(x)`)', 'rozhraní `Countable`', 'getter `get length()`']
            ]
          }
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, dobré praktiky a rychlý tahák',
      items: [
        {
          id: 'dobre-praktiky-oop',
          title: 'Dobré praktiky v OOP',
          summary: 'Jak navrhovat přehledné a snadno udržovatelné třídy bez zbytečné složitosti.',
          keywords: ['dobre praktiky', 'best practices', 'srp', 'kompozice', 'navrh', 'cisty kod'],
          explanation: 'Cílem OOP není mít co nejvíce tříd a vrstev dědičnosti, ale mít kód rozdělený do logických, srozumitelných celků.',
          table: {
            headers: ['Zásada', 'Co znamená v praxi'],
            rows: [
              ['**Jedna odpovědnost (SRP)**', 'Jedna třída řeší jednu věc (např. `Produkt` drží data produktu, ne zápis do SQL i generování HTML najednou).'],
              ['**Skládání před dědičností**', 'Dědičnost použijte jen pro jasný vztah „je typem“; pro vztah „obsahuje“ volte kompozici.'],
              ['**Validace v konstruktoru/setteru**', 'Nenechte vzniknout objekt v neplatném stavu (např. záporný věk nebo prázdný název).'],
              ['**Malé, čitelné metody**', 'Metoda má dělat jednu konkrétní operaci a mít výstižný slovesný název (`spocitejCenu`, `overHeslo`).'],
              ['**Nepoužívat OOP zbytečně**', 'Pro triviální 10řádkový skript stačí funkce; třídy použijte tam, kde dává smysl svázat data s chováním.']
            ]
          }
        },
        {
          id: 'tahak-srovnani-oop',
          title: 'Tahák: Srovnání OOP syntaxe (Python vs. PHP vs. JS)',
          summary: 'Rychlý přehled klíčových slov a zápisů OOP ve všech třech jazycích vedle sebe.',
          keywords: ['tahak', 'srovnani', 'python', 'php', 'js', 'javascript', 'prehled', 'oop'],
          explanation: 'Koncepty OOP jsou ve všech třech jazycích stejné – liší se jen klíčová slova a drobná syntaxe.',
          table: {
            headers: ['Koncept', 'Python', 'PHP', 'JavaScript'],
            rows: [
              ['Konstruktor', '`def __init__(self, ...):`', '`public function __construct(...)`', '`constructor(...)`'],
              ['Odkaz na sebe', '`self.x`', '`$this->x`', '`this.x`'],
              ['Vytvoření objektu', '`Trida(...)`', '`new Trida(...)`', '`new Trida(...)`'],
              ['Soukromý atribut', '`_x` (konvence) / `__x`', '`private $x;`', '`#x;`'],
              ['Dědičnost', '`class B(A):`', '`class B extends A`', '`class B extends A`'],
              ['Volání předka', '`super().__init__()`', '`parent::__construct()`', '`super()`'],
              ['Statická metoda', '`@staticmethod` / `@classmethod`', '`public static function` (`Trida::m()`)', '`static metoda()` (`Trida.m()`)'],
              ['Abstraktní třída', '`class T(ABC):` + `@abstractmethod`', '`abstract class T`', 'kontrola `new.target === T`']
            ]
          }
        }
      ]
    }
  ]
};
