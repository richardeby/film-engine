/* scenes/musicvideo/moves/djscratch.js [FIGURE move, Codex, 2026-12-04]: Eighth-note scratches on a visible waist-high deck, fader work and a beat-four ear check. View tilt .3 recommended. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  function grip(p, r, side, at) {
    const h = [-.55, -.7, side === 'R' ? 1 : -1], key = 'arm' + side;
    const q = F.ik(r[key].sh, at, F.BONES.upper, F.BONES.fore + F.HAND, V.rotY(h, r.yawC));
    Object.assign(p[key], {ik: V.addk(at, V.norm(V.sub(q.mid, at)), F.HAND), from: 'floor', elbow: h, hand: 'open', fingers: [1, -.2, 0]});
  }
  F.define('djscratch', {
    about: 'scratch eighth notes, ride the fader and check one ear on beat four',
    beats: 4, accent: [0, .25, .5, .75], hold: null, views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const p = F.stand({width: .095, dip: .008 + .01 * U.dip(u, 4), toe: 0});
      p.spine.lean = .08; p.head.nod = .08 + .18 * U.dip(u, 4);
      p.breath = .45 + .025 * U.hash(o.seed || 0, 805);
      const angle = .65 * Math.sin(U.TAU * 8 * u), c = [.235, .565, .135];
      const R = V.add(c, [.054 * Math.cos(angle), .012, .054 * Math.sin(angle)]);
      const ear = U.pulse(u, .75, .16), r = F.solve(p);
      const L = V.lerp([.215, .572, -.12 + .025 * Math.sin(U.TAU * 4 * u)], V.add(r.head, [0, -.02, -.12]), ear);
      grip(p, r, 'R', R); grip(p, r, 'L', L);
      const marker = V.add(c, [.082 * Math.cos(angle), .006, .082 * Math.sin(angle)]);
      // A thin top on two far supports keeps the legs and working hands visible.
      p.props = [
        {piece:"objDjDeck",at:"handL",o:{component:"table",geometry:{"table":{type: 'box', at: [.26, .53, 0], size: [.25, .04, .49], col: '#5155a0', top: '#8c85d9'}}}},
        ...[-.205, .205].map(z => ({piece:"objDjDeck",at:[0,0,0],o:{component:z < 0 ? 'leg-left' : 'leg-right',geometry:{[z < 0 ? 'leg-left' : 'leg-right']:{type: 'box', at: [.36, .255, z], size: [.022, .51, .025], col: '#494777'}}}})),
        {piece:"objDjDeck",at:"handR",o:{component:"record",geometry:{"record":{type: 'plate', at: c, axis: [0, 1, 0], r: .102, th: .008, col: '#252d53', ring: '#6687b5'}}}},
        {piece:"objDjDeck",at:"handR",o:{component:"record-marker",geometry:{"record-marker":{type: 'ball', at: marker, r: .007, col: '#efb567'}}}},
        {piece:"objDjDeck",at:"handL",o:{component:"fader-slot",geometry:{"fader-slot":{type: 'box', at: [.215, .554, -.12], size: [.02, .006, .09], col: '#292d54'}}}},
        {piece:"objDjDeck",at:"handL",o:{component:"fader",geometry:{"fader":{type: 'box', at: [.215, .566, -.12 + .025 * Math.sin(U.TAU * 4 * u)], size: [.035, .014, .018], col: '#f1b674'}}}}
      ];
      p.meta = {grips: {R, L}, record: c, angle, tilt: .3}; return p;
    }
  });
})();
