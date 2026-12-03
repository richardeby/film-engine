/* ============================================================================
   HISTORY STAGING 2: h2-battle  -  the battlefield in smoke and fire.
   5.0 s at 24 fps, two shots and one continuity cut.
   - Shot 1 (wide, slow push): a line of soldiers in mail and surcoats, a knight
     in plate and a banner bearer hold on the trampled field, backlit by a red
     sun in the smoke; fires burn round a broken cart; then the spears come down
     and the line charges toward us.
   - Shot 2 (medium-wide, low, from the right): the charge runs past the lens,
     levelled spears, shields and the banner against the smoke.
   The line is built here (like h1-market's crowd): each soldier gets a costume,
   a look and held props (spear upright until the charge, levelled after it).
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const T = { charge: 2.1, cut: 2.6, end: 5.0 };
  const r = SE.rng(311);
  const SKIN = ['#b07a56', '#a8704e', '#8a5a3c', '#c08a64', '#6e4630', '#b47c58'];
  /* one army: red surcoats with a gold chevron, some in plain undyed or with a cross; shields to match */
  const COATS = [
    { surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron' }, { surcoat: '#7a1a20', dev: '#e0c070', devKind: 'chevron' },
    { surcoat: '#a89878', dev: '#8a1e22', devKind: 'cross' }, { surcoat: '#8a1e22', dev: '#e8dcc0', devKind: 'pale' },
  ];
  const line = [];
  const xs = [-8.4, -6.8, -5.1, -3.5, -1.9, 0.0, 1.6, 3.3, 4.9, 6.6, 8.2];
  xs.forEach((x, i) => {
    const plate = i === 4 || i === 8;
    const bearer = i === 5;
    const coat = COATS[i % COATS.length];
    const z = 17.0 + (r() - 0.5) * 0.9 + (i % 2) * 0.35;
    const go = T.charge + r() * 0.35 + (bearer ? 0.15 : 0);
    const items = [];
    if (bearer) items.push(FILM.hold('banner', { hand: 1, col: '#8a1e22', dev: '#e0c070', devKind: 'chevron', seed: 3 }));
    else if (plate) items.push(FILM.hold('sword', { hand: 1, aim: 0.35 }));
    else {
      items.push(FILM.hold('spear', { hand: 1, aim: 0.05, until: go, pennon: i % 3 === 0 ? '#e0c070' : null, seed: i }));
      items.push(FILM.hold('spear', { hand: 1, aim: 1.62, from: go, pennon: i % 3 === 0 ? '#e0c070' : null, seed: i }));
    }
    if (!bearer) items.push(FILM.hold('shield', { hand: 0, field: plate ? '#2a3a6a' : coat.surcoat, dev: coat.dev, devKind: plate ? 'cross' : coat.devKind, kind: i % 4 === 3 ? 'round' : 'heater', face: 0.8 }));
    const look = plate
      ? { steel: i === 8 ? '#4a5266' : '#9a9ca6', sash: '#8a1e22', helm: i === 8 ? 'kettle' : 'sallet', skin: SKIN[i % SKIN.length] }
      : Object.assign({}, coat, { skin: SKIN[i % SKIN.length], helm: i % 3 === 1 ? 'kettle' : 'nasal' });
    line.push({
      name: 'S' + i, costume: plate ? 'plate-armour' : 'mail-surcoat', look, body: { height: 1.7 + r() * 0.14 },
      x, z, th: -Math.PI / 2 + (r() - 0.5) * 0.12, items,
      perf: M.seq(M.idle({ dur: go }), M.walk({ path: [[x * 0.92 + (r() - 0.5) * 0.6, 7.4 + r() * 1.2]], speed: 3.5 + r() * 0.5, accel: 2.8, decel: 3.0 }), M.idle({ dur: 4, keep: true })),
    });
  });
  // a second rank, half hidden behind the first
  [-7.6, -4.3, -1.0, 2.4, 5.7].forEach((x, j) => {
    const coat = COATS[(j + 1) % COATS.length];
    const go = T.charge + 0.3 + r() * 0.3;
    line.push({
      name: 'R' + j, costume: 'mail-surcoat', look: Object.assign({}, coat, { skin: SKIN[(j + 2) % SKIN.length], helm: j % 2 ? 'kettle' : 'nasal' }), body: { height: 1.72 + r() * 0.1 },
      x, z: 19.2 + (r() - 0.5) * 0.6, th: -Math.PI / 2,
      items: [FILM.hold('spear', { hand: 1, aim: 0.04, until: go }), FILM.hold('spear', { hand: 1, aim: 1.58, from: go }), FILM.hold('shield', { hand: 0, field: coat.surcoat, dev: coat.dev, devKind: coat.devKind, face: 0.8 })],
      perf: M.seq(M.idle({ dur: go }), M.walk({ path: [[x * 0.9, 9.6 + r()]], speed: 3.3 + r() * 0.4, accel: 2.6, decel: 3.0 }), M.idle({ dur: 4, keep: true })),
    });
  });

  /* the fires round the broken cart are the battlefield's own (the set brings its FX fires at set.fires;
     port-back 2 moved them there from this scene with the same options) */

  window.SCENE = FILM.make({
    duration: T.end,
    set: { name: 'battlefield' },
    cast: line,
    props: [
      { prop: 'shield', x: -2.4, z: 5.2, yaw: 0.5, field: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross' },
      { prop: 'sword', x: 3.2, z: 6.2, yaw: 0.3, placed: 'stuck' },
      { prop: 'spear', x: -5.0, z: 7.8, yaw: 0.9, lean: 0.5, pennon: '#2a3a6a' },
      { prop: 'spear', x: 6.2, z: 9.5, yaw: -0.6, lean: 0.42 },
    ],
    uses: { costumes: ['mail-surcoat', 'plate-armour'], props: ['sword', 'spear', 'shield', 'banner'] },
    shots: [
      // 1: wide across the field, the line holding under the red sun, then the charge begins
      { start: 0, end: T.cut, at: 0, cam: { from: { x: 0.3, y: 1.7, z: -1.5, yaw: 0.0, F: 820, py: 400 }, to: { x: 0.35, y: 1.66, z: -0.6, yaw: 0.0, F: 820, py: 400 }, ease: 'io' } },
      // 2: low from the right, the charge coming past
      { start: T.cut, end: T.end, at: T.cut, cam: { from: { x: 6.6, y: 1.05, z: 2.4, yaw: -0.42, F: 940, py: 380 }, to: { x: 6.4, y: 1.05, z: 2.2, yaw: -0.52, F: 940, py: 380 }, ease: 'io' } },
    ],
    init(W) { if (window.MOVES) MOVES.closeLog(W); },
  });
})();
