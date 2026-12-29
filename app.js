{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const espera = ms => new Promise(r => setTimeout(r, ms));
const limita = n => Math.max(0, Math.min(1, n));
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
let aviso;
const nota = t => { $("nota").textContent = t; $("nota").classList.add("ver"); clearTimeout(aviso); aviso = setTimeout(() => $("nota").classList.remove("ver"), 3200); };

/* ================= DIBUJOS ================= */
$("carro").innerHTML = Carro.lado("a", true); $("carrito").innerHTML = Carro.lado("b"); $("tablero").innerHTML = Carro.tablero();

/* ================= DATOS ================= */
const f = new Date(CONFIG.fecha), fin = new Date(+f + CONFIG.duracionHoras * 36e5);
const parte = o => new Intl.DateTimeFormat("es-CO", { timeZone: "America/Bogota", ...o }).format(f);
$("t-bebe").textContent = CONFIG.bebe; $("t-completo").textContent = `${CONFIG.bebe} ${CONFIG.apellidos}`;
$("f-dia").textContent = parte({ weekday: "long" }).replace(/^./, c => c.toUpperCase()); $("f-num").textContent = parte({ day: "numeric" });
$("f-mes").textContent = `de ${parte({ month: "long" })}`; $("f-hora").textContent = CONFIG.horaTexto; $("f-ej").hidden = !CONFIG.horaEsEjemplo;
$("l-nombre").textContent = CONFIG.lugar || "Aquí va el lugar de la fiesta";
$("l-dir").textContent = CONFIG.direccion || "Con la dirección, estos botones le muestran el camino a cada invitado."; $("l-ind").textContent = CONFIG.indicaciones;
const sitio = [CONFIG.lugar, CONFIG.direccion].filter(Boolean).join(", "), q = encodeURIComponent(CONFIG.mapa || sitio);
for (const [id, u] of [["b-maps", "https://www.google.com/maps/search/?api=1&query="], ["b-waze", "https://waze.com/ul?navigate=yes&q="]]) {
  $(id).href = q ? u + q : "#"; if (!q) $(id).onclick = e => { e.preventDefault(); nota("Se activa cuando tengamos la dirección"); };
}
const cal = d => d.toISOString().replace(/[-:]|\.\d+/g, "");
$("b-agendar").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Baby shower de " + CONFIG.bebe)}&dates=${cal(f)}/${cal(fin)}&location=${encodeURIComponent(sitio)}`;
$("cuenta").innerHTML = ["días", "horas", "minutos", "segundos"].map(t => `<div class="globito"><b></b>${t}</div>`).join("");
const contar = () => {
  const s = Math.floor((f - Date.now()) / 1000); $("cuenta").hidden = s <= 0;
  [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((n, i) => $("cuenta").children[i].firstChild.textContent = Math.floor(n));
};
contar(); setInterval(contar, 1000);

// El mensaje se parte en palabras para que aparezca poco a poco
let palabra = 0; const parteTexto = n => { for (const h of [...n.childNodes]) h.nodeType === 3 ? h.replaceWith(...h.data.split(/(\s+)/).map(t => t.trim() ? Object.assign(document.createElement("span"), { textContent: t, style: `--n:${palabra++}` }) : t)) : parteTexto(h); };
parteTexto($("mensaje"));

/* ================= VIAJE HORIZONTAL ================= */
const viaje = $("viaje"), paradas = [...document.querySelectorAll(".parada")], SUBE = 3, LUGAR = 4, CONFIRMA = 5;
const tramo = () => paradas[1].getBoundingClientRect().left - paradas[0].getBoundingClientRect().left || 1;   // de una pantalla a la siguiente (incluye carretera libre)
const camino = () => Math.max(1500, viaje.clientWidth * 1.5);              // cuánto paisaje pasa en ese trayecto
const avance = { [SUBE]: 0, [CONFIRMA]: 0 };   // cuánto adelantó el carro mientras responden: cada respuesta lo acerca a la fiesta
let actual = 0, dentro = false, pide = 0, para;
$("ruta").innerHTML = paradas.map((p, i) => `<button type="button" data-i="${i}" aria-label="${p.getAttribute("aria-label")}"></button>`).join("");
const pinta = () => {
  pide = 0;
  const w = viaje.clientWidth, p = viaje.scrollLeft / tramo(), D = camino(), x = p * D + (D - w * .25) * [SUBE, CONFIRMA].reduce((t, n) => t + avance[n] * Math.max(0, 1 - Math.abs(p - n)), 0), piso = parseFloat(getComputedStyle(paradas[0]).paddingBottom) - 4, carro = $("carrito");
  const via = Paisaje.viaje($("paisaje"), x, p, piso, D * (paradas.length - 1)), largo = carro.offsetWidth, X = x + w / 2, eje = largo * .326;
  const pie = q => via.y(q) + via.g(q) * .14, a = pie(X - eje), b = pie(X + eje);
  carro.style.transform = `translate(${w / 2 - largo / 2}px,${(a + b) / 2 - carro.offsetHeight * .975}px) rotate(${Math.atan2(b - a, eje * 2)}rad)`;
  carro.style.setProperty("--giro", x / (largo * .0481) + "rad"); carro.style.setProperty("--luz", limita((p - 1.7) / 1.2));
  const i = Math.round(p);
  if (i !== actual || !$("ruta").querySelector("[aria-current]")) {
    actual = i; $("ruta").querySelectorAll("button").forEach((b, n) => n === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
  }
  clearTimeout(para);
  if (dentro && p > .8) $("mensaje").classList.add("ver");
  para = setTimeout(() => { paradas.forEach((s, n) => s.inert = n !== actual); programa(); }, 160);
};
// El carro maneja solo: se detiene en cada parada (data-pausa, en segundos) y sigue.
// En "¿Te subes?" y en "Confirmar" espera la respuesta. Con el dedo puesto se queda quieto; al soltar, la pausa empieza de nuevo.
let turno, rodando = 0, tocando = false, llego = false, avisado = false;
const frena = () => { cancelAnimationFrame(rodando); rodando = 0; viaje.style.scrollSnapType = ""; };
const ir = (i, ms = 1100) => {
  i = Math.max(0, Math.min(paradas.length - 1, i)); clearTimeout(turno); frena();
  if (quieto) { viaje.scrollTo({ left: i * tramo(), behavior: "instant" }); return; }
  const de = viaje.scrollLeft / tramo(); let t0; viaje.style.scrollSnapType = "none";
  const cuadro = t => {
    t0 ??= t; const k = Math.min(1, (t - t0) / ms), s = k * k * k * (k * (k * 6 - 15) + 10);
    viaje.scrollTo({ left: (de + (i - de) * s) * tramo(), behavior: "instant" });
    if (k < 1) rodando = requestAnimationFrame(cuadro); else { frena(); programa(); }
  };
  rodando = requestAnimationFrame(cuadro);
};
const programa = () => {
  clearTimeout(turno);
  if (!dentro || rodando || tocando || document.hidden || $("alto").open || actual === paradas.length - 1) return;
  if (actual === SUBE) { if (paradaDe(r.paso) === SUBE) turno = setTimeout(() => nota(r.paso === "nombre" ? "Escribe tu nombre y toca «Sí, me subo»" : "Escoge tu regalo para seguir el viaje"), 20000); return; }
  if (actual === CONFIRMA) {
    llego = true;
    if (!r.listo) { if (!avisado) turno = setTimeout(() => { avisado = true; pregunta(); }, 20000); return; }   // aviso final si no responde
    if (CONFIG.whatsapp && !r.enviado) return;
  }
  turno = setTimeout(() => ir(actual + 1, 2500), paradas[actual].dataset.pausa * 1000);
};
for (const ev of ["pointerdown", "touchstart", "wheel"]) viaje.addEventListener(ev, () => { tocando = ev !== "wheel"; if (rodando) frena(); clearTimeout(turno); }, { passive: true });
for (const ev of ["pointerup", "touchend", "touchcancel", "wheel", "keyup"]) addEventListener(ev, () => { if (ev !== "keyup") tocando = false; programa(); }, { passive: true });
viaje.addEventListener("scroll", () => pide ||= requestAnimationFrame(pinta), { passive: true });
let ancho = 0, altoV = 0; const mide = new ResizeObserver(() => { if (viaje.clientWidth !== ancho || viaje.clientHeight !== altoV) { altoV = viaje.clientHeight; ancho = viaje.clientWidth; viaje.scrollTo({ left: actual * tramo(), behavior: "instant" }); pinta(); } }); mide.observe(viaje);
$("ruta").onclick = e => { const b = e.target.closest("button"); if (b) ir(+b.dataset.i); };
addEventListener("keydown", e => { if (!dentro || $("alto").open || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === "ArrowRight") { e.preventDefault(); ir(actual + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); ir(actual - 1); } });
let rueda1 = 0; viaje.addEventListener("wheel", e => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  for (let n = e.target; n !== viaje; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return;
  if (Date.now() - rueda1 > 700 && Math.abs(e.deltaY) > 8) { rueda1 = Date.now(); ir(actual + Math.sign(e.deltaY)); }
}, { passive: true });

/* ================= MÚSICA ================= */
const audio = $("audio"), radio = $("radio");
let volumen = .6, callada = false, amplificador;   // callada: la persona la pausó a propósito
const ponVolumen = v => {
  volumen = Math.round(limita(v) * 10) / 10; audio.volume = volumen;
  if (Math.abs(audio.volume - volumen) > .05 || amplificador) {   // el iPhone no deja cambiar audio.volume: se usa un amplificador
    if (!amplificador) { const c = new (window.AudioContext || webkitAudioContext)(); amplificador = c.createGain(); c.createMediaElementSource(audio).connect(amplificador).connect(c.destination); }
    amplificador.context.resume(); amplificador.gain.value = volumen;
  }
  $("r-nivel").innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="${i < volumen * 10 ? "si" : ""}"></i>`).join("");
  $("r-menos").setAttribute("aria-label", `Bajar el volumen, va en ${volumen * 10} de 10`); $("r-mas").setAttribute("aria-label", `Subir el volumen, va en ${volumen * 10} de 10`);
};
const toca = () => { if (CONFIG.musica) audio.play().catch(() => {}); };
if (CONFIG.musica) audio.src = CONFIG.musica; else radio.hidden = true;
audio.onerror = () => radio.hidden = true;
audio.onplay = audio.onpause = () => { radio.classList.toggle("suena", !audio.paused); $("r-play").setAttribute("aria-label", audio.paused ? "Reproducir la música" : "Pausar la música"); };
audio.volume = volumen; $("r-nivel").innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="${i < 6 ? "si" : ""}"></i>`).join("");
$("r-play").onclick = () => { callada = !audio.paused; callada ? audio.pause() : toca(); };
$("r-menos").onclick = () => ponVolumen(volumen - .1); $("r-mas").onclick = () => ponVolumen(volumen + .1);

/* ================= ENTRADA AL CARRO ================= */
const entrada = $("entrada"), fase = v => entrada.dataset.fase = v;
const fondos = new ResizeObserver(() => { if (!dentro) { Paisaje.portada($("portada")); Paisaje.cabina($("frente"), recorrido); } });
let recorrido = 0;
document.querySelector(".cabina").inert = true; fondos.observe(entrada);
const dice = t => $("pista").textContent = t;
$("puerta").onclick = async () => {
  if (entrada.dataset.fase !== "afuera") return;
  toca();   // la música empieza con este toque: los celulares no la dejan sonar sola
  if (quieto) { fase("abierta"); await espera(400); }
  else {
    dice("Tu chofer ya viene a abrirte"); fase("baja"); await espera(950);      // el chofer se baja
    fase("camina"); await espera(1700);                                          // camina hasta la puerta del invitado
    fase("toma"); await espera(350);                                             // toma la manija
    dice("¡Bienvenidos a bordo!"); fase("abierta"); await espera(1900);          // abre y los invita a subir
  }
  fase("adentro"); await espera(quieto ? 50 : 1000); arranca();
};
// El chofer acelera por una carretera con curvas
const conducir = () => new Promise(fin => {
  let t0, antes; const cuadro = t => {
    t0 ??= t; const d = (t - t0) / 1000, dt = Math.min(.05, (t - (antes ?? t)) / 1000), v = 80 * (1 - Math.exp(-d / 1.3)); antes = t;
    Carro.vel(v); recorrido += v * 1.7 * dt;
    const giro = Paisaje.cabina($("frente"), recorrido); $("timon").style.transform = `rotate(${giro * 20 * limita(d)}deg)`;
    d < 4.6 ? requestAnimationFrame(cuadro) : fin();
  }; requestAnimationFrame(cuadro);
});
// Apenas la persona se monta, la limosina arranca sola
async function arranca() {
  fase("marcha"); if (!callada && audio.paused) toca(); pinta();
  await (quieto ? espera(300) : conducir());
  entrada.classList.add("fin"); entrada.inert = true; dentro = true;
  for (const id of ["viaje", "barra"]) $(id).inert = false;
  pinta(); trampa();
}

/* ================= CONFIRMACIÓN ================= */
const r = { paso: "nombre", nombre: "", va: null, adultos: 1, ninos: 0, tipo: "", lista: [], detalle: "", mensaje: "", listo: false, enviado: false };
window.estadoInvitacion = r;
const dib = {
  si: `<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#2a6a9c"/><path d="m9 18 6 6 11-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  no: `<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#c58a4e"/><circle cx="12" cy="14" r="2" fill="#fff"/><circle cx="22" cy="14" r="2" fill="#fff"/><path d="M11 24q6-6 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  lista: `<svg viewBox="0 0 34 34"><rect x="5" y="2" width="24" height="30" rx="4" fill="#2a6a9c"/><path d="M10 11h2m4 0h9M10 18h2m4 0h9M10 25h2m4 0h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  detalle: `<svg viewBox="0 0 34 34"><rect x="3" y="13" width="28" height="19" rx="3" fill="#f2b632"/><path d="M17 13v19M3 20h28" stroke="#8a5a33" stroke-width="4"/><path d="M17 12C5-2-1 12 17 12 35 12 29-2 17 12z" fill="#8a5a33"/></svg>`
};
// Nombre y regalo se responden en "¿Te subes?"; pasajeros, nota y envío, en "Confirmar asistencia".
const paradaDe = p => ["nombre", "regalo", "lista", "detalle"].includes(p) ? SUBE : CONFIRMA;
const forma = () => $(paradaDe(r.paso) === SUBE ? "sube" : "confirma");
// La base de datos solo devuelve qué regalos ya no están disponibles, nunca quién los da.
const limpio = t => t.replace(/\u00AD/g, ""), yo = Math.random().toString(36).slice(2) + Date.now().toString(36);
let ocupados = new Set(), espero = false;
const ocupado = n => ocupados.has(limpio(n));
const consulta = async () => {
  if (!CONFIG.base) return;
  try { ocupados = new Set((await (await fetch(`${CONFIG.base}?id=${yo}`, { signal: AbortSignal.timeout(7000) })).json()).ocupados); } catch { return; }
  if (espero) return;
  if (r.paso === "lista") { const quieta = forma().querySelector(".lista").scrollTop; guarda(); r.lista = r.lista.filter(n => !ocupado(n)); dibuja(); forma().querySelector(".lista").scrollTop = quieta; }
  else if (r.tipo === "lista" && !r.listo && paradaDe(r.paso) === CONFIRMA) { const q = r.lista.filter(ocupado); if (q.length) { guarda(); sinCupo(q); } }   // se lo llevaron antes de confirmar
};
const sinCupo = quitados => { r.lista = r.lista.filter(n => !quitados.includes(n)); r.listo = r.enviado = false; r.paso = "lista"; dibuja(); forma().querySelector(".error").textContent = `${limpio(quitados.join(", "))}: ya no está disponible. Escoge otro regalo.`; if (actual !== SUBE) ir(SUBE); };
const registra = async (intento = 0) => {
  if (!CONFIG.base) return;
  const datos = { id: yo, nombre: r.nombre, va: r.va, adultos: r.va ? r.adultos : 0, ninos: r.va ? r.ninos : 0, tipo: r.tipo, regalos: r.tipo === "lista" ? r.lista.map(limpio) : [], detalle: r.tipo === "detalle" ? r.detalle : "", nota: r.mensaje };
  try {
    const d = await (await fetch(CONFIG.base, { method: "POST", body: JSON.stringify(datos), keepalive: true })).json();
    if (d.ocupados?.length) { d.ocupados.forEach(n => ocupados.add(n)); const q = r.lista.filter(ocupado); if (q.length && r.paso === "hecho") { sinCupo(q); trampa(); } }
  } catch { if (intento < 3) setTimeout(() => registra(intento + 1), 3000 * (intento + 1)); }
};
const letrero = (campo, v, d, lado, t, sub = "") => `<button type="button" class="letrero ${lado}" data-${campo}="${v}" aria-pressed="${String(r[campo]) === v}">${dib[d]}<span>${t}${sub && `<small>${sub}</small>`}</span></button>`;
const persona = c => `<svg class="${c}" viewBox="0 0 30 44"><circle cx="15" cy="12" r="10"/><path d="M1 44V37Q1 25 15 25T29 37V44Z"/></svg>`;
const asientos = () => persona("adulto").repeat(r.adultos) + persona("nino").repeat(r.ninos);
const regaloTxt = () => r.tipo === "lista" ? r.lista.join(", ").replace(/\u00AD/g, "") : r.tipo === "detalle" ? `Detalle personal: ${r.detalle}` : "Por ahora no";
const personas = () => `${r.adultos} ${r.adultos === 1 ? "adulto" : "adultos"}${r.ninos ? ` y ${r.ninos} ${r.ninos === 1 ? "niño" : "niños"}` : ""}`;
const resumen = () => `<dl><dt>${r.va ? "Pasajero" : "Nombre"}</dt><dd>${esc(r.nombre)}</dd><dt>Viaja</dt><dd>${r.va ? `Sí, ${personas()}` : "Esta vez no"}</dd><dt>Equipaje</dt><dd>${esc(regaloTxt())}</dd>${r.mensaje ? `<dt>Nota</dt><dd>${esc(r.mensaje)}</dd>` : ""}</dl>`;
const pase = () => `<div class="pase"><p class="pase-t">${r.va ? "Pase de viaje" : "Tu respuesta"}<span>${esc($("f-dia").textContent)} ${esc($("f-num").textContent)} ${esc($("f-mes").textContent)}</span></p>${resumen()}</div>`;
const orden = () => r.va === false ? ["nombre", "regalo", ...(r.tipo === "no" ? [] : [r.tipo || "lista"]), "mensaje"] : ["nombre", r.tipo === "detalle" ? "detalle" : "lista", "personas", "mensaje"];
const atras = () => `<button type="button" class="enlace" data-atras>Atrás</button>`, error = `<p class="error" role="alert"></p>`;
const pie = (sig = "Seguir") => `${error}<div class="pie">${atras()}<button class="boton">${sig}</button></div>`;
const cambia = (t, txt) => `<button type="button" class="enlace" data-tipo="${t}">${txt}</button>`;
const maleta = n => n ? `Cerrar la maleta (${n})` : "Cerrar la maleta";
const vistas = {
  nombre: () => `<h2 tabindex="-1">¿Te subes a este viaje?</h2>${CONFIG.fechaLimite ? `<p>Confirma antes del ${esc(CONFIG.fechaLimite)}</p>` : ""}<label class="placa" for="c-nombre"><input type="text" id="c-nombre" aria-label="Tu nombre" placeholder="Tu nombre" autocomplete="name" maxlength="80" value="${esc(r.nombre)}"><small>MEDELLÍN</small></label>${error}<div class="poste">${letrero("va", "true", "si", "", "Sí, me subo")}${letrero("va", "false", "no", "izq", "Esta vez no puedo ir")}</div>`,
  personas: () => `<h2 tabindex="-1">Confirma tu asistencia</h2><p>¿Cuántos van? Cuéntate a ti también.</p><div class="asientos" aria-hidden="true">${asientos()}</div>${[["adultos", "Adultos"], ["ninos", "Niños"]].map(([k, t]) => `<div class="contador">${t}<span><button type="button" data-mas="${k}" data-n="-1" aria-label="Quitar ${t.toLowerCase()}">−</button><output>${r[k]}</output><button type="button" data-mas="${k}" data-n="1" aria-label="Agregar ${t.toLowerCase()}">+</button></span></div>`).join("")}${pie()}`,
  regalo: () => `<h2 tabindex="-1">¿Quieres enviarle algo a Naythan?</h2><div class="poste">${letrero("tipo", "lista", "lista", "", "Un regalo de la lista", "Escoges de lo que nos hace falta")}${letrero("tipo", "detalle", "detalle", "izq", "Un detalle personal", "Nos cuentas cuál es")}${letrero("tipo", "no", "no", "", "Por ahora no")}</div><div class="pie">${atras()}</div>`,
  lista: () => `<h2 tabindex="-1">Empaca tu regalo</h2><p>Toca una o varias etiquetas. ${CONFIG.listaEsEjemplo ? `<em class="ej">lista de ejemplo</em>` : ""}</p><div class="lista">${CONFIG.regalos.map((g, i) => g.tomado || ocupado(g.nombre) ? `<label class="no"><input type="checkbox" disabled><span>${esc(g.nombre)}<small>No disponible</small></span></label>` : `<label><input type="checkbox" id="g${i}" value="${esc(g.nombre)}" ${r.lista.includes(g.nombre) ? "checked" : ""}><span>${esc(g.nombre)}</span></label>`).join("")}</div>${pie(maleta(r.lista.length))}${r.va ? cambia("detalle", "Prefiero llevar un detalle personal") : ""}`,
  detalle: () => `<h2 tabindex="-1">Empaca tu detalle</h2><label class="campo" for="c-detalle">¿Qué te gustaría llevar?<input type="text" id="c-detalle" maxlength="140" placeholder="Ej.: un cuento para dormir" value="${esc(r.detalle)}"></label>${pie(maleta(0))}${r.va ? cambia("lista", "Escoger de la lista de regalos") : ""}`,
  mensaje: () => `<h2 tabindex="-1">Revisa tu ruta</h2><div class="recorrido">${resumen()}</div><label class="campo" for="c-mensaje">Una nota para Naythan (opcional)<textarea id="c-mensaje" maxlength="300">${esc(r.mensaje)}</textarea></label>${pie(CONFIG.whatsapp ? "Confirmar por WhatsApp" : "Confirmar")}`,
  hecho: () => `<h2 tabindex="-1">${CONFIG.whatsapp ? "¡Ya casi está!" : r.va ? "¡Listo, tienes puesto!" : "Gracias por avisarnos"}</h2>${CONFIG.whatsapp ? "<p>Solo falta tocar <b>Enviar</b> en el chat de WhatsApp.</p>" : ""}${pase()}${CONFIG.whatsapp ? `<a class="boton claro" data-wa target="_blank" rel="noopener" href="${esc(enlaceWa())}">Abrir WhatsApp otra vez</a>` : `<p><em class="ej">Muestra: esta respuesta todavía no se envía</em></p>`}<button type="button" class="enlace" data-cambiar>Cambiar mi respuesta</button>`
};
const enlaceWa = () => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(`Hola, soy ${r.nombre}. ${r.va ? `Confirmo mi asistencia al baby shower de ${CONFIG.bebe} (${personas()}).` : `No podré ir al baby shower de ${CONFIG.bebe}.`} Regalo: ${regaloTxt()}.${r.mensaje ? ` Mensaje: ${r.mensaje}` : ""}`)}`;
// Lo que se ve en la parada que no se está respondiendo
const aBordo = () => `<h2>${r.va ? "¡Ya estás a bordo!" : "Gracias por contarnos"}</h2><p>${r.va ? "Llevas" : "Envías"}: ${esc(regaloTxt())}</p><button type="button" class="boton" data-ir="${r.va ? LUGAR : CONFIRMA}">Seguir el viaje</button><button type="button" class="enlace" data-cambiar>Cambiar mi respuesta</button>`;
const falta = () => `<h2>Falta tu nombre y tu regalo</h2><p>Con eso confirmas tu asistencia aquí.</p><button type="button" class="boton" data-ir="${SUBE}">Responder</button>`;
const letraPlaca = () => { const c = $("c-nombre"); if (c) c.style.fontSize = Math.max(15, Math.min(27, 410 / (c.value.length || 1))) + "px"; };   // un nombre largo se achica para caber
let vista = "";
const rueda = hasta => {   // el carro avanza con cada respuesta
  const de = { ...avance }, pon = k => { for (const n in hasta) avance[n] = de[n] + (hasta[n] - de[n]) * k; pinta(); }; let t0; if (quieto) { pon(1); return; }
  const id = rueda.id = {}, cuadro = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1300); pon(k * k * (3 - 2 * k)); if (k < 1 && rueda.id === id) requestAnimationFrame(cuadro); };
  requestAnimationFrame(cuadro);
};
const dibuja = () => {
  const o = orden(), n = r.paso === "hecho" ? o.length : o.indexOf(r.paso), nueva = vista !== r.paso, en = paradaDe(r.paso), forma_ = forma();
  $(en === SUBE ? "confirma" : "sube").innerHTML = en === SUBE ? falta() : aBordo();
  forma_.innerHTML = `<div class="pasos" aria-hidden="true">${o.map((_, i) => `<i class="${i <= n ? "si" : ""}"></i>`).join("")}</div>` + vistas[r.paso]();
  forma_.classList.remove("entra");
  if (nueva) {
    forma_.offsetWidth; forma_.classList.add("entra");
    if (vista) { const suyos = o.filter(q => paradaDe(q) === en), va = r.paso === "hecho" ? 1 : suyos.indexOf(r.paso) / suyos.length; forma_.querySelector("h2").focus({ preventScroll: true }); rueda(en === SUBE ? { [SUBE]: va, [CONFIRMA]: 0 } : { [CONFIRMA]: va }); }
    vista = r.paso;
  }
  letraPlaca(); llegada();
};
const guarda = () => {
  if ($("c-nombre")) r.nombre = $("c-nombre").value.trim(); if ($("c-detalle")) r.detalle = $("c-detalle").value.trim(); if ($("c-mensaje")) r.mensaje = $("c-mensaje").value.trim();
  if (r.paso === "lista") r.lista = [...forma().querySelectorAll(".lista input:checked")].map(i => i.value);
};
const falla = () => ({
  nombre: !r.nombre ? "Primero escribe tu nombre en la placa" : r.va === null ? "Toca uno de los letreros" : "", regalo: !r.tipo ? "Escoge una de las opciones" : "",
  lista: !r.lista.length ? "Toca al menos una etiqueta" : "", detalle: !r.detalle ? "Escribe qué te gustaría llevar" : ""
})[r.paso] || "";
for (const caja of [$("sube"), $("confirma")]) {
caja.onclick = e => {
  if (e.target.closest("[data-wa]")) { r.enviado = true; programa(); }
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.va) { guarda(); r.va = d.va === "true"; if (r.va && r.tipo !== "detalle") r.tipo = "lista"; dibuja(); avanza(); }   // "Sí, me subo" lleva directo a la lista
  else if (d.tipo && r.paso !== "regalo") { guarda(); r.tipo = r.paso = d.tipo; dibuja(); }
  else if (d.tipo) { r.tipo = d.tipo; avanza(); }
  else if (d.ir) ir(+d.ir);
  else if (d.mas) { r[d.mas] = Math.max(d.mas === "adultos" ? 1 : 0, Math.min(10, r[d.mas] + +d.n)); b.parentElement.querySelector("output").textContent = r[d.mas]; forma().querySelector(".asientos").innerHTML = asientos(); }
  else if ("atras" in d) { guarda(); const o = orden(); r.paso = o[o.indexOf(r.paso) - 1]; dibuja(); if (paradaDe(r.paso) !== actual) ir(paradaDe(r.paso)); }
  else if ("cambiar" in d) { r.listo = r.enviado = false; r.paso = "nombre"; dibuja(); trampa(); if (actual !== SUBE) ir(SUBE); }
};
caja.oninput = letraPlaca;
caja.onchange = () => { if (r.paso === "lista") caja.querySelector(".pie .boton").textContent = maleta(caja.querySelectorAll(".lista input:checked").length); };
caja.onsubmit = e => { e.preventDefault(); avanza(); };
}
async function avanza() {
  if (espero) return;
  guarda(); const mal = falla(); if (mal) { forma().querySelector(".error").textContent = mal; if (r.paso === "nombre" && !r.nombre) $("c-nombre").focus(); return; }
  if (r.paso === "lista" && CONFIG.base) {   // se revisa otra vez por si alguien lo escogió hace un momento
    espero = true; const b = forma().querySelector(".pie .boton"); b.textContent = "Cerrando la maleta…"; await consulta(); espero = false;
    const q = r.lista.filter(ocupado); if (q.length) { sinCupo(q); return; }
  }
  const o = orden(), n = o.indexOf(r.paso);
  if (n < o.length - 1) r.paso = o[n + 1]; else { r.paso = "hecho"; r.listo = true; }
  dibuja(); if (r.paso === "hecho") { registra(); if (CONFIG.whatsapp) forma().querySelector("[data-wa]").click(); } else if (["lista", "regalo", "mensaje"].includes(r.paso)) consulta();
  if (paradaDe(o[n]) === SUBE && paradaDe(r.paso) === CONFIRMA) r.va ? ir(LUGAR, 2500) : ir(CONFIRMA, 2500); else programa();   // con el regalo listo: cómo llegar y después confirmar
}
function llegada() {
  $("llegada").innerHTML = `<h2>${r.listo && !r.va ? "¡Gracias por pasar!" : "¡Te esperamos!"}</h2>` +
    (r.listo ? pase() : `<p>Solo falta que nos cuentes si vienes.</p><button type="button" class="boton">Confirmar asistencia</button>`) + `<p class="firma">${esc(CONFIG.papas)}</p>`;
}
$("llegada").onclick = e => { if (e.target.closest("button")) ir(paradaDe(r.paso)); };
dibuja();

consulta();

/* ================= NO SALIR SIN CONFIRMAR ================= */
const alto = $("alto"), pendiente = () => dentro && !r.listo;
let armada = false, saliendo = false;
function trampa() { if (!armada && pendiente()) { history.pushState({ viaje: 1 }, ""); armada = true; } }   // atrapa el botón "atrás"
const pregunta = () => { if (!alto.open) { alto.showModal(); clearTimeout(turno); } };
const despide = () => { saliendo = true; dentro = false; audio.pause(); location.replace(location.pathname + location.search); };
addEventListener("popstate", () => { armada = false; if (saliendo) return; if (pendiente()) { trampa(); pregunta(); } else if (dentro) history.back(); });
addEventListener("beforeunload", e => { if (pendiente()) { e.preventDefault(); e.returnValue = ""; } });   // cerrar pestaña: aviso del navegador
document.documentElement.addEventListener("mouseleave", e => { if (e.clientY <= 0 && llego && pendiente() && !pregunta.vista) { pregunta.vista = true; pregunta(); } });
document.addEventListener("visibilitychange", () => { if (document.hidden) { clearTimeout(turno); pregunta.sonaba = !audio.paused; audio.pause(); } else { if (pregunta.sonaba) audio.play().catch(() => {}); if (llego && pendiente() && ![SUBE, LUGAR, CONFIRMA].includes(actual)) pregunta(); programa(); } });
alto.addEventListener("close", () => programa());
$("b-salir").onclick = () => pendiente() ? pregunta() : despide();
$("alto-si").onclick = () => { alto.close(); ir(paradaDe(r.paso)); };
$("alto-no").onclick = () => { alto.close(); despide(); };
}
