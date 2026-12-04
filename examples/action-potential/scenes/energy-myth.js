/* scenes/energy-myth.js: 2% OF THE WEIGHT, 20% OF THE ENERGY; THE 10% MYTH.
   Verse 3, lines 73-74, one shot of 2 bars (201.03-204.50 s). Night sky; left, a person inside two ring gauges; right,
   a city at night built in the shape of a brain (modern flat roofs, one district per lobe, the lobe borders its avenues).
     73 "two percent of your weight, but it burns twenty percent,"
        "two": the brain's slice of the inner ring (the body's weight) pops, 2% of it, and "2%" appears; "weight": the
        rest of the ring has filled with the body's mass and thumps; "burns": the outer ring (the body's energy) ignites
        and energy flows around it; "twenty": the brain's slice of it swells to 20% (a fifth of the ring), "20%" appears,
        energy streams into the person's head, and the brain city surges.
     74 "and that ten percent myth? Every region gets spent,"
        "and": the gauge steps back and the city's lights die; "ten": only a tenth of the city lights, one small cluster,
        and "10%" appears (the myth); "myth": the 10% is struck through and, in the same three frames, district after
        district comes on (frontal, parietal, occipital, cerebellum, temporal), so every region is lit from 204.0 s and
        holds 12 frames to the cut, under "Every region".
   Facts (FACTS list): the brain is about 2% of body weight and uses about 20% of the body's energy at rest; "we use only
   10% of the brain" is a myth: every region is used. Not every window is on at once in the lit city (the brain is never
   all firing at once); every district is busy.
   On-screen text: only the sung numbers "2%", "20%", "10%", each at or after its word. Uses AP.pkgE (draft-page.js). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, BP = window.BLUEPRINT;
  const W = 1280, H = 720, TAU = Math.PI * 2;

  let C = null;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    two: onFrame(b.cue(73, 'two')), weight: onFrame(b.cue(73, 'weight')), burns: onFrame(b.cue(73, 'burns')),
    twenty: onFrame(b.cue(73, 'twenty')),
    and: onFrame(b.cue(74, 'and')), ten: onFrame(b.cue(74, 'ten')), myth: onFrame(b.cue(74, 'myth')),
    every: onFrame(b.cue(74, 'every')), region: onFrame(b.cue(74, 'region')),
  });

  /* ---------------------------------------------------------------- the brain city (a constant layout) */
  const CS = 474, OX = 690, OY = 82;                  // px per brain unit, origin
  const LOBES = ['frontal', 'parietal', 'occipital', 'cereb', 'temporal'];   // the order they light in the correction
  const HUE = { frontal: '#ffb26b', parietal: '#7fd3ff', occipital: '#ff8fd0', cereb: '#6fffcf', temporal: '#c9a2ff' };
  let CITY = null;
  const city = () => CITY || (CITY = (() => {
    const E = AP.pkgE, B = E.brain;
    const out = E.mapPts(B.out, OX, OY, CS), cereb = E.mapPts(B.cereb, OX, OY, CS);
    const span = (x) => {
      let top = Infinity, bot = -Infinity;
      for (const poly of [out, cereb]) for (let i = 0; i < poly.length; i++) {
        const a = poly[i], z = poly[(i + 1) % poly.length];
        if ((a[0] - x) * (z[0] - x) <= 0 && a[0] !== z[0]) { const y = a[1] + (z[1] - a[1]) * (x - a[0]) / (z[0] - a[0]); top = Math.min(top, y); bot = Math.max(bot, y); }
      }
      return [top, bot];
    };
    const lobeAt = (x, y) => {
      const u = (x - OX) / CS, v = (y - OY) / CS;
      if (E.inPoly(B.out, u, v)) { for (const k of ['frontal', 'parietal', 'temporal', 'occipital']) if (E.inPoly(B.regions[k], u, v)) return k; return 'frontal'; }
      if (E.inPoly(B.cereb, u, v)) return 'cereb';
      return null;
    };
    const r = K.rng(123), blds = [], wins = [];
    for (const [kind, wmin, wmax, dmin, dmax, gap] of [['back', 15, 30, -50, 34, 1], ['front', 22, 42, 34, 130, 4]]) {
      let x = OX - 12;
      while (x < OX + CS + 12) {
        const w = wmin + r() * (wmax - wmin), [top, bot] = span(x + w / 2);
        if (isFinite(top)) {
          const roof = Math.round(top + dmin + r() * (dmax - dmin)), lobe = lobeAt(x + w / 2, (roof + bot) / 2) || lobeAt(x + w / 2, bot - 20) || 'frontal';
          const bd = { kind, x: Math.round(x), w: Math.round(w), roof, bot: Math.round(bot) + 4, lobe, box: r() < 0.3 };
          blds.push(bd);
          const sx = kind === 'back' ? 7 : 9, sy = kind === 'back' ? 11 : 13, ww = kind === 'back' ? 4 : 5, wh = kind === 'back' ? 6 : 8;
          for (let yy = roof + 7; yy < bot - 3; yy += sy) for (let xx = bd.x + 3; xx <= bd.x + bd.w - ww - 3; xx += sx) {
            const lb = lobeAt(xx + ww / 2, yy + wh / 2);
            if (!lb) continue;
            wins.push({ x: xx, y: yy, w: ww, h: wh, lobe: lb, front: kind === 'front', id: wins.length });
          }
        }
        x += w + gap + (kind === 'front' ? r() * 6 : 0);
      }
    }
    // the myth: the tenth of the windows nearest one spot of the frontal lobe
    const P = [OX + 0.13 * CS, OY + 0.33 * CS];
    const byDist = wins.slice().sort((a, z) => Math.hypot(a.x - P[0], a.y - P[1]) - Math.hypot(z.x - P[0], z.y - P[1]));
    const nMyth = Math.round(wins.length * 0.1);
    byDist.forEach((w, k) => { w.myth = k < nMyth; w.rank = k / nMyth; });
    for (const w of wins) { w.h1 = K.hash(w.id, 1); w.h2 = K.hash(w.id, 2); w.h3 = K.hash(w.id, 3); w.col = K.mixHex(HUE[w.lobe], '#ffffff', w.front ? 0.35 : 0.2); }
    return { out, cereb, blds, wins, cs: E.mapPts(B.cs, OX, OY, CS), lf: E.mapPts(B.lf, OX, OY, CS), po: E.mapPts(B.po, OX, OY, CS), sulci: B.sulci.map((s) => E.mapPts(s, OX, OY, CS)) };
  })());
  const silhouette = (ctx, G) => { ctx.beginPath(); for (const poly of [G.cereb, G.out]) { AP.pkgE.lineTo(ctx, poly); ctx.closePath(); } };

  /* the light of one window at time t: 0..1 */
  function windowLight(w, t, c, wave) {
    // a living city: about 40% lit, each window switching now and then; a surge while "twenty percent" is sung
    const normal = (tt) => {
      const surge = K.seg(tt, c.twenty - 0.05, c.twenty + 0.12) * (1 - K.seg(tt, c.and - 0.25, c.and));
      return K.hash(w.id, Math.floor(tt * 0.8 + w.h2 * 7)) < 0.3 + 0.35 * surge ? 0.72 + 0.28 * surge : 0;
    };
    if (t < c.and) return normal(t);
    // the blackout on "and", in a fast ripple
    const tOff = c.and + 0.14 * w.h3;
    let v = normal(c.and) * (1 - K.seg(t, tOff, tOff + 0.05));
    // the myth: one cluster, a tenth of the windows
    if (w.myth) v = Math.max(v, 0.95 * K.seg(t, c.ten + 0.08 * w.rank, c.ten + 0.08 * w.rank + 0.04));
    // the correction: every district, one after another (fast: the last window is full 0.12 s after "myth")
    const on = wave[w.lobe] + 0.02 * w.h3;
    if (t >= on && w.h1 < 0.8) v = Math.max(v, (0.82 + 0.18 * Math.sin(t * 9 + w.h2 * 30)) * K.seg(t, on, on + 0.02));
    return v;
  }

  function drawCity(ctx, b, c, wave) {
    const t = b.t, G = city();
    const allOn = K.seg(t, wave.frontal + 0.02, wave.temporal + 0.04);
    const dark = K.seg(t, c.and, c.and + 0.2) * (1 - K.seg(t, wave.frontal, wave.temporal + 0.04));
    // the glow behind the city: breathes on the hits, dims in the myth, blooms when every region is on
    K.glow(ctx, OX + 0.5 * CS, OY + 0.36 * CS, 420 + 60 * b.hit, '#b07cff', (0.55 + 0.25 * b.hit) * (1 - 0.6 * dark) + 0.22 * allOn);
    ctx.save(); silhouette(ctx, G); ctx.clip();
    ctx.fillStyle = K.lin(ctx, 0, OY, 0, OY + 0.8 * CS, [[0, '#2a1b62'], [1, '#120a34']]);
    ctx.fillRect(OX - 20, OY - 20, CS + 40, 0.9 * CS);
    // buildings: back row then front row, flat roofs, a lit roof edge, tinted by district
    for (const bd of G.blds) {
      const base = bd.kind === 'back' ? '#1d1446' : '#2a1d5c', col = K.mix(base, HUE[bd.lobe], bd.kind === 'back' ? 0.1 + 0.08 * allOn : 0.16 + 0.12 * allOn);
      ctx.fillStyle = col; ctx.fillRect(bd.x, bd.roof, bd.w, bd.bot - bd.roof);
      ctx.fillStyle = 'rgba(8,2,30,0.35)'; ctx.fillRect(bd.x + bd.w - 4, bd.roof, 4, bd.bot - bd.roof);
      if (bd.box) { ctx.fillStyle = col; ctx.fillRect(bd.x + 4, bd.roof - 6, Math.min(12, bd.w * 0.4), 6); }
      ctx.fillStyle = K.rgba(HUE[bd.lobe], 0.5 + 0.3 * allOn); ctx.fillRect(bd.x, bd.roof, bd.w, 2);
    }
    // windows
    for (const w of G.wins) {
      const v = windowLight(w, t, c, wave);
      if (v <= 0.02) continue;
      ctx.globalAlpha = v; ctx.fillStyle = w.col; ctx.fillRect(w.x, w.y, w.w, w.h);
    }
    ctx.globalAlpha = 1;
    // the avenues: the lobe borders, glowing; brighter when every district is on
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of [G.cs, G.lf, G.po]) {
      ctx.strokeStyle = K.rgba('#fff1c9', 0.18 + 0.22 * allOn - 0.1 * dark); ctx.lineWidth = 9; ctx.beginPath(); AP.pkgE.lineTo(ctx, s); ctx.stroke();
      ctx.strokeStyle = K.rgba('#fff1c9', 0.6 + 0.3 * allOn - 0.3 * dark); ctx.lineWidth = 2.4; ctx.beginPath(); AP.pkgE.lineTo(ctx, s); ctx.stroke();
    }
    // the streetlights of the avenues, running along them
    for (const [k, s] of [G.cs, G.lf, G.po].entries()) for (let q = 0; q < 6; q++) {
      const u = K.fract(q / 6 + t * 0.12 * (k % 2 ? 1 : -1)), i = Math.floor(u * (s.length - 1));
      K.dot(ctx, s[i][0], s[i][1], 5, '#fff1c9', 0.7 - 0.4 * dark);
    }
    // a bloom across the whole city when it is all on
    if (allOn > 0) {
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = K.rgba('#ffe6c2', 0.07 * allOn); ctx.fillRect(OX - 20, OY - 20, CS + 40, 0.9 * CS);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
    // the outline of the brain: a rim of light (the city's edge)
    ctx.save(); ctx.lineJoin = 'round';
    for (const poly of [G.cereb, G.out]) {
      ctx.strokeStyle = K.rgba('#d9c8ff', 0.22 + 0.2 * allOn); ctx.lineWidth = 12; AP.pkgE.path(ctx, poly); ctx.stroke();
      ctx.strokeStyle = K.rgba('#f4ecff', 0.75 + 0.25 * allOn - 0.25 * dark); ctx.lineWidth = 3; AP.pkgE.path(ctx, poly); ctx.stroke();
    }
    ctx.restore();
    // each district flashing as it comes on
    for (const L of LOBES) {
      const s = t - wave[L];
      if (s < 0 || s > 0.35) continue;
      const P = { frontal: [0.2, 0.25], parietal: [0.68, 0.17], occipital: [0.93, 0.36], cereb: [0.8, 0.66], temporal: [0.5, 0.57] }[L];
      K.glow(ctx, OX + P[0] * CS, OY + P[1] * CS, 170, HUE[L], 0.75 * (1 - s / 0.35));
    }
    return allOn;
  }

  /* ---------------------------------------------------------------- the gauge: a person in two rings */
  const GX = 262, GY = 292, R1 = 120, R2 = 160, BRAIN = '#ff8fc8';
  function ring(ctx, r, w, a0, a1, col, alpha = 1, ccw = false) {
    if (Math.abs(a1 - a0) < 1e-3 || alpha <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(GX, GY, r, a0, a1, ccw); ctx.stroke(); ctx.restore();
  }
  function numeral(ctx, txt, x, y, px, col, glow, a, pop, align = 'center') {
    if (a <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop); ctx.globalAlpha *= a;
    ctx.font = BP.font(px, 900); ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.shadowColor = glow; ctx.shadowBlur = 24; ctx.fillStyle = col; ctx.fillText(txt, 0, 0);
    ctx.shadowBlur = 0; ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.strokeText(txt, 0, 0);
    ctx.restore();
  }
  function drawGauge(ctx, b, c) {
    const t = b.t, E = AP.pkgE, top = -Math.PI / 2;
    const back = 1 - 0.58 * K.smooth(K.seg(t, c.and, c.and + 0.25));
    ctx.save(); ctx.globalAlpha = back;
    // the rings' tracks
    ring(ctx, R1, 20, 0, TAU, '#3a2a78', 0.75);
    ring(ctx, R2, 24, 0, TAU, '#3a2a78', 0.75);
    // inner ring: the body's weight. The brain's 2% pops on "two"; the rest fills with the body's mass until "weight"
    const slice2 = TAU * 0.02, popIn = K.ease.back(K.seg(t, c.two, c.two + 0.18), 2);
    const mass = K.ease.inOut(K.seg(t, c.two + 0.06, c.weight));
    const thump = Math.exp(-Math.max(0, t - c.weight) / 0.18) * (t >= c.weight ? 1 : 0);
    ring(ctx, R1, 18 + 6 * thump, top - slice2 - (TAU - slice2) * mass, top - slice2, K.mix('#4f6fd0', '#9fb4ff', thump), 1, false);
    if (popIn > 0) {
      ring(ctx, R1, 22 * popIn + 4 * b.beat.kick, top - slice2, top, BRAIN, 1);
      K.glow(ctx, GX + R1 * Math.cos(top - slice2 / 2), GY + R1 * Math.sin(top - slice2 / 2), 50, BRAIN, 0.8 * popIn);
    }
    // outer ring: the body's energy. It ignites on "burns" and flows; the brain's share swells to 20% on "twenty"
    const ign = K.ease.out(K.seg(t, c.burns, c.burns + 0.22));
    const share = K.lerp(0.02, 0.2, K.ease.out(K.seg(t, c.twenty, c.twenty + 0.24))) * K.seg(t, c.burns, c.burns + 0.1);
    if (ign > 0) {
      ring(ctx, R2, 22, top + TAU * share, top + TAU * share + (TAU * (1 - share)) * ign, '#c0602e', 0.9);
      ring(ctx, R2, 8, top + TAU * share, top + TAU * share + (TAU * (1 - share)) * ign, '#ffb26b', 0.55);
      const burn = K.seg(t, c.twenty, c.twenty + 0.1);
      ring(ctx, R2, 24 + 6 * burn * (0.6 + 0.4 * b.beat.kick), top, top + TAU * share, K.mix(BRAIN, '#ffd36b', 0.35 * burn), 1);
      // energy flowing round the ring (clockwise), gathering pace once it burns twenty percent (the extra pace is
      // integrated, so the flow never jumps)
      const t0 = c.twenty, t1 = c.twenty + 0.1, extra = t < t0 ? 0 : t < t1 ? (t - t0) * (t - t0) / (2 * (t1 - t0)) : (t1 - t0) / 2 + (t - t1);
      for (let k = 0; k < 44; k++) {
        const a = top + TAU * K.fract(K.hash(k, 3) + 0.22 * t + 0.12 * extra), inBrain = K.fract((a - top) / TAU) < share;
        if (K.fract((a - top) / TAU) > share + (1 - share) * ign) continue;
        K.dot(ctx, GX + R2 * Math.cos(a), GY + R2 * Math.sin(a), inBrain ? 9 : 6, inBrain ? '#fff1c9' : '#ffd08a', ign * (inBrain ? 0.95 : 0.6));
      }
      // heat rising off the brain's share
      for (let k = 0; k < 10; k++) {
        const u = K.fract(t * 1.4 + K.hash(k, 7)), a = top + TAU * share * K.hash(k, 8);
        const x = GX + (R2 + 6 + 40 * u) * Math.cos(a), y = GY + (R2 + 6 + 40 * u) * Math.sin(a) - 30 * u;
        K.dot(ctx, x, y, 5 * (1 - u) + 2, '#ffb26b', burn * 0.8 * (1 - u));
      }
    }
    // the person: the body in the mass colour, a see-through head with the brain glowing in it
    const hot = K.seg(t, c.twenty, c.twenty + 0.15) * (1 - 0.5 * K.seg(t, c.and, c.and + 0.3));
    const fill = 0.45 + 0.55 * K.seg(t, c.two, c.weight);
    const sway = Math.sin(TAU * t / 3.47), bob = 2 * b.beat.kick;
    // front view: [0] is the screen-right limb (a + angle swings it out to +x), [1] the screen-left one
    const legs = [[0.06 + 0.012 * sway, 0], [-0.06 + 0.012 * sway, 0]];
    const P = { s: 205, view: 'front', lean: 0.02 * sway, head: -0.03 * sway, legs, sw: 0.2, hw: 0.12, x: GX,
      arms: [[0.3 + 0.03 * Math.sin(t * 2.1), 0.1], [-0.3 - 0.03 * Math.sin(t * 2.1 + 1), -0.1]] };
    P.y = GY + 108 - E.legDrop(legs, 205) + bob;
    const R = E.rig(P);
    const bodyCol = K.mixHex('#33307a', '#5a78d8', fill);
    E.drawFigure(ctx, R, { shirt: bodyCol, fore: bodyCol, pants: K.mixHex('#2c2a6e', '#4b66c4', fill), skin: bodyCol, shoe: '#26205a', hairStyle: 'none', rim: '#cfe0ff', lx: -0.6, ly: -0.8 });
    // the brain inside the head
    const hx = R.head[0], hy = R.head[1], hr = R.hr;
    K.glow(ctx, hx, hy, hr * (3 + 2.5 * hot) + 6 * b.hit, BRAIN, 0.45 + 0.5 * hot);
    ctx.fillStyle = K.mix('#ff8fc8', '#fff1c9', 0.4 * hot);
    ctx.beginPath(); ctx.ellipse(hx, hy - hr * 0.08, hr * 0.72, hr * 0.56, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,40,110,0.6)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(hx - hr * 0.2, hy - hr * 0.1, hr * 0.28, 0.3, 2.8); ctx.stroke();
    ctx.beginPath(); ctx.arc(hx + hr * 0.25, hy - hr * 0.05, hr * 0.25, 3.5, 6.0); ctx.stroke();
    ctx.strokeStyle = 'rgba(230,240,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, TAU); ctx.stroke();
    // energy streaming from the brain's share of the ring into the head
    if (hot > 0) for (let k = 0; k < 8; k++) {
      const u = K.fract(t * 2.2 + k / 8), x0 = GX + R2 * Math.cos(top + TAU * 0.06), y0 = GY + R2 * Math.sin(top + TAU * 0.06);
      const x = K.lerp(x0, hx + 8, u) + 6 * Math.sin(u * 6 + k), y = K.lerp(y0, hy - hr, u) - 18 * Math.sin(Math.PI * u);
      K.dot(ctx, x, y, 6, '#ffd08a', hot * Math.sin(Math.PI * u));
    }
    ctx.restore();
    // the sung numbers: "2%" by the brain's sliver of the weight ring, "20%" by its fifth of the energy ring
    const a2 = K.seg(t, c.two, c.two + 0.06) * back, p2 = 1 + 0.25 * (1 - K.ease.out(K.seg(t, c.two, c.two + 0.2)));
    if (a2 > 0) {
      const la = -128 * Math.PI / 180, lx = GX + (R2 + 52) * Math.cos(la), ly = GY + (R2 + 44) * Math.sin(la);
      ctx.save(); ctx.globalAlpha = a2 * 0.8; ctx.strokeStyle = BRAIN; ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.moveTo(GX + R1 * Math.cos(top - slice2 / 2), GY + (R1 - 10) * Math.sin(top - slice2 / 2)); ctx.lineTo(lx + 30, ly + 22); ctx.stroke(); ctx.restore();
      numeral(ctx, '2%', lx, ly, 60, '#ffe1f0', 'rgba(255,110,190,0.95)', a2, p2);
    }
    const a20 = K.seg(t, c.twenty, c.twenty + 0.06) * back, p20 = 1 + 0.3 * (1 - K.ease.out(K.seg(t, c.twenty, c.twenty + 0.22)));
    numeral(ctx, '20%', GX + 168, GY - 142, 70, '#ffd36b', 'rgba(255,150,40,0.95)', a20, p20 * (1 + 0.04 * b.beat.kick), 'left');
  }

  /* ---------------------------------------------------------------- the night: sky, stars, a far skyline */
  let FAR = null;
  function night(ctx, b, c) {
    const t = b.t;
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#160d3c'], [0.5, '#3a2470'], [0.85, '#5a3893'], [1, '#2a1a55']]);
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) {
      const x = K.hash(i, 21) * W, y = K.hash(i, 22) * 430;
      K.dot(ctx, x, y, 1.6 + 2 * K.hash(i, 23), '#ffffff', 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * (1 + 2 * K.hash(i, 24)) + i)));
    }
    // slow clouds (the far layer)
    for (let i = 0; i < 4; i++) {
      const x = -260 + K.fract(0.012 * t + i * 0.27) * (W + 520), y = 120 + i * 70;
      ctx.fillStyle = 'rgba(176,124,255,0.07)'; K.rr(ctx, x, y, 240 + 60 * i, 26, 13); ctx.fill();
    }
    if (!FAR) FAR = AP.pkgE.skyline(55, -20, W + 20, 470, 20, 70, 24, 60);
    AP.pkgE.drawSkyline(ctx, FAR, '#22164c', '#ffcf86', t, 0.22, 0.5 * (1 - 0.7 * K.seg(t, c.and, c.and + 0.2)), 'rgba(190,160,255,0.35)');
    ctx.fillStyle = K.lin(ctx, 0, 468, 0, H, [[0, '#24164c'], [1, '#120a30']]); ctx.fillRect(0, 468, W, H - 468);
  }

  /* ---------------------------------------------------------------- the myth's numeral, struck through */
  function mythMark(ctx, b, c) {
    // struck through on "myth", then it drops away 0.1 s later (its own timing; the city lights under it)
    const out = c.myth + 0.1;
    const t = b.t, a = K.seg(t, c.ten, c.ten + 0.05) * (1 - K.seg(t, out + 0.04, out + 0.22));
    if (a <= 0.01) return;
    const pop = 1 + 0.25 * (1 - K.ease.out(K.seg(t, c.ten, c.ten + 0.2))), drop = 40 * K.ease.in(K.seg(t, out, out + 0.22));
    const x = 556, y = 306 + drop, wob = 0.06 * Math.sin(t * 22) * K.seg(t, c.myth, c.myth + 0.1) * (1 - K.seg(t, c.myth + 0.25, c.myth + 0.4));
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06 + wob);
    numeral(ctx, '10%', 0, 0, 74, '#e8dcff', 'rgba(176,124,255,0.95)', a, pop);
    const s = K.ease.out(K.seg(t, c.myth, c.myth + 0.1));
    if (s > 0) {
      ctx.globalAlpha = a; ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,79,138,0.35)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-82, 30); ctx.lineTo(-82 + 164 * s, 30 - 60 * s); ctx.stroke();
      ctx.strokeStyle = '#ff4f8a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-82, 30); ctx.lineTo(-82 + 164 * s, 30 - 60 * s); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['energy-myth'] = {
    draw(ctx, b) {
      const c = cues(b);
      // the districts light ON "myth" (with the strike-through), one every 0.02 s: all lit by 204.0 s, 12 frames before the cut
      const w0 = c.myth, wave = {};
      LOBES.forEach((L, i) => { wave[L] = w0 + i * 0.02; });
      night(ctx, b, c);
      drawCity(ctx, b, c, wave);
      // motes drifting up through the scene, quicker with the loudness (the near layer)
      K.field(ctx, { seed: 73, n: 26, t: b.t, vx: 8, vy: -18 - 14 * b.energy, col: '#fff1c9', alpha: 0.32, size: [0.8, 2.2], wobble: 14 });
      drawGauge(ctx, b, c);
      mythMark(ctx, b, c);
      K.vignette(ctx, 0.42);
    },
  };
})();
