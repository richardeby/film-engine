/* [closeup-lab] Hands test: one person, forearms raised in front of the chest, both hands running
   through the poses, one per second: 0.6 relaxed, 1.6 fist, 2.6 point, 3.6 open, 4.6 grip,
   5.6 reach. Beach at dawn (backlit); ?set=neon for the neon street. Frame f = 24 * t. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const neon = q.get('set') === 'neon';
  const M = MOVES;
  const order = ['relaxed', 'fist', 'point', 'open', 'grip', 'reach'];
  const keys = order.map((p, i) => [i + 0.45, p, 0.3]);
  const B = FIG.body({ height: 1.74 });
  window.SCENE = FILM.make({
    duration: 6.4,
    set: neon ? { name: 'neon-street' } : { name: 'shore-dawn', z0: 14.5, palU: 0.62, posts: false, tuftZ0: 4, tuftZ1: 12 },
    cast: [{ name: 'h', body: { height: 1.74 }, x: 0.05, z: 1.75, th: -Math.PI / 2 + 0.25, costume: neon ? 'street' : undefined,
      look: { skin: q.get('skin') || '#a87048', top: '#4a5a6a', legs: '#3a3038', sleeves: 'long', hair: '#2a1a12', face: { expr: 'neutral', gaze: 'camera' } },
      hands: { r: keys, l: keys },
      perf: [M.idle({ dur: 7, pose: M.drama.relax(B, { rFlex: 0.7, rElb: 1.5, rAbd: 0.25, rTw: 0.2, lFlex: 0.62, lElb: 1.65, lAbd: 0.25, lTw: 0.2 }) })] }],
    shots: [{ closeups: true, start: 0, end: 6.4, at: 0, cam: { x: 0.0, y: 1.35, z: 0.2, yaw: 0, F: 1250, py: 330 } }],
  });
})();
