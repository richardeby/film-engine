/* scenes/musicvideo/moves/sandcastle.js [FIGURE move, Codex, 2026-12-04]: Kneel with
   the knees resting on the sand, pat a mound, scoop, invert a bucket and lift a tower.
   The little tower fades into the mound before the next pass. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:.33,y:.17,z:.13,a:0},{u:.125,x:.33,y:.14,z:.10,a:0},
    {u:.25,x:.33,y:.17,z:.13,a:0},{u:.375,x:.30,y:.05,z:.18,a:0},
    {u:.5,x:.40,y:.16,z:.16,a:.6},{u:.625,x:.36,y:.28,z:.14,a:1.6},
    {u:.75,x:.39,y:.22,z:-.10,a:Math.PI},{u:.875,x:.39,y:.31,z:-.10,a:Math.PI},
    {u:.96,x:.30,y:.05,z:.18,a:0},{u:1,x:.33,y:.17,z:.13,a:0}].map(k=>({...k,stop:true}));
  const HOME=[.30,.05,.18];
  function grip(p,r,s,h){const pole=[-.55,-.45,s==='R'?.7:-.7],q=F.ik(r['arm'+s].sh,h,F.BONES.upper,F.BONES.fore+F.HAND,pole);
    Object.assign(p['arm'+s],{ik:V.addk(h,V.norm(V.sub(q.mid,h)),F.HAND),from:'floor',elbow:pole,hand:'open'});}
  
  
  
  
  F.define('sandcastle',{
    about:'kneel and pat the sand, scoop a bucket, turn it over and reveal a tower',
    beats:8,accent:[.125,.25,.5,.75,.875],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.base();p.ground='fixed';p.root.y=.264;p.spine.lean=.96+.29*(U.pulse(u,.375,.11)+U.pulse(u,.96,.04));p.head.nod=.16;
      for(const k of ['legL','legR'])Object.assign(p[k],{swing:0,bend:1.8,spread:0,foot:.95,toe:0});
      p.breath=.35+.015*U.hash(o.seed||0,2206);
      const take=U.smooth(U.seg(u,.28,.375))*(1-U.smooth(U.seg(u,.96,1)));
      const R=['x','y','z'].map(k=>U.track(K,u,k)),pat=.025*U.pulse(u,.125,.06)+.025*U.pulse(u,.25,.06);
      const L=[.32,.17-pat,-.095],r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);p.armR.hand=take>.5?'fist':'open';
      const held=u>=.375&&u<=.96,bucketGrip=held?R:HOME,at=V.add(bucketGrip,[-.062,0,0]);
      p.props=[{piece:'objSandcastle',at:'handL',o:{component:'disc',geometry:{'disc':{type:'plate',at:[.34,.014,0],axis:[0,1,0],r:.24,th:.022,col:'#eeb762'}}}},
        {piece:'objSandcastle',at:'handL',o:{component:'sandcastle-mound',geometry:{'sandcastle-mound':{type:'sandcastle_mound',at:[.34,.012,0]}}}},
        {piece:'objBucket',at:'handR',o:{component:'sandcastle-bucket',geometry:{'sandcastle-bucket':{type:'sandcastle_bucket',at,grip:bucketGrip,angle:held?U.track(K,u,'a'):0}}}},
        {piece:'objSandcastle',at:'handL',o:{component:'sandcastle-tower',geometry:{'sandcastle-tower':{type:'sandcastle_tower',at:[.328,.06,-.10],alpha:U.smooth(U.seg(u,.75,.875))*(1-U.smooth(U.seg(u,.94,1)))}}}}];
      p.meta={grips:held?{R:bucketGrip}:{},kneesOnFloor:true};return p;
    }
  });
})();
