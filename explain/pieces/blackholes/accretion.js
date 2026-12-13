/* EXPLAIN.blackholesAccretion.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   jets:true,parts,only,except}). Schematic active galactic nucleus / quasar engine.
   Parts disk/{gas,orbiting-gas,caption}, hole/{horizon,caption},
   jets/{upper,lower,plasma,caption}, quasar, model-note.
   t moves orbiting gas and outward jet markers; arbitrary display speeds.
   No ray tracing, magnetic-field calculation, ISCO or emission spectrum. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>{
    K.heading(ctx,s,'Accretion powers an active nucleus','Quasar: a very luminous active galactic nucleus');
    K.group(ctx,s,'disk',a=>{
      K.part(ctx,a,'gas','region',(q,h)=>{for(let i=0;i<7;i++){const r=95+i*22;K.ellipse(ctx,580,375,r,r*.28,null,F.rgba(h?C.coral:C.amber,.75-i*.055),15);}});
      K.part(ctx,a,'orbiting-gas','mark',(q,h)=>{for(let i=0;i<16;i++){const r=110+(i%4)*32,ang=i*2.4+s.t*.4*(110/r)**1.5;
        K.ellipse(ctx,580+r*Math.cos(ang),375+r*.28*Math.sin(ang),4,4,h?C.coral:C.amberCore);}});
      K.text(ctx,a,'caption','Accretion disk',70,484,{color:C.amber});K.text(ctx,a,'heat','Hot orbiting gas',70,529,{color:C.textDim});
      K.part(ctx,a,'leader','edge',(q,h)=>K.line(ctx,[[315,470],[390,415]],h?C.coral:C.amber,3,q));
    });
    K.group(ctx,s,'hole',a=>{K.part(ctx,a,'horizon','region',(q,h)=>K.ellipse(ctx,580,375,49,49,C.ink,h?C.coral:C.tealLt,3));
      K.text(ctx,a,'caption','Black hole',928,464);K.part(ctx,a,'leader','edge',(q,h)=>K.line(ctx,[[925,440],[630,387]],h?C.coral:C.tealLt,3,q));});
    K.group(ctx,s,'jets',a=>{
      ['upper','lower'].forEach((id,i)=>K.part(ctx,a,id,'region',(q,h)=>{if(s.jets===false)return;const sign=i?1:-1;
        K.polygon(ctx,[[565,375+sign*70],[595,375+sign*70],[621,375+sign*205],[539,375+sign*205]],F.rgba(h?C.coral:C.blue,.3),h?C.coral:C.blueLt); }));
      K.part(ctx,a,'plasma','mark',(q,h)=>{if(s.jets===false)return;for(const sign of [-1,1])for(let j=0;j<4;j++){const u=F.mod(s.t*.26+j/4,1);K.ellipse(ctx,580,375+sign*(78+u*120),5,10,h?C.coral:C.amberCore);}});
      if(s.jets!==false){K.text(ctx,a,'caption','Relativistic jets',850,211,{color:C.blueLt});K.text(ctx,a,'origin','Launched outside',850,258,{color:C.textDim});K.text(ctx,a,'outside','the event horizon',850,303,{color:C.textDim});
        K.part(ctx,a,'leader','edge',(q,h)=>K.line(ctx,[[825,220],[625,220]],h?C.coral:C.blueLt,3,q));}
    });
    K.text(ctx,s,'quasar',s.jets===false?'A bright disk can shine without strong jets.':'Only some accreting black holes launch strong jets.',56,628);
    K.note(ctx,s,'MODEL · jets launch outside; no escape from inside.');
  });}R.register('blackholesAccretion',{draw});
})();
