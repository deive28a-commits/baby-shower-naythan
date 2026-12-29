// Dibujos del carro (de lado) y del tablero moderno.
const Carro = (() => {
  const PUERTA = "M271 56C310 53 345 55 364 60 396 68 428 100 450 131L456 140C462 175 460 215 448 244Q446 250 438 250H284Q272 250 271 238Z";
  const VENTANA = "M282 66C318 62 344 64 360 69 388 77 412 102 431 127H282Z";
  const pintura = id => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="118" x2="0" y2="264"><stop stop-color="#8fd2f7"/><stop offset=".2" stop-color="#4aa3de"/><stop offset=".55" stop-color="#2479b8"/><stop offset=".8" stop-color="#1a5f96"/><stop offset="1" stop-color="#134a78"/></linearGradient>`;
  const vidrio = id => `<linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#6fa9c9"/><stop offset=".45" stop-color="#2c5673"/><stop offset="1" stop-color="#132c40"/></linearGradient>`;
  const rueda = x => `<path d="M${x - 62} 262A62 62 0 0 1 ${x + 62} 262Z" fill="#0d1822"/><g class="rueda"><circle cx="${x}" cy="254" r="47" fill="#1a242e"/><circle cx="${x}" cy="254" r="40" fill="none" stroke="#35424e" stroke-width="2"/><circle cx="${x}" cy="254" r="34" fill="#dfe8ee"/><circle cx="${x}" cy="254" r="30" fill="#22303c"/><circle cx="${x}" cy="254" r="19" fill="#5a6975"/>
    ${[0, 72, 144, 216, 288].map(a => `<path d="M${x - 9} 254 ${x - 7} 225Q${x} 221 ${x + 7} 225L${x + 9} 254Z" fill="#f4f9fc" stroke="#a9bac6" stroke-width="1.500" transform="rotate(${a} ${x} 254)"/>`).join("")}<circle cx="${x}" cy="254" r="10" fill="#2479b8" stroke="#f4f9fc" stroke-width="3"/></g>`;
  const lado = (k, brilla) => `<span class="carro"><svg class="cuerpo" viewBox="0 24 800 284" aria-hidden="true"><defs>${pintura("p" + k)}${vidrio("v" + k)}
    <linearGradient id="t${k}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#cfdfe9"/></linearGradient>
    <linearGradient id="f${k}" x1="0" x2="1"><stop stop-color="#fff2bf" stop-opacity=".85"/><stop offset="1" stop-color="#fff2bf" stop-opacity="0"/></linearGradient>
    <linearGradient id="c${k}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff5e0"/><stop offset="1" stop-color="#d3b78a"/></linearGradient>
    <clipPath id="h${k}"><path d="${PUERTA}"/></clipPath><clipPath id="g${k}"><path d="M104 132C116 92 144 66 194 60 270 52 400 52 464 60 496 68 528 100 548 130Z"/></clipPath></defs>
    <path class="luz" d="M732 176 1110 118V300L732 200Z" fill="url(#f${k})"/><ellipse cx="400" cy="299" rx="368" ry="9" fill="#06121f" opacity=".38"/>
    <path d="M96 236H710V272H96Z" fill="#0d1822"/>
    <path d="M62 262C46 250 44 215 50 190 54 165 62 150 78 138 92 92 128 52 190 44 270 33 410 33 472 44 510 54 546 92 574 128 640 130 700 142 730 170 746 186 750 215 746 240 744 256 738 262 728 264H694A62 62 0 0 0 570 262H230A62 62 0 0 0 106 262Z" fill="url(#p${k})"/>
    <path d="M78 138C92 92 128 52 190 44 270 33 410 33 472 44 510 54 546 92 574 128L548 131C528 100 496 68 464 60 400 52 270 52 194 60 144 66 116 92 104 133Z" fill="url(#t${k})"/>
    <path d="M150 58C240 33 420 35 480 50" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M200 40C270 31 400 31 466 40" fill="none" stroke="#8fa5b4" stroke-width="4" stroke-linecap="round"/>
    <path d="M104 132C116 92 144 66 194 60 270 52 400 52 464 60 496 68 528 100 548 130Z" fill="url(#v${k})"/>
    <g clip-path="url(#g${k})" fill="#fff"><path d="M150 40h34L132 140H98Z" opacity=".26"/><path d="M290 40h30l-52 100h-30z" opacity=".22"/><path d="M332 40h10l-52 100h-10z" opacity=".2"/></g><path d="M359 50H372V133H359Z" fill="#132c40"/>
    <path d="M100 134H550" stroke="#eef6fa" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 150C220 143 460 145 572 143 640 145 694 156 718 176" fill="none" stroke="#d9f1ff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 208C210 194 540 194 742 204" fill="none" stroke="#0d3f69" stroke-opacity=".5" stroke-width="3"/><path d="M60 212C210 198 540 198 742 208" fill="none" stroke="#9fd8f8" stroke-opacity=".35" stroke-width="3"/>
    <path d="M580 133C600 144 612 160 616 178" fill="none" stroke="#0d3f69" stroke-opacity=".45" stroke-width="2.500"/>
    <!-- puerta trasera -->
    <path d="M203 59 214 57V133H203Z" fill="#132c40"/><path d="M204 134C202 165 205 184 214 195 231 207 240 225 241 242Q242 249 249 249H366V134" fill="none" stroke="#0d3f69" stroke-width="2.500" stroke-linejoin="round"/>
    <rect x="219" y="160" width="52" height="17" rx="8.500" fill="#0d3f69"/><rect x="219" y="159" width="52" height="11" rx="5.500" fill="#f7fbfd" stroke="#9fb3c0" stroke-width="1.500"/>
    <path d="M230 250H570V264H230Z" fill="#16242f"/><path d="M236 252H564" stroke="#c9d7e0" stroke-width="3"/>
    <path d="M106 262A62 62 0 0 1 230 262M570 262A62 62 0 0 1 694 262" fill="none" stroke="#16242f" stroke-width="9"/>
    <path d="M50 238H96V262H64Q52 256 50 238ZM702 238H747Q746 260 730 264H702Z" fill="#16242f"/><path d="M706 246H740M54 246H92" stroke="#c9d7e0" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(100 0)"><path d="M612 168C630 170 643 184 645 204 630 208 614 200 610 186Z" fill="#eefaff" stroke="#16242f" stroke-width="4" stroke-linejoin="round"/><path d="M618 176C628 180 635 188 637 198" fill="none" stroke="#7fd0fb" stroke-width="4" stroke-linecap="round"/><circle cx="623" cy="190" r="5" fill="#fff" stroke="#8fa5b4" stroke-width="1.500"/></g>
    <path d="M56 168 74 164Q80 180 76 198L49 200Q49 182 56 168Z" fill="#d23b2a" stroke="#16242f" stroke-width="3.500" stroke-linejoin="round"/><path d="M60 178 72 176M57 189 72 188" stroke="#ffb9a0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="128" cy="168" r="12" fill="none" stroke="#0d3f69" stroke-opacity=".55" stroke-width="2.500"/>
    <!-- interior -->
    <g transform="translate(100 0)"><g clip-path="url(#h${k})"><path d="M262 44H470V256H262Z" fill="#132230"/><path d="M280 62H362L432 128H280Z" fill="#a8d8f0"/><path d="M262 128H470V140H262Z" fill="#22394c"/>
      <path d="M420 130Q448 128 470 134V212L436 206Q418 170 420 130Z" fill="#22394c"/><path d="M424 150Q428 180 440 200" fill="none" stroke="#5cc8ff" stroke-width="3" stroke-linecap="round"/>
      <rect x="290" y="84" width="30" height="26" rx="11" fill="url(#c${k})"/><path d="M300 106h9v12h-9z" fill="#8fa5b4"/><path d="M284 124Q302 108 322 122L340 200H398Q414 202 412 222V250H286Z" fill="url(#c${k})"/><path d="M296 132 316 206M330 214H400" stroke="#a88655" stroke-width="2.500" stroke-dasharray="6 5" stroke-linecap="round"/><path d="M262 238H470V256H262Z" fill="#0d1822"/>
      <path d="M430 168 410 154" stroke="#16242f" stroke-width="9"/><ellipse cx="408" cy="152" rx="9" ry="32" transform="rotate(-20 408 152)" fill="none" stroke="#0a131b" stroke-width="8"/><ellipse cx="406" cy="151" rx="9" ry="32" transform="rotate(-20 406 151)" fill="none" stroke="#7d92a1" stroke-width="1.500"/></g></g>
    ${rueda(168)}${rueda(632)}</svg>
  <svg class="hoja" viewBox="262 44 206 212" aria-hidden="true"><defs>${pintura("q" + k)}${vidrio("w" + k)}<radialGradient id="b${k}"><stop stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffe98a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>
    <path d="M271 131H450L456 140C462 175 460 215 448 244Q446 250 438 250H284Q272 250 271 238Z" fill="url(#q${k})" stroke="#0d3f69" stroke-width="2.500"/>
    <path fill-rule="evenodd" d="M271 56C310 53 345 55 364 60 396 68 428 100 450 131H271ZM282 66V127H431C412 102 388 77 360 69 344 64 318 62 282 66Z" fill="#132c40"/><path d="${VENTANA}" fill="url(#w${k})" fill-opacity=".9"/><path d="M306 64h26l-34 63h-16v-20zM342 65h9l-34 62h-9z" fill="#fff" opacity=".24"/>
    <path d="M272 134H451" stroke="#eef6fa" stroke-width="4"/><path d="M276 146C340 144 400 144 455 143" stroke="#d9f1ff" stroke-opacity=".75" stroke-width="5" fill="none"/>
    <path d="M273 199.500Q360 196 458 198" stroke="#0d3f69" stroke-opacity=".5" stroke-width="3" fill="none"/><path d="M273 203.500Q360 200 458 202" stroke="#9fd8f8" stroke-opacity=".35" stroke-width="3" fill="none"/>
    <path d="M426 134 432 122" stroke="#132c40" stroke-width="6"/><path d="M414 104Q438 100 442 114 444 126 430 127H420Q410 122 414 104Z" fill="#4aa3de" stroke="#0d3f69" stroke-width="2.500"/><path d="M417 107Q432 104 438 111" stroke="#d9f1ff" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${brilla ? `<circle class="halo" cx="310" cy="168" r="58" fill="url(#b${k})"/><rect class="aro" x="278" y="153" width="64" height="30" rx="15" fill="none" stroke="#ffe777" stroke-width="4"/>` : ""}
    <rect x="284" y="160" width="52" height="17" rx="8.500" fill="#0d3f69"/><rect class="manilla" x="284" y="159" width="52" height="11" rx="5.500" fill="#f7fbfd" stroke="#9fb3c0" stroke-width="1.500"/></svg></span>`;

  /* ---- tablero ---- */
  const marca = (cx, cy, r, max, paso, sub, unidad, id, alto) => {
    const A = v => -130 + 260 * v / max, pol = (a, q) => [cx + Math.sin(a * Math.PI / 180) * q, cy - Math.cos(a * Math.PI / 180) * q].map(n => n.toFixed(1));
    const arco = (a, b, q) => `M${pol(a, q)}A${q} ${q} 0 ${b - a > 180 ? 1 : 0} 1 ${pol(b, q)}`; let s = "";
    for (let v = 0; v <= max + 1e-6; v += sub) { const g = Math.abs(v / paso - Math.round(v / paso)) < 1e-6; s += `<path d="M${pol(A(v), r - 9)}L${pol(A(v), r - (g ? 18 : 13))}" stroke="${v >= alto ? "#ff9a3d" : g ? "#fff" : "#7f9bb0"}" stroke-width="${g ? 2.4 : 1.2}"/>`; if (g) { const [x, y] = pol(A(v), r - 28); s += `<text x="${x}" y="${+y + 4}" font-size="11">${Math.round(v)}</text>`; } }
    return `<g class="reloj"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#aro)"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="url(#cara)"/><path d="${arco(-130, 130, r - 6)}" fill="none" stroke="#1d3a52" stroke-width="4"/>${alto < max ? `<path d="${arco(A(alto), 130, r - 6)}" fill="none" stroke="#ff9a3d" stroke-width="4"/>` : ""}
      <path id="${id}-arco" d="${arco(-130, 130, r - 6)}" pathLength="100" stroke-dasharray="0 200" fill="none" stroke="#5cc8ff" stroke-width="4"/>${s}
      <g id="${id}-aguja" transform="rotate(-130 ${cx} ${cy})"><path d="M${cx - 2.6} ${cy + 12}L${cx - .8} ${cy - r + 14}H${cx + .8}L${cx + 2.6} ${cy + 12}Z" fill="#ff9a3d"/></g><circle cx="${cx}" cy="${cy}" r="24" fill="#0b1a28" stroke="#2c5673" stroke-width="2"/>
      <text id="${id}-num" x="${cx}" y="${cy + 7}" font-size="20" font-weight="700" fill="#fff">0</text><text x="${cx}" y="${cy + r - 20}" font-size="10" fill="#9fc3da">${unidad}</text></g>`;
  };
  const tablero = () => `<svg id="panel" viewBox="0 0 1200 420" aria-hidden="true"><defs>
    <linearGradient id="cuero" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33495c"/><stop offset=".12" stop-color="#1d3042"/><stop offset="1" stop-color="#0c1722"/></linearGradient>
    <linearGradient id="crema" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbefd8"/><stop offset="1" stop-color="#c9ab7b"/></linearGradient>
    <linearGradient id="aro" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f4f9fc"/><stop offset=".5" stop-color="#6f8799"/><stop offset="1" stop-color="#d5e2ea"/></linearGradient>
    <radialGradient id="cara"><stop stop-color="#1a3a54"/><stop offset="1" stop-color="#081521"/></radialGradient><linearGradient id="goma" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4a6073"/><stop offset=".25" stop-color="#22323f"/><stop offset="1" stop-color="#101b25"/></linearGradient></defs>
    <path d="M-2400 70C-900 40 100 34 330 26Q400-10 600-10T870 26C1100 34 2100 40 3600 70V900H-2400Z" fill="url(#cuero)"/>
    <path d="M-2400 206H3600V262H-2400Z" fill="url(#crema)"/><path d="M-2400 214H3600M-2400 254H3600" stroke="#94713f" stroke-width="1.800" stroke-dasharray="9 6"/><path class="led" d="M-2400 202H3600" stroke="#5cc8ff" stroke-width="4"/>
    <g fill="#0b1620" stroke="#6f8799" stroke-width="3">${[[70, 96], [214, 96], [900, 150], [1044, 150]].slice(0, 2).map(([x, y]) => `<rect x="${x}" y="${y}" width="126" height="72" rx="20"/>`).join("")}</g><path d="M86 118h94M86 132h94M86 146h94M230 118h94M230 132h94M230 146h94" stroke="#4d6679" stroke-width="5" stroke-linecap="round"/>
    <rect x="862" y="34" width="286" height="158" rx="18" fill="#0b1620" stroke="#8fa5b4" stroke-width="3"/><rect x="872" y="44" width="266" height="138" rx="10" fill="#12314a"/><path d="M872 150C930 120 950 170 1010 140S1080 60 1138 90V182H872Z" fill="#1a4a5c"/><path d="M890 172C930 160 900 128 946 122S990 150 1020 118 1040 82 1080 78" fill="none" stroke="#5cc8ff" stroke-width="6" stroke-linecap="round"/><circle cx="890" cy="172" r="7" fill="#fff"/><path d="M1080 80C1062 58 1066 44 1080 44S1098 58 1080 80Z" fill="#f2b632"/><circle cx="1080" cy="56" r="5" fill="#fff"/><text x="888" y="68" font-size="13" text-anchor="start" fill="#9fc3da">Destino</text><text x="888" y="88" font-size="17" font-weight="700" text-anchor="start" fill="#fff">Baby shower</text>
    <path d="M402 104Q402 4 500 4H700Q798 4 798 104V150Q798 204 740 204H460Q402 204 402 150Z" fill="#070f17" stroke="#3d5568" stroke-width="3"/>
    ${marca(500, 104, 88, 8, 1, .5, "x1000 rpm", "rpm", 6.5)}${marca(700, 104, 88, 200, 20, 10, "km/h", "vel", 999)}
    <text id="marcha" x="600" y="46" font-size="27" font-weight="700" fill="#5cc8ff">P</text><g transform="translate(600 176)"><path d="M-9-4H-6L-3-8H6V6H-3L-6 2H-9ZM8-5V4" fill="none" stroke="#7f9bb0" stroke-width="2"/></g>
    <g id="timon"><circle cx="600" cy="360" r="150" fill="none" stroke="#050b11" stroke-width="37"/><circle cx="600" cy="360" r="150" fill="none" stroke="url(#goma)" stroke-width="32"/><circle cx="600" cy="360" r="161" fill="none" stroke="#7f98aa" stroke-opacity=".55" stroke-width="2"/><circle cx="600" cy="360" r="138" fill="none" stroke="#e9d3a6" stroke-width="1.800" stroke-dasharray="6 6"/><path d="M588 194H612L610 227H590Z" fill="#5cc8ff"/>
      <path d="M464 338Q520 322 560 322H640Q680 322 736 338L734 378Q690 384 660 408L632 500H568L540 408Q510 384 466 378Z" fill="url(#goma)" stroke="#050b11" stroke-width="3"/><path d="M470 342Q520 328 556 328M730 342Q680 328 644 328" stroke="#c9d7e0" stroke-width="2.500" fill="none"/>
      <g fill="#0b1620" stroke="#5a7185" stroke-width="1.500"><rect x="480" y="344" width="50" height="24" rx="12"/><rect x="670" y="344" width="50" height="24" rx="12"/></g><path d="M491 356h8m-4-4v8M512 356h8M684 351v10l7-5zM698 351v10l7-5zM708 351v10" stroke="#cfe6f4" stroke-width="2" fill="#cfe6f4" stroke-linecap="round"/></g>
    <circle cx="600" cy="360" r="60" fill="#0b1620" stroke="#8fa5b4" stroke-width="3"/></svg>`;
  const mide = (id, cx, max, v, txt) => { const t = Math.max(0, Math.min(1, v / max)); document.getElementById(id + "-aguja").setAttribute("transform", `rotate(${-130 + 260 * t} ${cx} 104)`); document.getElementById(id + "-arco").setAttribute("stroke-dasharray", `${t * 100} 200`); document.getElementById(id + "-num").textContent = txt; };
  return { lado, tablero, rpm: v => mide("rpm", 500, 8, v, v.toFixed(1)), vel: v => mide("vel", 700, 200, v, Math.round(v)) };
})();
