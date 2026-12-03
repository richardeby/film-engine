/* climbLedge: up onto a ledge or wall top about chest to head height (1.1 to 1.6 m).
   MOVES.climbLedge({ box })          box: a STAGE.box, climbed along x (side-on staging)
   Returns [approach, climb]: walks to 0.42 m from the face, then: both hands reach up and grip
   the edge (IK-locked), a dip and a spring, the feet scramble onto the face, the arms pull the
   chest up to the edge, then press until the hips are over it, one foot comes up onto the top
   with the knee high, the weight goes over it, the other foot follows, the hands let go, and he
   stands up on top. Ends standing on the box (ph = top + standing height, feet planted at y = top);
   follow it with idle({keep:true}) or a jump down (jump reads the take-off height from the feet). */
(function () {
  const M = MOVES, V = M.V, PL = M.places, { smooth } = SE;
  M.def('climbLedge', { group: 3, call: 'climbLedge({ box })', params: 'box (STAGE.box, top 1.1-1.6 m)' }, (o) => {
    const box = o.box;
    const approach = PL.walkTo((A) => { const s = Math.sign(box.x - A.root.x) || 1; return [box.x - s * (box.w / 2 + 0.42), A.root.z]; }, { speed: o.speed || 1.3, accel: 1.8, decel: 2.2 });
    const act = M.act({}, (X) => {
      const B = X.B, H = X.H, w = B.stanceHalf, st = M.P.stand(B);
      const cr = PL.crossing(X, box) || { near: 0.42, top: box.y1 };
      const top = cr.top, near = cr.near;
      const grip = (s) => { const p = X.pt(near + 0.07, s * 0.16 * H, 0); p[1] = top + 0.035; return p; };
      const pl = X.plants;
      const t1 = 0.45, t2 = 0.62, t3 = 1.0, t4 = 1.3, t5 = 1.7, t6 = 2.15;
      const onTop = near + 0.3;
      // pelvis height (absolute) and root along the climb
      const P = (t) => {
        if (t < t1) return B.stand - 0.06 * H * smooth(0, t1, t);
        if (t < t2) return B.stand - 0.06 * H - 0.07 * H * smooth(t1, t2, t);
        if (t < t3) return (B.stand - 0.13 * H) + (top - 0.4 - (B.stand - 0.13 * H)) * smooth(t2, t3, t);
        if (t < t4) return (top - 0.4) + 0.48 * smooth(t3, t4, t);
        if (t < t5) return (top + 0.08) + (0.6 * B.stand - 0.08) * smooth(t4, t5, t);
        return (top + 0.6 * B.stand) + 0.4 * B.stand * smooth(t5, t6, t);
      };
      const rootF = (t) => (t < t3 ? 0.06 * smooth(t2, t3, t) : 0.06 + (onTop + 0.05 - 0.06) * smooth(t3, t5 + 0.1, t));
      const keys = [
        { t: 0.3, c: Object.assign({}, st, { ph: P(0.3), pitch: 0.06, bend: -0.05, nod: -0.35, lIK: 1, rIK: 1, lT: grip(-1), rT: grip(1),
          lHint: V.norm(V.add(V.mul(X.fr.R, -0.6), [0, -0.6, 0])), rHint: V.norm(V.add(V.mul(X.fr.R, 0.6), [0, -0.6, 0])) }), e: 'io' },
      ];
      for (const k of PL.curve(t1, t6, 0.05, (t) => {
        const press = smooth(t3, t4, t), over = smooth(t4, t5, t), up = smooth(t5, t6, t);
        return { ph: P(t), pitch: 0.12 + 0.35 * smooth(t2, t3, t) + 0.45 * press - 0.55 * over - 0.3 * up, bend: 0.05 + 0.3 * press - 0.2 * over - 0.1 * up,
          nod: -0.35 + 0.25 * smooth(t2, t3, t) + 0.15 * press - 0.1 * up, lIK: 1 - smooth(t4 + 0.15, t5, t), rIK: 1 - smooth(t4 + 0.25, t5 + 0.1, t),
          lFlex: 0.4, rFlex: 0.35, lElb: 0.5, rElb: 0.45, lAbd: 0.2, rAbd: 0.2 };
      })) keys.push(k);
      keys.push({ t: t6 + 0.3, c: Object.assign({}, st, { ph: top + B.stand, pitch: 0.05, bend: 0.06, nod: 0.05 }), e: 'io' });
      const root = []; for (let t = 0; t <= t6 + 1e-6; t += 0.05) root.push({ t, f: rootF(t), s: 0, e: 'lin' });
      // feet: scramble onto the face, then up onto the top (explicit paths)
      const R = 1, Lf = 0;
      const steps = []
        .concat(PL.footPath(R, t2 - 0.02, t2 + 0.22, PL.via([[pl[R].f, pl[R].s, 0, 0.4], [near - 0.26, w, 0.3, -0.2], [near - 0.17, w, 0.42, -0.5]]), { hold: -0.5 }))
        .concat(PL.footPath(Lf, t2 + 0.06, t2 + 0.32, PL.via([[pl[Lf].f, pl[Lf].s, 0, 0.4], [near - 0.27, -w, 0.18, -0.2], [near - 0.18, -w, 0.26, -0.5]]), { hold: -0.5 }))
        .concat(PL.footPath(R, t3 - 0.04, t4 + 0.04, PL.via([[near - 0.17, w, 0.42, -0.5], [near - 0.24, w, top - 0.15, 0.2], [near - 0.04, w, top + 0.22, 0.3], [onTop, w * 0.9, top, 0]])))
        .concat(PL.footPath(Lf, t3 + 0.02, t5 + 0.05, PL.via([[near - 0.18, -w, 0.26, -0.5], [near - 0.24, -w, 0.55, 0.3], [near - 0.22, -w, top - 0.2, 0.5], [near + 0.02, -w, top + 0.2, 0.4], [onTop + 0.12, -w * 1.1, top, 0]])));
      return { dur: t6 + 0.4, keys, root, steps };
    });
    return [approach, act];
  });
})();
