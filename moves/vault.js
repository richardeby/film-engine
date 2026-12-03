/* vault: over a low wall (about 0.7 to 1.1 m), one hand planted on top.
   MOVES.vault({ wall, speed = 2.2 })        wall: a STAGE.box, long in z, crossed along x
   Returns [approach, vault]: a quick approach that plants about 0.6 m short of the wall (built at
   begin from wherever the actor is), then the vault: the lead hand reaches and plants on the
   top (IK-locked to the stone), a crouch and spring, the hips rise over the hand with the knees
   tucked under the chest, the feet pass just over the top, the hand lets go, one foot lands then
   the other, a compression, and up. The feet follow explicit paths (MOVES.places.footPath). */
(function () {
  const M = MOVES, V = M.V, PL = M.places, { smooth } = SE;
  M.def('vault', { group: 3, call: 'vault({ wall, speed:2.2 })', params: 'wall (STAGE.box), speed (approach m/s)' }, (o) => {
    const wall = o.wall, speed = o.speed || 2.2;
    const approach = M.walk({ to: [0, 0], speed, v0: o.v0, accel: 3.0, decel: 4.2 });
    approach.pre = (A) => { const s = Math.sign(wall.x - A.root.x) || 1; approach.core.o.path = [[wall.x - s * (wall.w / 2 + 0.62), A.root.z]]; };
    const act = M.act({}, (X) => {
      const B = X.B, H = X.H, w = B.stanceHalf, st = M.P.stand(B);
      const cr = PL.crossing(X, wall) || { near: 0.62, far: 0.62 + wall.w, top: wall.y1 };
      const top = cr.top, near = cr.near, far = cr.far;
      const hand = X.pt(near + 0.1, -0.13, 0); hand[1] = top + 0.035;
      const land = far + 0.55;
      const tH = 0.22, tTo = 0.3, tM = 0.52, tL = 0.82;
      const apex = top + 0.46, tuck = 0.4;
      const rootF = (t) => (t < tH ? 0.08 * smooth(0, 1, t / tH) : 0.08 + (land - 0.1) * (0.5 * smooth(0, 1, (t - tH) / (tL - tH)) + 0.5 * Math.min(1, (t - tH) / (tL - tH))));
      const pel = (t) => {
        if (t < tTo) return B.stand - 0.11 * H;
        if (t < tM) { const u = (t - tTo) / (tM - tTo); return (B.stand - 0.11 * H) + (apex - (B.stand - 0.11 * H)) * (1 - (1 - u) * (1 - u)); }
        const u = Math.min(1, (t - tM) / (tL - tM)); return apex + (B.stand - 0.03 * H - apex) * u * u;
      };
      const feet = (i, ta, tb, endF) => {
        const p0 = X.plants[i], sd = i ? 1 : -1;
        return PL.footPath(i, ta, tb, (u) => {
          const t = ta + (tb - ta) * u;
          const tk = [rootF(t) - 0.1, sd * w * 0.8, Math.max(pel(t) - tuck, 0)];
          const a = smooth(0, 0.32, u), b = smooth(0.72, 1, u);
          const f = (p0.f + (tk[0] - p0.f) * a) * (1 - b) + endF * b;
          const s = (p0.s + (tk[1] - p0.s) * a) * (1 - b) + sd * w * 1.1 * b;
          const y = tk[2] * a * (1 - b);
          return [f, s, y, 0.5 * (1 - b) + 0.2 * b];
        }, { hold: 0 });
      };
      const keys = [
        { t: 0.1, c: Object.assign({}, st, { ph: B.stand - 0.05 * H, pitch: 0.3, bend: 0.2, nod: -0.25, rFlex: -0.5, rElb: 0.4, lFlex: 0.9, lElb: 0.4 }), e: 'io' },
        { t: tH, c: { ph: pel(tH), pitch: 0.52, bend: 0.3, nod: -0.42, lIK: 1, lT: hand, lHint: V.norm(V.add(V.mul(X.fr.R, -0.6), [0, 0.1, 0])), rFlex: -0.7, rAbd: 0.3 }, e: 'io' },
      ];
      for (const k of PL.curve(tTo, tL, 0.04, (t) => {
        const u = (t - tTo) / (tL - tTo);
        return { ph: pel(t), pitch: 0.55 + 0.1 * Math.sin(Math.PI * u) - 0.25 * smooth(0.6, 1, u), bend: 0.3 - 0.12 * u, nod: -0.4 + 0.15 * u,
          rFlex: -0.4 + 1.6 * smooth(0, 0.5, u), rAbd: 0.3 + 0.5 * smooth(0, 0.5, u), rElb: 0.5,
          lIK: 1 - smooth(0.55, 0.75, u), lFlex: 0.9, lAbd: 0.4, lElb: 0.4 };
      })) keys.push(k);
      keys.push({ t: tL + 0.12, c: { ph: B.stand - 0.14 * H, pitch: 0.42, bend: 0.26, nod: -0.25, lFlex: 0.8, rFlex: 0.7, lAbd: 0.35, rAbd: 0.4, lIK: 0 }, e: 'out' });
      keys.push({ t: tL + 0.5, c: Object.assign({}, st, { ph: B.stand - 0.015 * H, pitch: 0.1, bend: 0.08, nod: 0.05, lFlex: 0.15, rFlex: 0.1 }), e: 'io' });
      const root = []; for (let t = 0; t <= tL + 1e-6; t += 0.04) root.push({ t, f: rootF(t), s: 0, e: 'lin' });
      return {
        dur: tL + 0.6, keys, root,
        steps: feet(1, tTo - 0.02, tL, land).concat(feet(0, tTo + 0.02, tL + 0.07, land + 0.14)),
      };
    });
    return [approach, act];
  });
})();
