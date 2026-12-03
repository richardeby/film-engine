/* ============================================================================
   STAGING SHOT for the pass-night set: pass-blizzard. 5 s at 24 fps, two shots.
   - Shot 1 (wide): two figures in winter gear trudge up the trail between the rock walls
     into a blizzard; the moon low in the notch, the checkpoint cabin lit up the pass; the
     leader's flashlight cuts through the driven snow.
   - Shot 2 (medium-wide, lower, from behind-left): the second one stops and looks round
     while the leader goes on, the beam swinging ahead.
   Uses: the winter costume, MOVES (walk, lookAround), FX snow (blizzard), FX beam (flashlight).
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const handOf = (name) => (t, W) => { const A = W.get(name); const S = A.frames[Math.max(0, Math.min(A.frames.length - 1, Math.round(t * 24)))]; return S.arms[1].hand; };
  const aimOf = (name) => (t, W) => { const A = W.get(name); const S = A.frames[Math.max(0, Math.min(A.frames.length - 1, Math.round(t * 24)))]; const th = S.root.th + 0.12 * Math.sin(t * 1.3); return [Math.cos(th), -0.2, Math.sin(th)]; };

  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'pass-night', palU: 0.25 },
    cast: [
      { name: 'A', costume: 'winter', look: { parka: '#5a3a34' }, x: 0.45, z: 4.2, th: 1.53, body: { height: 1.78 },
        perf: M.seq(M.walk({ path: [[0.6, 9], [0.3, 13.5]], speed: 1.05 }), M.idle({ dur: 3, keep: true })) },
      { name: 'B', costume: 'winter', look: { parka: '#4a5a6a' }, x: -0.5, z: 2.2, th: 1.6, body: { height: 1.72 },
        perf: M.seq(M.walk({ to: [-0.3, 6.6], speed: 1.0 }), M.lookAround({ dur: 2.4, wide: 1.0, first: 'left' }), M.idle({ dur: 3, keep: true })) },
    ],
    effects: [
      FX.make('snow', { intensity: 0.75, blizzard: 0.55, wind: 1.2, cover: 0.0, seed: 3, start: -2, ramp: 0.5 }),
      // night in the blizzard: the snow effect's fog is a daylight white-out, so give it the night's
      // colour, let a pale moon burn through and keep the cold rims (an inline grade, last in the list)
      { kind: 'night-fog', grade(t, C) { C.U.uFogCol = FX.lin('#2a3252', 1); C.U.uSunVis = Math.max(C.U.uSunVis, 0.35); C.U.uSunCol = FX.lin('#c8d4ee', 4); C.st.rimA = Math.max(C.st.rimA, 0.7); C.st.sunVis = Math.max(C.st.sunVis, 0.5); } },
      FX.make('beam', { at: handOf('A'), dir: aimOf('A'), len: 16, spread: 0.11, haze: 0.9, intensity: 1.0, color: '#fff4dc', light: { k: 1.4, r: 3 }, seed: 4 }),
    ],
    shots: [
      { start: 0, end: 2.6, at: 0, cam: { x: 0.7, y: 1.75, z: -2.6, yaw: -0.02, F: 820, py: 392 } },
      { start: 2.6, end: 5.0, at: 2.6, cam: { x: -2.2, y: 1.15, z: 2.4, yaw: 0.16, F: 940, py: 405 } },
    ],
    init(W) { if (window.MOVES) MOVES.closeLog(W); },
  });
})();
