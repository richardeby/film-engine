/* TRANSIT LAB, place 1: docks at night (5.0 s).
   Shot A (0-2.6 s), wide along the quay from the apron: black water and the cranes receding into the
   fog on the left, the sodium masts' cones of lit fog, the container stacks on the right. A sedan
   waits on the apron with its lamps on (it creeps forward a metre and stops). Two figures sneak along
   the front of a block of stacks, away from the car, toward the mouth of an aisle.
   Shot B (2.6-5.0 s), a new angle: low in the aisle between the stacks, looking out toward the quay.
   The two slip into the aisle and sneak toward the camera, backlit by the mast behind them; through
   the aisle mouth, the crane legs, the water and the far shore, and the waiting car's lamps. */
(function () {
  'use strict';
  const M = MOVES;
  const car = VEH.sedan({ x: 15.4, z: 23.0, th: Math.PI + 0.35, v0: 0.9, duration: 6,
    legs: [{ path: [[14.0, 22.5]], speed: 0.9, accel: 1, decel: 1.2, stop: true }],
    col: '#2c3036', lights: true, wet: 1 });
  const lead = { name: 'lead', costume: 'street', reflect: true, body: { height: 1.78 }, x: 7.0, z: 12.95, th: Math.PI,
    look: { garment: 'jacket', top: '#2c2e34', shirt: '#4a4844', legs: '#22232a', feet: '#1e1c1c', hat: 'beanie', hatCol: '#26262a' },
    perf: M.seq(M.sneak({ path: [[4.95, 12.3], [4.45, 9.0]], speed: 1.0, v0: 0.9, low: 1.0 }), M.idle({ dur: 3 })) };
  const second = { name: 'second', costume: 'street', reflect: true, body: { height: 1.72 }, x: 8.7, z: 13.2, th: Math.PI,
    look: { garment: 'hoodie', top: '#3a3a40', hood: '#3a3a40', legs: '#25252c', feet: '#2a2826' },
    perf: M.seq(M.sneak({ path: [[5.75, 12.75], [5.0, 10.4]], speed: 1.0, v0: 0.9, low: 0.9 }), M.idle({ dur: 3 })) };
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'docks-night' },   // the default masts, cranes and yard
    cast: [lead, second],
    props: [car],
    shots: [
      { start: 0, end: 2.6, at: 0, cam: { from: { x: -3.2, y: 1.85, z: 19.6, yaw: 1.72, F: 820, py: 380 }, to: { x: -2.8, y: 1.85, z: 19.5, yaw: 1.8, F: 820, py: 380 }, ease: 'io' } },
      { start: 2.6, end: 5.0, at: 2.6, cam: { from: { x: 4.05, y: 1.25, z: 0.6, yaw: 0.02, F: 900, py: 360 }, to: { x: 4.05, y: 1.25, z: 1.4, yaw: 0.02, F: 900, py: 360 }, ease: 'io' } },
    ],
  });
})();
