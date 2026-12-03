/* [closeup-lab] Visor test: an astronaut on the moon in a close shot, the visor cleared (look.visorClear) so the
   face shows behind it; the expression changes from neutral to fear to resolve, and the eyes blink. */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 3.0,
    set: { name: 'moon-surface' },
    cast: [{ name: 'a', costume: 'space-suit', body: { height: 1.8 }, x: 0, z: 2.2, th: -Math.PI / 2 + 0.35,
      look: { visorClear: 0.75, skin: '#c08a60', hair: '#2a1a12', faceHair: 'crop',
        face: { expr: [[0, 'neutral'], [0.9, 'fear'], [1.9, 'resolve']], gaze: 'camera', blink: [0.5, 2.4] } } }],
    shots: [{ closeups: true, start: 0, end: 3.0, at: 0, cam: { x: 0.1, y: 1.66, z: 0.75, yaw: -0.02, F: 1300, py: 330 } }],
  });
})();
