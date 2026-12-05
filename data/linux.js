window.MANUAL_DATA = window.MANUAL_DATA || {};

window.MANUAL_DATA.linux = {
  id: 'linux',
  name: 'Linux CLI',
  badge: 'CLI',
  order: 8,
  color: '#0d9488',
  shortDesc: 'Základní příkazy terminálu pro orientaci, práci se soubory, ZIP archivy a spouštění nástrojů.',
  sections: [
    {
      id: 'syntaxe',
      title: '1. Základní syntaxe',
      items: [
        {
          id: 'orientace-adresar',
          title: 'Orientace v adresářích (pwd, ls, cd)',
          summary: 'Zjištění aktuální složky, výpis obsahu a přesun mezi adresáři.',
          keywords: ['pwd', 'ls', 'cd', 'adresar', 'slozka', 'cesta', 'domovska', 'vypis'],
          explanation: 'Znak `~` znamená domovský adresář uživatele, `..` je nadřazená složka a `.` je aktuální složka. Linux rozlišuje velikost písmen v názvech souborů.',
          code: `pwd             # vypíše plnou cestu aktuálního adresáře
ls -la          # detailní výpis včetně skrytých souborů (.htaccess)
cd projekt      # vstup do podsložky "projekt"
cd ..           # přesun o jednu úroveň výš
cd ~            # návrat do domovské složky`,
          lang: 'bash',
          tip: 'Při psaní názvu složky nebo souboru stiskněte `Tab` – terminál název automaticky doplní bez překlepů.'
        },
        {
          id: 'vytvareni-kopirovani',
          title: 'Vytváření a kopírování (mkdir, touch, cp)',
          summary: 'Založení složky, prázdného souboru a kopírování souborů i celých adresářů.',
          keywords: ['mkdir', 'touch', 'cp', 'kopirovani', 'vytvoreni', 'slozka', 'soubor'],
          explanation: 'Pro kopírování celé složky s jejím obsahem je nutný přepínač `-r` (rekurzivně). Přepínač `-p` u `mkdir` vytvoří i chybějící nadřazené složky.',
          code: `mkdir -p projekt/img          # vytvoří složku i vnořenou podsložku
touch projekt/index.html      # vytvoří prázdný soubor
cp index.html zaloha.html     # zkopíruje soubor
cp -r projekt projekt_zaloha  # zkopíruje celou složku`,
          lang: 'bash'
        },
        {
          id: 'presun-mazani',
          title: 'Přesun, přejmenování a mazání (mv, rm)',
          summary: 'Přejmenování nebo přesunutí souboru a odstranění nepotřebných souborů.',
          keywords: ['mv', 'rm', 'presun', 'prejmenovani', 'mazani', 'smazat', 'odstranit'],
          explanation: 'Příkaz `mv` slouží současně k přesunu do jiné složky i k přejmenování. Příkaz `rm` maže soubory trvale (neposílá je do koše).',
          code: `mv stary.txt novy.txt         # přejmenování souboru
mv novy.txt projekt/          # přesun do složky projekt
rm docasny.txt                # smazání jednoho souboru
rm -r docasna_slozka          # smazání složky i s obsahem`,
          lang: 'bash',
          warning: 'Smazání přes `rm` a obzvlášť `rm -rf` je nevratné! Před potvrzením si vždy zkontrolujte cestu a aktuální složku (`pwd`).'
        }
      ]
    },
    {
      id: 'bloky',
      title: '2. Práce s daty a rozhraním (atomické bloky)',
      items: [
        {
          id: 'cteni-souboru-cli',
          title: 'Prohlížení textových souborů (cat, head, tail, less)',
          summary: 'Rychlý výpis obsahu souboru, jeho začátku nebo posledních řádků (např. logu).',
          keywords: ['cat', 'head', 'tail', 'less', 'cteni', 'vypis', 'log'],
          explanation: '`cat` vypíše celý krátký soubor. Pro delší soubory použijte `head` (začátek), `tail` (konec) nebo stránkovač `less` (ukončení klávesou `q`).',
          code: `cat config.php          # celý obsah souboru
head -n 20 data.csv     # prvních 20 řádků
tail -n 20 error.log    # posledních 20 řádků
less README.md          # listování souborem (ukončit klávesou q)`,
          lang: 'bash'
        },
        {
          id: 'hledani-find-grep',
          title: 'Vyhledávání souborů a textu (find, grep)',
          summary: 'Nalezení souboru podle názvu nebo výskytu textu uvnitř souborů.',
          keywords: ['find', 'grep', 'hledani', 'vyhledavani', 'text', 'soubor'],
          explanation: '`find` hledá podle názvu souboru v podsložkách. `grep -rn` prohledá obsah všech souborů ve složce a vypíše i čísla řádků.',
          code: `# Najít všechny soubory s příponou .php v aktuální složce
find . -name "*.php"

# Najít text "PDO" ve všech souborech včetně čísla řádku
grep -rn "PDO" .`,
          lang: 'bash'
        },
        {
          id: 'archivace-zip-tar',
          title: 'Archivace a rozbalování (zip, unzip, tar)',
          summary: 'Zabalení projektu k odevzdání a rozbalení připravených podkladů.',
          keywords: ['zip', 'unzip', 'tar', 'archiv', 'zabalit', 'rozbalit', 'odevzdani'],
          explanation: 'Pro zabalení celé složky do ZIP archivu použijte `zip -r`. Přepínač `-d` u `unzip` určí cílovou složku pro rozbalení.',
          code: `# Zabalení složky "projekt" do souboru odevzdani.zip
zip -r odevzdani.zip projekt

# Zabalení s vynecháním nepotřebných složek (.git, node_modules)
zip -r odevzdani.zip projekt -x "*/.git/*" "*/node_modules/*"

# Rozbalení archivu do složky "podklady"
unzip podklady.zip -d podklady

# Archivace a rozbalení .tar.gz
tar -czvf zaloha.tar.gz projekt
tar -xzvf zaloha.tar.gz`,
          lang: 'bash'
        },
        {
          id: 'opravneni-chmod',
          title: 'Základní oprávnění souborů (chmod)',
          summary: 'Nastavení práva spuštění pro skript nebo čitelnosti pro webový server.',
          keywords: ['chmod', 'prava', 'opravneni', 'spusteni', 'skript', '644', '755'],
          explanation: 'Pokud skript hlásí `Permission denied`, přidejte mu právo spuštění pomocí `chmod +x`.',
          code: `chmod +x skript.sh      # přidá právo spuštění (execute)
chmod 644 index.html    # vlastník čte/zapisuje, ostatní čtou
chmod 755 slozka/       # běžná práva pro adresář`,
          lang: 'bash'
        },
        {
          id: 'spousteni-nastroju-cli',
          title: 'Spouštění lokálního serveru, Pythonu a MySQL z terminálu',
          summary: 'Rychlé spuštění vestavěného PHP serveru, Python skriptu a MySQL klienta.',
          keywords: ['php -s', 'localhost', 'python3', 'mysql', 'server', 'spusteni', 'import sql'],
          explanation: 'Vestavěný PHP server běží přímo z aktuální složky a okamžitě zobrazuje chyby i požadavky v terminálu. Zastavíte ho stiskem `Ctrl+C`.',
          code: `# Lokální PHP vývojový server na http://localhost:8000
php -S localhost:8000

# Spuštění Python skriptu
python3 main.py

# Přihlášení do MySQL a import SQL souboru
mysql -u root -p
mysql -u root -p maturita < schema.sql`,
          lang: 'bash'
        }
      ]
    },
    {
      id: 'tahak',
      title: '3. Ladění, bezpečnost a rychlý tahák',
      items: [
        {
          id: 'tahak-zkratky-cli',
          title: 'Tahák: Klávesové zkratky terminálu a základní přepínače',
          summary: 'Zkratky, které výrazně urychlí práci v Linux terminálu.',
          keywords: ['tahak', 'zkratky', 'tab', 'ctrl+c', 'ctrl+l', 'clear', 'history', 'prepinace'],
          explanation: 'Většinu příkazů není nutné psát znovu – šipkou nahoru (`↑`) vyvoláte předchozí příkaz a `Tab` doplní názvy souborů.',
          table: {
            headers: ['Zkratka / Příkaz', 'Význam'],
            rows: [
              ['`Tab`', 'Automatické doplnění názvu příkazu, složky nebo souboru'],
              ['`Ctrl+C`', 'Okamžité ukončení běžícího příkazu nebo lokálního serveru'],
              ['`Ctrl+L` nebo `clear`', 'Vyčištění obrazovky terminálu'],
              ['`↑` / `↓`', 'Listování v historii nedávno spuštěných příkazů'],
              ['`history`', 'Výpis seznamu posledních příkazů']
            ]
          }
        },
        {
          id: 'vscode-zkratky',
          title: 'Tahák: Nejužitečnější klávesové zkratky ve VS Code',
          summary: 'Zkratky editoru VS Code, které při maturitní práci šetří čas i zpřehlední kód.',
          keywords: ['vscode', 'zkratky', 'formatovani', 'komentar', 'terminal', 'nahled', 'markdown', 'editor'],
          explanation: 'Pravidelné formátování kódu (`Alt+Shift+F`) okamžitě odhalí chybějící závorku nebo špatné odsazení.',
          table: {
            headers: ['Zkratka', 'Akce ve VS Code'],
            rows: [
              ['`Alt+Shift+F`', 'Automatické naformátování (zarovnání) aktuálního souboru'],
              ['`Ctrl+/`', 'Zakomentování / odkomentování označených řádků'],
              ['`Ctrl+D`', 'Označí další výskyt vybraného slova (hromadná úprava)'],
              ['`F2`', 'Bezpečné přejmenování proměnné nebo funkce napříč souborem'],
              ['`Ctrl+P`', 'Rychlé otevření souboru v projektu podle názvu'],
              ['`Ctrl+Shift+V`', 'Otevření živého náhledu Markdown souboru (`README.md`)'],
              ['`Ctrl+~` (nebo `` Ctrl+` ``)', 'Otevření / skrytí integrovaného terminálu']
            ]
          }
        },
        {
          id: 'caste-chyby-cli',
          title: 'Časté chyby v Linux terminálu',
          summary: 'Proč příkaz hlásí „No such file or directory“ nebo rozbije cestu s mezerou.',
          keywords: ['chyby', 'mezery', 'uvozovky', 'velikost pismen', 'adresar', 'permission denied'],
          explanation: 'Když příkaz soubor nenajde, vždy nejprve spusťte `pwd` a `ls` – ověříte si, v jaké složce opravdu jste.',
          table: {
            headers: ['Chyba', 'Příčina a správný zápis'],
            rows: [
              ['Mezera v názvu souboru', 'Dejte cestu do uvozovek: `cd "Moje prace"` nebo mezery v názvech nepoužívejte.'],
              ['`No such file or directory`', 'Jste ve špatném adresáři (`pwd`) nebo nesedí velikost písmen (`Index.html` ≠ `index.html`).'],
              ['`cp: -r not specified`', 'Kopírujete složku bez přepínače `-r` – použijte `cp -r zdroj cil`.']
            ]
          }
        }
      ]
    }
  ]
};
