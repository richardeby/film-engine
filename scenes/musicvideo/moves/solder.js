/* scenes/musicvideo/moves/solder.js [FIGURE move, Codex, 2026-12-04]: Four joints, one beat per joint, iron and wire lift together; opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';

  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const windowAt=(u,a,b,c,d)=>ease(u,a,b)*(1-ease(u,c,d));
  function grip(p,r,side,at,shape='fist') {
    const key='arm'+side,h=[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:shape});
  }
  function body(u,o,lean=.055) {
    const p=F.stand({width:.078,toe:0,dip:.008});
    p.spine.lean=lean;p.head.nod=.24;
    p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,1601));
    return p;
  }
  function bench(top=.55) {
    return [{piece:"objWorkbench",at:"handR",o:{component:"top",geometry:{"top":{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:"objWorkbench",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  
  F.define('solder',{
    about:'touch iron and wire to each joint, with a beat flash and a smoke curl',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o,.13),v=U.fract(u*4),k=Math.floor(U.fract(u)*4),shift=ease(v,.4,.84);
      const joints=[[.24,.566,-.045],[.28,.566,.005],[.24,.566,.055],[.20,.566,.005]],
        tip=V.lerp(joints[k],joints[(k+1)%4],shift);
      tip[1]+=.035*Math.pow(Math.sin(Math.PI*shift),2);
      const R=V.add(tip,[-.05,.085,.065]),L=V.add(tip,[-.035,.073,-.065]),r=F.solve(p);
      p.head.nod=.42;
      grip(p,r,'R',R);grip(p,r,'L',L);
      const ironEnd=V.addk(R,V.norm(V.sub(R,tip)),.045),wireMid=V.add(L,[.025,-.016,.012]);
      const flash=U.pulse(u,0,.025)+U.pulse(u,.25,.025)+U.pulse(u,.5,.025)+U.pulse(u,.75,.025);
      p.props=[...bench(.55),{piece:"objCircuitBoard",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[.25,.557,.005],size:[.17,.014,.19],col:'#278778',top:'#4ec49a'}}}},
        {piece:"objSolderingIron",at:"handR",o:{component:"support",geometry:{"support":stick(ironEnd,V.lerp(R,tip,.38),.012,'#ea9760')}}},{piece:"objSolderingIron",at:"handR",o:{component:"support",geometry:{"support":stick(V.lerp(R,tip,.38),tip,.004,'#c6d9df')}}},
        {piece:"objSolderingIron",at:"handL",o:{component:"support",geometry:{"support":stick(V.add(L,[-.025,.02,-.01]),L,.0025,'#d9e3ed')}}},{piece:"objCircuitBoard",at:"handL",o:{component:"support",geometry:{"support":stick(L,wireMid,.0025,'#d9e3ed')}}},{piece:"objCircuitBoard",at:"handL",o:{component:"support",geometry:{"support":stick(wireMid,tip,.0025,'#d9e3ed')}}},
        {piece:"objGlow",at:"handL",o:{component:"glow",geometry:{"glow":{type:'glow',at:tip,r:.022,col:'#ffc967',a:.8*flash}}}},
        {piece:"objSmoke",at:"handL",o:{component:"solder-smoke",geometry:{"solder-smoke":{type:'solder_smoke',at:joints[k],t:v,a:.34*Math.pow(Math.sin(Math.PI*U.seg(v,0,.38)),2)}}}}];
      for(const at of joints)p.props.push({piece:"objCircuitBoard",at:at===joints[0]?'handL':'handR',o:{component:"detail",geometry:{"detail":{type:'ball',at,r:.006,col:'#f1c477'}}}});
      for(let i=0;i<3;i++)p.props.push({piece:"objSolderWire",at:"handL",o:{component:"support",geometry:{"support":stick([.18+i*.025,.566,-.07],[.18+i*.025,.566,.08],.002,'#bde3a2')}}});
      p.meta={grips:{L,R},ironTip:tip,wireTip:tip,joint:joints[k],contact:v<.4};return p;
    }
  });
})();
