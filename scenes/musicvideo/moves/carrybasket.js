/* scenes/musicvideo/moves/carrybasket.js [FIGURE move, Codex, 2026-12-04]: Two short travelling steps with a rigid woven laundry basket in both hands. opts: seed. 
   Shared source geometry uses library pieces; track transforms traverse it. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,STEP=.14,TRAVEL=2*STEP;
  function foot(v,x,z){const t=U.seg(v,.6,1);return [x+TRAVEL*U.smooth(t),F.ANKLE+.055*Math.sin(Math.PI*t)**2,z];}
  
  F.define('carrybasket',{
    about:'walk with a full laundry basket held securely in both hands',
    beats:2,accent:[0,.5],hold:null,travel:TRAVEL,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.x=TRAVEL*u;p.root.y=.474-.006*Math.cos(U.TAU*2*u);p.root.z=.009*Math.sin(U.TAU*u);
      p.legR.ik=foot(u,.07,.075);p.legL.ik=foot(U.fract(u+.5),u<.5?-.07:.21,-.075);
      p.spine.lean=-.035;p.head.nod=.03;p.breath=.4+.03*U.hash(o.seed||0,1904);
      const at=[p.root.x+.225,.515+.004*Math.cos(U.TAU*2*u),p.root.z],r=F.solve(p),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const g=V.add(at,[-.02,.075,sg*.15]),h=[-.55,-.65,sg*.7],q=F.ik(r['arm'+side].sh,g,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+side],{ik:V.addk(g,V.norm(V.sub(q.mid,g)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[side]=g;
      }
      p.props=[{piece:"objBasket",at:"handR",o:{component:"body",geometry:{["body"]:{type:'carrybasket_basket',at}}}}];p.meta={grips,travel:TRAVEL};return p;
    }
  });
})();
