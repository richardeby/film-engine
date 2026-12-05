/* scenes/musicvideo/moves/plantseed.js [FIGURE move, Codex, 2026-12-04]: Kneel, dig,
   set down the trowel, drop a seed, cover and pat, water, rise. opts: seed.
   Fixed 2026-12-04 (Codex): The step travelled with its sole near the floor; ease horizontal departure and arrival within the same step times. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  // Ease horizontal travel after lift-off and finish it before the sole settles.
  const step=t=>{const e=U.smooth(t);return t<.18?e*U.smooth(t/.18):t>.82?1-(1-e)*U.smooth((1-t)/.18):e;};
  const HAND=[
    {u:0,x:.27,y:.63,z:.13},{u:.125,x:.29,y:.17,z:.10},{u:.19,x:.30,y:.11,z:.07},
    {u:.25,x:.28,y:.18,z:.09},{u:.31,x:.14,y:.10,z:.23},{u:.375,x:.30,y:.13,z:.02},
    {u:.44,x:.29,y:.055,z:.03},{u:.5,x:.30,y:.052,z:.01},{u:.55,x:.30,y:.075,z:.01},
    {u:.625,x:.12,y:.14,z:.24},{u:.70,x:.21,y:.24,z:.16},{u:.75,x:.21,y:.24,z:.16},
    {u:.825,x:.12,y:.14,z:.24},{u:.875,x:.14,y:.10,z:.23},{u:1,x:.27,y:.63,z:.13}
  ].map(k=>({...k,stop:true}));
  F.PROPS.plantseed_can={pts:['grip','spout'],draw(ctx,it,X,pass){
    const c=V.add(it.grip,[0,-.07,0]);
    F.PROPS.box.draw(ctx,{at:c,size:[.095,.09,.09],col:'#16aaae',top:'#65e3d0'},X,pass);
    F.PROPS.stick.draw(ctx,{a:V.add(c,[.035,.005,0]),b:it.spout,r:.013,col:'#26c7be'},X,pass);
    for(const z of [-1,1])F.PROPS.stick.draw(ctx,{a:V.add(c,[0,.035,z*.035]),b:V.add(it.grip,[0,0,z*.035]),r:.007,col:'#f6b64c'},X,pass);
    F.PROPS.stick.draw(ctx,{a:V.add(it.grip,[0,0,-.035]),b:V.add(it.grip,[0,0,.035]),r:.008,col:'#f6b64c'},X,pass);
  }};
  function grip(p,r,s,at,hand){const hint=[0,-.3,(s==='R'?1:-1)*2],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand});}
  F.define('plantseed',{
    about:'kneel to dig, drop a seed, cover and pat the soil, then water it',
    beats:8,accent:[.25,.375,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const down=U.smooth(U.seg(u,0,.125))*(1-U.smooth(U.seg(u,.875,1))),w=u<.5?U.seg(u,0,.125):U.seg(u,.875,1);
      const p=F.stand({x:.12,toe:0});p.root.x=.12-.21*down;p.root.y=.505-.2316*down;
      p.legR.foot=.95*down;p.legR.ik=F.footAt(.178-.47*(u<.5?step(w):1-step(w)),.075,p.legR.foot,'ball');p.legR.ik[1]+=.08*Math.sin(Math.PI*w)**2;
      p.legR.knee=[1,-.3,0];p.spine.lean=1.25*down;p.spine.bend=.20*down;p.head.nod=.15*down;p.breath=.3+.03*U.hash(o.seed||0,2410);
      const r=F.solve(p),R=['x','y','z'].map(f=>U.track(HAND,u,f)),L=V.lerp(r.armL.hand,V.add(V.lerp(r.legL.hip,r.legL.knee,.65),[.015,.055,-.015]),down);
      const working=u>.335&&u<.57;grip(p,r,'R',R,working?'open':'fist');grip(p,r,'L',L,'open');p.armL.fingers=[1,0,0];p.armR.fingers=working?[1,-.3,0]:undefined;
      const toolDown=[.14,.10,.23],tool=u<=.31||u>=.875?R:toolDown;
      const blade=V.add(tool,[.06,-.065,-.025]);
      const carry=U.smooth(U.seg(u,.625,.70))*(1-U.smooth(U.seg(u,.75,.825))),canGrip=V.lerp([.12,.14,.24],[.21,.24,.16],carry),spout=V.add(canGrip,[.10,-.07,-.11]);
      const cover=U.smooth(U.seg(u,.44,.5))*(1-U.smooth(U.seg(u,.875,1)));
      p.props=[{type:'block',at:[.31,.012+.005*cover,.01],axis:[1,0,0],len:.07,r:.012,col:U.mix('#4c3030','#a86230',cover),face:U.mix('#62392a','#c18541',cover)},
        {piece:'objTrowel',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:V.add(tool,[-.025,.025,0]),b:blade,r:.006,col:'#df9f43'}}}},
        {piece:'objTrowel',at:'handR',o:{component:'block',geometry:{'block':{type:'block',at:blade,axis:V.norm([.7,-.7,-.2]),len:.035,r:.015,col:'#4eb6ce',face:'#a4eced'}}}},
        {type:'plantseed_can',grip:canGrip,spout}];
      const drop=U.seg(u,.375,.425),seedAt=u<.375?V.add(R,[.025,-.012,0]):V.lerp(V.lerp([.325,.118,.02],[.31,.025,.01],U.smooth(drop)),V.add(R,[.025,-.012,0]),U.smooth(U.seg(u,.875,1)));
      const seedA=U.smooth(U.seg(u,.33,.36))*(1-U.smooth(U.seg(u,.44,.49)));
      p.props.push({piece:'objSeed',at:'handR',o:{component:'glow',geometry:{'glow':{type:'glow',at:seedAt,r:.013,a:seedA,col:'#ffd767',rim:false}}}});
      const water=U.smooth(U.seg(u,.68,.70))*(1-U.smooth(U.seg(u,.77,.80)));
      for(let j=0;j<5;j++){const f=U.fract(12*u+j/5),v=U.seg(f,0,.8)*(1-U.smooth(U.seg(f,.8,1)));p.props.push({piece:'objWaterDrops',at:'ankleR',o:{component:'glow',geometry:{'glow':{type:'glow',at:V.lerp(spout,[.31,.025,.01],v),r:.009,a:f<.8?water*Math.sin(Math.PI*f/.8):0,col:'#70e8ff',rim:false}}}});}
      p.meta={grips:{R,L},canGrip,toolGrip:tool,seed:seedAt};return p;
    }
  });
})();
