/* scenes/musicvideo/moves/juggle.js [FIGURE move, 2026-12-04]: JUGGLE (four balls, a fountain). From AP.pkgE's juggler
   (chunk-memory.js): one throw per beat. Ball k is thrown at beat k of the cycle by hand k % 2 (0 = right, 1 = left)
   from the inside, flies 3 beats, is caught on the outside of the same hand and carried back in for 1 beat. Each hand
   throws every 2 beats, moves out empty, catches, and scoops in. The head follows the highest ball; the knees give a
   little on every beat. Reads best in front or three-quarter. opts: cols ([4 ball colours]), r (ball radius 0.03),
   height (0.42: the throws' rise), seed. Props: the 4 balls (and their positions in pose.meta.balls). 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const COLS = ['#ffb26b', '#7fd3ff', '#ff7ab8', '#7dffc8'];
  const AIR = 3;                                    // beats in the air (the dwell is 4 - AIR)
  const X = 0.2, Y = 0.655, ZIN = 0.065, ZOUT = 0.195;
  const IN = (h) => [X, Y, h ? -ZIN : ZIN], OUT = (h) => [X + 0.01, Y + 0.025, h ? -ZOUT : ZOUT];
  /* a hand's fist centre at beat position bp (0..4 in the cycle, wrapping) */
  function handAt(h, bp) {
    const v = ((bp - h) % 2 + 2) % 2, I = IN(h), O = OUT(h);
    if (v < 1) { const e = U.ease.inOut(v); return [U.lerp(I[0], O[0], e), U.lerp(I[1], O[1], e) + 0.03 * Math.sin(Math.PI * v), U.lerp(I[2], O[2], e)]; }
    const e = U.ease.inOut(v - 1); return [U.lerp(O[0], I[0], e), U.lerp(O[1], I[1], e) - 0.075 * Math.sin(Math.PI * (v - 1)), U.lerp(O[2], I[2], e)];
  }
  /* ball k at beat position bp: in the air (thrown at IN, caught at OUT) or in its hand */
  function ballAt(k, bp, H) {
    const h = k % 2, q = U.fract((bp - k) / 4) * 4;
    if (q < AIR) {
      const s = q / AIR, I = IN(h), O = OUT(h);
      return { p: [U.lerp(I[0], O[0], s), U.lerp(I[1], O[1], s) + 0.035 + 4 * H * s * (1 - s), U.lerp(I[2], O[2], s)], air: true, s };
    }
    const hd = handAt(h, bp);
    return { p: [hd[0], hd[1] + 0.035, hd[2]], air: false, s: 0 };
  }
  F.define('juggle', {
    about: 'four balls in a fountain, one throw on every beat; the head follows the highest ball',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], views: ['front', '3q', 'side'],
    pose(u, o) {
      const bp = u * 4, H = o.height || 0.42, cols = o.cols || COLS;
      const p = F.stand({ width: 0.085, dip: 0.008 * U.dip(u, 4) });
      p.spine.lean = 0.01 * Math.sin(Math.PI * bp); p.breath = 0.45;
      const balls = [0, 1, 2, 3].map((k) => ballAt(k, bp, H));
      // the gaze follows the high balls: a soft weighted average (the highest counts most), so it never jumps
      let sw = 0, gz = 0, gy = 0;
      for (const b of balls) { const w = b.air ? Math.exp((b.p[1] - 1.0) * 14) : 0; sw += w; gz += w * b.p[2]; gy += w * b.p[1]; }
      if (sw > 1e-9) { gz /= sw; gy /= sw; } else { gz = 0; gy = 0.9; }
      p.head.nod = -0.26 - 0.1 * U.clamp((gy - 0.9) / 0.3);
      p.head.turn = 0.5 * U.clamp(gz / 0.2, -1, 1);
      // the hands: IK on the floor frame, so balls and fists meet exactly (the wrist sits FIGURE.HAND behind the fist)
      for (const [h, k, sg] of [[0, 'armR', 1], [1, 'armL', -1]]) {
        const f = handAt(h, bp);
        p[k].ik = [f[0] - F.HAND * 0.85, f[1] - F.HAND * 0.3, f[2]]; p[k].from = 'floor'; p[k].elbow = [-0.45, -0.85, sg * 0.4];
      }
      p.props = balls.map((b, k) => ({piece:"objBall", at:["handR","handL",[0,0,0],[0,0,0]][k], o:{component:"body", geometry:{"body":{ type: 'ball', at: b.p, r: o.r || 0.03, col: cols[k % cols.length] }}}}));
      p.meta = { balls: balls.map((b) => b.p) };
      return p;
    },
  });
})();
