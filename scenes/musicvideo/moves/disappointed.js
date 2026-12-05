/* scenes/musicvideo/moves/disappointed.js [FIGURE move, Codex, 2026-12-04]: Hands fall
   onto the thighs on 1, shoulders exhale and sag, the head slowly says no; recover. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  F.define('disappointed', {
    about: 'slap the thighs, let the shoulders fall and slowly shake a bowed head',
    beats: 4, accent: [0], hold: null, travel: 0, views: ['3q', 'side'],
    pose(u, o) {
      const sag = u < 0.52 ? 1 : u < 0.85 ? 1 - U.smooth(U.seg(u, 0.52, 0.85)) : U.smooth(U.seg(u, 0.9, 1));
      const fall = u < 0.6 ? 1 : u < 0.86 ? 1 - U.smooth(U.seg(u, 0.6, 0.86)) : U.smooth(U.seg(u, 0.91, 1));
      const p = F.stand({ dip: 0.01 + 0.035 * sag });
      p.spine.lean = 0.25 * sag; p.spine.bend = 0.16 * sag;
      p.head.nod = 0.38 * sag; p.head.turn = 0.35 * Math.sin(U.TAU * 2 * u) * sag;
      p.shrug = 0.42 * (1 - sag); p.breath = 0.12 + 0.65 * (1 - sag);
      p.head.tilt = 0.025 * U.hash(o.seed || 0, 12010) * sag;
      const R = F.solve(p);
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        const leg = R['leg' + s], arm = R['arm' + s], hint = [-0.4, -0.8, side];
        const thigh = V.add(V.lerp(leg.hip, leg.knee, 0.17), [0.045, 0.02, side * 0.025]);
        const lifted = V.add(R.neck, [0.15, -0.16, side * 0.15]);
        const hand = V.lerp(lifted, thigh, fall);
        const q = F.ik(arm.sh, hand, F.BONES.upper, F.BONES.fore + F.HAND, hint);
        p['arm' + s].ik = V.addk(q.mid, V.norm(V.sub(q.end, q.mid)), F.BONES.fore);
        p['arm' + s].from = 'floor'; p['arm' + s].elbow = hint;
        p['arm' + s].hand = 'open'; p['arm' + s].fingers = [0, -1, 0];
      }
      return p;
    },
  });
})();
