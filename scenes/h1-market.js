/* ============================================================================
   HISTORY STAGING 1: h1-market  -  the walled market at golden hour.
   5.5 s at 24 fps, two shots and one continuity cut.
   - Shot 1 (wide): the square in the wall's shadow, the sun behind the gatehouse,
     a golden path through the arch and dust in the shafts. A crowd in period
     clothes crosses the square; a hooded traveller walks down the golden path
     toward us; a merchant at his stall waves him over.
   - Shot 2 (medium-wide, lower, from the right): the traveller passes through
     the crowd in the light, the merchant waving behind him, a woman with a
     headscarf turning to point at the gate.
   The crowd is engine/crowd.js (paths, reactions, carried baskets and bundles);
   each member is dressed in one of the period costumes with a period palette.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const T = { at1: 2.0, cut: 2.75, end: 5.5 };
  /* period palettes for the crowd: madder, woad, weld, walnut, undyed wool and linen */
  const DYES = ['#8a3a2e', '#34506e', '#5e5a34', '#6a4630', '#b8a888', '#7a2e3a', '#4a5a6a', '#a8742e', '#3e4a2e', '#5a3a4a'];
  const LIGHT = ['#e0d2b0', '#d8c8a0', '#c8b088', '#e8dcc0', '#b8a07a'];
  const SKIN = ['#c08a64', '#a8704e', '#8a5a3c', '#d09a74', '#6e4630', '#b47c58'];
  const crowd = CROWD.build({ n: 18, seed: 23, x0: -17.5, x1: 1.0, z0: 7.2, z1: 11.4, stagger: 1.6, duration: 8.2 }, {});
  const r = SE.rng(77);
  const pick = (a) => a[Math.floor(r() * a.length)];
  crowd.forEach((a, i) => {
    const kind = i % 7;
    const top = pick(DYES), lightC = pick(LIGHT), skin = pick(SKIN);
    if (kind === 0 || kind === 3) { a.costume = 'headscarf-dress'; a.look = { top, scarf: lightC, wrap: lightC, skin, hem: pick(DYES) }; if (a.body.height > 1.7) a.body.height = 1.62; }
    else if (kind === 1 || kind === 5) { a.costume = 'peasant-tunic'; a.look = { top, legs: pick(['#4a3a30', '#5a4a3a', '#3a3028', '#6a5a48']), skin, hem: r() < 0.5 ? pick(DYES) : null }; }
    else if (kind === 2) { a.costume = 'merchant-robe'; a.look = { top, trim: pick(['#d8b060', '#c8a86a', '#8a7a6a']), skin, hat: r() < 0.5 ? 'turban' : 'cap', hatCol: pick(LIGHT.concat(DYES)) }; }
    else if (kind === 4) { const c = pick(['#4a3628', '#55545a', '#2e3a2a', '#5a4030']); a.costume = 'hooded-cloak'; a.look = { cloak: c, cape: c, hood: c, skin }; }
    else { a.costume = 'peasant-tunic'; a.look = { top: pick(LIGHT), legs: pick(['#4a3a30', '#3a3028']), skin, hem: null, belt: '#3a2618' }; }
  });

  const traveller = {
    name: 'A', costume: 'hooded-cloak', look: { cloak: '#3a2a24', cape: '#3a2a24', hood: '#3a2a24', skin: '#b07a56' }, body: { height: 1.8 },
    x: 1.3, z: 22.0, th: -Math.PI / 2,
    perf: M.seq(M.idle({ dur: 0.4 }), M.walk({ path: [[1.1, 18.0], [0.5, 13.5], [0.2, 10.2]], speed: 1.15 }), M.idle({ dur: 4, keep: true })),
  };
  const merchant = {
    name: 'B', costume: 'merchant-robe', look: { top: '#6a1e2e', trim: '#d8b060', hat: 'turban', hatCol: '#e0d4b8', skin: '#a8704e' }, body: { height: 1.74, bulk: 1.12, belly: 1.15 },
    x: 5.6, z: 23.6, th: -2.1,
    perf: M.seq(M.idle({ dur: 1.9 }), M.wave({ dur: 1.8, at: 'A', big: 1.2 }), M.idle({ dur: 4, keep: true })),
  };
  const woman = {
    name: 'C', costume: 'headscarf-dress', look: { top: '#34506e', scarf: '#e0d2b0', wrap: '#e0d2b0', skin: '#c08a64' },
    x: 3.4, z: 13.2, th: Math.PI * 0.62,
    perf: M.seq(M.idle({ dur: 3.1 }), M.point({ at: [0.8, 3.0, 38], dur: 1.4 }), M.idle({ dur: 3, keep: true })),
  };
  const porter = {
    name: 'D', costume: 'peasant-tunic', look: { top: '#5e5a34', legs: '#4a3a30', skin: '#8a5a3c', hem: '#3a3020' },
    x: -6.4, z: 21.0, th: -0.3,
    perf: M.seq(M.idle({ dur: 0.2 }), M.walk({ path: [[-3.0, 20.2], [-0.6, 18.8]], speed: 1.0 }), M.idle({ dur: 4, keep: true })),
  };

  window.SCENE = FILM.make({
    duration: T.end,
    set: { name: 'walled-market' },
    cast: [traveller, merchant, woman, porter].concat(crowd),
    uses: { costumes: ['peasant-tunic', 'merchant-robe', 'hooded-cloak', 'headscarf-dress'] },
    shots: [
      // 1: wide on the gate, the square in shade and the golden path
      { start: 0, end: T.cut, at: T.at1, cam: { from: { x: 0.2, y: 1.75, z: -1.5, yaw: 0.0, F: 860, py: 410 }, to: { x: 0.35, y: 1.72, z: -0.9, yaw: 0.005, F: 860, py: 410 }, ease: 'io' } },
      // 2: lower and from the right, the traveller in the light, the merchant behind, the gate over them
      { start: T.cut, end: T.end, at: T.at1 + T.cut, cam: (sceneT, W) => ({ x: 4.6, y: 1.45, z: 4.2, yaw: -0.2 + W.pan(sceneT), F: 1000, py: 390 }) },
    ],
    init(W) {
      W.pan = FILM.smoothTrack(W, (fi) => { const S = W.get('A').frames[fi]; return S ? -0.03 * (S.root.z - 14) * 0.08 : 0; }, 0.5, 1.0);
      if (window.MOVES) MOVES.closeLog(W);
    },
  });
})();
