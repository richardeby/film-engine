/* scenes/musicvideo/moves/selfie.js [FIGURE move, Codex, 2026-12-04]: Raise a phone beyond the face, pose and flash on beat three, check the screen, and reset. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:.18,y:.62,z:.15},{u:.25,x:.245,y:.88,z:.17},{u:.5,x:.245,y:.88,z:.17},{u:.625,x:.245,y:.88,z:.17},{u:.75,x:.20,y:.65,z:.13},{u:1,x:.18,y:.62,z:.15}].map(k=>({...k,stop:true}));
  
  F.define('selfie',{
    about:'reach out with the phone, strike a pose, snap and check the shot',
    beats:4,accent:[.5],hold:[.5,.625],travel:0,views:['3q','side'],
    pose(u,o){
      const pose=U.smooth(U.seg(u,.08,.25))*(1-U.smooth(U.seg(u,.625,.75))),p=F.stand({toe:0,dip:.01});
      p.spine.side=-.055*pose;p.spine.lean=-.035*pose;p.head.turn=.23*pose;p.head.tilt=-.14*pose;p.head.nod=.2-.29*pose;p.breath=.4+.025*U.hash(o.seed||0,1912);
      const r=F.solve(p),R=['x','y','z'].map(f=>U.track(K,u,f)),L=V.lerp([.06,.49,-.13],[.055,.79,-.27],pose),grips={R,L};
      for(const s of ['L','R']){const at=grips[s],h=[-.55,-.65,s==='R'?.8:-.8],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:s==='L'&&pose>.45?'point':'fist'});}
      if(pose>.45)p.armL.fingers=[0,1,0];
      const phone=V.add(R,[0,.025,0]),face=V.norm(V.sub(r.head,phone)),flash=U.pulse(u,.5,.022);
      p.props=[{piece:'objPhone',at:'handR',o:{placement:{type:'selfie_phone',at:phone,face}}},{piece:'objGlow',at:'handR',o:{component:'glow',geometry:{'glow':{type:'glow',at:V.add(phone,[0,.03,0]),r:.10,col:'#e7fbff',a:.8*flash}}}}];
      p.meta={grips:{R},phone,flash};return p;
    }
  });
})();
