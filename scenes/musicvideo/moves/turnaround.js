/* scenes/musicvideo/moves/turnaround.js [FIGURE move, Codex, 2026-12-04]: STEPPING ABOUT FACE.
   Three alternating steps to face back, one-beat hold, three more to face front.
   Each foot lands at its F.stand({yaw}) spot; lift first, turn in air, land vertically.
   The first landing is ON 1, with its anticipation before the seam. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, PI = Math.PI;
  const TIMES = [0, 0.125, 0.25, 0.5, 0.625, 0.75];
  const W = 0.075, DURATION = 0.11;
  // Unwrapped states also cover the preceding cycle's last stance and the next first step.
  const STEPS = TIMES.map((end, i) => ({end, yaw: (i + 1) * PI / 3, side: i % 2 === 0 ? 1 : -1}));
  const at = (side, yaw) => F.stand({width: W, toe: 0, yaw})[side > 0 ? 'legR' : 'legL'].ik;
  const INITIAL_L = at(-1, 0), INITIAL_R = at(1, -PI / 3);
  F.define('turnaround', {
    about: 'three small steps to face back, a pause, then three steps round to front',
    beats: 8, accent: TIMES, hold: null, views: ['3q', 'front'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 4001);
      // R last landed at -pi/3, L at zero; each repeats its landing two steps later.
      let yL = 0, yR = -PI / 3, body = 0, lift = 0, movingSide = 0;
      let footL = INITIAL_L, footR = INITIAL_R;
      const phase = u < 0.875 ? u : u - 1;
      // Negative phase is the anticipation for step zero, expressed one turn earlier.
      for (const step of STEPS) {
        const begin = step.end - DURATION * a;
        if (phase < begin) break;
        const w = U.seg(phase, begin, step.end), e = U.smooth(U.seg(w, 0.2, 0.8));
        const old = step.side > 0 ? yR : yL, yaw = U.lerp(old, step.yaw, e);
        const oldBody = step.yaw - PI / 3;
        body = U.lerp(oldBody, step.yaw, U.smooth(w));
        lift = phase < step.end ? 0.075 * a * Math.pow(Math.sin(PI * w), 2) : 0;
        const foot = V.rotY([0, F.ANKLE + lift, step.side * W], yaw);
        if (step.side > 0) { yR = yaw; footR = foot; } else { yL = yaw; footL = foot; }
        movingSide = phase < step.end ? step.side : 0;
        if (phase < step.end) break;
      }
      const p = F.stand({toe: 0, dip: 0.016});
      p.root.yaw = body;
      p.legL.ik = footL.slice(); p.legR.ik = footR.slice(); p.legL.yaw = yL; p.legR.yaw = yR;
      // Average the two stance positions; this stays inside both legs' reach throughout.
      p.root.x = (footL[0] + footR[0]) * 0.5; p.root.z = (footL[2] + footR[2]) * 0.5;
      p.root.y -= 0.008 * lift / 0.075;
      p.spine.lean = 0.025; p.spine.twist = 0.06 * movingSide * lift / 0.075;
      p.head.turn = 0.22 * lift / 0.075; p.head.nod = 0.035;
      p.breath = 0.4 + 0.08 * Math.sin(U.TAU * u);
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].swing = 0.04 - side * movingSide * 0.22 * lift / 0.075;
        p[key].bend = 0.3; p[key].spread = 0.13; p[key].hand = 'open';
      }
      return p;
    },
  });
})();
