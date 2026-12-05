/* scenes/musicvideo/moves/cpr.js [FIGURE move, Codex, 2026-12-04]:
   Kneeling training compressions, down on each of two beats. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('cpr',{about:'kneel beside a training torso and give steady stacked hand compressions',beats:2,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const d=U.dip(u,2),p=F.stand({toe:0}),ankle=F.footAt(-.14,0,1.1,'ball'),ky=.045,kx=ankle[0]+Math.sqrt(F.BONES.shin**2-(ankle[1]-ky)**2),thigh=Math.sqrt(F.BONES.thigh**2-.05**2),a=.32+.18*d;
      p.root.x=kx-thigh*Math.sin(a);p.root.y=ky+thigh*Math.cos(a);p.spine.lean=.65+.10*d;p.head.nod=.22;p.breath=.1+.025*U.hash(o.seed||0,2502);
      for(const [s,z] of [['L',-1],['R',1]])Object.assign(p['leg'+s],{ik:[ankle[0],ankle[1],z*.10],foot:1.1,knee:[kx-p.root.x,ky-p.root.y,z*.05]});
      const r=F.solve(p),x=.25,reach=F.BONES.upper+F.BONES.fore+F.HAND-.0001,y=r.armL.sh[1]-Math.sqrt(reach**2-(x-r.armL.sh[0])**2-.09**2),grips={L:[x,y,0],R:[x,y,0]};
      for(const s of ['L','R']){const at=grips[s],h=[-1,-.1,s==='R'?1:-1],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'open',fingers:[1,0,0]});}
      p.props=[{piece:"objExerciseMat",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[x,.015,-.07],size:[.35,.03,.70],col:'#2a92ab',top:'#44b8c8'}}}},
        {piece:"objTrainingManikin",at:"handR",o:{component:"torso",geometry:{"torso":{type:'box',at:[x,(y+.016)/2,-.035],size:[.22,y-.044,.35],col:'#e59c61',top:'#f6ba7c'}}}},
        {piece:"objTrainingManikin",at:[0,0,0],o:{component:"head",geometry:{"head":{type:'ball',at:[x,.108,-.30],r:.078,col:'#f6ba7c'}}}},
        {piece:"objTrainingManikin",at:"handR",o:{component:"compression-pad",geometry:{"compression-pad":{type:'plate',at:[x+.025,y-.013,0],axis:[0,1,0],r:.054,th:.008,col:'#f4cf98'}}}}];
      p.meta={grips,compression:d};return p;
    }});
})();
