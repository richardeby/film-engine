/* PROP: a pistol in the right hand (ported from moves-lab; a library prop in engine-v3).
   items: [FILM.hold('pistol')] (or PROPS.pistol(), the lab's call). Held per A.mx (moves/_core.js
   carry): low (arm hanging, muzzle down-forward), aim (two hands) or aim1 (one hand). The grip is
   placed in the actual right hand; the barrel follows A.mx.d when aiming, otherwise the hand. Draws a
   magazine in the left hand while reloading and dropped magazines. Shots become effects-library
   muzzle flashes (no tracer by default; FILM.hold('pistol', { fx: { tracer: true } })), as for the
   rifle (see props/rifle.js); fx: false draws the lab's own small flash. */
(function () {
  'use strict';
  const V = FIG.V;
  const PROPS = window.PROPS = window.PROPS || {};
  // side profile, metres, origin at the grip (where the hand holds it), x along the barrel
  const BODY = [[-0.045, 0.062], [0.165, 0.062], [0.168, 0.03], [0.04, 0.026], [0.03, 0.006], [0.012, 0.004], [0.005, 0.022], [-0.012, 0.022],
    [-0.04, -0.075], [-0.072, -0.07], [-0.05, 0.022], [-0.05, 0.04]];
  const MAG = [[-0.04, -0.07], [-0.07, -0.066], [-0.078, -0.085], [-0.046, -0.09]];
  PROPS.pistol = function (o) {
    o = o || {};
    const metal = o.metal || '#232228';
    return {
      weapon: 'pistol', kind: 'pistol', frames: [], muzzleAt: {}, cur: null, o,
      update(t, A, S) {
        const mx = A.mx; if (!mx) return;
        const arm = S.arms[1];
        let d, u;
        const aimed = (mx.mode === 'aim' || mx.mode === 'aim1') && mx.d;
        if (aimed || mx.custom) { d = mx.d; u = mx.u; }
        else {
          // in a hanging hand: the barrel points along the body's front, tipped down with the forearm
          const hd = arm.hd, F = S.fc.F;
          const f = V.norm(V.sub(F, V.mul(hd, V.dot(F, hd))));
          d = V.norm(V.add(V.mul(f, 0.85), V.mul(hd, 0.5)));
          u = V.norm(V.mul(hd, -1)); u = V.norm(V.sub(u, V.mul(d, V.dot(u, d))));
        }
        const G = V.madd(arm.wr, arm.hd, 0.03 * A.B.H);
        const O = V.madd(G, u, 0.012);
        this.cur = { O, d, u, side: S.fc.R };
        for (const ts of mx.shots) if (t >= ts && this.muzzleAt[ts] === undefined) this.muzzleAt[ts] = V.madd(V.madd(O, d, 0.17), u, 0.05);
        this.cur.mag = mx.mag; this.cur.magHand = mx.mag === 'hand' ? S.arms[0].wr.slice() : null;
        this.cur.shots = mx.shots.slice(); this.cur.t = t;
        this.cur.at = Array.isArray(mx.at) ? mx.at.slice() : null;
        this.cur.drops = (mx.drops || []).map((q) => {
          const u2 = Math.max(0, t - q.t0); let p = V.add(q.p0, V.mul(q.v0, u2)); p[1] -= 4.9 * u2 * u2;
          const gy = A.ground(p[0], p[2]) + 0.008; let lying = false;
          if (p[1] <= gy) { p[1] = gy; lying = true; }
          return { p, d: q.d, lying, t: u2 };
        }).filter((q) => q.t > 0);
        this.cur.hand = arm.wr.slice();
      },
      store(fi) { this.frames[fi] = this.cur ? Object.assign({}, this.cur) : null; },
      /* after the simulation: this pistol's shots as effects (see PROPS.shotEffects in props/rifle.js) */
      effects(W, A) { return PROPS.shotEffects ? PROPS.shotEffects(this, A, o, 'pistol', (f) => V.madd(V.madd(f.O, f.d, 0.17), f.u, 0.047)) : []; },
      part(S, cam, st, fi, A, mirror) {
        const f = this.frames[fi]; if (!f) return null;
        const self = this;
        const W = (q, O, d, u) => { const p = V.madd(V.madd(O || f.O, d || f.d, q[0]), u || f.u, q[1]); return cam.pk(p[0], p[1], p[2], mirror); };
        // the hand wraps the grip: draw the gun under the right arm when that side faces the camera
        const hp = cam.pk(f.hand[0], f.hand[1], f.hand[2], mirror);
        const toCam = V.norm(V.sub([cam.x, cam.y, cam.z], f.hand));
        const dep = hp[2] + (V.dot(f.side, toCam) > 0 ? 0.03 : -0.03);
        return {
          d: dep, kind: 'pistol',
          draw(ctx, P) {
            const poly = (pts, O, d, u) => pts.map((q) => { const p = W(q, O, d, u); return [p[0], p[1]]; });
            const parts = [poly(BODY)];
            if (f.mag === 'in') parts.push(poly(MAG));
            SE.Paint.rim(ctx, FIG.pathOf(parts), P.col(metal, 0.9), P.rimC, P.ox, P.oy, P.ra * 0.9);
            if (f.magHand) {
              const md = [0, -1, 0], mu = V.norm(V.cross(f.side, md));
              const pts = [[0, 0.0], [0.1, 0.0], [0.1, 0.025], [0, 0.025]].map((q) => { const p = V.madd(V.madd(f.magHand, md, q[0] - 0.02), [f.d[0], 0, f.d[2]], q[1] - 0.012); const r = cam.pk(p[0], p[1], p[2], mirror); return [r[0], r[1]]; });
              SE.Paint.rim(ctx, FIG.pathOf([pts]), P.col(metal, 0.9), P.rimC, P.ox, P.oy, P.ra * 0.9);
            }
            for (const q of f.drops) {
              const pts = [[0, 0], [0.1, 0], [0.1, 0.025], [0, 0.025]].map((r) => { const p = q.lying ? V.add(q.p, [q.d[0] * r[0], 0.004, q.d[2] * r[0] + r[1]]) : V.add(q.p, [r[1] * 0.3, -r[0], r[1]]); const s = cam.pk(p[0], p[1], p[2], mirror); return [s[0], s[1]]; });
              ctx.save(); FIG.pathOf([pts])(ctx); ctx.fillStyle = P.col(metal, 0.85); ctx.fill(); ctx.restore();
            }
            if (self.fxWired) return;   // the effects library draws the flash and smoke
            const mz = W([0.17, 0.047]);
            for (const ts of f.shots) {
              const u2 = f.t - ts;
              if (u2 >= 0 && u2 < 0.05 && PROPS.drawFlash) PROPS.drawFlash(ctx, mz, W([0.36, 0.047]), W([0.17, 0.12]), mz[3]);
              if (u2 > 0 && u2 < 0.8 && self.muzzleAt[ts] && PROPS.drawSmoke) PROPS.drawSmoke(ctx, cam, self.muzzleAt[ts], f.d, u2 * 1.2, st, mirror, ts);
            }
          },
        };
      },
    };
  };

  /* the library entry: held through the weapon layer, or placed flat on the ground */
  LIB.registerProp('pistol', {
    label: 'Pistol', about: 'Held: the moves weapon layer (low, two-hand or one-hand aim, fire with a flash, reload). Placed: lying on the ground.',
    defaults: { metal: '#232228' },
    held: (o) => PROPS.pistol(o),
    center: [0, 0.02, 0],
    draw(P, o) {   // lying on its side: the side profile turned flat
      const flat = (pts) => pts.map((q) => [q[0] - 0.06, 0.015 + 0.01 * (q[1] + 0.09), -q[1] * 0.4]);
      P.fill(P.path(flat(BODY)), o.metal, 0.9, 0.9);
    },
    shadow(G) { G.hull([[-0.13, 0.02, 0.03], [0.11, 0.02, 0.0], [0.11, 0.0, -0.02], [-0.13, 0.0, -0.03]]); },
    catalog: { set: 'shore-dawn', at: { x: 0, z: 6 }, held: { hand: 1, th: -Math.PI / 2 + 0.6, perf: () => (window.MOVES ? [MOVES.idle({ dur: 4 })] : null) }, cam: { x: 0.15, y: 1.2, z: 3.4, yaw: 0, F: 1500, py: 360 } },
  });
})();
