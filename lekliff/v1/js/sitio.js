(() => {
  const C = window.LK || {}, WA = C.whatsapp || '523221214935', REAL = C.reservas || { es: '', en: '' };
  const d = document, r = d.documentElement, $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const es = r.lang === 'es', T = (a, b) => es ? a : b, quieto = matchMedia('(prefers-reduced-motion:reduce)');

  /* película: arriba de 1920 px se queda la foto original */
  const cine = $('.cine'), ancha = matchMedia('(min-width:1921px)'), movil = matchMedia('(max-width:767px)');
  if (cine) {
    let v;
    const pon = () => {
      const sirve = !ancha.matches && !quieto.matches;
      if (!sirve) { v?.remove(); v = null; return; }
      const src = movil.matches ? cine.dataset.m : cine.dataset.g;
      if (v && v.dataset.src === src) return;
      v?.remove(); v = d.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src }); v.dataset.src = src;
      v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.style.opacity = 0;
      const este = v; v.addEventListener('playing', () => este.style.opacity = 1, { once: true });
      cine.append(v); v.play().catch(() => {});
    };
    /* primero texto y foto; la película se pide cuando la foto ya está pintada */
    const foto = $('img', cine), listo = async () => { try { await foto.decode(); } catch {} requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(pon, 200))); };
    d.readyState === 'complete' ? listo() : addEventListener('load', listo, { once: true });
    [ancha, movil, quieto].forEach(m => m.addEventListener('change', pon));
    new IntersectionObserver(([e]) => { if (v) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(cine);
  }

  /* la barra dorada se vuelve encabezado al llegar arriba */
  const hero = $('.hero');
  if (hero) { const m = () => r.classList.toggle('baja', scrollY >= hero.offsetHeight - 2); addEventListener('scroll', m, { passive: true }); addEventListener('resize', m); m(); }

  /* menú */
  const ind = $('.indice'), ham = $('.ham'), fondo = $$('main,.hero,.pie,.abajo');
  const abre = a => { r.classList.toggle('menu-on', a); d.body.classList.toggle('fijo', a); ind.inert = !a; fondo.forEach(e => e.inert = a); ham.setAttribute('aria-expanded', a); ham.setAttribute('aria-label', a ? T('Cerrar menú', 'Close menu') : T('Abrir menú', 'Open menu')); };
  ind.inert = true; ham.onclick = () => abre(!r.classList.contains('menu-on'));
  $$('a', ind).forEach(a => a.addEventListener('click', () => abre(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && r.classList.contains('menu-on')) { abre(false); ham.focus(); } });

  /* mesas: el nombre cambia la foto */
  const lm = $$('.mesas__t li'), fm = $$('.mesas__f>div'), bm = $('.mesas__t .btn');
  const elige = i => { lm.forEach((l, j) => { l.classList.toggle('si', i === j); $('.nom', l).setAttribute('aria-expanded', i === j); }); fm.forEach((f, j) => { f.classList.toggle('si', i === j); }); bm.dataset.lugar = $('.nom', lm[i]).textContent.trim(); };
  if (lm.length) { lm.forEach((l, i) => $('.nom', l).onclick = () => elige(i)); elige(0); }

  /* tarjetas */
  const p = $('.pista');
  if (p) {
    const [a, b] = $$('.carta .fle button'), it = [...p.children], paso = () => it[1].offsetLeft - it[0].offsetLeft;
    const est = () => { a.disabled = p.scrollLeft < 4; b.disabled = p.scrollLeft > p.scrollWidth - p.clientWidth - 4; };
    const ir = s => p.scrollBy({ left: s * paso(), behavior: quieto.matches ? 'auto' : 'smooth' });
    a.onclick = () => ir(-1); b.onclick = () => ir(1); p.addEventListener('scroll', est, { passive: true }); addEventListener('resize', est); est();
  }

  /* reseñas */
  const vo = $$('.voces li');
  if (vo.length) { let k = 0; const ver = i => { k = (i + vo.length) % vo.length; vo.forEach((l, j) => l.classList.toggle('si', j === k)); }; const [a, b] = $$('.voces .fle button'); a.onclick = () => ver(k - 1); b.onclick = () => ver(k + 1); ver(0); }

  const gn = $('#g-n'); if (gn) try { const n = sessionStorage.getItem('lk-n'); if (n) gn.textContent = ', ' + n; } catch {}

  /* ventana de reservas */
  const V = $('.vent'); if (!V) return;
  const N = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => N[x.type] = +x.value);
  const hoy = Date.UTC(N.year, N.month - 1, N.day), min = N.hour * 60 + N.minute;
  const fH = m => { const h = Math.floor(m / 60), n = String(m % 60).padStart(2, '0'); return es ? h + ':' + n : ((h + 11) % 12 + 1) + ':' + n + (h < 12 ? ' am' : ' pm'); };
  const fD = (t, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat(es ? 'es-MX' : 'en-US', { ...o, timeZone: 'UTC' }).format(t).replace(es ? ',' : /$^/, '');
  const S = { tipo: 'mesa', lugar: '', fecha: null, hora: null, n: 2, oc: '', nombre: '', correo: '', tel: '' };
  const TX = {
    mesa: { t: T('Tu mesa frente al mar', 'Your table by the sea'), p: T('Déjanos tus datos y elige tu noche.', 'Leave your details and choose your evening.'), b: T('Elegir día y hora', 'Choose day and time'), q: n => T(`¿Qué noche vienes${n}?`, `Which evening${n}?`) },
    especial: { t: T('Una mesa solo para ustedes', 'A table just for two'), p: T('Déjanos tus datos y elige la fecha.', 'Leave your details and choose the date.'), b: T('Elegir fecha', 'Choose a date'), q: n => T(`¿Qué noche será${n}?`, `Which evening will it be${n}?`) },
    boda: { t: T('Empecemos por conocerte', "Let's get to know you"), p: T('Déjanos tus datos y elige cuándo hablar.', 'Leave your details and choose a time to talk.'), b: T('Elegir horario', 'Choose a time'), q: n => T(`¿Cuándo hablamos${n}?`, `When shall we talk${n}?`) } };
  const CENA = Array.from({ length: 10 }, (_, i) => 1020 + i * 30), LLAMADA = Array.from({ length: 8 }, (_, i) => 660 + i * 60), lista = () => S.tipo === 'boda' ? LLAMADA : CENA;
  let mes = 0; const nom = () => S.nombre ? ', ' + S.nombre.split(' ')[0] : '', lugar = () => S.lugar || T('una mesa especial', 'a special table');
  const may = s => s[0].toUpperCase() + s.slice(1);

  function paso(n) {
    V.dataset.p = n; $$('.paso', V).forEach(x => x.hidden = x.dataset.paso != n); $('.cuenta', V).textContent = T(`Paso ${n} de 3`, `Step ${n} of 3`); V.scrollTop = 0;
    if (n == 1) { const x = TX[S.tipo]; $('#v-t1').textContent = x.t; $('#v-p1').textContent = x.p; $('#v-b1').textContent = x.b; ['nombre', 'correo', 'tel'].forEach(k => $('#v-' + k).value = S[k]); }
    if (n == 2) {
      $('#v-t2').textContent = TX[S.tipo].q(nom()); const u = S.tipo === 'mesa' && REAL[r.lang]; $('.cal', V).hidden = !!u; $('.real', V).hidden = !u; if (u) $('.real a', V).href = u;
      $$('[data-de]', V).forEach(e => e.hidden = !e.dataset.de.includes(S.tipo)); $('#v-n').value = S.n; $('#v-lugar').value = S.lugar; $('#v-oc').value = S.oc;
      if (S.hora && !lista().includes(S.hora)) S.hora = null; $('#v-hl').textContent = S.tipo === 'boda' ? T('Hora de la llamada', 'Time of the call') : T('Hora', 'Time');
      mes = S.fecha ? (new Date(S.fecha).getUTCFullYear() - N.year) * 12 + new Date(S.fecha).getUTCMonth() - N.month + 1 : 0; dias(); horas(); $$('.err2', V).forEach(e => e.textContent = '');
    }
    if (n == 3) resumen();
    V.setAttribute('aria-labelledby', 'v-t' + n); const h = $('#v-t' + n); h.tabIndex = -1; h.focus({ preventScroll: true });
  }
  function dias() {
    const a = Date.UTC(N.year, N.month - 1 + mes, 1), f = new Date(a), n = new Date(Date.UTC(N.year, N.month + mes, 0)).getUTCDate(), h = (f.getUTCDay() + 6) % 7;
    $('.mes b', V).textContent = fD(a, { month: 'long', year: 'numeric' }); const g = $('.dias', V); g.textContent = '';
    for (const x of T('LMMJVSD', 'MTWTFSS')) g.append(Object.assign(d.createElement('span'), { textContent: x, ariaHidden: 'true' }));
    for (let i = 1; i <= n; i++) {
      const t = Date.UTC(f.getUTCFullYear(), f.getUTCMonth(), i), b = Object.assign(d.createElement('button'), { type: 'button', textContent: i }); if (i === 1) b.style.gridColumnStart = h + 1;
      b.setAttribute('aria-label', fD(t)); b.setAttribute('aria-pressed', S.fecha === t); b.disabled = t < hoy || (t === hoy && !lista().some(m => m > min));
      b.onclick = () => { S.fecha = t; if (t === hoy && S.hora <= min) S.hora = null; $$('button', g).forEach(z => z.setAttribute('aria-pressed', z === b)); $('#e-dia').textContent = ''; horas(); }; g.append(b);
    }
    const [x, y] = $$('.mes button', V); x.disabled = mes <= 0; y.disabled = mes >= 12;
  }
  function horas() {
    const g = $('.horas', V); g.textContent = ''; lista().forEach(m => { const b = Object.assign(d.createElement('button'), { type: 'button', textContent: fH(m) }); b.setAttribute('aria-pressed', S.hora === m); b.disabled = S.fecha === hoy && m <= min;
      b.onclick = () => { S.hora = m; $$('button', g).forEach(z => z.setAttribute('aria-pressed', z === b)); $('#e-hora').textContent = ''; }; g.append(b); });
  }
  /* cada elección se guarda al momento: sobrevive a Regresar */
  $('#v-n').onchange = e => S.n = +e.target.value; $('#v-lugar').onchange = e => S.lugar = e.target.value; $('#v-oc').onchange = e => S.oc = e.target.value;
  $$('.mes button', V).forEach((b, i) => b.onclick = () => { mes += i ? 1 : -1; dias(); });
  function resumen() {
    const f = fD(S.fecha), h = fH(S.hora), fin = T('Envíanos tu solicitud por WhatsApp para confirmarla.', 'Send us your request on WhatsApp to confirm it.'); $('#v-t3').textContent = T('Falta un paso', 'One more step') + nom();
    $('#v-p3').textContent = (S.tipo === 'mesa' ? T(`${may(f)}, ${h}, ${S.n} ${S.n == 1 ? 'persona' : 'personas'}. `, `${f}, ${h}, ${S.n} ${S.n == 1 ? 'guest' : 'guests'}. `) : S.tipo === 'especial' ? `${may(lugar())}, ${f}, ${h}. ` : T(`Llamada: ${f}, ${h}. `, `Call: ${f}, ${h}. `)) + fin;
    $('#v-wa').href = liga(true);
  }
  /* el mensaje siempre termina con correo y teléfono */
  function liga(todo) {
    let m = S.nombre ? T(`Hola, soy ${S.nombre}.`, `Hi, I'm ${S.nombre}.`) : T('Hola.', 'Hi.');
    if (!todo) m += ' ' + (S.tipo === 'boda' ? T('Quiero hablar de mi boda.', "I'd like to talk about my wedding.") : S.tipo === 'especial' ? T(`Me interesa ${lugar()}.`, `I'm interested in ${lugar()}.`) : T('Quiero reservar una mesa en Le Kliff.', "I'd like to book a table at Le Kliff."));
    else { const f = fD(S.fecha), h = fH(S.hora), oc = S.oc;
      m += ' ' + (S.tipo === 'mesa' ? T(`Quiero una mesa el ${f} a las ${h} para ${S.n} ${S.n == 1 ? 'persona' : 'personas'}.`, `I'd like a table on ${f} at ${h} for ${S.n}.`)
        : S.tipo === 'especial' ? T(`Me interesa ${lugar()} el ${f} a las ${h}.`, `I'm interested in ${lugar()} on ${f} at ${h}.`) + (oc ? T(` Ocasión: ${oc}.`, ` Occasion: ${oc}.`) : '')
        : T(`Quiero hablar de mi boda. Mi horario: ${f}, ${h}.`, `I'd like to talk about my wedding. My time: ${f}, ${h}.`)); }
    if (S.correo) m += T(` Correo: ${S.correo}.`, ` Email: ${S.correo}.`);
    if (S.tel) m += T(` Teléfono: ${S.tel}`, ` Phone: ${S.tel}`);
    return `https://wa.me/${WA}?text=` + encodeURIComponent(m);
  }
  const REG = [['nombre', v => v.length > 1, T('Escribe tu nombre.', 'Enter your name.')], ['correo', v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), T('Revisa tu correo.', 'Check your email.')], ['tel', v => { const n = (v.match(/\d/g) || []).length; return /^[+()\d\s.-]+$/.test(v) && n >= 10 && n <= 15; }, T('Escribe un teléfono con lada.', 'Enter a phone number with area code.')]];
  function valida(f) { let mal; for (const [k, ok, msg] of REG) { const i = f.elements[k], v = i.value.trim(), bien = ok(v); S[k] = v; i.setAttribute('aria-invalid', !bien); $('.err', i.closest('.campo')).textContent = bien ? '' : msg; if (!bien && !mal) mal = i; } mal?.focus(); return !mal; }
  $$('.campo input').forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') { i.setAttribute('aria-invalid', false); $('.err', i.closest('.campo')).textContent = ''; } }));
  function abrir(o = {}) { if (S.tipo !== o.tipo || S.lugar !== (o.lugar || '')) S.oc = ''; Object.assign(S, { tipo: 'mesa', lugar: '' }, o); if (!V.open) { V.showModal(); d.body.classList.add('fijo'); } paso(o.p || 1); if (!o.p) $('#v-nombre').focus(); }
  V.addEventListener('close', () => d.body.classList.remove('fijo')); $('.vent__c button').onclick = () => V.close(); V.addEventListener('click', e => { if (e.target === V) V.close(); });
  $$('[data-abrir]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); if (r.classList.contains('menu-on')) abre(false); abrir({ tipo: b.dataset.abrir, lugar: b.dataset.lugar || '' }); }));
  $('#f1').onsubmit = e => { e.preventDefault(); if (valida(e.target)) paso(2); };
  if ($('#f0')) $('#f0').onsubmit = e => { e.preventDefault(); if (valida(e.target)) abrir({ tipo: 'mesa', p: 2 }); };
  $$('.atras', V).forEach(b => b.onclick = () => paso(+V.dataset.p - 1));
  $('#v-sig').onclick = () => { $('#e-dia').textContent = S.fecha ? '' : T('Elige un día.', 'Choose a day.'); $('#e-hora').textContent = S.hora ? '' : T('Elige una hora.', 'Choose a time.');
    if (S.fecha && S.hora) paso(3); else (S.fecha ? $('.horas button:not(:disabled)', V) : $('.dias button:not(:disabled)', V))?.focus(); };
  const gracias = () => { try { sessionStorage.setItem('lk-n', S.nombre.split(' ')[0]); } catch {} setTimeout(() => location.href = d.body.dataset.gracias, 400); };
  $('#v-wa').addEventListener('click', gracias);
  $$('.wa-ya', V).forEach(a => a.addEventListener('click', () => { const f = $('#f1'); S.nombre = f.elements.nombre.value.trim() || S.nombre; for (const [k, ok] of REG.slice(1)) { const v = f.elements[k].value.trim(); if (ok(v)) S[k] = v; else S[k] = ''; } a.href = liga(false); gracias(); }));
})();
