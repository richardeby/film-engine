/* Check scene (port-back 5): the rider's look. village-lane's horse and rider on village-dusk, alone, the rider
   recoloured with rider.look (a red-brown cloak, a blue tunic) and his head aimed with rider.lookAt (at the well, on
   his left). Before port-back 5, rider.look was taken as the head-aim function, so a colour look threw. [port-back 5] */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 3.0,
    set: { name: 'village-dusk' },
    cast: [
      { animal: 'horse', name: 'horse', coat: 'grey', x: 0.45, z: 21.0, th: -Math.PI / 2,
        rider: { name: 'rider', costume: 'hooded-cloak', body: { height: 1.76 },
                 look: { cloak: '#7a2e22', cape: '#7a2e22', hood: '#7a2e22', top: '#34506e' },
                 lookAt: () => [-4.0, 1.2, 12.0] },
        perf: [{ type: 'move', path: [[0.35, 14.0], [0.2, 9.5]], speed: 1.7, v0: 1.7, stop: false }] },
    ],
    shots: [
      { start: 0, end: 3.0, at: 0.0, cam: { x: -2.5, y: 1.25, z: 5.2, yaw: 0.3, F: 1120, py: 368 } },
    ],
  });
})();
