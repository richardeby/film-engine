/* scenes/musicvideo/pairs/handoff.js [FIGURE pair move, Claude, 2026-12-04]: A HANDOFF: a ball passed from hand to hand
   and back. The worked example of a SHARED PROP (FIGURE-PAIRS.md section 5). Two bars (8 beats):
     beats 1-2   A carries the ball on its right palm, lifts it and holds it out; B reaches
     beat 3      the HANDOVER, ON the beat (u = 0.25): both palms under the ball in the middle
     then        A lets go and drops its hand; B draws the ball in to its own side by beat 4
     beats 5-8   the same the other way: B holds it out, A takes it ON beat 7 (u = 0.75) and carries it home
   How the prop is shared: the ball is ALWAYS in A's props, in A's floor frame (pose.props[0], so 'prop0' names it in a
   meet contact). Its path is written once, for whoever gives, in the GIVER's floor frame (ballG); the half where B gives
   uses the same path converted with FIGURE.partner. Each hand that holds the ball aims its palm just under the ball
   (FIGURE.reach), so B's hand meets A's prop exactly. B's pose never needs A's: both know the ball from the phase.
   Depth: the ball is drawn with A, so on its own it sorts only with A's body; FIGURE.drawPair's patches put it in front
   of B where it is nearer (it is a piece of A there). opts: seed, gap (0.54), r (the ball's radius, 0.05), col */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const GAP = 0.54, R0 = 0.05, HOLD = 0.02;          // the ball's radius; the palm's centre sits HOLD outside it
  const CARRY = [0.14, 0.66, 0.1];                    // the ball carried on the right palm, in front of the hip
  /* the ball in the giver's floor frame over the giver's half (s = 0..1): carried, held out, handed over ON s = 0.5,
     held by both a moment, then drawn in to the taker's carry spot (the taker's CARRY, seen from the giver) */
  const ballKeys = (gap) => {
    const mid = [gap / 2, 0.78, 0], far = F.partner(CARRY, gap);
    return [
      { u: 0, p: CARRY, stop: true },
      { u: 0.2, p: [0.17, 0.72, 0.08] },
      { u: 0.5, p: mid, stop: true },                  // the handover, ON beat 3 (or 7)
      { u: 0.62, p: mid, stop: true },                 // both hold it
      { u: 0.9, p: far, stop: true },
      { u: 1, p: far, stop: true },
    ];
  };
  const ballG = (s, gap) => { const k = ballKeys(gap); return [0, 1, 2].map((i) => U.track(k, s, (key) => key.p[i])); };
  /* the palm's spot on a ball held from below, a little to the holder's side */
  const palmUnder = (ball, sh, r) => {
    const h = [sh[0] - ball[0], 0, sh[2] - ball[2]], l = Math.hypot(h[0], h[2]) || 1;
    return V.addk(ball, V.norm([0.75 * h[0] / l, -1, 0.75 * h[2] / l]), r + HOLD);
  };
  /* one person over a half: the giver (holds from s = 0, lets go at 0.62) or the taker (reaches from 0.18, holds from 0.5) */
  function half(s, giving, gap, r, seed) {
    const ball = giving ? ballG(s, gap) : F.partner(ballG(s, gap), gap);
    const out = U.smooth(U.seg(s, 0.15, 0.5)) * (1 - U.smooth(U.seg(s, 0.62, 0.9)));   // reaching out to the middle
    const p = F.stand({ width: 0.08, stagger: 0.04, z: -0.03, dip: 0.006 * U.dip(s, 2) + 0.012 * U.pulse(s, 0.5, 0.06) });
    p.root.x = 0.012 * out;
    p.spine.lean = 0.03 + 0.08 * out; p.spine.twist = -0.08 * out;
    p.head.nod = 0.1 + 0.12 * out + 0.06 * U.pulse(s, 0.5, 0.05);
    p.head.tilt = 0.04 * Math.sin(TAU * s + seed);
    p.breath = 0.35 + 0.2 * out;
    Object.assign(p.armL, { swing: 0.05 + 0.04 * out, spread: 0.12, bend: 0.25, hand: 'open' });
    p.armR.hand = 'open'; p.armR.elbow = [-0.3, -0.9, 0.45];
    const sh = F.solve(p).armR.sh;
    let w, target;
    if (giving) {
      const let0 = 0.62;                                // the giver's hand stays where it let go while it drops
      w = 1 - U.smooth(U.seg(s, let0, 0.85));
      target = palmUnder(s < let0 ? ball : ballG(let0, gap), sh, r);
    } else {
      w = U.smooth(U.seg(s, 0.18, 0.47));
      target = palmUnder(ball, sh, r);
    }
    p.armR.w = w;
    if (w > 0) F.reach(p, 'armR', target, 'palm');
    return { p, ball };
  }
  F.define('handoff', {
    about: 'a ball handed over ON beat 3 and handed back ON beat 7',
    beats: 8,
    accent: [0.25, 0.75],
    views: ['side', '3q'],
    pair: { gap: GAP },
    meet: [{ a: 'prop0', b: 'palmR', from: 0.25, to: 0.81, off: R0 + HOLD, tol: 0.01, why: 'B\'s palm under the ball, from taking it to handing it back' }],
    pose(u, o) {
      const gap = F.pairGap('handoff', o), role = F.pairRole(o), r = o.r || R0, seed = (o.seed || 0) * 3 + (role === 'b' ? 13 : 0);
      const first = u < 0.5, s = first ? 2 * u : 2 * u - 1;
      const giving = (role === 'a') === first;            // A gives in the first half, B in the second
      const { p, ball } = half(s, giving, gap, r, seed);
      if (role === 'a') p.props = [{piece:"objBall",at:"handR",o:{component:"body",geometry:{["body"]:{ type: 'ball', at: ball, r, col: o.col || '#ffb26b' }}}}];   // the shared ball lives with A
      return p;
    },
  });
})();
