/* PROOF 1: a handler walks along the shore with the dog at heel. He stops; the dog sits and
   looks up at him. Then the dog runs ahead and jumps a rock.
   Three shots: a travelling three-quarter wide, a medium front view for the stop and the
   sit, then a wide side view that runs with the dog over the rock. */
(function () {
  'use strict';
  let WW = null;
  const ZH = 10.0, ZD = 9.4;   // the handler's line and the dog's (on his left, the camera side)
  const dogHead = () => { const A = WW && WW.get('dog'); return A && A.skel ? A.skel.skull : [0, 0.6, ZD]; };
  window.SCENE = FILM.make({
    duration: 10.4,
    set: { name: 'shore-dawn', z0: 15.0, palU: 0.6, posts: false, tuftZ0: 3, tuftZ1: 8.2, tuftN: 30, tuftAvoid: (x, z) => Math.abs(z - 9.7) < 1.3 },
    cast: [
      { name: 'handler', costume: 'work-vest', body: { height: 1.76 }, x: 2.2, z: ZH, th: Math.PI,
        perf: [
          { type: 'move', t: 0.3, path: [[-2.4, ZH]], speed: 1.3, v0: 0, accel: 1.8, decel: 2.2 },
          { type: 'hold', gap: 0, sway: 0.5, over: { lookW: (t) => SE.smooth(4.3, 4.9, t) * 0.85 * (1 - SE.smooth(6.75, 7.3, t)), lookAt: () => dogHead() } },
        ] },
      { animal: 'dog', name: 'dog', coat: 'shepherd', x: 2.3, z: ZD, th: Math.PI,
        perf: [
          { type: 'heel', handler: 'handler', side: 'left', lat: 0.6, back: 0.05, dur: 6.75, pant: 0.7 },
          { type: 'move', path: [[-11.5, ZD], [-26, ZD]], speed: 7.4, accel: 4.6, stop: false, jumps: [{ x: -11.5, z: ZD, h: 0.42, len: 1.8 }] },
        ] },
    ],
    props: [{ prop: 'rock', x: -11.5, z: ZD + 0.05, w: 0.75, d: 0.85, h: 0.4, seed: 21, col: '#8c735c' }],
    shots: [
      { start: 0, end: 3.7, at: 0.0, cam: (t, W) => { const x = W.hx(t); return { x: x - 3.6, y: 1.25, z: 4.2, yaw: 0.55, F: 1050, py: 330 }; } },
      { start: 3.7, end: 6.9, at: 3.7, cam: (t, W, u) => ({ x: -6.5 + 0.35 * SE.smooth(0, 1, u), y: 0.92 - 0.06 * SE.smooth(0, 1, u), z: 9.05, yaw: 1.4, F: 1150, py: 395 }) },   // a front view: they walk at us, stop, the dog sits beside him
      { start: 6.9, end: 10.4, at: 6.9, cam: (t, W) => { const x = W.dx(t); return { x: x - 1.2, y: 0.85, z: ZD - 6.6, yaw: 0.0, F: 1100, py: 370 }; } },
    ],
    init(W) {
      WW = W;
      W.hx = FILM.smoothTrack(W, (fi) => W.get('handler').frames[fi].root.x, 0.9, 0.9);
      W.dx = FILM.smoothTrack(W, (fi) => W.get('dog').frames[fi].root.x, 1.0, 0.85, Math.round(6.7 * 24));
    },
  });
})();
