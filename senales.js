/* Catálogo de señales dibujadas en SVG (dibujos simplificados, no a escala oficial) */
{
const R = '#d0202e', A = '#1450a3', W = '#ffffff', K = '#111111', Y = '#f6c700', GR = '#8a8a8a', AS = '#3b4049', V = '#1ea84a', AM = '#f59f00', OFF = '#3a3f45';
const FT = 'font-family="Overpass,Arial,sans-serif" font-weight="800" text-anchor="middle"';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (t, x, y, s, c) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" ${FT}>${esc(t)}</text>`;
const at = (g, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
const espejo = g => `<g transform="translate(100 0) scale(-1 1)">${g}</g>`;
const ln = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const rueda = (x, y, r, c, b) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="3"/>`;

/* pictogramas en una caja de 100 x 100; c = tinta, b = fondo */
const P = {
  coche: (c, b) => `<path d="M10 64v-9q0-4 4-5l13-3 11-11h24l13 11 11 2q4 1 4 5v10z" fill="${c}"/><path d="M41 40h9v8H32zM54 40h7l9 8H54z" fill="${b}"/>${rueda(29, 66, 8, c, b)}${rueda(71, 66, 8, c, b)}`,
  cocheF: (c, b) => `<path d="M30 46l5-12q1-3 4-3h22q3 0 4 3l5 12q4 1 4 5v13H26V51q0-4 4-5z" fill="${c}"/><path d="M36 45l3-9h22l3 9z" fill="${b}"/><circle cx="33" cy="54" r="3" fill="${b}"/><circle cx="67" cy="54" r="3" fill="${b}"/><rect x="27" y="63" width="9" height="8" rx="2" fill="${c}"/><rect x="64" y="63" width="9" height="8" rx="2" fill="${c}"/>`,
  camionF: (c, b) => `<rect x="28" y="20" width="44" height="46" rx="4" fill="${c}"/><rect x="33" y="27" width="34" height="15" fill="${b}"/><rect x="30" y="64" width="9" height="9" rx="2" fill="${c}"/><rect x="61" y="64" width="9" height="9" rx="2" fill="${c}"/>`,
  camion: (c, b) => `<rect x="8" y="28" width="54" height="34" fill="${c}"/><path d="M65 38h14l11 13v11H65z" fill="${c}"/><path d="M69 42h9l7 9H69z" fill="${b}"/>${[22, 44, 78].map(x => rueda(x, 66, 7, c, b)).join('')}`,
  moto: c => `<circle cx="24" cy="66" r="12" fill="none" stroke="${c}" stroke-width="5"/><circle cx="78" cy="66" r="12" fill="none" stroke="${c}" stroke-width="5"/>${ln('M24 66l16-14h20l18 14M66 40h8l4 26', c, 6)}<path d="M38 46h30l-4 10H42z" fill="${c}"/><circle cx="52" cy="20" r="7" fill="${c}"/>${ln('M50 29l-6 16h14M52 31l14 9', c, 7)}`,
  ciclomotor: c => `<circle cx="26" cy="68" r="10" fill="none" stroke="${c}" stroke-width="5"/><circle cx="76" cy="68" r="10" fill="none" stroke="${c}" stroke-width="5"/>${ln('M26 68h20q6-16 16-16h6l8 16M64 52l4-22h8', c, 6)}<rect x="28" y="46" width="22" height="8" rx="3" fill="${c}"/>`,
  bici: c => `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="64" r="14"/><circle cx="76" cy="64" r="14"/><path d="M24 64l14-24h26L76 64M38 40l12 24 14-24M33 32h12M62 30l2 10"/></g>`,
  ciclista: c => P.bici(c) + `<circle cx="48" cy="12" r="7" fill="${c}"/>` + ln('M46 21l-6 18 12 6M48 24l14 10', c, 6),
  peaton: c => `<circle cx="54" cy="16" r="8" fill="${c}"/>` + ln('M52 30l-6 24-10 24M46 54l14 22M50 34l-14 14M50 34l14 12', c, 8),
  ninos: c => at(P.peaton(c), -2, 8, .7) + at(P.peaton(c), 36, 24, .6),
  vaca: c => `<path d="M16 38h48l8-6h10l4 6-2 8-8 2-2 6v6h-4l-2 16h-6l-1-14H34l-2 14h-6l-2-14q-6-2-8-8z" fill="${c}"/>${ln('M74 32l-2-6M82 32l2-6', c, 3)}${ln('M16 40q-6 6-4 16', c, 3)}`,
  ciervo: c => `<path d="M14 72l14-14q-2-8 4-12l24-4 10-12 2-10h6l-2 10 8-4 2 4-10 8-2 8-8 4-2 10 14 14-4 4-16-12-18 2-16 12z" fill="${c}"/>${ln('M70 20l-4-10M74 20l4-10M66 12l-4-2M78 12l4-2', c, 3)}`,
  tren: (c, b) => `<rect x="10" y="40" width="50" height="24" fill="${c}"/><rect x="56" y="26" width="30" height="38" fill="${c}"/><rect x="62" y="32" width="18" height="12" fill="${b}"/><rect x="20" y="24" width="10" height="16" fill="${c}"/><rect x="8" y="64" width="80" height="4" fill="${c}"/>${[24, 44, 70].map(x => `<circle cx="${x}" cy="72" r="7" fill="${c}"/>`).join('')}`,
  tranvia: (c, b) => `${ln('M36 30l14-14 14 14M32 16h36', c, 3)}<rect x="14" y="30" width="72" height="38" rx="6" fill="${c}"/>${[22, 42, 62].map(x => `<rect x="${x}" y="36" width="14" height="12" fill="${b}"/>`).join('')}<circle cx="30" cy="72" r="6" fill="${c}"/><circle cx="70" cy="72" r="6" fill="${c}"/>`,
  valla: c => `<rect x="12" y="36" width="76" height="9" fill="${c}"/><rect x="12" y="54" width="76" height="9" fill="${c}"/>${[18, 40, 62, 82].map(x => `<rect x="${x - 3}" y="28" width="6" height="50" fill="${c}"/>`).join('')}`,
  cruce: c => `<rect x="43" y="10" width="14" height="80" fill="${c}"/><rect x="16" y="45" width="68" height="8" fill="${c}"/>`,
  cruceD: c => `<rect x="43" y="10" width="14" height="80" fill="${c}"/><rect x="50" y="45" width="36" height="8" fill="${c}"/>`,
  cruceI: c => `<rect x="43" y="10" width="14" height="80" fill="${c}"/><rect x="14" y="45" width="36" height="8" fill="${c}"/>`,
  aspa: c => `<path d="M22 22L78 78M78 22L22 78" stroke="${c}" stroke-width="12"/>`,
  glorieta: c => `<circle cx="50" cy="50" r="22" fill="none" stroke="${c}" stroke-width="8"/>` + [0, 120, 240].map(a => `<polygon points="38,28 54,18 54,38" fill="${c}" transform="rotate(${a} 50 50)"/>`).join(''),
  curvaD: c => ln('M40 88V58q0-24 22-26', c, 10) + `<polygon points="58,16 80,32 58,48" fill="${c}"/>`,
  curvaI: c => espejo(P.curvaD(c)),
  curvas: c => ln('M40 90V76q0-12 10-16t10-16V30', c, 9) + `<polygon points="46,32 60,12 74,32" fill="${c}"/>`,
  curvasI: c => espejo(P.curvas(c)),
  estrecho: c => ln('M32 90V66l10-18V12M68 90V66l-10-18V12', c, 7),
  estrechoD: c => ln('M34 90V12M66 90V66l-12-18V12', c, 7),
  estrechoI: c => espejo(P.estrechoD(c)),
  resalto: c => `<path d="M8 70h26q16-26 32 0h26v8H8z" fill="${c}"/>`,
  baden: c => `<path d="M8 52h26q16 26 32 0h26v26H8z" fill="${c}"/>`,
  irregular: c => `<path d="M6 70h14q10-22 20 0h20q10-22 20 0h14v8H6z" fill="${c}"/>`,
  bajada: c => `<polygon points="10,40 90,80 10,80" fill="${c}"/>` + tx('10%', 68, 44, 24, c),
  subida: c => `<polygon points="10,80 90,40 90,80" fill="${c}"/>` + tx('10%', 32, 44, 24, c),
  obras: c => `<circle cx="36" cy="20" r="7" fill="${c}"/>${ln('M36 30l6 22-10 22M42 52l14 20M38 34l22 12', c, 7)}${ln('M58 44l14 26', c, 4)}<path d="M62 84q14-20 30 0z" fill="${c}"/>`,
  desliz: c => `<path d="M30 40l4-12h32l4 12q4 1 4 5v10H26V45q0-4 4-5z" fill="${c}"/><rect x="28" y="54" width="8" height="7" fill="${c}"/><rect x="64" y="54" width="8" height="7" fill="${c}"/>${ln('M34 66q-8 6 0 12t0 12M66 66q-8 6 0 12t0 12', c, 4)}`,
  hielo: c => [0, 60, 120].map(a => `<g transform="rotate(${a} 50 50)">${ln('M50 14V86M42 22l8 8 8-8M42 78l8-8 8 8', c, 5)}</g>`).join(''),
  desprend: c => `<polygon points="12,88 12,16 46,88" fill="${c}"/><circle cx="58" cy="48" r="7" fill="${c}"/><circle cx="70" cy="64" r="6" fill="${c}"/><circle cx="56" cy="76" r="5" fill="${c}"/>`,
  viento: c => ln('M22 88V14', c, 5) + `<polygon points="24,18 84,28 84,44 24,52" fill="${c}"/>`,
  muelle: (c, b) => `<g transform="rotate(28 50 40)">${at(P.coche(c, b), 10, -6, .8)}</g>` + ln('M8 82q10-8 21 0t21 0 21 0 21 0', c, 5),
  gravilla: (c, b) => at(P.coche(c, b), -4, 22, .7) + [[76, 30, 5], [86, 46, 4], [72, 50, 4], [88, 26, 3], [80, 62, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),
  congestion: (c, b) => at(P.cocheF(c, b), 25, -8, .55) + at(P.cocheF(c, b), 2, 30, .55) + at(P.cocheF(c, b), 48, 30, .55),
  visib: (c, b) => at(P.cocheF(c, b), 15, -10, .7) + ln('M14 70h72M22 82h56', c, 5),
  avion: c => `<path d="M50 10q5 0 5 9v17l31 17v8l-31-9v17l9 7v6l-14-4-14 4v-6l9-7V62l-31 9v-8l31-17V19q0-9 5-9z" fill="${c}"/>`,
  excl: c => `<rect x="44" y="14" width="12" height="50" rx="4" fill="${c}"/><circle cx="50" cy="78" r="7" fill="${c}"/>`,
  semafT: () => `<rect x="36" y="8" width="28" height="84" rx="6" fill="${K}"/><circle cx="50" cy="24" r="9" fill="${R}"/><circle cx="50" cy="50" r="9" fill="${Y}"/><circle cx="50" cy="76" r="9" fill="${V}"/>`,
  dosSentidos: c => ln('M36 14V72M64 86V28', c, 9) + `<polygon points="24,68 36,90 48,68" fill="${c}"/><polygon points="52,32 64,10 76,32" fill="${c}"/>`,
  arriba: c => ln('M50 90V32', c, 13) + `<polygon points="26,38 50,8 74,38" fill="${c}"/>`,
  giraD: c => ln('M38 90V56q0-12 12-12h12', c, 12) + `<polygon points="58,24 86,44 58,64" fill="${c}"/>`,
  giraI: c => espejo(P.giraD(c)),
  diagDR: c => ln('M24 24L64 64', c, 12) + `<polygon points="82,82 46,78 78,46" fill="${c}"/>`,
  dosDir: c => ln('M40 90V30', c, 11) + `<polygon points="22,34 40,8 58,34" fill="${c}"/>` + ln('M40 70q0-12 12-12h12', c, 10) + `<polygon points="60,42 84,58 60,74" fill="${c}"/>`,
  mediaVuelta: c => ln('M64 90V44q0-16-16-16t-16 16v16', c, 10) + `<polygon points="18,56 32,80 46,56" fill="${c}"/>`,
  claxon: c => `<path d="M18 42h12l32-18v52L30 58H18z" fill="${c}"/>` + ln('M70 36q8 14 0 28M80 28q12 22 0 44', c, 4),
  cadenas: (c, b) => `<circle cx="50" cy="50" r="30" fill="none" stroke="${c}" stroke-width="12"/><circle cx="50" cy="50" r="9" fill="${c}"/>` + [0, 30, 60, 90, 120, 150].map(a => `<path d="M50 14v12M50 74v12" stroke="${b}" stroke-width="3" transform="rotate(${a} 50 50)"/>`).join(''),
  faro: c => `<path d="M46 24q-26 0-26 26t26 26z" fill="${c}"/>` + ln('M54 28l30 10M54 42l30 10M54 56l30 10M54 70l30 10', c, 6),
  tractor: (c, b) => `<path d="M24 46V20h26v22h32v16H44z" fill="${c}"/><rect x="30" y="24" width="14" height="14" fill="${b}"/><circle cx="32" cy="64" r="18" fill="${c}"/><circle cx="32" cy="64" r="7" fill="${b}"/><circle cx="76" cy="70" r="11" fill="${c}"/><circle cx="76" cy="70" r="4" fill="${b}"/>`,
  motoCoche: (c, b) => at(P.moto(c), 20, -6, .6) + at(P.coche(c, b), 20, 34, .6),
  adel: () => at(P.cocheF(K, W), -14, 4, .9) + at(P.cocheF(R, W), 24, 4, .9),
  adelCam: () => at(P.cocheF(K, W), -14, 4, .9) + at(P.camionF(R, W), 24, 4, .9),
  adelFin: () => at(P.cocheF(GR, W), -14, 4, .9) + at(P.cocheF(GR, W), 24, 4, .9),
  adelCamFin: () => at(P.cocheF(GR, W), -14, 4, .9) + at(P.camionF(GR, W), 24, 4, .9),
  ancho: c => tx('2,2 m', 50, 66, 26, c) + ln('M14 34h72', c, 4) + `<polygon points="10,34 22,26 22,42" fill="${c}"/><polygon points="90,34 78,26 78,42" fill="${c}"/>`,
  alto: c => tx('3,5 m', 50, 60, 26, c) + `<polygon points="50,6 40,20 60,20" fill="${c}"/><polygon points="50,94 40,80 60,80" fill="${c}"/>`,
  sep: (c, b) => at(P.coche(c, b), 15, -12, .7) + tx('70 m', 50, 82, 26, c),
  autopista: c => ln('M30 88L45 48M70 88L55 48', c, 6) + ln('M50 88v-8M50 72v-8M50 56v-6', c, 3) + ln('M18 36H82', c, 7) + ln('M26 36v12M74 36v12', c, 5),
  autovia: c => ln('M10 88L36 34M42 88L46 34M58 88L54 34M90 88L64 34', c, 5) + ln('M26 88l9-26M74 88l-9-26', c, 2),
  tunel: c => `<path d="M12 84V50q0-34 38-34t38 34v34H70V54q0-18-20-18T30 54v30z" fill="${c}"/>`,
  sinSalida: () => `<rect x="42" y="34" width="16" height="56" fill="${W}"/><rect x="20" y="16" width="60" height="18" fill="${R}"/>`,
  bus: (c, b) => `<rect x="12" y="22" width="76" height="46" rx="6" fill="${c}"/><rect x="18" y="28" width="64" height="16" fill="${b}"/>${rueda(28, 70, 7, c, b)}${rueda(72, 70, 7, c, b)}`,
  residencial: c => `<path d="M8 50l22-20 22 20v34H8z" fill="${c}"/>` + at(P.peaton(c), 44, 16, .7) + `<circle cx="84" cy="80" r="6" fill="${c}"/>`,
  carrilBus: c => tx('BUS', 50, 40, 26, c) + ln('M22 92V52M78 92V52', c, 4) + ln('M50 92v-8M50 76v-8M50 60v-6', c, 3),
  gasolina: (c, b) => `<rect x="24" y="20" width="32" height="62" rx="3" fill="${c}"/><rect x="29" y="26" width="22" height="14" fill="${b}"/>` + ln('M56 42h8q6 0 6 6v22q0 6 6 6', c, 5),
  restaurante: c => ln('M36 16v22q0 8 6 8v38M30 16v18M42 16v18', c, 5) + `<path d="M62 84V16q14 6 14 30H62z" fill="${c}"/>`,
  cafe: c => `<path d="M22 38h44v16q0 20-22 20T22 54z" fill="${c}"/>` + ln('M66 44h6q8 0 8 8t-8 8h-8M16 82h58', c, 5),
  hotel: c => `<rect x="10" y="22" width="7" height="56" fill="${c}"/><rect x="10" y="56" width="80" height="9" fill="${c}"/><rect x="83" y="56" width="7" height="22" fill="${c}"/><path d="M40 56V44q0-6 6-6h36q8 0 8 8v10z" fill="${c}"/><circle cx="28" cy="47" r="7" fill="${c}"/>`,
  telefono: c => `<path d="M28 18q-12 6-6 24 10 26 30 36 16 6 24-4l-11-13-11 4q-10-6-16-18l4-11z" fill="${c}"/>`,
  taller: c => ln('M26 78l32-32', c, 11) + `<path d="M56 20a16 16 0 1 0 24 24l-10-1-5-8-2-10z" fill="${c}"/>`,
  auxilio: () => `<rect x="40" y="14" width="20" height="72" fill="${R}"/><rect x="14" y="40" width="72" height="20" fill="${R}"/>`
};

const glifo = (g, c, b) => {
  if (!g) return '';
  if (g.startsWith('t:')) { const [, t, s] = g.split(':'); const n = +s || (t.length > 3 ? 26 : t.length === 3 ? 34 : 46); return tx(t, 50, 50 + n * .36, n, c); }
  return P[g](c, b);
};
const octo = r => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return (50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1); }).join(' ');
const rayas = (c, w) => [-14, -5, 4, 13].map(o => `<line x1="${24 + o}" y1="${76 + o}" x2="${76 + o}" y2="${24 + o}" stroke="${c}" stroke-width="${w}"/>`).join('');
const triangulo = (dentro, g, c) => `<polygon points="50,4 97,90 3,90" fill="${W}"/><polygon points="50,11 91,86.5 9,86.5" fill="${R}"/><polygon points="50,24 81,80.5 19,80.5" fill="${dentro}"/>` + at(glifo(g, c, dentro), 27, 37.5, .46);
const anillo = (dentro, g) => `<circle cx="50" cy="50" r="48" fill="${W}"/><circle cx="50" cy="50" r="45" fill="${R}"/><circle cx="50" cy="50" r="35" fill="${dentro}"/>` + at(glifo(g, K, dentro), 20, 20, .6);
const cuadro = (g, c = W) => `<rect x="3" y="3" width="94" height="94" rx="10" fill="${W}"/><rect x="7" y="7" width="86" height="86" rx="7" fill="${A}"/>` + at(glifo(g, c, A), 14, 14, .72);
const luces = (on, extra = '') => `<rect x="32" y="4" width="36" height="92" rx="9" fill="#1b1f24"/>` + [[R, 22, 'r'], [AM, 50, 'a'], [V, 78, 'v']].map(([col, y, k]) => `<circle cx="50" cy="${y}" r="11" fill="${on.includes(k) ? col : OFF}"/>`).join('') + extra;
const agente = (brazos, extra = '') => `<circle cx="50" cy="16" r="9" fill="#1d3557"/><rect x="38" y="27" width="24" height="36" rx="7" fill="#1d3557"/><rect x="38" y="40" width="24" height="5" fill="${Y}"/>${ln('M44 62v28M56 62v28', '#1d3557', 9)}${ln(brazos, '#1d3557', 8)}${extra}`;
const asfalto = s => `<rect x="2" y="2" width="96" height="96" rx="12" fill="${AS}"/>${s}`;
const tramos = (x, w, h, gap, col = W) => { let s = ''; for (let y = 6; y < 94; y += h + gap) s += `<rect x="${x}" y="${y}" width="${w}" height="${Math.min(h, 94 - y)}" fill="${col}"/>`; return s; };

function dibuja(f, g, m) {
  let s = '';
  switch (f) {
    case 'tri': s = triangulo(W, g, K); break;
    case 'triY': s = triangulo(Y, g, K); break;
    case 'pro': s = anillo(W, g); break;
    case 'proY': s = anillo(Y, g); break;
    case 'proB': s = anillo(A, ''); break;
    case 'obl': s = `<circle cx="50" cy="50" r="48" fill="${W}"/><circle cx="50" cy="50" r="45" fill="${A}"/>` + at(glifo(g, W, A), 17, 17, .66); break;
    case 'fin': s = `<circle cx="50" cy="50" r="48" fill="${W}" stroke="#999" stroke-width="2"/>` + at(glifo(g, GR, W), 20, 20, .6) + rayas('#333', 2.5); break;
    case 'sq': s = cuadro(g); break;
    case 'serv': s = `<rect x="3" y="3" width="94" height="94" rx="10" fill="${W}"/><rect x="7" y="7" width="86" height="86" rx="7" fill="${A}"/><rect x="17" y="15" width="66" height="60" rx="3" fill="${W}"/>` + at(glifo(g, K, W), 22, 17, .56); break;
    case 'panel': s = `<rect x="4" y="24" width="92" height="52" rx="6" fill="${W}" stroke="${K}" stroke-width="4"/>` + tx(g, 50, 60, 25, K); break;
    case 'panelP': s = `<rect x="6" y="4" width="88" height="92" rx="8" fill="${W}" stroke="${K}" stroke-width="4"/>` + at(glifo(g, K, W), 12, 10, .76); break;
    case 'stop': s = `<polygon points="${octo(49)}" fill="${W}"/><polygon points="${octo(45)}" fill="${R}"/>` + tx('STOP', 50, 59, 25, W); break;
    case 'ceda': s = `<polygon points="2,9 98,9 50,97" fill="${W}"/><polygon points="8,13 92,13 50,90" fill="${R}"/><polygon points="22,20 78,20 50,72" fill="${W}"/>`; break;
    case 'prior': s = `<polygon points="50,2 98,50 50,98 2,50" fill="${W}" stroke="#555" stroke-width="1.5"/><polygon points="50,17 83,50 50,83 17,50" fill="${Y}"/>`; break;
    case 'finprior': s = `<clipPath id="cpF"><polygon points="50,17 83,50 50,83 17,50"/></clipPath><polygon points="50,2 98,50 50,98 2,50" fill="${W}" stroke="#555" stroke-width="1.5"/><polygon points="50,17 83,50 50,83 17,50" fill="${Y}"/><g clip-path="url(#cpF)">${rayas(K, 2.5)}</g>`; break;
    case 'r5': s = anillo(W, '') + ln('M40 78V36', R, 7) + `<polygon points="32,40 40,24 48,40" fill="${R}"/>` + ln('M60 22v42', K, 7) + `<polygon points="52,60 60,76 68,60" fill="${K}"/>`; break;
    case 'r6': s = cuadro('') + ln('M40 80V36', W, 8) + `<polygon points="31,40 40,22 49,40" fill="${W}"/>` + ln('M62 20v44', R, 8) + `<polygon points="53,60 62,78 71,60" fill="${R}"/>`; break;
    case 'entrada': s = anillo(R, '') + `<rect x="20" y="42" width="60" height="16" fill="${W}"/>`; break;
    case 'cruzSA': case 'cruzSA2': {
      const brazo = a => `<g transform="rotate(${a} 50 50)"><rect x="4" y="44" width="92" height="12" fill="${W}" stroke="${R}" stroke-width="2"/>${[12, 36, 60, 84].map(x => `<rect x="${x - 6}" y="44" width="10" height="12" fill="${R}"/>`).join('')}</g>`;
      s = brazo(40) + brazo(-40) + (f === 'cruzSA2' ? `<g transform="translate(0 30)">${brazo(0)}</g>` : ''); break;
    }
    case 'zona30': s = `<rect x="6" y="2" width="88" height="96" rx="8" fill="${W}" stroke="${K}" stroke-width="3"/>` + tx('ZONA', 50, 24, 18, K) + `<circle cx="50" cy="60" r="30" fill="${R}"/><circle cx="50" cy="60" r="23" fill="${W}"/>` + tx('30', 50, 70, 26, K); break;
    case 'chev': s = `<rect x="2" y="20" width="96" height="60" rx="4" fill="${W}" stroke="${R}" stroke-width="2"/>` + [16, 44, 72].map(x => `<polygon points="${x},26 ${x + 14},26 ${x + 28},50 ${x + 14},74 ${x},74 ${x + 14},50" fill="${R}"/>`).join(''); break;
    case 'cono': s = `<rect x="18" y="84" width="64" height="10" rx="3" fill="#e8590c"/><polygon points="44,8 56,8 76,86 24,86" fill="#e8590c"/><polygon points="40,30 60,30 64,44 36,44" fill="${W}"/><polygon points="33,56 67,56 71,70 29,70" fill="${W}"/>`; break;
    case 'sem': s = g === 'rr' ? `<rect x="4" y="28" width="92" height="44" rx="10" fill="#1b1f24"/><circle cx="28" cy="50" r="15" fill="${R}"/><circle cx="72" cy="50" r="15" fill="${R}"/><rect x="40" y="76" width="20" height="20" fill="#1b1f24"/>`
      : g === 'ai' ? luces('a', ln('M20 50h-12M80 50h12M24 36l-9-6M76 36l9-6M24 64l-9 6M76 64l9 6', AM, 3))
      : g === 'fv' ? luces('r', `<circle cx="50" cy="78" r="11" fill="#0d2414"/>` + ln('M43 78h12', V, 4) + `<polygon points="53,72 60,78 53,84" fill="${V}"/>`)
      : luces(g); break;
    case 'agente1': s = agente('M60 32l8-2V4M40 32l-6 26'); break;
    case 'agente2': s = agente('M40 34H10M60 34H90'); break;
    case 'agente3': s = agente('M60 32l14 14 8 8M40 32l-6 26', `<rect x="78" y="50" width="12" height="18" rx="3" fill="${R}"/>` + ln('M92 44l6-4M94 58h6', R, 3)); break;
    case 'marca': s = asfalto(({
      continua: `<rect x="46" y="6" width="8" height="88" fill="${W}"/>`,
      discontinua: tramos(46, 8, 18, 12),
      aviso: tramos(46, 8, 24, 6),
      mixta: `<rect x="38" y="6" width="7" height="88" fill="${W}"/>` + tramos(55, 7, 18, 12) + ln('M80 82V60', W, 4) + `<polygon points="74,62 80,50 86,62" fill="${W}"/>`,
      detencion: `<rect x="8" y="64" width="84" height="9" fill="${W}"/>` + tx('STOP', 50, 50, 26, W),
      ceda: `<polygon points="32,18 68,18 50,50" fill="${W}"/><polygon points="38,22 62,22 50,42" fill="${AS}"/>` + [10, 30, 50, 70].map(x => `<rect x="${x}" y="64" width="13" height="8" fill="${W}"/>`).join(''),
      cebra: [10, 27, 44, 61, 78].map(x => `<rect x="${x}" y="18" width="11" height="64" fill="${W}"/>`).join(''),
      cebreado: `<polygon points="50,10 82,90 18,90" fill="none" stroke="${W}" stroke-width="4"/><clipPath id="cpC"><polygon points="50,10 82,90 18,90"/></clipPath><g clip-path="url(#cpC)">${[0, 14, 28, 42, 56, 70, 84].map(y => `<line x1="10" y1="${y + 20}" x2="90" y2="${y - 20}" stroke="${W}" stroke-width="5"/>`).join('')}</g>`,
      flechas: tramos(48, 4, 14, 10) + ln('M26 90V40', W, 7) + `<polygon points="16,44 26,24 36,44" fill="${W}"/>` + ln('M70 90V60q0-10 10-10h4', W, 7) + `<polygon points="82,40 96,50 82,60" fill="${W}"/>`,
      zigzag: `<rect x="2" y="70" width="96" height="28" fill="#9aa1ab"/>` + ln('M6 56l11-14 11 14 11-14 11 14 11-14 11 14 11-14 11 14', Y, 5),
      amaC: `<rect x="2" y="62" width="96" height="36" fill="#9aa1ab"/><rect x="2" y="56" width="96" height="6" fill="${Y}"/>`,
      amaD: `<rect x="2" y="62" width="96" height="36" fill="#9aa1ab"/>` + [4, 30, 56, 82].map(x => `<rect x="${x}" y="56" width="16" height="6" fill="${Y}"/>`).join('')
    })[g]); break;
  }
  if (m === 'diag') s += `<line x1="24" y1="24" x2="76" y2="76" stroke="${R}" stroke-width="8"/>`;
  if (m === 'x') s += `<line x1="26" y1="26" x2="74" y2="74" stroke="${R}" stroke-width="8"/><line x1="74" y1="26" x2="26" y2="74" stroke="${R}" stroke-width="8"/>`;
  if (m === 'barra') s += `<line x1="14" y1="86" x2="86" y2="14" stroke="${R}" stroke-width="9"/>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="Dibujo de la señal">${s}</svg>`;
}

const cats = [
  { id: 'nuevas', t: 'Nuevas (2025)', d: 'Del catálogo nuevo (RD 465/2025), en vigor desde el 1 de julio de 2025 y ya en el examen. También se han redibujado otras sin cambiar su significado: paso a nivel sin barreras (tren moderno), pendientes (con flecha), peatones, niños, ciclistas y visibilidad reducida.' },
  { id: 'prioridad', t: 'Prioridad', d: 'STOP, ceda el paso y quién pasa primero en los estrechamientos.' },
  { id: 'peligro', t: 'Peligro', d: 'Triángulo con borde rojo: avisan de un peligro que viene más adelante.' },
  { id: 'prohibicion', t: 'Prohibición', d: 'Círculo con borde rojo: prohíben algo desde la señal.' },
  { id: 'obligacion', t: 'Obligación', d: 'Círculo azul: obligan a hacer algo.' },
  { id: 'fin', t: 'Fin de prohibición u obligación', d: 'Fondo blanco con rayas negras (o barra roja en las azules): se acaba lo que se prohibía u obligaba.' },
  { id: 'indicacion', t: 'Indicación', d: 'Cuadrado o rectángulo azul: informan o dan indicaciones.' },
  { id: 'servicios', t: 'Servicios', d: 'Azules con recuadro blanco: servicios cercanos a la vía.' },
  { id: 'semaforos', t: 'Semáforos', d: 'Qué significa cada luz.' },
  { id: 'agentes', t: 'Agentes', d: 'Las señales de los agentes están por encima de todas las demás.' },
  { id: 'marcas', t: 'Marcas viales', d: 'Líneas y dibujos pintados en la calzada.' },
  { id: 'obras', t: 'Obras y balizamiento', d: 'Fondo amarillo en obras: prevalecen sobre las señales fijas.' }
];

/* [categoría, código, nombre, significado, forma, pictograma, modificador] */
const L = [
  ['prioridad', 'R-1', 'Ceda el paso', 'Cede el paso a los que circulan por la vía a la que llegas. Si no viene nadie, no hace falta parar.', 'ceda'],
  ['prioridad', 'R-2', 'Detención obligatoria (STOP)', 'Detente siempre en la línea de detención (o antes de la vía si no la hay) y cede el paso, venga quien venga.', 'stop'],
  ['prioridad', 'R-3', 'Calzada con prioridad', 'Tienes prioridad en las intersecciones de esta vía.', 'prior'],
  ['prioridad', 'R-4', 'Fin de prioridad', 'Se acaba la prioridad de la vía por la que vas.', 'finprior'],
  ['prioridad', 'R-5', 'Prioridad al sentido contrario', 'En el paso estrecho, cedes el paso a los que vienen de frente (tu flecha es la roja).', 'r5'],
  ['prioridad', 'R-6', 'Prioridad respecto al sentido contrario', 'En el paso estrecho, tienes preferencia sobre los que vienen de frente.', 'r6'],

  ['peligro', 'P-1', 'Intersección con prioridad', 'Cruce donde tienes prioridad sobre la vía que lo corta (el trazo fino).', 'tri', 'cruce'],
  ['peligro', 'P-1a', 'Intersección con prioridad sobre vía a la derecha', 'La vía que llega por la derecha debe cederte el paso.', 'tri', 'cruceD'],
  ['peligro', 'P-1b', 'Intersección con prioridad sobre vía a la izquierda', 'La vía que llega por la izquierda debe cederte el paso.', 'tri', 'cruceI'],
  ['peligro', 'P-2', 'Intersección con prioridad a la derecha', 'Cruce sin prioridad marcada: cede el paso a los que vienen por tu derecha.', 'tri', 'aspa'],
  ['peligro', 'P-3', 'Semáforos', 'Tramo regulado por semáforos más adelante.', 'tri', 'semafT'],
  ['peligro', 'P-4', 'Intersección con circulación giratoria', 'Glorieta próxima: tienen prioridad los que ya circulan por ella.', 'tri', 'glorieta'],
  ['peligro', 'P-6', 'Cruce de tranvía', 'Cruce con una línea de tranvía, que tiene preferencia.', 'tri', 'tranvia'],
  ['peligro', 'P-7', 'Paso a nivel con barreras', 'Paso a nivel protegido con barreras o semibarreras.', 'tri', 'valla'],
  ['peligro', 'P-8', 'Paso a nivel sin barreras', 'Paso a nivel sin barreras: mira bien y no te detengas encima.', 'tri', 'tren'],
  ['peligro', 'P-11', 'Situación de un paso a nivel sin barreras', 'Cruz de San Andrés: el paso a nivel está justo aquí. Con una sola vía.', 'cruzSA'],
  ['peligro', 'P-11a', 'Paso a nivel sin barreras de más de una vía', 'Igual que la anterior, pero el paso tiene dos o más vías.', 'cruzSA2'],
  ['peligro', 'P-12', 'Aeropuerto', 'Aviones a baja altura: puede haber ruido fuerte repentino.', 'tri', 'avion'],
  ['peligro', 'P-13a', 'Curva peligrosa hacia la derecha', 'Curva cerrada a la derecha: reduce antes de entrar.', 'tri', 'curvaD'],
  ['peligro', 'P-13b', 'Curva peligrosa hacia la izquierda', 'Curva cerrada a la izquierda: reduce antes de entrar.', 'tri', 'curvaI'],
  ['peligro', 'P-14a', 'Curvas peligrosas hacia la derecha', 'Varias curvas seguidas; la primera, hacia la derecha.', 'tri', 'curvas'],
  ['peligro', 'P-14b', 'Curvas peligrosas hacia la izquierda', 'Varias curvas seguidas; la primera, hacia la izquierda.', 'tri', 'curvasI'],
  ['peligro', 'P-15', 'Perfil irregular', 'Pavimento con baches u ondulaciones.', 'tri', 'irregular'],
  ['peligro', 'P-15a', 'Resalto', 'Elevación en la calzada: reduce la velocidad.', 'tri', 'resalto'],
  ['peligro', 'P-15b', 'Badén', 'Hundimiento en la calzada.', 'tri', 'baden'],
  ['peligro', 'P-16a', 'Bajada con fuerte pendiente', 'Bajada pronunciada: usa marchas cortas y el freno motor.', 'tri', 'bajada'],
  ['peligro', 'P-16b', 'Subida con fuerte pendiente', 'Subida pronunciada.', 'tri', 'subida'],
  ['peligro', 'P-17', 'Estrechamiento de calzada', 'La calzada se estrecha por los dos lados.', 'tri', 'estrecho'],
  ['peligro', 'P-17a', 'Estrechamiento por la derecha', 'La calzada se estrecha por la derecha.', 'tri', 'estrechoD'],
  ['peligro', 'P-17b', 'Estrechamiento por la izquierda', 'La calzada se estrecha por la izquierda.', 'tri', 'estrechoI'],
  ['peligro', 'P-18', 'Obras', 'Obras en la vía: modera la velocidad y sigue las indicaciones.', 'tri', 'obras'],
  ['peligro', 'P-19', 'Pavimento deslizante', 'La calzada puede resbalar (lluvia, gravilla, barro o aceite).', 'tri', 'desliz'],
  ['peligro', 'P-20', 'Peatones', 'Zona con peatones o paso de peatones cerca.', 'tri', 'peaton'],
  ['peligro', 'P-21', 'Niños', 'Zona frecuentada por niños: colegios, parques…', 'tri', 'ninos'],
  ['peligro', 'P-22', 'Ciclistas', 'Lugar donde suelen salir o cruzar ciclistas.', 'tri', 'ciclista'],
  ['peligro', 'P-23', 'Paso de animales domésticos', 'Puede haber ganado en la vía.', 'tri', 'vaca'],
  ['peligro', 'P-24', 'Paso de animales en libertad', 'Pueden cruzar animales salvajes, sobre todo al amanecer y al anochecer.', 'tri', 'ciervo'],
  ['peligro', 'P-25', 'Circulación en los dos sentidos', 'Pasas a una calzada de doble sentido (por ejemplo, tras un tramo de sentido único).', 'tri', 'dosSentidos'],
  ['peligro', 'P-26', 'Desprendimiento', 'Pueden caer piedras o haberlas en la calzada.', 'tri', 'desprend'],
  ['peligro', 'P-27', 'Muelle', 'La vía acaba en un muelle o en la orilla del agua.', 'tri', 'muelle'],
  ['peligro', 'P-28', 'Proyección de gravilla', 'Los vehículos pueden lanzar gravilla: más distancia y menos velocidad.', 'tri', 'gravilla'],
  ['peligro', 'P-29', 'Viento transversal', 'Viento fuerte de lado: sujeta firme el volante o el manillar.', 'tri', 'viento'],
  ['peligro', 'P-31', 'Congestión', 'Tramo donde suele haber retenciones.', 'tri', 'congestion'],
  ['peligro', 'P-33', 'Visibilidad reducida', 'Tramo con niebla o poca visibilidad frecuente.', 'tri', 'visib'],
  ['peligro', 'P-34', 'Pavimento deslizante por hielo o nieve', 'Puede haber hielo o nieve: suavidad con frenos, gas y dirección.', 'tri', 'hielo'],
  ['peligro', 'P-50', 'Otros peligros', 'Un peligro distinto de los anteriores; suele llevar un panel que lo explica.', 'tri', 'excl'],

  ['prohibicion', 'R-100', 'Circulación prohibida', 'Prohibido circular a todos los vehículos, en los dos sentidos.', 'pro', ''],
  ['prohibicion', 'R-101', 'Entrada prohibida', 'Prohibida la entrada a todos los vehículos (dirección prohibida).', 'entrada'],
  ['prohibicion', 'R-102', 'Entrada prohibida a vehículos de motor', 'No pueden entrar coches, motos ni ningún vehículo a motor.', 'pro', 'motoCoche'],
  ['prohibicion', 'R-104', 'Entrada prohibida a motocicletas', 'No pueden entrar las motos.', 'pro', 'moto'],
  ['prohibicion', 'R-105', 'Entrada prohibida a ciclomotores', 'No pueden entrar los ciclomotores.', 'pro', 'ciclomotor'],
  ['prohibicion', 'R-106', 'Entrada prohibida a vehículos de mercancías', 'No pueden entrar camiones ni furgones de mercancías.', 'pro', 'camion'],
  ['prohibicion', 'R-111', 'Entrada prohibida a vehículos agrícolas de motor', 'No pueden entrar tractores ni maquinaria agrícola.', 'pro', 'tractor'],
  ['prohibicion', 'R-114', 'Entrada prohibida a ciclos', 'No pueden entrar bicicletas ni otros ciclos.', 'pro', 'bici'],
  ['prohibicion', 'R-116', 'Entrada prohibida a peatones', 'Los peatones no pueden pasar.', 'pro', 'peaton'],
  ['prohibicion', 'R-200', 'Prohibido pasar sin detenerse', 'Detente obligatoriamente (peaje, aduana, control) y sigue cuando te lo permitan.', 'pro', 't:PEAJE:21'],
  ['prohibicion', 'R-201', 'Limitación de masa', 'No pueden pasar vehículos cuya masa real supere la indicada.', 'pro', 't:5,5t:30'],
  ['prohibicion', 'R-204', 'Limitación de anchura', 'No pueden pasar vehículos más anchos de lo indicado.', 'pro', 'ancho'],
  ['prohibicion', 'R-205', 'Limitación de altura', 'No pueden pasar vehículos más altos de lo indicado (con carga incluida).', 'pro', 'alto'],
  ['prohibicion', 'R-300', 'Separación mínima', 'Prohibido circular a menos de esa distancia del vehículo de delante.', 'pro', 'sep'],
  ['prohibicion', 'R-301', 'Velocidad máxima', 'No se puede superar la velocidad indicada desde la señal.', 'pro', 't:50'],
  ['prohibicion', 'R-302', 'Giro a la derecha prohibido', 'Prohibido girar a la derecha.', 'pro', 'giraD', 'diag'],
  ['prohibicion', 'R-303', 'Giro a la izquierda prohibido', 'Prohibido girar a la izquierda (y tampoco puedes hacer un cambio de sentido).', 'pro', 'giraI', 'diag'],
  ['prohibicion', 'R-304', 'Media vuelta prohibida', 'Prohibido cambiar de sentido.', 'pro', 'mediaVuelta', 'diag'],
  ['prohibicion', 'R-305', 'Adelantamiento prohibido', 'Prohibido adelantar a vehículos de motor (sí se puede a motos, bicis y ciclomotores si hay espacio y no se invade el otro sentido).', 'pro', 'adel'],
  ['prohibicion', 'R-306', 'Adelantamiento prohibido para camiones', 'Los camiones de más de 3.500 kg no pueden adelantar.', 'pro', 'adelCam'],
  ['prohibicion', 'R-307', 'Parada y estacionamiento prohibido', 'No se puede parar ni estacionar.', 'proB', '', 'x'],
  ['prohibicion', 'R-308', 'Estacionamiento prohibido', 'No se puede estacionar; parar sí.', 'proB', '', 'diag'],
  ['prohibicion', 'R-310', 'Advertencias acústicas prohibidas', 'Prohibido tocar el claxon, salvo para evitar un accidente.', 'pro', 'claxon', 'diag'],

  ['obligacion', 'R-400', 'Sentido obligatorio: de frente', 'Solo puedes seguir recto.', 'obl', 'arriba'],
  ['obligacion', 'R-400', 'Sentido obligatorio: a la derecha', 'Solo puedes girar a la derecha.', 'obl', 'giraD'],
  ['obligacion', 'R-401a', 'Paso obligatorio', 'Pasa el obstáculo o la isleta por el lado que marca la flecha.', 'obl', 'diagDR'],
  ['obligacion', 'R-402', 'Intersección de sentido giratorio obligatorio', 'Glorieta: circula en el sentido de las flechas.', 'obl', 'glorieta'],
  ['obligacion', 'R-403', 'Únicas direcciones permitidas', 'Solo puedes ir en las direcciones de las flechas.', 'obl', 'dosDir'],
  ['obligacion', 'R-405', 'Calzada para motocicletas', 'Calzada reservada a motos, que están obligadas a usarla.', 'obl', 'moto'],
  ['obligacion', 'R-407', 'Vía reservada para ciclos', 'Vía solo para bicicletas, que deben usarla.', 'obl', 'bici'],
  ['obligacion', 'R-410', 'Camino reservado para peatones', 'Solo pueden pasar peatones.', 'obl', 'peaton'],
  ['obligacion', 'R-411', 'Velocidad mínima', 'Tienes que circular al menos a esa velocidad si las condiciones lo permiten.', 'obl', 't:30'],
  ['obligacion', 'R-412', 'Cadenas para nieve', 'Obligatorio llevar cadenas u otros dispositivos para nieve.', 'obl', 'cadenas'],
  ['obligacion', 'R-413', 'Alumbrado de corto alcance', 'Obligatorio llevar encendida la luz de cruce.', 'obl', 'faro'],

  ['fin', 'R-500', 'Fin de prohibiciones', 'Se acaban todas las prohibiciones señalizadas antes.', 'fin', ''],
  ['fin', 'R-501', 'Fin de la limitación de velocidad', 'Se acaba el límite de velocidad que había (vuelve el genérico de la vía).', 'fin', 't:50'],
  ['fin', 'R-502', 'Fin de la prohibición de adelantar', 'Vuelve a estar permitido adelantar.', 'fin', 'adelFin'],
  ['fin', 'R-503', 'Fin de la prohibición de adelantar para camiones', 'Los camiones ya pueden volver a adelantar.', 'fin', 'adelCamFin'],
  ['fin', '', 'Fin de velocidad mínima', 'Se acaba la obligación de circular a esa velocidad mínima.', 'obl', 't:30', 'barra'],

  ['indicacion', 'S-1', 'Autopista', 'Empieza una autopista y sus normas especiales.', 'sq', 'autopista'],
  ['indicacion', 'S-1a', 'Autovía', 'Empieza una autovía y sus normas especiales.', 'sq', 'autovia'],
  ['indicacion', 'S-2', 'Fin de autopista', 'Se acaba la autopista y sus normas especiales.', 'sq', 'autopista', 'barra'],
  ['indicacion', 'S-3', 'Vía para automóviles', 'Vía reservada a automóviles; acceso solo por sus accesos.', 'sq', 'cocheF'],
  ['indicacion', 'S-5', 'Túnel', 'Empieza un túnel: enciende la luz de cruce.', 'sq', 'tunel'],
  ['indicacion', 'S-7', 'Velocidad máxima aconsejada', 'Velocidad recomendada para ese tramo; no es obligatoria.', 'sq', 't:60'],
  ['indicacion', 'S-11', 'Calzada de sentido único', 'Toda la calzada va en el sentido de la flecha.', 'sq', 'arriba'],
  ['indicacion', 'S-13', 'Situación de un paso para peatones', 'Aquí hay un paso de peatones: ellos tienen prioridad.', 'sq', 'peatonPaso'],
  ['indicacion', 'S-15', 'Calzada sin salida', 'La calle no tiene salida.', 'sq', 'sinSalida'],
  ['indicacion', 'S-17', 'Estacionamiento', 'Lugar donde se permite estacionar.', 'sq', 't:P:66'],
  ['indicacion', 'S-18', 'Lugar reservado para taxis', 'Solo pueden estacionar taxis.', 'sq', 't:TAXI:28'],
  ['indicacion', 'S-19', 'Parada de autobuses', 'Lugar de parada de autobuses.', 'sq', 'bus'],
  ['indicacion', 'S-28', 'Calle residencial', 'Los peatones tienen prioridad y pueden jugar; máximo 20 km/h y solo se aparca donde está señalizado.', 'sq', 'residencial'],
  ['indicacion', 'S-30', 'Zona a 30', 'Zona con velocidad máxima de 30 km/h.', 'zona30'],
  ['indicacion', 'S-51', 'Carril reservado para autobuses', 'Carril solo para autobuses (y los vehículos que indique la señal).', 'sq', 'carrilBus'],
  ['indicacion', 'S-23', 'Hospital', 'Hospital cercano: evita ruidos, como el claxon.', 'sq', 't:H:60'],
  ['indicacion', '', 'Panel de distancia', 'Panel complementario: a qué distancia está el peligro o dónde empieza lo que indica la señal.', 'panel', '150 m'],

  ['servicios', '', 'Información turística', 'Oficina o punto de información turística.', 'serv', 't:i:64'],
  ['servicios', '', 'Puesto de socorro', 'Puesto de primeros auxilios.', 'serv', 'auxilio'],
  ['servicios', '', 'Surtidor de carburante', 'Gasolinera cercana.', 'serv', 'gasolina'],
  ['servicios', '', 'Taller', 'Taller de reparación.', 'serv', 'taller'],
  ['servicios', '', 'Teléfono', 'Teléfono disponible.', 'serv', 'telefono'],
  ['servicios', '', 'Restaurante', 'Restaurante cercano.', 'serv', 'restaurante'],
  ['servicios', '', 'Cafetería', 'Cafetería cercana.', 'serv', 'cafe'],
  ['servicios', '', 'Hotel o motel', 'Alojamiento cercano.', 'serv', 'hotel'],

  ['semaforos', '', 'Luz roja', 'Prohibido pasar: detente antes de la línea de detención.', 'sem', 'r'],
  ['semaforos', '', 'Luz amarilla fija', 'Detente, salvo que estés tan cerca que no puedas parar con seguridad.', 'sem', 'a'],
  ['semaforos', '', 'Luz verde', 'Puedes pasar, respetando a quien aún esté cruzando.', 'sem', 'v'],
  ['semaforos', '', 'Luz amarilla intermitente', 'Precaución: puedes pasar con cuidado, cediendo el paso según las normas.', 'sem', 'ai'],
  ['semaforos', '', 'Flecha verde junto a luz roja', 'Puedes ir solo en la dirección de la flecha, cediendo el paso a peatones y vehículos.', 'sem', 'fv'],
  ['semaforos', '', 'Dos luces rojas alternas', 'En pasos a nivel, puentes móviles o salidas de emergencias: prohibido pasar.', 'sem', 'rr'],

  ['agentes', '', 'Brazo levantado en vertical', 'Atención, alto para todos los que se acercan al agente. Quien ya esté dentro del cruce debe despejarlo.', 'agente1'],
  ['agentes', '', 'Brazos extendidos en horizontal', 'Alto para los que se acercan de frente o por la espalda del agente (la dirección que cortan sus brazos).', 'agente2'],
  ['agentes', '', 'Balanceo de una luz roja o amarilla', 'Alto para los vehículos hacia los que el agente dirige la luz.', 'agente3'],

  ['marcas', '', 'Línea continua', 'No se puede pisar ni cruzar.', 'marca', 'continua'],
  ['marcas', '', 'Línea discontinua', 'Se puede cruzar para adelantar o cambiar de carril si es seguro.', 'marca', 'discontinua'],
  ['marcas', '', 'Línea de aviso', 'Trazos más largos y juntos: avisa de que llega una línea continua.', 'marca', 'aviso'],
  ['marcas', '', 'Línea continua junto a discontinua', 'Solo puedes cruzarla si la discontinua está de tu lado.', 'marca', 'mixta'],
  ['marcas', '', 'Línea de detención', 'Línea transversal continua (con STOP): detente antes de ella.', 'marca', 'detencion'],
  ['marcas', '', 'Línea y triángulo de ceda el paso', 'Línea transversal discontinua y triángulo pintado: cede el paso.', 'marca', 'ceda'],
  ['marcas', '', 'Paso de peatones', 'Franjas paralelas (cebra): los peatones tienen prioridad.', 'marca', 'cebra'],
  ['marcas', '', 'Cebreado', 'Zona excluida a la circulación: no se puede entrar.', 'marca', 'cebreado'],
  ['marcas', '', 'Flechas de selección de carril', 'Indican hacia dónde se puede ir desde cada carril; es obligatorio seguirlas.', 'marca', 'flechas'],
  ['marcas', '', 'Zigzag amarillo', 'Prohibido estacionar (por ejemplo, en una parada de autobús).', 'marca', 'zigzag'],
  ['marcas', '', 'Línea amarilla continua en el bordillo', 'Prohibido parar y estacionar.', 'marca', 'amaC'],
  ['marcas', '', 'Línea amarilla discontinua en el bordillo', 'Prohibido estacionar; se puede parar.', 'marca', 'amaD'],

  ['obras', 'TP-18', 'Obras (fondo amarillo)', 'Señal de obras: el fondo amarillo indica que es provisional y manda sobre las fijas.', 'triY', 'obras'],
  ['obras', 'TR-301', 'Velocidad máxima en obras', 'Límite de velocidad provisional por obras.', 'proY', 't:40'],
  ['obras', 'TB-1', 'Panel direccional', 'Indica el sentido de la curva o del desvío.', 'chev'],
  ['obras', '', 'Cono', 'Balizamiento provisional: no lo pises ni lo atravieses.', 'cono']
];

P.peatonPaso = c => `<polygon points="50,6 92,84 8,84" fill="${c}"/>` + at(P.peaton(K), 28, 30, .5) + [16, 34, 52, 70].map(x => `<rect x="${x}" y="78" width="10" height="4" fill="${K}"/>`).join('');

/* Señales nuevas del catálogo de 2025 (RD 465/2025): dibujos simplificados */
P.patinete = c => `<circle cx="22" cy="78" r="10" fill="none" stroke="${c}" stroke-width="5"/><circle cx="80" cy="78" r="10" fill="none" stroke="${c}" stroke-width="5"/>` + ln('M32 74h38M32 74L26 14M14 14h22', c, 6);
P.vmpBici = c => at(P.patinete(c), 28, 0, .46) + at(P.bici(c), 20, 44, .58);
P.jabali = c => `<path d="M10 60q0-22 30-25 22-2 34 6l10 7 8 7-3 5-11-1-5 7v16h-7l-2-12H40l-2 12h-7l-1-14q-14-2-20-8z" fill="${c}"/>` + ln('M90 56l4 2', c, 3) + ln('M10 54l-6-6', c, 3);
P.mayor = c => `<circle cx="36" cy="18" r="8" fill="${c}"/>` + ln('M37 29l-5 26M32 55l-7 31M32 55l7 31M36 33l12 16', c, 7) + ln('M48 48v40', c, 4);
P.mayores = c => at(P.mayor(c), -6, 0, 1) + at(P.mayor(c), 34, 0, 1);
P.invierno = (c, b) => `<circle cx="38" cy="54" r="32" fill="${c}"/><circle cx="38" cy="54" r="13" fill="${b}"/>` + [0, 45, 90, 135].map(a => `<line x1="38" y1="22" x2="38" y2="30" stroke="${b}" stroke-width="3" transform="rotate(${a} 38 54)"/>`).join('') + at(P.hielo(c), 66, 4, .32);
P.desmontar = c => at(P.peaton(c), 26, 0, .95) + at(P.bici(c), -2, 44, .5);
P.trenzado = (c, b) => ln('M30 62L68 20M70 62L32 20', c, 6) + `<polygon points="60,16 76,12 72,28" fill="${c}"/><polygon points="40,16 24,12 28,28" fill="${c}"/>` + at(P.cocheF(c, b), -6, 52, .5) + at(P.cocheF(c, b), 54, 52, .5);
P.accesos = c => `<rect x="43" y="8" width="14" height="84" fill="${c}"/><rect x="16" y="28" width="30" height="9" fill="${c}"/><rect x="54" y="60" width="30" height="9" fill="${c}"/>`;
P.ambiental = (c, b) => at(P.coche(c, b), -4, 10, .8) + [[74, 30], [82, 26], [90, 30], [78, 38], [86, 38], [82, 46], [90, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('');
P.coexist = (c, b) => at(P.coche(c, b), -2, -4, .46) + at(P.ciclista(c), 50, -2, .44) + at(P.peaton(c), -6, 42, .56) + at(P.peaton(c), 16, 62, .36) + `<circle cx="72" cy="72" r="20" fill="${R}"/><circle cx="72" cy="72" r="14" fill="${W}"/>` + tx('20', 72, 78, 16, K);
P.avanzaMoto = c => at(P.moto(c), 0, 0, .44) + at(P.bici(c), 52, 4, .42) + `<rect x="4" y="52" width="92" height="5" fill="${c}"/>` + at(P.arriba(c), 30, 58, .42);
P.vao = (c, b) => at(P.cocheF(c, b), 0, -4, 1) + tx('2+', 50, 58, 22, b) + at(P.arriba(c), 34, 68, .32);
P.biciContra = c => ln('M70 92V24', c, 8) + `<polygon points="58,28 70,6 82,28" fill="${c}"/>` + ln('M30 8v62', c, 8) + `<polygon points="18,66 30,90 42,66" fill="${c}"/>` + `<circle cx="30" cy="34" r="17" fill="${A}" stroke="${c}" stroke-width="3"/>` + at(P.bici(c), 17, 21, .26);
P.recarga = c => `<rect x="24" y="14" width="34" height="72" rx="4" fill="${V}"/>` + tx('EV', 41, 58, 20, W) + ln('M58 30h12v26q0 8 8 8', c, 4) + `<polygon points="72,8 62,24 70,24 64,38 78,20 70,20" fill="${c}"/>`;
P.pNieve = c => tx('P', 50, 54, 58, c) + at(P.hielo(c), 32, 60, .36);
P.lateral = (c, b) => at(P.coche(c, b), -6, 26, .5) + ln('M48 50h18', c, 3) + `<polygon points="44,50 50,45 50,55" fill="${c}"/><polygon points="70,50 64,45 64,55" fill="${c}"/>` + tx('1,5 m', 57, 40, 14, c) + at(P.ciclista(c), 66, 26, .36);
P.camara = c => `<path d="M14 24l56 22-8 16-56-22z" fill="${c}"/><rect x="58" y="58" width="10" height="20" fill="${c}"/><rect x="40" y="74" width="40" height="8" fill="${c}"/>`;
P.fotoRojo = c => `<rect x="8" y="14" width="24" height="70" rx="6" fill="${c}"/><circle cx="20" cy="30" r="8" fill="${R}"/><circle cx="20" cy="50" r="7" fill="${W}"/><circle cx="20" cy="68" r="7" fill="${W}"/>` + ln('M44 38q8 12 0 24M54 32q12 18 0 36M64 26q16 24 0 48', c, 4);
P.multicarril = c => tx('MULTI-', 50, 22, 17, c) + tx('CARRIL', 50, 40, 17, c) + ln('M22 94L36 50M78 94L64 50M44 94l2-40M56 94l-2-40', c, 4);
P.dosMasUno = c => tx('2+1', 50, 30, 26, c) + ln('M20 94L34 44M80 94L66 44M44 94q0-20 6-30t2-20M58 94l-2-50', c, 4);
L.unshift(
  ['nuevas', 'P-24a', 'Paso de animales en libertad (jabalíes)', 'Peligro: pueden cruzar jabalíes. Más cuidado al amanecer y al anochecer.', 'tri', 'jabali'],
  ['nuevas', 'P-21b', 'Personas con necesidades motrices', 'Peligro: cerca hay personas mayores o con dificultad para andar (residencias, centros de salud…). Cruzan despacio.', 'tri', 'mayores'],
  ['nuevas', 'P-1e', 'Tramo con accesos directos', 'Peligro: en el tramo hay accesos directos a la carretera desde los lados, por donde pueden entrar o salir vehículos.', 'tri', 'accesos'],
  ['nuevas', 'P-35', 'Trenzado', 'Peligro: tramo corto en el que los que entran y los que salen tienen que cruzarse de carril.', 'tri', 'trenzado'],
  ['nuevas', 'R-118', 'Entrada prohibida a vehículos de movilidad personal', 'No pueden entrar patinetes eléctricos ni otros VMP.', 'pro', 'patinete'],
  ['nuevas', 'R-119', 'Entrada prohibida a ciclos y VMP', 'No pueden entrar ni bicis ni patinetes eléctricos.', 'pro', 'vmpBici'],
  ['nuevas', 'R-120', 'Entrada prohibida según el distintivo ambiental', 'Solo pueden entrar los vehículos con la etiqueta ambiental que se indique (zonas de bajas emisiones).', 'pro', 'ambiental'],
  ['nuevas', 'R-412b', 'Neumáticos de invierno', 'Obligatorio circular con neumáticos de invierno.', 'obl', 'invierno'],
  ['nuevas', 'R-419', 'Camino obligatorio para tractores', 'Los tractores tienen que ir por ese camino.', 'obl', 'tractor'],
  ['nuevas', 'R-420', 'Vía reservada y obligatoria para VMP', 'Vía solo para patinetes eléctricos y otros VMP, que deben usarla.', 'obl', 'patinete'],
  ['nuevas', 'R-421', 'Vía reservada y obligatoria para ciclos y VMP', 'Vía solo para bicis y patinetes eléctricos, que deben usarla.', 'obl', 'vmpBici'],
  ['nuevas', 'R-422', 'Desmontar y continuar a pie', 'Ciclistas y usuarios de patinete: bajaos y seguid andando.', 'obl', 'desmontar'],
  ['nuevas', 'R-515', 'Fin de vía reservada para VMP', 'Se acaba la vía obligatoria para patinetes eléctricos.', 'obl', 'patinete', 'barra'],
  ['nuevas', 'S-47', 'Zona de coexistencia', 'Coches, bicis y peatones comparten el espacio: los peatones tienen prioridad y la velocidad máxima es 20 km/h. Su fin es la S-48.', 'sq', 'coexist'],
  ['nuevas', 'S-49', 'Avanza moto o bici', 'Zona delante de la línea de detención del semáforo donde motos y bicis pueden esperar por delante de los coches.', 'sq', 'avanzaMoto'],
  ['nuevas', 'S-37', 'Vía reservada para VMP', 'Vía para patinetes eléctricos y otros VMP (S-38: para bicis y VMP; S-35: para bicis).', 'sq', 'patinete'],
  ['nuevas', 'S-51b', 'Carril VAO', 'Carril para vehículos con alta ocupación: con el número de personas que indique la señal (2+ = dos o más).', 'sq', 'vao'],
  ['nuevas', 'S-66', 'Carril bici en sentido opuesto', 'Las bicis pueden circular en sentido contrario por su carril en esa calle. Cuidado al girar.', 'sq', 'biciContra'],
  ['nuevas', 'S-1b', 'Carretera multicarril', 'Carretera con más de un carril por sentido que no es autovía. Su fin es la S-2b.', 'panelP', 'multicarril'],
  ['nuevas', 'S-1c', 'Carretera 2+1', 'Carretera de tres carriles: dos para un sentido y uno para el otro, que se van alternando para poder adelantar. Su fin es la S-2c.', 'panelP', 'dosMasUno'],
  ['nuevas', 'S-105e', 'Estación de recarga eléctrica', 'Punto de recarga para vehículos eléctricos.', 'serv', 'recarga'],
  ['nuevas', 'S-129', 'Estacionamiento de emergencia por nevadas', 'Lugar para dejar el vehículo si una nevada impide seguir.', 'sq', 'pNieve'],
  ['nuevas', 'S-891', 'Distancia lateral al adelantar a ciclos', 'Panel: al adelantar a bicis o ciclomotores deja al menos 1,5 m de separación lateral.', 'panelP', 'lateral'],
  ['nuevas', 'S-892', 'Vigilancia por medios automáticos', 'Panel: el tramo está vigilado con cámaras.', 'panelP', 'camara'],
  ['nuevas', 'S-991c', 'Control de semáforo en rojo', 'Hay una cámara que multa a quien pasa con el semáforo en rojo (S-991d: control de STOP).', 'panelP', 'fotoRojo']
);

window.SEN = { cats, P, list: L.map(([c, k, n, d, f, g, m]) => ({ c, k, n, d, svg: dibuja(f, g, m) })) };
}
