/* scenes/musicvideo/moves/impatient.js [FIGURE move, Codex, 2026-12-04]: Four heel-pivot
   toe taps with folded arms; inspect a plain wristwatch on 4 and fold back. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('impatient', {
    about: 'tap a toe on every beat, fold the arms and check the wrist on four',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], hold: null, travel: 0, views: ['3q', 'front'],
    pose(u, o) {
      const watch = U.pulse(u, 0.75, 0.18), pitch = -0.34 * (1 - U.dip(u, 4));
      const p = F.stand({ width: 0.09, toe: 0, dip: 0.022 });
      p.root.z = -0.035; p.spine.side = -0.035; p.hips.roll = 0.035;
      p.legR.foot = pitch; p.legR.ik = F.footAt(-F.BONES.heel, 0.09, pitch, 'heel');
      p.armR.ik = [0.12 + 0.08 * watch, -0.105 + 0.03 * watch, -0.07 + 0.12 * watch];
      p.armL.ik = [0.105, -0.065 - 0.065 * watch, 0.075];
      p.armR.elbow = [-0.3, -0.7, 1.4]; p.armL.elbow = [-0.3, -0.7, -1.4];
      p.armR.hand = p.armL.hand = 'fist';
      p.head.nod = 0.04 + 0.46 * watch; p.head.turn = 0.12 * (1 - watch);
      p.breath = 0.32 + 0.06 * Math.sin(U.TAU * u); p.shrug = 0.12;
      p.head.tilt = 0.035 + 0.02 * U.hash(o.seed || 0, 12004);
      // A plain coloured cuff and blank watch face, attached to the wrist.
      p.props = [{piece:"objWatch", at:"handR", o:{placement:{type:'ball',at:'wristR',r:0.026,col:'#f3aa28',hi:'#ffd965'}}}];
      return p;
    },
  });
})();
