/* scenes/musicvideo/moves/clipboard.js [FIGURE move, Codex, 2026-12-04]: Notes, beat-two tick, glance up and a seamless ink wipe; opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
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
    return [{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'},
      ...[-.215,.175].map(z=>({type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}))];
  }
  const stick=(a,b,r,col)=>({piece:"objPen",at:"handR",o:{component:"body",geometry:{"body":{type:'stick',a,b,r,col}}}});

  // Project the actual plane, including the marks; no screen-facing labels.
  

  const RIGHT=V.norm([-.35,0,1]),UP=V.norm([.78,.62,.273]),NORMAL=V.norm(V.cross(RIGHT,UP));
  const C=[.235,.65,-.025];
  const pt=(x,y,h=0)=>V.addk(V.addk(V.addk(C,RIGHT,x),UP,y),NORMAL,h);
  
  F.define('clipboard',{
    about:'write short notes, tick the box on the beat and glance up',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o),look=windowAt(u,.29,.40,.53,.64);
      p.head.nod=.36-.43*look;p.head.turn=-.22*look;p.spine.lean=.055-.025*look;
      // A continuous pen path includes the tick at beat two and a lifted return.
      const keys=[{u:0,x:-.055,y:.045,h:.005},{u:.18,x:.05,y:.045,h:.005},
        {u:.22,x:.071,y:.055,h:.004},{u:.24,x:.078,y:.049,h:.004},{u:.25,x:.089,y:.065,h:.004},
        {u:.34,x:.07,y:.065,h:.045},{u:.53,x:.07,y:.065,h:.045},
        {u:.63,x:-.055,y:.008,h:.005},{u:.75,x:.05,y:.008,h:.005},
        {u:.80,x:-.055,y:-.029,h:.008},{u:.9,x:.05,y:-.029,h:.005},
        {u:1,x:-.055,y:.045,h:.005}].map(k=>({...k,stop:true}));
      const tip=pt(U.track(keys,u,'x'),U.track(keys,u,'y'),U.track(keys,u,'h'));
      const R=V.add(tip,[-.025,.04,.024]),L=pt(-.105,-.036,-.008),r=F.solve(p);
      grip(p,r,'L',L);grip(p,r,'R',R);
      const ink=ease(u,0,.03)*(1-ease(u,.92,1)),progress=u<.6?ease(u,0,.18):1+ease(u,.63,.75)+ease(u,.8,.9);
      p.props=[{piece:"objClipboard",at:"handR",o:{component:"clipboard-board",geometry:{"clipboard-board":{type:'clipboard_board',at:C,ink,progress:progress*ink,tick:ease(u,.24,.25)*ink}}}},
        stick(V.addk(R,V.norm(V.sub(R,tip)),.026),tip,.0045,'#f16c64')];
      p.meta={grips:{L,R},penTip:tip};return p;
    }
  });
})();
