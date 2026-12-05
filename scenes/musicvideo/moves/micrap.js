/* scenes/musicvideo/moves/micrap.js [FIGURE move, Codex, 2026-12-04]: A microphone beside the chin with beat chops, a point and an open palm. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  
  F.define('micrap', {
    about: 'rap beside the mic with a low chop, an outward point and an open palm',
    beats: 4, accent: [0, .25, .5, .75], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const dip = U.dip(u, 4), point = U.pulse(u, .5, .19), palm = U.pulse(u, .75, .18);
      const p = F.stand({width: .095, dip: .01 + .025 * dip});
      p.spine.lean = .10; p.spine.twist = -.04 * Math.sin(U.TAU * u);
      p.root.z = .015 * Math.sin(U.TAU * u); p.head.nod = .035 + .13 * dip;
      p.armR.ik = [.055, .012, .155]; p.armR.elbow = [-.3, -1, 1]; p.armR.hand = 'fist';
      p.armL.ik = [.13 + .08 * point, -.18 - .065 * dip + .13 * palm + .12 * point, -.18 - .04 * point];
      p.armL.elbow = [-.4, -.8, -1]; p.armL.hand = point > .3 ? 'point' : 'open';
      p.armL.fingers = [1, .25 * palm, -.2];
      p.breath = .45 + .035 * U.hash(o.seed || 0, 804);
      const r = F.solve(p), h = r.armR.hand, axis = V.norm([-.18, 1, -.15]);
      p.props = [{piece:"objMicrophone", at:"handR", o:{component:"body", geometry:{"body":{type: 'mic', at: V.addk(h, axis, -.035), tip: V.addk(h, axis, .060)}}}}];
      p.meta = {grips: {R: h}}; return p;
    }
  });
})();
