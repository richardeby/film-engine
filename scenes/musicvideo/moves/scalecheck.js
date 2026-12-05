/* scenes/musicvideo/moves/scalecheck.js [FIGURE move, Codex, 2026-12-04]: Eight beats reading the scale, noting the weight, nodding and waving the driver onward; blank display fill and clipboard. opts: seed (small breathing variation). 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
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
  
  
  F.define('scalecheck',{
    about:'read the scale bar, make a clipboard note and wave the driver onward',
    beats:8,accent:[.25,.5,.625,.75],hold:[.08,.20],travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.08,toe:0,dip:.007}),write=U.smooth(U.seg(u,.20,.25))*(1-U.smooth(U.seg(u,.52,.59)));
      const wave=U.smooth(U.seg(u,.60,.72))*(1-U.smooth(U.seg(u,.84,.98)));
      p.head.turn=-.38*(1-write)*(1-wave);p.head.nod=.07+.18*write+.12*U.pulse(u,.625,.055);life(p,u,o);
      const L=[.20,.62408,-.12],tx=.23+.018*Math.sin(TAU*12*u)*write;
      const tip=[tx,.638+.364*(tx-.23),.02+.022*Math.sin(TAU*8*u)*write];
      const rest=V.add(tip,[-.012,.035,.018]),raised=[-.13,.86,.275+.02*Math.sin(TAU*8*u)];
      const R=V.lerp(rest,raised,wave),r=F.solve(p);grip(p,r,'L',L);grip(p,r,'R',R,wave>.3?'open':'fist');p.armR.fingers=[0,1,0];
      const fill=.25+.65*U.smooth(U.seg(u,0,.25))*(1-U.smooth(U.seg(u,.82,1)));
      p.props=[{piece:'objIndustrialScale',at:[0,0,0],o:{component:'body',geometry:{'body':box([.32,.37,-.34],[.045,.74,.045],'#2d7b8c')}}},{piece:'objIndustrialScale',at:'handL',o:{component:'body',geometry:{'body':box([.32,.76,-.34],[.17,.18,.16],'#255b7c')}}},
        {piece:'objIndustrialScale',at:'handL',o:{component:'body',geometry:{'body':box([.32,.76,-.255],[.135,.115,.012],'#162f48')}}},
        {piece:'objIndustrialScale',at:'handL',o:{component:'body',geometry:{'body':box([.32-.055*(1-fill),.76,-.245],[.11*fill,.034,.009],'#8ee3a6')}}},
        {piece:'objIndustrialScale',at:[0,0,0],o:{component:'body',geometry:{'body':box([.32,.012,-.34],[.20,.024,.22],'#3d8497')}}},
        {piece:'objClipboard',at:'handR',o:{placement:{type:'scalecheck_clipboard',at:[.23,.635,-.01]}}},
        // The pen remains tucked in the waving hand rather than disappearing.
        {piece:'objPen',at:'handR',o:{component:'body',geometry:{'body':bar(V.add(R,[.012,-.035,-.018]),V.add(R,[-.018,.04,.022]),.005,'#36566d')}}},
        {piece:'objHardHat',at:[0,0,0],o:{component:'torchcut-hat',geometry:{'torchcut-hat':{type:'scalecheck_hat',at:V.add(r.head,[0,.035,0])}}}}];
      p.meta={grips:{R,L},penTip:V.add(R,[.012,-.035,-.018]),writing:write,fill};return p;
    }
  });
})();
