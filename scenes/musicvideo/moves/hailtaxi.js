/* scenes/musicvideo/moves/hailtaxi.js [FIGURE move, Codex, 2026-12-04]: Step toward the curb, wave high on beats two and three, hold and return. Four beats. opts: seed, t.
   Fixed 2026-12-04 (Codex): The step travelled with its sole near the floor; ease horizontal departure and arrival within the same step times. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Ease horizontal travel after lift-off and finish it before the sole settles.
  const footStep=t=>{const e=U.smooth(t);return t<.18?e*U.smooth(t/.18):t>.82?1-(1-e)*U.smooth((1-t)/.18):e;};
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  

  F.define('hailtaxi',{about:'step forward and wave a high open hand while carrying a bag',
    beats:4,accent:[.25,.5],hold:[.52,.65],travel:0,views:['3q','front'],
    pose(u,o){
      const k=env(u,.02,.25,.67,.95),p=F.stand({dip:.018,toe:0});
      const w=u<.25?U.seg(u,.02,.25):u<.7?1:1-U.seg(u,.7,.95),step=footStep(w);
      p.legR.ik=[.12*step,F.ANKLE+.045*Math.pow(Math.sin(Math.PI*w),2),.075];
      p.root.x=.035*k;p.spine.lean=.10*k;p.head.nod=-.16*k;p.head.turn=-.18*k;
      p.breath=.4+.04*Math.sin((o.t===undefined?TAU*u:o.t*2)+U.hash(o.seed||0,1507));
      p.armL.spread=.31;p.armL.bend=.08;p.armL.hand='fist';
      p.armR.ik=[.025+.025*k,-.28+.49*k,.13+.09*k+.14*Math.sin(Math.PI*k)+.025*k*Math.cos(TAU*4*u)];
      p.armR.elbow=[-.7,-1,1];p.armR.hand=k>.15?'open':'fist';p.armR.fingers=[0,1,0];
      p.props=[{piece:"objShoppingBag",at:"handL",o:{component:"groceries-bag",geometry:{"groceries-bag":{type:'hailtaxi_bag',at:'handL',col:'#d67bbb',swing:0}}}}];return p;
    }});

})();
