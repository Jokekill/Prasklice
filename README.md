# Web – RD Prasklice

Statický web s porovnáním současného stavu domu a variant rekonstrukce. Nepotřebuje server ani žádné knihovny.

Online: https://jokekill.github.io/Prasklice/

## Jak web otevřít

- Přímo: dvojklik na `web/index.html`.
- Nebo přes lokální server ze složky `E:\Prasklice`:
  `py -m http.server 8765 --bind 127.0.0.1 --directory web`
  a pak otevřít http://localhost:8765.

## Zveřejnění (GitHub Pages)

Složka `web/` je git repozitář `Jokekill/Prasklice`, GitHub Pages ho zveřejňují z větve `main`.
Po přegenerování webu stačí ve složce `web/` spustit:
```
git add -A
git commit -m "Aktualizace webu"
git push
```
Asi za minutu je nová podoba online.

## Co je kde

| Soubor / složka | Obsah |
|---|---|
| `index.html`, `app.js`, `styl.css` | Samotný web: přehled, stránky verzí, porovnání, prohlížeč obrázků |
| `verze.json` | **Texty k verzím** (název, datum, shrnutí, hlavní body, které výkresy a modely použít). Upravuje se ručně. |
| `data.js` | Vygenerovaná data. **Neupravovat ručně**, přepisuje ho `scripts/20_web.py`. |
| `img/<verze>/` | Výkresy (`vykres_*.webp`), 3D rendery (`ulice`, `dvur`, `rez_1np`, `rez_2np`, `rez_podkrovi`), pohledy dovnitř (`pohled_N`) |
| `pdf/<verze>/` | PDF výkresy ke stažení (včetně výkresů TZB `T00`–`T07`) |
| `prochazka.html`, `prochazka.js` | 3D procházka v prohlížeči (WebGL 2, bez knihoven): WASD + myš, na mobilu dotykem |
| `prochazka/<verze>.js` | Model pro procházku se zapečeným světlem. **Neupravovat ručně**, vytváří ho `scripts/b42_prochazka_export.py`. |

## Přidání nové verze (např. V4)

1. Vytvořit model a výkresy stejně jako u V3:
   - výkresy do `bim/varianty/V4/vykresy/` (SVG + PDF);
   - místnosti do `analysis/mistnosti_V4.json`;
   - poznámky do `bim/varianty/V4/V4_poznamky.md`;
   - pohledy dovnitř `V4_pohled_*.png`;
   - model `blender/Prasklice_V4_rekonstrukce.blend` s kolekcí `V4_Rekonstrukce`.
2. Spustit generátor i s rendery:
   ```
   uv run --no-project python scripts/20_web.py --rendery
   ```
   Složka `V4` se přidá automaticky, výchozí texty se vezmou z poznámek.
3. Volitelně doplnit ve `verze.json` shrnutí a hlavní body V4 (zkopírovat záznam V3) a spustit generátor znovu bez `--rendery`.
4. Zveřejnit (viz výše).

Místnosti, které se nemají počítat do součtů ploch, se zapisují do `verze.json` pod `mimo_soucty`: klíč `"N.01"` platí pro všechny verze, klíč `"V4:3.01"` jen pro jednu verzi.

Barvy verzí jsou ve `styl.css` připravené až do V6 (`--c-V4` …). Pro další verze stačí přidat řádek.

## Procházka (V10, V11, V11V, V12, V12V)

Po změně modelu nebo vizualizací se model pro procházku vytvoří znovu (asi 10–15 minut, světlo se počítá na grafické kartě):
```
E:\Tools\Blender\blender.exe -b blender/Prasklice_V10_rekonstrukce.blend --python scripts/b42_prochazka_export.py -- final V10
E:\Tools\Blender\blender.exe -b blender/Prasklice_V11_rekonstrukce.blend --python scripts/b42_prochazka_export.py -- final V11
E:\Tools\Blender\blender.exe -b blender/Prasklice_V12_rekonstrukce.blend --python scripts/b42_prochazka_export.py -- final V12
E:\Tools\Blender\blender.exe -b blender/Prasklice_V12_rekonstrukce.blend --python scripts/b42_prochazka_export.py -- final V12V
```
Vánoční varianty (V11V, V12V) mají stejný model domu jako V11 a V12, liší se jen výzdobou.
Ve V12 a V12V se dveře a plátno ovládají klávesou E. Závěsy dveří jsou v `analysis/dvere_V12.json`.

S `-- test` místo `-- final` je to za minutu v hrubší kvalitě. Tlačítko na stránce verze přidá `scripts/20_web.py`, když soubor `prochazka/<verze>.js` existuje.

## Skripty

- `scripts/20_web.py` sestaví web:
  - výkresy SVG → PNG (headless Edge) → oříznuté WebP;
  - kopie PDF;
  - plochy místností;
  - poznámky;
  - `data.js`.
  Obrázky, které jsou aktuální, přeskočí.
- `scripts/b13_web_rendery.py` vytvoří v Blenderu 3D obrázky verze (z ulice, ze dvora, řezy po podlažích bez střechy).
- `scripts/b41_tzb_varianty.py` vytvoří výkresy TZB variant (`bim/varianty/<verze>/tzb/`); na web je přidá `20_web.py`.
- `scripts/b14_web_obrazky.py` ořízne bílé okraje a převede obrázky na WebP (v Blenderu, přes numpy).

Krov (vazné trámy, kleštiny, zadní vaznice se sloupky) je změřený ve skenu (`scripts/21_tramy*.py`, `analysis/mereni.md`) a staví ho `b02` do podkolekce `*_Krov`, takže je ve všech modelech. Po změně je nutné přegenerovat všechny modely (b02 → b06/b08/b11/b15/b18 s IFC skripty).

Blender se vždy spouští normálně, **nikdy s `--factory-startup`**.
