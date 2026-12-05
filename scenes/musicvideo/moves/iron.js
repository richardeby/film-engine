/* scenes/musicvideo/moves/iron.js [FIGURE move, Codex, 2026-12-04]: Four-beat gliding iron over a shirt, far-side smoothing hand and beat steam. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function table(x=.29,y=.55,z=0,w=.50) {
    return [{type:'box',at:[x,y-.018,z],size:[.29,.036,w],col:'#3b8d9c',top:'#78bfc5'},
      ...[-1,1].map(s=>({type:'box',at:[x+.10,(y-.036)/2,z+s*(w/2-.025)],size:[.025,y-.036,.025],col:'#416a89'}))];
  }
  
  
  
  F.define('iron',{about:'glide an iron over a shirt as the free hand smooths the next section',beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const s=Math.cos(TAU*2*u),p=F.stand({width:.085,dip:.012,toe:0});p.spine.lean=.09+.025*s;p.root.x=.008*s;p.head.nod=.31;
      p.breath=.42+.025*Math.sin(TAU*u+U.hash(o.seed||0,1305));
      const R=[.245+.06*s,.617,.05],L=[.25+.025*Math.sin(TAU*2*u),.579,-.10];
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L,'open');p.armL.fingers=[1,-.15,0];
      p.props=[{piece:"objIroningBoard", at:"handL", o:{component:"top", geometry:{"top":{type:'box',at:[.28,.543,-.025],size:[.39,.025,.35],col:'#6d73be',top:'#96a4df'}}}},
        {piece:"objIroningBoard", at:"ankleL", o:{component:"leg-left", geometry:{"leg-left":{type:'stick',a:[.15,.015,-.15],b:[.40,.53,-.15],r:.012,col:'#6faaba'}}}},
        {piece:"objIroningBoard", at:[0,0,0], o:{component:"leg-right", geometry:{"leg-right":{type:'stick',a:[.40,.015,-.15],b:[.15,.53,-.15],r:.012,col:'#6faaba'}}}},
        {piece:"objCloth", at:"handR", o:{placement:{type:'iron_cloth',at:[.27,.56,0]}}},{piece:"objIron", at:"handR", o:{component:"body", geometry:{"body":{type:'iron_iron',at:R}}}}];
      for(let j=0;j<4;j++){const v=U.fract(u*4-j*.12);p.props.push({piece:"objSteam", at:"handR", o:{component:"glow", geometry:{"glow":{type:'glow',at:V.add(R,[.06+.012*j,.01+.08*v,-.035]),r:.018+.018*v,a:.35*Math.pow(1-v,2)*U.smooth(Math.min(v*12,1)),col:'#b5ecf0'}}}});}
      p.meta={grips:{R,L},soleBottom:R[1]-.054,clothY:.56};return p;
    }});

})();
