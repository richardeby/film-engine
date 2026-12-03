/* EXPLAIN.electronicsOhmsLaw.draw(ctx,V,{voltage:5,resistance:1000,p,t,labels,alpha,highlight})
   solve(o)->{voltage,resistance,current,power} or {error}. V:0..12 V; R:100..1e6 ohm.
   Fixed resistor, ideal steady DC. p reveals, t moves conventional-current dots
   on wire only; no physical drift speed or heat simulation. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C;
  function solve(o={}){
    const voltage=o.voltage===undefined?5:o.voltage,resistance=o.resistance===undefined?1000:o.resistance;
    if(!Number.isFinite(voltage)||voltage<0||voltage>12)return {error:'Voltage must be 0 to 12 V.'};
    if(!Number.isFinite(resistance)||resistance<100||resistance>1e6)return {error:'Resistance must be 100 to 1,000,000 ohms.'};
    return {voltage,resistance,current:voltage/resistance,power:voltage*voltage/resistance};
  }
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=solve(o);H.title(ctx,o,"Ohm’s law and power",'Ideal steady DC • a fixed resistor dissipates power as heat');
    if(s.error){H.notice(ctx,o,s.error);return s;}
    H.part(ctx,o,'circuit','group',()=>{
      H.wire(ctx,o,'positive-wire',[[185,290],[185,220],[340,220]],s.current>0);
      H.wire(ctx,o,'return-wire',[[520,220],[650,220],[650,510],[185,510],[185,420]],s.current>0);
      H.part(ctx,o,'supply','region',(_,col)=>{
        H.cell(ctx,185,355,col(C.blueLt));H.text(ctx,o,'positive','+',130,338);H.text(ctx,o,'negative','−',130,385);
        H.text(ctx,o,'value',H.fmt(s.voltage)+' V',80,465);
      });
      H.part(ctx,o,'resistor','region',(_,col)=>{H.resistor(ctx,430,220,col(C.tealLt));H.text(ctx,o,'value',H.fmt(s.resistance)+' Ω',430,175,{align:'center'});});
      H.part(ctx,o,'current','edge',()=>{H.arrow(ctx,[[580,280],[580,365]]);H.text(ctx,o,'label','I',590,330);});
      H.annotation(ctx,o,'caption','Conventional current: + to −',130,585);
    });
    (H.annotationEnabled(o, "calculation") ? H.part(ctx,o,'calculation','card',(_,col)=>{
      H.box(ctx,740,164,484,450,col(C.indigo));
      H.text(ctx,o,'law','V = I × R',780,220,{size:44});
      H.text(ctx,o,'current-formula','I = V / R',780,280);
      H.text(ctx,o,'substitution',`I = ${H.fmt(s.voltage)} / ${H.fmt(s.resistance)} A`,780,337);
      H.text(ctx,o,'current',`I ≈ ${Number((s.current*1000).toPrecision(3))} mA`,780,394,{color:C.amber});
      H.text(ctx,o,'power-formula','P = V × I = I²R',780,458);
      H.text(ctx,o,'power',`P ≈ ${Number(s.power.toPrecision(3))} W`,780,516,{color:C.amber});
      H.annotation(ctx,o,'rating','Check wattage rating.',780,578);
    }) : undefined);
    H.note(ctx,o,'Check resistor power rating and derating; moving dots are illustrative.');return s;
  });}
  H.register('electronicsOhmsLaw',{draw,solve});
})();
