/* Check scene (places2-lab): hull-orbit with the space battle in its sky (battle: true; the painter comes from
   sets/space-battle, loaded through uses). The hull, the planet and the sun are hull-orbit's own. [places2-lab] */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 3.0,
    set: { name: 'hull-orbit', battle: true },
    uses: { sets: ['space-battle'] },
    cast: [{ name: 'A', costume: 'space-suit', look: { stripe: '#b8402e' }, x: -1.2, z: 8.4, th: 0.3, perf: [{ type: 'hold', dur: 3 }] }],
    shots: [{ start: 0, end: 3.0, at: 0, cam: { x: 0.0, y: 1.4, z: 3.2, yaw: 0.0, F: 820, py: 400 } }],
  });
})();
