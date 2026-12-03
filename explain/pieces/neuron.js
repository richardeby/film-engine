/* ============================================================================
   explain/pieces/neuron.js [explain-lab]: one neuron, left to right: branching
   dendrites, the cell body (soma) with its nucleus, the axon hillock and
   initial segment, the axon wrapped in myelin segments with gaps between them
   (the nodes of Ranvier), and the axon terminals, whose boutons touch a
   dendrite of the next neuron.
   ----------------------------------------------------------------------------
   Units are px at scale 1 (soma at 0,0; the axon runs to x ~ 1780; the next
   neuron's dendrite is at x ~ 2000).
   EXPLAIN.neuron.N                       the geometry (fixed, seeded)
   EXPLAIN.neuron.draw(ctx, V, o)         o: {t, alpha, grow (0..1 dendrites
       build on from the soma out), inputs: [{leaf, t0, dur}] (signals running
       from dendrite tips to the soma), fire (time the neuron fires), dt
       (seconds per jump), next (0..1 show the next neuron), labelsOff}
   EXPLAIN.neuron.level(o, t)             summed input {v, theta} for a gauge
   EXPLAIN.neuron.lead(o, t)              x of the impulse's leading edge
   EXPLAIN.neuron.anchor(name, V, k)      screen point on a named part
   Saltatory conduction: the impulse is regenerated only at the axon initial
   segment and at each node (a flash, sodium ions flowing in), and runs fast
   and faint under each myelin segment to the next node.
   ========================================================================== */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const SOMA_R = 40, AX0 = 78, SEG0 = 130, SEG_L = 150, GAP = 16, NSEG = 10, AX_W = 4.6, MY_W = 15;
  const ay = (x) => 9 * Math.sin((x - AX0) / 300);            // the axon's gentle wave
  const SEG_END = SEG0 + (NSEG - 1) * (SEG_L + GAP) + SEG_L;   // end of the last myelin segment
  const AX_END = SEG_END + 26;

  /* dendrites: seven primary branches, each forking three times */
  const DEND = [];
  (() => {
    const R = F.rng(77);
    const prim = [180, 150, 208, 122, 238, 96, 266, 300].map((d) => d * Math.PI / 180);
    const grow = (x, y, ang, len, w, depth, parent, d0) => {
      const bend = (R() - 0.5) * 0.45;
      const mx = x + Math.cos(ang + bend * 0.5) * len * 0.5, my = y + Math.sin(ang + bend * 0.5) * len * 0.5;
      const ex = x + Math.cos(ang + bend) * len, ey = y + Math.sin(ang + bend) * len;
      const idx = DEND.length;
      DEND.push({ pts: F.sample([[x, y], [mx, my], [ex, ey]], false, 6), w, depth, parent, d0, len, kids: [], spines: [] });
      if (parent >= 0) DEND[parent].kids.push(idx);
      if (depth >= 2) for (let i = 0; i < 3; i++) { const u = 0.2 + R() * 0.7, s = R() < 0.5 ? -1 : 1; DEND[idx].spines.push([u, s, 3 + R() * 3]); }
      if (depth < 3) {
        const sp = 0.32 + R() * 0.25;
        grow(ex, ey, ang + bend - sp, len * (0.6 + R() * 0.15), w * 0.62, depth + 1, idx, d0 + len);
        grow(ex, ey, ang + bend + sp, len * (0.6 + R() * 0.15), w * 0.62, depth + 1, idx, d0 + len);
      }
    };
    for (const a of prim) grow(Math.cos(a) * SOMA_R * 0.8, Math.sin(a) * SOMA_R * 0.8, a, a === prim[7] ? 70 : 92 + R() * 28, a === prim[7] ? 10 : 14, a === prim[7] ? 1 : 0, -1, 0);
  })();
  const LEAVES = DEND.map((d, i) => i).filter((i) => DEND[i].kids.length === 0);
  const MAXD = Math.max(...DEND.map((d) => d.d0 + d.len));
  /* path from a leaf to the soma centre */
  const leafPath = (leaf) => { const out = []; let i = leaf; while (i >= 0) { out.push(...DEND[i].pts.slice().reverse()); i = DEND[i].parent; } out.push([0, 0]); return F.poly(out); };
  const LEAF_PATHS = {};
  const pathOf = (leaf) => LEAF_PATHS[leaf] || (LEAF_PATHS[leaf] = leafPath(leaf));

  /* the axon's firing sites: the initial segment, then each node of Ranvier */
  const SITES = [AX0 + 26];
  for (let k = 0; k < NSEG - 1; k++) SITES.push(SEG0 + k * (SEG_L + GAP) + SEG_L + GAP / 2);
  SITES.push(SEG_END + 12);
  const NODES = SITES.slice(1, NSEG);                         // the gaps between segments
  /* terminals: four branches from the axon's end to boutons on the next neuron's dendrite */
  const NEXT_D = [[2010, -300], [1996, -150], [2001, 0], [1996, 140], [2010, 300]];
  const NEXT_P = F.poly(F.sample(NEXT_D, false, 10));
  const BOUTONS = [[-150, 0], [-52, 0], [42, 0], [140, 0]].map(([yy]) => { let best = null; for (const p of NEXT_P.pts) if (!best || Math.abs(p[1] - yy) < Math.abs(best[1] - yy)) best = p; return [best[0] - 25, best[1]]; });
  const TERM = BOUTONS.map((b, i) => F.poly(F.sample([[AX_END, ay(AX_END)], [AX_END + 60, ay(AX_END) + (b[1] - ay(AX_END)) * 0.35], [b[0] - 60, b[1] - (i - 1.5) * 6], [b[0] - 14, b[1]]], false, 8)));
  const NEXT_SOMA = [2265, 30];
  const N = { DEND, LEAVES, SITES, NODES, BOUTONS, TERM, NEXT_D, NEXT_SOMA, SOMA_R, AX0, SEG0, SEG_L, GAP, NSEG, SEG_END, AX_END, ay, MAXD };

  /* the impulse schedule: site j fires at fire + j*dt; the terminals light after the last node */
  const siteT = (o, j) => o.fire + j * (o.dt || 0.4);
  function lead(o, t) {
    if (o.fire === undefined || t < o.fire) return AX0;
    const j = (t - o.fire) / (o.dt || 0.4);
    if (j >= SITES.length - 1) return Math.min(BOUTONS[1][0], SITES[SITES.length - 1] + (j - SITES.length + 1) * 260);
    const k = Math.floor(j), f = j - k;
    return F.lerp(SITES[k], SITES[k + 1], F.ease.inOut(Math.min(1, f * 1.6)));
  }
  const termT = (o) => siteT(o, SITES.length - 1);
  function level(o, t) {
    const ins = o.inputs || []; let v = 0;
    for (const i of ins) { const ta = i.t0 + i.dur; if (t >= ta) v += 0.34 * Math.exp(-(t - ta) / 1.6); }
    const last = ins.length ? ins[ins.length - 1].t0 + ins[ins.length - 1].dur : 0;
    let vt = 0; for (const i of ins) { const ta = i.t0 + i.dur; vt += 0.34 * Math.exp(-(last - ta) / 1.6); }
    const theta = vt - 0.06;
    return { v, theta, fired: o.fire !== undefined && t >= o.fire };
  }

  function draw(ctx, V, o = {}) {
    const t = o.t || 0, A = o.alpha !== undefined ? o.alpha : 1; if (A <= 0) return;
    const s = V.s, P = (p) => [V.ox + p[0] * s, V.oy + p[1] * s];
    const grow = o.grow !== undefined ? o.grow : 1;
    ctx.save(); ctx.globalAlpha = A; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const _parts0=EX.parts.begin(ctx, 'next', 'region', undefined);
    // the next neuron (behind), in blue
    const nx = o.next !== undefined ? o.next : 1;
    if (nx > 0) {
      ctx.save(); ctx.globalAlpha = A * nx;
      ctx.strokeStyle = '#3a63c4'; ctx.lineWidth = 34 * s; ctx.beginPath(); F.spline(ctx, F.map(NEXT_D, V)); ctx.stroke();
      ctx.lineWidth = 30 * s; ctx.beginPath(); F.spline(ctx, F.map([[2000, 10], [2120, 18], [NEXT_SOMA[0], NEXT_SOMA[1]]], V)); ctx.stroke();
      ctx.strokeStyle = F.rgba('#a9c4ff', 0.25); ctx.lineWidth = 10 * s; ctx.beginPath(); F.spline(ctx, F.map(NEXT_D.map((p) => [p[0] - 7, p[1]]), V)); ctx.stroke();
      const sp = P(NEXT_SOMA); const g = ctx.createRadialGradient(sp[0] - 12 * s, sp[1] - 12 * s, 4 * s, sp[0], sp[1], 52 * s);
      g.addColorStop(0, '#6f93ea'); g.addColorStop(1, '#3456b0'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sp[0], sp[1], 50 * s, 0, F.TAU); ctx.fill();
      ctx.fillStyle = '#26408c'; ctx.beginPath(); ctx.arc(sp[0] + 4 * s, sp[1] + 2 * s, 18 * s, 0, F.TAU); ctx.fill();
      for (const [a, l] of [[-0.9, 150], [0.8, 160], [0.1, 190]]) { ctx.strokeStyle = '#3a63c4'; ctx.lineWidth = 16 * s; ctx.beginPath(); F.spline(ctx, F.map([NEXT_SOMA, [NEXT_SOMA[0] + Math.cos(a) * l * 0.55, NEXT_SOMA[1] + Math.sin(a) * l * 0.55 + 12], [NEXT_SOMA[0] + Math.cos(a) * l, NEXT_SOMA[1] + Math.sin(a) * l]], V)); ctx.stroke(); }
      ctx.restore();
    }
    EX.parts.end(_parts0);
    // dendrites (tapered tubes with a lit edge and spines), built on from the soma outward
    for (const d of DEND) {const _parts1=EX.parts.begin(ctx, 'dendrite-' + DEND.indexOf(d), 'region', undefined);try {
      const g0 = d.d0 / MAXD, g1 = (d.d0 + d.len) / MAXD, gp = EX.parts.progress(F.clamp((grow * 1.15 - g0) / (g1 - g0 + 1e-6)));
      if (gp <= 0) continue;
      const Pd = F.poly(F.map(d.pts, V)), pts = F.sub(Pd, 0, F.ease.out(gp));
      ctx.strokeStyle = C.teal; ctx.lineWidth = Math.max(1.2, d.w * s * 0.82); ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
      ctx.strokeStyle = F.rgba(C.tealLt, 0.5); ctx.lineWidth = Math.max(0.8, d.w * s * 0.28); ctx.beginPath(); F.line(ctx, pts.map((p) => [p[0] - d.w * s * 0.15, p[1] - d.w * s * 0.18])); ctx.stroke();
      if (gp >= 1) for (const [u, sg, l] of d.spines) {
        const q = F.at(Pd, u), nxp = -q[3] * sg, nyp = q[2] * sg;
        ctx.strokeStyle = C.teal; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + nxp * l * s * 1.6, q[1] + nyp * l * s * 1.6); ctx.stroke();
        ctx.fillStyle = C.tealLt; ctx.beginPath(); ctx.arc(q[0] + nxp * l * s * 1.9, q[1] + nyp * l * s * 1.9, Math.max(1, 2.6 * s), 0, F.TAU); ctx.fill();
      }
    }finally{EX.parts.end(_parts1);}}
    // the axon core (under the myelin)
    const axPts = []; for (let x = AX0; x <= AX_END; x += 12) axPts.push([x, ay(x)]);
    const AXP = F.map(axPts, V);
    const _parts2=EX.parts.begin(ctx, 'axon', 'edge', undefined);
    if(EX.parts.enabled(ctx)) {
      const cuts=[AX0,...NODES.flatMap(x=>[x-GAP/2,x+GAP/2]),AX_END];
      for(let k=0;k<cuts.length-1;k++){const gap=k%2===1;const token=EX.parts.begin(ctx,gap?'node-'+((k-1)/2):'core-'+(k/2),'edge');
        const pts=F.map([[cuts[k],ay(cuts[k])],...axPts.filter(p=>p[0]>cuts[k]&&p[0]<cuts[k+1]),[cuts[k+1],ay(cuts[k+1])]],V);
        ctx.strokeStyle='#2b9f98';ctx.lineWidth=AX_W*2*s;ctx.beginPath();F.line(ctx,pts);ctx.stroke();
        ctx.strokeStyle=F.rgba(C.tealLt,0.55);ctx.lineWidth=AX_W*.7*s;ctx.beginPath();F.line(ctx,pts.map(p=>[p[0],p[1]-AX_W*.45*s]));ctx.stroke();EX.parts.end(token);
      }
    } else {
      ctx.strokeStyle = '#2b9f98'; ctx.lineWidth = AX_W * 2 * s; ctx.beginPath(); F.line(ctx, AXP); ctx.stroke();
    ctx.strokeStyle = F.rgba(C.tealLt, 0.55); ctx.lineWidth = AX_W * 0.7 * s; ctx.beginPath(); F.line(ctx, AXP.map((p) => [p[0], p[1] - AX_W * 0.45 * s])); ctx.stroke();
    
    }
EX.parts.end(_parts2);
// terminal branches and boutons
    for (let i = 0; i < TERM.length; i++) {const _parts3=EX.parts.begin(ctx, 'terminal-' + i, 'region', undefined);try {
      const pts = F.map(TERM[i].pts, V);
      ctx.strokeStyle = '#2b9f98'; ctx.lineWidth = AX_W * 1.7 * s; ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
      const b = P(BOUTONS[i]); const g = ctx.createRadialGradient(b[0] - 6 * s, b[1] - 6 * s, 2 * s, b[0], b[1], 22 * s);
      g.addColorStop(0, '#7fe3d6'); g.addColorStop(1, '#2a9a93'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(b[0], b[1], 21 * s, 18 * s, 0, 0, F.TAU); ctx.fill();
    }finally{EX.parts.end(_parts3);}}
    const _parts4=EX.parts.begin(ctx, 'hillock', 'region', undefined);
    // the hillock (a cone from the soma into the axon)
    ctx.fillStyle = C.teal; ctx.beginPath(); const h = [[SOMA_R * 0.7, -17], [AX0 + 4, ay(AX0) - AX_W], [AX0 + 4, ay(AX0) + AX_W], [SOMA_R * 0.7, 17]].map(P);
    ctx.moveTo(h[0][0], h[0][1]); ctx.quadraticCurveTo(P([SOMA_R + 14, -6])[0], P([SOMA_R + 14, -6])[1], h[1][0], h[1][1]); ctx.lineTo(h[2][0], h[2][1]); ctx.quadraticCurveTo(P([SOMA_R + 14, 6])[0], P([SOMA_R + 14, 6])[1], h[3][0], h[3][1]); ctx.closePath(); ctx.fill();
    EX.parts.end(_parts4);
    // myelin segments: pale, fatty, wrapped (faint wrap lines)
    for (let k = 0; k < NSEG; k++) {const _parts5=EX.parts.begin(ctx, 'myelin-' + k, 'region', undefined, 'axon');try {
      const x0 = SEG0 + k * (SEG_L + GAP), x1 = x0 + SEG_L, a = P([x0 + MY_W * 0.6, ay(x0)]), b = P([x1 - MY_W * 0.6, ay(x1)]);
      const g = ctx.createLinearGradient(a[0], a[1] - MY_W * s, a[0], a[1] + MY_W * s);
      g.addColorStop(0, '#f1f6ff'); g.addColorStop(0.55, '#c6d6f6'); g.addColorStop(1, '#8ea6d8');
      ctx.fillStyle = g; ctx.beginPath(); F.capsule(ctx, a[0], a[1], b[0], b[1], MY_W * s); ctx.fill();
      ctx.strokeStyle = F.rgba('#7d93c8', 0.45); ctx.lineWidth = Math.max(1, 1.6 * s);
      for (let w = 1; w < 6; w++) { const xx = x0 + w * SEG_L / 6, c = P([xx, ay(xx)]); ctx.beginPath(); ctx.moveTo(c[0] - 5 * s, c[1] - MY_W * s * 0.85); ctx.lineTo(c[0] + 5 * s, c[1] + MY_W * s * 0.85); ctx.stroke(); }
    }finally{EX.parts.end(_parts5);}}
    const _parts6=EX.parts.begin(ctx, 'surface', 'edge', undefined, 'axon');
    // the axon core shows faintly through the myelin (it runs inside every segment)
    if(EX.parts.enabled(ctx)) {
      const cuts=[AX0,...NODES.flatMap(x=>[x-GAP/2,x+GAP/2]),AX_END];
      for(let k=0;k<cuts.length-1;k++){const x0=Math.max(cuts[k],SEG0),x1=Math.min(cuts[k+1],SEG_END);if(x1<=x0)continue;
        EX.parts.fragment(ctx,'axon/'+(k%2?'node-'+((k-1)/2):'core-'+(k/2)),'edge','axon',()=>{
          const pts=F.map([[x0,ay(x0)],...axPts.filter(p=>p[0]>x0&&p[0]<x1),[x1,ay(x1)]],V);
          ctx.strokeStyle=F.rgba('#2b9f98',.55);ctx.lineWidth=AX_W*1.6*s;ctx.beginPath();F.line(ctx,pts);ctx.stroke();
        });
      }
    } else { ctx.strokeStyle = F.rgba('#2b9f98', 0.55); ctx.lineWidth = AX_W * 1.6 * s; ctx.beginPath(); F.line(ctx, AXP.filter((p, i) => axPts[i][0] >= SEG0 && axPts[i][0] <= SEG_END)); ctx.stroke(); }
    EX.parts.end(_parts6);
    // the cell body with its nucleus
    const so = P([0, 0]);
    const blob = []; for (let i = 0; i < 12; i++) { const a = i / 12 * F.TAU, r = SOMA_R * (1 + 0.07 * Math.sin(3 * a + 0.7) + 0.02 * Math.sin(t * 1.4 + i)); blob.push([so[0] + Math.cos(a) * r * s, so[1] + Math.sin(a) * r * s]); }
    const _parts7=EX.parts.begin(ctx, 'soma', 'region', undefined);
    if(EX.parts.enabled(ctx)) EX.parts.outline(ctx,F.sample(blob,true,12));
    const sg = ctx.createRadialGradient(so[0] - 14 * s, so[1] - 16 * s, 4 * s, so[0], so[1], SOMA_R * 1.1 * s);
    sg.addColorStop(0, '#86eadc'); sg.addColorStop(0.6, C.teal); sg.addColorStop(1, '#1e7f86');
    ctx.fillStyle = sg; ctx.beginPath(); F.spline(ctx, blob, true); ctx.fill();
    EX.parts.part(ctx,'nucleus','region',()=>{
    ctx.fillStyle = '#1b6672'; ctx.beginPath(); ctx.arc(so[0] - 5 * s, so[1] - 2 * s, 15 * s, 0, F.TAU); ctx.fill();
    if(EX.parts.enabled(ctx)) EX.parts.outline(ctx,Array.from({length:97},(_,i)=>[so[0]+(-5+Math.cos(i/96*F.TAU)*15)*s,so[1]+(-2+Math.sin(i/96*F.TAU)*15)*s]));
    EX.parts.part(ctx,'nucleolus','region',()=>{
    ctx.fillStyle = '#6fd6c9'; ctx.beginPath(); ctx.arc(so[0] - 9 * s, so[1] - 6 * s, 4.5 * s, 0, F.TAU); ctx.fill();
    if(EX.parts.enabled(ctx)) EX.parts.outline(ctx,Array.from({length:97},(_,i)=>[so[0]+(-9+Math.cos(i/96*F.TAU)*4.5)*s,so[1]+(-6+Math.sin(i/96*F.TAU)*4.5)*s]));
    });
    });

    EX.parts.end(_parts7);
    // ---- signals ----
    // inputs: graded signals from dendrite tips to the soma
    for (const inp of o.inputs || []) {const _parts8=EX.parts.begin(ctx, 'input-' + inp.leaf, 'mark', undefined);try {
      const u = (t - inp.t0) / inp.dur; if (u <= 0 || u > 1.25) continue;
      const Pp = pathOf(inp.leaf), pts = F.poly(F.map(Pp.pts, V));
      F.spark(ctx, pts, Math.min(u, 1), 0.18, C.amber, Math.max(1.5, 3.2 * s), A * (u > 1 ? 1 - (u - 1) * 4 : 1) * (0.75 + 0.25 * (1 - u)));
      if (u >= 1) { F.glow(ctx, so[0], so[1], 90 * s, C.amber, 0.35 * (1 - (u - 1) * 4) * A); }
    }finally{EX.parts.end(_parts8);}}
    if (o.fire !== undefined && t >= o.fire - 0.001) {
      const dt = o.dt || 0.4;
      // the soma and hillock flash as it fires
      const _parts9=EX.parts.begin(ctx, 'flash', 'mark', undefined, 'soma');
    const f0 = Math.exp(-(t - o.fire) / 0.35);
      F.glow(ctx, so[0] + 40 * s, so[1], 150 * s, C.amber, 0.7 * f0 * A);
      F.ring(ctx, so[0], so[1], SOMA_R * s, SOMA_R * 4 * s, F.clamp((t - o.fire) / 0.8), C.amber, 4, A);
      EX.parts.end(_parts9);
    for (let j = 0; j < SITES.length; j++) {const _parts10=EX.parts.begin(ctx, 'site-' + j, 'mark', undefined, j===0?'hillock':j<SITES.length-1?'axon/node-'+(j-1):'axon');try {
        const ts = siteT(o, j); if (t < ts) break;
        const x = SITES[j], c = P([x, ay(x)]), age = t - ts, fl = Math.exp(-age / 0.28);
        // the under-myelin run to the next site (fast, faint)
        if (j < SITES.length - 1 && age < dt * 1.2) {
          const x2 = SITES[j + 1], hu = F.clamp(age / (dt * 0.62));
          const xs = []; for (let xx = x; xx <= F.lerp(x, x2, hu); xx += 8) xs.push([xx, ay(xx)]);
          if (xs.length > 1) F.glowStroke(ctx, F.map(xs, V), C.amber, Math.max(1.5, 2.4 * s), A * 0.55 * (1 - F.clamp((age - dt * 0.62) / (dt * 0.6))), null);
        }
        // the regenerated impulse at this site: a bright flash, sodium ions flowing in
        F.glow(ctx, c[0], c[1], 75 * s, C.amber, 0.9 * fl * A);
        F.glow(ctx, c[0], c[1], 22 * s, C.amberCore, 0.95 * fl * A);
        F.ring(ctx, c[0], c[1], 14 * s, 70 * s, F.clamp(age / 0.6), C.amber, 3, A);
        if (age < 0.4) for (let i = 0; i < 6; i++) {
          const ang = i / 6 * F.TAU + 0.4, r = F.lerp(46, 6, F.ease.inOut(age / 0.4)) * s;
          ctx.fillStyle = F.rgba(C.amberCore, 0.9 * A * (1 - age / 0.4 * 0.5)); ctx.beginPath(); ctx.arc(c[0] + Math.cos(ang) * r * 0.55, c[1] + Math.sin(ang) * r, Math.max(1.5, 3.2 * s), 0, F.TAU); ctx.fill();
        }
        // a warm afterglow while the site recovers
        if (age < 2.5) F.glow(ctx, c[0], c[1], 34 * s, C.coral, 0.25 * (1 - age / 2.5) * A);
      }finally{EX.parts.end(_parts10);}}
      // the terminals: the impulse spreads into each branch and lights the boutons
      const tt = termT(o);
      if (t >= tt) for (let i = 0; i < TERM.length; i++) {const _parts11=EX.parts.begin(ctx, 'signal', 'mark', undefined, 'terminal-'+i);try {
        const u = (t - tt) / 0.5, pts = F.poly(F.map(TERM[i].pts, V));
        if (u <= 1.3) F.spark(ctx, pts, Math.min(u, 1.3), 0.35, C.amber, Math.max(1.5, 3 * s), A);
        if (u >= 1) { const b = P(BOUTONS[i]); F.glow(ctx, b[0], b[1], 60 * s, C.amber, 0.65 * Math.min(1, (u - 1) * 3) * A * (0.85 + 0.15 * Math.sin(t * 5 + i))); }
      }finally{EX.parts.end(_parts11);}}
    }
    ctx.restore();
  }

  const ANCH = { soma: [0, 0], hillock: [AX0 - 12, 0], axon: [SEG0 + 2 * (SEG_L + GAP) + SEG_L * 0.5, 0], dendrite: null };
  function anchor(name, V, k = 0) {
    let p;
    if (name === 'soma') p = [-6, -SOMA_R * 0.75];
    else if (name === 'dendrite') { const d = DEND[DEND.findIndex((q) => q.depth === 1 && q.pts[0][0] < -60 && q.pts[0][1] < -20)]; p = F.at(F.poly(d.pts), 0.5); }
    else if (name === 'node') { const x = NODES[k]; p = [x, ay(x)]; }
    else if (name === 'myelin') { const x = SEG0 + k * (SEG_L + GAP) + SEG_L * 0.5; p = [x, ay(x) - MY_W * 0.9]; }
    else if (name === 'axon') { const x = SEG0 + k * (SEG_L + GAP) + SEG_L * 0.5; p = [x, ay(x)]; }
    else if (name === 'bouton') p = BOUTONS[k];
    else if (name === 'site') { const x = SITES[k]; p = [x, ay(x)]; }
    else p = ANCH[name] || [0, 0];
    return [V.ox + p[0] * V.s, V.oy + p[1] * V.s];
  }
  /* leaves spread around the tree, for input signals */
  const pickLeaves = (n) => { const out = []; const step = LEAVES.length / n; for (let i = 0; i < n; i++) out.push(LEAVES[Math.floor(i * step + step * 0.37)]); return out; };

  EX.neuron = { N, draw, level, lead, anchor, pickLeaves, siteT, termT };
  EX.parts.attach(EX.neuron, 'neuron', 2);
  EX.pieces.neuron = EX.neuron;
})();
