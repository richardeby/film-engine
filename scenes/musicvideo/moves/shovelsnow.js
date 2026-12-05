/* scenes/musicvideo/moves/shovelsnow.js [FIGURE move, Codex, 2026-12-04]: Four beats: low scoop on one, lift and shoulder toss on two-three, empty by four. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  const K=[
    {u:0,x:.29,y:.492,z:0,ax:.36,ay:-.933,az:0,dip:.105,lean:.65},
    {u:.12,x:.30,y:.55,z:0,ax:.36,ay:-.933,az:0,dip:.075,lean:.46},
    {u:.25,x:.25,y:.66,z:-.035,ax:.45,ay:-.86,az:-.23,dip:.025,lean:.16},
    {u:.40,x:.17,y:.77,z:-.06,ax:-.3,ay:.65,az:-.7,dip:.01,lean:-.04},
    {u:.5,x:.13,y:.79,z:-.07,ax:-.65,ay:.65,az:-.39,dip:.012,lean:-.06},
    {u:.62,x:.13,y:.79,z:-.07,ax:-.65,ay:.65,az:-.39,dip:.012,lean:-.02},
    {u:.78,x:.23,y:.64,z:-.07,ax:.55,ay:-.55,az:-.63,dip:.03,lean:.2},
    {u:1,x:.29,y:.492,z:0,ax:.36,ay:-.933,az:0,dip:.105,lean:.65}
  ].map(k=>({...k,stop:true}));
  const tool=u=>{const f=k=>U.track(K,u,k),h=[f('x'),f('y'),f('z')],axis=V.norm([f('ax'),f('ay'),f('az')]);const w=V.norm(V.sub([0,0,1],V.mul(axis,axis[2]))),normal=V.norm(V.cross(w,axis));return {h,axis,w,normal,at:V.addk(h,axis,.46)};};
  const launch=tool(.43),release=V.addk(launch.at,launch.normal,.04);
  
  F.define('shovelsnow',{
    about:'bend to scoop on one, lift and toss snow over the far shoulder',
    beats:4,accent:[0,.25,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const f=k=>U.track(K,u,k),p=F.stand({toe:0,width:.105,dip:f('dip')});
      p.spine.lean=f('lean');p.spine.twist=-.13*U.pulse(u,.5,.3);p.head.nod=.18*(1-U.pulse(u,.5,.3));
      p.breath=.4+.025*U.hash(o.seed||0,3910);
      const {at,h,axis,w,normal}=tool(u);
      const R=V.addk(h,axis,-.055),L=V.addk(h,axis,.055),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:'objSnowShovel',at:[0,0,0],o:{component:'blade',geometry:{'blade':{type:'shovelsnow_blade',at,axis}}}},{piece:'objSnowShovel',at:[0,0,0],o:{component:'shaft',geometry:{'shaft':{type:'stick',a:at,b:V.addk(h,axis,-.065),r:.01,col:'#e6b270'}}}},
        {piece:'objSnowShovel',at:'handR',o:{component:'handle',geometry:{'handle':{type:'stick',a:V.add(R,[0,0,-.04]),b:V.add(R,[0,0,.04]),r:.013,col:'#4a76ae'}}}}];
      let loadAt=V.addk(at,normal,.04),loadScale=1,loadWidth=w;
      if(u>.43&&u<.75){const t=(u-.43)/.32;loadWidth=launch.w;loadAt=V.add(release,[-.7*t,.55*t-.35*t*t,-.28*t]);loadScale=1-ease(u,.6,.75);}
      else if(u>=.75)loadScale=ease(u,.90,1);
      if(loadScale>0){for(const z of [-.055,0,.055])p.props.push({piece:'objSnowShovel',at:[0,0,0],o:{component:z<0?'load-left':z>0?'load-right':'load-middle',geometry:{[z<0?'load-left':z>0?'load-right':'load-middle']:{type:'ball',at:V.addk(loadAt,loadWidth,z*loadScale),r:.032*loadScale,col:'#edfaff',hi:'#ffffff'}}}});}
      p.meta={grips:{R,L},blade:at,loadAt,loadScale};return p;
    }
  });

})();
