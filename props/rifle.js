/* PROP: a rifle (ported from moves-lab; a library prop in engine-v3).
   Held (the usual way):   cast: [{ ..., items: [FILM.hold('rifle')] }]          (or PROPS.rifle(), the lab's call)
   Placed (lying down):    props: [{ prop: 'rifle', x, z, yaw }]
   Held, it is an actor item { weapon:'rifle', update, store, part, effects }. The weapon layer in
   moves/_core.js (MOVES.carry) decides how it is held (A.mx: mode, aim point, recoil, magazine); this
   file draws it. The grip sits in the right hand by construction (the rifle is placed from the actual
   wrist, so it can never float free of the hand) and the barrel follows A.mx.d. Also drawn: the
   magazine in the left hand during a reload and dropped magazines on the ground.
   Shots (MOVES.fire) become effects from the effects library after the simulation: a muzzle flash
   (flash star, remnant, gun smoke, casings; it lights the shooter and the sand) and a tracer toward the
   aim point. Options: FILM.hold('rifle', { fx: { flash: 1 (size), tracer: true, impact: null | 'dust' |
   'metal' | 'wood', speed: 170, color, smoke: true, casings: true } }); fx: false draws the lab's own
   small flash instead. */
(function () {
  'use strict';
  const V = FIG.V, SE_ = window.SE;
  const PROPS = window.PROPS = window.PROPS || {};
  // side profile, metres: x along the bore from the butt, y up
  const BODY = [[0.0, 0.036], [0.03, 0.042], [0.27, 0.022], [0.3, 0.032], [0.35, 0.034], [0.36, 0.05], [0.385, 0.05], [0.39, 0.036], [0.56, 0.032],
    [0.74, 0.027], [0.75, 0.013], [0.875, 0.013], [0.878, 0.048], [0.896, 0.048], [0.9, 0.013], [0.985, 0.011], [0.985, -0.009], [0.75, -0.009],
    [0.74, -0.036], [0.5, -0.046], [0.33, -0.048], [0.312, -0.055], [0.282, -0.165], [0.248, -0.162], [0.262, -0.058], [0.225, -0.052], [0.04, -0.1], [0.0, -0.104]];
  const WOOD = [[0.0, 0.036], [0.03, 0.042], [0.25, 0.024], [0.26, -0.054], [0.04, -0.1], [0.0, -0.104]];
  const GUARD = [[0.56, 0.03], [0.735, 0.026], [0.735, -0.034], [0.56, -0.044]];
  const MAG = [[0.465, -0.04], [0.5, -0.04], [0.51, -0.12], [0.545, -0.205], [0.5, -0.222], [0.462, -0.13], [0.43, -0.04]];
  const MAG_TOP = [0.465, -0.04];
  PROPS.RIFLE_SHAPE = { BODY, MAG };

  /* shots -> effects (shared with the pistol): a muzzle flash per shot, a tracer toward the aim point,
     an optional impact where it lands. muzzleOf(frame) -> world point. */
  PROPS.shotEffects = function (item, A, o, kit, muzzleOf) {
    if (!window.FX || o.fx === false || !FX.kinds.muzzleFlash) return [];
    const mx = A.mx; if (!mx || !mx.shots || !mx.shots.length) return [];
    const fx = Object.assign({ flash: kit === 'rifle' ? 1 : 0.65, tracer: kit === 'rifle', impact: null, speed: 170, smoke: true, casings: true }, o.fx || {});
    item.fxWired = true;
    const n = item.frames.length;
    const frameAt = (t) => { let fi = Math.max(0, Math.min(n - 1, Math.round(t * 24))); while (fi > 0 && !item.frames[fi]) fi--; return item.frames[fi]; };
    const at = (t) => { const f = frameAt(t); return f ? muzzleOf(f) : [0, 0, 0]; };
    const dir = (t) => { const f = frameAt(t); return f ? f.d : [1, 0, 0]; };
    const out = [];
    const seed0 = (o.seed || 1) * 97 + (A.name ? A.name.length * 13 : 0);
    mx.shots.forEach((ts, i) => {
      out.push(FX.make('muzzleFlash', { at, dir, start: ts, rate: 0, intensity: fx.flash, seed: seed0 + i, smoke: fx.smoke, casings: fx.casings && kit === 'rifle', light: fx.light }));
      const f = frameAt(ts); if (!f) return;
      const from = muzzleOf(f), to = f.at ? f.at.slice() : V.madd(from, f.d, 80);
      if (fx.tracer) out.push(FX.make('tracer', { from, to, start: ts, speed: fx.speed, color: fx.color, intensity: fx.tracerI || 1 }));
      if (fx.impact) {
        const D = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
        out.push(FX.make('impact', { at: to, normal: fx.normal || [0, 1, 0], material: fx.impact, start: ts + D / fx.speed, intensity: fx.impactI || 1, seed: seed0 * 7 + i }));
      }
    });
    return out;
  };

  PROPS.rifle = function (o) {
    o = o || {};
    const metal = o.metal || '#25232a', wood = o.wood || '#4c3526';
    return {
      weapon: 'rifle', kind: 'rifle', frames: [], muzzleAt: {}, cur: null, o,
      update(t, A, S) {
        const mx = A.mx; if (!mx) return;
        const H = A.B.H;
        let O, d, u;
        if (mx.mode !== 'back' && !mx.d) { this.cur = null; return; }
        if (mx.mode === 'back') {
          // slung across the back: butt at the right hip, muzzle up over the left shoulder
          O = V.madd(V.madd(V.madd(S.pel, S.fp.F, -0.11 * H), S.fp.R, 0.13 * H), [0, 1, 0], -0.04 * H);
          const top = V.madd(V.madd(S.chest, S.fc.F, -0.1 * H), S.fc.R, -0.13 * H);
          d = V.norm(V.sub(V.madd(top, S.fc.U, 0.12 * H), O)); u = V.norm(V.cross(V.cross(d, S.fc.F), d));
          if (V.dot(u, S.fc.F) < 0) u = V.mul(u, -1);
          this.cur = { O, d, u, back: true };
        } else {
          d = mx.d; u = mx.u;
          const wr = S.arms[1].wr;
          const g = window.MOVES.RIFLE.grip;
          // place the rifle from the wrist that actually holds it (blend toward the ideal hold while the hand lets go)
          const Oh = V.madd(V.madd(wr, d, -g[0]), u, -g[1]);
          O = mx.wR > 0.5 ? Oh : V.vlerp(mx.O, Oh, mx.wR * 2);
          this.cur = { O, d, u, back: false };
        }
        // a shot: remember where the muzzle was (the smoke stays in the air there)
        for (const ts of mx.shots) if (t >= ts && this.muzzleAt[ts] === undefined) this.muzzleAt[ts] = V.madd(O, d, 0.99);
        this.cur.mag = mx.mag; this.cur.magHand = mx.mag === 'hand' ? S.arms[0].wr.slice() : null;
        this.cur.shots = mx.shots.slice(); this.cur.t = t;
        this.cur.at = Array.isArray(mx.at) ? mx.at.slice() : null;
        this.cur.drops = (mx.drops || []).map((q) => {
          const u2 = Math.max(0, t - q.t0); let p = V.add(q.p0, V.mul(q.v0, u2)); p[1] -= 4.9 * u2 * u2;
          const gy = A.ground(p[0], p[2]) + 0.012; let lying = false;
          if (p[1] <= gy) { p[1] = gy; lying = true; }
          return { p, d: q.d, lying, t: u2 };
        }).filter((q) => q.t > 0);
      },
      store(fi) { this.frames[fi] = this.cur ? Object.assign({}, this.cur) : null; },
      /* after the simulation: this rifle's shots as effects (see PROPS.shotEffects) */
      effects(W, A) { return PROPS.shotEffects(this, A, o, 'rifle', (f) => V.madd(f.O, f.d, 0.99)); },
      part(S, cam, st, fi, A, mirror) {
        const f = this.frames[fi]; if (!f) return null;
        const self = this;
        const W = (q, O, d, u) => { const p = V.madd(V.madd(O || f.O, d || f.d, q[0]), u || f.u, q[1]); return cam.pk(p[0], p[1], p[2], mirror); };
        const mid = V.madd(f.O, f.d, 0.5);
        let dep = cam.pk(mid[0], mid[1], mid[2], mirror)[2] - 0.004;
        if (f.back) dep = cam.pk(S.chest[0], S.chest[1], S.chest[2], mirror)[2] + 0.06 * (V.dot(S.fc.F, V.norm(V.sub([cam.x, cam.y, cam.z], S.chest))) > 0 ? 1 : -1);
        return {
          d: dep, kind: 'rifle',
          draw(ctx, P) {
            const poly = (pts, O, d, u) => pts.map((q) => { const p = W(q, O, d, u); return [p[0], p[1]]; });
            const parts = [poly(BODY)];
            if (f.mag === 'in') parts.push(poly(MAG));
            SE_.Paint.rim(ctx, FIG.pathOf(parts), P.col(metal, 0.9), P.rimC, P.ox, P.oy, P.ra * 0.9);
            ctx.save(); FIG.pathOf([poly(WOOD), poly(GUARD)])(ctx); ctx.fillStyle = P.col(wood, 0.95); ctx.fill(); ctx.restore();
            // magazine in the left hand (reload)
            if (f.magHand) {
              const md = V.norm(V.add(f.d, [0, -0.2, 0])), mu = M_up(md);
              const O2 = V.sub(V.madd(V.madd(f.magHand, md, -MAG_TOP[0] - 0.03), mu, -MAG_TOP[1] + 0.02), [0, 0, 0]);
              SE_.Paint.rim(ctx, FIG.pathOf([poly(MAG, O2, md, mu)]), P.col(metal, 0.9), P.rimC, P.ox, P.oy, P.ra * 0.9);
            }
            // dropped magazines
            for (const q of f.drops) {
              const md = q.lying ? V.norm([q.d[0], 0, q.d[2]]) : V.norm(V.add(q.d, [0, -0.6, 0]));
              const mu = q.lying ? V.norm(V.cross(md, V.norm(V.cross([0, 1, 0], md)))) : M_up(md);
              const O2 = V.madd(V.madd(q.p, md, -0.48), mu, 0.13);
              ctx.save(); FIG.pathOf([poly(MAG, O2, md, q.lying ? [0, 1, 0] : mu)])(ctx); ctx.fillStyle = P.col(metal, 0.85); ctx.fill(); ctx.restore();
            }
            // the lab's own muzzle flash (about 2 frames) and smoke, only when the effects library isn't wired
            if (self.fxWired) return;
            const mz = W([0.99, 0.0]);
            for (const ts of f.shots) {
              const u2 = f.t - ts;
              if (u2 >= 0 && u2 < 0.05) drawFlash(ctx, mz, W([1.3, 0.0]), W([0.99, 0.12]), mz[3]);
              if (u2 > 0 && u2 < 1.0 && self.muzzleAt[ts]) drawSmoke(ctx, cam, self.muzzleAt[ts], f.d, u2, st, mirror, ts);
            }
          },
        };
      },
    };
  };
  function M_up(d) { const u = V.sub([0, 1, 0], V.mul(d, d[1])); const l = V.len(u) || 1; return V.mul(u, 1 / l); }
  /* a star of light at the muzzle: a long forward tongue, short side spikes, a hot core */
  function drawFlash(ctx, m, fwd, side, k) {
    const fx = fwd[0] - m[0], fy = fwd[1] - m[1], sx = side[0] - m[0], sy = side[1] - m[1];
    ctx.save();
    const R = Math.max(6, Math.hypot(fx, fy) * 0.9);
    const g = ctx.createRadialGradient(m[0] + fx * 0.25, m[1] + fy * 0.25, 0, m[0] + fx * 0.25, m[1] + fy * 0.25, R);
    g.addColorStop(0, 'rgba(255,236,190,0.85)'); g.addColorStop(0.35, 'rgba(255,170,80,0.45)'); g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m[0] + fx * 0.25, m[1] + fy * 0.25, R, 0, Math.PI * 2); ctx.fill();
    const spikes = [[1.0, 0], [0.45, 0.6], [0.45, -0.6], [0.25, 1.0], [0.25, -1.0], [0.6, 0.25], [0.6, -0.25]];
    ctx.fillStyle = 'rgba(255,214,140,0.95)';
    ctx.beginPath();
    spikes.forEach((s, i) => {
      const tx = m[0] + fx * s[0] + sx * s[1], ty = m[1] + fy * s[0] + sy * s[1];
      const bx = m[0] + (fx * 0.08 + sx * 0.18 * (s[1] >= 0 ? 1 : -1)), by = m[1] + (fy * 0.08 + sy * 0.18 * (s[1] >= 0 ? 1 : -1));
      if (i === 0) ctx.moveTo(bx, by);
      ctx.lineTo(tx, ty); ctx.lineTo(m[0] + fx * 0.1, m[1] + fy * 0.1);
    });
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,252,236,1)'; ctx.beginPath(); ctx.ellipse(m[0] + fx * 0.12, m[1] + fy * 0.12, Math.max(2, Math.hypot(fx, fy) * 0.2), Math.max(1.4, Math.hypot(sx, sy) * 0.35), Math.atan2(fy, fx), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawSmoke(ctx, cam, p0, d, u, st, mirror, seed) {
    const col = st.pal.smokeSun || st.pal.smoke || '#bba';
    for (let i = 0; i < 3; i++) {
      const a = u + i * 0.05; if (a <= 0) continue;
      const drift = [d[0] * (0.18 + 0.1 * i) * Math.min(a * 3, 1) + 0.25 * a, 0.12 * a + 0.03 * i, d[2] * (0.18 + 0.1 * i) * Math.min(a * 3, 1) + 0.05 * a];
      const p = V.add(p0, drift), q = cam.pk(p[0], p[1], p[2], mirror);
      const r = (0.05 + 0.22 * Math.pow(a, 0.6)) * q[3] * (1 - 0.2 * i);
      const al = 0.28 * Math.pow(1 - Math.min(a, 1), 1.5) * (1 - 0.25 * i);
      const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r);
      g.addColorStop(0, SE.css(col, al)); g.addColorStop(1, SE.css(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, Math.PI * 2); ctx.fill();
    }
  }
  PROPS.drawFlash = drawFlash; PROPS.drawSmoke = drawSmoke;

  /* the library entry: held through the weapon layer, or placed lying on its side on the ground */
  LIB.registerProp('rifle', {
    label: 'Rifle', about: 'Held: the moves weapon layer (low ready, aim, fire with flash and tracer, reload, slung). Placed: lying on the ground.',
    defaults: { metal: '#25232a', wood: '#4c3526' },
    held: (o) => PROPS.rifle(o),
    center: [0.5, 0.03, 0],
    draw(P, o) {   // lying on its side: the side profile turned flat, butt at x = -0.5
      const flat = (pts) => pts.map((q) => [q[0] - 0.5, 0.02 + 0.012 * (q[1] + 0.1), -q[1] * 0.35]);
      P.fill(P.path(flat(BODY)), o.metal, 0.9, 0.9);
      P.fill(P.path(flat(MAG)), o.metal, 0.85, 0.6);
      P.fill(P.path(flat(WOOD)), o.wood, 0.95, 0.8);
    },
    shadow(G) { G.hull([[-0.5, 0.03, 0.04], [0.5, 0.03, 0.0], [0.5, 0.0, -0.02], [-0.5, 0.0, -0.04]]); },
    catalog: { set: 'shore-dawn', at: { x: 0, z: 6 }, held: { hand: 1, th: -Math.PI / 2 + 0.6, perf: () => (window.MOVES ? [MOVES.idle({ dur: 4 })] : null) }, cam: { x: 0.15, y: 1.3, z: 3.2, yaw: 0, F: 1500, py: 330 } },
  });
})();
