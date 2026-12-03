/* ============================================================================
   PROOF SCENE for the merged engine (moves + vehicles + effects on one set): shore-skirmish.
   8 s at 24 fps, two shots and one cut, on the shore-dawn beach.
   - Shot 1 (wide): a jeep runs along the shore in its own dust and brakes to a stop; a soldier with
     a rifle sneaks across the foreground toward a rock.
   - Cut (a short ellipsis: the second shot picks up a moment later).
   - Shot 2 (medium-wide, from behind-left): he takes cover behind the rock, peeks over it,
     rises to aim across the bay and fires a burst (effects-library muzzle flashes and tracers, via the
     rifle prop); the far target goes up in an explosion that lights the sky and the figure, and rain
     sweeps in.
   Uses: VEH.jeep (vehicle, with a driver), MOVES (sneak, takeCover, peek, aim, fire), the rifle and
   rock props, FX explosion + rain (+ the rifle's muzzle flashes and tracers).
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const rock = { x: 1.2, z: 10.3, w: 1.5, d: 1.1, h: 0.95, seed: 9, col: '#a6825c' };
  const cover = STAGE.coverSpot(STAGE.boxOf(rock), 'front', 0.42);
  const TARGET = [-27.5, 2.0, 75];        // the far target across the bay
  // film/scene times, tuned from the move log: sneak 0.16-3.67, takeCover -6.57, peek -7.90, aim -8.76, fire
  // (shots at 8.92, 9.08, 9.25, 9.42; the last tracer lands ~0.4 s later). Shot 2 is an ellipsis: it opens
  // 3.25 s of scene time later (a whole number of frames), as he settles into cover.
  const T = { cut: 3.25, at2: 6.5, exp: 9.8, rain: 8.4, end: 8.0 };

  const jeep = VEH.jeep({
    x: -24, z: 12.8, th: 0, v0: 9, duration: 12,
    legs: [{ path: [[-17, 12.8], [-10.5, 12.5], [-6.0, 12.4]], speed: 9, accel: 3, decel: 5.0, stop: true }],
    col: '#5d6a3c', wear: 0.5, rough: 0.05, dust: 1, driver: true,
  });

  const soldier = {
    name: 'A', x: -1.45, z: 8.3, th: 0.42, look: STAGE.looks.soldier, body: { height: 1.76 },
    items: [FILM.hold('rifle')],
    perf: M.seq(
      M.idle({ dur: 0.15 }),
      M.sneak({ to: [0.6, 9.2], speed: 0.85 }),
      M.takeCover({ spot: cover, gait: 'crouch' }),
      M.peek({ dur: 0.3, aim: true, at: TARGET }),
      M.aim({ at: TARGET, stance: 'stand', hold: 0.3 }),
      M.fire({ shots: 4, rate: 6 }),
      M.idle({ dur: 3, keep: true }),
    ),
  };

  window.SCENE = FILM.make({
    duration: T.end,
    set: { name: 'shore-dawn', z0: 15.5, palU: 0.6, posts: false, tuftZ0: 3, tuftZ1: 13.5, tuftN: 46,
      tuftAvoid: (x, z) => (x < -1.5 && Math.abs(z - 12.6) < 1.5) || Math.hypot(x - 0.7, z - 9.6) < 1.6 || Math.hypot(x + 0.7, z - 8.7) < 1.0 },
    cast: [soldier],
    props: [jeep, Object.assign({ prop: 'rock' }, rock)],
    effects: [
      FX.make('explosion', { at: [TARGET[0], 0, TARGET[2]], start: T.exp, intensity: 4, layer: 'mid', seed: 3, smokeDur: 6, light: { r: 50, k: 10 } }),
      FX.make('rain', { intensity: 0.85, start: T.rain, ramp: 1.3, wind: 1.6, seed: 4 }),
    ],
    shots: [
      // 1: wide, the operator pans a little with the jeep
      { start: 0, end: T.cut, at: 0, cam: (sceneT, W) => ({ x: -0.6, y: 1.55, z: 0.6, yaw: W.pan(sceneT), F: 900, py: 330 }) },
      // 2: medium-wide from behind the soldier: he is right of centre against the sea, the line of fire crosses
      //    the frame to the target on the left, the stopped jeep at the left edge, the stilt houses clear on the right
      { start: T.cut, end: T.end, at: T.at2, cam: { x: 0.0, y: 1.45, z: 3.6, yaw: -0.1, F: 900, py: 330 } },   // round 2: houses clear of his silhouette
    ],
    init(W) {
      W.pan = FILM.smoothTrack(W, (fi) => { const m = jeep.motion(fi / 24); return -0.08 + 0.1 * Math.atan2(m.x + 0.6, m.z - 0.6); }, 0.6, 1.0);
      if (window.MOVES) MOVES.closeLog(W);
    },
  });
})();
