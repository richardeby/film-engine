/* ============================================================================
   STAGING (places2-lab): space-battle  -  two crew on the dorsal hull of a capital
   ship while the fleet action goes on above the planet. [places2-lab]
   The set is space-battle (the hull, the planet, the battle painted in the sky).
   A walks along the rail and stops to point at the burning wreck; B holds the rail
   and turns to look where A points. A wide from behind the crest, then a low angle
   from the side with the battle over their heads.
   5.5 s at 24 fps.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const ZC = 9, R = 10, RZ = ZC - 0.85;
  const gr = (x, z) => { const dz = z - ZC; return Math.sqrt(R * R - dz * dz) - R; };
  const AT = [6.0, 4.4, 30.0];     // the wreck's direction (az 0.2, el 0.16), brought close
  window.SCENE = FILM.make({
    duration: 5.5,
    set: { name: 'space-battle' },
    cast: [
      { name: 'A', costume: 'space-suit', look: { stripe: '#b8402e' }, x: -3.6, z: RZ - 0.45, th: 0, body: { height: 1.8 },
        perf: M.seq(M.walk({ to: [-0.9, RZ - 0.45], speed: 1.0 }), M.idle({ dur: 0.15 }), M.point({ at: AT, dur: 2.0 }), M.idle({ dur: 2.0, keep: true })) },
      { name: 'B', costume: 'space-suit', look: { stripe: '#3a6ab8' }, x: 1.5, z: RZ - 0.4, th: Math.PI * 0.85, body: { height: 1.76 },
        perf: [{ type: 'hold', dur: 1.6 }, { type: 'turn', to: Math.PI * 0.42, dur: 1.0 }, { type: 'hold', dur: 3.0, over: { lookW: (t) => SE.smooth(2.2, 3.0, t), lookAt: () => AT } }] },
    ],
    shots: [
      { start: 0, end: 2.9, at: 0.0, cam: { from: { x: -0.4, y: 1.45, z: 2.6, yaw: 0.04, F: 720, py: 470 }, to: { x: -0.2, y: 1.5, z: 3.0, yaw: 0.05, F: 730, py: 470 }, ease: 'io' } },
      { start: 2.9, end: 5.5, at: 2.9, cam: { from: { x: 3.9, y: 0.75, z: 5.4, yaw: -0.42, F: 900, py: 470 }, to: { x: 3.7, y: 0.8, z: 5.7, yaw: -0.38, F: 900, py: 470 }, ease: 'io' } },
    ],
  });
  void gr;
})();
