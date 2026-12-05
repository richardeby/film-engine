/* scenes/musicvideo/moves/sanitize.js [FIGURE move, Codex, 2026-12-04]:
   Pump on beat two, rub palms and backs, interlace suggestion, shake and return. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,p:[.10,.55,.14]},{u:.19,p:[.23,.68,-.06]},{u:.25,p:[.23,.657,-.06]},{u:.32,p:[.22,.68,-.06]},{u:.43,p:[.20,.66,.025]},{u:.74,p:[.20,.66,.025]},{u:.87,p:[.15,.60,.12]},{u:1,p:[.10,.55,.14]}].map(k=>({...k,stop:true}));
  F.define('sanitize',{about:'press a sanitizer pump and carefully rub palms, backs and fingers',beats:4,accent:[.25,.5,.75],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const p=F.stand({dip:.007,toe:0}),rub=U.smooth(U.seg(u,.35,.43))*(1-U.smooth(U.seg(u,.74,.82))),shake=U.pulse(u,.88,.09);
      p.head.nod=.18;p.breath=.3+.02*U.hash(o.seed||0,2511);const r=F.solve(p),grips={};
      const R=[0,1,2].map(i=>U.track(K,u,k=>k.p[i]));R[0]+=.022*Math.sin(U.TAU*12*u)*rub;R[1]+=.012*Math.cos(U.TAU*12*u)*rub+.014*Math.sin(U.TAU*18*u)*shake;
      const L=V.lerp([.25,.60,-.09],[.20,.635,-.012],rub);L[1]-=.01*Math.sin(U.TAU*12*u)*rub;
      // Change which hand is on top for the backs, then bring both palms together.
      const backs=U.smooth(U.seg(u,.56,.62))*(1-U.smooth(U.seg(u,.72,.78)))*rub;
      R[1]-=.028*backs;L[1]+=.028*backs;R[2]-=.03*backs;L[2]+=.02*backs;
      L[1]-=.014*Math.sin(U.TAU*18*u)*shake;
      for(const [s,at] of [['R',R],['L',L]]){const h=[-.7,-.6,s==='R'?1:-1],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'open',fingers:s==='R'?[1,-.15,-.3]:[1,.15,.3]});grips[s]=at;}
      const pump=.023*U.pulse(u,.25,.06);
      p.props=[{piece:'objDispenserStand',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:[.27,.25,-.19],size:[.18,.50,.15],col:'#6853b9',top:'#a18de3'}}}},
        {piece:'objSoapDispenser',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.23,.555,-.15],size:[.065,.11,.065],col:'#20bfa8',top:'#83f0d4'}}}},
        {piece:'objSoapDispenser',at:'handL',o:{component:'pump',geometry:{'pump':{type:'stick',a:[.23,.605,-.15],b:[.23,.68-pump,-.15],r:.009,col:'#d5f7ed'}}}},
        {piece:'objSoapDispenser',at:'handL',o:{component:'pump',geometry:{'pump':{type:'stick',a:[.23,.68-pump,-.16],b:[.23,.68-pump,-.06],r:.012,col:'#d5f7ed'}}}},
        {piece:'objGelDrop',at:'handL',o:{component:'detail',geometry:{'detail':{type:'ball',at:[.25,.619,-.08],r:.00001+.010*U.pulse(u,.27,.045),col:'#9ff8e6'}}}}];p.meta={grips};return p;
    }});
})();
