/* scenes/musicvideo/moves/telescope.js [FIGURE move, Codex, 2026-12-04]: Eight beats: observe and nudge, two back steps, point skyward, two eased return steps; opts: seed. 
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
    return [{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'},
      ...[-.215,.175].map(z=>({type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  const LOOK=F.stand({width:.078,toe:0,dip:.018});
  LOOK.spine.lean=.20;LOOK.head.nod=-.38;LOOK.breath=.4;
  const LR=F.solve(LOOK),EYE=V.addk(LR.head,LR.headFwd,LR.headR);
  const arc=(a,b,t,z)=>[U.lerp(a,b,U.smooth(t)),F.ANKLE+.045*Math.pow(Math.sin(Math.PI*t),2),z];
  function foot(u,z,a,b,c,d){
    if(u<a)return [0,F.ANKLE,z];
    if(u<b)return arc(0,-.10,(u-a)/(b-a),z);
    if(u<c)return [-.10,F.ANKLE,z];
    if(u<d)return arc(-.10,0,(u-c)/(d-c),z);
    return [0,F.ANKLE,z];
  }
  F.define('telescope',{
    about:'nudge a telescope, step back and point up at the sky before returning',
    beats:8,accent:[.25,.5,.625,.75,.875],hold:[.65,.75],travel:0,views:['side','3q'],
    pose(u,o){
      const away=windowAt(u,.38,.625,.77,1),point=windowAt(u,.52,.625,.77,.94),look=1-windowAt(u,.34,.47,.90,1);
      const p=body(u,o,U.lerp(.04,.20,look));p.root.y=.487;p.root.x=-.10*away;
      p.legR.ik=foot(u,.078,.38,.5,.88,1);p.legL.ik=foot(u,-.078,.51,.625,.77,.875);
      p.head.nod=-.38*look-.34*point;p.breath=U.lerp(p.breath,.4,look);
      const nudge=.025*Math.sin(TAU*4*u)*windowAt(u,.02,.08,.28,.34);
      const axis=V.norm([.87,.46+nudge,-.15]),end=V.addk(EYE,axis,.37),tubeGrip=V.add(V.addk(EYE,axis,.115),[0,-.023,.035]);
      const r=F.solve(p),restR=V.add(r.pelvis,[.07,.08,.15]),upR=V.add(r.neck,[.20,.17,.015]);
      const R=V.lerp(V.lerp(restR,tubeGrip,look),upR,point);
      R[0]+=.055*Math.sin(Math.PI*point)+.04*Math.sin(Math.PI*look); // Both release arcs clear the face.
      const L=V.lerp(V.add(r.pelvis,[.045,.08,-.145]),[.185,.68,-.14],look);
      grip(p,r,'R',R,point>.35?'point':'fist');grip(p,r,'L',L,'open');
      if(point>.35)p.armR.fingers=[.5,1,.2];
      const mount=[.37,.715,-.10];
      p.props=[
        ...[[.53,.012,-.25],[.18,.012,-.27],[.42,.012,.05]].map(b=>({piece:"objTelescope",at:"handL",o:{component:"support",geometry:{"support":stick(mount,b,.011,'#6978b8')}}})),
        {piece:"objTelescope",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:mount,r:.025,col:'#d59450'}}}},
        {piece:"objTelescope",at:"handL",o:{component:"support",geometry:{"support":stick(mount,[.185,.68,-.14],.011,'#7b65b1')}}},
        {piece:"objTelescope",at:"handL",o:{component:"support",geometry:{"support":stick(mount,V.addk(EYE,axis,.23),.015,'#7b65b1')}}},
        {piece:"objTelescope",at:"handR",o:{component:"support",geometry:{"support":stick(EYE,V.addk(EYE,axis,.09),.015,'#324966')}}},
        {piece:"objTelescope",at:"handR",o:{component:"support",geometry:{"support":stick(V.addk(EYE,axis,.085),end,.041,'#b16ac8')}}},
        {piece:"objTelescope",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at:end,axis,r:.044,th:.015,col:'#6850a5'}}}},
        {piece:"objTelescope",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at:V.addk(end,axis,.009),axis,r:.034,th:.004,col:'#72d4e2'}}}},
        {piece:"objTelescope",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at:EYE,axis,r:.019,th:.01,col:'#263e5b'}}}}
      ];
      p.meta={grips:{L,R},eyepiece:EYE,eye:V.addk(r.head,r.headFwd,r.headR),looking:look===1,tubeGrip,axis};
      return p;
    }
  });
})();
