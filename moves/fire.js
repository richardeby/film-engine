/* fire: shoot from the aim (after aim()).
   MOVES.fire({ shots = 3, rate = 7 (per s), at, gap = 0.15 })
   Each shot: muzzle flash for two frames, a smoke puff that drifts, the muzzle climbs and the
   hold comes back (rifle), or the gun flips up (pistol); the body rocks through the springs and
   the shooter re-settles between shots. Shot times snap to the 24 fps grid so every flash shows. */
(function () {
  const M = MOVES;
  M.def('fire', { group: 1, call: 'fire({ shots:3, rate:7 })', params: 'shots, rate (rounds/s), at (defaults to the current aim), settle (s)' }, (o) => M.act({}, (X) => {
    const mx = X.mx;
    const n = o.shots === undefined ? 3 : o.shots, rate = o.rate || (mx.kit === 'pistol' ? 2.6 : 7);
    const tgt = o.at ? M.targetOf(X, o.at) : () => mx.at;
    const shots = [];
    for (let k = 0; k < n; k++) { const ts = X.t0 + 0.12 + k / rate; shots.push(Math.ceil(ts * 24 - 1e-6) / 24); }
    const last = shots[shots.length - 1] - X.t0;
    const base = mx.aimPose || M.P.stand(X.B);
    return {
      dur: last + (o.settle === undefined ? 0.45 : o.settle),
      keys: [{ t: 0.1, c: base }, { t: last + 0.4, c: base }],
      wpn: { mode: mx.kit === 'pistol' && mx.mode === 'aim1' ? 'aim1' : 'aim', at: tgt(), shots },
    };
  }));
})();
