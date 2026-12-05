/* scenes/musicvideo/moves/yawnstretch.js [FIGURE move, Codex, 2026-12-04]: Eight slow
   beats: gather, raise both arms outside the face, arch on the toes, sigh and settle. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const K = [{u:0,k:0},{u:0.125,k:0.05},{u:0.375,k:1},{u:0.5,k:1},{u:0.75,k:0},{u:1,k:0}].map(k => ({...k,stop:true}));
  F.define('yawnstretch', {
    about: 'slowly reach overhead, arch onto the toes and let a long sigh fall',
    beats: 8, accent: [0.375, 0.75], hold: null, travel: 0, views: ['3q', 'front'],
    pose(u, o) {
      const k = U.track(K, u, 'k'), sigh = U.pulse(u, 0.75, 0.2);
      const a = 0.97 + 0.06 * U.hash(o.seed || 0, 12003), pitch = 0.43 * k;
      const p = F.stand({ width: 0.08, toe: 0, dip: 0.013 + 0.035 * sigh });
      const ankle = F.footAt(F.BONES.ball, 0, pitch, 'ball');
      p.root.y += ankle[1] - F.ANKLE;
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        p['leg' + s].foot = pitch; p['leg' + s].ik = [ankle[0], ankle[1], side * 0.08];
        // The wider mid-arc clears the head in both selected views.
        p['arm' + s].ik = [0.015 - 0.065 * k, -0.275 + 0.515 * k, side * (0.13 + 0.075 * k + 0.13 * Math.sin(Math.PI * k))];
        p['arm' + s].elbow = [-1, -0.6, side * 0.5]; p['arm' + s].hand = 'open';
      }
      p.spine.lean = -0.22 * a * k + 0.16 * sigh; p.spine.bend = -0.08 * k + 0.1 * sigh;
      p.head.nod = -0.45 * k + 0.3 * sigh; p.shrug = 0.3 * k;
      p.breath = 0.2 + 0.7 * k; return p;
    },
  });
})();
