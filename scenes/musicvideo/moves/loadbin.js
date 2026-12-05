/* scenes/musicvideo/moves/loadbin.js [FIGURE move, Codex, 2026-12-04]: Four beats: squat and grasp, lift with a straight back, controlled toss on beat three, land on four. Concealed stock return. opts: seed (small breathing variation). 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.75,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const box=(at,size,col,extra={})=>({type:'box',at,size,col,...extra});
  const bar=(a,b,r,col,extra={})=>({type:'stick',a,b,r,col,...extra});
  const get=(keys,u)=>[0,1,2].map(j=>U.track(keys,u,k=>k.p[j]));
  function life(p,u,o) {p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,2020));}
  
  
  const BODY=[{u:0,y:.245,l:.75},{u:.10,y:.245,l:.75},{u:.375,y:.48,l:.06},{u:.5,y:.48,l:.06},{u:.62,y:.475,l:.10},{u:.78,y:.46,l:.15},{u:1,y:.245,l:.75}].map(k=>({...k,stop:true}));
  const HANDS=[{u:0,p:[.275,.15,0]},{u:.1,p:[.275,.15,0]},{u:.375,p:[.245,.60,0]},{u:.5,p:[.265,.69,-.095]},{u:.6,p:[.26,.69,-.11]},{u:.78,p:[.22,.54,0]},{u:1,p:[.275,.15,0]}].map(k=>({...k,stop:true}));
  const HOME=[.275,.125,0],END=[.35,.44,-.43],RELEASE=[.265,.665,-.095];
  F.define('loadbin',{
    about:'lift a scrap piece with both hands and send it cleanly into the left bin',
    beats:4,accent:[0,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.11,toe:0});p.root.y=U.track(BODY,u,'y');p.spine.lean=U.track(BODY,u,'l');p.head.nod=.18;life(p,u,o);
      const c=get(HANDS,u),R=V.add(c,[0,0,.055]),L=V.add(c,[0,0,-.055]),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);if(u>.51&&u<.9)p.armL.hand=p.armR.hand='open';
      let piece,state='held';
      if(u<=.5)piece=V.add(c,[0,-.025,0]);
      else if(u<.75){const t=(u-.5)/.25;piece=V.lerp(RELEASE,END,t);piece[1]+=.96*t*(1-t);state='flight';}
      else if(u<.8){piece=END;state='bin';}
      else {piece=V.lerp(END,HOME,U.smooth(U.seg(u,.80,.97)));state=u<.97?'concealed':'stock';}
      p.props=[{piece:"objBin", at:"handR", o:{component:"body", geometry:{"body":box([.275,.046,0],[.09,.092,.11],'#728b9b')}}},{piece:"objBin", at:[0,0,0], o:{component:"body", geometry:{"body":box([.35,.025,-.43],[.29,.05,.28],'#277d9c')}}},
        {piece:"objBin", at:[0,0,0], o:{component:"body", geometry:{"body":box([.205,.32,-.43],[.02,.59,.28],'#278bad')}}},{piece:"objBin", at:[0,0,0], o:{component:"body", geometry:{"body":box([.495,.32,-.43],[.02,.59,.28],'#278bad')}}},
        {piece:"objBin", at:[0,0,0], o:{component:"body", geometry:{"body":box([.35,.32,-.57],[.29,.59,.02],'#36a3b6')}}},{piece:"objBin", at:"handL", o:{component:"body", geometry:{"body":box([.35,.32,-.29],[.29,.59,.02],'#24728d')}}},
        {piece:"objBin", at:[0,0,0], o:{component:"body", geometry:{"body":box([.35,.405,-.43],[.24,.05,.23],'#516d7a')}}},
        {piece:"objMetalScrap", at:"handR", o:{placement:{type:'loadbin_chunk',at:piece,visible:state!=='concealed',col:'#c58442'}, visible:state!=='concealed'}},
        {piece:"objConveyor", at:"handR", o:{component:"body", geometry:{"body":box([.39,.04,.13],[.09,.08,.085],'#ba743c')}}},{piece:"objConveyor", at:"handR", o:{component:"body", geometry:{"body":box([.32,.035,.20],[.10,.07,.07],'#bca754')}}},
        {piece:"objConveyor", at:"handR", o:{component:"body", geometry:{"body":box([.43,.035,.23],[.08,.07,.10],'#829eaf')}}},
        {piece:"objHardHat", at:[0,0,0], o:{component:"torchcut-hat", geometry:{"torchcut-hat":{type:'loadbin_hat',at:V.add(r.head,[0,.035,0])}}}},
        {piece:"objGlove", at:"handR", o:{component:"detail", geometry:{"detail":{type:'ball',at:'handR',r:.027,col:'#6e563a'}}}},{piece:"objGlove", at:"handL", o:{component:"detail", geometry:{"detail":{type:'ball',at:'handL',r:.027,col:'#6e563a'}}}}];
      p.meta={grips:{R,L},piece,state,release:.5,landing:.75};return p;
    }
  });
})();
