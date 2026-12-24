(function () {
  'use strict';
  const { pose, flecha, FLECHA, pieza, P, rot, clamp, lerp } = window.Arquera;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RAD = Math.PI / 180, suave = x => x * x * (3 - 2 * x), sale5 = x => 1 - Math.pow(1 - clamp(x), 5), expo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x));

  /* letras sueltas; el lector de pantalla lee la frase completa */
  $$('[data-letras]').forEach(e => { const t = e.textContent; e.textContent = ''; [...t].forEach(c => { const s = document.createElement('span'); s.className = 'l'; s.textContent = c; e.append(s); }); });

  /* ---------- Duelo de la apertura: quien entrena contra su examen ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const D = $('.duelo'), box = $('#boxeo'), hoja = $('#hoja');
  const PIEZAS = ['pd1', 'pd2', 'bt', 'tr', 'cl', 'cp', 'cr', 'bd'];
  const bp = {}; box.textContent = ''; PIEZAS.forEach(k => { const e = document.createElementNS(NS, 'path'); box.append(e); bp[k] = e; });
  function ik(a, c, l1, l2, dir) { const dx = c[0] - a[0], dy = c[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01), t = Math.atan2(dy, dx), k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a[0] + Math.cos(t + dir * k) * l1, a[1] + Math.sin(t + dir * k) * l1]; }
  const doble = (a, b, c, w1, w2) => P(pieza(a, b, [[-.1, w1, w1], [1.08, w2, w2]])) + P(pieza(b, c, [[-.12, w2, w2], [1, w2 * .8, w2 * .8]]));
  const GOLPES = [[.55, 1], [.95, 2], [1.75, 1], [2.05, 1], [2.45, 2]], CICLO = 4.2;
  const golpe = (t, h) => { const u = t - h + .13; return u < 0 || u > .42 ? 0 : u < .13 ? Math.pow(u / .13, 1.6) : 1 - suave((u - .13) / .29); };
  function duelo(seg) {
    const t = seg % CICLO; let j = 0, c = 0;
    for (const [h, m] of GOLPES) { const g = golpe(t, h); if (m === 1) j = Math.max(j, g); else c = Math.max(c, g); }
    const bote = Math.abs(Math.sin(seg * 5.2)) * 2.2, av = j * 3 + c * 7, cad = [58 + av, 55 - bote + c * 1.5], inc = 5 + j * 5 + c * 11;
    const R = (x, y) => { const p = rot([x, y], inc * RAD); return [cad[0] + p[0], cad[1] + p[1]]; };
    const cu = R(0, -27), cz = R(3, -36), s1 = R(5 + c * -4, -23), s2 = R(-6 + c * 9, -23);
    const m1 = [lerp(cu[0] + 24, 137, j), lerp(cu[1] + 1, 30, j)], m2 = [lerp(cu[0] + 14, 138, c), lerp(cu[1] + 5, 31, c)];
    const br = (a, m) => Math.max(17, Math.hypot(m[0] - a[0], m[1] - a[1]) / 2 + .4), e1 = ik(s1, m1, br(s1, m1), br(s1, m1), 1), e2 = ik(s2, m2, br(s2, m2), br(s2, m2), 1);
    const p1 = [80, 91], p2 = [34 + c * 3, 91], r1 = ik([cad[0] + 3, cad[1]], p1, 20, 21, -1), r2 = ik([cad[0] - 3, cad[1]], p2, 21, 21, -1);
    const pie = p => [[p[0] - 4, p[1] - 5], [p[0] + 3, p[1] - 5], [p[0] + 9, p[1] + 1], [p[0] - 5, p[1] + 1]];
    bp.pd2.setAttribute('d', doble([cad[0] - 3, cad[1]], r2, p2, 6, 4.4) + P(pie(p2)));
    bp.pd1.setAttribute('d', doble([cad[0] + 3, cad[1]], r1, p1, 6, 4.4) + P(pie(p1)));
    bp.tr.setAttribute('d', P([R(-11, -27), R(10, -29), R(12, -20), R(7, 2), R(-8, 1)]));
    const g = (p, r, a) => [[-r, -r * .8], [r * .2, -r], [r, -r * .5], [r, r * .5], [r * .2, r], [-r, r * .8]].map(q => { const z = rot(q, a); return [p[0] + z[0], p[1] + z[1]]; });
    bp.bt.setAttribute('d', doble(s2, e2, m2, 4.6, 3.6) + P(g(m2, 6.4, Math.atan2(m2[1] - e2[1], m2[0] - e2[0]))));
    bp.bd.setAttribute('d', doble(s1, e1, m1, 4.6, 3.6) + P(g(m1, 6.8, Math.atan2(m1[1] - e1[1], m1[0] - e1[0]))));
    const ca = (inc * .5 + 4) * RAD, h = (x, y) => { const q = rot([x, y], ca); return [cz[0] + q[0], cz[1] + q[1]]; };
    bp.cr.setAttribute('d', P([[-2, -7], [7, -7], [9, 1], [7, 8], [1, 8], [-4, 2]].map(q => h(...q))));
    bp.cp.setAttribute('d', P([[-8, -9], [1, -13], [8, -10], [7, -6.6], [-1.5, -5.5], [-5, 3], [-9, 1]].map(q => h(...q))));
    const vu = Math.sin(seg * 5.2 - .8) * 9 - (j + c) * 16;
    bp.cl.setAttribute('d', P([[0, -2], [-7, -5], [-17, 4], [-19, 17], [-8, 9], [0, 4]].map(q => { const z = rot(q, (vu + 12) * RAD); return h(-8.5 + z[0], -4 + z[1]); })));
    /* la hoja recibe cada golpe y se va resolviendo */
    let a = 0, hechos = 0; GOLPES.forEach(([gh, m], i) => { const u = t - gh; if (u > 0) { a -= Math.exp(-u * 2.6) * Math.sin(u * 7.4) * (m === 2 ? 21 : 13); if (i !== 2) hechos++; } });
    hoja.setAttribute('transform', `rotate(${a.toFixed(2)} 285 1)`);
    $$('.marca-ok', hoja).forEach((e, i) => { const on = hechos > i && t < CICLO - .25; if (e._on !== on) { e._on = on; e.style.opacity = on ? 1 : 0; } });
  }

  /* ---------- Escena del tiro ---------- */
  const sec = $('#meta'), marco = $('.marco', sec), svg = $('svg', marco), mundo = $('#mundo'), arq = $('#arquera'), h2 = $('h2', sec), rem = $('.rem', sec);
  const F1 = $('#fl-lima'), F2 = $('#fl-violeta'), dia = $('#diana'), est = $('#estela'), suelo = $('#suelo');
  const nodos = {}; $$('[data-p]', arq).forEach(e => nodos[e.dataset.p] = e);
  const L1 = $$('.r1 .l', h2), L2 = $$('.r2 .l', h2);
  const SUELTA = .80, VUELO = .6, HUNDE = 58;
  let g = {}, d = 0, T = 0, pS = 0, listo = false;

  function medir() {
    const vw = marco.clientWidth, vh = marco.clientHeight, movil = vw / vh <= 1;
    const hy = vh * (movil ? .315 : .405), ancha = vw / vh > 2.7, capV = Math.min(vw * .165, vh * .085);
    /* en vertical los pies terminan arriba del título */
    const s = movil ? Math.min(vh / 980, vw / 870, 1.5, (vh - hy - 48 - 1.8 * capV / .859) / 866) : vh / 980, ax = movil ? Math.max(268 * s, vw / 2 - 166 * s) : Math.max(335 * s, ancha ? vw * .108 : 0);
    let capT = movil ? capV : 170 * s * (ancha ? 1.5 : 1);
    const mide = () => { marco.style.setProperty('--t', (capT / .859).toFixed(1) + 'px'); return Math.max(...$$('.r', h2).map(r => { let w = 0; $$('.l', r).forEach(l => w += l.offsetWidth); return w; })); };
    let anchoT = mide();
    const R = movil ? 520 : 560, rx = R * (ancha ? .52 : .47), margen = movil ? 24 : 32;
    const tx0 = movil ? margen : ax + 556 * s;
    const cxFin = movil ? vw - rx * s * .82 : vw - rx * s * (ancha ? 1.12 : .93);
    const cabe = !movil && tx0 + anchoT + 80 < cxFin - rx * s;
    /* la frase nunca toca la diana: si falta aire, el título se achica */
    if (!movil) {
      const ry = (vh - 36 - rem.offsetHeight - hy + 26 * s) / (R * s), borde = cxFin - rx * s * Math.sqrt(Math.max(0, 1 - Math.max(0, ry) ** 2));
      const letraR = parseFloat(getComputedStyle(rem).fontSize) * 12.1, x0 = cabe ? tx0 + 60 : margen + 36;
      for (let i = 0; i < 12 && x0 + anchoT + letraR + 44 > borde; i++) { capT *= .96; anchoT = mide(); }
    }
    if (!movil) for (let i = 0; i < 12 && tx0 + anchoT + margen > vw; i++) { capT *= .96; anchoT = mide(); }
    const pan = movil ? vw * 1.25 : cabe ? 0 : tx0 - margen;
    g = { vw, vh, s, ax, hy, R, rx, movil, ancha, pan, tx0, tcx: (cxFin + pan - ax) / s, tcy: -26, anchoT };
    svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
    sec.classList.toggle('ancho', ancha);
    marco.style.setProperty('--remx', (cabe ? tx0 + anchoT + 60 : margen + anchoT + 36) + 'px');
    marco.style.setProperty('--remb', (vh - hy - 850 * s + 16).toFixed(0) + 'px');
    const el = (cx, cy, k) => { const a = rx * k, b = R * k; return `M${(cx - a).toFixed(1)} ${cy}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`; };
    g.anillos = (f = 0) => [1, .8 + f * .02, .62 + f * .03, .43 + f * .04, .25 + f * .05].map(k => el(g.tcx, g.tcy, k)).join('');
    $('#canto').setAttribute('d', el(g.tcx + 58, g.tcy, 1)); $('#hueco').setAttribute('d', el(g.tcx + 6, g.tcy, 1.012));
    suelo.setAttribute('d', `M-4000 854H12000`);
    listo = true; pinta();
  }

  function letra(e, u, inclina, k = 1) { u = clamp(u); e.style.opacity = u < .02 ? 0 : Math.min(1, u * 1.6); e.style.transform = u >= 1 && !inclina ? 'none' : `translateX(${(-.55 * (1 - u) * k).toFixed(3)}em) skewX(${(18 * (1 - u) - inclina).toFixed(2)}deg)`; }

  function pinta() {
    if (!listo) return;
    const G = g, n0 = pose(T > 0 ? 1 : d, 0);
    /* flecha: enganchada, volando, clavada */
    const c = Math.cos(n0.ang), si = Math.sin(n0.ang), p0 = [n0.nock[0] + c * FLECHA, n0.nock[1] + si * FLECHA];
    const fin = [G.tcx + 4, G.tcy], u = clamp(T / VUELO), x = .4 * (1 - Math.pow(1 - u, 4)) + .6 * u;
    const X = lerp(p0[0], fin[0] - 20, x), Y = lerp(p0[1], fin[1], x) - 4 * 20 * u * (1 - u), tras = T - VUELO;
    const o = T > 0 ? pose(1, T, X - p0[0]) : n0; for (const k in nodos) nodos[k].setAttribute('d', o[k]);
    const an = lerp(n0.ang / RAD, 1.6, u) , dentro = tras > 0 ? (HUNDE + 20) * expo(tras / .16) : 0;
    const flex = tras > 0 ? (z => { const q = clamp((z - 90) / (FLECHA - 90)); return -q * q * 92 * Math.exp(-tras * 3.7) * Math.sin(tras * 6.2832 * 5.2); })
      : T > 0 ? (z => Math.sin(z / FLECHA * Math.PI) * 13 * Math.sin(T * 6.2832 * 8) * Math.exp(-T * 4)) : null;
    const dF = flecha(flex, tras > 0), tf = `translate(${(X + dentro).toFixed(1)} ${Y.toFixed(1)}) rotate(${an.toFixed(2)})`;
    F1.setAttribute('d', dF); F2.setAttribute('d', dF); F2.setAttribute('transform', tf);
    const vel = T > .05 && T < VUELO + .12 ? Math.min(1, (T - .05) / .1) * (tras > 0 ? 1 - tras / .12 : 1) : 0;
    est.setAttribute('d', vel ? [-19, 0, 17].map((yy, i) => { const l = [430, 760, 340][i] * vel, z = -FLECHA - 26 - i % 2 * 30; return `M${z} ${yy - 2.6}L${z - l} ${yy}L${z} ${yy + 2.6}Z`; }).join('') : 'M0 0'); est.setAttribute('transform', tf);
    /* diana: retrocede y los anillos laten */
    const gol = tras > 0 ? Math.exp(-tras * 5) * Math.sin(tras * 6.2832 * 2.6) : 0;
    const an2 = G.anillos(tras > 0 ? Math.exp(-tras * 4) * Math.sin(tras * 6.2832 * 3) : 0);
    $('#aros').setAttribute('d', an2); $('#recorte').firstElementChild.setAttribute('d', an2);
    const emp = `translate(${(gol * 34).toFixed(1)} 0)`; dia.setAttribute('transform', emp); $('#diana0').setAttribute('transform', emp); F1.setAttribute('transform', emp + ' ' + tf);
    /* cámara */
    const cu = clamp((T - .06) / .66), cam = G.pan * (cu < .5 ? 4 * cu * cu * cu : 1 - Math.pow(-2 * cu + 2, 3) / 2), tie = tras > 0 ? Math.exp(-tras * 9) * Math.sin(tras * 60) * 5 : 0;
    mundo.setAttribute('transform', `translate(${(G.ax - cam + tie).toFixed(1)} ${G.hy.toFixed(1)}) scale(${G.s.toFixed(4)})`);
    h2.style.transform = G.movil ? 'none' : `translateX(${(G.tx0 - 32 - cam + tie).toFixed(1)}px)`;
    const q = T > 0 ? 1 : clamp((d - .42) / .40);
    L1.forEach((e, i) => letra(e, suave(clamp(q * (1 + L1.length * .16) - (L1.length - 1 - i) * .16)), 0));
    L2.forEach((e, i) => letra(e, expo((tras - .02 - i * .03) / .6), 10));
    const r = clamp((tras - .45) / .45); rem.style.opacity = r; rem.style.transform = `translateY(${((1 - sale5(r)) * 18).toFixed(1)}px)`;
  }

  /* ---------- La frase: cada renglón llega inclinado y se endereza ---------- */
  const filas = $$('.frase .fila').map((e, i) => ({ e, clip: $('.clip', e), izq: !!$('.clip:first-child', e) }));
  function frase() {
    const vh = innerHeight;
    for (const f of filas) {
      const caja = f.e.offsetParent ? f.e : f.e, top = arriba(caja) - scrollY; if (top > vh * 1.4 || top < -400) continue;
      const u = clamp((vh * 1.0 - top) / (vh * .78)), k = Math.pow(2, -10 * u) * (u >= 1 ? 0 : 1);
      f.e.style.transform = k < .001 ? 'none' : `skewX(${(-9.5 * k).toFixed(2)}deg) scaleY(${(1 - .05 * k).toFixed(4)})`;
      if (f.clip) { const c = Math.pow(1 - clamp((vh * .98 - top) / (vh * .26)), 2.2), m = f.izq ? -1 : 1, z = f.e.offsetHeight / 146, dx = innerWidth >= 1700 ? 30 : 160; f.clip.style.transform = c < .001 ? 'none' : `translate(${(dx * z * m * c).toFixed(1)}px,${(-40 * z * c).toFixed(1)}px) rotate(${(14 * m * c).toFixed(2)}deg) scale(${(1 + .2 * c).toFixed(3)})`; f.clip.style.opacity = 1 - c; }
    }
  }
  const arriba = e => { let y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; };

  /* la cita se oscurece palabra por palabra */
  const cita = $('[data-palabras]'), pal = [];
  if (!quieto) { const t = cita.textContent.split(' '); cita.textContent = ''; t.forEach((w, i) => { const e = document.createElement('i'); e.textContent = w; pal.push(e); cita.append(i ? ' ' : '', e); }); }
  function palabras() { if (!pal.length) return; const r = cita.getBoundingClientRect(), u = clamp((innerHeight * .86 - r.top) / (innerHeight * .5)) * (pal.length + 3); pal.forEach((e, i) => { const k = clamp((u - i) / 3), v = [lerp(168, 16, k), lerp(173, 22, k), lerp(190, 50, k)].map(Math.round); e.style.color = `rgb(${v})`; }); }

  /* sillas: entran en ola */
  const sillas = $('.sillas'); $$('svg', sillas).forEach((e, i) => e.style.transitionDelay = (i % 30) * 14 + Math.floor(i / 30) * 60 + 'ms');
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { sillas.classList.add('ya'); o.disconnect(); setTimeout(() => $$('svg', sillas).forEach(x => x.style.transitionDelay = ''), 1200); } }, { threshold: .15 }).observe(sillas);

  /* maestros: pasar, tocar o enfocar cambia la foto */
  const ms = $$('.maestros li'), elige = li => ms.forEach(x => { x.classList.toggle('si', x === li); const b = $('button', x); x === li ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  ms.forEach(li => { const b = $('button', li); ['mouseenter', 'focus', 'click'].forEach(ev => b.addEventListener(ev, () => elige(li))); });

  /* abanico de cursos: la persona lo mueve */
  const ab = $('.abanico'), tj = $$('li', ab); let fr = 0, movio = false;
  function reparte() {
    const ancha = innerWidth / innerHeight > 2.7, n = tj.length;
    tj.forEach((e, i) => { let k = i - fr; if (k > 2) k -= n; if (k < -2) k += n; const a = Math.abs(k), s = Math.sign(k), x = ancha ? k * 1.12 : s * [0, .62, 1.14][a], y = ancha ? a * a * .035 : [0, .045, .15][a], r = ancha ? k * 3.5 : s * [0, 8, 15][a];
      e.style.setProperty('--x', x); e.style.setProperty('--y', y); e.style.setProperty('--r', r + 'deg'); e.style.setProperty('--z', 5 - a); e.classList.toggle('frente', !k); $('.boton', e).tabIndex = k && !ancha ? -1 : 0; });
  }
  const gira = n => { fr = (fr + n + tj.length) % tj.length; reparte(); };
  const [ant0, sig0] = $$('.mueve button', ab); ant0.addEventListener('click', () => gira(-1)); sig0.addEventListener('click', () => gira(1));
  ab.addEventListener('click', e => { const i = tj.indexOf(e.target.closest('li')); if (movio) { e.preventDefault(); e.stopPropagation(); return; } if (i >= 0 && i !== fr) { if (innerWidth / innerHeight <= 2.7 || !e.target.closest('.boton')) { e.preventDefault(); e.stopPropagation(); } fr = i; reparte(); } }, true);
  /* arrastrar con ratón o dedo; el clic que sigue a un arrastre no cuenta */
  const fila = $('ul', ab); let px = null; ab.addEventListener('dragstart', e => e.preventDefault());
  fila.addEventListener('pointerdown', e => { if (e.button) return; px = e.clientX; movio = false; });
  addEventListener('pointermove', e => { if (px === null) return; const x = e.clientX - px; if (Math.abs(x) > 8) { movio = true; ab.classList.add('arrastra'); } if (movio && !quieto) fila.style.transform = `translateX(${(x * .35).toFixed(1)}px)`; });
  const suelta = e => { if (px === null) return; const x = e.clientX - px; px = null; ab.classList.remove('arrastra'); fila.style.transform = ''; if (e.type === 'pointerup' && Math.abs(x) > 40) gira(x < 0 ? 1 : -1); setTimeout(() => movio = false, 60); };
  addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
  reparte(); addEventListener('resize', reparte);

  /* video de YouTube solo al tocarlo */
  $$('[data-yt]').forEach(c => $('.play', c).addEventListener('click', e => { e.preventDefault(); const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${c.dataset.yt}?autoplay=1&rel=0`; f.title = 'Video del Sr. Marcelino Ramírez'; f.allow = 'autoplay; encrypted-media; fullscreen'; f.allowFullscreen = true; $('.play', c).remove(); c.append(f); f.focus(); }));

  /* videos: se cargan al acercarse y solo corren a la vista */
  if (!quieto) { const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on) { if (!v.src) v.src = (innerWidth > 2000 && v.dataset.grande) || (innerWidth < 768 && innerHeight > innerWidth && v.dataset.movil) || v.dataset.src; v.play().catch(() => {}); } else if (v.src) v.pause(); }), { rootMargin: '200px 0px' }); $$('.frase video,.film video').forEach(v => io.observe(v)); }

  addEventListener('resize', () => { medir(); frase(); palabras(); });
  addEventListener('scroll', () => { if (!quieto) { frase(); palabras(); } }, { passive: true });
  const arranca = () => {
    if (quieto) { sec.classList.add('quieto'); T = 6; medir(); duelo(3.6); return; }
    medir(); frase(); palabras();
    $$('.inicio h1 .l').forEach((e, i) => e.animate([{ transform: 'translateX(-.5em) skewX(18deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, delay: 60 + i * 28, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    let ant = performance.now(), dv = true, tv = true;
    new IntersectionObserver(e => dv = e[0].isIntersecting).observe(D);
    new IntersectionObserver(e => tv = e[0].isIntersecting, { rootMargin: '30%' }).observe(sec);
    const objetivo = () => { const r = sec.getBoundingClientRect(), v = marco.clientHeight; return clamp((v * .45 - r.top) / (r.height - v + v * .45)); };
    pS = objetivo(); if (pS >= SUELTA) T = 6;
    (function cuadro(ahora) {
      const dt = Math.min(.05, Math.max(0, (ahora - ant) / 1000)); ant = ahora;
      if (dv) duelo(ahora / 1000);
      if (tv) {
        const o = objetivo(); pS += (o - pS) * (1 - Math.exp(-dt * 9)); if (Math.abs(o - pS) < .0004) pS = o;
        const nd = clamp(pS / (SUELTA - .015));
        if (pS >= SUELTA) T = Math.min(6, T + dt); else if (T > 0) T = Math.max(0, Math.min(T, 1.3) - dt * 2.4);
        if (nd !== d || T !== g.uT) { d = nd; g.uT = T; pinta(); }
      }
      requestAnimationFrame(cuadro);
    })(ant);
  };
  (document.fonts && document.fonts.ready ? document.fonts.load('40px Anton').then(() => document.fonts.ready) : Promise.resolve()).then(arranca, arranca);
})();
