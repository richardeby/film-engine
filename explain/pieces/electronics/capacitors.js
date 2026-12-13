/* EXPLAIN.electronicsCapacitors.draw(ctx,V,{kind:'electrolytic'|'ceramic',charge:1,p,t,labels,alpha,highlight})
   Fixed examples: 100 uF / 16 V polarized aluminium electrolytic; 100 nF / 50 V
   nonpolar ceramic. charge:0..1 selects V=5*charge, not a time simulation.
   state(o) returns kind,C,voltage,energy (SI). t gently emphasizes stored energy.
   Ratings are illustrative part markings, never an instruction to charge to them. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C,K=EX.kit;
  function state(o={}){const ceramic=o.kind==='ceramic',charge=K.unit(o.charge);const capacitance=ceramic?1e-7:1e-4,voltage=5*charge;return {kind:ceramic?'ceramic':'electrolytic',capacitance,voltage,energy:.5*capacitance*voltage*voltage};}
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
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
      H.text(ctx,o,'energy',`Stored energy: ${H.fmt(s.energy*1000,5)} mJ`,580,539,{color:C.amber});
      H.part(ctx,o,'charge','mark',()=>{if(s.voltage>0)H.dot(ctx,1175,580,7+2*Math.sin(o.t*2),C.amber);});
    }) : undefined);
    H.note(ctx,o,'Charge can remain after power off • never short terminals to discharge.');return s;
  });}
  H.register('electronicsCapacitors',{draw,state});
})();
