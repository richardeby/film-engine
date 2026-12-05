/* scenes/musicvideo/moves/pourcoffee.js [FIGURE move, Codex, 2026-12-04]: Lift the pot, tip a brown stream into a mug, right it and set it down on beat four. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const HOME=[.23,.575,.16],MUG=[.352,.535,-.055];
  const K=[{u:0,x:.23,y:.575,z:.16,tilt:0},{u:.18,x:.22,y:.72,z:.10,tilt:0},{u:.25,x:.23,y:.73,z:-.02,tilt:.85},{u:.5,x:.23,y:.73,z:-.02,tilt:.85},{u:.62,x:.22,y:.72,z:.10,tilt:0},{u:.75,x:.23,y:.575,z:.16,tilt:0},{u:1,x:.23,y:.575,z:.16,tilt:0}].map(k=>({...k,stop:true}));
  // Local pot coordinates: x points toward the spout, y up, z across.
  function point(g,local,t){const x=local[0]*Math.cos(t)+local[1]*Math.sin(t),y=-local[0]*Math.sin(t)+local[1]*Math.cos(t);return V.add(g,[x,y,local[2]]);}
  
  
  F.define('pourcoffee',{
    about:'lift the coffee pot, pour into a mug and set the pot down',
    beats:4,accent:[.25,.5,.75],hold:[.75,.875],travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.012});p.spine.lean=.085;p.head.nod=.25;p.armL.hand='open';p.armL.swing=-.05;p.breath=.4+.03*U.hash(o.seed||0,1909);
      const R=['x','y','z'].map(f=>U.track(K,u,f)),tilt=U.track(K,u,'tilt'),r=F.solve(p),h=[-.55,-.65,.7],q=F.ik(r.armR.sh,R,F.BONES.upper,F.BONES.fore+F.HAND,h);
      Object.assign(p.armR,{ik:V.addk(R,V.norm(V.sub(q.mid,R)),F.HAND),from:'floor',elbow:h,hand:'fist'});
      const spout=point(R,[.14,.04,-.035],tilt),flow=U.smooth(U.seg(u,.25,.28))*(1-U.smooth(U.seg(u,.47,.5))),fill=U.smooth(U.seg(u,.25,.5))*(1-U.smooth(U.seg(u,.87,1)));
      p.props=[{piece:'objTable',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.365,.25,.015],size:[.29,.5,.42],col:'#547ba9',top:'#85bdce'}}}},
        {piece:'objMug',at:'handR',o:{placement:{type:'pourcoffee_mug',at:MUG,fill}}},{piece:'objCoffeePot',at:'handR',o:{component:'pourcoffee-pot',geometry:{'pourcoffee-pot':{type:'pourcoffee_pot',at:R,tilt}}}}];
      if(flow>0)p.props.push({piece:'objLiquidStream',at:'handR',o:{placement:{type:'stick',a:spout,b:V.lerp(spout,[spout[0],MUG[1]+.035,spout[2]],flow),r:.0045*flow,col:'#75412d'}}});
      p.meta={grips:{R},spout,mug:MUG,fill,flow,potHome:HOME};return p;
    }
  });
})();
