/* scenes/musicvideo/moves/piano.js [FIGURE move, Codex, 2026-12-04]: Seated four-beat piano chords and a beat-four upward run. opts: seed (sway), col (case). 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  function grip(p,r,s,at){
    const h=[-.55,-.65,s==='R'?.8:-.8],a='arm'+s;
    const q=F.ik(r[a].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[a],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'open',fingers:[1,-.25,0]});
  }
  F.define('piano',{
    about:'both hands play chords, then climb the keyboard on beat four',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({width:.075,toe:0});p.root.x=-.15;p.root.y=.34;
      const sway=(.025+.008*U.hash(o.seed||0,1101))*Math.sin(U.TAU*u);
      p.spine.lean=.13;p.spine.side=sway;p.head.nod=.18+.08*U.dip(u,4);p.breath=.4;
      const r=F.solve(p),run=U.smooth(U.seg(u,.71,.89))*(1-U.smooth(U.seg(u,.90,1)));
      const grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const hit=U.dip(u,4),flutter=run*.003*(1-Math.cos(U.TAU*16*u));
        const at=[.115,.560+.009*(1-hit)+flutter,sg*.083+.09*run];
        grip(p,r,s,at);grips[s]=at;
      }
      p.props=[{piece:'objSeat',at:'pelvis',o:{component:'body',geometry:{'body':{type:'box',at:[-.20,.135,0],size:[.24,.27,.32],col:'#7653c2',depth:.08}}}},
        {piece:'objPiano',at:'handL',o:{component:'case',geometry:{'case':{type:'box',at:[.36,.465,-.04],size:[.38,.09,.70],col:o.col||'#7346c5',top:'#a371e9'}}}},
        {piece:'objPiano',at:'handR',o:{component:'keys',geometry:{'keys':{type:'piano_keys',at:[.135,.508,0]}}}},
        ...[-.29,.25].map(z=>({piece:'objPiano',at:[0,0,0],o:{component:z<0?'leg-left':'leg-right',geometry:{[z<0?'leg-left':'leg-right']:{type:'box',at:[.48,.21,z],size:[.035,.42,.035],col:'#49366e'}}}}))];
      p.meta={grips,tilt:.3};return p;
    }
  });
})();
