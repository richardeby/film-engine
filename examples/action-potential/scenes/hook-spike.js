/* scenes/hook-spike.js: THE HOOK MOTIF, and the four hook worlds.
   Shared through AP.pkgA (hook-world.js uses the worlds and the motif at draw time).

   The motif (one fixed look, all four hooks): a giant gold voltage trace runs across the frame like a scope. The paper
   scrolls left; the pen sits right of centre. On "Action po-TEN-tial!" (the shot's downbeat) and on every heard "Fire!"
   a spike shoots up the whole frame from the pen, with a beam, sparks and a ring (the skeleton adds its flash, zap,
   punch and shake). Between hits the beat leaves small bumps that stay under the dashed threshold line and die:
   all or nothing. In 'math' ("that's the brain's own math!") the bumps on "brain's" and "own" add up, step by step,
   and "math" crosses the line and fires: summation is the brain's own math.

   The worlds (b.section / opts.world), each a setting in rich flat, never the same background twice:
     neuron  hook1      one neuron, magenta: dendrites, the cell body, the myelinated axon, the terminals
     forest  hook2      a forest of neurons (canopies = dendrites, trunks = axons, roots = terminals), deep teal and gold
     brain   hook3      the whole brain, cortex blue, a network on it lighting up region by region
     crowd   finalhook  a crowd of people whose glass heads fire together like neurons, full spectrum, arms up
   Variants here: call (bars 0-2 and 4-5), hit (bar 8, instrumental), math (bar 11). No text is drawn. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;
  const A = AP.pkgA = AP.pkgA || {};
  const snapT = (s) => Math.round(s * 24) / 24;
  const GOLD = '#ffd34d';

  /* ================================================================ small helpers */
  A.plen = (P) => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; };
  A.pat = (P, u) => {
    const L = A.plen(P); let d = K.clamp(u) * L;
    for (let i = 1; i < P.length; i++) {
      const s = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      if (d <= s || i === P.length - 1) { const f = s ? Math.min(1, d / s) : 0; return [K.lerp(P[i - 1][0], P[i][0], f), K.lerp(P[i - 1][1], P[i][1], f)]; }
      d -= s;
    }
    return P[P.length - 1];
  };
  A.psub = (P, u0, u1, n = 16) => { const o = []; for (let i = 0; i <= n; i++) o.push(A.pat(P, K.lerp(u0, u1, i / n))); return o; };
  A.bez = (p0, p1, p2, n = 14) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0], v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1]]); } return o; };
  /* a cheap glowing stroke (no shadowBlur): a wide soft pass and a bright core */
  A.glowLine = (ctx, P, col, w, a = 1, core = '#ffffff') => {
    if (P.length < 2 || a <= 0.01) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]); };
    ctx.globalAlpha = 0.18 * a; ctx.strokeStyle = col; ctx.lineWidth = w * 3.2; path(); ctx.stroke();
    ctx.globalAlpha = 0.45 * a; ctx.lineWidth = w * 1.7; path(); ctx.stroke();
    ctx.globalAlpha = a; ctx.lineWidth = w; path(); ctx.stroke();
    if (core) { ctx.strokeStyle = core; ctx.lineWidth = Math.max(1, w * 0.38); path(); ctx.stroke(); }
    ctx.restore();
  };
  /* a node firing: a bloom and a ring (age in s; strength 0..1) */
  A.fireAt = (ctx, x, y, r, col, age, s = 1) => {
    if (age < 0 || age > 0.9 || s <= 0.01) return;
    const f = Math.exp(-age / 0.22) * s;
    K.glow(ctx, x, y, r * (2.4 + 1.5 * f), col, 0.85 * f);
    K.dot(ctx, x, y, r * 0.9, '#ffffff', f);
    const ra = K.clamp(age / 0.55);
    ctx.save(); ctx.strokeStyle = K.rgba(col, 0.9 * (1 - ra) * s); ctx.lineWidth = Math.max(1.5, r * 0.18);
    ctx.beginPath(); ctx.arc(x, y, r * (0.8 + 2.6 * K.ease.out(ra)), 0, TAU); ctx.stroke(); ctx.restore();
  };
  /* the last event time <= t from a sorted list (or -Infinity) */
  A.lastBefore = (list, t) => { let r = -Infinity; for (const x of list) if (x <= t + 1e-6) r = x; else break; return r; };

  /* ================================================================ the hook's cue times (per hook section, cached) */
  const HOOK_L0 = { hook1: 5, hook2: 27, hook3: 49, finalhook: 79 };
  const WORLD_OF = { hook1: 'neuron', hook2: 'forest', hook3: 'brain', finalhook: 'crowd' };
  const cueCache = {};
  A.hookCues = (b) => {
    const sid = HOOK_L0[b.section.id] !== undefined ? b.section.id : 'hook1';
    if (cueCache[sid]) return cueCache[sid];
    const L0 = HOOK_L0[sid], S = b.T.sections.find((s) => s.id === sid);
    const shots = AP.SHOTS.filter((s) => s.start >= S.start - 0.01 && s.start < S.end - 0.01);
    const fires = b.T.adlibs.filter((a) => /^fire/i.test(a.w) && a.line >= L0 && a.line <= L0 + 3).map((a) => snapT(a.start));
    const calls = shots.filter((s) => s.scene === 'hook-spike' && s.opts.v === 'call').map((s) => snapT(s.start));
    const hitShot = shots.find((s) => s.opts.v === 'hit');
    const c = {
      sid, sec: S, L0, fires, calls,
      cross: snapT(b.cue(L0 + 1, 'cross')), line: snapT(b.cue(L0 + 1, 'line')), down: snapT(b.cue(L0 + 1, 'downstream')),
      gone: snapT(b.cue(L0 + 1, 'gone')), fireTog: snapT(b.cue(L0 + 2, 'fire')), wire: snapT(b.cue(L0 + 2, 'wire')), rep: snapT(b.cue(L0 + 2, 'rep')), path: snapT(b.cue(L0 + 2, 'path')),
      practice: snapT(b.cue(L0 + 3, 'practice')), faster: snapT(b.cue(L0 + 3, 'faster')),
      brains: snapT(b.cue(L0 + 3, "brain's")), own: snapT(b.cue(L0 + 3, 'own')), math: snapT(b.cue(L0 + 3, 'math')),
    };
    // the hits that fire the spike: every "TEN" (the call shots' downbeats), every heard "Fire!", "math", and in the
    // instrumental 'hit' bar its downbeat and its two strongest drums
    const hits = c.calls.concat(fires, [c.math]);
    if (hitShot) {
      hits.push(snapT(hitShot.start));
      const hs = b.T.hits.filter((h) => h[0] > hitShot.start + 0.1 && h[0] < hitShot.end - 0.1).sort((p, q) => q[1] - p[1]).slice(0, 2);
      hs.forEach((h) => hits.push(snapT(h[0])));
    }
    c.hits = Array.from(new Set(hits.map((x) => +x.toFixed(4)))).sort((p, q) => p - q);
    c.beats = b.T.beats.filter((x) => x >= S.start - 2 && x < S.end + 0.5).map(snapT);
    return (cueCache[sid] = c);
  };
  A.worldOf = (b) => b.opts.world || WORLD_OF[b.section.id] || 'neuron';

  /* ================================================================ THE MOTIF: the scope trace and its spikes
     o = {base (y of rest), thrH (threshold above rest), top (y of the peak), pen (x), v (px/s), col, a (alpha),
          hits [t], sum [{t, h}] (summing steps for 'math'), from (no trace drawn from before this film time)} */
  A.SPIKE_SHAPE = (s, thrH, peakH) => {
    // the voltage above rest at s seconds after a hit (negative s = the rise before it)
    if (s < -0.16) return 0;
    if (s < -0.02) return thrH * K.smooth((s + 0.16) / 0.14);
    if (s < 0.025) return K.lerp(thrH, peakH, K.ease.out((s + 0.02) / 0.045));
    if (s < 0.11) return K.lerp(peakH, -0.16 * thrH * 3, K.smooth((s - 0.025) / 0.085));
    if (s < 0.6) return -0.48 * thrH * (1 - K.smooth((s - 0.11) / 0.49));
    return 0;
  };
  A.scopeV = (tau, o) => {
    let v = 0;
    // the beat's small bumps: rise, then die before the line
    if (o.beats) {
      for (const bt of o.beats) {
        const s = tau - bt;
        if (s < 0 || s > 0.5) continue;
        v += o.thrH * 0.42 * K.smooth(s / 0.06) * Math.exp(-Math.max(0, s - 0.06) / 0.12);
      }
    }
    // summing steps (math): each adds a level that holds until the spike
    if (o.sum) for (const st of o.sum) if (tau >= st.t && tau < st.until) v += st.h * K.smooth((tau - st.t) / 0.07);
    for (const ht of o.hits) {
      const s = tau - ht;
      if (s < -0.2 || s > 0.7) continue;
      const sp = A.SPIKE_SHAPE(s, o.thrH, o.base - o.top);
      v = sp >= 0 ? Math.max(v, sp) : v + sp;
    }
    return v;
  };
  A.motif = function (ctx, b, o) {
    const t = b.t, col = o.col || GOLD, a = o.a === undefined ? 1 : o.a;
    const thrY = o.base - o.thrH;
    // the threshold line (dashed gold), brighter as the trace nears it
    const vNow = A.scopeV(t, o);
    const near = K.clamp(vNow / o.thrH);
    ctx.save();
    ctx.setLineDash([16, 12]); ctx.lineDashOffset = t * o.v * 0.5;
    ctx.strokeStyle = K.rgba(col, (0.35 + 0.45 * near) * a); ctx.lineWidth = 3 + 2 * near;
    ctx.beginPath(); ctx.moveTo(0, thrY); ctx.lineTo(W, thrY); ctx.stroke();
    ctx.restore();
    // the trace: x <= pen shows the past (scrolled left at v px/s); brighter near the pen
    const pts = [];
    for (let x = -10; x <= o.pen; x += 4) {
      const tau = t - (o.pen - x) / o.v;
      if (o.from !== undefined && tau < o.from) continue;
      pts.push([x, o.base - A.scopeV(tau, o)]);
    }
    pts.push([o.pen, o.base - vNow]);
    if (pts.length > 1) {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const grad = (al) => K.lin(ctx, Math.max(0, o.pen - 1100), 0, o.pen, 0, [[0, K.rgba(col, 0)], [0.5, K.rgba(col, 0.55 * al)], [1, K.rgba(col, al)]]);
      const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); };
      ctx.strokeStyle = grad(0.16 * a); ctx.lineWidth = 34; path(); ctx.stroke();
      ctx.strokeStyle = grad(0.4 * a); ctx.lineWidth = 15; path(); ctx.stroke();
      ctx.strokeStyle = grad(a); ctx.lineWidth = 7; path(); ctx.stroke();
      ctx.strokeStyle = K.lin(ctx, Math.max(0, o.pen - 900), 0, o.pen, 0, [[0, 'rgba(255,255,255,0)'], [1, K.rgba('#fffbe6', a)]]); ctx.lineWidth = 2.6; path(); ctx.stroke();
      ctx.restore();
    }
    // the pen
    const py = o.base - vNow;
    K.dot(ctx, o.pen, py, 46 + 20 * b.beat.kick, col, 0.55 * a);
    K.dot(ctx, o.pen, py, 13, '#ffffff', a);
    // each hit: the spike shoots up the frame from the pen: a beam, a ring at the peak, sparks thrown up and out
    for (const ht of o.hits) {
      const age = t - ht;
      if (age < 0 || age > 1.2 || (o.beamFrom !== undefined && ht < o.beamFrom)) continue;
      const px = o.pen - age * o.v, f = Math.exp(-age / 0.14);
      // the beam: from the trace to above the frame
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const bw = 26 + 60 * f;
      ctx.fillStyle = K.lin(ctx, px - bw, 0, px + bw, 0, [[0, K.rgba(col, 0)], [0.5, K.rgba(col, 0.75 * f * a)], [1, K.rgba(col, 0)]]);
      ctx.fillRect(px - bw, -20, 2 * bw, o.base + 20);
      ctx.fillStyle = K.lin(ctx, px - 8, 0, px + 8, 0, [[0, 'rgba(255,255,255,0)'], [0.5, K.rgba('#ffffff', 0.9 * f * a)], [1, 'rgba(255,255,255,0)']]);
      ctx.fillRect(px - 8, -20, 16, o.base + 20);
      ctx.restore();
      const peakY = o.top;
      A.fireAt(ctx, px + 4, peakY, 34, col, age, a);
      for (let q = 0; q < 18; q++) {
        const an = -Math.PI / 2 + (K.hash(q, Math.round(ht * 24)) - 0.5) * 2.4, sp = 300 + 700 * K.hash(q, 5 + Math.round(ht * 24));
        const d = sp * age, x = px + Math.cos(an) * d, y = peakY + Math.sin(an) * d + 400 * age * age;
        const fa = (1 - age / 1.2) * a;
        if (fa > 0.02) K.dot(ctx, x, y, 7 + 5 * K.hash(q, 9), q % 4 ? col : '#ffffff', fa);
      }
    }
  };

  /* ================================================================ WORLD 1: one neuron (hook1, voltage magenta) */
  /* a branching tree (dendrites or canopies): segments per frame, swaying; deterministic from (seed, t) */
  A.branches = function (x, y, ang, len, w, depth, seed, t, sway, out, spread = 0.55, shrink = 0.74) {
    const a = ang + sway * Math.sin(t * 0.8 + seed * 1.7 + depth);
    const bend = (K.hash(seed, 3) - 0.5) * 0.5;
    const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len;
    const cx = x + Math.cos(a + bend) * len * 0.5, cy = y + Math.sin(a + bend) * len * 0.5;
    const seg = { x0: x, y0: y, x1, y1, cx, cy, w, depth, seed, leaf: depth <= 0 };
    out.push(seg);
    if (depth > 0) {
      const n = K.hash(seed, 7) < 0.3 ? 3 : 2;
      for (let k = 0; k < n; k++) {
        const da = (n === 2 ? (k ? 1 : -1) : (k - 1)) * spread * (0.6 + 0.6 * K.hash(seed * 3 + k, 11));
        A.branches(x1, y1, a + da, len * shrink * (0.85 + 0.3 * K.hash(seed + k, 13)), w * 0.66, depth - 1, seed * 4 + k + 1, t, sway, out, spread, shrink);
      }
    }
    return out;
  };
  A.drawBranches = (ctx, segs, col, rim, rimOff = [-2, -2]) => {
    ctx.lineCap = 'round';
    for (const pass of [0, 1]) {
      for (const s of segs) {
        ctx.strokeStyle = pass ? col : rim; ctx.lineWidth = Math.max(1, s.w);
        ctx.beginPath();
        if (pass) { ctx.moveTo(s.x0, s.y0); ctx.quadraticCurveTo(s.cx, s.cy, s.x1, s.y1); }
        else { ctx.moveTo(s.x0 + rimOff[0], s.y0 + rimOff[1]); ctx.quadraticCurveTo(s.cx + rimOff[0], s.cy + rimOff[1], s.x1 + rimOff[0], s.y1 + rimOff[1]); }
        ctx.stroke();
      }
    }
  };
  /* the path from a leaf back to the root (for signals running inward) */
  A.leafPath = (segs, leafIdx) => {
    const P = []; let s = segs[leafIdx];
    const byEnd = (x, y) => segs.find((q) => Math.abs(q.x1 - x) < 0.01 && Math.abs(q.y1 - y) < 0.01);
    while (s) { P.push([s.x1, s.y1], [s.cx, s.cy]); const par = byEnd(s.x0, s.y0); if (!par) { P.push([s.x0, s.y0]); break; } s = par; }
    return P;
  };

  /* the neuron at (sx, sy), scale k: returns its geometry (soma, axon points, nodes, terminals, dendrite tips) */
  A.neuron = function (ctx, b, o) {
    const t = b.t, k = o.k || 1, P = o.pal;
    const sx = o.x, sy = o.y, R = 64 * k;
    const body = o.body || '#ff4fa8', bodyHi = o.bodyHi || '#ffc2e2', bodyLo = o.bodyLo || '#9a1f78', rim = o.rim || '#ffd6f0';
    const breath = 1 + 0.025 * Math.sin(t * TAU / 3.47 + (o.seed || 0)) + 0.04 * b.beat.kick * (o.kick === undefined ? 1 : o.kick);
    // dendrites: 7 primaries around the left and the top/bottom
    const segs = [];
    const prim = [-2.35, -1.85, -1.3, 1.45, 2.0, 2.55, 3.05];
    prim.forEach((a, i) => A.branches(sx + Math.cos(a) * R * 0.8, sy + Math.sin(a) * R * 0.8, a, (105 + 40 * K.hash(i, 21 + (o.seed || 0))) * k, 15 * k, 3, 40 + i * 13 + (o.seed || 0) * 101, t, 0.05, segs, 0.5, 0.72));
    A.drawBranches(ctx, segs, body, rim, [-2 * k, -2 * k]);
    // spines on the tips (little bulbs that catch the light)
    for (let i = 0; i < segs.length; i++) if (segs[i].leaf) K.ball(ctx, segs[i].x1, segs[i].y1, 5.5 * k, body, bodyHi);
    // the axon: out of the right side, gently waving, to the terminals
    const ax = [];
    const x0 = sx + R * 0.9, x1 = o.axonEnd || (sx + 820 * k);
    for (let i = 0; i <= 40; i++) { const u = i / 40, x = K.lerp(x0, x1, u); ax.push([x, sy + (26 * Math.sin(u * 5.2 + 0.6) + 6 * Math.sin(t * 0.9 + u * 6)) * k + u * 30 * k]); }
    ctx.lineCap = 'round';
    ctx.strokeStyle = rim; ctx.lineWidth = 16 * k; ctx.beginPath(); ax.forEach((p, i) => (i ? ctx.lineTo(p[0] - 1.5 * k, p[1] - 2 * k) : ctx.moveTo(p[0] - 1.5 * k, p[1] - 2 * k))); ctx.stroke();
    ctx.strokeStyle = body; ctx.lineWidth = 14 * k; ctx.beginPath(); ax.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    // myelin sleeves with nodes between them
    const sleeves = [], nodes = [];
    const nS = 5;
    for (let s = 0; s < nS; s++) {
      const u0 = 0.1 + s * 0.17, u1 = u0 + 0.145;
      sleeves.push([u0, u1]); nodes.push(u1 + 0.0125);
      const pts = A.psub(ax, u0, u1, 10);
      ctx.strokeStyle = K.mix(o.sleeve || '#ffb8e8', '#ffffff', 0.2); ctx.lineWidth = 34 * k;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1] - 2 * k) : ctx.moveTo(p[0], p[1] - 2 * k))); ctx.stroke();
      ctx.strokeStyle = o.sleeve || '#e98ad8'; ctx.lineWidth = 28 * k;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1] + 1 * k) : ctx.moveTo(p[0], p[1] + 1 * k))); ctx.stroke();
    }
    // the terminals: short branches ending in bulbs
    const end = ax[ax.length - 1], terms = [];
    for (let q = 0; q < 4; q++) {
      const a = -0.9 + q * 0.6, L = (40 + 16 * K.hash(q, 31)) * k;
      const tp = [end[0] + Math.cos(a) * L, end[1] + Math.sin(a) * L];
      ctx.strokeStyle = body; ctx.lineWidth = 8 * k; ctx.beginPath(); ctx.moveTo(end[0], end[1]); ctx.quadraticCurveTo(end[0] + 20 * k, end[1] + Math.sin(a) * 12 * k, tp[0], tp[1]); ctx.stroke();
      K.ball(ctx, tp[0], tp[1], 12 * k, body, bodyHi);
      terms.push(tp);
    }
    // the cell body: a lit sphere with a nucleus
    ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(sx - 3 * k, sy - 4 * k, R * breath + 4 * k, 0, TAU); ctx.fill();
    ctx.fillStyle = K.rad(ctx, sx - R * 0.35, sy - R * 0.4, R * 0.05, R * 1.1, [[0, bodyHi], [0.5, body], [1, bodyLo]]);
    ctx.beginPath(); ctx.arc(sx, sy, R * breath, 0, TAU); ctx.fill();
    ctx.fillStyle = K.rad(ctx, sx + R * 0.05, sy, R * 0.02, R * 0.42, [[0, K.mixHex(bodyLo, '#ffffff', 0.15)], [1, bodyLo]]);
    ctx.beginPath(); ctx.arc(sx + R * 0.08, sy + R * 0.02, R * 0.36, 0, TAU); ctx.fill();
    K.dot(ctx, sx - R * 0.02, sy - R * 0.08, R * 0.12, '#ffffff', 0.7);
    return { soma: [sx, sy], R: R * breath, axon: ax, sleeves, nodes, terms, segs, end };
  };
  /* a signal running down an axon, jumping node to node (saltatory), age in s, dur = time to the end */
  A.axonPulse = (ctx, g, age, dur, col, s = 1) => {
    if (age < 0 || age > dur + 0.4) return;
    const u = K.clamp(age / dur), stops = [0.05].concat(g.nodes, [1]);
    // which node it is at (it holds at each node a moment, then jumps)
    const n = stops.length - 1, f = u * n, i = Math.min(n - 1, Math.floor(f)), fr = f - i;
    const uu = K.lerp(stops[i], stops[i + 1], K.smooth(K.clamp((fr - 0.55) / 0.45)));
    const p = A.pat(g.axon, uu);
    K.glow(ctx, p[0], p[1], 70 * s, col, 0.75);
    K.dot(ctx, p[0], p[1], 16 * s, '#ffffff', 1);
    // the nodes already passed stay lit a moment
    for (let j = 0; j <= i; j++) { const q = A.pat(g.axon, stops[j]); K.dot(ctx, q[0], q[1], 22 * s, col, 0.6 * Math.exp(-(age - (j / n) * dur) / 0.35)); }
    if (u >= 1) for (const tp of g.terms) A.fireAt(ctx, tp[0], tp[1], 14 * s, col, age - dur, 1);
  };

  const bgNeuron = A.bgNeuron = function (ctx, b, V) {
    const t = b.t, P = b.pal;
    K.sky(ctx, P);
    // far neurons as soft magenta lights and faint silhouettes (depth), slow drift
    for (let i = 0; i < 9; i++) {
      const x = K.fract(K.hash(i, 401) + t * 0.006 * (0.5 + K.hash(i, 402))) * 1600 - 160 + (V.px || 0) * 0.2, y = 60 + 560 * K.hash(i, 403);
      K.glow(ctx, x, y, 120 + 120 * K.hash(i, 404), i % 2 ? '#ff3fa4' : '#a33cff', 0.22 + 0.12 * b.hit);
    }
    ctx.save(); ctx.globalAlpha = 0.28;
    for (let i = 0; i < 4; i++) {
      const segs = [], x = 120 + i * 360 + (V.px || 0) * 0.4, y = 140 + 380 * K.hash(i, 405);
      for (let d = 0; d < 5; d++) A.branches(x, y, d * 1.25 + i, 70, 6, 2, 900 + i * 10 + d, t, 0.06, segs, 0.6);
      A.drawBranches(ctx, segs, '#7a1f8a', '#9a3fb0', [0, 0]);
      K.ball(ctx, x, y, 22, '#8a2a9a', '#d08ae0');
    }
    ctx.restore();
    // ions drifting: Na+ orange and K+ teal motes (the energy pushes them)
    K.field(ctx, { seed: 411, n: 26, t, vx: 14 + 30 * b.energy, vy: -8, col: AP.SODIUM, alpha: 0.5, size: [1.2, 3], wobble: 16 });
    K.field(ctx, { seed: 413, n: 22, t, vx: -10 - 20 * b.energy, vy: 6, col: AP.POTASSIUM, alpha: 0.45, size: [1.2, 3], wobble: 16 });
  };
  A.worldNeuron = function (ctx, b, V) {
    const t = b.t;
    bgNeuron(ctx, b, V);
    ctx.save();
    ctx.translate(640, 360); ctx.scale(V.z, V.z); ctx.translate(-V.cx, -V.cy);
    if (V.others) V.others(ctx);
    const g = A.neuron(ctx, b, { x: 300, y: 250, k: 1, pal: b.pal, seed: 0 });
    // ambient: on each beat a dendrite tip catches a message that runs to the cell body
    const c = A.hookCues(b);
    const leaves = g.segs.map((s, i) => (s.leaf ? i : -1)).filter((i) => i >= 0);
    for (let j = 0; j < 3; j++) {
      const bt = b.beat.t0, age = t - bt;
      if (b.beat.i < 0) break;
      const li = leaves[Math.floor(K.hash(b.beat.i * 3 + j, 77) * leaves.length)];
      const path = A.leafPath(g.segs, li).concat([g.soma]);
      const u = K.clamp(age / 0.4);
      if (u < 1) { const p = A.pat(path, K.ease.inOut(u)); K.dot(ctx, p[0], p[1], 20, GOLD, 0.9); K.dot(ctx, p[0], p[1], 6, '#ffffff', 1); }
    }
    // the big fires: the cell body flashes and the spike runs down the axon (node to node)
    const hits = V.hits || c.hits;
    const lh = A.lastBefore(hits, t);
    if (lh > -Infinity) {
      A.fireAt(ctx, g.soma[0], g.soma[1], 60, GOLD, t - lh, 1);
      A.axonPulse(ctx, g, t - lh, 0.55, GOLD, 1);
    }
    if (V.extra) V.extra(ctx, g);
    ctx.restore();
    return g;
  };

  /* ================================================================ WORLD 2: a forest of neurons (hook2) */
  const FOREST = (() => {
    const trees = [];
    const rows = [{ n: 9, y: 470, k: 0.42, x0: -80, dx: 175 }, { n: 7, y: 560, k: 0.7, x0: -40, dx: 230 }, { n: 4, y: 690, k: 1.12, x0: 60, dx: 420 }];
    rows.forEach((R, ri) => { for (let i = 0; i < R.n; i++) trees.push({ ri, k: R.k * (0.88 + 0.24 * K.hash(i, 500 + ri)), x: R.x0 + i * R.dx + 60 * (K.hash(i, 510 + ri) - 0.5), y: R.y, seed: ri * 50 + i, id: trees.length }); });
    return { trees };
  })();
  A.FOREST = FOREST;
  A.tree = function (ctx, b, T, o) {
    const t = b.t, k = T.k * (o.k || 1);
    const trunkH = 250 * k, somaY = T.y - trunkH;
    const sway = 0.04;
    const swayX = 6 * k * Math.sin(t * 0.7 + T.seed);
    const sx = T.x + swayX, sy = somaY;
    const fire = o.fire || 0;           // 0..1: this tree is firing
    const col = K.mix(o.trunk, o.trunkLit, fire * 0.6), rim = o.rim;
    // roots (the axon terminals) spreading under the ground line, glowing
    for (let r = 0; r < 4; r++) {
      const a = Math.PI / 2 + (r - 1.5) * 0.5, L = (60 + 30 * K.hash(r, T.seed + 3)) * k;
      const ex = T.x + Math.cos(a) * L * 1.6, ey = T.y + Math.sin(a) * L * 0.4 + 10 * k;
      A.glowLine(ctx, [[T.x, T.y], [K.lerp(T.x, ex, 0.5), T.y + 8 * k], [ex, ey]], o.root, 6 * k, 0.35 + 0.6 * fire, null);
      K.dot(ctx, ex, ey, 9 * k, o.root, 0.5 + 0.5 * fire);
    }
    // the trunk (the axon): from the soma down to the ground, with myelin bands
    ctx.lineCap = 'round';
    ctx.strokeStyle = rim; ctx.lineWidth = 24 * k; ctx.beginPath(); ctx.moveTo(sx - 3 * k, sy); ctx.quadraticCurveTo(T.x + swayX * 0.5 - 3 * k, (sy + T.y) / 2, T.x - 3 * k, T.y); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 21 * k; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(T.x + swayX * 0.5, (sy + T.y) / 2, T.x, T.y); ctx.stroke();
    for (let m = 0; m < 3; m++) {
      const u = 0.25 + m * 0.25, my = K.lerp(sy, T.y, u), mx = K.lerp(sx, T.x, u);
      ctx.fillStyle = o.sleeve; K.rr(ctx, mx - 15 * k, my - 22 * k, 30 * k, 40 * k, 14 * k); ctx.fill();
    }
    // the canopy (dendrites), reaching up
    const segs = [];
    for (let d = 0; d < 5; d++) A.branches(sx, sy, -Math.PI / 2 + (d - 2) * 0.42, (80 + 30 * K.hash(d, T.seed + 9)) * k, 13 * k, 3, 600 + T.seed * 7 + d, t, sway, segs, 0.5, 0.75);
    A.drawBranches(ctx, segs, col, rim, [-2 * k, -2 * k]);
    for (const s of segs) if (s.leaf) {
      const lit = fire * (0.5 + 0.5 * K.hash(s.seed, 4));
      K.dot(ctx, s.x1, s.y1, 18 * k * (1 + lit), lit > 0.05 ? GOLD : o.leaf, 0.35 + 0.6 * lit);
      K.ball(ctx, s.x1, s.y1, 6 * k, lit > 0.3 ? '#ffc94d' : o.leaf, '#ffffff');
    }
    // the soma (the knot where the canopy meets the trunk)
    K.ball(ctx, sx, sy, 26 * k, K.mixHex(o.soma, '#ffd34d', fire * 0.7), '#e8fff8');
    if (fire > 0.02) K.glow(ctx, sx, sy, 110 * k, GOLD, 0.8 * fire);
    return { soma: [sx, sy], base: [T.x, T.y], segs, k };
  };
  A.worldForest = function (ctx, b, V) {
    const t = b.t, P = b.pal, c = A.hookCues(b);
    K.sky(ctx, P);
    // a pale moon-glow in the canopy gap and god rays
    K.glow(ctx, 760 + (V.px || 0) * 0.1, 120, 420, '#2ff2c2', 0.28 + 0.1 * b.hit);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let r = 0; r < 5; r++) {
      const x = 380 + r * 170 + 40 * Math.sin(t * 0.2 + r) + (V.px || 0) * 0.1;
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, K.rgba('#8ffff0', 0.1)], [1, K.rgba('#8ffff0', 0)]]);
      ctx.beginPath(); ctx.moveTo(x - 20, -10); ctx.lineTo(x + 30, -10); ctx.lineTo(x + 140 + r * 20, H); ctx.lineTo(x + 40, H); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    const hits = V.hits || c.hits;
    const lh = A.lastBefore(hits, t);
    const geo = [];
    // rows back to front, with mist between them; each row its own parallax
    [0, 1, 2].forEach((ri) => {
      const p = [0.35, 0.65, 1][ri];
      ctx.save();
      const z = 1 + (V.z - 1) * p;
      ctx.translate(640, 360); ctx.scale(z, z); ctx.translate(-(640 + (V.cx - 640) * p) + (V.px || 0) * p, -(360 + (V.cy - 360) * p));
      // the ground band of the row
      const gy = [470, 560, 690][ri];
      ctx.fillStyle = K.lin(ctx, 0, gy - 10, 0, gy + 160, [[0, ['#0a4a48', '#073a3a', '#042a2c'][ri]], [1, '#021416']]);
      ctx.fillRect(-1200, gy - 4, 3800, 400);
      for (const T of FOREST.trees) {
        if (T.ri !== ri) continue;
        // firing: a wave through the forest from the left on each big hit, plus a few trees on each beat
        let fire = 0;
        if (lh > -Infinity) { const age = t - lh - (T.x + 200) / 2600; if (age >= 0) fire = Math.max(fire, Math.exp(-age / 0.3) * (age < 1.5 ? 1 : 0)); }
        if (b.beat.i >= 0 && K.hash(T.id, b.beat.i * 5 + 1) < 0.18) fire = Math.max(fire, 0.7 * b.beat.kick);
        if (V.fireOf) fire = Math.max(fire, V.fireOf(T, t));
        const dim = [0.45, 0.75, 1][ri];
        const g = A.tree(ctx, b, T, {
          fire,
          trunk: K.mixHex('#0b3f44', ['#145e60', '#1a7a74', '#1f8f86'][ri], dim), trunkLit: '#2ff2c2', rim: ['#2a8f88', '#3fc4b4', '#7ff7e2'][ri],
          sleeve: K.mixHex('#0b3f44', '#9ff7e6', 0.35 + 0.3 * dim), leaf: ['#1f7f74', '#2fb8a2', '#5ff7d6'][ri], root: '#ffb347', soma: '#2fb8a2',
        });
        geo.push(Object.assign({ T }, g, { p, z }));
      }
      if (V.extraRow) V.extraRow(ctx, ri, geo.filter((q) => q.T.ri === ri));
      ctx.restore();
      // mist in front of the row
      ctx.fillStyle = K.lin(ctx, 0, [380, 470, 600][ri], 0, H, [[0, K.rgba('#0b5a55', 0)], [0.5, K.rgba('#0b5a55', 0.22)], [1, K.rgba('#021a1c', 0.4)]]);
      ctx.fillRect(0, [380, 470, 600][ri], W, H);
    });
    // fireflies (gold) drifting through
    K.field(ctx, { seed: 521, n: 40, t, vx: 12, vy: -10, col: GOLD, alpha: 0.7 + 0.3 * b.hit, size: [1.2, 3.2], wobble: 26 });
    if (V.extra) V.extra(ctx, geo);
    return geo;
  };

  /* ================================================================ WORLD 3: the whole brain (hook3, cortex blue) */
  const BRAIN = (() => {
    // the outline (facing left): a polar blob around (0,0) in a 1 x 0.68 box; the cerebellum and the stem below it
    const out = [];
    for (let i = 0; i < 64; i++) {
      const a = i / 64 * TAU;
      let r = 1 + 0.05 * Math.sin(a * 7) + 0.03 * Math.sin(a * 13 + 1);
      if (a > 0.2 && a < 1.3) r *= 0.9;                // the underside at the back (the temporal notch)
      if (a > 1.8 && a < 2.6) r *= 0.92;
      out.push([Math.cos(a) * r, Math.sin(a) * r * 0.66]);
    }
    // nodes of the network: seeded points inside
    const nodes = [];
    const R = K.rng(4207);
    while (nodes.length < 86) {
      const x = R() * 2 - 1, y = (R() * 2 - 1) * 0.62;
      if ((x * x) / 0.86 + (y * y) / (0.62 * 0.62 * 0.86) < 1) nodes.push({ x, y, id: nodes.length, lobe: x < -0.25 ? 0 : x < 0.2 ? (y < 0.15 ? 1 : 3) : (y < 0.2 ? 2 : 3) });
    }
    const links = [];
    nodes.forEach((n, i) => {
      const near = nodes.map((m, j) => ({ j, d: Math.hypot(m.x - n.x, (m.y - n.y) * 1.3) })).filter((q) => q.j !== i).sort((p, q) => p.d - q.d).slice(0, 3);
      near.forEach((q) => { if (q.j > i && q.d < 0.36) links.push([i, q.j]); });
    });
    // gyri: squiggles in the lobes
    const gyri = [];
    const R2 = K.rng(991);
    for (let g = 0; g < 26; g++) {
      const x = R2() * 1.7 - 0.85, y = (R2() * 2 - 1) * 0.5, pts = [];
      let a = R2() * TAU;
      for (let s = 0; s < 6; s++) { pts.push([x + Math.cos(a) * 0.05 * s, y + Math.sin(a) * 0.05 * s + 0.025 * Math.sin(s * 2.1)]); a += (R2() - 0.5) * 1.6; }
      gyri.push(pts);
    }
    return { out, nodes, links, gyri };
  })();
  A.BRAIN = BRAIN;
  A.LOBE_COL = ['#2f6fff', '#36a6ff', '#7a6bff', '#2fd2e4'];
  A.worldBrain = function (ctx, b, V) {
    const t = b.t, P = b.pal, c = A.hookCues(b);
    K.sky(ctx, P);
    // the space around: rings of light and drifting particles, slow
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = K.rgba('#4fb2ff', 0.08 + 0.06 * b.hit); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(640, 330, 380 + i * 90 + 20 * Math.sin(t * 0.5 + i), 0, TAU); ctx.stroke();
    }
    K.field(ctx, { seed: 611, n: 60, t, vx: -6, vy: -14, col: '#9fd8ff', alpha: 0.45, size: [0.8, 2.4], wobble: 12 });
    ctx.save();
    ctx.translate(640, 360); ctx.scale(V.z, V.z); ctx.translate(-V.cx, -V.cy);
    const S = 330, cx = 640, cy = 290 + 6 * Math.sin(t * 0.6);
    const breath = 1 + 0.012 * Math.sin(t * TAU / 3.47) + 0.015 * b.beat.kick;
    const tx = (p) => [cx + p[0] * S * breath, cy + p[1] * S * breath];
    const outline = BRAIN.out.map(tx);
    // the cerebellum and the stem (behind)
    ctx.fillStyle = '#1b3f9a'; ctx.beginPath(); ctx.ellipse(cx + 0.55 * S, cy + 0.42 * S, 0.3 * S, 0.17 * S, 0.25, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#3a6fd0'; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(cx + 0.55 * S, cy + 0.42 * S, 0.26 * S - i * 12, 0.13 * S - i * 6, 0.25, 0.2, 2.9); ctx.stroke(); }
    ctx.fillStyle = '#16307a'; K.rr(ctx, cx + 0.2 * S, cy + 0.42 * S, 0.16 * S, 0.42 * S, 0.07 * S); ctx.fill();
    // rim and body
    ctx.fillStyle = '#9fd8ff'; K.poly(ctx, outline.map((p) => [p[0] - 4, p[1] - 5])); ctx.fill();
    ctx.fillStyle = K.rad(ctx, cx - 0.3 * S, cy - 0.35 * S, 20, S * 1.3, [[0, '#4f8fff'], [0.55, '#2a5fd8'], [1, '#173a9a']]);
    K.poly(ctx, outline); ctx.fill();
    ctx.save(); K.poly(ctx, outline); ctx.clip();
    // lobes: soft colour areas, lit by the activity
    const hits = V.hits || c.hits, lh = A.lastBefore(hits, t);
    const lobeC = [[-0.55, -0.1], [0.0, -0.32], [0.55, -0.08], [0.05, 0.32]];
    lobeC.forEach((L, i) => {
      const [x, y] = tx(L);
      const wave = (V.lobeLit ? V.lobeLit(i, t) : 0);
      K.glow(ctx, x, y, 0.55 * S, A.LOBE_COL[i], 0.3 + 0.6 * wave);
      if (wave > 0.05) K.glow(ctx, x, y, 0.35 * S, '#ffd34d', 0.35 * wave);
    });
    // gyri
    ctx.strokeStyle = 'rgba(10,30,110,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const g of BRAIN.gyri) { const pts = g.map(tx); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(160,210,255,0.25)'; ctx.lineWidth = 2;
    for (const g of BRAIN.gyri) { const pts = g.map(tx); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0] - 2, p[1] - 3) : ctx.moveTo(p[0] - 2, p[1] - 3))); ctx.stroke(); }
    // the network: activity sweeps across it (a wave from the front on each big hit, a few nodes on each beat)
    const act = BRAIN.nodes.map((n) => {
      let a = 0;
      if (lh > -Infinity) { const age = t - lh - (n.x + 1) * 0.28; if (age >= 0 && age < 1.4) a = Math.max(a, Math.exp(-age / 0.35)); }
      if (b.beat.i >= 0 && K.hash(n.id, b.beat.i * 9 + 2) < 0.22) a = Math.max(a, 0.8 * b.beat.kick);
      if (V.nodeLit) a = Math.max(a, V.nodeLit(n, t));
      return a;
    });
    for (const [i, j] of BRAIN.links) {
      const p = tx([BRAIN.nodes[i].x, BRAIN.nodes[i].y]), q = tx([BRAIN.nodes[j].x, BRAIN.nodes[j].y]);
      const a = Math.min(act[i], act[j]);
      ctx.strokeStyle = K.rgba(a > 0.1 ? GOLD : '#9fd8ff', 0.18 + 0.7 * a); ctx.lineWidth = 1.5 + 3 * a;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    BRAIN.nodes.forEach((n, i) => {
      const p = tx([n.x, n.y]), a = act[i];
      K.dot(ctx, p[0], p[1], 10 + 26 * a, a > 0.15 ? GOLD : '#bfe4ff', 0.35 + 0.65 * a);
      K.dot(ctx, p[0], p[1], 3.5, '#ffffff', 0.6 + 0.4 * a);
    });
    ctx.restore();
    // the rim light on top
    ctx.strokeStyle = K.rgba('#d8ecff', 0.5 + 0.3 * b.hit); ctx.lineWidth = 3; K.poly(ctx, outline); ctx.stroke();
    const geo = { tx, S, cx, cy, act, outline };
    if (V.extra) V.extra(ctx, geo);
    ctx.restore();
    return geo;
  };

  /* ================================================================ WORLD 4: the crowd (finalhook, full spectrum) */
  const CROWD = (() => {
    const rows = [
      { n: 13, y: 250, s: 0.42 }, { n: 10, y: 322, s: 0.55 }, { n: 8, y: 410, s: 0.72 }, { n: 6, y: 520, s: 0.95 }, { n: 5, y: 660, s: 1.2 },
    ];
    const ppl = [];
    rows.forEach((R, ri) => {
      const span = 1500, dx = span / R.n;
      for (let i = 0; i < R.n; i++) ppl.push({ ri, s: R.s, x: -110 + dx * (i + 0.5) + dx * 0.35 * (K.hash(i, 700 + ri) - 0.5) + (ri % 2) * dx * 0.5, y: R.y + 8 * (K.hash(i, 710 + ri) - 0.5), hue: Math.floor(K.hash(i, 720 + ri) * 5), id: ppl.length });
    });
    return { rows, ppl };
  })();
  A.CROWD = CROWD;
  /* one person in the crowd from the chest up: shoulders, arms (up on the beat), the glass head with a coloured brain */
  A.bust = function (ctx, b, p, o) {
    const t = b.t, s = p.s * 300, x = p.x, y = p.y;
    const jump = o.jump || 0, up = o.up === undefined ? 1 : o.up, fire = o.fire || 0, hue = o.hue;
    const yy = y - jump * 0.08 * s;
    const coat = o.coat, rim = o.rim;
    // arms (behind the head when up)
    const armA = (side) => {
      const sh = [x + side * 0.12 * s, yy + 0.02 * s];
      const a1 = -Math.PI / 2 + side * (0.35 + 0.2 * Math.sin(t * 3.1 + p.id + side)) * up + (1 - up) * side * 1.9;
      const el = [sh[0] + Math.cos(a1) * 0.2 * s, sh[1] + Math.sin(a1) * 0.2 * s];
      const a2 = a1 - side * 0.25 * up;
      const hd = [el[0] + Math.cos(a2) * 0.18 * s, el[1] + Math.sin(a2) * 0.18 * s];
      ctx.lineCap = 'round';
      ctx.strokeStyle = rim; ctx.lineWidth = 0.075 * s; ctx.beginPath(); ctx.moveTo(sh[0] - 2, sh[1] - 2); ctx.lineTo(el[0] - 2, el[1] - 2); ctx.lineTo(hd[0] - 2, hd[1] - 2); ctx.stroke();
      ctx.strokeStyle = coat; ctx.lineWidth = 0.07 * s; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(el[0], el[1]); ctx.lineTo(hd[0], hd[1]); ctx.stroke();
      ctx.fillStyle = o.skin; ctx.beginPath(); ctx.arc(hd[0], hd[1], 0.035 * s, 0, TAU); ctx.fill();
      return hd;
    };
    const hL = armA(-1), hR = armA(1);
    // the torso (a rounded block) and the neck
    ctx.fillStyle = rim; K.rr(ctx, x - 0.17 * s - 2, yy - 0.03 * s - 2, 0.34 * s, 0.5 * s, 0.12 * s); ctx.fill();
    ctx.fillStyle = coat; K.rr(ctx, x - 0.17 * s, yy - 0.03 * s, 0.34 * s, 0.5 * s, 0.12 * s); ctx.fill();
    ctx.fillStyle = o.skin; K.rr(ctx, x - 0.035 * s, yy - 0.09 * s, 0.07 * s, 0.08 * s, 0.03 * s); ctx.fill();
    // the head
    const hx = x, hy = yy - 0.19 * s, hr = 0.115 * s;
    A.head(ctx, hx, hy, hr, {
      glass: '#d8e4ff', edgeLit: fire,
      inner: (c2, X, Y, r) => {
        A.brain(c2, X, Y, r * 0.82, K.mixHex('#3a2a6a', hue, 0.45 + 0.55 * fire), 0.9);
        if (fire > 0.02) { K.dot(c2, X, Y, r * (1.2 + 0.6 * fire), hue, 0.9 * fire); K.dot(c2, X, Y, r * 0.4, '#ffffff', fire); }
      },
    });
    if (fire > 0.02) K.dot(ctx, hx, hy, hr * (2.6 + 1.6 * fire), hue, 0.75 * fire);
    return { hx, hy, hr, hands: [hL, hR] };
  };
  A.worldCrowd = function (ctx, b, V) {
    const t = b.t, P = b.pal, c = A.hookCues(b), X = P.extra || ['#ff3f6c', '#ffd34d', '#3dffb5', '#3db8ff', '#b05bff'];
    K.sky(ctx, P);
    // the night above: sweeping beams in the five hues, from the top
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const bx = 140 + i * 250, an = 0.45 * Math.sin(t * (0.5 + 0.13 * i) + i * 1.3) + (V.beamTilt || 0);
      const L = 900, ex = bx + Math.sin(an) * L, ey = Math.cos(an) * L;
      ctx.fillStyle = K.lin(ctx, bx, -40, ex, ey, [[0, K.rgba(X[i], 0.32 + 0.25 * b.hit)], [1, K.rgba(X[i], 0)]]);
      ctx.beginPath(); ctx.moveTo(bx - 10, -40); ctx.lineTo(bx + 10, -40); ctx.lineTo(ex + 110, ey); ctx.lineTo(ex - 110, ey); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    K.dot(ctx, 640, 250, 620, X[(Math.max(0, b.bar.i) % 5)], 0.3 + 0.3 * b.hit);
    K.dot(ctx, 640, 230, 300, '#ffffff', 0.14 + 0.2 * b.hit);
    K.field(ctx, { seed: 811, n: 50, t, vx: 10, vy: 40 + 60 * b.energy, col: '#ffffff', alpha: 0.5, size: [1, 2.6], wobble: 30 });
    for (let i = 0; i < 5; i++) K.field(ctx, { seed: 821 + i, n: 9, t, vx: -14, vy: 50 + 50 * b.energy, col: X[i], alpha: 0.85, size: [1.6, 3.4], wobble: 40 });
    ctx.save();
    ctx.translate(640, 360); ctx.scale(V.z, V.z); ctx.translate(-V.cx, -V.cy);
    const hits = V.hits || c.hits, lh = A.lastBefore(hits, t);
    const heads = [];
    // the rows, back to front; the back rows are smaller, hazier
    for (let ri = 0; ri < CROWD.rows.length; ri++) {
      const dim = [0.45, 0.6, 0.75, 0.9, 1][ri];
      for (const p of CROWD.ppl) {
        if (p.ri !== ri) continue;
        // firing: a wave across the crowd on every big hit (from the centre out), plus beat sparks, plus the variant's own
        let fire = 0;
        if (lh > -Infinity) { const age = t - lh - Math.abs(p.x - 640) / 2400; if (age >= 0 && age < 1.6) fire = Math.exp(-age / 0.4); }
        if (b.beat.i >= 0 && K.hash(p.id, b.beat.i * 7 + 3) < 0.34) fire = Math.max(fire, 0.85 * Math.exp(-(t - b.beat.t0) / 0.35));
        if (V.fireOf) fire = Math.max(fire, V.fireOf(p, t));
        const jump = b.beat.kick * (0.6 + 0.4 * K.hash(p.id, 3)) * (V.jump === undefined ? 1 : V.jump);
        const up = V.upOf ? V.upOf(p, t) : 0.55 + 0.45 * K.smooth(K.clamp(b.energy * 1.4));
        const hue = X[p.hue];
        const g = A.bust(ctx, b, p, {
          jump, up, fire, hue,
          coat: K.mixHex('#140a30', K.mixHex(X[(p.hue + 2) % 5], '#2a1060', 0.35), dim), rim: K.mixHex('#140a30', hue, 0.8 * dim), skin: K.mixHex('#20103a', '#c98f7a', dim),
        });
        heads.push(Object.assign({ p, fire }, g));
      }
      // haze between the rows
      ctx.fillStyle = K.rgba('#2a0a5e', 0.16); ctx.fillRect(-400, CROWD.rows[ri].y + 40, 2100, 900);
    }
    if (V.extra) V.extra(ctx, heads);
    ctx.restore();
    return heads;
  };

  A.world = (ctx, b, kind, V) => (kind === 'forest' ? A.worldForest(ctx, b, V) : kind === 'brain' ? A.worldBrain(ctx, b, V) : kind === 'crowd' ? A.worldCrowd(ctx, b, V) : A.worldNeuron(ctx, b, V));

  /* ================================================================ the hook-spike scene */
  /* each spike shot sees the world from its own angle (k alternates within a hook) */
  const SPIKE_VIEW = {
    neuron: { call: [{ z: 1.25, cx: 520, cy: 300 }, { z: 1.7, cx: 820, cy: 300 }], hit: [{ z: 2.1, cx: 330, cy: 250 }], math: [{ z: 1.05, cx: 640, cy: 330 }] },
    forest: { call: [{ z: 1.0, cx: 640, cy: 360 }, { z: 1.35, cx: 500, cy: 380 }], hit: [{ z: 1.6, cx: 800, cy: 420 }], math: [{ z: 1.1, cx: 700, cy: 360 }] },
    brain: { call: [{ z: 1.15, cx: 640, cy: 330 }, { z: 1.7, cx: 470, cy: 290 }], hit: [{ z: 2.0, cx: 760, cy: 300 }], math: [{ z: 1.0, cx: 640, cy: 350 }] },
    crowd: { call: [{ z: 1.0, cx: 640, cy: 360 }, { z: 1.3, cx: 560, cy: 420 }], hit: [{ z: 1.55, cx: 760, cy: 440 }], math: [{ z: 1.05, cx: 640, cy: 380 }] },
  };
  A.scopeOpts = (b, c, extra) => Object.assign({
    base: 432, thrH: 74, top: 44, pen: 860, v: 520, hits: c.hits, beats: c.beats.filter((x) => !c.hits.some((h) => Math.abs(h - x) < 0.3)),
    beamFrom: b.shot.start - 0.05,
  }, extra || {});
  AP.scenes['hook-spike'] = {
    draw(ctx, b) {
      const c = A.hookCues(b), kind = A.worldOf(b), v = b.opts.v || 'call';
      const views = SPIKE_VIEW[kind][v] || SPIKE_VIEW[kind].call;
      const k = c.calls.findIndex((x) => Math.abs(x - snapT(b.shot.start)) < 0.03);
      const view = Object.assign({}, views[(k >= 0 ? k : 0) % views.length]);
      view.z *= 1 + 0.03 * b.p;                                             // a slow push inside the world
      view.px = -30 * b.p;
      A.world(ctx, b, kind, view);
      // the world steps back a little so the gold reads, then the motif
      K.stepBack(ctx, 0.28, b.pal);
      const o = A.scopeOpts(b, c);
      if (v === 'math') {
        // summation: "brain's" and "own" each add a step that holds; "math" crosses the line and fires
        const until = c.math + 0.03;
        o.sum = [{ t: c.brains, h: 0.42 * o.thrH, until }, { t: c.own, h: 0.4 * o.thrH, until }];
        o.beats = o.beats.filter((x) => x < c.brains - 0.3 || x > c.math + 0.2);
      }
      A.motif(ctx, b, o);
      K.vignette(ctx, 0.35);
    },
  };
})();
