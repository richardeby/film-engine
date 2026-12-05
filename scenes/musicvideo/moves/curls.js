/* scenes/musicvideo/moves/curls.js [FIGURE move, 2026-12-04]: DUMBBELL CURLS. From AP.pkgE's statue that comes alive
   lifting (draft-page.js): alternating curls, the right dumbbell at the top ON beat 1, the left ON beat 2. The upper
   arms stay pinned at the sides (only a little drift forward at the top), the wrists stay straight, the chest stays
   proud. Feet planted, a small knee dip on every beat. opts: col (the dumbbells), seed. Props: two dumbbells. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('curls', {
    about: 'alternating dumbbell curls: right at the top ON beat 1, left ON beat 2',
    beats: 2, accent: [0, 0.5], views: ['side', '3q', 'front'],
    pose(u, o) {
      const s0 = (o.seed || 0) * 1.3;
      const cR = 0.5 + 0.5 * Math.cos(TAU * u), cL = 1 - cR;             // 1 = at the top
      const p = F.stand({ width: 0.08, dip: 0.006 * U.dip(u, 2) });
      p.spine.lean = -0.025 - 0.015 * Math.max(cR, cL); p.breath = 0.5 + 0.2 * Math.sin(TAU * u * 2 + s0);
      p.head.nod = 0.06; p.head.turn = 0.12 * (cR - cL);
      for (const [k, c, sg] of [['armR', cR, 1], ['armL', cL, -1]]) {
        p[k].swing = 0.06 + 0.16 * U.smooth(c); p[k].spread = 0.13; p[k].bend = 0.16 + 2.05 * U.ease.sine(c);
      }
      // the dumbbells: a short bar through each fist, across the hand (the chest's right axis), plates either side.
      // Separate plates so each sorts by its own depth (the near one in front of the fist, the far one behind it).
      const ax = V.rotY([0, 0, 1], p.hips.yaw + p.spine.twist), col = o.col || '#5a5fb4';
      p.props = [];
      for (const hand of ['handR', 'handL']) {
        p.props.push({piece:"objDumbbell",at:hand,o:{component:"handle",geometry:{"handle":{ type: 'bar', a: [hand, V.mul(ax, -0.06)], b: [hand, V.mul(ax, 0.06)], r: 0.008, col: '#c8c4e0', shine: false }}}});
        for (const sgn of [-1, 1]) p.props.push({piece:"objDumbbell",at:hand,o:{component:sgn < 0 ? 'plate-left' : 'plate-right',geometry:{[sgn < 0 ? 'plate-left' : 'plate-right']:{ type: 'plate', at: [hand, V.mul(ax, sgn * 0.052)], axis: ax, r: 0.04, th: 0.022, col, ring: 'rgba(170,210,255,0.8)' }}}});
      }
      return p;
    },
  });
})();
