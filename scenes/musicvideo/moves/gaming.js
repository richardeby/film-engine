/* scenes/musicvideo/moves/gaming.js [FIGURE move, Codex, 2026-12-04]: Seated steering and thumb pulses, with an excited lift on beat four. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  F.define('gaming',{
    about:'steer with both hands, work the thumbs and celebrate on beat four',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const s=Math.sin(U.TAU*u),hit=U.pulse(u,.75,.12),p=F.stand({toe:0});
      p.root.x=-.17;p.root.y=.32+.035*hit;p.spine.lean=.12-.1*hit;p.spine.side=.16*s;
      p.head.tilt=-.08*s;p.head.nod=.1-.19*hit;p.breath=.4+.035*U.hash(o.seed||0,1903);
      const r=F.solve(p),grips={},c=[-.005,.455+.065*hit,-.035*s];
      for(const [side,sg] of [['L',-1],['R',1]]){
        const at=V.add(c,[.004*Math.sin(U.TAU*8*u+sg),sg*.015*s,sg*.067]),h=[-.55,-.65,sg*.7];
        const q=F.ik(r['arm'+side].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+side],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[side]=at;
      }
      p.props=[{piece:"objSeat",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.22,.12,0],size:[.26,.24,.32],col:'#ef8351',top:'#ffb66c',depth:.08}}}},
        {piece:"objGameController",at:"handL",o:{component:"body",geometry:{"body":{type:'gaming_controller',a:grips.L,b:grips.R}}}}];p.meta={grips};return p;
    }
  });
})();
