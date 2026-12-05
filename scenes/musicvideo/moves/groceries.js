/* scenes/musicvideo/moves/groceries.js [FIGURE move, Codex, 2026-12-04]: Heavy bags in long arms, shoulder drop and a short effortful travelling walk. Two beats. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  // A short stride: fixed flat contacts, then eased translation under a squared-sine lift.
  function walk(v,S){
    const p=F.stand({toe:0});p.root.x=2*S*v;p.root.y=.486-.007*Math.cos(2*TAU*v);
    p.root.z=.009*Math.sin(TAU*v);
    for(const [key,sg,offset] of [['legR',1,0],['legL',-1,.5]]){
      const t=U.fract(v-offset),cycle=Math.floor(v-offset),x=.5*S+2*S*(cycle+offset);
      const w=U.seg(t,.62,1),e=U.smooth(w);
      p[key].ik=[x+2*S*e,F.ANKLE+.055*Math.pow(Math.sin(Math.PI*w),2),sg*.075];
      p[key].foot=0;
    }
    p.spine.lean=.045;p.spine.twist=.025*Math.cos(TAU*v);return p;
  }
  

  F.define('groceries',{about:'carry two heavy grocery bags with long arms and a small effort lean',
    beats:2,accent:[0,.5],hold:null,travel:.32,views:['3q','front'],
    pose(u,o){
      const p=walk(u,.16);p.spine.lean=.085;p.spine.bend=.015;p.shrug=-.12;
      p.head.nod=.06;p.breath=.45+.06*Math.sin(TAU*u+U.hash(o.seed||0,1506));
      for(const [side,sg] of [['R',1],['L',-1]]){const a=p['arm'+side];a.swing=-sg*.075*Math.cos(TAU*u);a.bend=.08;a.spread=.31;a.hand='fist';}
      const r=F.solve(p);p.props=[{piece:"objShoppingBag",at:"handR",o:{component:"groceries-bag",geometry:{"groceries-bag":{type:'groceries_bag',at:'handR',col:'#eb9870',swing:.14*Math.sin(TAU*u)}}}},
        {piece:"objShoppingBag",at:"handL",o:{component:"groceries-bag",geometry:{"groceries-bag":{type:'groceries_bag',at:'handL',col:'#5ebca2',swing:-.14*Math.sin(TAU*u)}}}}];
      p.meta={grips:{R:r.armR.hand,L:r.armL.hand}};return p;
    }});

})();
