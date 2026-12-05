/* scenes/musicvideo/moves/benchsit.js [FIGURE move, Codex, 2026-12-04]: Rest on slatted park bench, right arm on its back and legs stretched; slow look and breath. Eight beats. opts: seed, t. 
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

  F.define('benchsit',{about:'stretch the legs on a park bench, rest an arm and look around',
    beats:8,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.x=-.17;p.root.y=.32;
      p.legR.ik=[.15,F.ANKLE,.075];p.legL.ik=[.08,F.ANKLE,-.075];
      p.spine.lean=-.09;p.head.turn=.48*Math.sin(TAU*u);p.head.nod=.025;
      p.breath=.45+.17*Math.sin((o.t===undefined?TAU*u:o.t*.8)+U.hash(o.seed||0,1511));
      const r=F.solve(p),R=[-.23,.525,.33],L=V.add(V.lerp(r.legL.hip,r.legL.knee,.6),[0,.045,0]);
      grip(p,r,'R',R,[-.7,-.4,1]);grip(p,r,'L',L);p.armL.hand=p.armR.hand='open';
      p.armR.fingers=[0,0,1];p.armL.fingers=[1,0,0];
      const props=[];
      for(let j=0;j<4;j++)props.push({piece:"objBench",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.29+j*.055,.235,0],size:[.047,.028,.84],col:j%2?'#dd9859':'#c57c49',top:'#efb876',depth:.025}}}});
      for(const z of [-.33,.33]){
        props.push({piece:"objBench",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[-.23,.11,z],size:[.035,.22,.035],col:'#468b8a'}}}},
          {piece:"objBench",at:z<0?[0,0,0]:'handR',o:{component:"body",geometry:{"body":{type:'box',at:[-.31,.37,z],size:[.025,.29,.028],col:'#468b8a'}}}});
      }
      for(let j=0;j<3;j++)props.push({piece:"objBench",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.31,.34+j*.067,0],size:[.035,.052,.84],col:'#d39155',top:'#eeb678',depth:.06}}}});
      props.push({piece:"objBench",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[-.23,.485,-.42],b:[-.23,.485,.42],r:.014,col:'#efb876',depth:.04}}}});
      p.props=props;p.meta={grips:{R,L},seatTop:.249};return p;
    }});

})();
