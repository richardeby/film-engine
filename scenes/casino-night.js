/* TRANSIT LAB, place 4: a casino hall at night (5.0 s).
   Shot A (0-2.6 s), wide from the doors: chandeliers, gold light, the crowd in evening wear round the
   tables; a man in a white dinner jacket walks in down the middle.
   Shot B (2.6-5.0 s), a new angle, medium on the left table: he stops beside the woman in the red gown;
   she turns to him. [painter-lab: the room repainted; the guests now stroll, turn and talk instead of standing] */
(function () {
  'use strict';
  const M = MOVES;
  const tux = (top, extra) => Object.assign({ garment: 'tux', top: top || '#16161c' }, extra || {});
  const gown = (c, hair, extra) => Object.assign({ garment: 'gown', top: c, skirt: 'robe', skirtCol: c, sleeves: 'none', hairStyle: 'bun', hair: hair || '#2a1810' }, extra || {});
  const idle = (d) => M.seq(M.idle({ dur: d || 6 }));
  const cast = [
    { name: 'hero', costume: 'evening', body: { height: 1.82 }, x: -0.6, z: 0.8, th: Math.PI / 2 - 0.25, look: tux('#e8e2d4', { lapel: '#d8d2c4' }),
      perf: M.seq(M.walk({ to: [-2.15, 5.0], speed: 1.25, v0: 1.2 }), M.turnTo({ to: [-3.0, 5.6], dur: 0.6 }), M.idle({ dur: 3 })) },
    { name: 'red', costume: 'evening', body: { height: 1.7 }, x: -3.05, z: 5.55, th: Math.PI / 2 + 0.3, look: gown('#9a1a2a', '#2a1810', { sash: '#e8c870' }),
      perf: M.seq(M.idle({ dur: 3.2 }), M.turnTo({ to: [-2.1, 5.0], dur: 0.8 }), M.idle({ dur: 3 })) },
    { name: 'g1', costume: 'evening', body: { height: 1.8 }, x: -4.9, z: 6.9, th: 0.1, look: tux(), perf: M.seq(M.idle({ dur: 1.0 }), M.turnTo({ to: [-2.2, 4.4], dur: 0.9 }), M.idle({ dur: 4 })) },
    { name: 'g2', costume: 'evening', body: { height: 1.66 }, x: 2.2, z: 6.0, th: 0.2, look: gown('#1a3a5a', '#c8a060', { hairStyle: 'long' }), perf: M.seq(M.idle({ dur: 0.6 }), M.walk({ to: [0.7, 7.9], speed: 0.75 }), M.idle({ dur: 4 })) },
    { name: 'g3', costume: 'evening', body: { height: 1.84 }, x: 4.7, z: 7.7, th: Math.PI - 0.3, look: tux(), perf: M.seq(M.talk({ dur: 6, to: 'g6', energy: 0.9 })) },
    { name: 'g4', costume: 'evening', body: { height: 1.72 }, x: 1.3, z: 10.4, th: Math.PI / 2, look: gown('#2a2a2a', '#141012'), perf: M.seq(M.walk({ to: [3.5, 9.1], speed: 0.8 }), M.idle({ dur: 4 })) },
    { name: 'g5', costume: 'evening', body: { height: 1.78 }, x: -1.6, z: 12.4, th: -0.4, look: tux(), perf: M.seq(M.idle({ dur: 0.3 }), M.walk({ to: [-3.7, 10.9], speed: 0.8 }), M.idle({ dur: 4 })) },
    { name: 'g7', costume: 'evening', body: { height: 1.76 }, x: -6.2, z: 9.6, th: 0.5, look: tux('#1c1a24'), perf: M.seq(M.talk({ dur: 6, to: 'g8', energy: 1.0, seed: 7 })) },
    { name: 'g8', costume: 'evening', body: { height: 1.68 }, x: -5.5, z: 10.3, th: -2.5, look: gown('#b8a070', '#2a1810', { hairStyle: 'long' }), perf: M.seq(M.listen({ dur: 6, to: 'g7' })) },
    { name: 'g9', costume: 'evening', body: { height: 1.8 }, x: 6.8, z: 11.0, th: Math.PI + 0.4, look: tux(), perf: M.seq(M.idle({ dur: 0.8 }), M.walk({ to: [5.1, 9.2], speed: 0.85 }), M.idle({ dur: 4 })) },
    { name: 'g10', costume: 'evening', body: { height: 1.7 }, x: 3.6, z: 12.6, th: -1.2, look: gown('#2a5a4a', '#141012'), perf: M.seq(M.walk({ to: [5.9, 13.4], speed: 0.7 }), M.idle({ dur: 4 })) },
    { name: 'g6', costume: 'evening', body: { height: 1.7 }, x: 5.6, z: 5.4, th: Math.PI, look: gown('#5a2a6a', '#3a2418'), perf: M.seq(M.listen({ dur: 6, to: 'g3', arms: 'hips' })) },
  ];
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'casino-hall' },
    cast,
    shots: [
      { start: 0, end: 2.6, at: 0, cam: { from: { x: 0.3, y: 2.1, z: -4.2, yaw: -0.04, F: 760, py: 400 }, to: { x: 0.1, y: 2.05, z: -3.6, yaw: -0.06, F: 770, py: 400 }, ease: 'io' } },
      { start: 2.6, end: 5.0, at: 2.6, cam: { from: { x: 0.2, y: 1.6, z: 8.4, yaw: -2.42, F: 1000, py: 350 }, to: { x: 0.0, y: 1.6, z: 8.2, yaw: -2.44, F: 1030, py: 350 }, ease: 'io' } },
    ],
  });
})();
