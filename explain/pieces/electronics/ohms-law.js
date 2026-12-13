/* EXPLAIN.electronicsOhmsLaw.draw(ctx,V,{voltage:5,resistance:1000,p,t,labels,alpha,highlight})
   solve(o)->{voltage,resistance,current,power} or {error}. V:0..12 V; R:100..1e6 ohm.
   Fixed resistor, ideal steady DC. p reveals, t moves conventional-current dots
   on wire only; no physical drift speed or heat simulation. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C;
  function solve(o={}){
    const voltage=o.voltage===undefined?5:o.voltage,resistance=o.resistance===undefined?1000:o.resistance;
    if(!Number.isFinite(voltage)||voltage<0||voltage>12)return {error:'Voltage must be 0 to 12 V.'};
    if(!Number.isFinite(resistance)||resistance<100||resistance>1e6)return {error:'Resistance must be 100 to 1,000,000 ohms.'};
    return {voltage,resistance,current:voltage/resistance,power:voltage*voltage/resistance};
  }
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const clock=o.t;o.p=1;o.t=16;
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
      // not yet in EXPLAIN.kit: full-size result-slot clipping without false intermediate values.
      const currentReady=F.smooth(F.seg(clock,9.5,10.2));
      ctx.save();if(currentReady<1){ctx.beginPath();ctx.rect(775,352,440*currentReady,48);ctx.clip();}
      H.text(ctx,o,'current',`I ≈ ${Number((s.current*1000).toPrecision(3))} mA`,780,394,{color:C.amber});ctx.restore();
      H.text(ctx,o,'power-formula','P = V × I = I²R',780,458);
      // not yet in EXPLAIN.kit: full-size result-slot clipping after the power calculation.
      const powerReady=F.smooth(F.seg(clock,13.8,14.5));
      ctx.save();if(powerReady<1){ctx.beginPath();ctx.rect(775,474,440*powerReady,48);ctx.clip();}
      H.text(ctx,o,'power',`P ≈ ${Number(s.power.toPrecision(3))} W`,780,516,{color:C.amber});ctx.restore();
      H.annotation(ctx,o,'rating','Check wattage rating.',780,578);
    }) : undefined);
    H.note(ctx,o,'Check resistor power rating and derating; moving dots are illustrative.');
    // The wire dots are retained at their original final positions as quiet
    // circuit marks. Only the shared token moves; fixed V and R never count up.
    EX.motion.mover(ctx,clock,{start:1.2,end:3.2,path:[[185,290],[185,220],[340,220],[430,220]]});
    EX.motion.arrival(ctx,F.seg(clock,3.2,3.8),[385,198,90,44]);
    EX.motion.mover(ctx,clock,{start:3.8,end:7,path:[[430,220],[520,220],[650,220],[650,510],[185,510],[185,420]]});
    if(H.annotationEnabled(o,'calculation')){
      EX.motion.mover(ctx,clock,{start:7.3,end:8.4,path:[[700,280],[730,280],[730,337],[760,337]]});
      EX.motion.arrival(ctx,F.seg(clock,8.4,8.9),[770,301,430,44]);
      EX.motion.mover(ctx,clock,{start:8.9,end:9.5,path:[[710,380],[940,380]],label:`${Number((s.current*1000).toPrecision(3))} mA`});
      EX.motion.arrival(ctx,F.seg(clock,9.5,10.2),[770,355,430,48]);
      EX.motion.mover(ctx,clock,{start:10.5,end:12.4,path:[[1115,394],[1200,394],[1200,458]]});
      EX.motion.arrival(ctx,F.seg(clock,12.4,13),[770,421,440,46]);
      EX.motion.mover(ctx,clock,{start:13,end:13.8,path:[[1090,502],[930,502]],label:`${Number(s.power.toPrecision(3))} W`});
      EX.motion.arrival(ctx,F.seg(clock,13.8,14.5),[770,477,440,48]);
    }
    return s;
  });}
  H.register('electronicsOhmsLaw',{draw,solve});
})();
