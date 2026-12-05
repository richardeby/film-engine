/* scenes/musicvideo/moves/takephoto.js [FIGURE move, Codex, 2026-12-04]: Lift a camera beside the face, press on beat two, lower to inspect and return. Four beats. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('takephoto',{about:'raise a camera beside the face, flash on the beat and check the screen',
    beats:4,accent:[.25],hold:[.60,.78],travel:0,views:['side','front'],
    pose(u,o){
      const up=env(u,0,.20,.36,.57),check=env(u,.45,.60,.78,.95),press=U.pulse(u,.25,.045),p=F.stand({dip:.009+.004*press});
      p.head.nod=.14+.18*check-.15*up;p.head.turn=.12*up;p.spine.lean=.025+.025*check;
      p.breath=.35+.03*Math.sin(TAU*u+U.hash(o.seed||0,1504));
      const c=V.lerp([.21,.66,.07],[.16,.875,.19],up),R=V.add(c,[0,-.01,.065]),L=V.add(c,[0,-.04,-.065]),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      const lens=V.add(c,[.046,0,0]),flash=V.add(c,[.039,.027,-.036]);
      p.props=[{piece:"objCamera",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:c,size:[.065,.075,.15],col:'#8653bc',top:'#b784e4'}}}},
        {piece:"objCamera",at:"handR",o:{component:"lens",geometry:{"lens":{type:'plate',at:lens,axis:[1,0,0],r:.035,th:.028,col:'#34445f',ring:'#68d9e0'}}}},
        {piece:"objCamera",at:"handR",o:{component:"viewfinder",geometry:{"viewfinder":{type:'box',at:V.add(c,[-.034,0,0]),size:[.004,.048,.085],col:'#57c6d8'}}}},
        {piece:"objCamera",at:"handR",o:{component:"button",geometry:{"button":{type:'ball',at:V.add(R,[.01,.03-.006*press,0]),r:.009,col:'#ffd085'}}}},
        {piece:"objCamera",at:"handL",o:{component:"flash",geometry:{"flash":{type:'glow',at:flash,r:.12,col:'#fff3b9',a:.9*press}}}}];
      p.meta={grips:{R,L},flash:press};return p;
    }});

})();
