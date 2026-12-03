/* Staging test 4: someone lifts a heavy sack, heaves it onto a shoulder and carries it up a
   sand bank. One shot; the camera trucks slowly with the carrier and rises with the slope. */
(function () {
  'use strict';
  const V = FIG.V;
  const B = FIG.body({ height: 1.7, bulk: 1.18 });
  const H = B.H;
  // the bank: rises to the right, fades out toward the camera and toward the water
  const S = SE.smooth;
  const bankH = (x, z) => 2.1 * S(-2.4, 3.4, x) * S(3.6, 7.2, z) * (1 - S(13.0, 15.2, z));
  const ground = (x, z) => bankH(x, z);
  const X0 = -4.1, Z = 9.0;
  const P0 = [X0 + 0.55, 0.0, Z];                     // where the sack lies
  const T_GRIP = 1.25, T_SH = 2.55;                   // scene times: hands close on it, it lands on the shoulder
  /* the sack: on the sand, then in the hands, then on the shoulder (with a little bounce) */
  const sack = {
    pos: [P0[0], 0.16, P0[2]], vel: [0, 0, 0], axis: [0, 0, 1], frames: [],
    anchor(Sk) { return V.add(V.add(Sk.shL, V.mul(Sk.fc.U, 0.075 * H)), V.add(V.mul(Sk.fc.R, 0.03 * H), V.mul(Sk.fc.F, -0.03 * H))); },
    update(t, A, Sk) {
      const dt = A.dt;
      let tgt, ax;
      if (t < T_GRIP) { tgt = [P0[0], 0.12 * H, P0[2]]; ax = V.norm([0.8, 0, -1]); }
      else if (t < T_SH) { tgt = V.madd(V.vlerp(Sk.arms[0].wr, Sk.arms[1].wr, 0.5), [0, 1, 0], -0.06 * H); ax = V.norm(V.sub(Sk.arms[1].wr, Sk.arms[0].wr)); }
      else { tgt = this.anchor(Sk); ax = V.norm(V.add(Sk.fc.F, V.mul(Sk.fc.U, -0.25))); }
      if (t >= T_SH) { // spring: the load lags the shoulder and bounces on each step
        const k = 900, c = 38;
        for (let s = 0; s < 2; s++) { const h = dt / 2; const a = V.add(V.mul(V.sub(tgt, this.pos), k), V.mul(this.vel, -c)); this.vel = V.madd(this.vel, a, h); this.pos = V.madd(this.pos, this.vel, h); }
      } else {
        const blend = t < T_GRIP + 0.12 && t >= T_GRIP ? (t - T_GRIP) / 0.12 : 1;
        this.pos = V.vlerp(this.pos, tgt, blend); this.vel = [0, 0, 0];
      }
      this.axis = V.norm(V.vlerp(this.axis, ax, 0.12));
    },
    store(fi) { this.frames[fi] = { pos: this.pos.slice(), axis: this.axis.slice() }; },
    gripR(A) { const Sk = A.skel; if (!Sk) return null; return V.madd(V.madd(this.pos, Sk.fc.F, 0.15 * H), [0, 1, 0], -0.03 * H); },
    part(Sk, cam, st, fi, A, mirror) {
      const f = this.frames[fi]; if (!f) return null;
      const L = 0.15 * H, R = 0.105 * H;
      const a = V.madd(f.pos, f.axis, -L), b = V.madd(f.pos, f.axis, L);
      const pa = cam.pk(a[0], a[1], a[2], mirror), pb = cam.pk(b[0], b[1], b[2], mirror), pm = cam.pk(f.pos[0], f.pos[1], f.pos[2], mirror);
      const sh = cam.pk(Sk.shL[0], Sk.shL[1], Sk.shL[2], mirror);
      return {
        d: (t => t)(Math.max(pm[2], sh[2]) + 0.01), kind: 'load',
        draw(ctx, P) {
          const pts = [pa, pm, pb];
          const ws = [R * 0.85 * pa[3], R * pm[3], R * 0.8 * pb[3]];
          const poly = FIG.chaikin(FIG.ribbon(pts, ws, 0.9, 0.75), 2);
          const col = SE.css(st.shade('#a08a5a', 0.85));
          SE.Paint.rim(ctx, FIG.pathOf([poly]), col, P.rimC, P.ox, P.oy, P.ra);
          ctx.save(); FIG.pathOf([poly])(ctx); ctx.clip();
          ctx.strokeStyle = SE.css(st.shade('#4a3a24', 0.8), 0.55); ctx.lineWidth = Math.max(0.6, 0.006 * H * pm[3]);
          for (const u of [0.3, 0.55, 0.78]) { const q = [pa[0] + (pb[0] - pa[0]) * u, pa[1] + (pb[1] - pa[1]) * u]; ctx.beginPath(); ctx.moveTo(q[0] - 0.08 * pm[3], q[1] - 0.09 * pm[3]); ctx.quadraticCurveTo(q[0] + 0.02 * pm[3], q[1], q[0] - 0.06 * pm[3], q[1] + 0.1 * pm[3]); ctx.stroke(); }
          const g = ctx.createLinearGradient(0, pm[1] - R * pm[3], 0, pm[1] + R * pm[3]);
          g.addColorStop(0, SE.css(st.pal.upper, 0.25)); g.addColorStop(1, SE.css(st.pal.upper, 0));
          ctx.fillStyle = g; ctx.fillRect(pm[0] - 400, pm[1] - R * pm[3], 800, R * pm[3] * 2);
          ctx.restore();
          ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(pb[0] + (pb[0] - pm[0]) * 0.22, pb[1] + (pb[1] - pm[1]) * 0.22, 0.05 * H * pb[3], 0.035 * H * pb[3], Math.atan2(pb[1] - pm[1], pb[0] - pm[0]), 0, Math.PI * 2); ctx.fill();
        },
      };
    },
  };
  const Rv = (A) => FIG.V.headingFrame(A.root.th).R;
  const grip = (side) => (A) => V.add(V.add(P0, [0, 0.13 * H, 0]), V.mul(V.norm([0.8, 0, -1]), -side * 0.2 * H));
  const front = (A, f, u, s) => { const fr = FIG.V.headingFrame(A.root.th); return [A.root.x + fr.F[0] * f + fr.R[0] * s, u, A.root.z + fr.F[2] * f + fr.R[2] * s]; };
  const slopeAt = (A) => { const fr = FIG.V.headingFrame(A.root.th); return (ground(A.root.x + fr.F[0] * 0.3, A.root.z + fr.F[2] * 0.3) - ground(A.root.x - fr.F[0] * 0.3, A.root.z - fr.F[2] * 0.3)) / 0.6; };
  const lift = {
    type: 'keys', t: 0.35,
    steps: [
      { foot: 0, t0: 0.05, t1: 0.38, rel: [0.12, -0.1], lift: 0.04 },
      { foot: 1, t0: 0.22, t1: 0.55, rel: [0.06, 0.12], lift: 0.04 },
    ],
    keys: [
      { t: 0.35, c: { pitch: 0.12, bend: 0.12, nod: 0.12, ph: B.stand - 0.01 } },
      // squat to the sack, hips back, back long, eyes forward
      { t: 0.85, c: { ph: 0.36 * H, pf: -0.12, pitch: 0.62, bend: 0.38, nod: -0.32, lIK: 1, rIK: 1, lT: grip(-1), rT: grip(1), lHint: [0, -0.2, -1], rHint: [0, -0.2, 1] }, e: 'io' },
      { t: 0.95, c: { ph: 0.35 * H, shrugL: -0.01, shrugR: -0.01 } },
      // set: a small dip and a breath before the effort
      { t: 1.25, c: { ph: 0.34 * H, pitch: 0.66, bend: 0.4, nod: -0.36, shrugL: 0.02 * H, shrugR: 0.02 * H }, e: 'io' },
      // the lift: slow off the ground (it is heavy), the legs drive, the back stays long
      { t: 1.75, c: { ph: 0.43 * H, pf: -0.07, pitch: 0.5, bend: 0.3, nod: -0.2, lT: (A) => front(A, 0.36, 0.42 * H, -0.17 * H), rT: (A) => front(A, 0.36, 0.42 * H, 0.17 * H), shrugL: 0.03 * H, shrugR: 0.03 * H }, e: 'in' },
      { t: 2.0, c: { ph: B.stand - 0.05, pf: 0, pitch: 0.12, bend: 0.08, nod: 0.0, lT: (A) => front(A, 0.3, 0.6 * H, -0.15 * H), rT: (A) => front(A, 0.3, 0.6 * H, 0.15 * H) }, e: 'out' },
      // dip, then drive it up onto the right shoulder
      { t: 2.18, c: { ph: B.stand - 0.11, pitch: 0.2, bend: 0.16, lT: (A) => front(A, 0.28, 0.55 * H, -0.18 * H), rT: (A) => front(A, 0.28, 0.55 * H, 0.12 * H) }, e: 'io' },
      { t: 2.45, c: { ph: B.stand + 0.01, pitch: -0.04, bend: -0.1, side: 0.12, nod: -0.1, lT: (A) => front(A, 0.12, 0.88 * H, -0.2 * H), rT: (A) => front(A, 0.12, 0.86 * H, 0.0 * H) }, e: 'out' },
      // catch the weight: the knees give, the body leans away from the load
      { t: 2.62, c: { ph: B.stand - 0.1, pitch: 0.12, bend: 0.12, side: 0.16, nod: 0.06, rIK: 0.6, lT: (A) => sack.gripR(A), rT: (A) => front(A, 0.15, 0.8 * H, -0.03 * H) }, e: 'out' },
      { t: 2.95, c: { ph: B.stand - 0.06, side: 0.1, rIK: 0, rFlex: 0.15, rAbd: 0.3, rElb: 0.4, lIK: 1 }, e: 'io' },
    ],
  };
  window.SCENE = FILM.make({
    duration: 8.0,
    ground,
    set: { name: 'shore-dawn', z0: 16.5, palU: 0.6, tufts: true, tuftZ0: 3, tuftZ1: 7, tuftN: 26, tuftX0: -14, tuftX1: -1.5, posts: false, boats: true },
    cast: [{
      name: 'carrier', body: { height: 1.7, bulk: 1.18 }, x: X0, z: Z, th: 0, items: [sack],
      look: { top: '#6a4a3a', legs: '#3a3038', skin: '#6a4430', hair: '#141012', hairStyle: 'wrap', wrap: '#c4b494', tail: true, sleeves: 'short', belt: '#3a2a24', skirt: 'tunic', skirtCol: '#5a3e32' },
      perf: [
        { type: 'hold', t: 0, dur: 0.3, sway: 0.3 },
        lift,
        { type: 'move', t: 3.45, path: [[-1.0, Z + 0.05], [2.5, Z - 0.05], [5.0, Z]], speed: 0.9, v0: 0, accel: 0.9, decel: 1.2, cadence: 0.86, arms: 0.35, crouch: 0.045 * H, lift: 0.8,
          over: {
            lIK: 1, lT: (t, A) => sack.gripR(A), rAbd: 0.32, rElb: (t, A, c) => c.rElb + 0.25,
            pitch: (t, A, c) => c.pitch + 0.06 + slopeAt(A) * 0.35, bend: (t, A, c) => c.bend + 0.1 + slopeAt(A) * 0.45, side: 0.1, nod: (t, A, c) => c.nod - 0.08,
          } },
        { type: 'hold', gap: 0, dur: 2, keep: true, sway: 0.2, over: { lIK: 1, lT: (t, A) => sack.gripR(A) } },
      ],
    }],
    drawGround(ctx, cam, st) {
      // the bank as painted strips, faded into the shader sand at its feet
      const sunD = st.sunDir, amb = SE.toLin(st.pal.amb), sunG = SE.toLin(st.pal.sunG);
      const alb = [0.47, 0.38, 0.335];
      const xs = [], zs = [];
      for (let x = -2.6; x <= 14; x += 0.25) xs.push(x);
      for (let z = 15.2; z >= 3.0; z -= 0.25) zs.push(z);
      for (let j = 0; j < zs.length - 1; j++) {
        const z0 = zs[j], z1 = zs[j + 1];
        for (let i = 0; i < xs.length - 1; i++) {
          const x0 = xs[i], x1 = xs[i + 1];
          const h00 = bankH(x0, z0), h10 = bankH(x1, z0), h01 = bankH(x0, z1), h11 = bankH(x1, z1);
          const hm = (h00 + h10 + h01 + h11) / 4; if (hm < 0.004) continue;
          const nx = -(h10 - h00 + h11 - h01) / 0.5, nz = (h01 - h00 + h11 - h10) / 0.5;
          const nl = Math.hypot(nx, 1, nz), n = [nx / nl, 1 / nl, nz / nl];
          const sunL = Math.max(0, n[0] * sunD[0] + n[1] * sunD[1] + n[2] * sunD[2]);
          const D = cam.depthXZ((x0 + x1) / 2, (z0 + z1) / 2);
          const nearW = 0.25, k = (0.4 + 0.6 * SE.smooth(3.5, 11.5, D));
          const tex = 0.94 + 0.12 * SE.noise2(x0 * 1.3, z0 * 4.5) + 0.05 * Math.sin(z0 * 5.5 + x0);
          const lc = [0, 1, 2].map((c) => alb[c] * tex * k * (amb[c] * 1.35 * (0.55 + 0.5 * nearW) * (0.75 + 0.35 * n[1]) + sunG[c] * 0.55 * st.sunK * (0.5 + 0.8 * nearW) * (0.4 + 2.2 * sunL)));
          const shadeK = 0.82 + 0.3 * n[2] + 0.25 * (n[1] - 0.95) * 4; const col = SE.toSRGB(lc.map((v) => v * Math.max(0.55, shadeK)));
          const a = SE.smooth(0.0, 0.12, hm);
          const p = [cam.p(x0, h00, z0), cam.p(x1, h10, z0), cam.p(x1, h11, z1), cam.p(x0, h01, z1)];
          ctx.fillStyle = SE.css(col, a);
          ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); for (let q = 1; q < 4; q++) ctx.lineTo(p[q][0], p[q][1]); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = SE.css(col, a); ctx.lineWidth = 0.8; ctx.stroke();
        }
      }
      const rr = SE.rng(5);
      for (let i = 0; i < 160; i++) {
        const x = SE.lerp(-1.8, 13, rr()), z = SE.lerp(4.5, 14.8, rr()), h = bankH(x, z);
        if (h < 0.08) { rr(); continue; }
        const L = SE.lerp(0.3, 1.1, rr()), p0 = cam.p(x, h, z), p1 = cam.p(x + L, bankH(x + L, z + 0.05), z + 0.05);
        ctx.strokeStyle = SE.css(rr() < 0.5 ? st.shade('#2a2230', 1) : st.shade('#8a7060', 1), 0.22);
        ctx.lineWidth = Math.max(0.6, 0.03 * cam.pxPerMXZ(x, z));
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
      }
    },
    shots: [{
      start: 0, end: 8.0, at: 0.6,
      cam: (sceneT, W) => { const p = W.camP(sceneT); return { x: p[0], y: 1.4 + p[1] * 0.55, z: 1.2, yaw: 0.02, F: 1150, py: 330 }; },
    }],
    init(W, r) {
      // dune grass on the bank (depth-sorted with the carrier), kept off his path
      for (let i = 0; i < 70; i++) {
        const x = SE.lerp(-1.5, 12, r()), z = SE.lerp(5.5, 14.5, r());
        if (Math.abs(z - Z) < 0.7 || bankH(x, z) < 0.15) continue;
        const blades = []; const nb = 6 + Math.floor(r() * 8);
        for (let j = 0; j < nb; j++) blades.push({ dx: (r() - 0.5) * 0.35, h: SE.lerp(0.25, 0.75, r()), lean: (r() - 0.5) * 0.35, ph: r() * Math.PI * 2 });
        W.dress.tufts.push({ x, z, y: bankH(x, z) - 0.02, blades });
      }
      W.camP = FILM.smoothTrack(W, (fi) => { const Sk = W.get('carrier').frames[fi]; return [Math.max(-2.4, Sk.root.x + 1.0), ground(Sk.root.x, Sk.root.z)]; }, 0.45, 1.0);
    },
  });
})();
