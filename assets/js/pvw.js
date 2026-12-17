/* Port Virtual World · shared behaviour: icons, theme, header and footer.
   <body data-base="../" data-page="home|port|corridor"> tells it where it is. */
const BASE = document.body.dataset.base || "./";
const PAGE = document.body.dataset.page || "home";
const BOOKLET = BASE + "assets/booklet/PVW-Booklet-v3.pdf";
const ic = id => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
const $ = id => document.getElementById(id);

document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="i-ship" viewBox="0 0 24 24"><path d="M3 15l1.5 4.5a2 2 0 001.9 1.3h11.2a2 2 0 001.9-1.3L21 15M4 15l8-3 8 3M12 12V4M9 6h6M6 15V9h12v6"/></symbol>
  <symbol id="i-plane" viewBox="0 0 24 24"><path d="M10 3.5a1.5 1.5 0 013 0V9l8 4.5v2l-8-2v4l2 1.5v1.5l-3.5-1L8 21v-1.5L10 18v-4l-8 2v-2L10 9V3.5z"/></symbol>
  <symbol id="i-train" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="13" rx="2"/><path d="M5 10h14M8 20l-2 2M16 20l2 2"/><circle cx="8.5" cy="13" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="13" r="1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-truck" viewBox="0 0 24 24"><path d="M2 6h11v9H2zM13 9h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></symbol>
  <symbol id="i-container" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="1"/><path d="M7 6v12M12 6v12M17 6v12"/></symbol>
  <symbol id="i-anchor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13a7 7 0 0014 0M5 13H3M19 13h2"/></symbol>
  <symbol id="i-car" viewBox="0 0 24 24"><path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11M4 11h16v5H4zM4 16v2M20 16v2"/><circle cx="7.5" cy="13.5" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13.5" r="1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-fuel" viewBox="0 0 24 24"><rect x="4" y="4" width="9" height="16" rx="1"/><path d="M4 10h9M13 8l3 2v7a1.5 1.5 0 003 0v-6l-2-2M4 20h9"/></symbol>
  <symbol id="i-cruise" viewBox="0 0 24 24"><path d="M4 16l1.3 3.5a2 2 0 001.9 1.3h9.6a2 2 0 001.9-1.3L20 16M5 16V8h9l5 8M8 8V5h3v3"/><circle cx="7" cy="11" r=".8" fill="currentColor" stroke="none"/><circle cx="10" cy="11" r=".8" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-oil" viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/></symbol>
  <symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></symbol>
  <symbol id="i-fish" viewBox="0 0 24 24"><path d="M4 12c3-5 10-5 14 0-4 5-11 5-14 0zM18 12l3-2v4l-3-2z"/><circle cx="8" cy="11" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-ferry" viewBox="0 0 24 24"><path d="M4 15l1.3 4a2 2 0 001.9 1.3h9.6a2 2 0 001.9-1.3L20 15M5 15V9h14v6M9 9V5h6v4"/></symbol>
  <symbol id="i-tracks" viewBox="0 0 24 24"><path d="M8 2v20M16 2v20M4 6h16M4 11h16M4 16h16M4 21h16"/></symbol>
  <symbol id="i-warehouse" viewBox="0 0 24 24"><path d="M3 21V9l9-5 9 5v12M3 21h18M7 21v-6h10v6M7 13h10"/></symbol>
  <symbol id="i-gate" viewBox="0 0 24 24"><path d="M4 21V5a1 1 0 011-1h4v17M20 21V5a1 1 0 00-1-1h-4v17M9 4h6M2 21h20M12 8v3"/></symbol>
  <symbol id="i-building" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/></symbol>
  <symbol id="i-bank" viewBox="0 0 24 24"><path d="M3 10l9-6 9 6M4 10v8M8 10v8M12 10v8M16 10v8M20 10v8M3 21h18M3 18h18"/></symbol>
  <symbol id="i-chip" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/></symbol>
  <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0112 0M16 5.5a3 3 0 010 5.8M18 20a6 6 0 00-3-5.2"/></symbol>
  <symbol id="i-briefcase" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18"/></symbol>
  <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M4 20C4 10 12 4 20 4c0 10-8 16-16 16zM4 20c3-6 7-9 12-11"/></symbol>
  <symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-tug" viewBox="0 0 24 24"><path d="M4 15l1.3 4a2 2 0 001.9 1.3h9.6a2 2 0 001.9-1.3L20 15M5 15v-4h10l4 4M8 11V7h3v4"/><path d="M14 9l4-2"/></symbol>
  <symbol id="i-rope" viewBox="0 0 24 24"><circle cx="12" cy="6" r="3"/><path d="M12 9v3M9 15a3 3 0 006 0 3 3 0 00-6 0zM12 18v3"/></symbol>
  <symbol id="i-crane" viewBox="0 0 24 24"><path d="M6 21V4h2l11 3M8 4l-2 3M17 7v4M17 11h-3v3h3M6 12h4M6 21h6"/></symbol>
  <symbol id="i-clipboard" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 011-1h4a1 1 0 011 1v1M9 10h6M9 14h6"/></symbol>
  <symbol id="i-recycle" viewBox="0 0 24 24"><path d="M7 7l2-3 2 3M9 4v7M17 10l1 3.5-3.5-.5M15 13l-3.5 6M7 16l-3 1 2 3M6 17l3.5-6"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/></symbol>
  <symbol id="i-box" viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></symbol>
  <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/></symbol>
  <symbol id="i-fire" viewBox="0 0 24 24"><path d="M12 3c1 3-1 5-1 7a3 3 0 006-1c2 2 3 4 3 7a8 8 0 01-16 0c0-4 3-6 4-9 2 1 3 2 4 1-1-2-1-4 0-6z"/></symbol>
  <symbol id="i-dredge" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="M12 7v14M6 13a6 6 0 0012 0M6 13H4M18 13h2"/></symbol>
  <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></symbol>
  <symbol id="i-teu" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="9" rx="1"/><path d="M7 8v9M12 8v9M17 8v9M3 8l2-3h14l2 3"/></symbol>
  <symbol id="i-pax" viewBox="0 0 24 24"><circle cx="12" cy="7" r="3"/><path d="M6 21a6 6 0 0112 0"/></symbol>
  <symbol id="i-percent" viewBox="0 0 24 24"><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M18 6L6 18"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></symbol>
  <symbol id="i-map" viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></symbol>
  <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 007 0l2-2a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-2 2a5 5 0 007 7l1-1"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L14 12l5 2v4a2 2 0 01-2 2A15 15 0 013 5a2 2 0 012-2z"/></symbol>
  <symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 3h8l10 10-8 8L3 11V3z"/><circle cx="7" cy="7" r="1.4" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-node" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5L6.5 15.5M12 7.5l5.5 8"/></symbol>
  <symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M4 20h16"/></symbol>
  <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></symbol>
  <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z"/></symbol>
</defs></svg>`);

(function header() {
  const here = document.body.dataset.port || "";
  const home = PAGE === "home" ? "" : BASE + "index.html";
  const el = document.createElement("header");
  el.className = "hdr";
  el.innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="wrap">
    <a class="brand" href="${BASE}index.html"><img src="${BASE}assets/img/pvw-logo-white.png" alt="Port Virtual World, home" width="84" height="42"></a>
    <nav aria-label="Main">
      <a href="${home}#ports">Ports</a><a href="${home}#compare">Compare</a><a href="${home}#method">Method</a>
      <a href="${BASE}corridor/index.html">Green corridor</a><a href="${home}#booklet">Booklet</a>
    </nav>
    <div class="hdr-tools">
      <select class="port-switch" id="port-switch" aria-label="Go to a port">
        <option value="">${here ? "All ports" : "Go to a port"}</option>
        ${PORTS.map(p => `<option value="${p.slug}" ${p.slug === here ? "selected" : ""}>${p.name}</option>`).join("")}
      </select>
      <button class="btn-icon" id="theme-btn" type="button"></button>
    </div></div>`;
  document.body.prepend(el);
  $("port-switch").addEventListener("change", e => {
    location.href = BASE + (e.target.value ? e.target.value + "/" : "") + "index.html";
  });
})();

(function footer() {
  const el = document.createElement("footer");
  el.className = "ftr";
  const ext = 'target="_blank" rel="noopener"';
  el.innerHTML = `<div class="wrap">
    <div class="ftr-top">
      <a href="https://www.escolaeuropea.eu" ${ext}><img src="${BASE}assets/img/escola-europea-logo-white.png" alt="Escola Europea – Intermodal Transport" width="110" height="92"></a>
      <address>Moll de Barcelona s/n · Jardins de l'Areté, 1<br>08039 Barcelona (Spain)<br><a href="tel:+34932986070">(+34) 93 298 6070</a> · <a href="mailto:info@escolaeuropea.eu">info@escolaeuropea.eu</a></address>
      <nav class="ftr-social" aria-label="Escola Europea online"><a href="https://www.linkedin.com/school/escola-europea-intermodal-transport/" ${ext}>LinkedIn</a><a href="https://www.instagram.com/escolaeuropeaeu/" ${ext}>Instagram</a><a href="https://www.facebook.com/ESCOLAEUROPEA/" ${ext}>Facebook</a><a href="https://www.youtube.com/@EscolaEuropea" ${ext}>YouTube</a><a href="https://www.pvl.one/" ${ext}>pvl.one</a></nav>
    </div>
    <div class="ftr-own">
      <p><b>Port Virtual World is a PVL.ONE development.</b> The platform, its design, methodology and content belong to Escola Europea – Intermodal Transport.</p>
      <nav class="ftr-links" aria-label="Port Virtual World"><a href="${BASE}corridor/index.html">Green corridor</a><a href="${BOOKLET}" download>Booklet (PDF)</a><a href="https://plika.org" ${ext}>plika.org</a></nav>
    </div>
    <ul class="ftr-acc" aria-label="Accreditations">
      <li><img class="iso" src="${BASE}assets/img/iso-9001.jpg" alt="ISO 9001:2015 certification, certificate 2821/26" width="220" height="119" loading="lazy"><p>Certified under <b>UNE-EN ISO 9001:2015</b> for training activities in transport and logistics.</p></li>
      <li><img src="${BASE}assets/img/pact-for-skills.png" alt="Pact for Skills Leader" width="300" height="125" loading="lazy"><p>Member of the <b>#PactForSkills</b>, the European Commission initiative for workers' skills in Europe.</p></li>
      <li><a href="https://www.accio.gencat.cat/ca/accio/processos-acreditacio/agents-suport-internacionalitzacio/" ${ext}><img src="${BASE}assets/img/accio-agent.png" alt="ACCIÓ Agent de Suport a la Internacionalització" width="150" height="77" loading="lazy"></a><p>Accredited by ACCIÓ as an <b>Agent de Suport a la Internacionalització</b>.</p></li>
    </ul>
    <div class="ftr-bottom">
      <span>© 2026 Escola Europea – Intermodal Transport. All rights reserved. Map data and other third-party material belong to their respective owners.<br>For education, training and research. Not an official operational, navigational, customs or commercial source.</span>
      <span class="ftr-legal"><a href="https://escolaeuropea.eu/legal-notice/" ${ext}>Legal notice</a><a href="https://escolaeuropea.eu/privacy-policy/" ${ext}>Privacy policy</a></span>
    </div></div>`;
  document.body.append(el);
})();

(function theme() {
  const root = document.documentElement, btn = $("theme-btn");
  function paint(v) {
    root.dataset.dark = v;
    btn.innerHTML = ic(v === "1" ? "i-sun" : "i-moon");
    btn.setAttribute("aria-label", v === "1" ? "Use light mode" : "Use dark mode");
    document.dispatchEvent(new CustomEvent("pvw:theme"));
  }
  paint(root.dataset.dark || "0");
  btn.addEventListener("click", () => {
    const v = root.dataset.dark === "1" ? "0" : "1";
    try { localStorage.setItem("pvw-dark", v); } catch (e) { /* private mode: theme lasts for this page only */ }
    paint(v);
  });
})();
