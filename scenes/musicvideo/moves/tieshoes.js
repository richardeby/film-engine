/* scenes/musicvideo/moves/tieshoes.js [FIGURE move, Codex, 2026-12-04]: Step onto the right knee, loop and pull laces beside the front shoe, then stand on beat seven. opts: seed.
   Fixed 2026-12-04 (Codex): The step travelled with its sole near the floor; ease horizontal departure and arrival within the same step times. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  // Ease horizontal travel after lift-off and finish it before the sole settles.
  const step=t=>{const e=U.smooth(t);return t<.18?e*U.smooth(t/.18):t>.82?1-(1-e)*U.smooth((1-t)/.18):e;};
  F.define('tieshoes',{
    about:'kneel to loop and pull the laces, then rise with the shoe tied',
    beats:8,accent:[.25,.375,.5,.75],hold:[.75,.875],travel:0,views:['side','3q'],
    pose(u,o){
      const down=U.smooth(U.seg(u,0,.25))*(1-U.smooth(U.seg(u,.56,.75))),t=u<.5?U.seg(u,0,.25):U.seg(u,.56,.75),p=F.stand({toe:0,x:.12});
      p.root.x=.12-.21*down;p.root.y=.505-.2316*down;
      p.legR.foot=.95*down;p.legR.ik=F.footAt(.178-.47*(u<.5?step(t):1-step(t)),.075,p.legR.foot,'ball');p.legR.ik[1]+=.14*Math.sin(Math.PI*t)**2;
      p.legR.knee=[1,-.3,0];p.legL.knee=[1,0,0];
      p.spine.lean=1.08*down;p.spine.bend=.28*down;p.head.nod=.22*down;p.breath=.35+.025*U.hash(o.seed||0,1906);
      const tie=U.smooth(U.seg(u,.20,.28))*(1-U.smooth(U.seg(u,.52,.6))),pull=.5-.5*Math.cos(U.TAU*8*u),r=F.solve(p),grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const home=V.add(r['arm'+s].sh,[.055,-.28,sg*.025]),shoe=[.17+.007*Math.sin(U.TAU*8*u),.105+.02*tie*pull,-.075+sg*(.023+.037*tie*pull)],at=V.lerp(home,shoe,U.smooth(U.seg(down,.72,1))),h=[-.6,-.7,sg*.8];
        const q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[s]=at;
      }
      // Laces stay at the shoe until the hands have arrived; the loose loops grow with the pull.
      const lace=U.smooth(U.seg(u,.23,.28))*(1-U.smooth(U.seg(u,.52,.56))),anchor=[.17,.068,-.075];
      p.props=[];
      for(const s of ['L','R']){const end=V.lerp(anchor,grips[s],lace);p.props.push({piece:"objShoelaces",at:"ankleL",o:{component:"support",geometry:{"support":{type:'stick',a:anchor,b:end,r:.0025,col:'#ffe1a0'}}}});const mid=V.lerp(anchor,end,.5);mid[0]+=.014*lace;p.props.push({piece:"objShoelaces",at:"ankleL",o:{component:"support",geometry:{"support":{type:'stick',a:mid,b:end,r:.0025,col:'#ffe1a0'}}}});}
      p.meta={grips,laceWeight:lace,kneeDown:down};return p;
    }
  });
})();
