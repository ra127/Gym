/* Original exercise illustrations, drawn in code (no third-party images).
   Each exercise has a start pose and an end pose. A pose is a set of joint
   angles, so the two frames keep the same limb lengths and can be animated. */
(function () {
  const L = { torso: 52, neck: 8, head: 10, ua: 30, fa: 28, th: 42, sh: 40, ft: 13 };
  const C = {
    body: '#1e293b', far: '#94a3b8', skin: '#1e293b',
    mach: '#cbd5e1', machDark: '#64748b', move: '#0891b2', pad: '#475569', ground: '#e2e8f0'
  };
  const rad = (a) => (a * Math.PI) / 180;
  const add = (p, len, ang) => [p[0] + len * Math.cos(rad(ang)), p[1] + len * Math.sin(rad(ang))];
  const lerp = (a, b, t) => a + (b - a) * t;
  const f = (n) => Math.round(n * 10) / 10;

  // ---------- primitives ----------
  const line = (a, b, w, col, extra = '') =>
    `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const circ = (p, r, col, extra = '') => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${col}" ${extra}/>`;
  const rect = (x, y, w, h, col, rx = 3, extra = '') =>
    `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${col}" ${extra}/>`;
  const poly = (pts, col, w = 2) =>
    `<polyline points="${pts.map((p) => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  // a rounded bar rotated along a direction (pads, plates)
  const bar = (c, len, thick, ang, col) => {
    const a = add(c, -len / 2, ang), b = add(c, len / 2, ang);
    return line(a, b, thick, col);
  };
  const ground = () => line([10, 202], [230, 202], 3, C.ground);

  // weight stack; t = 0 rest, 1 lifted
  function stack(x, t, top = 40) {
    let s = '';
    s += line([x, top], [x, 200], 4, C.mach) + line([x + 34, top], [x + 34, 200], 4, C.mach);
    s += line([x - 4, top], [x + 38, top], 5, C.mach);
    s += line([x + 13, top + 4], [x + 13, 196], 1.2, C.machDark) + line([x + 21, top + 4], [x + 21, 196], 1.2, C.machDark);
    const lift = 18 * t;
    for (let i = 0; i < 9; i++) {
      const y = 192 - i * 7;
      const moving = i >= 5;
      s += rect(x + 4, y - (moving ? lift : 0), 26, 5.5, moving ? C.move : C.machDark, 1.5);
    }
    s += line([x + 17, top + 4], [x + 17, 192 - 8 * 7 - lift + 4], 1.5, C.machDark);
    return s;
  }
  const pulley = (p) => circ(p, 4.5, '#fff', `stroke="${C.machDark}" stroke-width="2"`);

  // ---------- side-view figure ----------
  function sideJoints(p) {
    const J = {};
    J.hip = p.hip;
    J.sh = add(p.hip, L.torso, p.T);
    J.neck = add(J.sh, L.neck, p.T + (p.headTilt || 0));
    J.head = add(J.sh, L.neck + L.head, p.T + (p.headTilt || 0));
    const ua = p.rel ? p.T + p.ua : p.ua;
    const fa = p.rel ? p.T + p.fa : p.fa;
    J.el = add(J.sh, L.ua, ua);
    J.hand = add(J.el, L.fa, fa);
    J.knee = add(p.hip, L.th, p.th);
    J.ank = add(J.knee, L.sh, p.sh);
    J.toe = add(J.ank, L.ft, p.ft);
    return J;
  }
  function drawSide(J) {
    const o = [-3, -2];
    const off = (q) => [q[0] + o[0], q[1] + o[1]];
    let s = '';
    // far limbs
    s += line(off(J.hip), off(J.knee), 14, C.far) + line(off(J.knee), off(J.ank), 10, C.far) + line(off(J.ank), off(J.toe), 6, C.far);
    s += line(off(J.sh), off(J.el), 9, C.far) + line(off(J.el), off(J.hand), 8, C.far) + circ(off(J.hand), 4.5, C.far);
    // torso + head
    s += line(J.hip, J.sh, 21, C.body) + line(J.sh, J.neck, 8, C.body) + circ(J.head, L.head, C.body);
    // near limbs
    s += line(J.hip, J.knee, 15, C.body) + line(J.knee, J.ank, 11, C.body) + line(J.ank, J.toe, 6, C.body);
    s += line(J.sh, J.el, 13, '#fff') + line(J.el, J.hand, 12, '#fff') + circ(J.hand, 6.5, '#fff');
    s += line(J.sh, J.el, 10, C.body) + line(J.el, J.hand, 9, C.body) + circ(J.hand, 5, C.body);
    // joints highlight
    s += circ(J.sh, 2, '#fff', 'opacity="0.5"');
    return s;
  }

  // ---------- front-view figure (seated) ----------
  function frontJoints(p) {
    const cx = 120, J = { cx };
    J.hipY = p.hipY || 140;
    J.shY = J.hipY - 50;
    J.head = [cx, J.shY - 20];
    const side = (dir) => {
      const shp = [cx + dir * 19, J.shY];
      const m = (a) => (dir > 0 ? a : 180 - a);
      const el = add(shp, L.ua * (p.uaS ?? 1), m(p.ua));
      const hand = add(el, L.fa * (p.faS ?? 1), m(p.fa));
      return { sh: shp, el, hand };
    };
    J.R = side(1); J.L = side(-1);
    return J;
  }
  function drawFront(J, back) {
    let s = '';
    const cx = J.cx, hy = J.hipY;
    // legs (seated, thighs toward viewer)
    for (const d of [-1, 1]) {
      const hip = [cx + d * 10, hy], knee = [cx + d * 15, hy + 14], ank = [cx + d * 16, hy + 52];
      s += line(hip, knee, 16, C.body) + line(knee, ank, 12, C.body) + line(ank, [ank[0] + d * 4, ank[1] + 3], 8, C.body);
    }
    // torso
    s += `<path d="M${cx - 21},${J.shY - 4} L${cx + 21},${J.shY - 4} L${cx + 14},${hy + 4} L${cx - 14},${hy + 4} Z" fill="${C.body}" stroke="${C.body}" stroke-width="8" stroke-linejoin="round"/>`;
    s += line([cx, J.shY - 2], [cx, J.shY - 10], 9, C.body) + circ(J.head, L.head, C.body);
    if (back) s += line([cx, J.shY + 4], [cx, hy - 4], 1.5, '#475569');
    for (const k of ['L', 'R']) {
      const a = J[k];
      s += line(a.sh, a.el, 13, '#fff') + line(a.el, a.hand, 12, '#fff') + circ(a.hand, 6.5, '#fff');
      s += line(a.sh, a.el, 10, C.body) + line(a.el, a.hand, 9, C.body) + circ(a.hand, 5, C.body);
    }
    return s;
  }

  // ---------- common machine parts ----------
  function seat(x1, x2, y, postX) {
    return rect(x1, y, x2 - x1, 8, C.pad, 4) + rect(postX - 4, y + 8, 8, 200 - y - 8, C.mach, 1) + line([postX - 22, 200], [postX + 22, 200], 5, C.mach);
  }
  function backrest(cx, cy, len, ang) { return bar([cx, cy], len, 10, ang, C.pad); }
  const grip = (p, ang = 90) => bar(p, 14, 5, ang, C.move);

  // ---------- exercises ----------
  const SEATED = { hip: [110, 130], T: -90, th: 0, sh: 90, ft: 0 };
  const E = {};

  E['chest-press'] = {
    view: 'side',
    start: { ...SEATED, ua: 165, fa: -8 },
    end: { ...SEATED, ua: 3, fa: 0 },
    back: (J, t) => stack(28, t) + seat(84, 132, 138, 108) + backrest(95, 104, 64, -90) +
      pulley([76, 72]) + pulley([45, 36]),
    front: (J) => poly([J.hand, [76, 72], [45, 36], [45, 136 - 18 * 0]], C.machDark, 1.5) + grip(J.hand)
  };

  E['shoulder-press'] = {
    view: 'side',
    start: { ...SEATED, ua: 80, fa: -76 },
    end: { ...SEATED, ua: -82, fa: -86 },
    back: (J, t) => stack(28, t, 20) + seat(84, 132, 138, 108) + backrest(95, 100, 74, -90) +
      line([140, 10], [140, 200], 5, C.mach) + line([126, 200], [154, 200], 5, C.mach),
    front: (J) => line(J.hand, [140, J.hand[1]], 5, C.move) + rect(135, J.hand[1] - 6, 10, 12, C.move, 2) + grip(J.hand)
  };

  E['pec-deck'] = {
    view: 'front',
    start: { ua: 0, fa: -90 },
    end: { ua: 180, fa: -90, uaS: 0.4 },
    back: (J, t) => rect(104, 20, 32, 125, C.mach, 4) + rect(96, 144, 48, 8, C.pad, 4) + rect(116, 152, 8, 48, C.mach, 1) +
      line([96, 200], [144, 200], 5, C.mach) + line([60, 22], [180, 22], 5, C.mach),
    front: (J) => {
      let s = '';
      for (const k of ['L', 'R']) {
        const a = J[k];
        s += line([a.el[0], 22], a.el, 3, C.machDark);
        s += bar([a.el[0], (a.el[1] + a.hand[1]) / 2], 38, 7, 90, C.move);
      }
      return s;
    }
  };

  E['lateral-raise'] = {
    view: 'front',
    start: { ua: 84, fa: 86 },
    end: { ua: -4, fa: -2 },
    back: (J) => rect(104, 30, 32, 115, C.mach, 4) + rect(96, 144, 48, 8, C.pad, 4) + rect(116, 152, 8, 48, C.mach, 1) +
      line([96, 200], [144, 200], 5, C.mach),
    front: (J) => {
      let s = '';
      for (const k of ['L', 'R']) {
        const a = J[k];
        const mid = [(a.sh[0] + a.el[0]) / 2, (a.sh[1] + a.el[1]) / 2];
        s += line(a.sh, a.el, 3, C.machDark);
        const ang = Math.atan2(a.el[1] - a.sh[1], a.el[0] - a.sh[0]) * 180 / Math.PI;
        s += bar(add(mid, 7, k === 'R' ? ang - 90 : ang + 90), 20, 7, ang, C.move);
      }
      return s;
    }
  };

  const STAND = { hip: [100, 118], T: -80, th: 92, sh: 90, ft: 0 };
  E['triceps-pushdown'] = {
    view: 'side',
    start: { ...STAND, ua: 96, fa: -40 },
    end: { ...STAND, ua: 96, fa: 82 },
    back: (J, t) => stack(176, t, 14) + pulley([172, 18]),
    front: (J) => line(J.hand, [168, 16], 1.5, C.machDark) + line(J.hand, add(J.hand, 8, 100), 4, C.move) + circ(J.hand, 3, C.move)
  };

  // ---- PULL ----
  const LAT = { hip: [100, 135], th: 0, sh: 90, ft: 0 };
  E['lat-pulldown'] = {
    view: 'side',
    start: { ...LAT, T: -95, ua: -80, fa: -82 },
    end: { ...LAT, T: -104, ua: 96, fa: -62 },
    back: (J, t) => stack(176, t, 8) + seat(76, 124, 143, 100) + line([150, 8], [196, 8], 5, C.mach) +
      line([150, 8], [150, 200], 4, C.mach) + line([150, 112], [142, 120], 4, C.mach) + pulley([108, 8]),
    front: (J) => line(J.hand, [108, 8], 1.5, C.machDark) + bar(J.hand, 26, 4.5, 0, C.move) + rect(126, 115, 30, 9, C.pad, 4)
  };

  E['seated-row'] = {
    view: 'side',
    start: { hip: [92, 135], T: -86, th: 0, sh: 90, ft: 0, ua: 2, fa: 0 },
    end: { hip: [92, 135], T: -88, th: 0, sh: 90, ft: 0, ua: 166, fa: -8 },
    back: (J, t) => stack(186, t) + seat(64, 116, 143, 88) + pulley([182, 82]) + pulley([203, 44]),
    front: (J) => bar([118, 98], 36, 10, -90, C.pad) + line([118, 116], [130, 160], 4, C.mach) + line([130, 160], [130, 200], 4, C.mach) +
      poly([J.hand, [182, 82], [203, 44]], C.machDark, 1.5) + grip(J.hand)
  };

  E['reverse-pec-deck'] = {
    view: 'front', backView: true,
    start: { ua: 170, fa: 175, uaS: 0.25, faS: 0.2 },
    end: { ua: -2, fa: 0 },
    back: (J) => rect(104, 20, 32, 125, C.mach, 4) + rect(96, 144, 48, 8, C.pad, 4) + rect(116, 152, 8, 48, C.mach, 1) +
      line([96, 200], [144, 200], 5, C.mach) + line([60, 22], [180, 22], 5, C.mach),
    front: (J) => {
      let s = '';
      for (const k of ['L', 'R']) { const a = J[k]; s += line([a.hand[0], 22], a.hand, 3, C.machDark) + grip(a.hand); }
      return s;
    }
  };

  E['biceps-curl'] = {
    view: 'side',
    start: { hip: [92, 140], T: -78, th: 0, sh: 90, ft: 0, ua: 42, fa: 28 },
    end: { hip: [92, 140], T: -78, th: 0, sh: 90, ft: 0, ua: 42, fa: -100 },
    back: (J, t) => stack(190, t) + seat(66, 116, 148, 90) + line([140, 130], [140, 200], 5, C.mach),
    front: (J) => {
      const pad = add(add(J.sh, 15, 42), 10, 132);
      return bar(pad, 40, 9, 42, C.pad) +
        line(J.el, J.hand, 3, C.machDark) + circ(J.el, 4, '#fff', `stroke="${C.machDark}" stroke-width="2"`) + grip(J.hand, 0);
    }
  };

  E['back-extension'] = {
    view: 'side',
    start: { hip: [120, 112], T: 72, th: 140, sh: 140, ft: 50, rel: true, ua: 160, fa: 15 },
    end: { hip: [120, 112], T: -40, th: 140, sh: 140, ft: 50, rel: true, ua: 160, fa: 15 },
    back: (J) => {
      const padC = add(J.hip, 11, 50);
      return line([62, 200], [92, 140], 5, C.mach) + line([140, 200], [128, 128], 5, C.mach) + line([40, 200], [160, 200], 5, C.mach) +
        line([58, 186], [128, 128], 5, C.mach) + bar(padC, 30, 11, -40, C.pad) + circ(add(J.ank, 8, 50), 6, C.pad);
    },
    front: () => ''
  };

  // ---- LEGS ----
  const LP = { hip: [80, 140], T: -122, rel: true, ua: 205, fa: 160 };
  E['leg-press'] = {
    view: 'side',
    start: { ...LP, th: -52, sh: 24, ft: -78 },
    end: { ...LP, th: -16, sh: -6, ft: -84 },
    back: (J, t) => backrest(54, 112, 62, -122) + rect(46, 140, 70, 8, C.pad, 4) + line([60, 148], [60, 200], 6, C.mach) +
      line([40, 200], [220, 200], 5, C.mach) + line([110, 158], [222, 158], 4, C.mach) + line([214, 158], [214, 200], 5, C.mach),
    front: (J) => {
      const x = J.ank[0] + 6;
      return rect(x, J.ank[1] - 26, 7, 42, C.move, 2) + line([x + 4, J.ank[1] + 8], [x + 14, 158], 4, C.move);
    }
  };

  const SC = { hip: [100, 135], th: 0, ft: 0 };
  E['leg-curl'] = {
    view: 'side',
    start: { ...SC, T: -100, sh: 6, ft: -84, ua: 70, fa: 10 },
    end: { ...SC, T: -100, sh: 96, ft: 6, ua: 70, fa: 10 },
    back: (J, t) => stack(190, t) + seat(72, 132, 143, 100) + backrest(86, 104, 66, -100),
    front: (J) => {
      const r = add(J.ank, 10, (J._sh || 0) + 90);
      return rect(118, 115, 34, 9, C.pad, 4) + line([142, 135], r, 4, C.move) + circ([142, 135], 4, '#fff', `stroke="${C.machDark}" stroke-width="2"`) + circ(r, 7, C.move);
    }
  };

  E['leg-extension'] = {
    view: 'side',
    start: { ...SC, T: -95, sh: 95, ft: 5, ua: 75, fa: 10 },
    end: { ...SC, T: -95, sh: -4, ft: -94, ua: 75, fa: 10 },
    back: (J, t) => stack(190, t) + seat(72, 132, 143, 100) + backrest(88, 102, 66, -95),
    front: (J) => {
      const r = add(J.ank, 10, (J._sh || 0) - 90);
      return line([142, 135], r, 4, C.move) + circ([142, 135], 4, '#fff', `stroke="${C.machDark}" stroke-width="2"`) + circ(r, 7, C.move);
    }
  };

  E['calf-press'] = {
    view: 'side',
    start: { ...LP, th: -16, sh: -6, ft: -112 },
    end: { ...LP, th: -16, sh: -6, ft: -58 },
    back: E['leg-press'].back,
    front: (J) => {
      const x = J.toe[0] + 3;
      return rect(x, J.ank[1] - 30, 7, 42, C.move, 2) + line([x + 4, J.ank[1] + 6], [x + 14, 158], 4, C.move);
    }
  };

  E['ab-crunch'] = {
    view: 'side',
    start: { hip: [100, 135], T: -95, th: 0, sh: 90, ft: 0, rel: true, ua: 125, fa: -20 },
    end: { hip: [100, 135], T: -52, th: 0, sh: 90, ft: 0, rel: true, ua: 125, fa: -20 },
    back: (J, t) => stack(186, t) + seat(72, 132, 143, 100) + bar(add(J.hip, 30, J._T + 180 + 0) , 1, 1, 0, 'none') +
      backrest(85, 100, 60, -95),
    front: (J) => {
      const pad = add(add(J.hip, 38, J._T), 16, J._T + 90);
      return line(add(J.hip, 4, J._T + 90), pad, 3, C.machDark) + bar(pad, 22, 9, J._T, C.move);
    }
  };


  // ---------- working-muscle highlights on the figure ----------
  const HCOL = { p: '#ef4444', s: '#fb923c' };
  const pt = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const angOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  const norm = (d) => ((d + 540) % 360) - 180;
  function seg(a, b, k1, k2, offAng, off, w, col) {
    return line(add(pt(a, b, k1), off, offAng), add(pt(a, b, k2), off, offAng), w, col, 'opacity="0.95"');
  }
  function sideHL(J, p, keys, col) {
    let s = '';
    const T = p.T, ua = angOf(J.sh, J.el), fa = angOf(J.el, J.hand);
    const d = norm(fa - ua), sign = d > 1 ? 1 : -1;
    const th = angOf(J.hip, J.knee), sh = angOf(J.knee, J.ank);
    const has = (...k) => k.some((x) => keys.includes(x));
    if (has('chest')) s += seg(J.hip, J.sh, 0.6, 0.9, T + 90, 5, 9, col);
    if (has('abs', 'obliques')) s += seg(J.hip, J.sh, 0.12, 0.52, T + 90, 5, 8, col);
    if (has('lats')) s += seg(J.hip, J.sh, 0.4, 0.85, T - 90, 5, 9, col);
    if (has('midBack', 'traps')) s += seg(J.hip, J.sh, 0.72, 0.98, T - 90, 4.5, 8, col);
    if (has('lowerBack')) s += seg(J.hip, J.sh, 0.08, 0.42, T - 90, 5, 8, col);
    if (has('glutes')) s += circ(add(J.hip, 5, T - 90), 7, col, 'opacity="0.95"');
    if (has('frontDelt', 'sideDelt', 'rearDelt')) s += circ(J.sh, 6.5, col, 'opacity="0.95"');
    if (has('biceps')) s += seg(J.sh, J.el, 0.25, 0.8, ua + 90 * sign, 2.5, 6, col);
    if (has('triceps')) s += seg(J.sh, J.el, 0.25, 0.85, ua - 90 * sign, 2.5, 6, col);
    if (has('forearms')) s += seg(J.el, J.hand, 0.15, 0.7, fa, 0, 5, col);
    if (has('quads')) s += seg(J.hip, J.knee, 0.15, 0.85, th - 90, 3.5, 8, col);
    if (has('hamstrings')) s += seg(J.hip, J.knee, 0.2, 0.85, th + 90, 3.5, 8, col);
    if (has('calves')) s += seg(J.knee, J.ank, 0.12, 0.6, sh + 90, 3, 7, col);
    return s;
  }
  function frontHL(J, keys, col, back) {
    let s = '';
    const has = (...k) => k.some((x) => keys.includes(x));
    const cx = J.cx, y = J.shY;
    for (const d of [-1, 1]) {
      if (!back && has('chest')) s += `<ellipse cx="${cx + d * 9}" cy="${y + 9}" rx="8" ry="6" fill="${col}"/>`;
      if (back && has('midBack', 'traps')) s += `<ellipse cx="${cx + d * 8}" cy="${y + 8}" rx="6" ry="9" fill="${col}"/>`;
      if (has('frontDelt', 'sideDelt', 'rearDelt')) s += circ([cx + d * 19, y], 7, col);
    }
    for (const k of ['L', 'R']) {
      const a = J[k];
      if (has('triceps', 'biceps')) s += line(pt(a.sh, a.el, 0.25), pt(a.sh, a.el, 0.85), 6, col);
    }
    return s;
  }

  // ---------- render ----------
  function interp(a, b, t) {
    const o = {};
    for (const k of Object.keys(a)) {
      if (Array.isArray(a[k])) o[k] = [lerp(a[k][0], b[k][0], t), lerp(a[k][1], b[k][1], t)];
      else if (typeof a[k] === 'number') o[k] = lerp(a[k], b[k] ?? a[k], t);
      else o[k] = a[k];
    }
    for (const k of Object.keys(b)) if (!(k in o)) o[k] = b[k];
    return o;
  }

  function render(id, t, hl) {
    const ex = E[id];
    if (!ex) return '';
    const p = interp(ex.start, ex.end, t);
    let J, fig;
    if (ex.view === 'front') { J = frontJoints(p); fig = drawFront(J, ex.backView); }
    else { J = sideJoints(p); J._sh = p.sh; J._T = p.T; fig = drawSide(J); }
    let h = '';
    if (hl) {
      for (const lv of ['s', 'p']) {
        const keys = hl[lv] || [];
        if (!keys.length) continue;
        h += ex.view === 'front' ? frontHL(J, keys, HCOL[lv], ex.backView) : sideHL(J, p, keys, HCOL[lv]);
      }
    }
    return ground() + ex.back(J, t) + fig + h + ex.front(J, t);
  }

  function svg(id, t, label, hl) {
    return `<svg viewBox="0 0 240 210" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${render(id, t, hl)}</svg>`;
  }

  window.GymFigures = { render, svg, has: (id) => !!E[id] };
})();
