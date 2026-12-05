/* scenes/musicvideo/moves/carrysheet.js [FIGURE move, Codex, 2026-12-04]: Two eased walking steps with a metal sheet carried upright on the left, both grips at its top edge. opts: seed (small breathing variation). 
   Sheet stays private for exact art; hat and gloves use shared source geometry. */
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
  function walk(u,travel,height) {
    const p=F.stand({toe:0});p.root.x=travel*u;p.root.y=height-.006*Math.cos(2*TAU*u);p.root.z=.008*Math.sin(TAU*u);
    for(const [s,off,z] of [['R',0,.075],['L',.5,-.075]]){
      const t=u-off,cycle=Math.floor(t),v=U.fract(t),home=travel*(cycle+off+.22);
      let x=home,y=F.ANKLE;
      if(v>.58){const w=(v-.58)/.42,e=U.smooth(U.seg(w,.12,.88));x+=travel*e;y+=.065*Math.pow(Math.sin(Math.PI*w),2);}
      p['leg'+s].ik=[x,y,z];
    }
    return p;
  }
  
  F.PROPS.carrysheet_metal={pts:['a','b'],draw(ctx,it,X,pass){
    const axis=V.norm(V.sub(it.b,it.a)),c=V.add(V.lerp(it.a,it.b,.5),[0,-.235,0]);
    const yaw=Math.atan2(axis[2],axis[0]);
    F.PROPS.box.draw(ctx,{at:c,size:[.52,.47,.012],yaw:yaw,col:'#789bad',top:'#d6eced'},X,pass);
    F.PROPS.stick.draw(ctx,{a:V.addk(it.a,axis,-.13),b:V.addk(it.b,axis,.13),r:.005,col:'#c3e4e7'},X,pass);
  }};
  F.define('carrysheet',{
    about:'carry an upright steel sheet at the side with a careful weighted walk',
    beats:2,accent:[0,.5],hold:null,travel:.40,views:['3q','side'],
    pose(u,o){
      const p=walk(u,.40,.475),x=p.root.x,top=.595+.005*Math.cos(TAU*2*u);
      p.spine.lean=.045;p.spine.side=.07;p.spine.twist=-.20;p.head.nod=.055;life(p,u,o);
      const R=[x+.18,top,-.125],L=[x+.055,top,-.15],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{type:'carrysheet_metal',a:L,b:R},
        {piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{["torchcut-hat"]:{type:'carrysheet_hat',at:V.add(r.head,[0,.035,0])}}}},
        {piece:"objGlove",at:"handR",o:{component:"detail",geometry:{"detail":{type:'ball',at:'handR',r:.027,col:'#755733'}}}},{piece:"objGlove",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:'handL',r:.027,col:'#755733'}}}}];
      p.meta={grips:{R,L},sheetTop:top};return p;
    }
  });
})();
