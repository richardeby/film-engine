/* [closeup-lab] Proof 2: hands at the beach at dawn, in a close shot (5 s, one shot).
   Two people stand facing each other on the sand with the low sun behind them. The older one
   holds out a small wrapped stone; the younger one's hand comes up open, closes on it; the giver's
   fingers open and let go; the stone is drawn in. The camera sits at hand height, side-on,
   and drifts in a little. Hand poses come from the moves (handOver: reach, grip, open) and
   from the shell being held. */
(function () {
  'use strict';
  const M = MOVES, D = MOVES.drama;
  const Z = 9.0;
  const shell = D.thing({ x: -0.42, y: 0.9, z: Z, th: 0.2, size: [0.075, 0.045, 0.06], col: '#d8c8b0', tie: '#b89c84', carry: [0.075, -0.035, 0.0] });
  shell.attach(0, 'giver', 1);
  const h = M.handOver({ from: 'giver', to: 'taker', thing: shell, take: 'r' });
  const giver = { name: 'giver', body: { height: 1.72 }, x: -0.5, z: Z, th: 0.06,
    look: { skin: '#8a5434', hair: '#2a2420', hairStyle: 'short', top: '#5a4a3e', legs: '#3a3038', sleeves: 'short', sleeve: '#5a4a3e',
      face: { age: 0.8, expr: [[0, 'neutral'], [1.6, 'smile']], beard: 'short' } },
    items: [shell.item('giver')],
    perf: M.seq(M.idle({ dur: 0.5 }), h.giver, M.idle({ dur: 4, keep: true })) };
  const taker = { name: 'taker', body: { height: 1.6 }, x: 0.55, z: Z + 0.05, th: Math.PI + 0.04,
    look: { skin: '#a87048', hair: '#1a1210', hairStyle: 'tail', top: '#8a3e36', legs: '#3a3038', sleeves: 'short', sleeve: '#8a3e36',
      face: { age: -0.3, expr: [[0, 'neutral'], [1.7, 'surprise'], [2.4, 'smile']] } },
    items: [shell.item('taker')],
    perf: M.seq(M.idle({ dur: 0.5 }), h.taker, M.idle({ dur: 4, keep: true })) };
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'shore-dawn', z0: 14.5, palU: 0.6, posts: false, tuftZ0: 4, tuftZ1: 12, tuftAvoid: (x, z) => Math.abs(z - Z) < 1.2 },
    cast: [giver, taker],
    props: [shell.prop],
    shots: [{ closeups: true, start: 0, end: 5.0, at: 0, cam: { from: { x: 0.0, y: 1.02, z: Z - 1.25, yaw: 0.0, F: 1350, py: 330 }, to: { x: 0.04, y: 1.0, z: Z - 1.08, yaw: 0.0, F: 1380, py: 335 }, ease: 'io' } }],
    init(W) { MOVES.closeLog && MOVES.closeLog(W); },
  });
})();
