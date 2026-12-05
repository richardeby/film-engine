/* scenes/musicvideo/moves/binoculars.js [FIGURE move, Codex, 2026-12-04]: Raise
   binoculars, scan, pause to focus, lower to look unaided, and return. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,h:0,turn:0},{u:.125,h:1,turn:-.45},{u:.375,h:1,turn:.45},
    {u:.5,h:1,turn:.45},{u:.625,h:1,turn:.15},{u:.75,h:0,turn:.15},{u:.875,h:0,turn:-.15},{u:1,h:0,turn:0}].map(k=>({...k,stop:true}));
  F.define('binoculars',{
    about:'scan through binoculars, adjust the focus and lower them to look again',
    beats:8,accent:[.125,.5,.75],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const h=U.track(K,u,'h'),turn=U.track(K,u,'turn'),p=F.stand({toe:0,dip:.012});
      p.head.turn=turn;p.spine.twist=.15*turn;p.breath=.4+.03*U.hash(o.seed||0,2411);
      const r=F.solve(p),yaw=r.yawC+turn,axis=V.rotY([1,0,0],yaw),right=V.rotY([0,0,1],yaw);
      const eye=V.addk(V.add(r.head,[0,.012,0]),axis,.15),low=V.add(r.neck,[.17,-.18,0]),c=V.lerp(low,eye,h),grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const focus=s==='R'?.009*U.pulse(u,.5,.08)*Math.sin(U.TAU*16*u):0;
        const at=V.addk(V.addk(c,right,sg*.064),axis,focus),hint=[-.65,-.7,sg];
        const q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(hint,r.yawC));
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'fist'});grips[s]=at;
      }
      p.props=[{piece:"objBinoculars",at:"handL",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(c,right,-.064),b:V.addk(c,right,.064),r:.014,col:'#edac35'}}}}];
      for(const sg of [-1,1]){
        const at=V.addk(c,right,sg*.047);
        p.props.push({piece:"objBinoculars",at:sg<0?'handL':'handR',o:{component:"block",geometry:{"block":{type:'block',at,axis,len:.095,r:.037,col:'#25888f',face:'#72e5eb'}}}},
          {piece:"objBinoculars",at:sg<0?'handL':'handR',o:{component:"block",geometry:{"block":{type:'block',at:V.addk(at,axis,.053),axis,len:.009,r:.033,col:'#153e63',face:'#8df0f3'}}}});
      }
      p.meta={grips};return p;
    }
  });
})();
