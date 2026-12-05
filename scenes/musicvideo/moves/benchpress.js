/* scenes/musicvideo/moves/benchpress.js [FIGURE move, Codex, 2026-12-04]: Supine
   bench press with planted feet, exact level grips and a short backward press arc. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,h:1},{u:.38,h:0},{u:.5,h:0},{u:1,h:1}].map(k=>({...k,stop:true}));
  F.define('benchpress',{
    about:'lower a level bar to the chest and press up over the shoulders on beat',
    beats:2,accent:[0],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const h=U.track(K,u,'h'),p=F.stand({x:.28,width:.16,toe:0});p.root.x=0;p.root.y=.325;p.spine.lean=-1.55;p.head.nod=.08;
      p.legL.knee=p.legR.knee=[1,.4,0];p.breath=.3+.15*h+.02*U.hash(o.seed||0,912);
      const x=-.19-.06*h,y=.420+.22*h,r=F.solve(p),grips={};
      for(const [s,z] of [['L',-1],['R',1]]){
        const at=[x,y,z*.16],hint=[.3,-.6,z],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'fist'});grips[s]=at;
      }
      p.props=[{piece:"objBench",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.21,.125,0],size:[.54,.25,.22],col:'#46597d',top:'#7287b7',depth:.08}}}},
        {piece:"objBarbell",at:"handL",o:{component:"bar",geometry:{"bar":{type:'bar',a:[x,y,-.36],b:[x,y,.36],r:.011,col:'#d8d0e8'}}}},
        ...[-1,1].map(z=>({piece:"objBarbell",at:z<0?'handL':'handR',o:{component:z<0?'plate-left':'plate-right',geometry:{[z<0?'plate-left':'plate-right']:{type:'plate',at:[x,y,z*.275],axis:[0,0,1],r:.085,th:.035,col:'#ff7968'}}}}))];
      p.meta={grips};return p;
    }
  });
})();
