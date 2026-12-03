/* PORT-BACK PROOF (2026-11-25): pieces from three labs in one shot.
   The neon street in the rain (city lab), a handler in street clothes (city lab's costume) with the
   shepherd at heel (animals lab), and the sedan passing in the far lane (vehicles lab), 4.5 s.
   From the road, a three-quarter front view down the street, trucking with the pair as they walk
   toward us along the far sidewalk under the signs. The sedan cuts across in front of them at
   about 2 s. He stops; the dog stops, sits and looks up at him; he looks down at it. */
(function () {
  'use strict';
  let WW = null;
  const ZH = 10.55, ZD = 9.95;   // the handler's line, and the dog's on his left (the curb side, toward the camera)
  const dogHead = () => { const A = WW && WW.get('dog'); return A && A.skel ? A.skel.skull : [0, 0.6, ZD]; };
  /* the sedan comes up the far lane from down the street (it drives toward -x, at us), so its
     headlamps never sit just off frame close to the lens (see notes.md, port-back: a sedan entering
     from beside the camera with its lights on smeared blocky colour over the wet road) */
  const car = VEH.sedan({ x: 18.5, z: 6.8, th: Math.PI, v0: 10, duration: 6,
    legs: [{ path: [[0, 6.8], [-40, 6.8]], speed: 10, stop: false }],
    col: '#5c2a2e', lights: true, wet: 1 });
  window.SCENE = FILM.make({
    duration: 4.5,
    set: { name: 'neon-street' },
    cast: [
      { name: 'handler', costume: 'street', reflect: true, body: { height: 1.8 }, x: 3.4, z: ZH, th: Math.PI,
        look: { garment: 'hoodie', top: '#3e4a3c', hood: '#3e4a3c', legs: '#262a34', feet: '#2a2622' },
        perf: [
          { type: 'move', t: 0.0, path: [[0.0, ZH]], speed: 1.3, v0: 1.3, decel: 2.0 },
          { type: 'hold', gap: 0, sway: 0.5, over: { lookW: (t) => SE.smooth(3.0, 3.6, t) * 0.85, lookAt: () => dogHead() } },
        ] },
      { animal: 'dog', name: 'dog', coat: 'shepherd', reflect: true, x: 3.45, z: ZD, th: Math.PI,
        perf: [{ type: 'heel', handler: 'handler', side: 'left', lat: 0.7, back: 0.05, dur: 6, pant: 0.6, sitDelay: 0.25 }] },
    ],
    props: [car],
    effects: [
      FX.make('rain', { intensity: 0.7, density: 0.75, start: -5, dur: 100, ramp: 0.05, wind: 1.2, grade: false, seed: 6 }),
    ],
    shots: [
      { start: 0, end: 4.5, at: 0, cam: (t, W) => ({ x: W.hx(t) - 5.4, y: 1.6, z: -1.5, yaw: 0.42, F: 1450, py: 330 }) },
    ],
    init(W) {
      WW = W;
      W.hx = FILM.smoothTrack(W, (fi) => W.get('handler').frames[fi].root.x, 0.8, 0.9);
    },
  });
})();
