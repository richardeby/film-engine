/* EXPLAIN.electronicsLED.draw(ctx,V,{supply:5,forwardVoltage:2,targetMA:10,resistance:330,p,t,labels,alpha,highlight})
   solve(o)->{supply,forwardVoltage,targetMA,resistance,idealR,current,power} or {error}.
   Supply 1..12 V; 0<Vf<supply; target 1..20 mA; R 100..100000 ohm.
   R must be >= calculated target minimum; model current <=20 mA.
   Fixed-drop LED model, illustrative brightness/current motion. Verify datasheet
   current/Vf limits and resistor tolerance/derating; no polarity-by-lead guarantee. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C;
  function solve(o={}){
    const supply=o.supply===undefined?5:o.supply,forwardVoltage=o.forwardVoltage===undefined?2:o.forwardVoltage,targetMA=o.targetMA===undefined?10:o.targetMA,resistance=o.resistance===undefined?330:o.resistance;
    if(![supply,forwardVoltage,targetMA,resistance].every(Number.isFinite)||supply<1||supply>12||forwardVoltage<=0||forwardVoltage>=supply)return {error:'Use 1–12 V supply and a smaller positive LED Vf.'};
    if(targetMA<1||targetMA>20||resistance<100||resistance>100000)return {error:'Use 1–20 mA target and 100–100,000 ohms.'};
    const idealR=(supply-forwardVoltage)/(targetMA/1000),current=(supply-forwardVoltage)/resistance;
    if(resistance<idealR-1e-9||current>.0200000001)return {error:'Choose a resistance at or above the calculated minimum.'};
    return {supply,forwardVoltage,targetMA,resistance,idealR,current,power:current*current*resistance};
  }
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=solve(o);H.title(ctx,o,'An LED needs a current-limiting resistor','Series resistor • fixed forward-voltage approximation');
    if(s.error){H.notice(ctx,o,s.error);return s;}
    H.part(ctx,o,'circuit','group',()=>{
      H.wire(ctx,o,'positive-wire',[[160,285],[160,220],[280,220]],true);
      H.part(ctx,o,'supply','region',(_,col)=>{H.cell(ctx,160,350,col(C.blueLt));H.text(ctx,o,'positive','+',105,337);H.text(ctx,o,'negative','−',105,391);H.text(ctx,o,'value',H.fmt(s.supply)+' V',95,465);});
      H.part(ctx,o,'resistor','region',(_,col)=>{H.resistor(ctx,370,220,col(C.tealLt));H.text(ctx,o,'value',H.fmt(s.resistance)+' Ω',370,174,{align:'center'});});
      H.wire(ctx,o,'top-wire',[[460,220],[600,220],[600,280]],true);
      H.part(ctx,o,'led','group',()=>{
        H.part(ctx,o,'symbol','region',(_,col)=>{ctx.save();ctx.translate(600,370);ctx.rotate(Math.PI/2);H.diode(ctx,0,0,col(C.tealLt),true);ctx.restore();});
        H.part(ctx,o,'light','mark',()=>F.glow(ctx,600,370,48,C.amber,.15+.025*Math.sin(o.t*2)));
        H.text(ctx,o,'anode','A',535,318);H.text(ctx,o,'cathode','K',535,433);
        H.text(ctx,o,'value',H.fmt(s.forwardVoltage)+' V LED',425,540);
      });
      H.wire(ctx,o,'return-wire',[[600,460],[600,490],[160,490],[160,415]],true);
    });
    (H.annotationEnabled(o, "calculation") ? H.part(ctx,o,'calculation','card',(_,col)=>{
      H.box(ctx,735,157,489,470,col(C.indigo));
      const rows=[`Target: ${H.fmt(s.targetMA)} mA`,`R = (Vs − Vf) / I`,`R ≈ (${H.fmt(s.supply)} − ${H.fmt(s.forwardVoltage)}) / ${H.fmt(s.targetMA/1000,3)}`,`R(min) ≈ ${H.fmt(s.idealR)} Ω`,`Actual I ≈ ${H.fmt(s.current*1000,2)} mA`,`Resistor P ≈ ${H.fmt(s.power,4)} W`];
      rows.forEach((v,i)=>H.text(ctx,o,'line-'+i,v,765,217+i*58,{color:i>3?C.amber:C.text}));
      H.annotation(ctx,o,'rating','Check part ratings.',765,593);
    }) : undefined);
    H.note(ctx,o,'Verify LED polarity from its datasheet • never connect an LED directly to a supply.');return s;
  });}
  H.register('electronicsLED',{draw,solve});
})();
