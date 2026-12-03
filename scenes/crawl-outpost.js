/* ============================================================================
   PROOF [moves2-lab]: crawl-outpost  -  a crawl under the searchlight at the desert
   outpost. 5.0 s of film (scene 1.8 s on: the soldier went prone before the shot).
   A soldier in desert tactical crawls along the sandbag wall (MOVES.crawlLow) while
   the tower's searchlight sweeps the sand just beyond it and across the top of the bags.
   - Shot 1 (medium-wide, low, from the front-left): the wall, the beam crossing above,
     the soldier low along the bags.
   - Shot 2 (low, three-quarter front, close to the ground): elbows and knees working, head up.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const Z = 10.72;                      // the soldier's line, just in front of the bags (wall at z 11.4)
  const LAMP = [-8.0, 7.45, 23.75];     // the tower's searchlight (set: tower at (-8.6, 25.2))
  const S2 = 4.35;                      // shot 2 starts here in scene time
  window.SCENE = FILM.make({
    duration: 5.0,
    set: {
      name: 'desert-dusk', palU: 0.42,
      cover: [[-7.2, 11.4, -0.6, 11.4, 1.0]],
      scrubAvoid: (x, z) => (x > -10 && x < 1.5 && z > 7.5 && z < 12.6) || (x > -16 && x < -5 && z > 18),
    },
    cast: [
      { name: 'A', costume: 'tactical', look: { camo: 'desert', headgear: 'helmet' }, x: -5.9, z: Z, th: 0.0, body: { height: 1.78 }, seed: 5,
        items: [FILM.hold('rifle')],
        perf: M.seq(M.goProne({}), M.crawlLow({ dist: 1.75, speed: 0.34, label: 'crawlLow' }), M.idle({ dur: 2, keep: true })) },
    ],
    effects: [
      // the beam sweeps the sand just beyond the wall, back and forth across the soldier's line
      FX.make('beam', { at: LAMP, dir: (t) => { const tx = -3.4 + 3.6 * Math.sin(t * 0.85 - 1.2), tz = 13.0 + 0.5 * Math.cos(t * 0.6); return [tx - LAMP[0], -LAMP[1], tz - LAMP[2]]; },
        len: 34, spread: 0.06, haze: 0.6, intensity: 1.0, color: '#fff0d2', light: { k: 1.8, r: 4 }, seed: 2 }),
    ],
    shots: [
      { start: 0, end: 2.6, at: 1.8, cam: { from: { x: -5.6, y: 1.2, z: 5.7, yaw: 0.2, F: 880, py: 420 }, to: { x: -5.1, y: 1.15, z: 5.9, yaw: 0.22, F: 880, py: 420 }, ease: 'io' } },
      { start: 2.6, end: 5.0, at: S2, cam: { from: { x: -2.2, y: 0.5, z: 7.9, yaw: -0.5, F: 950, py: 420 }, to: { x: -2.0, y: 0.48, z: 8.0, yaw: -0.46, F: 950, py: 420 }, ease: 'io' } },
    ],
    init(W) { if (window.MOVES) MOVES.closeLog(W); },
  });
})();
