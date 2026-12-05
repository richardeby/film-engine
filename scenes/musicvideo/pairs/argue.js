/* FIGURE pair, batch 21, 2026-12-04. Two-beat turns: accusation, folded-arm
   listening, reply, head shake. All targets stay on their own side of the gap. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('argue', {
    about: 'two-beat accusations and replies, folded arms and a disbelieving shake',
    beats: 8, accent: [0, 0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.78 }, meet: [],
    pose(u, o) {
      const b = o.role === 'b', v = U.fract(u + (b ? 0.25 : 0));
      // Smooth the turn-taking across each two-beat boundary, including the seam.
      const talk = 0.5 + 0.5 * Math.tanh(7 * Math.sin(T * 2 * (v + 0.02)));
      const hit = U.dip(u, 8), p = F.stand({ width: 0.085, stagger: 0.05, dip: 0.014 + 0.009 * hit });
      p.root.x = 0.018 * talk; p.spine.lean = 0.035 + 0.09 * talk;
      p.spine.twist = 0.035 * Math.sin(T * 4 * u); p.shrug = 0.15 + 0.25 * talk;
      p.head.nod = 0.035 + 0.08 * hit * talk;
      p.head.turn = (1 - talk) * 0.22 * Math.sin(T * 8 * u);
      p.breath = 0.5 + 0.2 * hit;
      for (const [arm, s] of [['armR', 1], ['armL', -1]]) {
        const folded = [0.10, -0.12 + s * 0.026, -s * 0.085];
        const gesture = [0.20 + 0.055 * hit, -0.12 + 0.045 * hit, s * (0.12 + 0.025 * hit)];
        p[arm].ik = U.v.lerp(folded, gesture, talk);
        p[arm].elbow = [-0.4, -0.8, s]; p[arm].hand = arm === 'armR' && talk > 0.6 && u % 0.25 < 0.14 ? 'point' : 'open';
        p[arm].fingers = talk > 0.6 ? [1, 0.1, 0] : [0, 0, -s];
      }
      return p;
    },
  });
})();
