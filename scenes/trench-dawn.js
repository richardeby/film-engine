/* ============================================================================
   STAGING (places2-lab): trench-dawn  -  stand-to at dawn in a front-line trench;
   one man goes up the ladder and over the top. [places2-lab]
   The set is trench-ww1. Soldiers in the tactical gear recoloured khaki, with
   helmets and rifles (no period uniform yet), wait along the fire bay; two turn to
   watch the climber. Two parachute flares hang over no-man's-land.
   Two shots: down the trench from the traverse, then from behind the parados, over
   the trench into no-man's-land as he reaches the top of the ladder.
   6 s at 24 fps.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const ZC = 6, HW = 1.15, PI = Math.PI;
  let WW = null;
  const head = (n) => { const A = WW && WW.get(n); return A && A.skel ? A.skel.head : [0.6, 2.4, ZC + 0.8]; };
  const ladder = M.places.ladder({ x: 0.6, z: ZC + HW - 0.62, h: 2.95, lean: 0.55, col: '#5a4434' });
  const khaki = { camo: 'black', headgear: 'helmet', top: '#6b5f42', legs: '#62573c', vest: '#584e36', pouch: '#544a34', helmet: '#4e5040', feet: '#2e2820', skin: '#3a3226', face: '#8a6048' };
  const kh = (o) => Object.assign({}, khaki, o || {});
  const waitP = (dur, look) => [{ type: 'hold', dur, over: look ? { lookW: (t) => SE.smooth(1.4, 2.4, t) * 0.85, lookAt: () => head('climber') } : undefined }];
  window.SCENE = FILM.make({
    duration: 6.5,
    set: { name: 'trench-ww1' },
    props: [ladder],
    cast: [
      { name: 'climber', costume: 'tactical', look: kh(), x: -1.4, z: ZC - 0.25, th: 0, items: [FILM.hold('rifle')],
        perf: M.seq(M.idle({ dur: 0.3 }), M.climbLadder({ ladder, rungs: 7 }), M.idle({ dur: 3, keep: true, sway: 0 })) },
      { name: 's1', costume: 'tactical', look: kh({ top: '#625840' }), x: -4.4, z: ZC + 0.42, th: PI / 2, items: [FILM.hold('rifle')], perf: waitP(6.5, true) },
      { name: 's2', costume: 'tactical', look: kh(), x: -6.6, z: ZC - 0.35, th: 0.15, items: [FILM.hold('rifle')], perf: waitP(6.5, false) },
      { name: 's3', costume: 'tactical', look: kh({ top: '#5e5640' }), x: 3.1, z: ZC + 0.45, th: PI / 2, items: [FILM.hold('rifle')], perf: waitP(6.5, true) },
      { name: 's4', costume: 'tactical', look: kh(), x: 5.4, z: ZC - 0.35, th: PI - 0.2, items: [FILM.hold('rifle')], perf: waitP(6.5, false) },
      { name: 's5', costume: 'tactical', look: kh({ top: '#665a3e' }), x: 7.9, z: ZC + 0.4, th: PI / 2, items: [FILM.hold('rifle')], perf: waitP(6.5, false) },
    ],
    effects: [
      FX.make('flare', { kind: 'para', at: [9, 34, 46], start: -3, dur: 14, fall: 0.8, drift: [0.4, 0], seed: 3, intensity: 0.6, light: false }),
      FX.make('flare', { kind: 'para', at: [-24, 26, 70], start: -1, dur: 14, fall: 0.9, drift: [0.5, 0], seed: 5, intensity: 0.5, light: false }),
    ],
    shots: [
      { start: 0, end: 3.4, at: 0.0, cam: { from: { x: -10.4, y: 1.6, z: 5.55, yaw: PI / 2 - 0.09, F: 760, py: 330 }, to: { x: -10.0, y: 1.6, z: 5.55, yaw: PI / 2 - 0.08, F: 770, py: 330 }, ease: 'io' } },
      { start: 3.4, end: 6.5, at: 3.4, cam: { from: { x: -2.1, y: 3.75, z: 3.55, yaw: 0.34, F: 740, py: 300 }, to: { x: -1.9, y: 3.8, z: 3.7, yaw: 0.32, F: 750, py: 300 }, ease: 'io' } },
    ],
    init(W) { WW = W; },
  });
})();
