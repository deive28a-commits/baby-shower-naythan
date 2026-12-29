// Dibuja el cielo, las montañas y la carretera con curvas (portada, vista desde la cabina y viaje).
const Paisaje = (() => {
  const mez = (a, b, t) => a + (b - a) * t, lim = n => Math.max(0, Math.min(1, n));
  const azar = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const TAU = Math.PI * 2;

  // Cada color en tres momentos: día, atardecer dorado y noche
  const TONOS = {
    cielo1: ["#3f97d6", "#2c6a9e", "#081a33"], cielo2: ["#9bd2f2", "#a3c6cf", "#153c64"], cielo3: ["#eef9fc", "#fbdc92", "#3d739c"],
    nube: ["#ffffff", "#fdebc0", "#2a5179"], nubeS: ["#dceef8", "#ecd094", "#21456b"],
    monte1: ["#b5d2e4", "#9fb6b8", "#214a70"], monte2: ["#86b4cf", "#7596a0", "#19405f"], nieve: ["#f7fcff", "#fff0c8", "#4a7396"],
    loma1: ["#b3d890", "#bdbf6c", "#23525a"], loma2: ["#8cc673", "#94a858", "#1c454d"], pasto1: ["#74b660", "#7d984b", "#173b42"], pasto2: ["#4f9350", "#586f38", "#0f2a31"],
    copa1: ["#86c46a", "#a3ad55", "#28585a"], copa2: ["#4f9a55", "#6b8242", "#1a4247"], pino1: ["#4c9270", "#66804f", "#1d4a50"], pino2: ["#357458", "#4a6340", "#143a40"],
    tronco: ["#8a6242", "#7a5434", "#2f3a40"], berma: ["#e8dcc2", "#dfc48c", "#44606c"],
    asf1: ["#76838f", "#75736c", "#33485a"], asf2: ["#59656f", "#575650", "#22323f"], linea: ["#ffffff", "#fff3d0", "#c9dbe6"], raya: ["#ffd45e", "#ffd166", "#f2c14e"]
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const T = Object.fromEntries(Object.entries(TONOS).map(([k, v]) => [k, v.map(rgb)]));
  const paleta = hora => { const i = hora < 1 ? 0 : 1, t = lim(hora - i); return Object.fromEntries(Object.entries(T).map(([k, v]) => [k, `rgb(${v[i].map((c, n) => Math.round(mez(c, v[i + 1][n], t)))})`])); };

  const lienzo = c => {
    const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h];
  };
  const grad = (g, y0, y1, ...c) => { const r = g.createLinearGradient(0, y0, 0, y1); c.forEach((k, i) => r.addColorStop(i / (c.length - 1), k)); return r; };
  const bola = (g, x, y, r) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); };

  function nube(g, x, y, s, C, oso) {
    const forma = dy => { g.beginPath();
      if (oso) { bola(g, x, y - 26 * s + dy, 27 * s); bola(g, x - 22 * s, y - 48 * s + dy, 11 * s); bola(g, x + 22 * s, y - 48 * s + dy, 11 * s); bola(g, x - 34 * s, y - 6 * s + dy, 16 * s); bola(g, x + 36 * s, y - 5 * s + dy, 15 * s); }
      else { bola(g, x - 32 * s, y - 10 * s + dy, 17 * s); bola(g, x - 6 * s, y - 24 * s + dy, 26 * s); bola(g, x + 26 * s, y - 14 * s + dy, 20 * s); }
      g.roundRect(x - 56 * s, y - 16 * s + dy, 112 * s, 24 * s, 12 * s); g.fill(); };
    g.fillStyle = C.nubeS; forma(5 * s); g.fillStyle = C.nube; forma(0);
  }
  function cielo(g, w, h, hor, hora, C, x = 0) {
    g.fillStyle = grad(g, 0, hor, C.cielo1, C.cielo2, C.cielo3); g.fillRect(0, 0, w, h);
    const est = lim(hora - 1.05);
    if (est) { for (let i = 0; i < 90; i++) { g.globalAlpha = est * (.35 + azar(i + 5) * .65); g.fillStyle = i % 6 ? "#fff" : "#ffe6a3"; g.beginPath(); g.arc(azar(i) * w, azar(i + 200) * hor * .85, .6 + azar(i + 400) * 1.2, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    if (hora < 1.35) { const sx = w * .84, sy = mez(hor * .55, hor * 1.02, lim(hora / 1.3) ** 1.3), r = 27;
      const a = g.createRadialGradient(sx, sy, r * .6, sx, sy, r * 6); a.addColorStop(0, "rgba(255,236,170,.75)"); a.addColorStop(1, "rgba(255,236,170,0)"); g.fillStyle = a; g.fillRect(sx - r * 6, sy - r * 6, r * 12, r * 12);
      g.fillStyle = "#fff0b8"; g.beginPath(); g.arc(sx, sy, r, 0, TAU); g.fill(); }
    if (hora > 1.1) { const t = lim((hora - 1.1) / .9), lx = w * .86, ly = mez(hor * .8, 104, t); g.globalAlpha = t;
      const a = g.createRadialGradient(lx, ly, 10, lx, ly, 90); a.addColorStop(0, "rgba(255,244,205,.4)"); a.addColorStop(1, "rgba(255,244,205,0)"); g.fillStyle = a; g.fillRect(lx - 90, ly - 90, 180, 180);
      g.fillStyle = "#fff3cd"; g.beginPath(); g.arc(lx, ly, 22, 0, TAU); g.fill(); g.fillStyle = "#ead9a6"; g.beginPath(); bola(g, lx - 7, ly - 4, 4.5); bola(g, lx + 7, ly + 7, 3.4); bola(g, lx + 5, ly - 9, 2.4); g.fill(); g.globalAlpha = 1; }
    const paso = 330, ox = x * .08; g.globalAlpha = mez(1, .55, lim(hora - 1));
    for (let i = Math.floor(ox / paso) - 1; i * paso - ox < w + 200; i++) nube(g, i * paso + azar(i + 31) * 140 - ox + 40, hor * mez(.5, .8, azar(i + 77)), mez(.55, .95, azar(i + 9)), C, false);
    g.globalAlpha = 1;
  }
  function sierra(g, w, base, alto, paso, ox, sem, color, nieve) {
    const i0 = Math.floor(ox / paso) - 2, n = Math.ceil(w / paso) + 5, px = i => i * paso + azar(i + sem + 50) * paso * .4 - ox, py = i => base - alto * (((i % 2) + 2) % 2 ? mez(.62, 1, azar(i + sem)) : mez(.08, .35, azar(i + sem)));
    const P = Array.from({ length: n }, (_, k) => [px(i0 + k), py(i0 + k), i0 + k]);
    g.fillStyle = color; g.beginPath(); g.moveTo(P[0][0], base + 60);
    P.forEach(([x, y], k) => { if (!k) return g.lineTo(x, y); const [a, b] = P[k - 1]; g.bezierCurveTo(mez(a, x, .45), b, mez(a, x, .62), y, x, y); });
    g.lineTo(P[n - 1][0], base + 60); g.fill();
    if (nieve) { g.fillStyle = nieve; for (const [x, y, i] of P) if (((i % 2) + 2) % 2 && base - y > alto * .74) { const s = alto * .2; g.beginPath(); g.moveTo(x - s * 1.05, y + s * .72); g.quadraticCurveTo(x - s * .5, y + 1, x, y + .5); g.quadraticCurveTo(x + s * .55, y + 1, x + s * 1.1, y + s * .7); g.lineTo(x + s * .5, y + s * .52); g.lineTo(x + s * .15, y + s * .95); g.lineTo(x - s * .3, y + s * .5); g.lineTo(x - s * .65, y + s * .9); g.fill(); } }
  }
  function arbol(g, x, y, s, tipo, C) {
    g.fillStyle = "rgba(10,30,45,.16)"; g.beginPath(); g.ellipse(x + s * .1, y, s * .3, s * .055, 0, 0, TAU); g.fill();
    g.fillStyle = C.tronco; g.fillRect(x - s * .035, y - s * .32, s * .07, s * .32);
    if (tipo) { for (const [b, a, m] of [[.12, .5, .27], [.34, .74, .215], [.56, 1, .155]]) { const yb = y - s * b, ya = y - s * a;
        g.fillStyle = C.pino1; g.beginPath(); g.moveTo(x, ya); g.quadraticCurveTo(x - s * m * .35, mez(ya, yb, .6), x - s * m, yb); g.quadraticCurveTo(x, yb + s * .06, x + s * m, yb); g.quadraticCurveTo(x + s * m * .35, mez(ya, yb, .6), x, ya); g.fill();
        g.fillStyle = C.pino2; g.beginPath(); g.moveTo(x, ya); g.quadraticCurveTo(x + s * m * .35, mez(ya, yb, .6), x + s * m, yb); g.quadraticCurveTo(x + s * m * .5, yb + s * .035, x + s * .02, yb + s * .03); g.fill(); } }
    else { g.fillStyle = C.copa2; g.beginPath(); bola(g, x, y - s * .62, s * .27); bola(g, x - s * .19, y - s * .46, s * .2); bola(g, x + s * .2, y - s * .47, s * .21); g.fill();
      g.fillStyle = C.copa1; g.beginPath(); bola(g, x - s * .05, y - s * .68, s * .2); bola(g, x - s * .2, y - s * .51, s * .14); bola(g, x + s * .13, y - s * .56, s * .11); g.fill(); }
  }
  function flor(g, x, y, s, color) { g.strokeStyle = "rgba(40,95,60,.8)"; g.lineWidth = s * .16; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - s * 1.6); g.stroke(); g.fillStyle = color; g.beginPath(); for (let i = 0; i < 5; i++) bola(g, x + Math.cos(i * TAU / 5) * s * .5, y - s * 1.7 + Math.sin(i * TAU / 5) * s * .5, s * .36); g.fill(); g.fillStyle = "#f2b632"; g.beginPath(); g.arc(x, y - s * 1.7, s * .3, 0, TAU); g.fill(); }
  const FLORES = ["#ffffff", "#5fa8de", "#ffe08a"];

  function lomas(g, w, h, y, ox, color) { g.fillStyle = color; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, y(x + ox)); g.lineTo(w + 12, h); g.fill(); }
  // Carretera lejana que sube serpenteando por una loma
  function serpentina(g, x0, y0, y1, anc, giro, C) {
    const p = t => [x0 + Math.sin(t * 10.5 + giro) * mez(78, 9, t ** .75), mez(y0, y1, t ** .8), mez(anc, 1.2, t ** .7)];
    for (const [col, k] of [[C.berma, 1.45], [C.asf1, 1]]) { g.fillStyle = col; g.beginPath(); for (let i = 0; i <= 44; i++) { const [x, y, a] = p(i / 44); g.lineTo(x - a * k, y); } for (let i = 44; i >= 0; i--) { const [x, y, a] = p(i / 44); g.lineTo(x + a * k, y); } g.fill(); }
  }
  function farol(g, x, y, s, noche) {
    if (noche) { const r = s * .95, a = g.createRadialGradient(x + s * .2, y - s * .9, 2, x + s * .2, y - s * .9, r); a.addColorStop(0, `rgba(255,224,140,${.6 * noche})`); a.addColorStop(1, "rgba(255,224,140,0)"); g.fillStyle = a; g.fillRect(x + s * .2 - r, y - s * .9 - r, r * 2, r * 2); }
    g.strokeStyle = "#2b4358"; g.lineWidth = s * .045; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - s * .82); g.quadraticCurveTo(x, y - s, x + s * .2, y - s * .97); g.stroke();
    g.fillStyle = noche > .2 ? "#ffe9a8" : "#eef6fa"; g.beginPath(); g.ellipse(x + s * .2, y - s * .92, s * .085, s * .05, 0, 0, TAU); g.fill();
  }
  function casa(g, x, y, s, noche) {   // el lugar de la fiesta
    if (noche) { const a = g.createRadialGradient(x, y - s * .4, 4, x, y - s * .4, s * 1.2); a.addColorStop(0, `rgba(255,214,120,${.5 * noche})`); a.addColorStop(1, "rgba(255,214,120,0)"); g.fillStyle = a; g.fillRect(x - s * 1.2, y - s * 1.6, s * 2.4, s * 2.4); }
    g.fillStyle = "#fff4dc"; g.fillRect(x - s * .5, y - s * .55, s, s * .55); g.fillStyle = "#ecd9b0"; g.fillRect(x + s * .3, y - s * .55, s * .2, s * .55);
    g.fillStyle = "#2a6a9c"; g.beginPath(); g.moveTo(x - s * .6, y - s * .53); g.lineTo(x - s * .4, y - s * .92); g.lineTo(x + s * .4, y - s * .92); g.lineTo(x + s * .6, y - s * .53); g.fill(); g.fillStyle = "#1f527c"; g.beginPath(); g.moveTo(x + s * .22, y - s * .53); g.lineTo(x + s * .14, y - s * .92); g.lineTo(x + s * .4, y - s * .92); g.lineTo(x + s * .6, y - s * .53); g.fill();
    g.fillStyle = "#8a5a33"; g.beginPath(); g.roundRect(x - s * .1, y - s * .34, s * .2, s * .34, [s * .1, s * .1, 0, 0]); g.fill();
    g.fillStyle = "#ffd873"; for (const d of [-.38, .2]) { g.beginPath(); g.roundRect(x + s * d, y - s * .38, s * .17, s * .19, s * .03); g.fill(); }
    g.strokeStyle = "#5f3d22"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - s * .6, y - s * .5); g.quadraticCurveTo(x, y - s * .3, x + s * .6, y - s * .5); g.stroke();
    for (let i = 1; i < 10; i++) { const t = i / 10; g.fillStyle = ["#ffe08a", "#8fd0f5", "#fff"][i % 3]; g.beginPath(); g.arc(x - s * .6 + s * 1.2 * t, y - s * .5 + s * .4 * t * (1 - t) * .98 + 3, s * .026, 0, TAU); g.fill(); }
    [[-.72, .95, "#4c9bd6"], [-.6, 1.1, "#fff0cc"], [-.84, 1.14, "#f2b632"]].forEach(([a, b, c]) => { g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x - s * .66, y - s * .3); g.lineTo(x + s * a, y - s * b); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(x + s * a, y - s * b - s * .1, s * .085, s * .105, 0, 0, TAU); g.fill(); });
  }

  /* ---- viaje: carretera ondulada vista de lado ---- */
  const forma = (w, h, piso) => {
    const base = h - piso * .4 - 26, A = piso * .13, y = X => base + A * (Math.sin(X / 205) * .66 + Math.sin(X / 470 + 1.2) * .34);
    return { y, g: X => piso * mez(.2, .32, lim((y(X) - base + A) / (2 * A))) };
  };
  function viaje(c, x, p, piso, fin) {   // fin: dónde queda la última parada
    const [g, w, h] = lienzo(c), hora = lim(p / 1.7) + lim((p - 1.8) / 1.1), C = paleta(hora), noche = lim(hora - 1), hor = h - piso * .92, v = forma(w, h, piso);
    cielo(g, w, h, hor, hora, C, x);
    sierra(g, w, hor + 26, piso * .8, 170, x * .12, 3, C.monte1, C.nieve); sierra(g, w, hor + 34, piso * .5, 120, x * .2, 90, C.monte2);
    const l1 = X => hor + 14 - piso * .16 * Math.sin(X / 180) - piso * .07 * Math.sin(X / 71 + 2), o1 = x * .38; lomas(g, w, h, l1, o1, C.loma1);
    for (let i = Math.floor(o1 / 520) - 1; i * 520 - o1 < w + 200; i++) { const X = i * 520 + 283; serpentina(g, X - o1, h - piso * .52, l1(X) + 2, 10, i * 2, C); }
    for (let i = Math.floor(o1 / 74) - 1; i * 74 - o1 < w + 60; i++) { const X = i * 74 + azar(i + 3) * 40, m = ((X - 283) % 520 + 520) % 520; if (azar(i + 61) > .35 && m > 60 && m < 460) arbol(g, X - o1, l1(X) + 5, piso * mez(.15, .23, azar(i)), azar(i + 8) > .5, C); }
    const l2 = X => h - piso * .66 - piso * .07 * Math.sin(X / 130 + 1) - piso * .04 * Math.sin(X / 47), o2 = x * .7; lomas(g, w, h, l2, o2, C.loma2);
    for (let i = Math.floor(o2 / 96) - 1; i * 96 - o2 < w + 90; i++) { const X = i * 96 + azar(i + 13) * 60; if (azar(i + 23) > .3) arbol(g, X - o2, l2(X) + 8, piso * mez(.28, .44, azar(i + 2)), azar(i + 40) > .55, C); }
    // pasto junto a la vía
    g.fillStyle = grad(g, h - piso * .62, h, C.pasto1, C.pasto2); g.beginPath(); g.moveTo(0, h); for (let s = 0; s <= w + 8; s += 8) g.lineTo(s, v.y(s + x) - v.g(s + x) * .5 - piso * .07); g.lineTo(w + 8, h); g.fill();
    const llega = fin + w * .5 + Math.min(w * .26, 330); casa(g, llega - x, v.y(llega) - v.g(llega) * .5 - 2, piso * .52, noche);
    for (let i = Math.floor(x / 430) - 1; i * 430 - x < w + 120; i++) { const X = i * 430 + 120; if (Math.abs(X - llega) > piso * .6) farol(g, X - x, v.y(X) - v.g(X) * .5 - 3, piso * .5, noche); }
    const cinta = (k, col) => { g.fillStyle = col; g.beginPath(); for (let s = -8; s <= w + 8; s += 8) g.lineTo(s, v.y(s + x) - v.g(s + x) * k); for (let s = w + 8; s >= -8; s -= 8) g.lineTo(s, v.y(s + x) + v.g(s + x) * k); g.fill(); };
    cinta(.58, C.berma); cinta(.5, grad(g, h - piso * .75, h, C.asf1, C.asf2));
    const borde = k => { g.strokeStyle = C.linea; g.lineWidth = 2; g.beginPath(); for (let s = -8; s <= w + 8; s += 8) g.lineTo(s, v.y(s + x) + v.g(s + x) * k); g.stroke(); }; borde(-.42); borde(.42);
    g.fillStyle = C.raya; for (let i = Math.floor(x / 84) - 1; i * 84 - x < w; i++) { g.beginPath(); for (let k = 0; k <= 6; k++) { const X = i * 84 + k * 7; g.lineTo(X - x, v.y(X) - v.g(X) * .028); } for (let k = 6; k >= 0; k--) { const X = i * 84 + k * 7; g.lineTo(X - x, v.y(X) + v.g(X) * .028); } g.fill(); }
    // primer plano
    const o3 = x * 1.18; for (let i = Math.floor(o3 / 38) - 1; i * 38 - o3 < w + 40; i++) { const X = i * 38 + azar(i) * 22 - o3; g.fillStyle = C.pasto2; g.beginPath(); g.ellipse(X, h + 5, 30, 12 + azar(i + 7) * 13, 0, 0, TAU); g.fill(); if (azar(i + 90) > .5) { g.globalAlpha = mez(1, .6, noche); flor(g, X, h - 3, 5 + azar(i + 4) * 2.5, FLORES[Math.floor(azar(i + 55) * 3)]); g.globalAlpha = 1; } }
    return v;
  }

  /* ---- portada ---- */
  function portada(c) {
    const [g, w, h] = lienzo(c), C = paleta(0), hor = h * .47;
    cielo(g, w, h, hor, 0, C, 60); sierra(g, w, hor + 20, h * .17, 190, 40, 3, C.monte1, C.nieve); sierra(g, w, hor + 30, h * .1, 130, 20, 90, C.monte2);
    const l1 = X => hor + 18 - 26 * Math.sin(X / 170 + .6) - 9 * Math.sin(X / 60); lomas(g, w, h, l1, 0, C.loma1);
    const sx = w * .5 + Math.min(w * .3, 340); serpentina(g, sx, h * .66, l1(sx) + 2, 20, 1, C);
    for (let i = 0; i * 62 < w + 60; i++) { const X = i * 62 + azar(i) * 30; if (Math.abs(X - sx) > 84) arbol(g, X, l1(X) + 8, mez(40, 72, azar(i + 5)), azar(i + 8) > .5, C); }
    lomas(g, w, h, X => h * .625 - 9 * Math.sin(X / 140 + 2), 0, C.pasto1);
    for (let i = 0; i * 34 < w; i++) flor(g, i * 34 + azar(i) * 26, h * .66 + azar(i + 9) * 10, 5 + azar(i + 3) * 2, FLORES[i % 3]);
    const via = X => h * .685 + 5 * Math.sin(X / 210); lomas(g, w, h, X => via(X) - 9, 0, C.berma); lomas(g, w, h, via, 0, grad(g, h * .68, h, C.asf1, C.asf2));
    g.strokeStyle = C.linea; g.lineWidth = 3; g.beginPath(); for (let X = 0; X <= w + 10; X += 10) g.lineTo(X, via(X) + 11); g.stroke();
    g.fillStyle = C.raya; for (let X = -30; X < w; X += 150) { g.beginPath(); g.roundRect(X, h * .905, 84, 8, 4); g.fill(); }
  }

  /* ---- vista desde la cabina ---- */
  const curva = s => Math.sin(s * .0105) * 1.05 + Math.sin(s * .024 + 1.8) * .6;
  function cabina(c, pos) {
    const [g, w, h] = lienzo(c), C = paleta(.15), hor = h * .5, L = 7, N = 86, zn = 9, base = Math.floor(pos / L), giro = curva(pos), an = Math.max(w * .56, h * .85), K = w / 5200;
    const ox = 400 + pos * .12 + giro * 26; cielo(g, w, h, hor, .15, C, ox * 2); sierra(g, w, hor + 8, h * .27, 170, ox, 3, C.monte1, C.nieve); sierra(g, w, hor + 10, h * .15, 110, ox * 1.4, 90, C.monte2);
    lomas(g, w, h, X => hor - 5 - 7 * Math.sin(X / 90), ox * 1.8, C.loma1); g.fillStyle = grad(g, hor, h, C.loma2, C.pasto1, C.pasto2); g.fillRect(0, hor + 2, w, h);
    const P = []; let dx = 0, ax = 0;
    for (let n = 0; n <= N; n++) { const s = (base + n) * L, z = Math.max(zn * .72, s - pos + zn), e = zn / z; P.push([w / 2 + ax * e, hor + (h - hor) * e, an * e, base + n, e]); dx += curva(s) * K * L; ax += dx * L; }
    const cinta = (a, b, k0, k1, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(a[0] + a[2] * k0, a[1]); g.lineTo(a[0] + a[2] * k1, a[1]); g.lineTo(b[0] + b[2] * k1, b[1]); g.lineTo(b[0] + b[2] * k0, b[1]); g.fill(); };
    for (let n = N - 1; n >= 0; n--) { const a = P[n], b = P[n + 1], i = a[3]; a[1] += 1.2;
      if (i % 6 < 3) { g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(0, b[1], w, a[1] - b[1]); }
      cinta(a, b, -1.1, 1.1, C.berma); cinta(a, b, -1, 1, i % 6 < 3 ? C.asf1 : "rgb(112,125,137)"); cinta(a, b, -.94, -.89, C.linea); cinta(a, b, .89, .94, C.linea); if (i % 4 < 2) cinta(a, b, -.022, .022, C.raya);
      for (const l of [-1, 1]) { const k = i * 2 + l;
        if (azar(k + 17) > .45) arbol(g, a[0] + l * a[2] * (1.5 + azar(k) * 3.4), a[1], an * a[4] * mez(.75, 1.25, azar(k + 3)), azar(k + 6) > .5, C);
        if (n < 34) flor(g, a[0] + l * a[2] * (1.2 + azar(k + 70) * .8), a[1], an * a[4] * .035, FLORES[((i % 3) + 3) % 3]);
        if (i % 5 === 0) { const x = a[0] + l * a[2] * 1.16, s = an * a[4] * .15; g.fillStyle = "#fff"; g.fillRect(x - s * .1, a[1] - s, s * .2, s); g.fillStyle = "#2a6a9c"; g.fillRect(x - s * .1, a[1] - s * .85, s * .2, s * .25); } } }
    return giro;
  }
  return { viaje, portada, cabina };
})();
