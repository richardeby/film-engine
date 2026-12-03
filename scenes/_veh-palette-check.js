/* Check scene (not a film): a sedan with its lights on and a jeep with dust on any set, for the vehicles
   kit's palette fallbacks (VK.palOf). index.html?scene=_veh-palette-check&set=<name> (default neon-street). */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const setName = q.get('set') || 'neon-street';
  const car = VEH.sedan({ x: -8, z: 7, th: 0, v0: 6, duration: 3, legs: [{ path: [[0, 7], [12, 7]], speed: 6, stop: false }], lights: true, wet: 1 });
  const jeep = VEH.jeep({ x: -4, z: 10, th: 0, v0: 5, duration: 3, dust: 1, legs: [{ path: [[4, 10], [14, 10]], speed: 5, stop: false }] });
  window.SCENE = FILM.make({
    duration: 2,
    set: { name: setName },
    cast: [],
    props: [car, jeep],
    shots: [{ start: 0, end: 2, at: 0, cam: { x: 0, y: 1.6, z: -2, yaw: 0, F: 900, py: 330 } }],
  });
})();
