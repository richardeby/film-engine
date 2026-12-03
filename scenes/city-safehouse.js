/* City place 3: the safehouse (5.5 s).
   Night. The agent in the long coat is already at the table under the desk lamp, talking; the contact
   in the red jacket crosses the room and sits down opposite. Shot A (0-2.8 s): wide, from the front
   corner: the window with its blinds and the city's neon, the wall of maps and photos, the lamp.
   Shot B (2.8-5.5 s): over the contact's shoulder onto the agent, the board behind him; the contact
   settles and answers. */
(function () {
  'use strict';
  const M = MOVES;
  const T = { x: -0.35, z: 2.55, w: 1.1, d: 0.76, h: 0.74 };
  const table = Object.assign({ y0: 0, y1: T.h, x0: T.x - T.w / 2, x1: T.x + T.w / 2, z0: T.z - T.d / 2, z1: T.z + T.d / 2, top: () => T.h }, T);
  const chairs = [{ x: -1.46, z: T.z, th: 0 }, { x: 0.76, z: T.z, th: Math.PI }];
  const headA = [chairs[0].x + 0.12, 1.18, T.z], headB = [chairs[1].x - 0.12, 1.14, T.z];
  const agent = { name: 'agent', costume: 'street', body: { height: 1.78 }, x: chairs[0].x + 0.44, z: T.z, th: 0,
    look: { garment: 'coat', top: '#4e4438', coat: '#4e4438', belt: '#2a221c', legs: '#24242a', hair: '#2a2420', hairStyle: 'short' },
    perf: M.seq(
      M.idle({ dur: 0.2 }),
      M.sit({ on: 'chair', seat: { x: chairs[0].x, z: chairs[0].z, h: 0.455, th: 0 }, walk: false, turn: false }),
      M.sitTalk({ table, dur: 3.4, to: headB, energy: 1.15, seed: 3, label: 'sitTalk-agent' }),
      M.idle({ dur: 4, keep: true })) };
  const contact = { name: 'contact', costume: 'street', body: { height: 1.7 }, x: 1.95, z: 1.15, th: Math.PI * 0.75,
    look: { garment: 'jacket', top: '#7a3a32', shirt: '#c8bca8', legs: '#2a3048', hairStyle: 'long', hair: '#1a1210' },
    perf: M.seq(
      M.idle({ dur: 0.4 }),
      M.sit({ on: 'chair', seat: { x: chairs[1].x, z: chairs[1].z, h: 0.455, th: Math.PI }, speed: 1.05, label: 'sit-contact' }),
      M.idle({ dur: 0.3, keep: true }),
      M.sitTalk({ table, dur: 3, to: headA, energy: 0.85, seed: 9, label: 'sitTalk-contact' }),
      M.idle({ dur: 3, keep: true })) };
  window.SCENE = FILM.make({
    duration: 5.5,
    sceneDuration: 8.0,
    set: { name: 'safehouse', table: T, chairs },
    cast: [agent, contact],
    shots: [
      { start: 0, end: 2.8, at: 1.9, cam: { from: { x: -1.95, y: 1.58, z: -0.75, yaw: 0.27, F: 760, py: 385 }, to: { x: -1.75, y: 1.56, z: -0.55, yaw: 0.29, F: 780, py: 385 }, ease: 'io' } },
      { start: 2.8, end: 5.5, at: 4.7, cam: { from: { x: 1.62, y: 1.36, z: 1.3, yaw: -0.74, F: 900, py: 370 }, to: { x: 1.56, y: 1.36, z: 1.36, yaw: -0.76, F: 930, py: 370 }, ease: 'io' } },
    ],
    init(W) { MOVES.closeLog(W); },
  });
})();
