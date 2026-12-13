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
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, M = EX.motion;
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
    // One representative handoff, slowed to a readable 16-second chain.
    // Calcium entry and transmitter clearance remain omitted, as on the page.
    const active=o.arrive!==undefined, clock=active?t-o.arrive+.6:-1;
    const arrived = clock-2.8;
    ctx.save(); ctx.globalAlpha = A; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const _parts0=EX.parts.begin(ctx, 'cleft', 'region', undefined);
    // the cleft's fluid (a faint band) and ambient flecks
    const c0 = P([-MX - 4, -150]);
    ctx.fillStyle = F.rgba('#0a1a44', 0.45); ctx.beginPath(); F.rrect(ctx, c0[0], c0[1], (2 * MX + 8) * s, 300 * s, 10 * s); ctx.fill();
    EX.parts.end(_parts0);
    // the next neuron
    const postOn = F.smooth(F.seg(clock,9.5,10.1));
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
    tg.addColorStop(0, F.mixHex('#3cb8ae', C.amber, F.smooth(F.seg(arrived,0,.5)) * .125)); tg.addColorStop(1, '#1d7c80');
    ctx.fillStyle = tg; ctx.beginPath(); F.spline(ctx, F.map(TERM, V), true); ctx.fill();
    ctx.strokeStyle = F.rgba(C.tealLt, 0.55); ctx.lineWidth = Math.max(2, 5 * s);
    ctx.beginPath(); F.spline(ctx, F.map(TERM.slice(3, 9), V)); ctx.stroke();
    // the active zone (a darker strip on the terminal's membrane)
    ctx.fillStyle = F.rgba('#0f4d55', 0.8); ctx.beginPath(); F.rrect(ctx, P([-MX - 12, -126])[0], P([-MX - 12, -126])[1], 12 * s, 252 * s, 6 * s); ctx.fill();
    EX.parts.end(_parts2);
    // receptors: two-part channels in the next neuron's membrane, facing the cleft
    REC.forEach((y, i) => {const _parts3=EX.parts.begin(ctx,'receptor-'+i,'region',undefined,'next');try{
      const on = i===4?F.smooth(F.seg(clock,7,7.6)):0, open = 2.5 * on;
      const col = F.mixHex('#9fd8ff', C.amber, on);
      for (const sg of [-1, 1]) {
        const q = P([MX + 2, y + sg * (6 + open)]);
        ctx.fillStyle = col; ctx.beginPath(); F.rrect(ctx, q[0] - 10 * s, q[1] - (sg < 0 ? 12 : 0) * s, 22 * s, 12 * s, 5 * s); ctx.fill();
      }
      if (on > 0) {
        const q = P([MX + 6, y]); F.glow(ctx, q[0], q[1], 36 * s, C.amber, 0.55 * on * A);

      }
}finally{EX.parts.end(_parts3);}    });
    // vesicles (docked ones fuse and empty after the impulse arrives)
    for (let vi = 0; vi < VES.length; vi++) {const _parts4=EX.parts.begin(ctx, 'vesicle-' + vi, 'region', undefined, 'terminal');try {
      const v = VES[vi]; let fx = 0, open = 0, rr = v.r;
      if (vi===2 && active) {
        const f=clock-3.3;
        fx=8*F.smooth(F.seg(f,0,.35));open=F.smooth(F.seg(f,0,.7));
        rr=v.r*(1-F.smooth(F.seg(f,.35,.9)));
      }
      // Resting vesicles keep their seeded, scattered positions; no ambient jiggle.
      const jig = v.docked ? 0 : 3;
      const c = P([v.x + fx + Math.sin(16 * .9 + v.ph) * jig, v.y + Math.cos(16 * .8 + v.ph) * jig]);
      if (rr < .01) continue;
      const va = F.clamp((rr / v.r - 0.15) / 0.5);   // a fused vesicle flattens into the membrane and fades
      ctx.strokeStyle = F.rgba('#d6f3ff', 0.9 * va); ctx.lineWidth = Math.max(1.5, 4 * s);
      ctx.fillStyle = F.rgba('#0f5d64', 0.55 * va);
      ctx.beginPath(); ctx.arc(c[0], c[1], rr * s, open * 0.9, F.TAU - open * 0.9); ctx.fill(); ctx.stroke();
      if (open < 0.5) for (const m of v.mol) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(c[0] + m[0] * rr * s, c[1] + m[1] * rr * s, Math.max(1.2, 3.6 * s)*(1-F.smooth(F.seg(open,0,.5))), 0, F.TAU); ctx.fill(); }
    }finally{EX.parts.end(_parts4);}}
    // One messenger takes a crooked diffusion path to one receptor. The
    // bound messenger is lasting receptor occupancy; the travelling token is
    // unowned, so no fleeting dot becomes a selectable part.
    const _parts5=EX.parts.begin(ctx, 'transmitter-16', 'mark', undefined);
    if(clock>=7){
      const q=P([MX-4,REC[4]]),u=F.smooth(F.seg(clock,7,7.35));
      EX.kit.marker(ctx,{x:q[0],y:q[1],rx:Math.max(1.5,4.6*s)*u,fill:C.amber});
    }
    EX.parts.end(_parts5);
    const _parts6=EX.parts.begin(ctx, 'impulse', 'mark', undefined, 'terminal');
    M.mover(ctx,clock,{start:.8,end:2.8,path:F.map([[-700,0],[-430,0],[-170,0],[-51,28]],V)});
    const dock=P([-51,28]);
    M.arrival(ctx,F.seg(clock,2.8,3.3),{x:dock[0],y:dock[1],r:23});
    EX.parts.end(_parts6);
    M.mover(ctx,clock,{start:4.2,end:7,path:F.map([[-28,28],[-12,10],[-18,43],[4,32],[-1,60],[20,66]],V)});
    const receptor=P([MX+6,66]);
    M.arrival(ctx,F.seg(clock,7,7.6),{x:receptor[0],y:receptor[1],r:19});
    // A separate ion enters only after the messenger has bound. The messenger
    // stays outside; it is not the ion passing through the membrane.
    M.mover(ctx,clock,{start:7.8,end:9.5,path:F.map([[0,100],[8,66],[30,66],[94,66]],V)});
    const _parts7=EX.parts.begin(ctx, 'signal', 'mark', undefined, 'next');
    const ion=P([94,66]);
    M.arrival(ctx,F.seg(clock,9.5,10.1),{x:ion[0],y:ion[1],r:25});
    // The resulting local electrical change spreads into the receiving cell.
    M.mover(ctx,clock,{start:10.1,end:14.8,path:F.map(F.sample([[94,66],[200,70],[420,90],[730,120]],false,10),V)});
    EX.parts.end(_parts7);
        ctx.restore();
  }
  const ANCH = { terminal: [-330, -170], vesicle: [VES[5] ? VES[5].x : -200, VES[5] ? VES[5].y : 0], transmitter: [0, -40], cleft: [0, 138], receptor: [MX + 2, 66], next: [260, 220], dock: [-MX - 27, DOCK[1]] };
  const anchor = (name, V) => [V.ox + ANCH[name][0] * V.s, V.oy + ANCH[name][1] * V.s];

  EX.synapse = { draw, anchor, firstBind, fuseT, VES, REC, MX };
  EX.parts.attach(EX.synapse, 'synapse', 2);
  EX.pieces.synapse = EX.synapse;
})();
