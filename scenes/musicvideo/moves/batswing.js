/* scenes/musicvideo/moves/batswing.js [FIGURE move, Codex, 2026-12-04]: Baseball load,
   hips lead the hands, beat-three contact and a ball-pivot follow through.
   Fixed 2026-12-04 (Codex): Rear heel swivelled while nearly grounded; delay yaw until the heel clears its fixed ball pivot. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:.02,y:.79,z:.19,a:-.5,b:.82,c:.3,h:.1,t:.15},
    {u:.25,x:-.03,y:.81,z:.21,a:-.7,b:.65,c:.3,h:.25,t:.45},
    {u:.38,x:.06,y:.76,z:.20,a:-.65,b:.3,c:.7,h:-.55,t:.35},
    {u:.5,x:.24,y:.69,z:0,a:.35,b:.05,c:-.94,h:-.8,t:-.1},
    {u:.65,x:.015,y:.81,z:-.19,a:-.65,b:.65,c:-.4,h:-.95,t:-.4},
    {u:.76,x:.015,y:.81,z:-.19,a:-.65,b:.65,c:-.4,h:-.95,t:-.4},
    {u:.88,x:.21,y:.63,z:0,a:.2,b:.95,c:.1,h:-.4,t:0},
    {u:1,x:.02,y:.79,z:.19,a:-.5,b:.82,c:.3,h:.1,t:.15}].map(k=>({...k,stop:k.u!==.5&&k.u!==.38}));
  F.define('batswing',{
    about:'load the bat, open the hips, strike on beat three and finish around',
    beats:4,accent:[.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const g=f=>U.track(K,u,f),p=F.stand({width:.14,toe:0,dip:.035}),fin=U.smooth(U.seg(u,.32,.65))*(1-U.smooth(U.seg(u,.76,1)));
      p.root.yaw=g('h');p.spine.twist=g('t');p.spine.lean=.05;
      p.head.turn=-.35*p.root.yaw;p.head.nod=-.04;p.breath=.4+.03*U.hash(o.seed||0,907);
      p.legL.yaw=0;p.legR.yaw=-.8*fin*U.smooth(U.seg(.65*fin,.02,.10));p.legR.foot=.65*fin;
      p.legR.ik=F.footAt(F.BONES.ball,.14,p.legR.foot,'ball',p.legR.yaw);
      const at=['x','y','z'].map(g),axis=V.norm(['a','b','c'].map(g)),r=F.solve(p),grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const q=V.addk(at,axis,sg*.023),h=[-.6,-.8,sg*.9],ik=F.ik(r['arm'+s].sh,q,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
        Object.assign(p['arm'+s],{ik:V.addk(q,V.norm(V.sub(ik.mid,q)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[s]=q;
      }
      p.props=[{piece:"objBaseballBat",at:"handL",o:{component:"body",geometry:{"body":{type:'stick',a:V.addk(at,axis,-.07),b:V.addk(at,axis,.38),r:.012,taper:2.1,col:'#d99b52'}}}},
        {piece:"objBaseballBat",at:"handL",o:{component:"grip",geometry:{"grip":{type:'stick',a:V.addk(at,axis,-.065),b:V.addk(at,axis,.06),r:.013,col:'#665077'}}}}];
      p.meta={grips,contact:.5};return p;
    }
  });
})();
