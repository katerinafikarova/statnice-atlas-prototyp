/* Ukázková data prototypu.
   Plná verze má 25 okruhů a stovky lekcí; tady jsou jen dvě hratelné lekce
   a zbytek jsou zástupné položky (placeholdery).
   Typy kroků: card (výkladová kartička), mc (výběr z možností), tf (pravda/nepravda),
   cloze (doplň slovo), type (napiš odpověď). */
window.DATA = {
  units: [
    {
      id: "u1", n: 1, title: "Estetika: krása a vznešenost",
      lessons: [{
        id: "l1", title: "Apollón, Dionýsos a aura",
        goal: "Rozlišíš apollónský a dionýsovský princip a vysvětlíš, co je aura uměleckého díla.",
        steps: [
          { t: "card", head: "Dva základní estetické principy",
            body: "Dvě základní estetické kategorie jsou **krása** a **vznešenost**. Friedrich Nietzsche je ve spise *Zrození tragédie* (1872) personifikuje antickými bohy: **Apollón** = krása, řád, sen; **Dionýsos** = vznešenost, opojení, přetlak." },
          { t: "mc", q: "Kterého boha Nietzsche spojuje s krásou, řádem a snem?",
            options: ["Dionýsa", "Apollóna", "Herma", "Dia"], answer: 1 },
          { t: "tf", q: "Dionýsovská vznešenost vždy jen uklidňuje a těší.", answer: false,
            why: "Vznešenost může i děsit – roste z přetlaku a opojení." },
          { t: "card", head: "Aura",
            body: "Walter Benjamin v eseji *Umělecké dílo ve věku své technické reprodukovatelnosti* (1935) popisuje **auru** – jedinečnost originálu „tady a teď“. Reprodukce (plakát, fotka, hrnek) ji nemá.",
            img: "Místo pro obrázek díla (v plné verzi se načítá z Wikimedia Commons)" },
          { t: "cloze", q: "Podle Benjamina reprodukce ztrácí ___ originálu.",
            options: ["cenu", "auru", "barvu"], answer: 1 },
          { t: "type", q: "Jak se jmenuje autor eseje o auře a technické reprodukci?",
            answer: "Walter Benjamin", keys: ["benjamin"] },
        ],
      }],
    },
    {
      id: "u2", n: 2, title: "Současná filozofie: strom a rhizom",
      lessons: [{
        id: "l2", title: "Strom × rhizom",
        goal: "Vysvětlíš rozdíl mezi stromovým a rhizomatickým myšlením.",
        steps: [
          { t: "card", head: "Strom × rhizom",
            body: "Gilles Deleuze a Félix Guattari v knize *Tisíc plošin* (1980) kritizují **stromové myšlení** – jeden kořen, kmen, hierarchie, „a tak, proto“. Proti němu staví **rhizom** (oddenek): nemá centrum a propojit se dá cokoli s čímkoli – „a… a… a“." },
          { t: "tf", q: "Rhizom má jedno hlavní centrum, ze kterého všechno vyrůstá.", answer: false,
            why: "Rhizom nemá centrum ani hlavní kořen." },
          { t: "card", head: "Rhizom: oddenek",
            body: "Příkladem z botaniky je **brambora** nebo pýr: to podstatné roste pod zemí. Utneš-li stromu hlavní kořen, zemře; rhizom vypučí jinde." },
          { t: "mc", q: "Co se stane s rhizomem, když přerušíme jeden výhonek?",
            options: ["Celý odumře", "Vypučí jinde a žije dál", "Promění se ve strom", "Nic z uvedeného"], answer: 1 },
          { t: "type", q: "Kteří dva autoři napsali knihu Tisíc plošin?",
            answer: "Gilles Deleuze a Félix Guattari", keys: ["deleuze", "guattari"] },
        ],
      }],
    },
    // ---- zástupné okruhy (placeholdery) ----
    { id: "u3", n: 3, title: "Dějiny umění: od pravěku po středověk", placeholder: true, lessons: [] },
    { id: "u4", n: 4, title: "Umění a moc", placeholder: true, lessons: [] },
    { id: "u5", n: 5, title: "Teritorium a krajina", placeholder: true, lessons: [] },
    { id: "u6", n: "…", title: "Dalších 20 okruhů", placeholder: true, lessons: [] },
  ],
};
