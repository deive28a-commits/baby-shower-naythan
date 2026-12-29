// Dibujos de la limosina (de lado), del chofer y del interior.
const Carro = (() => {
  const INVITADO = "M290 74H420V240Q420 250 410 250H300Q290 250 290 240Z", CONDUCTOR = "M690 74H738L806 150V240Q806 250 796 250H700Q690 250 690 240Z";
  const pintura = id => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="62" x2="0" y2="262"><stop stop-color="#7cc4f3"/><stop offset=".1" stop-color="#3f97d8"/><stop offset=".42" stop-color="#2277bb"/><stop offset=".46" stop-color="#5fb0e8"/><stop offset=".56" stop-color="#2a80c4"/><stop offset=".8" stop-color="#175a92"/><stop offset="1" stop-color="#0f406b"/></linearGradient>`;
  const vidrio = id => `<linearGradient id="${id}" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#5d93b3"/><stop offset=".5" stop-color="#234a65"/><stop offset="1" stop-color="#10283a"/></linearGradient>`;
  const cromo = id => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#b9c9d4"/><stop offset=".55" stop-color="#7b919f"/><stop offset="1" stop-color="#e6eef3"/></linearGradient>`;
  const cuero = id => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset=".6" stop-color="#f1dfbf"/><stop offset="1" stop-color="#cfae7c"/></linearGradient>`;
  const capitone = (id, t) => `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse"><path d="M0 0 ${t} ${t}M${t} 0 0 ${t}" stroke="#b58f58" stroke-opacity=".6" stroke-width="${t / 14}"/><circle cx="${t / 2}" cy="${t / 2}" r="${t / 11}" fill="#a57c45"/><circle r="${t / 11}" fill="#a57c45"/><circle cx="${t}" r="${t / 11}" fill="#a57c45"/><circle cy="${t}" r="${t / 11}" fill="#a57c45"/><circle cx="${t}" cy="${t}" r="${t / 11}" fill="#a57c45"/></pattern>`;
  const rueda = x => `<path d="M${x - 66} 256A66 66 0 0 1 ${x + 66} 256Z" fill="#0b151e"/><g class="rueda"><circle cx="${x}" cy="250" r="52" fill="#18222b"/><circle cx="${x}" cy="250" r="50" fill="none" stroke="#2f3d49" stroke-width="5" stroke-dasharray="7 5"/><circle cx="${x}" cy="250" r="36" fill="#eef4f8"/><circle cx="${x}" cy="250" r="32" fill="#1c2933"/>
    ${[0, 60, 120, 180, 240, 300].map(a => `<path d="M${x - 8} 250 ${x - 10} 221Q${x} 215 ${x + 10} 221L${x + 8} 250Z" fill="#f6fafc" stroke="#93a7b5" stroke-width="1.500" transform="rotate(${a} ${x} 250)"/>`).join("")}<circle cx="${x}" cy="250" r="11" fill="#2479b8" stroke="#f4f9fc" stroke-width="3"/></g>`;
  const ventana = (x, w, k) => `<rect x="${x}" y="82" width="${w}" height="56" rx="7" fill="url(#v${k})" stroke="#0d2a40" stroke-width="3"/><path d="M${x + 10} 130H${x + w - 10}" stroke="#5cc8ff" stroke-width="2.500" stroke-linecap="round" opacity=".85"/><path d="M${x + w * .3} 84H${x + w * .52}L${x + w * .3} 136H${x + w * .08}Z" fill="#fff" opacity=".17"/>`;
  const manija = (x, extra = "") => `<rect x="${x}" y="160" width="36" height="16" rx="5" fill="#0d3558"/><rect ${extra} x="${x}" y="161" width="36" height="9" rx="4.500" fill="#f9fcfe" stroke="#8fa5b4" stroke-width="1.500"/>`;

  // El chofer: traje azul noche, corbata, guantes blancos y gorra. Mira hacia la parte de atrás del carro.
  const chofer = () => `<svg class="chofer" viewBox="0 0 110 220" aria-hidden="true"><ellipse cx="54" cy="213" rx="34" ry="5" fill="#06121f" opacity=".35"/>
    <g class="pierna p1"><path d="M50 122H68L66 204H52Z" fill="#0f2030"/><path d="M52 201H66V213H37Q38 204 52 201Z" fill="#070d13"/></g>
    <g class="pierna p2"><path d="M42 122H62L59 204H45Z" fill="#1a3145"/><path d="M45 201H59V213H30Q31 204 45 201Z" fill="#0b131b"/><path d="M34 207Q40 204 46 204" stroke="#6f8799" stroke-width="1.500" fill="none"/></g>
    <g class="cuerpo-ch">
      <g class="brazo b1"><path d="M40 66Q50 60 53 72L51 106H40L38 74Z" fill="#10243a"/><path d="M39 103H52V110H39Z" fill="#fff"/><path d="M40 109H51Q54 122 46 124 38 122 40 109Z" fill="#fff" stroke="#b9c9d4" stroke-width="1.200"/></g>
      <path d="M38 64Q56 53 76 64 82 96 80 134 58 142 34 133 33 96 38 64Z" fill="#1f3c57"/><path d="M66 58Q74 60 76 64 82 96 80 134 74 137 66 138 72 96 66 58Z" fill="#132a40"/>
      <path d="M42 60 51 92 63 57Z" fill="#fff"/><path d="M48 62H56L55 68 58 86 52 93 47 86 50 68Z" fill="#2f86c6"/><path d="M41 60 36 72 51 98 44 74ZM63 56 70 66 51 98 60 72Z" fill="#2c5173"/><path d="M51 98 50 137" stroke="#0d1f30" stroke-width="1.500"/><g fill="#ffd668"><rect x="43" y="103" width="4.500" height="4.500" rx="2"/><rect x="43" y="117" width="4.500" height="4.500" rx="2"/><rect x="56" y="103" width="4.500" height="4.500" rx="2"/><rect x="56" y="117" width="4.500" height="4.500" rx="2"/></g><path d="M61 76 69 73V79L62 81Z" fill="#fff"/>
      <g class="cabeza"><path d="M47 46H63V60Q55 68 46 60Z" fill="#c98b5f"/><path d="M35 28H70Q73 44 66 52 57 60 46 57 36 53 35 42L31 41Q30 37 35 34Z" fill="#e2a878"/><path d="M61 27H73Q75 42 68 49L64 40Z" fill="#3a2417"/><ellipse cx="65" cy="40" rx="4" ry="5.500" fill="#d69a6b"/>
        <ellipse cx="41" cy="37" rx="2" ry="2.800" fill="#22150e"/><ellipse cx="52" cy="37" rx="2" ry="2.800" fill="#22150e"/><path d="M37 32Q41 29.500 44 32M49 32Q53 29.500 56 32" stroke="#3a2417" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M40 45Q47 53 55 45Z" fill="#fff" stroke="#8a4b2c" stroke-width="1.400" stroke-linejoin="round"/>
        <path d="M32 21Q29 6 54 4 80 5 76 21L73 28H34Z" fill="#1f3c57"/><path d="M60 5Q79 7 76 21L73 28H64Q70 14 60 5Z" fill="#132a40"/><path d="M33 20H75L73 28H34Z" fill="#ffd668"/><path d="M34 27H64Q46 28 30 35 25 32 34 27Z" fill="#0b151e"/><path d="M44 9 46.500 13 51 13.500 47.500 16.500 48.500 20 44 18 40 20 41 16.500 37.500 13.500 42 13Z" fill="#ffd668"/></g>
      <g class="brazo b2"><path d="M58 66Q71 60 75 74L72 106H60L57 76Z" fill="#294d6e"/><path d="M59 103H73V110H59Z" fill="#fff"/><path d="M60 109H72Q75 123 66 125 58 123 60 109Z" fill="#fff" stroke="#b9c9d4" stroke-width="1.200"/></g>
    </g></svg>`;

  const lado = (k, brilla) => `<span class="carro"><svg class="cuerpo" viewBox="0 44 1080 266" aria-hidden="true"><defs>${pintura("p" + k)}${vidrio("v" + k)}${cromo("m" + k)}${cuero("c" + k)}${capitone("a" + k, 14)}
    <linearGradient id="f${k}" x1="0" x2="1"><stop stop-color="#fff2bf" stop-opacity=".85"/><stop offset="1" stop-color="#fff2bf" stop-opacity="0"/></linearGradient>
    <clipPath id="h${k}"><path d="${INVITADO}"/></clipPath><clipPath id="g${k}"><path d="${CONDUCTOR}"/></clipPath></defs>
    <path class="luz" d="M984 176 1370 118V300L984 200Z" fill="url(#f${k})"/><ellipse cx="540" cy="301" rx="505" ry="8" fill="#06121f" opacity=".4"/><ellipse cx="545" cy="284" rx="300" ry="12" fill="#5cc8ff" opacity=".28"/>
    <path d="M70 230H1000V268H70Z" fill="#0b151e"/>
    <!-- carrocería -->
    <path d="M62 254V160Q62 151 72 149L89 76Q92 63 106 63H730Q744 63 752 73L812 146 958 150Q988 152 992 172V254H961A66 66 0 0 0 829 254H256A66 66 0 0 0 124 254Z" fill="url(#p${k})" stroke="#0d3558" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M112 68H728" stroke="#e4f4ff" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M130 60H640M160 60V66M300 60V66M460 60V66M610 60V66" stroke="url(#m${k})" stroke-width="5" stroke-linecap="round"/><path d="M130 58H640" stroke="#dfe9ef" stroke-width="3" stroke-linecap="round"/>
    <g fill="#ffb52e" stroke="#8a5a10" stroke-width="1.200"><rect x="668" y="55" width="15" height="8" rx="3"/><rect x="690" y="55" width="15" height="8" rx="3"/><rect x="712" y="56" width="15" height="8" rx="3"/></g>
    <path d="M820 151 950 154" stroke="#dff2ff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M838 160H905M838 166H905M838 172H905" stroke="#0d3558" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M68 150H806" stroke="url(#m${k})" stroke-width="5"/><path d="M66 151H806" stroke="#eef6fa" stroke-width="3"/>
    <path d="M118 138 129 87Q130 82 136 82H270Q277 82 277 89V131Q277 138 270 138Z" fill="url(#v${k})" stroke="#0d2a40" stroke-width="3" stroke-linejoin="round"/><path d="M132 130H266" stroke="#5cc8ff" stroke-width="2.500" stroke-linecap="round" opacity=".85"/><path d="M176 84H206L180 136H150Z" fill="#fff" opacity=".17"/>
    ${ventana(434, 118, k)}${ventana(562, 118, k)}
    <path d="M258 206H824" stroke="#0d3558" stroke-width="7" opacity=".5"/><path d="M258 204H824M66 204H122M964 204H990" stroke="#eaf2f7" stroke-width="4"/>
    <text class="letrero" x="557" y="192" text-anchor="middle" font-family="Grandstander,Quicksand,sans-serif" font-weight="700" font-size="30" fill="#fff6dc" stroke="#0d3558" stroke-width="4" paint-order="stroke">Naythan</text>
    <!-- arcos, estribo, defensas, luces y parrilla -->
    <path d="M118 256A72 72 0 0 1 262 256H250A60 60 0 0 0 130 256ZM823 256A72 72 0 0 1 967 256H955A60 60 0 0 0 835 256Z" fill="#16242f"/>
    <rect x="264" y="258" width="557" height="10" rx="5" fill="url(#m${k})" stroke="#5a6f7d" stroke-width="1.200"/><path d="M270 271H815" stroke="#5cc8ff" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 230H122Q118 242 118 258H56Q46 258 46 248Z" fill="#16242f"/><path d="M52 237H114" stroke="url(#m${k})" stroke-width="5" stroke-linecap="round"/><path d="M52 237H114" stroke="#cfdbe3" stroke-width="3" stroke-linecap="round"/>
    <rect x="60" y="164" width="15" height="34" rx="4" fill="#e23c2b" stroke="#16242f" stroke-width="2.500"/><path d="M63 181H72" stroke="#ffd0c0" stroke-width="3"/>
    <path d="M982 160H994Q1000 160 1000 167V216Q1000 222 994 222H982Z" fill="url(#m${k})" stroke="#4d6372" stroke-width="2"/><path d="M986 168H997M986 176H997M986 184H997M986 192H997M986 200H997M986 208H997" stroke="#1d2d39" stroke-width="3.500"/>
    <rect x="948" y="166" width="32" height="30" rx="7" fill="#16242f"/><circle cx="964" cy="181" r="11.500" fill="#f2fbff" stroke="#c4d4de" stroke-width="2.500"/><path d="M957 181A7 7 0 0 1 964 174" stroke="#7fd0fb" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="950" y="200" width="29" height="8" rx="3" fill="#ffb52e"/>
    <path d="M966 226H1004Q1014 226 1014 236V248Q1014 260 1002 260H970Q972 240 966 226Z" fill="#16242f"/><path d="M976 234H1008" stroke="#dfe9ef" stroke-width="5" stroke-linecap="round"/><path d="M984 248H996" stroke="#ffd668" stroke-width="5" stroke-linecap="round"/>
    <!-- salón de los invitados: sofá de cuero capitoneado, luces y cojines -->
    <g clip-path="url(#h${k})"><path d="M284 68H426V256H284Z" fill="#14283a"/><path d="M284 68H426V84H284Z" fill="#0a1622"/><path d="M296 79h2m14-3h2m16 4h2m17-5h2m13 4h2m18-3h2m12 4h2" stroke="#ffe9ad" stroke-width="2.500" stroke-linecap="round"/><path d="M284 87H426" stroke="#5cc8ff" stroke-width="3"/>
      <rect x="298" y="93" width="114" height="34" rx="7" fill="#aadcf5"/><path d="M298 116Q330 104 356 115T412 110V120Q412 127 405 127H305Q298 127 298 120Z" fill="#8cc673"/>
      <path d="M284 142Q284 132 294 132H416Q426 132 426 142V204H284Z" fill="url(#c${k})"/><path d="M284 142Q284 132 294 132H416Q426 132 426 142V190H284Z" fill="url(#a${k})"/><path d="M284 141Q285 133 294 133H416Q425 133 426 141" fill="none" stroke="#2f86c6" stroke-width="3"/><path d="M332 134V192M379 134V192" stroke="#a88655" stroke-width="2"/>
      <path d="M284 196Q284 188 293 188H417Q426 188 426 196V212Q426 217 420 217H290Q284 217 284 212Z" fill="#fff4de" stroke="#c49d63" stroke-width="1.800"/><path d="M332 189V216M379 189V216" stroke="#c49d63" stroke-width="2"/><path d="M288 211H422" stroke="#2f86c6" stroke-width="2.500"/>
      <g stroke="#0d3558" stroke-width="1.500"><rect x="299" y="162" width="30" height="28" rx="7" fill="#3f97d8" transform="rotate(-10 314 176)"/><rect x="383" y="162" width="30" height="28" rx="7" fill="#ffd668" stroke="#a87a18" transform="rotate(9 398 176)"/></g>
      <path d="M284 217H426V238H284Z" fill="#c7a26b"/><path d="M284 217H426V223H284Z" fill="#8d6b3c" opacity=".5"/><path d="M284 237H426" stroke="#5cc8ff" stroke-width="4"/><path d="M284 239H426V256H284Z" fill="#1d4668"/></g>
    <!-- puesto del chofer -->
    <g clip-path="url(#g${k})"><path d="M684 68H812V256H684Z" fill="#14283a"/><path d="M702 82H732L784 138H702Z" fill="#aadcf5"/><path d="M764 146Q790 142 812 152V226L782 218Q766 180 764 146Z" fill="#22394c"/><path d="M768 160Q772 190 784 208" stroke="#5cc8ff" stroke-width="3" fill="none"/>
      <path d="M694 122Q708 112 716 126L728 196H764Q774 198 772 210 770 218 760 218H704Q696 218 695 206Z" fill="url(#c${k})"/><path d="M696 126Q706 118 712 128L722 194 698 198Z" fill="url(#a${k})"/><rect x="694" y="96" width="22" height="22" rx="8" fill="url(#c${k})"/><path d="M684 238H812V256H684Z" fill="#1d4668"/></g>
    ${rueda(190)}${rueda(895)}</svg>
  <svg class="hoja conductor" viewBox="690 74 116 176" aria-hidden="true"><defs>${pintura("r" + k)}${vidrio("x" + k)}</defs>
    <path fill-rule="evenodd" d="${CONDUCTOR}M702 90V138H784L738 88Q734 82 728 82H710Q702 82 702 90Z" fill="url(#r${k})" stroke="#0d3558" stroke-width="2.500" stroke-linejoin="round"/>
    <g class="al-volante"><path d="M708 138Q712 118 732 119 750 120 754 138Z" fill="#1f3c57"/><path d="M721 100H746V110L749 113 746 117Q742 124 730 122 720 119 721 100Z" fill="#e2a878"/><path d="M718 101Q717 87 733 86 749 88 748 101Z" fill="#1f3c57"/><path d="M718 98H748V103H718Z" fill="#ffd668"/><path d="M738 102H748Q757 104 757 108 748 106 738 106Z" fill="#0b151e"/></g>
    <path d="M702 90V138H784L738 88Q734 82 728 82H710Q702 82 702 90Z" fill="url(#x${k})" fill-opacity=".45" stroke="#0d2a40" stroke-width="3" stroke-linejoin="round"/><path d="M714 84H726L710 118 704 120V108Z" fill="#fff" opacity=".22"/>
    <path d="M690 150H806" stroke="#eef6fa" stroke-width="4"/><path d="M690 206H806" stroke="#0d3558" stroke-width="7" opacity=".5"/><path d="M690 204H806" stroke="#eaf2f7" stroke-width="4"/>${manija(698)}
    <path d="M770 142 766 130" stroke="#16242f" stroke-width="6"/><rect x="752" y="106" width="25" height="28" rx="7" fill="#3f97d8" stroke="#0d3558" stroke-width="2.500"/><path d="M757 112H771" stroke="#dff2ff" stroke-width="3" stroke-linecap="round"/></svg>
  <svg class="hoja invitado" viewBox="290 74 130 176" aria-hidden="true"><defs>${pintura("q" + k)}${vidrio("w" + k)}<radialGradient id="b${k}"><stop stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffe98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>
    <path d="${INVITADO}" fill="url(#q${k})" stroke="#0d3558" stroke-width="2.500"/>${ventana(302, 106, k).replace(`url(#v${k})`, `url(#w${k})`)}
    <path d="M290 150H420" stroke="#eef6fa" stroke-width="4"/><path d="M290 206H420" stroke="#0d3558" stroke-width="7" opacity=".5"/><path d="M290 204H420" stroke="#eaf2f7" stroke-width="4"/>
    ${brilla ? `<circle class="halo" cx="394" cy="167" r="62" fill="url(#b${k})"/><rect class="aro" x="370" y="154" width="48" height="26" rx="9" fill="none" stroke="#ffe777" stroke-width="5"/>` : ""}${manija(376, 'class="manilla"')}</svg>${brilla ? chofer() : ""}</span>`;

  /* ---- interior visto desde el asiento del invitado ---- */
  const silla = x => `<path d="M${x - 78} 70Q${x - 80} 18 ${x - 44} 12H${x + 44}Q${x + 80} 18 ${x + 78} 70V190H${x - 78}Z" fill="url(#crema)" stroke="#a88655" stroke-width="2"/><path d="M${x - 60} 72Q${x - 62} 32 ${x - 38} 27H${x + 38}Q${x + 62} 32 ${x + 60} 72V190H${x - 60}Z" fill="url(#boton)" stroke="#b58f58" stroke-width="2.500"/><path d="M${x - 78} 70Q${x - 80} 18 ${x - 44} 12H${x + 44}Q${x + 80} 18 ${x + 78} 70" fill="none" stroke="#2f86c6" stroke-width="5"/>`;
  const banca = d => `<g transform="translate(600 0) scale(${d} 1)">
      <path d="M196 176 1500 60V700H760L196 296Z" fill="url(#crema)"/><path d="M196 176 1500 60V470L196 252Z" fill="url(#boton)"/><path d="M196 176 1500 60" stroke="#2f86c6" stroke-width="6"/>
      <path d="M150 258 200 246 1500 470V900H560Z" fill="#fff4de" stroke="#c49d63" stroke-width="2.500"/><path d="M200 247 1500 471" stroke="#a88655" stroke-width="4"/><path d="M262 257 226 300M352 273 318 356M480 295 452 440" stroke="#c49d63" stroke-width="2.500"/>
      <path d="M150 258 560 900H520L140 268Z" fill="#8d6b3c"/><path class="led" d="M142 266 528 900" stroke="#5cc8ff" stroke-width="7"/></g>`;
  const tablero = () => `<svg id="panel" viewBox="0 0 1200 420" aria-hidden="true"><defs>${cuero("crema")}${capitone("boton", 34)}
    <linearGradient id="cuero" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33495c"/><stop offset=".12" stop-color="#1d3042"/><stop offset="1" stop-color="#0c1722"/></linearGradient>
    <linearGradient id="tapete" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#12304a"/><stop offset="1" stop-color="#2a6a9c"/></linearGradient><linearGradient id="traje" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#2c5173"/><stop offset=".5" stop-color="#1f3c57"/><stop offset="1" stop-color="#132a40"/></linearGradient></defs>
    <path d="M-2400 70C-900 48 100 44 380 42H820C1100 44 2100 48 3600 70V900H-2400Z" fill="url(#cuero)"/>
    <!-- pantalla del chofer -->
    <rect x="556" y="14" width="88" height="70" rx="9" fill="#0b1620" stroke="#8fa5b4" stroke-width="2.500"/><rect x="562" y="20" width="76" height="58" rx="5" fill="#12314a"/><path d="M566 70C584 66 578 52 594 54S612 40 628 34" fill="none" stroke="#5cc8ff" stroke-width="4" stroke-linecap="round"/><circle cx="628" cy="32" r="5" fill="#ffd668"/><text id="vel-num" x="582" y="42" font-size="19">0</text><text x="614" y="70" font-size="11">km/h</text>
    <!-- timón y chofer de espaldas -->
    <g id="timon"><circle cx="470" cy="24" r="84" fill="none" stroke="#050b11" stroke-width="17"/><circle cx="470" cy="24" r="84" fill="none" stroke="#33495c" stroke-width="11"/><path d="M386 24H554" stroke="#22323f" stroke-width="16"/>
      <g fill="#fff" stroke="#b9c9d4" stroke-width="2.500"><rect x="378" y="-30" width="34" height="30" rx="13" transform="rotate(-28 395 -15)"/><rect x="528" y="-30" width="34" height="30" rx="13" transform="rotate(28 545 -15)"/></g></g>
    <path d="M400 90Q376 50 388 6L408 2Q404 30 420 44ZM540 90Q564 50 552 6L532 2Q536 30 520 44Z" fill="#1f3c57"/><path d="M386 8 409 3V-6L386 0ZM554 8 531 3V-6L554 0Z" fill="#fff"/>
    <path d="M398 120Q394 32 440 18H500Q546 32 542 120Z" fill="url(#traje)"/><path d="M446-14H494V22Q470 34 446 22Z" fill="#c98b5f"/><path d="M440 18 446 6Q470 22 494 6L500 18 470 30Z" fill="#fff"/>
    <path d="M426-62H514Q518-18 494-6 470 4 446-6 422-18 426-62Z" fill="#e2a878"/><path d="M426-62H514Q516-30 504-18 470-6 436-18 424-30 426-62Z" fill="#3a2417"/><ellipse cx="424" cy="-42" rx="7" ry="12" fill="#e2a878"/><ellipse cx="516" cy="-42" rx="7" ry="12" fill="#e2a878"/>
    <path d="M418-72Q406-116 470-120 534-116 522-72L516-56H424Z" fill="url(#traje)"/><path d="M417-74Q470-64 523-74L516-54Q470-45 424-54Z" fill="#ffd668"/>
    ${silla(470)}${silla(730)}
    <!-- división con el radio -->
    <path d="M-2400 150H3600V262H-2400Z" fill="url(#cuero)"/><path d="M-2400 151H3600" stroke="#dfe9ef" stroke-width="4"/><path class="led" d="M-2400 160H3600" stroke="#5cc8ff" stroke-width="4"/>
    <path d="M-2400 262H3600V900H-2400Z" fill="url(#tapete)"/><path d="M-2400 262H3600V276H-2400Z" fill="#06121f" opacity=".45"/>
    ${banca(-1)}${banca(1)}
    <!-- mesita con el regalo para Naythan -->
    <ellipse cx="600" cy="402" rx="116" ry="22" fill="#06121f" opacity=".4"/><path d="M488 372H712L728 396Q600 416 472 396Z" fill="#8d6b3c"/><path d="M488 372Q600 356 712 372 600 392 488 372Z" fill="#d7b27a"/>
    <rect x="556" y="304" width="88" height="70" rx="6" fill="#3f97d8"/><path d="M624 304H638Q644 304 644 310V368Q644 374 638 374H624Z" fill="#1f6fae"/><rect x="548" y="292" width="104" height="22" rx="6" fill="#5fb0e8"/><path d="M590 292H610V374H590Z" fill="#ffd668"/><path d="M600 292C570 296 552 282 562 270S594 274 600 292ZM600 292C630 296 648 282 638 270S606 274 600 292Z" fill="#ffd668" stroke="#c98f1c" stroke-width="2.500"/><rect x="591" y="282" width="18" height="15" rx="6" fill="#f2b632"/>
  </svg>`;
  return { lado, tablero, vel: v => document.getElementById("vel-num").textContent = Math.round(v) };
})();
