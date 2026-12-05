/* scenes/musicvideo/moves/bow.js [FIGURE move, 2026-12-04]: THE BOW DRAW. From AP.v2c's archer (surprise-lesson.js):
   the bow arm points at the target (+X, forward), the chest turned side-on and the head turned back to aim; the draw
   hand follows through after the release, reaches forward to the string, draws it back to the anchor under the chin,
   holds, and LOOSES ON THE BEAT (u = 0 = 1). The arrow is on the string from the reach to the release, then gone
   (a scene flies it from pose.meta.release: the nock, the tip). In the range the shots came every 2 beats.
   opts: col (the bow), string (its colour), seed. Props: the bow and the arrow.
   Fixed 2026-12-04 (Codex): Anchor tremble broke seam position and release began at speed; taper tremble and ease the first instant of follow-through. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('bow', {
    about: 'draws to the chin, holds, and looses ON the beat; the arrow flies along +X',
    beats: 4, accent: [0], views: ['side', '3q'],
    pose(u, o) {
      const s0 = (o.seed || 0) * 0.7;
      const p = F.stand({ width: 0.11, stagger: 0.1, toe: 0.25, dip: 0.014 });
      p.hips.yaw = 0.3; p.spine.twist = 0.5; p.spine.lean = 0.02;
      p.head.turn = -0.75; p.head.nod = 0.06;
      // the draw: follow through, reach to the string, draw to the anchor, hold, loose
      const drawn = U.ease.inOut(U.seg(u, 0.42, 0.88));
      p.breath = u < 0.12 ? U.lerp(0.75, 0.3, U.smooth(u / 0.12)) : 0.3 + 0.45 * drawn;   // held at full draw, out on the release
      const R0 = F.solve(p);
      // push-pull: the bow arm comes in while the hand hooks the string, then pushes out as it draws
      const ext = 1 - 0.42 * U.smooth(U.seg(u, 0.12, 0.34)) + 0.42 * U.smooth(U.seg(u, 0.42, 0.72));
      const bowFist = V.add(R0.armL.sh, [0.285 * ext, 0.015 - 0.02 * (1 - ext), 0.012 + 0.03 * (1 - ext)]);
      const anchor = V.add(R0.head, [0.022, -0.072, 0.032]);
      const nock = V.add(bowFist, [-0.07, 0, 0.018]);
      const back = V.add(anchor, [-0.07, 0.01, 0.05]);
      let fist;
      if (u < 0.14) fist = V.lerp(anchor, back, U.ease.out((u / 0.14) * (1 - (1 - U.clamp(u / (0.14 * 0.10))) ** 2)));
      else if (u < 0.42) fist = V.lerp(back, nock, U.ease.inOut((u - 0.14) / 0.28));
      else if (u < 0.88) fist = V.lerp(nock, anchor, drawn);
      else fist = V.addk(anchor, [0, 1, 0], 0.0025 * Math.sin(TAU * 9 * u + s0) * U.smooth(U.seg(u, .88, .90)) * (1 - U.smooth(U.seg(u, .98, 1))));
      p.armL.ik = V.add(bowFist, [-F.HAND, 0, 0]); p.armL.from = 'floor'; p.armL.elbow = [0, -1, -0.6];
      p.armR.ik = V.addk(fist, V.norm(V.sub(R0.armR.sh, fist)), F.HAND); p.armR.from = 'floor'; p.armR.elbow = [-1, 0.05, 0.3];
      const onString = u >= 0.42;
      const arrowOn = u >= 0.36;
      const tail = onString ? 'handR' : nock;
      p.props = [{piece:"objBow",at:"handL",o:{component:"bow",geometry:{"bow":{ type: 'bow', grip: 'handL', up: [0.06, 1, 0], fwd: [1, 0, 0], len: 0.31, string: onString ? 'handR' : null, col: o.col || '#ff6f61', stringCol: o.string || '#ffd34d', depth: 0.01 }}}}];
      if (arrowOn) p.props.push({piece:"objArrow",at:"handR",o:{component:"arrow",geometry:{"arrow":{ type: 'arrow', tail, tip: onString ? ['handR', [0.5, 0, 0]] : V.add(nock, [0.5, 0, 0]), depth: -0.02 }}}});
      p.meta = { release: { nock: anchor, tip: V.add(anchor, [0.5, 0, 0]) } };
      return p;
    },
  });
})();
