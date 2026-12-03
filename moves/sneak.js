/* sneak: a careful, low, quiet walk along a path.
   MOVES.sneak({ to:[x,z] | path:[[x,z],...], speed = 0.55, low = 1, stop = true })
   - low: 0.5 .. 1.5 scales how far the knees bend and the body leans
   - with a rifle or pistol prop, the weapon is carried at low ready (or aimed: wpn:{mode:'aim', at})
   Built on the engine gait (planted footsteps on the real path): bent knees, high careful foot
   lift, short steps, hunched shoulders, the head forward and level, slow start and stop. */
(function () {
  const M = MOVES;
  M.def('sneak', { group: 1, call: "sneak({ to:[x,z], speed:0.55, low:1 })", params: 'to | path, speed (m/s), low (0.5-1.5), stop, wpn' }, (o) => {
    const low = o.low === undefined ? 1 : o.low;
    return M.walk({
      to: o.to, path: o.path, speed: o.speed || 0.55, v0: o.v0, accel: 0.9, decel: 1.1, stop: o.stop,
      cadence: 0.95, lift: 1.45, width: 1.15, arms: 0.25,
      wpn: o.wpn,
      post: (c, tl, A) => {
        const H = A.B.H, k = low * M.smooth(0, 0.5, tl);
        c.ph -= 0.07 * H * k;
        c.pf -= 0.05 * k;
        c.pitch += 0.3 * k; c.bend += 0.2 * k;
        c.nod -= 0.3 * k;
        c.shrugL += 0.012 * H * k; c.shrugR += 0.012 * H * k;
        // arms held a little out from the body for balance, small swing
        c.lAbd += 0.18 * k; c.rAbd += 0.18 * k;
        c.lElb = M.lerp(c.lElb, 0.95 + (c.lElb - 0.25) * 0.4, k); c.rElb = M.lerp(c.rElb, 0.95 + (c.rElb - 0.25) * 0.4, k);
        c.lFlex = M.lerp(c.lFlex, 0.22 + c.lFlex * 0.35, k); c.rFlex = M.lerp(c.rFlex, 0.22 + c.rFlex * 0.35, k);
      },
    });
  });
})();
