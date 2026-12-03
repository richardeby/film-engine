/* ============================================================================
   CHECK SCENE (port-back 2): _jungle-reverse  -  the jungle river from a reverse
   angle: the camera over the water looks back at the near bank, with the low sun
   behind it. With shore-dawn's legacy world the mud went dark here (its ground
   used uSunVis, zero when the sun is behind the camera); with shore-dawn's
   world() it keeps the sun (uSunVisG). 1 s, one shot; render frame 12.
   ========================================================================== */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 1.0,
    set: { name: 'jungle-river', palU: 0.3 },
    cast: [
      { name: 'A', costume: 'tactical', look: { camo: 'woodland', headgear: 'cap' }, x: -3.0, z: 6.4, th: 0.06, body: { height: 1.76 },
        items: [FILM.hold('rifle')], perf: [{ type: 'hold', dur: 2 }] },
    ],
    shots: [
      { start: 0, end: 1.0, at: 0, cam: { x: -1.0, y: 1.6, z: 15.0, yaw: Math.PI, F: 860, py: 360 } },
    ],
  });
})();
