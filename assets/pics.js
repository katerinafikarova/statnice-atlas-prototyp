/* Doplňkové ilustrace ke kartičkám – PROTOTYP (jen malá ukázková sada).
   Nic se nestahuje z internetu, všechno je SVG přímo tady.
   Napojení: karta se pozná podle nadpisu (MAP[head]); learn.js volá PICS.html(head).
   Řádek:  { row: ["ikona|Popisek", ">", "ikona|Popisek"], cap: "obrazná věta" }
           operátory: > + = ≠ × ≈ ; textový štítek: "txt:a tak, proto|Popisek"
   Schéma: { dia: "jmeno", cap: "…", hl: index zvýrazněného řádku (jen příběh) }
   Barvy výplní: a = žlutá, p = růžová, g = zelená, b = modrá, s = šedá, w = podklad, k = inkoust. */
(function () {
  "use strict";

  // ---------- 1. Ikony (viewBox 0 0 48 48) ----------
  const I = {
    zarovka: '<path d="M24 5a12 12 0 0 0-7 21.7V32h14v-5.3A12 12 0 0 0 24 5z" class="a"/><path d="M18 37h12M20 42h8"/>',
    ram: '<rect x="6" y="7" width="36" height="34" rx="2" class="w"/><rect x="11" y="12" width="26" height="24" class="a"/><circle cx="19" cy="19" r="3" class="w"/><path d="M11 36l9-9 6 5 4-3 7 7"/>',
    slunce: '<circle cx="24" cy="24" r="9" class="a"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4"/>',
    hrozny: '<path d="M24 14c0-5 3-8 9-10"/><g class="p"><circle cx="18" cy="19" r="5"/><circle cx="30" cy="19" r="5"/><circle cx="12" cy="28" r="5"/><circle cx="24" cy="28" r="5"/><circle cx="36" cy="28" r="5"/><circle cx="18" cy="37" r="5"/><circle cx="30" cy="37" r="5"/></g>',
    kopie: '<rect x="15" y="4" width="28" height="21" rx="2" class="w"/><rect x="10" y="12" width="28" height="21" rx="2" class="w"/><rect x="5" y="20" width="28" height="21" rx="2" class="a"/>',
    svicka: '<rect x="18" y="20" width="12" height="23" rx="1" class="w"/><path d="M24 20v-4M12 43h24"/><path d="M24 3c3 4 4.5 6.5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-2 1.5-4.5 4.5-8.5z" class="a"/>',
    cenovka: '<path d="M5 6h18l20 20-17 17L5 23z" class="a"/><circle cx="14" cy="15" r="3" class="w"/>',
    strom: '<circle cx="24" cy="17" r="13" class="g"/><path d="M24 20v24M24 30l-6-6M24 26l6-6M15 44h18"/>',
    brambora: '<path d="M3 13h42"/><path d="M24 13V5M24 7l-5-3M24 9l5-3"/><ellipse cx="24" cy="30" rx="17" ry="11" class="a"/><circle cx="18" cy="27" r="1.5" class="k"/><circle cx="29" cy="33" r="1.5" class="k"/><path d="M11 39l-3 5M22 41l-1 4M34 39l4 4"/>',
    nuzky: '<circle cx="11" cy="36" r="6"/><circle cx="11" cy="13" r="6"/><path d="M16 32 43 9M16 17l27 23"/>',
    sit: '<path d="M8 12 24 7l16 9-6 18-18 6-8-14zM8 12l26 22M24 7 16 40M40 16 8 26"/><g class="g"><circle cx="8" cy="12" r="4"/><circle cx="24" cy="7" r="4"/><circle cx="40" cy="16" r="4"/><circle cx="34" cy="34" r="4"/><circle cx="16" cy="40" r="4"/><circle cx="8" cy="26" r="4"/></g>',
  };
  const svg = (name, size) => I[name] ? `<svg viewBox="0 0 48 48" width="${size || 52}" height="${size || 52}" aria-hidden="true">${I[name]}</svg>` : "";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const OPS = { ">": "→", "+": "+", "=": "=", "≠": "≠", "×": "×", "≈": "≈" };

  // ---------- 2. Stavebnice ----------
  const item = (x) => {
    if (OPS[x]) return `<span class="pic-op" aria-hidden="true">${OPS[x]}</span>`;
    const [what, label] = x.split("|");
    const art = what.startsWith("txt:") ? `<span class="pic-txt">${esc(what.slice(4))}</span>` : svg(what);
    return `<span class="pic-it">${art}${label ? `<span>${esc(label)}</span>` : ""}</span>`;
  };
  const row = (items) => `<div class="pic-row">${items.map(item).join("")}</div>`;
  // dvě kolonky vedle sebe
  const cmp = (L, R, mid = "×") => `<div class="pic-cmp">${[L, R].map((c, i) => `<div class="pic-col ${c.tone || (i ? "t2" : "t1")}">
      <div class="pic-col-h">${svg(c.icon, 40)}<b>${esc(c.title)}</b></div>
      <ul>${c.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join(`<span class="pic-vs">${mid}</span>`)}</div>`;
  // řetěz kroků se šipkami
  const chain = (steps) => `<div class="pic-chain">${steps.map((s) => `<div class="pic-step">${svg(s.icon, 44)}<b>${esc(s.t)}</b>${s.s ? `<span>${esc(s.s)}</span>` : ""}</div>`).join('<span class="pic-op" aria-hidden="true">→</span>')}</div>`;
  // ikona uvnitř většího SVG schématu
  const at = (name, cx, cy, size) => `<svg x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" viewBox="0 0 48 48">${I[name]}</svg>`;
  const lbl = (x, y, t, cls = "lb") => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${esc(t)}</text>`;

  // ---------- 3. Velká schémata ----------
  const DIA = {
    apollon: () => cmp(
      { icon: "slunce", title: "Apollón = krása", items: ["libost – líbí se i mimo rozum", "slunce, sen, krásná iluze", "sklon ke kýči", "řád, míra, harmonie"] },
      { icon: "hrozny", title: "Dionýsos = vznešenost", items: ["přetlak, instinkt – může děsit", "víno, hudba, tragédie", "pravda života, ne kalkul", "opojení, extáze"] }),

    stromrhizom: () => `<svg class="pic-big" viewBox="0 0 600 264" role="img" aria-label="Strom proti rhizomu">
      ${lbl(150, 26, "„a tak“, „proto“", "lb2")}
      <path d="M150 210V70M150 150l-55-50M150 120l55-45M150 95l-30-35M95 100l-25-30M205 75l25-25M150 210l-22 16M150 210l22 16M150 210v20" class="br"/>
      <g class="p"><circle cx="150" cy="62" r="9"/><circle cx="120" cy="58" r="8"/><circle cx="70" cy="68" r="8"/><circle cx="95" cy="98" r="8"/><circle cx="230" cy="48" r="8"/><circle cx="205" cy="74" r="8"/></g>
      <circle cx="150" cy="210" r="11" class="a"/>
      ${lbl(150, 256, "Strom: jeden kořen, kmen, moc", "lb")}
      <line x1="300" y1="20" x2="300" y2="230" class="dash"/>
      <path d="M330 92h250" class="br"/>
      ${lbl(455, 26, "„a… a… a“", "lb2")}
      <path d="M370 92v-18M370 78l-8-6M370 82l8-6M520 92v-14M520 82l7-6" class="br"/>
      <path d="M360 140 420 118 480 150 540 124M420 118 440 190 500 200 540 124M360 140 380 200 440 190M480 150 500 200M380 200 480 150" class="ln"/>
      <g class="g"><circle cx="360" cy="140" r="9"/><circle cx="420" cy="118" r="9"/><circle cx="480" cy="150" r="9"/><circle cx="540" cy="124" r="9"/><circle cx="440" cy="190" r="9"/><circle cx="500" cy="200" r="9"/><circle cx="380" cy="200" r="9"/></g>
      ${lbl(560, 108, "pod zemí", "lb3")}
      ${lbl(455, 256, "Rhizom: žádné centrum", "lb")}
    </svg>`,
  };

  // ---------- 4. Které kartičky co dostanou (podle nadpisu) ----------
  const MAP = {
    "Dva základní estetické principy": { dia: "apollon", cap: "Nietzsche personifikuje krásu a vznešenost antickými bohy." },
    "Aura": { row: ["ram|Originál – jen jednou", "≠", "kopie|Reprodukce"], cap: "Aura = jedinečnost originálu „tady a teď“." },
    "Strom × rhizom": { dia: "stromrhizom", cap: "Utni stromu kořen a zemře; rhizom vypučí jinde." },
    "Rhizom: oddenek": { row: ["strom|Strom bez kořene zemře", "≠", "brambora|Rhizom vypučí jinde"], cap: "Rhizomy jsou životaschopnější než stromy." },
  };

  const html = (head) => {
    const m = MAP[head]; if (!m) return "";
    const body = m.dia ? DIA[m.dia](m.hl) : row(m.row);
    return `<figure class="pic ${m.dia ? "pic-d" : ""}">${body}${m.cap ? `<figcaption>${esc(m.cap)}</figcaption>` : ""}</figure>`;
  };
  window.PICS = { html, has: (head) => !!MAP[head], icons: Object.keys(I), heads: Object.keys(MAP), _dia: DIA };
})();
