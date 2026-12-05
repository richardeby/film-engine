/* scenes/musicvideo/moves/toprock.js [FIGURE move, Codex, 2026-12-04]: Four-beat Indian step:
   right crosses forward on 1, back on 2, left crosses on 3, back on 4. opts: seed (arm size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  function step(u, sign) {
    const t = U.fract(u + .17), home = [0,F.ANKLE,sign*.09], cross = [.15,F.ANKLE,-sign*.035];
    if (t < .17) return arc(home, cross, t/.17);
    if (t < .25) return cross;
    if (t < .42) return arc(cross, home, (t-.25)/.17);
    return home;
  }
  function arc(a, b, w) {
    const v = V.lerp(a, b, U.smooth(U.seg(w,.17,.83)));
    v[1] += .07 * Math.sin(Math.PI*w)**2; return v;
  }
  F.define('toprock', {
    about: 'cross forward and step back with open arms, a loose bounce and attitude',
    beats: 4, accent: [0, .25, .5, .75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1810), c = Math.cos(U.TAU*u);
      const p = F.stand({toe:0,dip:.027+.018*U.dip(u,4)});
      p.legR.ik = step(u,1); p.legL.ik = step(U.fract(u+.5),-1);
      p.root.x = .024; p.root.z = -.015*c;
      p.hips.yaw = -.12*c; p.spine.twist = .24*c; p.spine.lean = .055;
      const open = (1-Math.cos(U.TAU*2*u))/2;
      for (const [side,s] of [['R',1],['L',-1]]) Object.assign(p['arm'+side],{
        ik:[.12+.035*s*c,-.14+.045*open,s*(.16+.13*open)-.07*c],
        elbow:[-.5,-.8,s],hand:'open'});
      p.head.nod = .06+.1*a*U.dip(u-.018,4); p.head.turn = -.1*c; p.breath=.5;
      return p;
    }
  });
})();
