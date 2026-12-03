/* Moves lab, group 2b: sit (chair, ground, ledge), sitTalk at a table, standUp from each.
   Three people side by side in one wide shot. */
(function () {
  'use strict';
  const M = MOVES, S = STAGE;
  const Z = 9.0;
  // chair (faces +x) and table
  const chairX = -3.4;
  const wood = '#5a4030', woodD = '#4a3428';
  const chair = [
    S.box({ x: chairX, z: Z, w: 0.42, d: 0.42, h: 0.045, y0: 0.41, col: wood, depthBias: 0.45, course: 9 }),
    S.box({ x: chairX - 0.19, z: Z, w: 0.04, d: 0.42, h: 0.5, y0: 0.455, col: woodD, depthBias: 0.5, course: 9 }),
  ];
  for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) chair.push(S.box({ x: chairX + dx, z: Z + dz, w: 0.035, d: 0.035, h: 0.41, col: woodD, depthBias: 0.5, course: 9 }));
  const tableX = -2.42;
  const table = S.box({ x: tableX, z: Z, w: 0.9, d: 0.8, h: 0.04, y0: 0.7, col: wood, depthBias: 0.6, course: 9 });
  const tparts = [table];
  for (const [dx, dz] of [[-0.4, -0.35], [0.4, -0.35], [-0.4, 0.35], [0.4, 0.35]]) tparts.push(S.box({ x: tableX + dx, z: Z + dz, w: 0.05, d: 0.05, h: 0.7, col: woodD, depthBias: 0.6, course: 9 }));
  // ledge (waist-high wall), the sitter faces -x once up
  const ledge = S.box({ x: 3.65, z: Z, w: 0.7, d: 1.2, h: 0.8, col: '#64503f', depthBias: 0.4, course: 0.27 });
  const body = { height: 1.74 };
  const s1 = S.who('S1', chairX + 0.44, Z, 0, 'civ', { body,
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      M.sit({ on: 'chair', seat: { x: chairX, z: Z, h: 0.455, th: 0 }, walk: false, turn: false, label: 'sit-chair' }),
      M.sitTalk({ table, dur: 3.2, to: [0.5, 1.2, Z], label: 'sitTalk' }),
      M.standUp({ label: 'standUp-chair' }),
      M.idle({ dur: 1.0 }),
    ) });
  const s2 = S.who('S2', 0.1, Z, 0, 'civ3', { body: { height: 1.7, bulk: 1.1 },
    perf: M.seq(
      M.idle({ dur: 0.6 }),
      M.sit({ on: 'ground', label: 'sit-ground' }),
      M.idle({ dur: 1.6, keep: true }),
      M.standUp({ label: 'standUp-ground' }),
      M.idle({ dur: 2.0 }),
    ) });
  const s3 = S.who('S3', 1.95, Z, 0, 'civ2', { body: { height: 1.72, bulk: 0.95 },
    perf: M.seq(
      M.idle({ dur: 0.2 }),
      M.sit({ on: 'ledge', seat: { x: 3.45, z: Z, h: 0.8, th: Math.PI }, label: 'sit-ledge' }),
      M.idle({ dur: 1.6, keep: true }),
      M.standUp({ label: 'standUp-ledge' }),
      M.idle({ dur: 2.0 }),
    ) });
  window.SCENE = S.film({ duration: 9.5, cast: [s1, s2, s3], props: chair.concat(tparts, [ledge]), cam: { x: 0.2, dz: 7.4, F: 1100, py: 340 }, zMid: Z });
})();
