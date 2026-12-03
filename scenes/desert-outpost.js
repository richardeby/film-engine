/* ============================================================================
   STAGING SHOT for the desert-dusk set: desert-outpost. 5 s at 24 fps, two shots.
   - Shot 1 (wide): the outpost at dusk, the sun going down behind the ridge, the
     searchlight sweeping from the tower. A jeep comes in from the right in its own dust
     toward the gate; a soldier crouch-walks to the forward sandbag line; a sentry at the
     gate post looks round; another sneaks along the wall.
   - Shot 2 (medium-wide, low, from the left): the soldier drops behind the sandbags and
     peeks over them toward the gate as the jeep pulls up; the sun on the ridge behind.
   Uses: the tactical costume (desert, woodland, black), VEH.jeep with a driver, MOVES
   (crouchWalk, takeCover, peek, lookAround, sneak), the rifle, FX beam (the searchlight),
   FX fire in a burn barrel (FXP.drum).
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const COVER = { x: -3.45, z: 11.4, w: 4.3, d: 0.55, h: 1.0 };
  const coverBox = STAGE.boxOf(COVER);
  const spot = STAGE.coverSpot(coverBox, 'front', 0.6);
  const GATE = [4.6, 1.2, 19.0];
  const LAMP = [-8.0, 7.45, 23.75];   // the tower's searchlight (set: tower at (-8.6, 25.2))

  const jeep = VEH.jeep({
    x: 21.5, z: 16.55, th: 3.022, v0: 7.5, duration: 9,
    legs: [{ path: [[11.5, 17.65], [4.9, 18.45]], speed: 7.5, accel: 3, decel: 4.0, stop: true }],
    col: '#8a7a58', wear: 0.55, rough: 0.05, dust: 1.2, driver: true,
  });
  const barrel = FXP.drum({ x: -0.7, z: 19.3, col: '#5a4a3a' });

  window.SCENE = FILM.make({
    duration: 5.0,
    set: {
      name: 'desert-dusk', palU: 0.18,
      cover: [[COVER.x - COVER.w / 2, COVER.z, COVER.x + COVER.w / 2, COVER.z, COVER.h]],
      scrubAvoid: (x, z) => (x > -9 && x < 0.5 && z > 8 && z < 12.5) || (x > -16 && x < -5 && z > 18),
    },
    cast: [
      { name: 'A', costume: 'tactical', look: { camo: 'desert' }, x: -5.3, z: 9.95, th: 0.3, body: { height: 1.78 },
        items: [FILM.hold('rifle')],
        perf: M.seq(M.idle({ dur: 0.1 }), M.takeCover({ spot, gait: 'crouch', speed: 1.15 }), M.peek({ dur: 1.2, aim: false, at: GATE }), M.idle({ dur: 3, keep: true })) },
      { name: 'B', costume: 'tactical', look: { camo: 'desert', headgear: 'cap' }, x: 10.8, z: 13.95, th: -1.45, body: { height: 1.72 },
        items: [FILM.hold('rifle')],
        perf: M.seq(M.idle({ dur: 0.4 }), M.lookAround({ dur: 3.0, wide: 1.1, first: 'right' }), M.idle({ dur: 3, keep: true })) },
      { name: 'C', costume: 'tactical', look: { camo: 'woodland' }, x: -15.5, z: 20.6, th: 0.02, body: { height: 1.75 },
        items: [FILM.hold('rifle')],
        perf: M.seq(M.sneak({ to: [-9.5, 20.7], speed: 0.75 }), M.idle({ dur: 3, keep: true })) },
    ],
    props: [jeep, barrel],
    effects: [
      FX.make('beam', { at: LAMP, dir: (t) => { const a = 0.55 * Math.sin(t * 0.55 + 0.4); const tx = -22 + 9 * a, tz = 11 + 3 * Math.cos(t * 0.55); return [tx - LAMP[0], -LAMP[1], tz - LAMP[2]]; }, len: 34, spread: 0.06, haze: 0.55, intensity: 0.9, color: '#fff0d2', light: { k: 1.6, r: 4 }, seed: 2 }),
      FX.make('fire', { at: [-0.7, 0.88, 19.3], size: 0.42, w: 0.36, d: 0.3, seed: 5, light: { k: 2.0, r: 3.0 } }),
    ],
    shots: [
      { start: 0, end: 2.6, at: 0, cam: (sceneT, W) => ({ x: 0.6, y: 1.9, z: -2.6, yaw: W.pan(sceneT), F: 860, py: 388 }) },
      { start: 2.6, end: 5.0, at: 2.6, cam: { x: -5.2, y: 1.05, z: 4.6, yaw: 0.16, F: 900, py: 400 } },
    ],
    init(W) {
      W.pan = FILM.smoothTrack(W, (fi) => { const m = jeep.motion(fi / 24); return 0.02 + 0.06 * Math.atan2(m.x - 0.6, m.z + 2.6); }, 0.5, 1.0);
      if (window.MOVES) MOVES.closeLog(W);
    },
  });
})();
