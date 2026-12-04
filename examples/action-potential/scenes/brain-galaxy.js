/* scenes/brain-galaxy.js: THE BRAIN AS A GALAXY.
   Verse 1, lines 9-10 (shot 42.92-46.40):
     9  "Eighty-six billion neurons wired in the dark,"            a brain-shaped galaxy switches on, star by star; on
                                                                    "wired" faint filaments link the stars (the wiring)
     10 "every thought you ever had started out as a spark,"      small gold sparks flicker across it (thoughts); ON
                                                                    "spark" one star ignites in the frontal lobe and its
                                                                    light runs out along the wiring: a thought spreading
     (11 "dendrites catch..." starts under the shot's last 0.7 s: the view leans in toward the spark.)
   The setting IS the subject: the night sky is the brain. Gyri are star streams, sulci the dark lanes between them, the
   cerebellum's folia fine arcs of stars. Each star is a neuron (86 billion, Azevedo 2009: shown as countless, no numeral).
   Light: the bulge breathes with b.hit; a wave of firing crosses the galaxy on every beat. Nothing is drawn under the
   lyric zone (bottom left) but dim halo stars. No text. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2, GOLD = AP.SIGNAL;
  const onFrame = (s) => Math.round(s * 24) / 24;

  /* ---------------------------------------------------------------- the brain's outline (lateral view, front left),
     design units around the brain's centre; a closed Catmull-Rom spline through these points */
  const CEREBRUM = [[-390, -10], [-382, -85], [-340, -165], [-262, -222], [-150, -255], [-25, -265], [100, -255], [215, -222],
    [305, -165], [358, -100], [390, -30], [394, 28], [374, 76], [338, 104], [290, 114], [205, 128], [110, 150], [10, 165], [-90, 160],
    [-170, 140], [-228, 112], [-258, 84], [-266, 62], [-256, 42], [-300, 44], [-348, 34], [-380, 18]];
  const CB = { x: 292, y: 152, rx: 108, ry: 56, a: -0.12 };          // the cerebellum, tucked under the occipital lobe
  const STEM = [[160, 126], [222, 120], [240, 210], [236, 300], [200, 318], [182, 222]];   // the brainstem
  function spline(pts, per) {
    const out = [], n = pts.length;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      for (let k = 0; k < per; k++) {
        const u = k / per, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map((j) => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
      }
    }
    return out;
  }
  const inside = (poly, x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const noise2 = (x, y, seed) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const h = (a, b2) => K.hash(a * 7919 + b2 * 104729, seed) * 2 - 1;
    return K.lerp(K.lerp(h(ix, iy), h(ix + 1, iy), u), K.lerp(h(ix, iy + 1), h(ix + 1, iy + 1), u), v);
  };

  /* ---------------------------------------------------------------- the galaxy, built once (a constant of the film) */
  let G = null;
  function build(b) {
    const cer = spline(CEREBRUM, 10), stem = spline(STEM, 8);
    const cb = [];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU, ca = Math.cos(CB.a), sa = Math.sin(CB.a);
      const ex = CB.rx * Math.cos(a), ey = CB.ry * Math.sin(a);
      cb.push([CB.x + ex * ca - ey * sa, CB.y + ex * sa + ey * ca]);
    }
    const r = K.rng(8601), stars = [];
    const COLS = ['#ffe3f1', '#ffb3d1', '#ffd0e4', '#8ff0ff', '#ffb27a', '#ffffff'];
    const pickCol = (h) => (h < 0.42 ? COLS[0] : h < 0.62 ? COLS[1] : h < 0.74 ? COLS[2] : h < 0.86 ? COLS[3] : h < 0.95 ? COLS[4] : COLS[5]);
    // ---- the cortex as a glowing texture, made once: gyri (ridges) and sulci (dark lanes) from a warped fold pattern
    const TX = { x: -440, y: -300, w: 880, h: 640, k: 0.5 };            // design area covered; texture is half size
    const tw = Math.round(TX.w * TX.k), th = Math.round(TX.h * TX.k);
    const mk = document.createElement('canvas'); mk.width = tw; mk.height = th;
    const mc = mk.getContext('2d', { willReadFrequently: true });
    mc.setTransform(TX.k, 0, 0, TX.k, -TX.x * TX.k, -TX.y * TX.k);
    mc.filter = 'blur(2.2px)';
    const fillPoly = (pts, col) => { mc.fillStyle = col; pathOf(mc, pts); mc.fill(); };
    mc.globalCompositeOperation = 'lighter';
    fillPoly(cer, '#ff0000'); fillPoly(cb, '#00ff00'); fillPoly(stem, '#0000ff');
    const M = mc.getImageData(0, 0, tw, th).data;                        // read once, at build time only
    const maskAt = (x, y) => {
      const px = Math.round((x - TX.x) * TX.k), py = Math.round((y - TX.y) * TX.k);
      if (px < 0 || py < 0 || px >= tw || py >= th) return [0, 0, 0];
      const o = (py * tw + px) * 4;
      return [M[o] / 255, M[o + 1] / 255, M[o + 2] / 255];
    };
    // the lateral (Sylvian) fissure and the central sulcus, as polylines
    const bez = (P0, P1, P2, n) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([(1 - u) * (1 - u) * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) * (1 - u) * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]]); } return o; };
    const SYL = bez([-258, 46], [-90, 42], [100, -42], 28), CEN = bez([48, -262], [-10, -120], [-62, 8], 22);
    const dSeg = (pl, x, y) => {
      let m = 1e9;
      for (let i = 1; i < pl.length; i++) {
        const [ax, ay] = pl[i - 1], [bx, by] = pl[i], dx = bx - ax, dy = by - ay;
        const u = K.clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
        m = Math.min(m, Math.hypot(x - ax - u * dx, y - ay - u * dy));
      }
      return m;
    };
    const sylY = (x) => {                                               // the fissure's height at x (linear between samples)
      if (x <= SYL[0][0]) return SYL[0][1];
      for (let i = 1; i < SYL.length; i++) if (x <= SYL[i][0]) { const u = (x - SYL[i - 1][0]) / (SYL[i][0] - SYL[i - 1][0]); return K.lerp(SYL[i - 1][1], SYL[i][1], u); }
      return SYL[SYL.length - 1][1];
    };
    // a labyrinth: the sum of plane waves of one wavelength in random directions; its zero lines meander like sulci
    const waves = (seed, n, lam, th0, spread) => {
      const rw = K.rng(seed), out = [];
      for (let i = 0; i < n; i++) { const th = th0 + (rw() - 0.5) * spread, k = TAU / (lam * (0.9 + 0.2 * rw())); out.push([k * Math.cos(th), k * Math.sin(th), rw() * TAU]); }
      return out;
    };
    const WV_C = waves(311, 16, 64, 0, TAU), WV_T = waves(523, 10, 52, Math.PI / 2, 0.9);
    const field = (wv, x, y) => { let v = 0; for (const [kx, ky, ph] of wv) v += Math.cos(kx * x + ky * y + ph); return v / Math.sqrt(wv.length / 2); };
    // the fold value (1 in a gyrus's middle, 0 down in a sulcus) at a point of the cortex
    const fold = (x, y, m) => {
      if (m[1] > 0.5) {                                                 // cerebellum: fine parallel folia
        const dx = (x - CB.x) / CB.rx, dy = (y - CB.y) / CB.ry;
        return 0.5 + 0.5 * Math.cos(Math.hypot(dx * 0.9, dy + 1.7) * 34 + 0.7 * noise2(x / 26, y / 26, 4));
      }
      if (m[2] > 0.5 && m[0] < 0.5) return 0.55;                       // brainstem: smooth
      const below = K.smooth(K.seg(y - sylY(x), 4, 30)) * K.smooth(K.seg(x, 330, 230));   // the temporal lobe: gyri run lengthwise
      const n = K.lerp(field(WV_C, x, y), field(WV_T, x, y), below);
      let v = K.smooth(K.clamp(Math.abs(n) / 0.55));
      const sy = K.smooth(K.seg(dSeg(SYL, x, y), 15, 3)), cs = K.smooth(K.seg(dSeg(CEN, x, y), 8, 2));
      return v * (1 - Math.max(sy, 0.9 * cs));
    };
    const tex = document.createElement('canvas'); tex.width = tw; tex.height = th;
    const tc = tex.getContext('2d', { willReadFrequently: true });
    const img = tc.createImageData(tw, th), D = img.data;
    const CREST = K.hex('#ff9ee0'), MID = K.hex('#b8389c'), LANE = K.hex('#2a0840');
    for (let py = 0; py < th; py++) for (let px = 0; px < tw; px++) {
      const o = (py * tw + px) * 4, m = [M[o] / 255, M[o + 1] / 255, M[o + 2] / 255];
      const cover = Math.min(1, m[0] + m[1] + m[2]);
      if (cover < 0.01) continue;
      const x = TX.x + px / TX.k, y = TX.y + py / TX.k;
      const v = fold(x, y, m);
      const lit = K.clamp(0.72 + 0.5 * (-(x * 0.5 + y) / 520) + 0.1);   // light from the top front
      const rim = cover < 0.98 && y < 70 ? (1 - cover) * 2.2 : 0;        // a bright lip on the upper edge
      const c = v < 0.5 ? LANE.map((q, i) => q + (MID[i] - q) * (v / 0.5)) : MID.map((q, i) => q + (CREST[i] - q) * ((v - 0.5) / 0.5));
      D[o] = Math.min(255, c[0] * lit + 255 * rim * 0.5); D[o + 1] = Math.min(255, c[1] * lit + 170 * rim * 0.5); D[o + 2] = Math.min(255, c[2] * lit + 220 * rim * 0.5);
      D[o + 3] = Math.round(255 * cover * K.clamp(0.07 + (m[1] > 0.5 ? 0.12 : 0) + 0.36 * Math.pow(v, 2.2) + rim * 0.8));
    }
    tc.putImageData(img, 0, 0);
    // ---- the stars (neurons): crowded on the gyri's crests, fewer in the lanes
    let tries = 0;
    while (stars.length < 2300 && tries++ < 120000) {
      const x = -400 + 800 * r(), y = -280 + 610 * r();
      const m = maskAt(x, y);
      const cover = m[0] + m[1] + m[2];
      if (cover < 0.6) continue;
      const zone = m[1] > 0.5 ? 2 : m[0] > 0.5 ? 1 : 3;
      const v = fold(x, y, m);
      const p = zone === 3 ? 0.1 : Math.pow(v, 6) * 0.95 + 0.03;
      if (r() > p) continue;
      const h = r();
      stars.push({ x, y, zone, size: 0.6 + 1.9 * Math.pow(r(), 2.6), col: pickCol(h), ph: r() * TAU, tw: 0.8 + 2.6 * r(),
        base: (zone === 3 ? 0.4 : 0.6) + 0.4 * r() });
    }
    // halo stars around the brain (the galaxy's halo): sparse, dim, outside the outline
    const halo = [];
    for (let i = 0; i < 260; i++) {
      const a = r() * TAU, rad = 1.05 + 0.55 * Math.pow(r(), 1.6);
      const x = Math.cos(a) * 395 * rad, y = Math.sin(a) * 270 * rad - 30;
      if (inside(cer, x, y) || inside(cb, x, y)) continue;
      halo.push({ x, y, size: 0.5 + 1.2 * r(), col: pickCol(r()), ph: r() * TAU, base: 0.25 + 0.35 * r() });
    }
    // the wiring: hubs (the brighter stars) linked to their two nearest hubs
    const hubs = stars.map((s, i) => i).filter((i) => stars[i].zone !== 3 && stars[i].size > 1.0).slice(0, 320);
    const edges = [], key = new Set(), adj = hubs.map(() => []);
    hubs.forEach((i, a) => {
      const d = hubs.map((j, z) => ({ z, d: Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y) }))
        .filter((o) => o.z !== a && o.d < 110).sort((p, q) => p.d - q.d).slice(0, 3);
      for (const o of d) {
        const k2 = Math.min(a, o.z) + ':' + Math.max(a, o.z);
        if (key.has(k2)) continue;
        key.add(k2);
        edges.push({ a, z: o.z, d: o.d });
        adj[a].push({ z: o.z, d: o.d, e: edges.length - 1 }); adj[o.z].push({ z: a, d: o.d, e: edges.length - 1 });
      }
    });
    const hp = hubs.map((i) => stars[i]);
    // the spark: the hub nearest a point high in the frontal lobe; then the light's arrival time at every hub (Dijkstra)
    let sp = 0, best = 1e9;
    hp.forEach((s, a) => { const d = Math.hypot(s.x + 170, s.y + 120); if (d < best) { best = d; sp = a; } });
    const dist = hp.map(() => Infinity); dist[sp] = 0;
    const done = hp.map(() => false);
    for (let it = 0; it < hp.length; it++) {
      let u = -1;
      for (let a = 0; a < hp.length; a++) if (!done[a] && (u < 0 || dist[a] < dist[u])) u = a;
      if (u < 0 || dist[u] === Infinity) break;
      done[u] = true;
      for (const o of adj[u]) if (dist[u] + o.d < dist[o.z]) dist[o.z] = dist[u] + o.d;
    }
    // the beats of the shot (waves of firing) and the eighth notes of "every thought" (small sparks)
    const t0 = 42.9, t1 = 46.5;
    const beats = b.beatsIn(t0 - 0.9, t1);
    return {
      cer, cb, stem, stars, halo, hubs: hp, edges, dist, sp, tex, TX,
      beats,
      on: onFrame(b.cue(9, 'neurons')),
      wired: onFrame(b.cue(9, 'wired')),
      thought: onFrame(b.cue(10, 'thought')),
      spark: onFrame(b.cue(10, 'spark')),
      dend: onFrame(b.cue(11, 'dendrites')),
    };
  }

  const pathOf = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };

  /* the brightness a beat's wave of firing adds to a star at (x, y): a ring sweeping out from the beat's origin */
  function waveAt(g, t, x, y) {
    let v = 0;
    for (let k = g.beats.length - 1; k >= 0; k--) {
      const bt = g.beats[k], age = t - bt;
      if (age < 0) continue;
      if (age > 1.1) break;
      const ox = -300 + 600 * K.hash(k, 41), oy = -200 + 300 * K.hash(k, 43);
      const front = age * 620, d = Math.hypot(x - ox, y - oy);
      v = Math.max(v, Math.exp(-Math.pow((d - front) / 38, 2)) * (1 - age / 1.1));
    }
    return v;
  }

  AP.scenes['brain-galaxy'] = {
    draw(ctx, b) {
      const g = G || (G = build(b)), t = b.t, pal = b.pal;
      // ---------------------------------------------------------- the sky: plum night, two far nebulae, far stars (0.2x)
      K.sky(ctx, pal);
      // deepen the night around the galaxy so it glows; far nebulae in the palette's warm and cool, drifting at 0.2x
      ctx.fillStyle = K.rad(ctx, 700, 280, 120, 900, [[0, 'rgba(14,2,24,0)'], [0.55, 'rgba(14,2,24,0.35)'], [1, 'rgba(8,0,16,0.75)']]);
      ctx.fillRect(0, 0, W, H);
      K.glow(ctx, 170 + 10 * Math.sin(t * 0.2), 130, 360, '#ff4fa8', 0.2 + 0.06 * b.hit);
      K.glow(ctx, 1190, 110 + 8 * Math.cos(t * 0.17), 340, '#2fd2c4', 0.2);
      K.glow(ctx, 1150 + 6 * Math.sin(t * 0.13), 520, 260, '#7a5cff', 0.14);
      K.glow(ctx, 90, 470, 240, '#ff8a3d', 0.1);
      K.field(ctx, { seed: 92, n: 120, t, vx: -3, vy: 1, col: '#ffe3f1', alpha: 0.5, size: [0.4, 1.3], wobble: 2 });

      // ---------------------------------------------------------- the galaxy's frame: drift, a slow turn, breathing
      const barP = b.T.bar_period;
      const sparkAge = t - g.spark;
      const lean = K.ease.inOut(K.seg(t, g.spark - 0.05, g.spark + 0.85));        // lean in toward the spark
      const s0 = 0.97 * (1 + 0.012 * Math.sin(TAU * t / (2 * barP))) * (1 + 0.11 * lean);
      const rot = 0.022 * Math.sin(t * 0.23) - 0.01;
      const cx0 = 690 + 12 * Math.sin(t * 0.31), cy0 = 282 + 6 * Math.cos(t * 0.27);
      const spS = g.hubs[g.sp];
      // keep the spark's screen point fixed while leaning in (zoom about it)
      const cx = cx0 - (spS.x * 0.97 * 0.11 * lean), cy = cy0 - (spS.y * 0.97 * 0.11 * lean);
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s0, s0);

      // switch-on: from "neurons" the stars light in a sweep from the front of the brain to the back (some are on already)
      const onAt = (x) => g.on - 0.25 + (x + 400) / 800 * 0.85;
      const onF = (x, h) => (h < 0.3 ? 1 : K.smooth(K.seg(t, onAt(x), onAt(x) + 0.35)));
      const wired = K.smooth(K.seg(t, g.wired - 0.1, g.wired + 0.6));

      // ---------------------------------------------------------- the nebula body (the brain's matter, glowing faintly)
      const body = 0.6 + 0.4 * K.smooth(K.seg(t, g.on - 0.3, g.on + 0.8));
      // a soft magenta haze behind the cortex (the galaxy's disc), then the cortex itself, its folds lit from the front
      ctx.save();
      ctx.shadowColor = 'rgba(255,90,200,0.55)'; ctx.shadowBlur = 60;
      pathOf(ctx, g.cer);
      ctx.fillStyle = K.rgba('#3c0f58', 0.5 * body); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = body * (0.9 + 0.1 * b.hit);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(g.tex, g.TX.x, g.TX.y, g.TX.w, g.TX.h);
      ctx.restore();
      ctx.save();
      ctx.beginPath(); g.cer.slice(2, Math.round(g.cer.length * 0.5)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.shadowColor = '#ff7ad0'; ctx.shadowBlur = 18; ctx.lineCap = 'round';
      ctx.strokeStyle = K.rgba('#ffc8e8', (0.3 + 0.25 * b.hit) * body); ctx.lineWidth = 2.5; ctx.stroke();
      ctx.restore();
      // the bulge: a warm core glow that breathes with the drums
      K.glow(ctx, -30, -50, 300 + 40 * b.hit, '#ff7ad0', (0.18 + 0.16 * b.hit) * body);

      // ---------------------------------------------------------- the wiring (faint filaments), and activity on it
      if (wired > 0.01) {
        ctx.save();
        ctx.lineWidth = 1.1; ctx.strokeStyle = K.rgba('#ffb3d1', 0.16 * wired);
        ctx.beginPath();
        for (const e of g.edges) {
          const A = g.hubs[e.a], Z = g.hubs[e.z];
          // each filament draws itself out from one end as the wiring appears
          const u = K.clamp(wired * 1.6 - K.hash(e.a * 31 + e.z, 5) * 0.6);
          if (u <= 0) continue;
          ctx.moveTo(A.x, A.y); ctx.lineTo(K.lerp(A.x, Z.x, u), K.lerp(A.y, Z.y, u));
        }
        ctx.stroke();
        ctx.restore();
      }

      // ---------------------------------------------------------- the spark's thought: light runs out along the wiring
      const V = 760;   // px per second along the filaments
      if (sparkAge >= 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.lineCap = 'round';
        for (const e of g.edges) {
          const da = g.dist[e.a], dz = g.dist[e.z];
          if (!isFinite(da) || !isFinite(dz)) continue;
          const near = Math.min(da, dz), far = Math.max(da, dz);
          const reach = sparkAge * V;
          if (reach <= near) continue;
          const A = da <= dz ? g.hubs[e.a] : g.hubs[e.z], Z = da <= dz ? g.hubs[e.z] : g.hubs[e.a];
          const u = K.clamp((reach - near) / Math.max(1, far - near));
          const fade = Math.exp(-Math.max(0, sparkAge - near / V) / 1.4);
          ctx.strokeStyle = K.rgba(GOLD, 0.25 + 0.6 * fade); ctx.lineWidth = 1.5 + 2.2 * fade;
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(K.lerp(A.x, Z.x, u), K.lerp(A.y, Z.y, u)); ctx.stroke();
          if (u < 1) K.dot(ctx, K.lerp(A.x, Z.x, u), K.lerp(A.y, Z.y, u), 7, '#fff1b0', 0.9);
        }
        ctx.restore();
      }

      // ---------------------------------------------------------- the stars (neurons)
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const thinking = t >= g.thought - 0.1 && t < g.spark + 0.05;
      for (let i = 0; i < g.stars.length; i++) {
        const s = g.stars[i];
        const on = onF(s.x, K.hash(i, 61));
        if (on <= 0.01) continue;
        const tw = 0.62 + 0.38 * Math.sin(t * s.tw + s.ph);
        const wv = waveAt(g, t, s.x, s.y);
        let a = s.base * tw * on + 0.55 * wv;
        let r = s.size * (1.9 + 1.3 * wv);
        K.dot(ctx, s.x, s.y, r, wv > 0.5 ? '#ffffff' : s.col, Math.min(1, a));
      }
      for (let i = 0; i < g.halo.length; i++) {
        const s = g.halo[i];
        K.dot(ctx, s.x, s.y, s.size * 1.8, s.col, s.base * (0.6 + 0.4 * Math.sin(t * 1.7 + s.ph)) * (0.5 + 0.5 * body));
      }
      ctx.restore();
      // hubs on the spreading thought turn gold as the light reaches them
      if (sparkAge >= 0) {
        for (let a = 0; a < g.hubs.length; a++) {
          const d = g.dist[a];
          if (!isFinite(d) || sparkAge * V < d) continue;
          const age = sparkAge - d / V, f = Math.exp(-age / 1.2);
          K.dot(ctx, g.hubs[a].x, g.hubs[a].y, 5 + 9 * f, GOLD, 0.55 + 0.45 * f);
        }
      }

      // ---------------------------------------------------------- "every thought you ever had": small sparks on the eighths
      if (thinking) {
        const step = b.T.beat_period / 2;
        const k0 = Math.floor((t - g.thought) / step);
        for (let k = Math.max(0, k0 - 3); k <= k0; k++) {
          const st = g.thought + k * step, age = t - st;
          if (age < 0 || st > g.spark - 0.05) continue;
          const hi = Math.floor(K.hash(k, 77) * g.hubs.length), h = g.hubs[hi];
          const f = Math.exp(-age / 0.16);
          K.dot(ctx, h.x, h.y, 10 + 16 * f, GOLD, 0.95 * f);
          K.dot(ctx, h.x, h.y, 4, '#ffffff', f);
        }
      }

      // ---------------------------------------------------------- THE spark: one star ignites (on the sung word)
      const sp = g.hubs[g.sp];
      const pre = K.smooth(K.seg(t, g.spark - 0.35, g.spark));                        // it gathers just before
      if (pre > 0.01 && sparkAge < 0) K.dot(ctx, sp.x, sp.y, 6 + 10 * pre, GOLD, 0.5 + 0.5 * pre);
      if (sparkAge >= 0) {
        const f = Math.exp(-sparkAge / 0.5);
        K.glow(ctx, sp.x, sp.y, 90 + 220 * (1 - Math.exp(-sparkAge / 0.25)), GOLD, 0.55 + 0.4 * f);
        K.glow(ctx, sp.x, sp.y, 46, '#fff6d6', 0.9);
        // a four-point sparkle, slowly turning
        ctx.save();
        ctx.translate(sp.x, sp.y); ctx.rotate(0.3 * sparkAge + 0.2);
        ctx.globalCompositeOperation = 'screen';
        const L = 60 + 120 * f;
        for (let q = 0; q < 4; q++) {
          ctx.rotate(Math.PI / 2);
          ctx.fillStyle = K.lin(ctx, 0, 0, L, 0, [[0, 'rgba(255,246,214,0.95)'], [1, 'rgba(255,211,77,0)']]);
          ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(L, 0); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        // two shock rings
        for (let q = 0; q < 2; q++) {
          const a2 = K.clamp(sparkAge / 0.7 - q * 0.35);
          if (a2 <= 0 || a2 >= 1) continue;
          ctx.strokeStyle = K.rgba(GOLD, 0.85 * (1 - a2)); ctx.lineWidth = 4 - 2 * a2;
          ctx.beginPath(); ctx.arc(sp.x, sp.y, 14 + 150 * K.ease.out(a2), 0, TAU); ctx.stroke();
        }
        K.dot(ctx, sp.x, sp.y, 12, '#ffffff', 1);
      }
      ctx.restore();

      // ---------------------------------------------------------- near dust (1x), above the lyric zone only
      K.field(ctx, { seed: 17, n: 26, t, x0: 0, y0: 0, w: W, h: 440, vx: 14, vy: -6, col: '#ffd0e4', alpha: 0.5, size: [1, 2.4], wobble: 10 });
      K.vignette(ctx, 0.5);
    },
  };
})();
