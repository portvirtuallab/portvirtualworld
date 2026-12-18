/* Port page renderer. Reads the data block of each <port>/index.html:
   CONFIG, LEAD, ARCHETYPES, DIMENSIONS, MODES, NODES, NAUTIC_SERVICES, TERMINALS
   and, optionally, SCENARIOS and SOURCES. */
(function () {
  const slug = document.body.dataset.port;
  const idx = PORTS.findIndex(p => p.slug === slug), P = PORTS[idx];
  const scenarios = typeof SCENARIOS !== "undefined" ? SCENARIOS : [
    { lens:"Capacity",   q:"…rail capacity doubles?",                    a:"Where does the bottleneck move: terminal, yard, slots or road?" },
    { lens:"Governance", q:"…one actor has no incentive to share data?", a:"What becomes incomplete, and who carries the risk?" },
    { lens:"Resilience", q:"…a route is disrupted?",                     a:"Which alternatives preserve service and sustainability?" }
  ];
  const sources = typeof SOURCES !== "undefined" ? SOURCES : null;
  const pending = v => /^pending/i.test(v);

  const ALL = {};
  TERMINALS.forEach(t => ALL[t.id] = t);
  Object.entries(NODES).forEach(([mode, list]) => list.forEach(n => ALL[n.id] = { ...n, mode, ...n.detail }));
  const items = Object.values(ALL);
  const prev = PORTS[(idx + PORTS.length - 1) % PORTS.length], next = PORTS[(idx + 1) % PORTS.length];

  const nav = [["modes","Terminals"],["map","Map"],["layers","Two layers"],["archetypes","Archetypes"],["scenarios","Scenarios"],["lead","Community lead"]];
  if (sources) nav.push(["sources","Sources"]);

  $("main").innerHTML = `
  <div class="wrap p-hero">
    <div class="p-banner"><img src="./images/banner-${slug}.jpg" alt="Illustrated skyline of the Port of ${P.name}" width="1706" height="922"></div>
    <div class="p-intro">
      <div>
        <span class="badge ${P.status[1]}">${P.status[0]}</span>
        <h1>${CONFIG.community.name}</h1>
        <p>${CONFIG.hero.sub}</p>
      </div>
      <a class="btn btn-navy" href="../corridor/index.html?from=${slug}">Connect to another port ${ic("i-arrow")}</a>
    </div>
  </div>
  <div class="statbar"><dl class="wrap">${CONFIG.community.stats.map(s =>
    `<div><dt>${s.lbl}</dt><dd class="${pending(s.val) ? "pend" : ""}">${s.val}</dd></div>`).join("")}</dl>
    ${CONFIG.community.note ? `<div class="wrap statnote"><p>${CONFIG.community.note}</p></div>` : ""}</div>
  <nav class="subnav" aria-label="On this page"><div class="wrap">${nav.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join("")}</div></nav>

  <section class="sec" id="modes"><div class="wrap">
    <div class="sec-head"><h2>Terminals and transport nodes</h2><span class="count" id="t-count" aria-live="polite"></span></div>
    <p class="lede">Open any card for the operator profile: specifications, equipment, operators and, where available, carbon footprint.</p>
    <div class="tools">
      <input class="search" id="t-search" type="search" placeholder="Search terminal or operator" aria-label="Search terminals, operators or equipment">
      <button class="chip" type="button" data-mode="" aria-pressed="true">All modes</button>
      ${MODES.map(m => `<button class="chip" type="button" data-mode="${m.id}" data-m="${m.id}" aria-pressed="false">${ic(m.icon)} ${m.name.split(" / ")[0]}</button>`).join("")}
    </div>
    <div id="modes-rows"></div>
  </div></section>

  <section class="sec alt" id="map"><div class="wrap">
    <div class="sec-head"><h2>Port map</h2></div>
    <p class="lede">Select a marker to open its profile.</p>
    <div id="the-map"></div>
    <p class="note">${items.filter(t => Number.isFinite(t.lat)).length} of ${items.length} nodes located. Positions are indicative, not concession boundaries.</p>
    <h3 class="sub-h">Nautical and port services</h3>
    <ul class="naut">${NAUTIC_SERVICES.map(s => `<li>${ic(s.icon)}<div><b>${s.name}</b><span>${s.sub}</span></div></li>`).join("")}</ul>
  </div></section>

  <section class="sec" id="layers"><div class="wrap">
    <div class="sec-head"><h2>${P.name} in two layers</h2></div>
    <p class="lede">The simplified Port Virtual Lab configuration: first the transport services that connect the port, then the operators who work on top of them. The same two layers apply to every port.</p>
    <div class="layer"><h3>Layer 2 · Operators</h3><ul>
      <li>${ic("i-box")}<div><b>PlayForwarding</b><span>Freight forwarder</span></div></li>
      <li>${ic("i-clipboard")}<div><b>PlayShippingAgent</b><span>Shipping agent</span></div></li>
      <li>${ic("i-bank")}<div><b>Bank</b><span>Trade finance</span></div></li>
      <li>${ic("i-check")}<div><b>Insurer</b><span>Cargo cover</span></div></li></ul></div>
    <div class="layer"><h3>Layer 1 · Transport services</h3><ul>
      ${MODES.map(m => `<li>${ic(m.icon)}<div><b>${m.name.split(" / ")[0]}</b><span>${m.company}</span></div></li>`).join("")}</ul></div>
  </div></section>

  <section class="sec alt" id="archetypes"><div class="wrap">
    <div class="sec-head"><h2>Seven operator archetypes, four dimensions</h2></div>
    <p class="lede">Every community uses the same seven families, and each operator is described in the same four dimensions. That is what makes ports comparable.</p>
    <div class="arch">${ARCHETYPES.map(a => `<details><summary>${ic(a.icon)} ${a.name}</summary><p>${a.desc}</p><p>${a.tags.join(" · ")}</p></details>`).join("")}</div>
    <div class="grid g4" style="margin-top:2rem">${DIMENSIONS.map(d => `<div class="card"><h3>${d.tag} · ${d.name}</h3><p>${d.desc}</p></div>`).join("")}</div>
  </div></section>

  <section class="sec" id="scenarios"><div class="wrap">
    <div class="sec-head"><h2>What happens to ${P.name} if…</h2></div>
    <p class="lede">A scenario is a question to test together, not a measured result.</p>
    <div class="grid g3">${scenarios.map(s => `<div class="card"><span class="badge info">${s.lens}</span><h3 style="margin-top:.7rem">${s.q}</h3><p>${s.a}</p></div>`).join("")}</div>
  </div></section>

  <section class="sec alt" id="lead"><div class="wrap">
    <div class="sec-head"><h2>Community lead</h2></div>
    <div class="card lead" id="lead-card"></div>
  </div></section>

  ${sources ? `<section class="sec" id="sources"><div class="wrap">
    <div class="sec-head"><h2>Sources and status</h2></div>
    <p class="lede">${sources.intro}</p>
    <ul class="src">${sources.list.map(s => `<li><a href="${s.href}" target="_blank" rel="noopener">${s.label}</a>${s.note ? ` · ${s.note}` : ""}</li>`).join("")}</ul>
  </div></section>` : ""}

  <div class="sec"><div class="wrap pager">
    <a class="btn btn-line" href="../${prev.slug}/index.html">← ${prev.name}</a>
    <a class="btn btn-yellow" href="${BOOKLET}" download>${ic("i-download")} Download the PVW booklet</a>
    <a class="btn btn-line" href="../${next.slug}/index.html">${next.name} →</a>
  </div></div>
  <dialog class="drawer" id="drawer" aria-labelledby="d-name"></dialog>`;

  /* Community lead */
  (function () {
    const person = LEAD, box = $("lead-card");
    const avatar = `<div class="avatar" aria-hidden="true">${person.initials}</div>`;
    box.innerHTML = (person.photo ? `<img class="avatar" src="${person.photo}" alt="${person.name}">` : avatar) + `
      <div><h3>${person.name}${person.simulated ? ' <span class="badge info">Simulated character</span>' : ""}</h3>
      <div class="role">${person.title}</div><p>${person.bio}</p>
      <div class="links">${person.contacts.map(c => `<a href="${c.href}" target="_blank" rel="noopener">${c.label}</a>`).join("")}</div></div>`;
    const img = box.querySelector("img");
    if (img) img.addEventListener("error", () => { img.outerHTML = avatar; });
  })();

  /* Cards, search and mode filter */
  let mode = "", term = "";
  const plain = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const hay = t => plain([t.name, t.subtitle, ...(t.operators || []), ...(t.equipment || []).map(e => e.label), ...(t.specs || []).map(s => s.v)].join(" "));
  const card = t => `<button class="t-card" type="button" data-id="${t.id}" data-m="${t.mode || "maritime"}">
      <span class="t-top"><span class="t-ico">${ic(t.icon)}</span><span><b>${t.name}</b><small>${t.subtitle}</small></span></span>
      ${t.specs && t.specs.length ? `<span class="t-facts">${t.specs.slice(0, 2).map(s => `<span><i>${s.k}</i><b>${s.v}</b></span>`).join("")}</span>` : ""}
    </button>`;
  function render() {
    let n = 0;
    $("modes-rows").innerHTML = MODES.filter(m => !mode || m.id === mode).map(m => {
      const list = items.filter(t => t.mode === m.id && (!term || hay(t).includes(term)));
      n += list.length;
      if (term && !list.length) return "";
      return `<div class="mode" data-m="${m.id}"><div class="mode-h"><span class="m-ico">${ic(m.icon)}</span><h3>${m.name}</h3><span>${m.company}</span></div>
        ${list.length ? `<div class="t-grid">${list.map(card).join("")}</div>` : '<p class="empty">No nodes mapped yet.</p>'}
        <p class="svc"><b>Services:</b> ${m.services.join(" · ")}</p></div>`;
    }).join("") || '<p class="empty">No terminal matches this search. Try another word or choose “All modes”.</p>';
    $("t-count").textContent = `${n} of ${items.length} shown`;
  }
  $("t-search").addEventListener("input", e => { term = plain(e.target.value.trim()); render(); });
  document.querySelectorAll(".chip[data-mode]").forEach(b => b.addEventListener("click", () => {
    mode = b.dataset.mode;
    document.querySelectorAll(".chip[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b));
    render();
  }));
  $("modes-rows").addEventListener("click", e => { const c = e.target.closest(".t-card"); if (c) openDrawer(c.dataset.id); });
  render();

  /* Operator drawer (native dialog: focus handling and Esc included) */
  const dlg = $("drawer");
  function openDrawer(id) {
    const t = ALL[id], c = t.carbon;
    const rows = list => `<dl class="rows">${list.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;
    dlg.innerHTML = `<div class="d-top">${ic(t.icon)}<div><h2 id="d-name">${t.name}</h2><p>${t.subtitle}</p></div><button class="d-close" type="button" aria-label="Close">✕</button></div>
    <div class="d-body">
      ${t.specs && t.specs.length ? `<section><h3>Specifications</h3>${rows(t.specs.map(s => [s.k, s.v]))}</section>` : ""}
      ${t.equipment && t.equipment.length ? `<section><h3>Equipment${t.source ? "" : ' <span class="badge info">Indicative</span>'}</h3>${rows(t.equipment.map(e => [e.label, e.count]))}</section>` : ""}
      ${c ? `<section><h3>Carbon footprint <span class="badge info">Learning data</span></h3>${rows([["Annual CO₂", c.co2], ["Fuel path", c.fuel], ["Shore power (OPS)", c.ops], ["EU ETS exposure", c.ets]])}</section>` : ""}
      ${t.status ? `<section><h3>Operational snapshot <span class="badge info">Example, not live</span></h3>${rows([["Vessels", t.status.vessels], ["Gate", t.status.gate], ["Trains", t.status.trains]])}</section>` : ""}
      ${t.operators && t.operators.length ? `<section><h3>Operators</h3><div class="ops">${t.operators.map(o => `<span>${o}</span>`).join("")}</div></section>` : ""}
      ${t.source ? `<p class="note" style="margin:0">${t.remark ? t.remark + " " : ""}Source: <a href="${t.source}" target="_blank" rel="noopener">Ports of Genoa</a>. Pending validation with the community.</p>` : ""}
    </div>`;
    dlg.showModal();
    dlg.scrollTop = 0;
  }
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".d-close")) dlg.close(); });

  /* Map */
  (function () {
    if (typeof L === "undefined") { $("the-map").innerHTML = '<div class="map-fallback">The map could not load. Check your connection and reload the page.</div>'; return; }
    const map = L.map("the-map", { scrollWheelZoom:false }).setView(CONFIG.map.center, CONFIG.map.zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom:19 }).addTo(map);
    const css = getComputedStyle(document.documentElement), color = css.getPropertyValue("--accent-deep").trim(), mcol = m => css.getPropertyValue("--m-" + m).trim() || color;
    items.forEach(t => {
      if (!Number.isFinite(t.lat) || !Number.isFinite(t.lng)) return;
      L.circleMarker([t.lat, t.lng], { radius:10, fillColor:mcol(t.mode || "maritime"), color:"#fff", weight:3, fillOpacity:1 }).addTo(map)
        .bindTooltip(`<b>${t.name}</b><br>${t.subtitle}`, { direction:"top", offset:[0, -8] })
        .on("click", () => openDrawer(t.id));
    });
  })();

  /* Section highlight */
  const links = [...document.querySelectorAll(".subnav a")];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }), { rootMargin:"-25% 0px -65% 0px" });
  nav.forEach(n => spy.observe($(n[0])));
  if (location.hash && $(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
})();
