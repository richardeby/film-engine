/* scenes/musicvideo/moves/brushhair.js [FIGURE move, Codex, 2026-12-04]: Two strokes, crown to back then beside the head; recover outside the face. Four beats. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  const keys=[{u:0,x:-.10,y:1,z:.20},{u:.25,x:-1,y:-.35,z:.25},
    {u:.40,x:-.50,y:.85,z:.55},{u:.50,x:0,y:.50,z:1},
    {u:.75,x:0,y:-.65,z:1},{u:.87,x:-.65,y:.15,z:1},
    {u:1,x:-.10,y:1,z:.20}].map(k=>({...k,stop:true}));
  F.define('brushhair',{about:'brush from the crown down the back, then down beside the head',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const stroke=U.pulse(u,.20,.20)+U.pulse(u,.70,.20),p=F.stand({dip:.008});
      p.spine.side=.025*stroke;p.head.tilt=.12*U.pulse(u,.66,.23);p.head.nod=.09*U.pulse(u,.20,.23);
      p.breath=.35+.05*Math.sin(TAU*u+U.hash(o.seed||0,1501));
      p.armL.swing=.03;p.armL.bend=.15;p.armL.hand='open';
      const r=F.solve(p),radial=V.norm(['x','y','z'].map(k=>U.track(keys,u,k)));
      const brush=V.addk(r.head,radial,.105),R=V.addk(brush,radial,.045),axis=V.norm([0,radial[2],-radial[1]]);
      grip(p,r,'R',R,[-.7,-.7,1]);
      p.props=[{piece:"objHairbrush",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.addk(R,radial,.025),b:brush,r:.009,col:'#a65dd8'}}}},
        {piece:"objHairbrush",at:"handR",o:{component:"head",geometry:{"head":{type:'block',at:brush,axis,len:.065,r:.019,col:'#ed74b4'}}}}];
      for(let i=0;i<5;i++){const a=V.addk(brush,axis,(i-2)*.012);p.props.push({piece:"objHairbrush",at:"handR",o:{component:'bristles-'+(i+1),geometry:{['bristles-'+(i+1)]:{type:'stick',a:V.addk(a,radial,-.012),b:V.addk(a,radial,-.024),r:.003,col:'#543e77'}}}});}
      p.meta={grips:{R},brush};return p;
    }});

})();
