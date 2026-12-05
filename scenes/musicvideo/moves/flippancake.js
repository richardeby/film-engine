/* scenes/musicvideo/moves/flippancake.js [FIGURE move, Codex, 2026-12-04]: Four beats: dip, launch on beat two, one airborne turn, exact catch on beat three. opts: seed (small breathing variation). */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  F.define('flippancake',{about:'toss a pancake one full turn and catch it squarely in the pan',beats:4,accent:[.25,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const toss=U.pulse(u,.25,.10),prep=U.pulse(u,.17,.10),catching=U.pulse(u,.5,.07);
      const p=F.stand({width:.085,dip:.009+.007*prep+.006*catching,toe:0});p.spine.lean=.055+.025*prep;p.head.nod=.19-.16*U.pulse(u,.375,.17);
      p.breath=.42+.025*Math.sin(TAU*u+U.hash(o.seed||0,1304));
      const R=[.205,.635+.035*toss-.018*prep-.012*catching,.135],L=[.13,.58,-.15],pan=V.add(R,[.17,-.012,0]);
      const flight=U.seg(u,.25,.5),air=u>=.25&&u<=.5?Math.sin(Math.PI*flight):0;
      const cake=V.add(pan,[0,.013+.22*air,0]),angle=TAU*flight;
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L,'open');
      p.props=[{piece:"objCounter",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[.42,.505,-.04],size:[.27,.045,.46],col:'#5266af',top:'#617fab'}}}},
        ...[-.20,.13].map(z=>({piece:"objCounter",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[.50,.24,z],size:[.025,.48,.025],col:'#42527a'}}}})),
        {piece:"objFryingPan",at:"handR",o:{component:"body",geometry:{"body":{type:'plate',at:[.42,.532,.09],axis:[0,1,0],r:.091,th:.005,col:'#3c3b62'}}}},
        {piece:"objFryingPan",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.add(R,[-.035,0,0]),b:pan,r:.012,col:'#e56850'}}}},
        {piece:"objPancake",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at:pan,axis:[0,1,0],r:.092,th:.012,col:'#334d70',ring:'#85b8c7'}}}},
        {piece:"objFryingPan",at:"handR",o:{component:"burner",geometry:{"burner":{type:'plate',at:cake,axis:[Math.sin(angle),Math.cos(angle),0],r:.069,th:.007,col:'#eeb85d',ring:'#f8d58b'}}}}];
      p.meta={grips:{R},pan,pancake:cake,flight:[.25,.5],catchError:air===0?V.len(V.sub(cake,V.add(pan,[0,.013,0]))):0};return p;
    }});

})();
