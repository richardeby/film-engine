/* scenes/musicvideo/moves/joystick.js [FIGURE move, Codex, 2026-12-04]: Seated four-beat control sequence and button taps; opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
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
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  F.define('joystick',{
    about:'steer forward, left and back while tapping console buttons on the beat',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o,.10);p.root.x=-.17;p.root.y=.32;
      p.head.nod=-.22+.04*Math.sin(TAU*u);p.head.turn=-.14*Math.sin(TAU*u);p.spine.twist=.025*Math.sin(TAU*u);
      const keys=[{u:0,x:0,z:0},{u:.25,x:.037,z:0},{u:.5,x:.008,z:-.04},
        {u:.75,x:-.037,z:0},{u:1,x:0,z:0}].map(k=>({...k,stop:true}));
      const pivot=[.10,.458,.10],R=[.10+U.track(keys,u,'x'),.54,.10+U.track(keys,u,'z')],
        tap=U.dip(u,4),L=[.095,.472+.019*(1-tap),-.105],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L,'open');p.armL.fingers=[1,-.45,0];
      p.props=[{piece:"objJoystickConsole", at:"pelvis", o:{component:"body", geometry:{"body":{type:'box',at:[-.22,.125,0],size:[.23,.25,.30],col:'#5756a5',top:'#8d83c8',depth:.08}}}},
        {piece:"objJoystickConsole", at:"handL", o:{component:"body", geometry:{"body":{type:'box',at:[.17,.424,0],size:[.29,.06,.39],col:'#297f92',top:'#65b9c7'}}}},
        ...[-.16,.16].map(z=>({piece:"objJoystickConsole", at:[0,0,0], o:{component:"body", geometry:{"body":{type:'box',at:[.28,.197,z],size:[.025,.394,.025],col:'#3c617f'}}}})),
        {piece:"objJoystickConsole", at:"handR", o:{component:"disc", geometry:{"disc":{type:'plate',at:pivot,axis:[0,1,0],r:.036,th:.013,col:'#403b70'}}}},
        {piece:"objJoystickConsole", at:"handR", o:{component:"support", geometry:{"support":stick(pivot,R,.009,'#7f93b6')}}},{piece:"objJoystickConsole", at:"handR", o:{component:"detail", geometry:{"detail":{type:'ball',at:R,r:.023,col:'#ef8b48'}}}},
        {piece:"objJoystickConsole", at:"handL", o:{component:"body", geometry:{"body":{type:'box',at:[.095,.461,-.105],size:[.055,.012,.05],col:'#ef697e'}}}},
        {piece:"objJoystickConsole", at:"handL", o:{component:"body", geometry:{"body":{type:'box',at:[.19,.463,-.105],size:[.055,.016,.05],col:'#e5b748'}}}},
        {piece:"objJoystickConsole", at:"handL", o:{component:"glow", geometry:{"glow":{type:'glow',at:[.095,.475,-.105],r:.025,a:.20*tap,col:'#ffbd88'}}}}];
      p.meta={grips:{L,R},pivot,button:[.095,.467,-.105]};return p;
    }
  });
})();
