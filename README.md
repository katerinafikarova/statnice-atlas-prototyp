# Státnicový atlas – prototyp

Nekompletní prototyp studijní webové aplikace k přípravě na státní závěrečné zkoušky (obor Vizuální tvorba).
Učení probíhá po malých lekcích ve stylu Duolinga: několik výkladových kartiček a hned po nich cvičení.

> **Prototyp vznikl s pomocí AI.** Kód, struktura a ukázkové otázky jsem zpracovala s asistentem Claude (Claude Code).
> Obsah lekcí jsem kontrolovala a upravovala podle svých podkladů. Tahle verze je záměrně osekaná a obsahuje hlavně zástupné položky (placeholdery).

## Co prototyp umí

- **Úvodní stránka s okruhy.** Dva okruhy mají hratelnou ukázkovou lekci, ostatní jsou placeholdery („Připravuje se“).
- **Přehrávač lekce** s pěti typy kroků:
  - výkladová kartička (card);
  - výběr z možností (mc);
  - pravda / nepravda (tf);
  - doplň slovo (cloze);
  - napiš odpověď (type). Uznává odpověď, která obsahuje klíčová slova, i bez diakritiky.
- **Zpětná vazba a průběh:** po každé odpovědi, ukazatel průběhu, XP a závěrečná obrazovka s možností lekci zopakovat.
- **Přehled témat:** každá lekce a vedle ní její hesla. Klik na heslo ukáže kartičku.
- **Doplňkové ilustrace:** vlastní kreslené SVG piktogramy a schémata (strom × rhizom, Apollón × Dionýsos, aura).
- **Atlas:** jen zástupné bloky (časová osa, osobnosti, díla, kvíz).
- **Další:** světlý a tmavý režim, responzivní rozvržení pro mobil a pokrok uložený v prohlížeči (localStorage).

## Ukázkový obsah

| Okruh | Lekce | Kroky |
|---|---|---|
| 1 · Estetika: krása a vznešenost | Apollón, Dionýsos a aura | 2 kartičky, 4 otázky |
| 2 · Současná filozofie: strom a rhizom | Strom × rhizom | 2 kartičky, 3 otázky |
| 3–25 | placeholder | – |

## Jak spustit

Stačí otevřít `index.html` v prohlížeči. Nepotřebuje server ani instalaci.
Volitelně jde spustit přes lokální server:

```bash
python3 -m http.server 8000
```

a otevřít `http://localhost:8000`.

## Struktura

```
index.html        kostra stránky
assets/data.js    ukázková data (okruhy, lekce, otázky)
assets/app.js     router a přehrávač lekce
assets/pics.js    SVG ilustrace ke kartičkám (malá ukázková sada)
assets/styles.css vzhled (barvy, typografie, rozvržení)
```

Nová lekce se přidá jako objekt v `assets/data.js` se seznamem kroků (`steps`).

## Co v prototypu chybí (plánovaná plná verze)

- Všech 25 okruhů s lekcemi a obsahem.
- Level 2, kde se odpovědi píšou s tolerancí překlepů a vlastních slov.
- Opakování chyb a opakování s odstupem (spaced repetition).
- Obrázky děl a portréty (v prototypu jen rámeček s textem).
- Atlas: časová osa, osobnosti, díla, kvíz.
- Měření času stráveného učením, cvičný test a záloha pokroku.
