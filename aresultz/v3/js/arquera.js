/* Arquera: figura de papel recortado con articulaciones reales.
   Unidades propias: y=0 es la línea de hombros, los pies quedan en y=850.
   pose(d, t): d = 0..1 lo mueve el scroll (reposo, alza, tensa); t = segundos desde la suelta (0 = sin soltar);
   avance = unidades que lleva la flecha: la cuerda la acompaña hasta quedar recta. */
(function (root) {
  'use strict';
  const RAD = Math.PI / 180;
  const v = (x, y) => [x, y];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const len = a => Math.hypot(a[0], a[1]);
  const lerp = (a, b, k) => a + (b - a) * k;
  const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const rot = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
  const rotAt = (p, o, a) => add(o, rot(sub(p, o), a));

  /* curva suave que pasa por todas las claves sin pasarse (Fritsch-Carlson) */
  function curve(keys) {
    const n = keys.length, x = keys.map(k => k[0]), y = keys.map(k => k[1]), s = [], m = [];
    for (let i = 0; i < n - 1; i++) s[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
    m[0] = 0; m[n - 1] = 0;
    for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : 2 / (1 / s[i - 1] + 1 / s[i]);
    return t => {
      if (t <= x[0]) return y[0];
      if (t >= x[n - 1]) return y[n - 1];
      let i = 0; while (t > x[i + 1]) i++;
      const h = x[i + 1] - x[i], u = (t - x[i]) / h, u2 = u * u, u3 = u2 * u;
      return y[i] * (2 * u3 - 3 * u2 + 1) + m[i] * h * (u3 - 2 * u2 + u) + y[i + 1] * (3 * u2 - 2 * u3) + m[i + 1] * h * (u3 - u2);
    };
  }

  const K = {
    brazo: curve([[0, 57], [.14, 42], [.38, -14], [.62, -8], [.86, -2.2], [1, -2.2]]),
    alcance: curve([[0, .95], [.38, .97], [.86, 1], [1, 1]]),
    torso: curve([[0, 11], [.38, 3], [.86, -2.2], [1, -2.8]]),
    cabeza: curve([[0, 27], [.2, 13], [.38, -8], [.7, -3], [.86, 0], [1, 1.5]]),
    hombroD: curve([[0, 62], [.38, 52], [.62, 26], [.86, -2], [1, -10]]),
    hombroI: curve([[0, -28], [.38, -10], [.86, 0], [1, 0]]),
    tension: curve([[0, 0], [.40, 0], [.62, .46], [.86, 1], [1, 1]]),
    codo: curve([[0, 7], [.2, 2], [.38, -5], [.6, -13], [.74, -8], [.86, 4], [1, 5]]),
    pelo: curve([[0, -14], [.2, 14], [.38, 24], [.62, 20], [.86, 24], [1, 20]])
  };

  const HIP = v(0, 400), BRACE = 104, ARM = 372, FORE = 232, FLECHA = 575;
  const LIMB = 338, RISER = 104, BASE = .115; /* arco: palas de largo fijo que se curvan */

  function pala(kappa) {                     /* puntos de la pala superior; heading medido desde arriba hacia la cuerda */
    const N = 14, ds = LIMB / N, pts = [[4, -RISER]]; let a = BASE, x = 4, y = -RISER;
    for (let i = 0; i < N; i++) {
      const u = (i + .5) / N, c = kappa * (.55 + .9 * u) - (u > .86 ? .0085 : 0);  /* punta recurva */
      a += c * ds; x -= Math.sin(a) * ds; y -= Math.cos(a) * ds; pts.push([x, y]);
    }
    return pts;
  }
  /* curvatura en reposo: la punta queda sobre la cuerda recta */
  const solve = (f, lo, hi) => { for (let i = 0; i < 34; i++) { const m = (lo + hi) / 2; f(m) > 0 ? hi = m : lo = m; } return (lo + hi) / 2; };
  const tip = k => { const p = pala(k); return p[p.length - 1]; };
  const K0 = solve(k => -tip(k)[0] - BRACE, -.002, .006);
  const CUERDA = -tip(K0)[1];                /* media cuerda, largo constante */
  const curvaDe = pull => pull < .5 ? K0 : solve(k => { const q = tip(k); return CUERDA - Math.hypot(BRACE + pull + q[0], q[1]); }, K0, .0098);

  /* pieza de papel entre dos articulaciones: perfil = [avance, ancho arriba, ancho abajo] */
  function pieza(a, b, perfil) {
    const d = sub(b, a), L = len(d) || 1, u = mul(d, 1 / L), n = [u[1], -u[0]], A = [], B = [];
    for (const [t, w1, w2] of perfil) { const c = add(a, mul(d, t)); A.push(add(c, mul(n, w1))); B.unshift(add(c, mul(n, -w2))); }
    return A.concat(B);
  }
  const P = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
  const L = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');

  function pose(d, t, avance) {
    d = clamp(d);
    const s = t > 0;                                   /* ya soltó */
    const amort = (hz, dec) => s ? Math.exp(-t * dec) * Math.sin(t * hz * 6.2832) : 0;
    const sale = s ? 1 - Math.exp(-t * 15) : 0;        /* la mano se va hacia atrás */
    const o = {};
    const lean = (K.torso(d) + amort(1.5, 3.4) * -1.6) * RAD;
    const T = p => rotAt(p, HIP, lean);
    const SR = T(v(-108 + K.hombroD(d) - 9 * sale, 14)), SL = T(v(106 + K.hombroI(d), 12)), cuello = T(v(2, -6));

    /* cabeza */
    const ha = (K.cabeza(d) + (s ? 2.2 * sale : 0)) * RAD, hc = add(cuello, rot(v(14, -128), lean * .6 + ha * .55));
    const H = p => add(hc, rot(mul(p, 1.26), ha));

    /* brazo del arco: alza desde el hombro, codo apenas flexionado */
    const b = (K.brazo(d) + amort(2.1, 4) * 2.4 + (s ? 2.2 * (1 - Math.exp(-t * 3)) : 0)) * RAD;
    const puño = add(SL, rot(v(ARM * K.alcance(d) + amort(3, 6) * 9, 0), b));
    const ancla = H(v(30, 77));                        /* mano bajo la barbilla */
    const q = K.tension(d);
    /* eje de la flecha: del ancla al arco cuando ya hay tensión */
    const lib = b * .93 + (s ? 0 : 0);
    let ang = lib, C;
    for (let i = 0; i < 4; i++) { C = add(puño, rot(v(6, -46), ang)); const e = sub(C, ancla); ang = lerp(lib, Math.atan2(e[1], e[0]), q); }
    C = add(puño, rot(v(6, -46), ang));
    const maxPull = len(sub(C, ancla)) - BRACE;
    const pull = q * maxPull;
    o.nock0 = add(C, rot(v(-(BRACE + pull), 0), ang)); o.ang = ang; o.C = C;
    const caida = s ? (1 - Math.exp(-t * 5)) * 9 + amort(1.7, 3.2) * 7 : 0;  /* el arco cabecea al soltar */
    const bow = p => add(puño, rot(add(p, v(6, -46)), ang + caida * RAD));

    /* cuerda y palas */
    let kap, cuerda;
    if (!s) { kap = curvaDe(pull); cuerda = v(-(BRACE + pull), 0); }
    else {
      const k = avance == null ? 1 : clamp(avance / pull), tk = Math.max(0, t - .12);
      kap = lerp(curvaDe(pull), K0, k) + (k >= 1 ? Math.exp(-tk * 9) * Math.sin(tk * 6.2832 * 11) * .00055 : 0);
      cuerda = v(-(BRACE + pull * (1 - k)) - (k >= 1 ? Math.exp(-tk * 6) * Math.sin(tk * 6.2832 * 13) * 34 : 0), 0);
    }
    const sup = pala(kap), inf = sup.map(p => v(p[0], -p[1]));
    /* arco de una sola pieza: puño ancho, palas que adelgazan */
    const alma = inf.slice().reverse().concat([[13, RISER * .52], [2, 26], [2, -26], [13, -RISER * .52]], sup), M = alma.length;
    const W0 = i => { const k = Math.abs(i - (M - 1) / 2) / ((M - 1) / 2); return k < .1 ? 13 : k < .24 ? 21 : lerp(20, 5, (k - .24) / .76); };
    const A = [], B = [];
    alma.forEach((p, i) => { const e = sub(alma[Math.min(M - 1, i + 1)], alma[Math.max(0, i - 1)]), l = len(e), n = [e[1] / l, -e[0] / l], w = W0(i); A.push(add(p, mul(n, w))); B.unshift(add(p, mul(n, -w))); });
    o.arco = P(A.concat(B).map(bow));
    const e1 = sup[sup.length - 1], e2 = inf[inf.length - 1];
    o.cuerda = L([e1, cuerda, e2].map(bow));

    /* mano y brazo que tensan */
    let mano = o.nock0, fa = ang + K.codo(d) * RAD;
    if (s) { mano = add(mano, add(v(-118 * sale, 34 * sale), v(-6 * amort(2, 5), 0))); fa = ang + (K.codo(d) - 14 * sale) * RAD; }
    const eje = rot(v(-1, 0), fa), codo = add(mano, mul(eje, FORE)), muñeca = add(mano, mul(eje, 46));
    const lo = 1 - 1.7 * sale;
    o.brazoD = sale > .55 ? 'M0 0' : P(pieza(SR, codo, [[-.14, 30, 34 * lo], [.3, 44, 46 * lo], [1.0, 40, 34 * lo], [1.12, 14, 24 * lo]]));
    const an = (x, y) => add(mano, rot(v(x, y), fa));
    o.anteD = P([an(10, -26), an(20, 0), an(4, 26), an(-40, 34), an(-150, 44), an(-FORE - 8, 42), an(-FORE - 44, 4), an(-FORE - 26, -46), an(-120, -40), an(-44, -24), an(-20, -34)]);

    /* brazo del arco */
    const flex = (1 - K.alcance(d)) * 420 + 7, w = sub(puño, SL), wl = len(w), wn = [-w[1] / wl, w[0] / wl];
    const codoI = add(mix(SL, puño, .5), mul(wn, flex)), muñI = add(puño, mul(sub(codoI, puño), 46 / len(sub(codoI, puño))));
    const dA = sub(codoI, SL), nA = mul([dA[1], -dA[0]], 1 / len(dA)), dB = sub(puño, codoI), uB = mul(dB, 1 / len(dB)), nB = [uB[1], -uB[0]];
    const pB = (x, y) => add(puño, add(mul(uB, x), mul(nB, y))), pA = (t, y) => add(add(SL, mul(dA, t)), mul(nA, y));
    o.brazoI = P([pA(-.2, 30), pA(.2, 38), pA(.72, 32), pB(-172, 31), pB(-52, 21), pB(-52, -22), pB(-150, -36), pA(.86, -42), pA(.2, -46), pA(-.16, -22)]);
    o.manoI = P([[-42, 22], [-14, 34], [26, 30], [38, 4], [30, -30], [2, -40], [-28, -34], [-42, -22]].map(p => pB(p[0], p[1])));

    /* torso, cadera, piernas */
    const ab = SR, ar = SL, tr = p => T(p);
    const j = (o0, x, y) => add(o0, rot(v(x, y), lean));
    o.torso = P([j(ab, -44, 4), j(ab, -8, -40), tr(v(-34, -50)), tr(v(48, -50)), j(ar, 6, -40), j(ar, 40, -8), j(ar, 16, 96), tr(v(70, 389)), tr(v(-74, 355)), j(ab, -26, 92)]);
    o.cuello = P([tr(v(-36, -20)), H(v(-14, 32)), H(v(26, 48)), tr(v(44, -20))]);
    o.piernaI = P([[-78, 346], [6, 367], [-6, 486], [-104, 690], [-128, 850], [-250, 850], [-244, 822], [-206, 806], [-190, 660], [-120, 470]]);
    o.piernaD = P([[28, 372], [78, 384], [132, 480], [186, 660], [214, 806], [292, 826], [296, 850], [150, 850], [134, 700], [24, 496]]);

    /* cabeza: perfil, pelo, cola */
    o.cara = P([[-24, -52], [40, -60], [50, -30], [66, 8], [51, 16], [52, 36], [38, 64], [10, 64], [-22, 36], [-32, -6]].map(H));
    o.pelo = P([[-50, -74], [0, -98], [56, -84], [46, -46], [-2, -42], [-14, -4], [-28, 38], [-60, 16], [-72, -30]].map(H));
    const pe = (K.pelo(d) + amort(1.6, 2.6) * 26 + (s ? 5 * sale : 0)) * RAD, base = H(v(-62, -36)), giro = ha * .35 + pe;
    o.cola = P([[2, -24], [-56, -44], [-128, 10], [-168, 122], [-152, 186], [-94, 116], [-48, 66], [2, 28]].map(p => add(base, rot(p, giro))));
    o.nock = o.nock0;
    return o;
  }

  /* flecha-lápiz. Origen en la punta, eje hacia -x. flex(s) desplaza en y según la distancia a la punta */
  function flecha(flex, clavada) {
    const f = flex || (() => 0), LN = FLECHA, W = 6.5;
    const banda = (x0, x1, w0, w1, n) => { const A = [], B = []; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), w = lerp(w0, w1, i / n), y = f(-x); A.push([x, y - w]); B.unshift([x, y + w]); } return P(A.concat(B)); };
    const pl = (x0, x1, w, k) => { const y0 = f(-x0), y1 = f(-x1); return P([[x0, y0 + k * W], [x1, y1 + k * W], [x1 - 34, f(-x1 + 34) + k * w], [x0 - 20, f(-x0 + 20) + k * w]]); };
    return (clavada ? '' : banda(-16, 0, 5.4, .4, 1) + banda(-54, -21, 13.5, 6.6, 1)) + banda(-LN, -60, W, W, 16) + pl(-LN + 120, -LN + 26, 27, -1) + pl(-LN + 120, -LN + 26, 27, 1);
  }

  root.Arquera = { pose, flecha, curve, FLECHA, ORDEN: ['piernaI', 'piernaD', 'cola', 'torso', 'cuello', 'arco', 'cara', 'pelo', 'cuerda', 'brazoI', 'manoI', 'brazoD', 'anteD'], pieza, P, rot, add, clamp, lerp };
})(window);
