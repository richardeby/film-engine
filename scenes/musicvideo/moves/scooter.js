/* scenes/musicvideo/moves/scooter.js [FIGURE move, Codex, 2026-12-04]: One planted
   kick per two beats, recover the foot and glide; deck and bars carry exact contacts.
   Travels 0.50 units each cycle. opts: seed. 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,D=.50,ST=.32;
  F.define('scooter',{
    about:'push a kick scooter with one planted foot, lift it and coast',
    beats:2,accent:[0],hold:null,travel:D,views:['side','3q'],
    pose(u,o){
      const x=D*u,p=F.stand({toe:0}),w=U.seg(u,ST,1),air=Math.sin(Math.PI*w)**2;
      p.root.x=x;p.root.y=.496+.045*U.pulse(u,.65,.30)-.024*U.pulse(u,.24,.24);p.root.z=-.025;
      p.legL.ik=[x,F.ANKLE+.045,-.055];
      p.legR.ik=u<ST?[.055,F.ANKLE,.12]:[.055+D*U.smooth(U.seg(w,.16,.84)),F.ANKLE+.13*air,.12];
      p.spine.lean=.13+.07*U.pulse(u,.20,.15);p.head.nod=-.035;
      p.breath=.42+.02*U.hash(o.seed||0,2212);
      const r=F.solve(p),grips={};
      for(const [s,z] of [['L',-.17],['R',.10]]){
        const h=[x+.25,.69,z],pole=[-.55,-.45,s==='R'?.7:-.7];
        const q=F.ik(r['arm'+s].sh,h,F.BONES.upper,F.BONES.fore+F.HAND,pole);
        Object.assign(p['arm'+s],{ik:V.addk(h,V.norm(V.sub(q.mid,h)),F.HAND),from:'floor',elbow:pole,hand:'fist'});grips[s]=h;
      }
      p.props=[{piece:"objScooter",at:"ankleL",o:{component:"body",geometry:{["body"]:{type:'box',at:[x,.033,-.055],size:[.36,.024,.105],col:'#e64f88',top:'#ff85ba'}}}},
        {piece:"objScooter",at:"ankleL",o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.19,.035,-.035],b:[x+.25,.69,-.035],r:.012,col:'#39bed5'}}}},
        {piece:"objScooter",at:"handL",o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.25,.69,-.20],b:[x+.25,.69,.13],r:.012,col:'#344e8e'}}}}];
      for(const dx of [-.20,.20])p.props.push({piece:"objScooter",at:"ankleL",o:{component:"disc",geometry:{["disc"]:{type:'plate',at:[x+dx,.025,-.055],axis:[0,0,1],r:.025,th:.030,col:'#4b3c80',ring:'#ffb84a'}}}});
      p.meta={grips,gripFrame:'cycle',deckFoot:p.legL.ik.slice(),deckTop:.045,kickContact:u<ST?p.legR.ik.slice():null};return p;
    }
  });
})();
