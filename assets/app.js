/* Státnicový atlas – prototyp.
   Jednoduchý router podle hashe (#/, #/lekce/ID, #/prehled, #/atlas)
   a přehrávač lekce ve stylu Duolinga. Pokrok se ukládá do localStorage. */
(function () {
  "use strict";
  const D = window.DATA, app = document.getElementById("app");
  const KEY = "statnice-atlas-prototyp";
  const S = JSON.parse(localStorage.getItem(KEY) || '{"done":{}}');
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<mark>$1</mark>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const LESSONS = D.units.flatMap((u) => u.lessons.map((l) => Object.assign(l, { unit: u })));
  const pic = (head) => (window.PICS ? PICS.html(head) : "");

  // ---------- Domů ----------
  function home() {
    const done = LESSONS.filter((l) => S.done[l.id]).length;
    return `<section class="hero">
        <p class="eyebrow">Příprava ke státnicím · Vizuální tvorba</p>
        <h1>Uč se po malých lekcích</h1>
        <p class="lead">Každá lekce = pár výkladových kartiček a hned cvičení. V plné verzi je navíc level 2, kde odpovědi píšeš.</p>
        <p class="note">⚠️ Prototyp: hratelné jsou jen ${LESSONS.length} ukázkové lekce, ostatní okruhy jsou zástupné. Splněno ${done} / ${LESSONS.length}.</p>
      </section>
      <div class="units">${D.units.map((u) => `<article class="unit ${u.placeholder ? "ph" : ""}">
        <span class="unit-n">${esc(u.n)}</span>
        <div><h2>${esc(u.title)}</h2>
        ${u.placeholder ? `<p class="muted">Připravuje se – obsah bude doplněn.</p>` : u.lessons.map((l) => `<a class="lesson" href="#/lekce/${l.id}">
          <b>${S.done[l.id] ? "✓ " : ""}${esc(l.title)}</b><span>${esc(l.goal)}</span></a>`).join("")}</div></article>`).join("")}</div>`;
  }

  // ---------- Přehled témat ----------
  function prehled() {
    return `<p class="eyebrow">Tahák k opakování</p><h1>Přehled témat</h1>
      <p class="lead">Každá lekce a vedle ní její hesla. Klikni na heslo a ukáže se kartička.</p>
      ${LESSONS.map((l) => `<div class="pv-row"><div><a href="#/lekce/${l.id}"><b>${esc(l.title)}</b></a><p class="muted">${esc(l.unit.title)}</p></div>
        <div>${l.steps.map((s, i) => s.t === "card" ? `<button class="kw" data-kw="${l.id}:${i}">${esc(s.head)}</button>` : "").join("")}<div class="pv-body" hidden></div></div></div>`).join("")}
      <div class="pv-row ph"><div><b>Další lekce</b><p class="muted">placeholder</p></div><div><span class="kw ghost">heslo</span><span class="kw ghost">heslo</span><span class="kw ghost">heslo</span></div></div>`;
  }

  // ---------- Atlas (placeholder) ----------
  function atlas() {
    const box = (t, s) => `<div class="ph-card"><b>${t}</b><span>${s}</span></div>`;
    return `<p class="eyebrow">Připravuje se</p><h1>Atlas</h1>
      <p class="lead">V plné verzi tu bude encyklopedie k okruhům. V prototypu jsou jen zástupné bloky.</p>
      <div class="ph-grid">${box("Časová osa", "epochy umění a myslitelé od antiky po dnešek")}${box("Osobnosti", "medailonky umělců a filozofů")}${box("Díla", "obrázky děl s popisky")}${box("Kvíz", "náhodné otázky napříč okruhy")}</div>`;
  }

  // ---------- Přehrávač lekce ----------
  let PL = null;
  const nz = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").trim();
  function check(st, val) {
    if (st.t === "mc" || st.t === "cloze") return val === st.answer;
    if (st.t === "tf") return val === st.answer;
    // napsaná odpověď: stačí, když obsahuje všechna klíčová slova (bez diakritiky)
    const t = nz(val); return !!t && st.keys.every((k) => t.includes(k));
  }
  function correctText(st) {
    if (st.t === "tf") return st.answer ? "Pravda" : "Nepravda";
    if (st.t === "type") return st.answer;
    return st.options[st.answer];
  }
  function player() {
    const l = PL.lesson, st = l.steps[PL.i], pct = Math.round((PL.i / l.steps.length) * 100);
    let body = "";
    if (st.t === "card") {
      body = `<article class="card"><h2>${esc(st.head)}</h2><p class="read">${md(st.body)}</p>
        ${st.img ? `<div class="img-ph">🖼 ${esc(st.img)}</div>` : ""}${pic(st.head)}</article>`;
    } else {
      const q = st.t === "cloze" ? esc(st.q).replace("___", `<span class="gap">${PL.sel != null ? esc(st.options[PL.sel]) : "___"}</span>`) : esc(st.q);
      let ans = "";
      if (st.t === "tf") ans = `<div class="opts two">${[true, false].map((v) => `<button class="opt ${PL.sel === v ? "on" : ""}" data-v="${v}">${v ? "Pravda" : "Nepravda"}</button>`).join("")}</div>`;
      else if (st.t === "type") ans = `<input class="type" id="typeIn" placeholder="Napiš odpověď…" autocomplete="off" value="${esc(PL.typed || "")}" ${PL.checked ? "disabled" : ""}>`;
      else ans = `<div class="opts">${st.options.map((o, i) => `<button class="opt ${PL.sel === i ? "on" : ""}" data-v="${i}">${esc(o)}</button>`).join("")}</div>`;
      body = `<p class="kind">${{ mc: "Vyber odpověď", tf: "Pravda, nebo ne?", cloze: "Doplň", type: "Napiš odpověď" }[st.t]}</p><h2 class="q">${q}</h2>${ans}`;
    }
    const foot = PL.checked
      ? `<div class="fb ${PL.ok ? "ok" : "bad"}"><div><b>${PL.ok ? "Správně!" : "Ne tak docela"}</b>${PL.ok ? "" : `<p>Správně: ${esc(correctText(st))}</p>`}${st.why ? `<p class="muted">${esc(st.why)}</p>` : ""}</div><button class="btn" data-a="next">Pokračovat</button></div>`
      : `<div class="fb"><span></span><button class="btn" data-a="${st.t === "card" ? "next" : "check"}">${st.t === "card" ? "Pokračovat" : "Zkontrolovat"}</button></div>`;
    return `<div class="pl"><div class="pl-top"><a href="#/" class="x" aria-label="Zavřít">✕</a><div class="bar"><i style="width:${pct}%"></i></div><b class="xp">${PL.xp} XP</b></div>
      <p class="muted small">${esc(l.unit.title)}</p>${body}</div>${foot}`;
  }
  function endScreen() {
    const l = PL.lesson, n = l.steps.filter((s) => s.t !== "card").length;
    return `<div class="end"><div class="big">🎉</div><h1>Lekce hotová</h1><p class="lead">${PL.good} z ${n} správně · ${PL.xp} XP</p>
      <p class="muted">V plné verzi následuje level 2 (psaní odpovědí), opakování chyb a další lekce.</p>
      <div class="row"><button class="btn ghost" data-a="again">↻ Zopakovat</button><a class="btn" href="#/">Domů</a></div></div>`;
  }
  function startLesson(id) { PL = { lesson: LESSONS.find((l) => l.id === id), i: 0, xp: 0, good: 0, sel: null, checked: false }; }
  function drawPlayer() { app.innerHTML = PL.i >= PL.lesson.steps.length ? endScreen() : player(); document.getElementById("typeIn")?.focus(); }

  app.addEventListener("click", (e) => {
    const kw = e.target.closest("[data-kw]");
    if (kw) {
      const [id, i] = kw.dataset.kw.split(":"), st = LESSONS.find((l) => l.id === id).steps[i], box = kw.parentElement.querySelector(".pv-body");
      const on = !(box.dataset.k === kw.dataset.kw && !box.hidden);
      kw.parentElement.querySelectorAll(".kw").forEach((k) => k.classList.toggle("on", on && k === kw));
      box.hidden = !on; box.dataset.k = kw.dataset.kw; box.innerHTML = on ? `<b>${esc(st.head)}</b><p>${md(st.body)}</p>${pic(st.head)}` : "";
      return;
    }
    if (!PL) return;
    const st = PL.lesson.steps[PL.i], opt = e.target.closest(".opt"), a = e.target.closest("[data-a]")?.dataset.a;
    if (opt && !PL.checked) { const v = opt.dataset.v; PL.sel = v === "true" ? true : v === "false" ? false : Number(v); drawPlayer(); }
    else if (a === "check") {
      const val = st.t === "type" ? (PL.typed = document.getElementById("typeIn").value) : PL.sel;
      if (val == null || val === "") return;
      PL.checked = true; PL.ok = check(st, val); if (PL.ok) { PL.good++; PL.xp += 10; } drawPlayer();
    } else if (a === "next") {
      PL.i++; PL.sel = null; PL.typed = ""; PL.checked = false;
      if (PL.i >= PL.lesson.steps.length) { S.done[PL.lesson.id] = true; save(); }
      drawPlayer();
    } else if (a === "again") { startLesson(PL.lesson.id); drawPlayer(); }
  });
  app.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "typeIn") app.querySelector('[data-a="check"]')?.click(); });

  // ---------- Router ----------
  function route() {
    const [, page, id] = location.hash.split("/");
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === (page === "lekce" ? "" : page || "")));
    document.body.classList.toggle("playing", page === "lekce");
    if (page === "lekce" && LESSONS.some((l) => l.id === id)) { startLesson(id); drawPlayer(); }
    else { PL = null; app.innerHTML = `<div class="page">${page === "prehled" ? prehled() : page === "atlas" ? atlas() : home()}</div>`; }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();

  // světlý / tmavý režim
  const th = localStorage.getItem(KEY + ".theme"); if (th) document.documentElement.dataset.theme = th;
  document.getElementById("themeBtn").onclick = () => {
    const dark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "light" : "dark"; localStorage.setItem(KEY + ".theme", document.documentElement.dataset.theme);
  };
})();
