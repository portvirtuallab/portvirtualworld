/* Home page visuals: the spinning PVW globe (#globe) and the community cube (#cube).
   Both stop when off screen, start paused if the visitor prefers reduced motion, and have a pause button. */
const FAMILIES = [
  { icon: "i-container", color: "#00589C", name: "Port Terminals", desc: "Facilities where the vessel meets the shore: cargo handling, storage and intermodal connection." },
  { icon: "i-anchor", color: "#0092CF", name: "Services to Vessel", desc: "Nautical and operational assistance to the ship during its port call." },
  { icon: "i-truck", color: "#F3611B", name: "Transport Operators", desc: "Operators moving cargo to and from the port's hinterland." },
  { icon: "i-briefcase", color: "#F5B321", ink: "#061E43", name: "Trade Operators", desc: "Cargo owners and commercial players that generate the flows." },
  { icon: "i-bank", color: "#C3202B", name: "Public Administrations", desc: "Authorities that regulate, inspect and govern port activity." },
  { icon: "i-chip", color: "#00783A", name: "Digital Services", desc: "Providers of the digital layer that connects the whole community." },
  { icon: "i-gear", color: "#FFFFFF", ink: "#061E43", name: "Complementary Services", desc: "Support services that keep the port's daily operation running." }
];

/* Runs draw(dt, playing) each frame while the element is visible. */
function motion(el, btn, what, draw) {
  let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, visible = false, last = 0, raf = 0;
  const loop = now => { raf = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; if (draw(dt, playing) || playing) wake(); };
  const wake = () => { if (visible && !raf) { if (performance.now() - last > 100) last = performance.now(); raf = requestAnimationFrame(loop); } };
  const paint = () => { btn.textContent = playing ? "Pause" : "Play"; btn.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the ${what}`); };
  btn.addEventListener("click", () => { playing = !playing; paint(); wake(); });
  new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; wake(); }).observe(el);
  paint();
  return wake;
}

/* Horizontal drags turn the object; vertical swipes still scroll the page. */
function draggable(el, onMove, onEnd) {
  let x = null, y = 0, moved = 0;
  el.addEventListener("pointerdown", e => { if (e.button) return; x = e.clientX; y = e.clientY; moved = 0; });
  addEventListener("pointermove", e => {
    if (x === null) return;
    const dx = e.clientX - x, dy = e.clientY - y;
    moved += Math.abs(dx) + Math.abs(dy); x = e.clientX; y = e.clientY;
    if (moved > 5) { el.classList.add("grabbing"); onMove(dx, dy); }
  });
  const end = () => { if (x === null) return; x = null; el.classList.remove("grabbing"); if (onEnd) onEnd(); };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
  return () => moved > 5;
}

(function globe() {
  const cv = $("globe");
  if (!cv) return;
  const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) { cv.parentElement.hidden = true; return; }
  const VS = "attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}";
  const FS = `precision highp float;varying vec2 v;uniform sampler2D map;uniform float spin,px;
    const float R=.84;const float PI=3.14159265;
    vec3 surf(vec3 n){float lon=atan(n.x,n.z)+spin;return texture2D(map,vec2(lon/(2.*PI)+.5,acos(clamp(n.y,-1.,1.))/PI)).rgb;}
    float land(vec3 c){return smoothstep(.02,.3,1.-min(c.r,min(c.g,c.b)));}
    vec3 tilt(vec3 n){const float c=.9976,s=.0698;return vec3(n.x,c*n.y+s*n.z,c*n.z-s*n.y);}
    void main(){
      float r=length(v)/R;
      float glow=r>1.?exp(-(r-1.)*15.)*.62*smoothstep(1.19,1.06,r):0.;
      glow*=.7+.3*dot(normalize(v),normalize(vec2(-.5,.6)));
      vec4 halo=vec4(vec3(.30,.72,.95)*glow,glow);
      float a=1.-smoothstep(1.-px*1.5,1.,r);
      if(a<=0.){gl_FragColor=halo;return;}
      vec3 L=normalize(vec3(-.5,.62,.72));vec3 col=vec3(0.);vec3 n;
      for(int i=0;i<4;i++){
        vec2 o=vec2(i<2?-.25:.25,(i==0||i==2)?-.25:.25)*px;
        vec2 q=(v+o)/R;n=vec3(q,sqrt(max(0.,1.-dot(q,q))));col+=surf(tilt(n));
      }
      col*=.25;
      float m=land(col);
      vec3 n1=normalize(n+vec3(-.008,.010,0.)),n2=normalize(n-vec3(-.008,.010,0.));
      float bump=land(surf(tilt(n2)))-land(surf(tilt(n1)));
      float d=max(0.,dot(n,L));
      vec3 sea=mix(vec3(.72,.82,.93),vec3(1.),smoothstep(.0,.75,d));
      vec3 c=mix(sea,col*(.86+.26*d),m);
      c+=bump*.16;
      float spec=pow(max(0.,dot(reflect(-L,n),vec3(0.,0.,1.))),26.);
      c+=spec*mix(.10,.22,m);
      float rim=pow(1.-n.z,3.2);
      c=mix(c,vec3(.36,.72,.95),rim*.55);
      c*=.88+.12*smoothstep(-.1,.55,d);
      gl_FragColor=mix(halo,vec4(clamp(c,0.,1.),1.),a);
    }`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const uSpin = gl.getUniformLocation(pr, "spin"), uPx = gl.getUniformLocation(pr, "px");

  const img = new Image();
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    let spin = 0, v = 0, dragging = false;
    const draw = (dt, playing) => {
      // It slows down when the logo faces the visitor, so the brand stays readable.
      const off = Math.atan2(Math.sin(spin), Math.cos(spin));
      const cruise = playing ? -.62 * (1 - .78 * Math.exp(-((off / .6) ** 2))) : 0;
      if (!dragging) { v += (cruise - v) * Math.min(1, dt * 1.6); spin += v * dt; }
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(uSpin, spin); gl.uniform1f(uPx, 2 / cv.width);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return dragging || Math.abs(v) > .004;
    };
    const wake = motion(cv, $("globe-btn"), "globe", draw);
    draggable(cv, dx => { dragging = true; const d = -dx / cv.clientWidth * 2.6; spin += d; v = Math.max(-6, Math.min(6, d * 60)); wake(); }, () => { dragging = false; wake(); });
    new ResizeObserver(() => { const s = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (s && s !== cv.width) { cv.width = cv.height = s; draw(0, false); wake(); } }).observe(cv);
    cv.classList.add("ready");
  };
  img.src = GLOBE_MAP;
})();

(function cube() {
  const box = $("cube");
  if (!box) return;
  const stage = box.querySelector(".cube-stage");
  // Face: normal and the CSS rotation that points a plane that way (CSS y axis goes down).
  const FACES = [[[0, 0, 1], ""], [[0, 0, -1], "rotateY(180deg)"], [[1, 0, 0], "rotateY(90deg)"], [[-1, 0, 0], "rotateY(-90deg)"], [[0, -1, 0], "rotateX(90deg)"], [[0, 1, 0], "rotateX(-90deg)"]];
  const ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const mul = (a, b) => a.map(r => [0, 1, 2].map(c => r[0] * b[0][c] + r[1] * b[1][c] + r[2] * b[2][c]));
  const app = (a, p) => a.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);
  const rot = (ax, t) => { const c = Math.cos(t), s = Math.sin(t); return ax === 0 ? [[1, 0, 0], [0, c, -s], [0, s, c]] : ax === 1 ? [[c, 0, s], [0, 1, 0], [-s, 0, c]] : [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
  const cubies = [];
  for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) {
    if (!x && !y && !z) continue;
    const el = document.createElement("div"), p = [x, y, z];
    el.className = "cubie";
    el.innerHTML = FACES.map(([n, css], f) => {
      const ax = n.findIndex(Boolean), out = p[ax] === n[ax], [a, b] = p.filter((_, i) => i !== ax), k = (f * 3 + (a + 1) + (b + 1) * 2) % 7, F = FAMILIES[k];
      return `<div class="cf" style="transform:${css} translateZ(calc(var(--s) / 2))">${out ? `<i data-k="${k}" style="background:${F.color};color:${F.ink || "#fff"}">${ic(F.icon)}</i>` : ""}</div>`;
    }).join("");
    stage.append(el);
    cubies.push({ el, p, o: ID });
  }

  let size = 60, yaw = -38, pitch = -27, sway = 0, turn = null, wait = 1.2, queue = [], lastAx = -1;
  const put = (c, A) => {
    const o = A ? mul(A, c.o) : c.o, q = A ? app(A, c.p) : c.p, f = n => +n.toFixed(5);
    c.el.style.transform = `matrix3d(${[0, 1, 2].map(k => `${f(o[0][k])},${f(o[1][k])},${f(o[2][k])},0`).join(",")},${q.map(n => f(n * size)).join(",")},1)`;
  };
  const view = () => { stage.style.transform = `rotateX(${pitch.toFixed(2)}deg) rotateY(${(yaw + Math.sin(sway) * 9).toFixed(2)}deg)`; };
  const random = () => { let ax; do ax = Math.floor(Math.random() * 3); while (ax === lastAx); lastAx = ax; return { ax, at: Math.floor(Math.random() * 3) - 1, dir: Math.random() < .5 ? 1 : -1 }; };
  const draw = (dt, playing) => {
    if (playing) { sway += dt * .45; wait -= dt; }
    if (!turn && (queue.length || (playing && wait <= 0))) { turn = { ...(queue.shift() || random()), t: 0 }; turn.len = turn.fast ? .22 : .85; turn.set = cubies.filter(c => c.p[turn.ax] === turn.at); }
    if (turn) {
      turn.t = Math.min(1, turn.t + dt / turn.len);
      const e = turn.t < .5 ? 4 * turn.t ** 3 : 1 - (-2 * turn.t + 2) ** 3 / 2, A = rot(turn.ax, turn.dir * e * Math.PI / 2);
      if (turn.t < 1) turn.set.forEach(c => put(c, A));
      else { turn.set.forEach(c => { c.o = mul(A, c.o).map(r => r.map(Math.round)); c.p = app(A, c.p).map(Math.round); put(c); }); turn = null; wait = 1.1; }
    }
    view();
    return !!turn || queue.length > 0;
  };
  const wake = motion(box, $("cube-btn"), "cube", draw);
  const dragged = draggable(box, (dx, dy) => { yaw += dx * .5; pitch = Math.max(-60, Math.min(60, pitch - dy * .35)); view(); });
  new ResizeObserver(() => { size = Math.round(box.clientWidth / 5.5); stage.style.setProperty("--s", size + "px"); cubies.forEach(c => put(c)); view(); wake(); }).observe(box);
  $("cube-mix").addEventListener("click", () => {
    const n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 9;
    if (!queue.length) queue = Array.from({ length: n }, () => ({ ...random(), fast: true }));
    wake();
  });

  let on = -1;
  $("fam-list").innerHTML = FAMILIES.map((f, i) => `<button type="button" class="fam" data-k="${i}" aria-pressed="false"><i style="background:${f.color};color:${f.ink || "#fff"}">${ic(f.icon)}</i>${f.name}</button>`).join("");
  const pick = k => {
    on = on === k ? -1 : k;
    box.classList.toggle("focus", on >= 0);
    stage.querySelectorAll("i").forEach(s => s.classList.toggle("on", +s.dataset.k === on));
    $("fam-list").querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", i === on));
    $("fam-desc").innerHTML = on < 0 ? "Choose a family, or select a piece of the cube, to see what it does." : `<b>${FAMILIES[on].name}.</b> ${FAMILIES[on].desc}`;
  };
  $("fam-list").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(+b.dataset.k); });
  box.addEventListener("click", e => { const s = e.target.closest("i"); if (s && !dragged()) pick(+s.dataset.k); });
})();
