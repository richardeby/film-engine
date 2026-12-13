/* EXPLAIN.electronicsCapacitors.draw(ctx,V,{kind:'electrolytic'|'ceramic',charge:1,p,t,labels,alpha,highlight})
   Fixed examples: 100 uF / 16 V polarized aluminium electrolytic; 100 nF / 50 V
   nonpolar ceramic. charge:0..1 selects V=5*charge, not a time simulation.
   state(o) returns kind,C,voltage,energy (SI). t gently emphasizes stored energy.
   Ratings are illustrative part markings, never an instruction to charge to them. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C,K=EX.kit;
  function state(o={}){const ceramic=o.kind==='ceramic',charge=K.unit(o.charge);const capacitance=ceramic?1e-7:1e-4,voltage=5*charge;return {kind:ceramic?'ceramic':'electrolytic',capacitance,voltage,energy:.5*capacitance*voltage*voltage};}
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const clock=o.t;o.p=1;o.t=16;
    const s=state(o),ceramic=s.kind==='ceramic';
    H.title(ctx,o,'Capacitors store electrical energy',ceramic?'Ceramic • nonpolar • 100 nF, 50 V rating':'Aluminium electrolytic • polarized • 100 μF, 16 V rating');
    H.part(ctx,o,'capacitor','group',()=>{
      H.part(ctx,o,'leads','edge',()=>{H.line(ctx,[[240,400],[240,540]],C.blueLt,8);H.line(ctx,[[370,400],[370,510]],C.blueLt,8);});
      H.part(ctx,o,'body','region',(_,col)=>{
        if(ceramic)H.dot(ctx,305,320,112,col(C.amber));else H.box(ctx,185,190,240,260,col(C.blue),28);
        H.text(ctx,o,'value',ceramic?'104':'100 μF',285,300,{align:'center',size:40});
        H.text(ctx,o,'rating',ceramic?'100 nF':'16 V',285,358,{align:'center'});
      });
      H.part(ctx,o,'polarity','mark',()=>{
        if(!ceramic){H.box(ctx,368,205,40,230,C.blueLt,5);[250,320,390].forEach((y,i)=>H.text(ctx,o,'minus-'+i,'−',388,y,{color:C.ink,align:'center'}));}
        (!ceramic || H.annotationEnabled(o, "polarity-advice") ? H.text(ctx,o,'positive',ceramic?'Either lead':'+',240,590,{align:'center'}) : undefined);
        if(!ceramic)H.text(ctx,o,'negative','−',370,555,{align:'center'});
      });
    });
    (H.annotationEnabled(o, "properties") ? H.part(ctx,o,'properties','card',(_,col)=>{
      H.box(ctx,550,169,674,444,col(C.indigo));
      const rows=ceramic?['104 = 10 × 10⁴ pF = 100 nF','This ceramic is nonpolar.','Check its voltage rating.']:['Stripe marks the negative lead.','Check polarity and ratings.','Trimmed lead length can mislead.'];
      rows.forEach((s,i)=>(ceramic&&i===0?H.text:H.annotation)(ctx,o,'property-'+i,s,580,225+i*57));
      H.text(ctx,o,'formula','E = ½CV²',580,421,{size:42});
      H.text(ctx,o,'voltage',`Example voltage: ${H.fmt(s.voltage)} V`,580,480);
      // not yet in EXPLAIN.kit: full-size result-slot clipping at the fixed selected voltage.
      const ready=F.smooth(F.seg(clock,13.6,14.5));
      ctx.save();if(ready<1){ctx.beginPath();ctx.rect(575,496,625*ready,51);ctx.clip();}
      H.text(ctx,o,'energy',`Stored energy: ${H.fmt(s.energy*1000,5)} mJ`,580,539,{color:C.amber});ctx.restore();
      H.part(ctx,o,'charge','mark',()=>{if(s.voltage>0)H.dot(ctx,1175,580,7+2*Math.sin(o.t*2),C.amber);});
    }) : undefined);
    H.note(ctx,o,'Charge can remain after power off • never short terminals to discharge.');
    // This is the energy calculation at the selected voltage, not a charging
    // curve: capacitance, rating, voltage and polarity remain fixed throughout.
    if(H.annotationEnabled(o,'properties')){
      EX.motion.mover(ctx,clock,{start:1.2,end:4.2,path:[[445,300],[505,300],[505,402],[565,402]]});
      EX.motion.arrival(ctx,F.seg(clock,4.2,4.9),[570,379,285,53]);
      EX.motion.mover(ctx,clock,{start:5.2,end:8,path:[[855,402],[1100,402],[1100,466]]});
      EX.motion.arrival(ctx,F.seg(clock,8,8.7),[570,442,560,49]);
      EX.motion.mover(ctx,clock,{start:9,end:11.6,path:[[1100,466],[1160,466],[1160,580],[1050,580]]});
      EX.motion.mover(ctx,clock,{start:11.6,end:13.6,path:[[1050,580],[800,580],[800,521]],label:H.fmt(s.energy*1000,5)+' mJ'});
      EX.motion.arrival(ctx,F.seg(clock,13.6,14.5),[570,499,625,51]);
    }
    return s;
  });}
  H.register('electronicsCapacitors',{draw,state});
})();
