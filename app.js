{
const D = window.DATOS;
const KEY = 'carnet-a1b-v1';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fecha = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dias = (a, b) => Math.round((fecha(b) - fecha(a)) / 864e5);
const sumar = (s, n) => { const d = fecha(s); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const corta = s => fecha(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
const mezcla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
function normaliza() {
  S.lic = S.lic || 'B';
  // plan del 21 dic al 11 ene con el temario único (versión 3): al cambiar de versión se reinician fechas y ticks
  ['done', 'hecho', 'start', 'exam', 'dd', 'm', 'ap', 'apB'].forEach(k => delete S[k]);
  if (S.pv !== 3) { S.pv = 3; S.ini = '2026-12-21'; S.fex = '2027-01-12'; S.mi = {}; S.dh = {}; }
  S.dh = S.dh || {};
  S.fallos = S.fallos || { B: {}, A1: {} };
  S.hist = S.hist || [];
  S.tema = S.tema || { B: 0, A1: 0 };
  S.ini = S.ini || '2026-12-21';
  S.fex = S.fex || '2027-01-12';
  S.ocultar = !!S.ocultar;
  S.tu = S.tu || 0;
  S.scat = S.scat || 'todas';
  S.tvista = S.tvista || 'resumen';
  S.mi = S.mi || {};
}
normaliza();
/* modo claro / oscuro: si no se ha elegido, sigue al sistema */
const oscuro = () => S.modo ? S.modo === 'dark' : document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
function pintaModo() {
  if (S.modo) document.documentElement.dataset.theme = S.modo;
  const b = document.getElementById('modo-btn'), o = oscuro();
  if (!b) return;
  b.setAttribute('aria-label', o ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  b.title = o ? 'Modo claro' : 'Modo oscuro';
  b.innerHTML = o
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
}
pintaModo();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', pintaModo);
const guardaLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let nube = null, nubeOff = null, tSync = null;
const save = () => { S._t = Date.now(); guardaLocal(); if (nube) { clearTimeout(tSync); tSync = setTimeout(subir, 1200); } };
guardaLocal();

/* ---------- progreso en tu cuenta (Firebase; solo si hay firebase-config.js) ---------- */
const FBV = '10.12.2';
const cargaJS = src => new Promise((ok, ko) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = ko; document.head.appendChild(e); });
const subir = () => nube ? nube.ref.set({ s: JSON.stringify(S), t: S._t || Date.now() }).then(() => pintaCuenta()).catch(() => pintaCuenta('error')) : Promise.resolve();
const unir = (a, b) => { const o = { ...(b || {}) }; Object.keys(a || {}).forEach(k => { o[k] = !!(a[k] || o[k]); }); return o; };
function fusiona(l, r) {
  const o = { ...l, ...r };
  // el plan lo manda la copia con la versión más nueva; con la misma versión se suman los ticks
  const nv = (l.pv || 0) >= (r.pv || 0) ? l : r, igual = (l.pv || 0) === (r.pv || 0);
  o.pv = nv.pv; o.ini = nv.ini; o.fex = nv.fex;
  o.dh = igual ? unir(l.dh, r.dh) : { ...(nv.dh || {}) };
  o.mi = igual ? unir(l.mi, r.mi) : { ...(nv.mi || {}) };
  const vistos = new Set((r.hist || []).map(h => JSON.stringify(h)));
  o.hist = [...(r.hist || []), ...(l.hist || []).filter(h => !vistos.has(JSON.stringify(h)))];
  o.fallos = { B: { ...(l.fallos || {}).B, ...(r.fallos || {}).B }, A1: { ...(l.fallos || {}).A1, ...(r.fallos || {}).A1 } };
  o._t = Date.now();
  return o;
}
function ponS(nuevo) { S = nuevo; normaliza(); guardaLocal(); pintaModo(); render(); }
function pintaCuenta(estado) {
  const b = document.getElementById('cuenta-btn');
  if (!b) return;
  if (!window.FIREBASE_CONFIG || estado === 'sin') { b.hidden = true; return; }
  b.hidden = false;
  const u = nube && nube.user;
  b.classList.toggle('dentro', !!u);
  b.classList.toggle('fallo', estado === 'error');
  if (u) {
    const ini = esc((u.displayName || u.email || '?').trim()[0].toUpperCase());
    b.innerHTML = (u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : `<span class="ini">${ini}</span>`) + `<span class="ct">${estado === 'error' ? 'Sin conexión' : 'Guardado'}</span>`;
    b.setAttribute('aria-label', `Sesión iniciada como ${u.displayName || u.email}. Pulsa para cerrar sesión`);
  } else {
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg><span class="ct">Entrar</span>';
    b.setAttribute('aria-label', 'Entrar con Google para guardar tu progreso');
  }
}
async function iniciarNube() {
  if (!window.FIREBASE_CONFIG) { pintaCuenta('sin'); return; }
  pintaCuenta();
  try { for (const m of ['app', 'auth', 'firestore']) await cargaJS(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}-compat.js`); }
  catch (e) { pintaCuenta('sin'); return; }
  firebase.initializeApp(window.FIREBASE_CONFIG);
  const db = firebase.firestore();
  firebase.auth().onAuthStateChanged(async u => {
    if (nubeOff) { nubeOff(); nubeOff = null; }
    nube = u ? { user: u, ref: db.collection('progreso').doc(u.uid) } : null;
    pintaCuenta();
    if (!u) return;
    try {
      const snap = await nube.ref.get();
      if (snap.exists) ponS(fusiona(S, JSON.parse(snap.data().s)));
      else S._t = Date.now();
      await subir();
      nubeOff = nube.ref.onSnapshot(sn => {
        if (!sn.exists || sn.metadata.hasPendingWrites) return;
        const d = sn.data();
        if (d.t > (S._t || 0)) ponS(JSON.parse(d.s));
      });
    } catch (e) { pintaCuenta('error'); }
  });
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && tSync) { clearTimeout(tSync); tSync = null; subir(); } });
async function botonCuenta() {
  if (!window.firebase || !firebase.auth) return;
  if (nube && nube.user) { if (confirm('¿Cerrar sesión? Tu progreso queda guardado en tu cuenta y en este dispositivo.')) firebase.auth().signOut(); return; }
  const p = new firebase.auth.GoogleAuthProvider();
  try { await firebase.auth().signInWithPopup(p); }
  catch (e) { if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) firebase.auth().signInWithRedirect(p); else if (e && e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') alert('No se ha podido iniciar sesión: ' + (e.message || e.code)); }
}

let T = null;      // test en curso
let tick = null;   // reloj del examen

const q = id => { const [l, i] = id.split(':'); const r = D.preg[l][+i]; return { id, lic: l, tema: r[0], txt: r[1], ops: r[2], ok: r[3], exp: r[4] }; };
const temaNom = (l, id) => (D.temas[l].find(t => t.id === id) || { t: '' }).t;
const ids = (l, f) => D.preg[l].map((r, i) => l + ':' + i).filter(id => !f || f(q(id)));
const nFallos = l => Object.keys(S.fallos[l]).length;
const N = D.plan.length;
const diaHoy = () => Math.min(N, Math.max(1, dias(S.ini, hoy()) + 1));

/* ---------- formato de los puntos ---------- */
const NUM = /(?<![\wáéíóúñÁÉÍÓÚÑ&#])(\d+(?:[.,]\d+)*(?:\s?(?:km\/h|km|%|años|año|meses|cm³|kW|kg|mg\/l|g\/l|€|puntos|días|horas|gramos|min|mm|m|s|h|W|°|grados|plazas|veces))?)(?![\wáéíóúñ])/g;
const fmt = t => esc(t).replace(NUM, '<span class="n">$1</span>');
const pto = p => { const i = p.indexOf(':'); return i > 0 && i < 48 ? `<strong>${fmt(p.slice(0, i))}</strong>${fmt(p.slice(i))}` : fmt(p); };
const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  temario: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  apuntes: '<path d="M15 4l5 5L9 20H4v-5z"/><path d="M13 6l5 5"/>',
  test: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
  reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/>',
  capas: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  repaso: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'
};

/* ---------- vistas ---------- */
let diaSel = null;   // día abierto en el plan
const hechoT = (d, i) => !!S.mi[d + ':' + i];
const diaCompleto = d => D.plan[d - 1].tareas.every((_, i) => hechoT(d, i));
const larga = s => fecha(s).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
function vPlan() {
  const d = diaHoy(), sel = diaSel || d, quedan = dias(hoy(), S.fex);
  const hechos = Object.keys(S.dh).filter(k => S.dh[k] && k <= N).length;
  const ultimos = S.hist.slice(-5);
  const media = ultimos.length ? Math.round(ultimos.reduce((a, h) => a + h.ok / h.n, 0) / ultimos.length * 100) : null;
  const carriles = Array.from({ length: Math.ceil(N / 8) }, (_, c) => `<div class="lane">${Array.from({ length: Math.min(8, N - c * 8) }, (_, k) => {
    const n = c * 8 + k + 1, cls = (S.dh[n] ? 'ok' : n === d ? 'hoy' : n > d ? 'fut' : '') + (n === sel ? ' sel' : '');
    return `<button class="hito ${cls}" data-ver="${n}" aria-pressed="${n === sel}" aria-label="Día ${n}: ${esc(D.plan[n - 1].t)}${S.dh[n] ? ', hecho' : ''}"><small>${corta(sumar(S.ini, n - 1))}</small><span>${S.dh[n] ? '✓' : n}</span></button>`;
  }).join('')}</div>`).join('');
  const P = D.plan[sel - 1], nh = P.tareas.filter((_, i) => hechoT(sel, i)).length, completo = nh === P.tareas.length;
  return `
  <section class="hero">
    <div>
      <h1>Día ${d} de ${N}</h1>
      <p>${quedan === 0 ? 'El examen es hoy. ¡A por ello!' : quedan < 0 ? 'La fecha del examen ya ha pasado: cámbiala abajo si se ha movido.' : 'Pulsa un día de la carretera para ver sus misiones. Márcalas con un tick cuando las hagas y el día se completa solo.'}</p>
      <div class="avance"><div><i style="width:${hechos / N * 100}%"></i></div><span>${hechos} de ${N} días completados</span></div>
    </div>
    <div class="cartel" role="img" aria-label="Faltan ${Math.max(0, quedan)} días para el examen, el ${corta(S.fex)}"><b>${Math.max(0, quedan)}</b><span>${quedan === 1 ? 'día' : 'días'} para el examen</span><small>${corta(S.fex)}</small></div>
  </section>
  <div class="road">${carriles}</div>
  <div class="leyenda"><span><i style="background:#f6c700"></i>Hoy</span><span><i style="background:#dbe8fb;border:1px solid #1450a3"></i>Completado</span><span><i style="background:#f7f8fa;border:1px solid #ccc"></i>Pendiente</span><span><i style="background:none;border:3px solid var(--lic)"></i>Día abierto</span></div>
  <div class="dos">
    <section class="panel mision" id="mision" aria-live="polite">
      <div class="mcab">
        <div><span class="tema">Día ${sel} · ${larga(sumar(S.ini, sel - 1))}${sel === d ? ' · hoy' : ''}</span><h2>${esc(P.t)}</h2></div>
        <span class="tag ${completo ? '' : 'pend'}">${completo ? '✓ Completado' : nh + ' de ' + P.tareas.length + ' misiones'}</span>
      </div>
      <ul class="tareas">${P.tareas.map((t, i) => { const h = hechoT(sel, i); return `<li class="${h ? 'ok' : ''}"><button class="tick" data-tick="${sel}:${i}" aria-pressed="${h}" aria-label="${h ? 'Desmarcar' : 'Marcar como hecha'}: ${esc(t.txt)}">${ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}</button><span class="txt">${esc(t.txt)}</span><button class="btn sec ir" data-tarea="${sel}:${i}">${ico(ICO[t.go] || ICO.test)}${t.url ? 'Abrir' : 'Ir'}</button></li>`; }).join('')}</ul>
      <div class="qnav">
        <button class="btn sec" data-ver="${sel - 1}" ${sel === 1 ? 'disabled' : ''}>← Día ${Math.max(1, sel - 1)}</button>
        <button class="btn ${completo ? 'sec' : ''}" data-diatodo="${sel}">${completo ? 'Desmarcar el día' : 'Marcar todo el día'}</button>
        <button class="btn sec" data-ver="${sel + 1}" ${sel === N ? 'disabled' : ''}>Día ${Math.min(N, sel + 1)} →</button>
      </div>
    </section>
    <section class="panel">
      <h2>Tu progreso</h2>
      <div class="kpis">
        <div class="kpi"><b>${hechos}/${N}</b><span>días completados</span></div>
        <div class="kpi"><b>${S.hist.length}</b><span>tests hechos</span></div>
        <div class="kpi"><b>${media === null ? '—' : media + ' %'}</b><span>acierto (últimos 5)</span></div>
        <div class="kpi"><b>${nFallos('B') + nFallos('A1')}</b><span>preguntas por repasar</span></div>
      </div>
      <div class="fechas">
        <label for="f-start">El plan empieza el<input type="date" id="f-start" value="${S.ini}"></label>
        <label for="f-exam">Fecha del examen<input type="date" id="f-exam" value="${S.fex}"></label>
      </div>
    </section>
  </div>`;
}

const selLic = () => `<div class="selector" role="group" aria-label="Elige el permiso"><button data-lic="B" aria-pressed="${S.lic === 'B'}"><b>B</b><span>Examen común</span></button><button data-lic="A1" aria-pressed="${S.lic === 'A1'}"><b>A1</b><span>Moto</span></button></div>`;
/* ---------- temario único (los dos libros juntos, sin repetir) ---------- */
const TU = window.TEMARIO || [];
const tuSel = () => Math.max(0, Math.min(+S.tu || 0, TU.length - 1));
const webTema = ([l, id]) => D.temas[l].find(x => x.id === id);
function vTemario() {
  if (!TU.length) return '<p class="vacio">No se ha cargado el temario.</p>';
  const i = tuSel(), t = TU[i], hayRes = t.res.length > 0, libro = S.tvista === 'libro' || !hayRes;
  const grupo = (x, k) => k === 0 ? '<span class="grp">Para los dos exámenes</span>' : x.g === 'moto' && TU[k - 1].g !== 'moto' ? '<span class="grp">Solo moto (A1)</span>' : '';
  return `
  <div class="cab"><div><h1>Temario</h1><p>Lo que entra en tus dos exámenes, el común (B) y el de moto (A1), en un solo temario y sin repetir lo que traen los dos libros. Los tests siguen separados.</p></div>${postes('S-3', 'R-405')}</div>
  <div class="chips" role="group" aria-label="Qué quieres ver"><button data-tvista="resumen" aria-pressed="${S.tvista !== 'libro'}">Lo esencial <span>para memorizar</span></button><button data-tvista="libro" aria-pressed="${S.tvista === 'libro'}">Apuntes completos <span>los dos libros</span></button></div>
  <div class="buscar"><label for="q-ap">Buscar en todo el temario</label><input id="q-ap" type="search" placeholder="Por ejemplo: tasa, ITV, glorieta, casco…" autocomplete="off"></div>
  <div id="res-ap"></div>
  <div class="temario" id="temas-ap">
    <nav class="indice" aria-label="Temas">${TU.map((x, k) => grupo(x, k) + `<button data-tu="${k}" aria-current="${k === i}"><b>${k + 1}</b><span>${esc(x.t)}</span></button>`).join('')}</nav>
    <article>
      <span class="tema" style="color:var(--soft);font-weight:600">Tema ${i + 1} de ${TU.length} · ${t.g === 'moto' ? 'solo moto (A1)' : 'para los dos exámenes'}</span>
      <h2 style="margin-top:6px">${esc(t.t)}</h2>
      ${!hayRes && S.tvista !== 'libro' ? '<p class="nota" style="margin-top:10px">Este tema no tiene resumen: aquí tienes los apuntes completos.</p>' : ''}
      ${libro ? cuerpoApuntes(t) : cuerpoEsencial(t)}
      ${t.pr.length ? `<div class="practica">${t.pr.map((w, k) => { const l = w[0], x = webTema(w), n = D.preg[l].filter(r => r[0] === x.id).length; return `<button class="btn ${k ? 'sec' : ''}" data-pract="${l}:${D.temas[l].indexOf(x)}" ${n ? '' : 'disabled'}>Practicar ${l === 'B' ? 'del B' : 'del A1'}: ${esc(x.t)} (${n})</button>`; }).join('')}</div>` : ''}
      ${cajaAutoescuela(i)}
      <div class="qnav">
        <button class="btn sec" data-tu="${i - 1}" ${i === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn sec" data-tu="${i + 1}" ${i === TU.length - 1 ? 'disabled' : ''}>Siguiente →</button>
      </div>
      <p class="nota">${libro ? 'Apuntes de tus dos libros, el «Manual abreviado Permiso B» y el «Manual CAR Permiso A1, A2 y A», juntos y sin lo repetido. Algún trozo de página no se veía en los vídeos; si echas algo en falta, búscalo en el libro.' : 'Resumen para memorizar. Si quieres la teoría completa, abre <button class="enlace" data-tvista="libro">Apuntes completos</button>.'}</p>
    </article>
  </div>`;
}
function cajaAutoescuela(i) {
  const TA = D.tuauto; if (!TA) return '';
  const xs = TA.temas[i] || [], moto = TU[i].g === 'moto';
  const lin = xs.map(([n, ns]) => `<li><b>${ns.length > 1 ? 'Tests' : 'Test'} ${D.rangos(ns)}</b> · ${esc(n)}</li>`).join('');
  return `<div class="autoesc">
        <h3>Este tema en TuAutoescuela</h3>
        ${xs.length ? `<p>En <b>Permiso B → B por temas</b>:</p><ul>${lin}</ul>` : ''}
        ${moto ? `<p>${xs.length ? 'Y para moto' : 'Para moto no hay tests por temas'}: haz los de <b>A1/A2</b> (50 tests tipo examen).</p>` : ''}
        <p class="peq">Cada test se puede hacer 5 veces como máximo: primero estudia el tema y luego haz el test.</p>
        <a class="btn sec" href="${TA.url}" target="_blank" rel="noopener">Abrir TuAutoescuela</a>
      </div>`;
}
function cuerpoEsencial(t) {
  return t.res.map(w => { const x = webTema(w); return `
      ${t.res.length > 1 ? `<h3 class="sub">${esc(x.t)}</h3>` : ''}
      <p style="color:var(--soft);margin-top:8px;max-width:65ch">${esc(x.r)}</p>
      <div class="cifras">${x.c.map(c => `<div class="cifra"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div>
      <ul class="puntos">${x.p.map(p => `<li>${pto(p)}</li>`).join('')}</ul>`; }).join('');
}
function cuerpoApuntes(t) {
  const lista = ps => `<ul class="puntos" style="margin-top:18px">${ps.map(p => `<li>${pto(p)}</li>`).join('')}</ul>`;
  return (t.b.length ? lista(t.b) : '') + (t.a.length ? (t.b.length ? '<h3 class="sub">Lo que añade el libro de moto</h3>' : '') + lista(t.a) : '');
}

function vElegir() {
  const l = S.lic, L = D.lic[l], ts = D.temas[l], h = S.hist.filter(x => x.lic === l).slice(-8).reverse();
  return `
  <div class="cab"><div><h1>Tests ${l === 'B' ? 'del B' : 'del A1'}</h1><p>${D.preg[l].length} preguntas en el banco. El examen real tiene ${L.n} preguntas y puedes fallar como máximo ${L.max}.</p><div class="cab-acc">${selLic()}</div></div>${postes('Luz verde', 'R-2')}</div>
  <div class="modos">
    <div class="panel modo"><span class="ico">${ico(ICO.reloj)}</span><h3>Simulacro de examen</h3><p>${L.n} preguntas al azar, ${L.min} minutos, sin ver la solución hasta el final. Aprobado con ${L.max} fallos o menos.</p><button class="btn" data-empezar="examen">Empezar simulacro</button></div>
    <div class="panel modo"><span class="ico">${ico(ICO.capas)}</span><h3>Por temas</h3><p>Corrección al momento, con la explicación de cada respuesta.</p>
      <label for="sel-tema" style="font-size:14px;color:var(--soft)">Tema</label>
      <select id="sel-tema">${ts.map((t, k) => `<option value="${k}" ${k === S.tema[l] ? 'selected' : ''}>${k + 1}. ${esc(t.t)} (${D.preg[l].filter(r => r[0] === t.id).length})</option>`).join('')}<option value="all">Todos los temas mezclados</option></select>
      <button class="btn" data-empezar="tema">Practicar</button></div>
    <div class="panel modo"><span class="ico">${ico(ICO.repaso)}</span><h3>Mis fallos</h3><p>${nFallos(l) ? `Tienes ${nFallos(l)} preguntas por repasar. Cada una sale de la lista cuando la aciertas 2 veces.` : 'Aún no tienes fallos guardados en este permiso.'}</p><button class="btn" data-empezar="fallos" ${nFallos(l) ? '' : 'disabled'}>Repasar fallos</button>${nFallos(l) ? '<button class="enlace" data-irfallos>Ver la lista</button>' : ''}</div>
  </div>
  <h2 style="margin-top:36px">Tests de tu autoescuela</h2>
  <div class="modos">
    <div class="panel modo"><span class="ico">${ico(ICO.capas)}</span><h3>carnetcnae.com</h3><p>La principal. Sigue los temas del libro. Orden: tests de temas, luego «Evalúate» (meta: 0 o 1 fallos), luego «Prueba examinarte» y, de vez en cuando, el test de errores.</p><a class="btn" href="https://www.carnetcnae.com" target="_blank" rel="noopener">Abrir carnetcnae</a></div>
    <div class="panel modo"><span class="ico">${ico(ICO.reloj)}</span><h3>TuAutoescuela</h3><p>De apoyo. ${l === 'B' ? 'En Permiso B: 60 tests por temas, 100 de examen, 50 intensivos y 3 de novedades.' : 'En A1/A2: 50 tests tipo examen.'} Cada test se puede hacer 5 veces como máximo. En cada tema del Temario te digo cuáles tocan.</p><a class="btn" href="${D.tuauto.url}" target="_blank" rel="noopener">Abrir TuAutoescuela</a></div>
  </div>
  <h2 style="margin-top:36px">Últimos tests</h2>
  ${h.length ? `<div class="scroll"><table class="hist"><thead><tr><th>Fecha</th><th>Tipo</th><th class="r">Aciertos</th><th>Resultado</th></tr></thead><tbody>${h.map(x => `<tr><td>${corta(x.f)}</td><td>${esc(x.modo)}</td><td class="r">${x.ok}/${x.n}</td><td>${x.modo === 'Simulacro' ? `<span class="tag ${x.n - x.ok > L.max ? 'no' : ''}">${x.n - x.ok > L.max ? 'Suspenso' : 'Aprobado'}</span>` : Math.round(x.ok / x.n * 100) + ' %'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="vacio">Cuando hagas un test, aparecerá aquí.</p>'}
  ${listaFallos(l)}`;
}

function empezar(modo, temaSel) {
  const l = S.lic, L = D.lic[l];
  let lista;
  if (modo === 'examen') lista = mezcla(ids(l)).slice(0, L.n);
  else if (modo === 'fallos') lista = mezcla(Object.keys(S.fallos[l]));
  else if (temaSel === 'all') lista = mezcla(ids(l)).slice(0, 15);
  else { const t = D.temas[l][+temaSel]; S.tema[l] = +temaSel; lista = mezcla(ids(l, x => x.tema === t.id)); }
  if (!lista.length) { T = null; if (location.hash !== '#test') location.hash = 'test'; else render(); return; }
  T = { lic: l, modo, qs: lista, ord: lista.map(id => mezcla(q(id).ops.map((_, k) => k))), i: 0, r: [], fin: false, t0: Date.now(), lim: modo === 'examen' ? L.min * 60 : 0 };
  save();
  if (location.hash !== '#test') location.hash = 'test'; else render();
}

function vPregunta() {
  const x = q(T.qs[T.i]), r = T.r[T.i], exam = T.modo === 'examen', visto = !exam && r !== undefined;
  const ord = T.ord[T.i], letraOk = 'ABC'[ord.indexOf(x.ok)];
  const ops = ord.map((k, pos) => {
    let c = '';
    if (visto) c = k === x.ok ? 'bien' : k === r ? 'mal' : '';
    else if (r === k) c = 'sel';
    return `<button class="op ${c}" data-op="${k}" ${visto ? 'disabled' : ''}><span class="l">${'ABC'[pos]}</span><span>${esc(x.ops[k])}</span></button>`;
  }).join('');
  const ult = T.i === T.qs.length - 1;
  return `<div class="qwrap">
    <div class="qbar"><span>${exam ? 'Simulacro' : T.modo === 'fallos' ? 'Repaso de fallos' : 'Práctica'} · ${T.lic} · Pregunta ${T.i + 1} de ${T.qs.length}</span>${exam ? '<span class="reloj" id="reloj"></span>' : ''}<button class="btn sec" data-salir>Salir</button></div>
    <div class="prog"><i style="width:${(T.i + 1) / T.qs.length * 100}%"></i></div>
    <div class="qcard">
      <span class="tema">${esc(temaNom(x.lic, x.tema))}</span>
      <h2>${esc(x.txt)}</h2>
      <div class="ops">${ops}</div>
      ${visto ? `<div class="exp ${r === x.ok ? '' : 'no'}"><b>${r === x.ok ? 'Correcto.' : 'Incorrecto: es la ' + letraOk + '.'}</b> ${esc(x.exp)}</div>` : ''}
    </div>
    <div class="qnav">
      <button class="btn sec" data-mover="-1" ${T.i === 0 || !exam ? 'disabled' : ''}>← Anterior</button>
      <button class="btn" data-mover="1" ${(exam || visto) ? '' : 'disabled'}>${ult ? (exam ? 'Corregir examen' : 'Ver resultado') : 'Siguiente →'}</button>
    </div>
    <p class="nota">Atajos: teclas 1, 2, 3 (o A, B, C) para responder y Enter para seguir.</p>
  </div>`;
}

function terminar() {
  clearInterval(tick); tick = null;
  const l = T.lic;
  let ok = 0;
  T.qs.forEach((id, i) => {
    const x = q(id), bien = T.r[i] === x.ok;
    if (bien) { ok++; if (S.fallos[l][id]) { S.fallos[l][id]--; if (S.fallos[l][id] <= 0) delete S.fallos[l][id]; } }
    else S.fallos[l][id] = 2;
  });
  T.fin = true; T.ok = ok;
  S.hist.push({ lic: l, modo: T.modo === 'examen' ? 'Simulacro' : T.modo === 'fallos' ? 'Fallos' : 'Práctica', ok, n: T.qs.length, f: hoy() });
  S.hist = S.hist.slice(-200);
  save();
}

function vResultado() {
  const L = D.lic[T.lic], mal = T.qs.length - T.ok, exam = T.modo === 'examen', apto = mal <= L.max;
  const err = T.qs.map((id, i) => ({ x: q(id), r: T.r[i] })).filter(o => o.r !== o.x.ok);
  return `<div class="qwrap">
    <div class="res ${exam && !apto ? 'no' : ''}"><b>${T.ok}/${T.qs.length}</b>${exam ? (apto ? `Aprobado: ${mal} ${mal === 1 ? 'fallo' : 'fallos'} (máximo ${L.max})` : `Suspenso: ${mal} fallos (máximo ${L.max})`) : `${Math.round(T.ok / T.qs.length * 100)} % de aciertos`}</div>
    <div class="qnav"><button class="btn sec" data-salir>Volver a tests</button><button class="btn" data-repetir>Otro igual</button></div>
    ${err.length ? `<h2 style="margin-top:28px">Repasa estas ${err.length}</h2><div class="lista">${err.map(o => `<div class="item"><b>${esc(o.x.txt)}</b><p class="tu">${o.r === undefined ? 'Sin responder' : 'Tú: ' + esc(o.x.ops[o.r])}</p><p class="ok">Correcta: ${esc(o.x.ops[o.x.ok])}</p><p>${esc(o.x.exp)}</p></div>`).join('')}</div><p class="nota">Las falladas se han guardado en Tests, en «Tus fallos».</p>` : '<p class="vacio" style="margin-top:22px">Sin fallos. ¡Perfecto!</p>'}
  </div>`;
}

function listaFallos(l) {
  const ks = Object.keys(S.fallos[l]);
  return `<section class="fallos" id="tus-fallos">
    <div class="fcab"><div><h2>Tus fallos del ${l} <span class="n">${ks.length}</span></h2><p>Cada pregunta fallada se queda aquí hasta que la aciertes 2 veces seguidas en el repaso.</p></div>${ks.length ? '<button class="btn" data-empezar="fallos">Repasar ahora</button>' : ''}</div>
    ${ks.length ? `<div class="lista">${ks.map(id => { const x = q(id); return `<div class="item"><span class="tema" style="color:var(--soft);font-size:14px">${esc(temaNom(l, x.tema))}</span><br><b>${esc(x.txt)}</b><p class="ok">${esc(x.ops[x.ok])}</p><p>${esc(x.exp)}</p></div>`; }).join('')}</div>` : '<p class="vacio">No tienes fallos guardados en este permiso. Haz un test y, si fallas alguna, aparecerá aquí.</p>'}
  </section>`;
}
const SN = window.SEN || { cats: [], list: [] };
let Q = null;            // «ponte a prueba» de señales
const sv = k => (SN.list.find(x => x.k === k || x.n === k) || { svg: '' }).svg;
const postes = (...ks) => `<div class="postes" aria-hidden="true">${ks.map(k => `<div class="poste">${sv(k)}<i></i></div>`).join('')}</div>`;
let busSen = '';
const catNom = id => (SN.cats.find(c => c.id === id) || { t: '' }).t;
const filtroSen = () => {
  const b = sinTilde(busSen.trim());
  return SN.list.map((x, i) => ({ ...x, i })).filter(x => (S.scat === 'todas' || x.c === S.scat) && (!b || sinTilde(x.n + ' ' + x.d + ' ' + x.k).includes(b)));
};
const tarjeta = x => `<button class="scard ${S.ocultar ? 'oculta' : ''}" data-senal="${x.i}">${x.svg}${x.k ? `<small>${esc(x.k)}</small>` : ''}<h3>${esc(x.n)}</h3><p>${esc(x.d)}</p></button>`;
function gridSen() {
  const xs = filtroSen();
  if (!xs.length) return '<p class="vacio">No hay ninguna señal con ese nombre.</p>';
  if (S.scat !== 'todas' || busSen.trim()) return `<div class="sgrid">${xs.map(tarjeta).join('')}</div>`;
  return SN.cats.map(c => { const g = xs.filter(x => x.c === c.id); return g.length ? `<section class="sgrupo"><h2>${esc(c.t)} <span>${g.length}</span></h2><p>${esc(c.d)}</p><div class="sgrid">${g.map(tarjeta).join('')}</div></section>` : ''; }).join('');
}
function nuevaQ() {
  const pool = filtroSen().length ? filtroSen() : SN.list.map((x, i) => ({ ...x, i }));
  const x = pool[Math.floor(Math.random() * pool.length)];
  let otros = SN.list.filter(o => o.c === x.c && o.n !== x.n);
  if (otros.length < 2) otros = SN.list.filter(o => o.n !== x.n);
  Q.cur = { x, ops: mezcla([x, ...mezcla(otros).slice(0, 2)]), r: null };
}
function vQuiz() {
  const { x, ops, r } = Q.cur, visto = r !== null;
  return `<div class="qwrap">
    <div class="qbar"><span>Ponte a prueba · ${S.scat === 'todas' ? 'todas las señales' : esc(catNom(S.scat))} · ${Q.ok} de ${Q.n} acertadas</span><button class="btn sec" data-sqsalir>Salir</button></div>
    <div class="qcard quiz">
      <div class="qsenal">${x.svg}</div>
      <div><span class="tema">${esc(catNom(x.c))}</span><h2>¿Qué señal es?</h2>
      <div class="ops">${ops.map((o, k) => `<button class="op ${visto ? (o.n === x.n ? 'bien' : k === r ? 'mal' : '') : ''}" data-sq="${k}" ${visto ? 'disabled' : ''}><span class="l">${'ABC'[k]}</span><span>${esc(o.n)}</span></button>`).join('')}</div>
      ${visto ? `<div class="exp ${ops[r].n === x.n ? '' : 'no'}"><b>${ops[r].n === x.n ? 'Correcto.' : 'No: es «' + esc(x.n) + '».'}</b> ${esc(x.d)}</div>` : ''}</div>
    </div>
    <div class="qnav"><span></span><button class="btn" data-sqnext ${visto ? '' : 'disabled'}>Siguiente señal →</button></div>
  </div>`;
}
function vSenales() {
  if (Q) return vQuiz();
  const n = c => c === 'todas' ? SN.list.length : SN.list.filter(x => x.c === c).length;
  return `<div class="cab"><div><h1>Señales</h1><p>${SN.list.length} señales ordenadas por tipo. Oculta los nombres para adivinarlas o ponte a prueba con preguntas.</p>
    <div class="acciones cab-acc"><label class="toggle" for="ocultar"><input type="checkbox" id="ocultar" ${S.ocultar ? 'checked' : ''}> Ocultar nombres</label><button class="btn" data-sqempezar>Ponte a prueba</button></div></div>${postes('R-1', 'P-13a', 'R-301')}</div>
  <p class="orden"><b>Orden de prioridad:</b> <span>Agentes</span> › <span>Señales circunstanciales y de balizamiento</span> › <span>Semáforos</span> › <span>Señales verticales</span> › <span>Marcas viales</span></p>
  <div class="chips" role="group" aria-label="Tipo de señal">${['todas', ...SN.cats.map(c => c.id)].map(c => `<button data-scat="${c}" aria-pressed="${S.scat === c}">${c === 'todas' ? 'Todas' : esc(catNom(c))} <span>${n(c)}</span></button>`).join('')}</div>
  <div class="buscar"><label for="q-sen">Buscar señal</label><input id="q-sen" type="search" placeholder="Por ejemplo: adelantar, glorieta, curva…" value="${esc(busSen)}" autocomplete="off"></div>
  <div id="sgrid">${gridSen()}</div>
  <p class="nota">Dibujos simplificados de las señales para estudiar; en el examen pueden salir con otro estilo.</p>`;
}

const marca = (txt, b) => { if (!b) return esc(txt); const re = new RegExp('(' + b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); return esc(txt).replace(re, '<mark>$1</mark>'); };
const sinTilde = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function resultados(b) {
  const nb = sinTilde(b.trim());
  if (nb.length < 3) return '';
  const g = TU.map((t, k) => ({ t, k, p: [...t.b, ...t.a].filter(x => sinTilde(x).includes(nb)) })).filter(o => o.p.length);
  const total = g.reduce((a, o) => a + o.p.length, 0);
  return `<p aria-live="polite" style="color:var(--soft)">${total ? total + (total === 1 ? ' resultado' : ' resultados') + ' para «' + esc(b.trim()) + '»' : 'No hay nada en el temario con «' + esc(b.trim()) + '».'}</p>` +
    g.map(o => `<div class="grupo"><h3>Tema ${o.k + 1}: ${esc(o.t.t)} <button class="btn sec" data-tu="${o.k}" data-ver-libro style="min-height:36px;padding:4px 12px;font-size:14px;vertical-align:middle;margin-left:6px">Abrir tema</button></h3><ul class="puntos">${o.p.map(x => `<li>${marca(x, b.trim())}</li>`).join('')}</ul></div>`).join('');
}

/* ---------- render y eventos ---------- */
const vistas = { plan: vPlan, temario: vTemario, test: () => T ? (T.fin ? vResultado() : vPregunta()) : vElegir(), senales: vSenales };
let vistaAnt = '';
function render() {
  let v = location.hash.slice(1);
  if (v === 'apuntes') { S.tvista = 'libro'; v = 'temario'; history.replaceState(null, '', '#temario'); }
  if (v === 'fallos' || v === 'tus-fallos') { v = 'test'; history.replaceState(null, '', '#test'); }
  if (!vistas[v]) v = 'plan';
  if (T && T.lic !== S.lic && !T.fin && v === 'test') S.lic = T.lic;
  document.documentElement.dataset.lic = v === 'test' ? S.lic : 'B';
  document.querySelectorAll('nav.tabs a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + v ? 'page' : 'false'));
  document.querySelectorAll('.lic button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lic === S.lic));
  const nf = nFallos('B') + nFallos('A1'); $('#nfallos').textContent = nf || ''; $('#nfallos').style.display = nf ? '' : 'none';
  $('#main').innerHTML = vistas[v]();
  if (v !== vistaAnt) { const m = $('#main'); m.classList.remove('entra'); void m.offsetWidth; m.classList.add('entra'); vistaAnt = v; }
  if (v === 'test' && T && !T.fin && T.modo === 'examen') reloj();
  const cur = document.querySelector('.indice [aria-current=true]');
  if (cur && cur.parentElement.scrollWidth > cur.parentElement.clientWidth) cur.parentElement.scrollLeft = cur.offsetLeft - cur.parentElement.offsetLeft - 16;
}
function reloj() {
  const pinta = () => {
    const el = $('#reloj'); if (!T || T.fin) return;
    const r = T.lim - Math.floor((Date.now() - T.t0) / 1000);
    if (r <= 0) { terminar(); render(); return; }
    if (el) el.textContent = '⏱ ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0');
  };
  clearInterval(tick); tick = setInterval(pinta, 1000); pinta();
}
function responder(k) {
  if (!T || T.fin) return;
  const exam = T.modo === 'examen';
  if (!exam && T.r[T.i] !== undefined) return;
  T.r[T.i] = k; render();
}
function mover(d) {
  if (!T) return;
  if (T.i === T.qs.length - 1 && d > 0) { terminar(); render(); window.scrollTo(0, 0); return; }
  T.i = Math.max(0, Math.min(T.qs.length - 1, T.i + d)); render(); window.scrollTo(0, 0);
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const ds = b.dataset;
  if (b.id === 'cuenta-btn') { botonCuenta(); return; }
  if (b.id === 'modo-btn') { S.modo = oscuro() ? 'light' : 'dark'; save(); pintaModo(); return; }
  if (ds.lic) { if (T && !T.fin && ds.lic !== T.lic) T = null; S.lic = ds.lic; save(); render(); return; }
  if (ds.ver !== undefined && !b.disabled) {
    diaSel = Math.min(N, Math.max(1, +ds.ver)); render();
    const m = $('#mision'); if (m) m.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    return;
  }
  if (ds.tick) { const [d] = ds.tick.split(':').map(Number); S.mi[ds.tick] = !S.mi[ds.tick]; S.dh[d] = diaCompleto(d); save(); render(); return; }
  if (ds.diatodo) { const d = +ds.diatodo, val = !diaCompleto(d); D.plan[d - 1].tareas.forEach((_, i) => { S.mi[d + ':' + i] = val; }); S.dh[d] = val; save(); render(); return; }
  if ('irfallos' in ds) { $('#tus-fallos').scrollIntoView({ behavior: 'smooth' }); return; }
  if (ds.tvista) { S.tvista = ds.tvista; save(); render(); return; }
  if (ds.tarea) {
    const [d, i] = ds.tarea.split(':').map(Number), t = D.plan[d - 1].tareas[i];
    if (t.url) { window.open(t.url, '_blank', 'noopener'); return; }
    if (t.lic) S.lic = t.lic;
    if (t.tema !== undefined) S.tema[t.lic] = t.tema;
    if (t.u !== undefined) S.tu = t.u;
    if (t.vista) S.tvista = t.vista;
    const go = t.go;
    save();
    if (t.go === 'test' && t.modo) { T = null; empezar(t.modo, t.tema); return; }
    T = null; location.hash = go; render(); return;
  }
  if (ds.tu !== undefined && !b.disabled) { S.tu = +ds.tu; if ('verLibro' in ds) S.tvista = 'libro'; save(); if (location.hash !== '#temario') location.hash = 'temario'; else render(); const z = $('#temas-ap'); if (z) z.scrollIntoView(); return; }
  if (ds.pract) { const [l, k] = ds.pract.split(':'); S.lic = l; T = null; empezar('tema', +k); return; }
  if (ds.tema !== undefined && !b.disabled) { S.tema[S.lic] = +ds.tema; save(); render(); window.scrollTo(0, 0); return; }
  if (ds.empezar) { const sel = $('#sel-tema'); empezar(ds.empezar, ds.t !== undefined ? ds.t : sel ? sel.value : S.tema[S.lic]); return; }
  if (ds.op !== undefined) { responder(+ds.op); return; }
  if (ds.mover) { mover(+ds.mover); return; }
  if ('salir' in ds) { clearInterval(tick); T = null; render(); return; }
  if ('repetir' in ds) { const m = T.modo, t = S.tema[S.lic]; T = null; empezar(m, m === 'tema' ? t : undefined); return; }
  if (ds.senal !== undefined && S.ocultar) { b.classList.toggle('oculta'); return; }
  if (ds.scat) { S.scat = ds.scat; save(); render(); return; }
  if ('sqempezar' in ds) { Q = { ok: 0, n: 0 }; nuevaQ(); render(); window.scrollTo(0, 0); return; }
  if (ds.sq !== undefined && Q && Q.cur.r === null) { Q.cur.r = +ds.sq; Q.n++; if (Q.cur.ops[Q.cur.r].n === Q.cur.x.n) Q.ok++; render(); return; }
  if ('sqnext' in ds && Q) { nuevaQ(); render(); return; }
  if ('sqsalir' in ds) { Q = null; render(); return; }
});
document.addEventListener('input', e => {
  if (e.target.id === 'q-sen') { busSen = e.target.value; $('#sgrid').innerHTML = gridSen(); return; }
  if (e.target.id !== 'q-ap') return;
  const r = resultados(e.target.value);
  $('#res-ap').innerHTML = r;
  $('#temas-ap').hidden = !!r;
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'f-start' && t.value) { S.ini = t.value; save(); render(); }
  if (t.id === 'f-exam' && t.value) { S.fex = t.value; save(); render(); }
  if (t.id === 'ocultar') { S.ocultar = t.checked; save(); render(); }
});
document.addEventListener('keydown', e => {
  if (Q && location.hash === '#senales' && !/input/i.test(e.target.tagName)) {
    const k = { '1': 0, '2': 1, '3': 2, a: 0, b: 1, c: 2 }[e.key.toLowerCase()];
    if (k !== undefined && Q.cur.r === null) { Q.cur.r = k; Q.n++; if (Q.cur.ops[k].n === Q.cur.x.n) Q.ok++; render(); return; }
    if (e.key === 'Enter' && Q.cur.r !== null) { e.preventDefault(); nuevaQ(); render(); return; }
  }
  if (!T || T.fin || location.hash !== '#test' || /input|select|textarea/i.test(e.target.tagName)) return;
  const k = { '1': 0, '2': 1, '3': 2, a: 0, b: 1, c: 2 }[e.key.toLowerCase()];
  if (k !== undefined && k < T.ord[T.i].length) { responder(T.ord[T.i][k]); return; }
  if (e.key === 'Enter') { if (T.modo === 'examen' || T.r[T.i] !== undefined) { e.preventDefault(); mover(1); } }
});
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
iniciarNube();
}
