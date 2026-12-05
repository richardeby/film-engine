/* FIGURE pair, batch 21, 2026-12-04. Two box seats, a low shared table and
   an unmarked pad. A asks, B answers, and A's pen touches the pad while noting.
   Left palms stay on the tabletop; each right hand has a separate acting lane. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  F.define('interview', {
    about: 'seated questions and answers over a low table, with notes on a pad',
    beats: 8, accent: [0, 0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.66 },
    meet: [
      { a: 'prop0', b: 'palmL', from: 0, to: 1, off: Math.hypot(0.18, 0.04, 0.12), tol: 0.002, why: 'B left palm rests on the low tabletop' },
      { a: 'palmL', b: 'palmL', from: 0, to: 1, off: Math.hypot(0.36, 0.24), tol: 0.002, why: 'A and B rest their left hands on opposite table edges' },
    ],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('interview', o);
      const answer = U.smooth(U.seg(u, 0.22, 0.3)) * (1 - U.smooth(U.seg(u, 0.75, 0.88)));
      const note = U.smooth(U.seg(u, 0.38, 0.5)) * (1 - U.smooth(U.seg(u, 0.75, 0.875)));
      const speaking = b ? answer : 1 - answer, beat = U.dip(u, 8);
      const p = F.stand({ width: 0.075, toe: 0.04 }); p.root.y = 0.335;
      p.legR.ik[0] = 0.14; p.legL.ik[0] = 0.14;
      p.spine.lean = 0.08 + 0.1 * speaking; p.head.nod = b ? 0.08 + 0.06 * beat * (1 - speaking) : 0.08 + 0.25 * note;
      p.breath = 0.4; p.head.tilt = 0.035 * Math.sin(U.TAU * u);
      p.armL.hand = 'open'; p.armL.elbow = [-0.5, -0.7, -1];
      F.reach(p, 'armL', [gap / 2 - 0.18, 0.46, -0.12], 'palm');
      p.armR.hand = b ? 'open' : 'fist'; p.armR.elbow = [-0.4, -0.6, 1];
      const tip = [0.19 + 0.025 * Math.sin(U.TAU * 8 * u), 0.459, 0.06 + 0.018 * Math.sin(U.TAU * 4 * u)];
      const gesture = [0.16 + 0.035 * beat * speaking, 0.53 + 0.07 * speaking, 0.14];
      const q = b ? gesture : V.lerp(gesture, V.add(tip, [0, 0.033, 0]), note);
      F.reach(p, 'armR', q, b ? 'palm' : 'fist');
      const seat = {piece:'objSeat',at:'ankleR',o:{component:'body',geometry:{'body':{ type: 'box', at: [-0.055, 0.105, 0], size: [0.23, 0.21, 0.24], col: '#55708d', depth: 0.08 }}}};
      if (b) p.props = [seat];
      else {
        const hand = F.solve(p).armR.hand;
        p.props = [
          {piece:"objTable",at:"handL",o:{component:"top",geometry:{["top"]:{ type: 'box', at: [gap / 2, 0.42, 0], size: [0.45, 0.04, 0.34], col: '#b47c55', top: '#d9a575' }}}},
          seat,
          {piece:'objNotepad',at:'handR',o:{placement:{ type: 'box', at: [0.19, 0.452, 0.06], size: [0.15, 0.014, 0.12], col: '#f4e8c9' }}},
          {piece:'objPen',at:'handR',o:{placement:{ type: 'bar', a: V.add(hand, [0, -0.033, 0]), b: V.add(hand, [0, 0.055, 0]), r: 0.005, col: '#25536f' }}},
          {piece:"objTable",at:"ankleR",o:{component:"leg-left",geometry:{["leg-left"]:{ type: 'box', at: [gap / 2, 0.20, 0], size: [0.07, 0.40, 0.18], col: '#805f50' }}}},
        ];
      }
      return p;
    },
  });
})();
