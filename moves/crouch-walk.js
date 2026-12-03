/* crouchWalk: moving bent double, fast short steps, below a wall line.
   MOVES.crouchWalk({ to:[x,z] | path, speed = 1.1, low = 1 })
   The pelvis drops about a fifth of the body height, the hips go back and the chest folds over
   the knees; cadence is quicker than a walk, steps are short and flat. Weapon at low ready. */
(function () {
  const M = MOVES;
  M.def('crouchWalk', { group: 1, call: "crouchWalk({ to:[x,z], speed:1.1, low:1 })", params: 'to | path, speed (m/s), low (0.5-1.3), stop, wpn' }, (o) => {
    const low = o.low === undefined ? 1 : o.low;
    return M.walk({
      to: o.to, path: o.path, speed: o.speed || 1.1, v0: o.v0, accel: 1.8, decel: 2.0, stop: o.stop,
      cadence: 1.4, lift: 0.75, width: 1.25, arms: 0.3,
      wpn: o.wpn,
      post: (c, tl, A) => {
        const H = A.B.H, k = low * M.smooth(0, 0.35, tl);
        c.ph -= 0.2 * H * k;
        c.pf -= 0.07 * k;
        c.pitch += 0.38 * k; c.bend += 0.3 * k;
        c.nod -= 0.42 * k;
        c.shrugL += 0.01 * H * k; c.shrugR += 0.01 * H * k;
        c.lAbd += 0.12 * k; c.rAbd += 0.12 * k;
        c.lFlex = M.lerp(c.lFlex, 0.45 + c.lFlex * 0.4, k); c.rFlex = M.lerp(c.rFlex, 0.45 + c.rFlex * 0.4, k);
        c.lElb = M.lerp(c.lElb, 1.2, k); c.rElb = M.lerp(c.rElb, 1.2, k);
      },
    });
  });
})();
