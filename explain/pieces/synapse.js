/* ============================================================================
   explain/pieces/synapse.js [explain-lab]: a chemical synapse, side-on.
   ----------------------------------------------------------------------------
   Left: the axon terminal (teal), full of vesicles that hold neurotransmitter
   molecules. Middle: the synaptic cleft, the narrow gap. Right: the next neuron
   (blue), with receptors in its membrane facing the cleft.
   When the impulse arrives (o.arrive), docked vesicles fuse with the membrane
   one after another and release their molecules, which drift across the cleft
   and bind to receptors; each bound receptor opens and lets ions in, and the
   next neuron's membrane lights up and carries a signal away (o.post).
   Units are px at scale 1, the cleft's centre at 0,0.
   EXPLAIN.synapse.draw(ctx, V, o)   o: {t, alpha, arrive (time), speed (1)}
   EXPLAIN.synapse.anchor(name, V)   terminal | vesicle | transmitter | cleft | receptor | next
   EXPLAIN.synapse.firstBind(o)      the time the first molecule binds
   ========================================================================== */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const MX = 24;   // membranes at x = -MX (terminal) and +MX (next neuron)
  const TERM = [[-760, -70], [-600, -200], [-380, -290], [-150, -275], [-46, -170], [-MX, -60], [-MX, 60], [-46, 170], [-150, 275], [-380, 290], [-600, 200], [-760, 70]];
  const POST = [[MX, -60], [MX, 60], [44, 175], [150, 300], [420, 360], [800, 360], [800, -360], [420, -360], [150, -300], [44, -175]];
  const DOCK = [-100, -36, 28, 92];
  const VES = (() => {
    const R = F.rng(9), out = DOCK.map((y) => ({ x: -MX - 27, y, r: 23, docked: true }));
    let guard = 0;
    while (out.length < 16 && guard++ < 4000) {
      const x = -360 + R() * 290, y = -215 + R() * 430, r = 21 + R() * 5;
      if (out.some((v) => Math.hypot(v.x - x, v.y - y) < v.r + r + 8)) continue;
      if (x > -70 && Math.abs(y) < 140) continue;
      out.push({ x, y, r, docked: false });
    }
    for (const v of out) { v.mol = []; for (let i = 0; i < 7; i++) { const a = i / 7 * F.TAU + R(), d = R() * 0.55; v.mol.push([Math.cos(a) * d, Math.sin(a) * d]); } v.ph = R() * F.TAU; }
    return out;
  })();
  const REC = [-110, -66, -22, 22, 66, 110];
  /* the molecules each docked vesicle releases, with the receptor each one drifts to */
  const MOL = (() => {
    const R = F.rng(21), out = [];
    DOCK.forEach((y, vi) => {
      for (let i = 0; i < 7; i++) {
        const rec = REC.reduce((b, r) => (Math.abs(r - (y + (R() - 0.5) * 90)) < Math.abs(b - y) ? r : b), REC[0]);
        out.push({ vi, y0: y + (R() - 0.5) * 22, rec: i < 3 ? REC[(vi + i) % REC.length] : rec, bind: i < 3, dur: 0.75 + R() * 0.6, ph: R() * F.TAU, amp: 10 + R() * 14, y1: (R() - 0.5) * 200 });
      }
    });
    return out;
  })();
  const fuseT = (o, vi) => o.arrive + (0.35 + vi * 0.2) / (o.speed || 1);
  const molT = (o, m) => fuseT(o, m.vi) + 0.12;
  const firstBind = (o) => Math.min(...MOL.filter((m) => m.bind).map((m) => molT(o, m) + m.dur / (o.speed || 1)));

  function draw(ctx, V, o = {}) {
    const t = o.t || 0, A = o.alpha !== undefined ? o.alpha : 1; if (A <= 0) return;
    const s = V.s, P = (p) => [V.ox + p[0] * s, V.oy + p[1] * s], sp = o.speed || 1;
    const arrived = o.arrive !== undefined ? t - o.arrive : -1;
    ctx.save(); ctx.globalAlpha = A; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const _parts0=EX.parts.begin(ctx, 'cleft', 'region', undefined);
    // the cleft's fluid (a faint band) and ambient flecks
    const c0 = P([-MX - 4, -150]);
    ctx.fillStyle = F.rgba('#0a1a44', 0.45); ctx.beginPath(); F.rrect(ctx, c0[0], c0[1], (2 * MX + 8) * s, 300 * s, 10 * s); ctx.fill();
    EX.parts.end(_parts0);
    // the next neuron
    const tb = o.arrive !== undefined ? firstBind(o) : Infinity, postOn = F.clamp((t - tb) / 0.5);
    const _parts1=EX.parts.begin(ctx, 'next', 'region', undefined);
    const pg = ctx.createLinearGradient(P([MX, 0])[0], 0, P([500, 0])[0], 0);
    pg.addColorStop(0, F.mixHex('#4a74d6', C.amber, postOn * 0.55)); pg.addColorStop(0.3, '#3a5fc2'); pg.addColorStop(1, '#2a4596');
    ctx.fillStyle = pg; ctx.beginPath(); F.spline(ctx, F.map(POST, V), true); ctx.fill();
    // postsynaptic density (a darker band under the receptors)
    ctx.fillStyle = F.rgba('#1d3278', 0.8); ctx.beginPath(); F.rrect(ctx, P([MX + 4, -132])[0], P([MX + 4, -132])[1], 16 * s, 264 * s, 8 * s); ctx.fill();
    EX.parts.end(_parts1);
    // the terminal
    const _parts2=EX.parts.begin(ctx, 'terminal', 'region', undefined);
    const tg = ctx.createRadialGradient(P([-300, -120])[0], P([-300, -120])[1], 20 * s, P([-260, 0])[0], P([-260, 0])[1], 420 * s);
    tg.addColorStop(0, F.mixHex('#3cb8ae', C.amber, F.clamp(arrived / 0.3) * 0.25 * (arrived < 3 ? 1 : 0.5))); tg.addColorStop(1, '#1d7c80');
    ctx.fillStyle = tg; ctx.beginPath(); F.spline(ctx, F.map(TERM, V), true); ctx.fill();
    ctx.strokeStyle = F.rgba(C.tealLt, 0.55); ctx.lineWidth = Math.max(2, 5 * s);
    ctx.beginPath(); F.spline(ctx, F.map(TERM.slice(3, 9), V)); ctx.stroke();
    // the active zone (a darker strip on the terminal's membrane)
    ctx.fillStyle = F.rgba('#0f4d55', 0.8); ctx.beginPath(); F.rrect(ctx, P([-MX - 12, -126])[0], P([-MX - 12, -126])[1], 12 * s, 252 * s, 6 * s); ctx.fill();
    EX.parts.end(_parts2);
    // receptors: two-part channels in the next neuron's membrane, facing the cleft
    const bound = REC.map(() => Infinity);
    for (const m of MOL) if (m.bind && o.arrive !== undefined) { const i = REC.indexOf(m.rec), tm = molT(o, m) + m.dur / sp; if (tm < bound[i]) bound[i] = tm; }
    REC.forEach((y, i) => {const _parts3=EX.parts.begin(ctx,'receptor-'+i,'region',undefined,'next');try{
      const on = F.clamp((t - bound[i]) / 0.25), open = 2.5 * on;
      const col = F.mixHex('#9fd8ff', C.amber, on);
      for (const sg of [-1, 1]) {
        const q = P([MX + 2, y + sg * (6 + open)]);
        ctx.fillStyle = col; ctx.beginPath(); F.rrect(ctx, q[0] - 10 * s, q[1] - (sg < 0 ? 12 : 0) * s, 22 * s, 12 * s, 5 * s); ctx.fill();
      }
      if (on > 0) {
        const q = P([MX + 6, y]); F.glow(ctx, q[0], q[1], 36 * s, C.amber, 0.55 * on * A);
        for (let k = 0; k < 3; k++) {   // ions flowing in through the open channel
          const u = F.mod((t - bound[i]) * 1.4 + k / 3, 1), x = F.lerp(MX - 8, MX + 70, u);
          ctx.fillStyle = F.rgba(C.amberCore, 0.85 * (1 - u)); ctx.beginPath(); ctx.arc(P([x, y])[0], P([x, y])[1], Math.max(1.5, 3.4 * s), 0, F.TAU); ctx.fill();
        }
      }
}finally{EX.parts.end(_parts3);}    });
    // vesicles (docked ones fuse and empty after the impulse arrives)
    for (let vi = 0; vi < VES.length; vi++) {const _parts4=EX.parts.begin(ctx, 'vesicle-' + vi, 'region', undefined, 'terminal');try {
      const v = VES[vi]; let fx = 0, open = 0, rr = v.r;
      if (v.docked && o.arrive !== undefined) {
        const f = (t - fuseT(o, vi)) * sp; if (f > 0) { fx = Math.min(1, f / 0.12) * 8; open = F.clamp(f / 0.3); rr = v.r * (1 - 0.85 * F.clamp((f - 0.2) / 0.5)); }
      }
      const jig = v.docked ? 0 : 3;
      const c = P([v.x + fx + Math.sin(t * 0.9 + v.ph) * jig, v.y + Math.cos(t * 0.8 + v.ph) * jig]);
      if (rr < 6) continue;
      const va = F.clamp((rr / v.r - 0.15) / 0.5);   // a fused vesicle flattens into the membrane and fades
      ctx.strokeStyle = F.rgba('#d6f3ff', 0.9 * va); ctx.lineWidth = Math.max(1.5, 4 * s);
      ctx.fillStyle = F.rgba('#0f5d64', 0.55 * va);
      ctx.beginPath(); ctx.arc(c[0], c[1], rr * s, open * 0.9, F.TAU - open * 0.9); ctx.fill(); ctx.stroke();
      if (open < 0.5) for (const m of v.mol) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(c[0] + m[0] * rr * s, c[1] + m[1] * rr * s, Math.max(1.2, 3.6 * s), 0, F.TAU); ctx.fill(); }
    }finally{EX.parts.end(_parts4);}}
    // neurotransmitter molecules crossing the cleft
    if (o.arrive !== undefined) for (const m of MOL) {const _parts5=EX.parts.begin(ctx, 'transmitter-' + MOL.indexOf(m), 'mark', undefined);try {
      const u = (t - molT(o, m)) * sp / m.dur; if (u <= 0) continue;
      let x, y;
      if (m.bind) {
        const e = F.ease.inOut(Math.min(1, u));
        x = F.lerp(-MX - 4, MX - 4, e); y = F.lerp(m.y0, m.rec, e) + Math.sin(u * 9 + m.ph) * m.amp * 0.35 * (1 - e) * Math.min(1, u * 3);
        if (u > 1) { x = MX - 4; y = m.rec; }
      } else {   // the rest wander in the cleft
        const e = Math.min(1, u), w = Math.sin(u * 5 + m.ph);
        x = F.lerp(-MX - 4, -2 + w * 12, F.ease.out(e)); y = m.y0 + (m.y1 - m.y0) * F.ease.out(e) * 0.5 + Math.cos(u * 4 + m.ph) * m.amp;
        y = F.clamp(y, -230, 230);
      }
      const q = P([x, y]);
      F.glow(ctx, q[0], q[1], 12 * s, C.amber, 0.45 * A);
      ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.5, 4.6 * s), 0, F.TAU); ctx.fill();
      ctx.fillStyle = F.rgba(C.amberCore, 0.9); ctx.beginPath(); ctx.arc(q[0] - 1.2 * s, q[1] - 1.2 * s, Math.max(0.8, 1.8 * s), 0, F.TAU); ctx.fill();
    }finally{EX.parts.end(_parts5);}}
    const _parts6=EX.parts.begin(ctx, 'impulse', 'mark', undefined, 'terminal');
    // the impulse arriving in the terminal
    if (arrived > 0 && arrived < 1.2) { const q = P([-420, 0]); F.glow(ctx, q[0] + arrived * 260 * s, q[1], 260 * s, C.amber, 0.45 * (1 - arrived / 1.2) * A); }
    EX.parts.end(_parts6);
    const _parts7=EX.parts.begin(ctx, 'signal', 'mark', undefined, 'next');
    // the next neuron carries the signal away
    if (postOn > 0) {
      const path = F.poly(F.map(F.sample([[MX + 30, 0], [200, 20], [420, 70], [820, 120]], false, 10), V));
      for (let k = 0; k < 3; k++) { const u = (t - tb - 0.3 - k * 0.45) / 1.1; if (u > 0 && u < 1.3) F.spark(ctx, path, u, 0.3, C.amber, Math.max(2, 6 * s), A); }
      const q = P([MX + 10, 0]); F.glow(ctx, q[0], q[1], 160 * s, C.amber, 0.3 * postOn * A * (0.8 + 0.2 * Math.sin(t * 4)));
    }
EX.parts.end(_parts7);
        ctx.restore();
  }
  const ANCH = { terminal: [-330, -170], vesicle: [VES[5] ? VES[5].x : -200, VES[5] ? VES[5].y : 0], transmitter: [0, -40], cleft: [0, 138], receptor: [MX + 2, 66], next: [260, 220], dock: [-MX - 27, DOCK[1]] };
  const anchor = (name, V) => [V.ox + ANCH[name][0] * V.s, V.oy + ANCH[name][1] * V.s];

  EX.synapse = { draw, anchor, firstBind, fuseT, VES, REC, MX };
  EX.parts.attach(EX.synapse, 'synapse', 2);
  EX.pieces.synapse = EX.synapse;
})();
