/* runPanic: running away in fear.
   MOVES.runPanic({ to:[x,z] | path, speed = 4.4, lookBack: [t, ...], lookSide: 1 | -1, stop })
   The engine's run gait (planted footsteps, run cadence) with the upper body of someone fleeing:
   the torso more upright, the head up, the arms loose, high and wide, flailing out of step with
   the legs, and glances back over the shoulder (lookBack: local times, s) that twist the chest. */
(function () {
  const M = MOVES, PL = M.places, { smooth, lerp } = SE;
  M.def('runPanic', { group: 3, call: 'runPanic({ to:[x,z], speed:4.4, lookBack:[0.8] })', params: 'to | path, speed (m/s), lookBack (local times), lookSide (1 right / -1 left), stop' }, (o) => {
    const looks = o.lookBack || [0.8];
    const side = o.lookSide || 1;
    return M.walk({
      to: o.to, path: o.path, speed: o.speed || 4.4, v0: o.v0, accel: o.accel || (o.v0 > 2 ? 5.5 : 2.6), decel: o.decel || 5.0, stop: o.stop, look: 0.5,
      arms: 1.15, lean: -0.12,
      post: (c, tl, A, t) => {
        const k = smooth(0, 0.45, tl);
        // arms: loose, high and wide, out of step with the legs
        c.lAbd += k * (0.5 + 0.28 * Math.sin(t * 6.3 + 0.4)); c.rAbd += k * (0.55 + 0.28 * Math.sin(t * 5.4 + 2.1));
        c.lFlex += k * (0.25 + 0.4 * Math.sin(t * 4.9 + 1.1)); c.rFlex += k * (0.2 + 0.4 * Math.sin(t * 5.8 + 2.9));
        c.lElb = lerp(c.lElb, 0.55 + 0.35 * Math.sin(t * 6.7), 0.6 * k); c.rElb = lerp(c.rElb, 0.6 + 0.35 * Math.sin(t * 7.3 + 1.3), 0.6 * k);
        c.lTw -= 0.2 * k; c.rTw -= 0.2 * k;
        // upright, head up
        c.pitch -= 0.04 * k; c.nod -= 0.14 * k;
        c.shrugL += 0.012 * A.B.H * k; c.shrugR += 0.012 * A.B.H * k;
        // glances back over the shoulder
        let lb = 0; for (const tb of looks) lb = Math.max(lb, PL.bump(tl, tb, 0.2, 0.32, 0.26));
        c.turn += side * 1.4 * lb; c.twist += side * 0.42 * lb; c.pitch -= 0.06 * lb; c.nod -= 0.05 * lb;
        c.lAbd += 0.25 * lb; c.rAbd += 0.25 * lb;
      },
    });
  });
})();
