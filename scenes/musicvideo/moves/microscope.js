/* scenes/musicvideo/moves/microscope.js [FIGURE move, Codex, 2026-12-04]: Eight beats: eye at the eyepiece, focus, lean back, write two strokes, return; opts: seed. 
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
    return [{piece:"objWorkbench", at:"handR", o:{component:"top", geometry:{"top":{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:"objWorkbench", at:[0,0,0], o:{component:"top", geometry:{"top":{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  // Project the actual plane, including the marks; no screen-facing labels.
  

  const LOOK=F.stand({width:.078,toe:0,dip:.008});
  LOOK.spine.lean=.38;LOOK.head.nod=.25;LOOK.breath=.4;
  const LR=F.solve(LOOK),EYE=V.addk(LR.head,LR.headFwd,LR.headR);
  const FOCUS=[.29,.69,.042],PENREST=[.20,.583,.15];
  const KEYS=[{u:0,p:PENREST},{u:.60,p:PENREST},{u:.625,p:[.19,.611,.14]},
    {u:.69,p:[.235,.611,.14]},{u:.715,p:[.19,.611,.165]},{u:.78,p:[.235,.611,.165]},
    {u:.875,p:PENREST},{u:1,p:PENREST}].map(k=>({...k,stop:true}));
  const pointAt=u=>[0,1,2].map(j=>U.track(KEYS,u,k=>k.p[j]));
  
  F.define('microscope',{
    about:'lean into the eyepiece, turn the focus knob, lean back and make a note',
    beats:8,accent:[.125,.25,.625,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const look=1-windowAt(u,.38,.53,.91,1),p=body(u,o,U.lerp(.055,.38,look));
      p.head.nod=U.lerp(.39,.25,look);p.breath=U.lerp(p.breath,.4,look);
      const focus=.022*Math.sin(TAU*8*u)*windowAt(u,.02,.08,.30,.37);
      const pen=pointAt(u),write=windowAt(u,.60,.625,.78,.875);
      let R;
      if(u<.4)R=V.add(FOCUS,[0,.016*Math.sin(focus*12),.003*(1-Math.cos(focus*12))]);
      else if(u<.60)R=V.lerp(FOCUS,PENREST,ease(u,.4,.60));
      else if(u<.875)R=pen;
      else R=V.lerp(PENREST,FOCUS,ease(u,.875,1));
      const L=[.19,.59,-.15],r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L,'open');
      const tip=V.add(pen,[.032,-.024-.030*write,-.015]);
      p.props=[...bench(.55),
        {piece:"objMicroscope", at:"handL", o:{component:"body", geometry:{"body":{type:'box',at:[.30,.57,-.09],size:[.21,.04,.18],col:'#6558af',top:'#aaa0db'}}}},
        {piece:"objMicroscope", at:"handL", o:{component:"support", geometry:{"support":stick([.385,.585,-.145],[.385,.77,-.145],.024,'#5b62b4')}}},
        {piece:"objMicroscope", at:"handR", o:{component:"support", geometry:{"support":stick([.385,.77,-.145],[.315,.77,-.08],.025,'#8685ce')}}},
        {piece:"objMicroscope", at:"handR", o:{component:"body", geometry:{"body":{type:'box',at:[.31,.642,-.08],size:[.15,.018,.13],col:'#434d75',top:'#8fb9cb'}}}},
        {piece:"objMicroscope", at:"handR", o:{component:"support", geometry:{"support":stick([.315,.663,-.08],[.315,.735,-.08],.017,'#b5dce6')}}},
        {piece:"objMicroscope", at:"handR", o:{component:"support", geometry:{"support":stick([.315,.735,-.08],EYE,.025,'#7d85ce')}}},
        {piece:"objMicroscope", at:"handR", o:{component:"disc", geometry:{"disc":{type:'plate',at:EYE,axis:V.norm(V.sub(EYE,[.315,.735,-.08])),r:.021,th:.009,col:'#253e5f'}}}},
        {piece:"objMicroscope", at:"handR", o:{component:"support", geometry:{"support":stick([.315,.69,-.08],FOCUS,.008,'#b5dce6')}}},
        {piece:"objMicroscope", at:"handR", o:{component:"disc", geometry:{"disc":{type:'plate',at:FOCUS,axis:[0,0,1],r:.024,th:.016,col:'#e9b354'}}}},
        {piece:"objMicroscope", at:"handR", o:{component:"support", geometry:{"support":stick(V.add(FOCUS,[-.013*Math.cos(focus*12),.013*Math.sin(focus*12),.010]),V.add(FOCUS,[.013*Math.cos(focus*12),-.013*Math.sin(focus*12),.010]),.003,'#fff2c9')}}},
        {piece:"objNotepad", at:"handR", o:{component:"microscope-note", geometry:{"microscope-note":{type:'microscope_note',at:[.23,.553,.15],a:ease(u,.60,.625)*(1-ease(u,.86,.98)),progress:(ease(u,.625,.69)+ease(u,.715,.78))*(1-ease(u,.86,.98))}}}},
        {piece:"objPen", at:"handR", o:{component:"body", geometry:{"body":stick(V.addk(pen,V.norm(V.sub(pen,tip)),.025),tip,.004,'#f6775e')}}}];
      p.meta={grips:{L,R},eyepiece:EYE,eye:V.addk(r.head,r.headFwd,r.headR),looking:look===1,penGrip:pen,penHeld:u>=.60&&u<=.875};
      return p;
    }
  });
})();
