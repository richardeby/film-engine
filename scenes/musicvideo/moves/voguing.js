/* scenes/musicvideo/moves/voguing.js [FIGURE move, Codex, 2026-12-04]: Four sharp poses:
   right high/left hip on 1, wide shoulder frame, reversed frame, low flourish. opts: seed (hip pop size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  const KEYS = [
    {L:[.025,-.24,-.13], R:[-.05,.17,.23], fL:[0,1,-.1], fR:[0,0,-1], hip:.03},
    {L:[.015,.045,-.29], R:[.015,.045,.29], fL:[0,1,0], fR:[0,1,0], hip:-.025},
    {L:[-.05,.17,-.23], R:[.025,-.24,.13], fL:[0,0,1], fR:[0,1,.1], hip:-.03},
    {L:[.08,-.075,-.25], R:[.08,-.075,.25], fL:[0,-1,0], fR:[0,-1,0], hip:.02}
  ];
  F.define('voguing', {
    about: 'bent wrists frame the head and shoulders with sharp poses and popping hips',
    beats: 4, accent: [0, .25, .5, .75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1809), t = u * 4, i = Math.floor(t);
      const k = U.smooth(U.seg(t - i, .57, 1)), A = KEYS[i], B = KEYS[(i + 1) % 4];
      const hip = U.lerp(A.hip, B.hip, k), p = F.stand({width: .09, dip: .018 + .01 * U.dip(u, 4)});
      p.root.z = a * hip; p.hips.roll = -hip * 1.8; p.spine.side = -hip * 1.5;
      p.hips.yaw = hip * 2; p.spine.twist = -hip * 3;
      p.head.tilt = hip * 2; p.head.turn = -hip * 3; p.head.nod = -.035;
      for (const [side, sign] of [['L', -1], ['R', 1]]) Object.assign(p['arm' + side], {
        ik: V.lerp(A[side], B[side], k), elbow: [-1, -.4, sign * .7],
        hand: 'open', fingers: V.lerp(A['f' + side], B['f' + side], k)});
      p.breath = .5; return p;
    }
  });
})();
