/* scenes/musicvideo/moves/guitar.js [FIGURE move, 2026-12-04]: PLAYING GUITAR. From AP.pkgE's statue that comes alive
   with a guitar (draft-page.js): the guitar slung at the hip, the left hand on the neck sliding between two chord
   shapes (a quick slide just before each beat), the right hand strumming DOWN through the strings ON every beat and up
   on the off-beat, the head nodding on the beat, the knees bouncing. The soundboard is angled to the figure's right so it reads from the
   side as well as in three-quarter. opts: col (the body), seed. Props: the guitar. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('guitar', {
    about: 'strums down ON every beat and up on the off-beat; the fretting hand slides between two chords',
    beats: 2, accent: [0, 0.5], views: ['3q', 'side', 'front'],
    pose(u, o) {
      const s0 = (o.seed || 0) * 1.9;
      const at = [0.115, 0.075, 0.02], face = V.norm([0.7, 0.18, 0.69]);
      let neck = [0.45, 0.4, -0.8]; neck = V.norm(V.sub(neck, V.mul(face, V.dot(neck, face))));
      const across = V.norm(V.cross(face, neck));                       // across the strings
      const kick = U.pulse(U.fract(u * 2), 0.04, 0.22);              // the nod, bottoming just after each beat
      const p = F.stand({ width: 0.085, stagger: 0.04, dip: 0.016 * U.dip(u, 2) });
      p.spine.lean = -0.04; p.spine.twist = 0.06; p.breath = 0.45 + 0.1 * Math.sin(TAU * u + s0);
      p.head.nod = 0.2 + 0.16 * kick; p.head.turn = -0.22; p.head.tilt = 0.08;
      // the strum: down through the strings ON the beat, back up on the off-beat (the hand passes the hole at the beat)
      const sw = -Math.sin(TAU * 2 * u);
      const hole = V.addk(V.addk(at, neck, 0.02), face, 0.05);
      const strum = V.addk(V.addk(hole, across, 0.055 * sw), neck, -0.01 * Math.abs(sw));
      // the fretting hand: two chord shapes, a quick slide just before each beat
      const pos = 0.22 + 0.05 * U.smooth(U.seg(u, 0.43, 0.49)) - 0.05 * U.smooth(U.seg(u, 0.93, 0.99));
      const fret = V.addk(V.addk(at, neck, pos), face, -0.03);
      p.armR.ik = V.addk(strum, V.norm([-0.6, 0.45, 0.2]), F.HAND); p.armR.from = 'hip'; p.armR.elbow = [-0.3, -0.5, 1];
      p.armL.ik = V.addk(fret, [0, -0.025, 0], 1); p.armL.from = 'hip'; p.armL.elbow = [-0.1, -0.8, -0.8];
      p.props = [{piece:"objGuitar",at:"handR",o:{component:"guitar",geometry:{"guitar":{ type: 'guitar', frame: 'hip', at, face, neck, len: 0.36, col: o.col || '#ff9a4d' }}}}];
      return p;
    },
  });
})();
