/* EXPLAIN.electronicsDiode.draw(ctx,V,{bias:'forward'|'reverse',p,t,labels,alpha,highlight})
   Fixed current-limited 5 V / 1 kohm silicon-diode example. Model Vf=0.7 V,
   reverse I=0 below breakdown (leakage omitted). Cathode band matches symbol bar.
   state(o)->{forward,current}. t is illustrative conventional-current motion. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C;
  const state=(o={})=>({forward:o.bias!=='reverse',current:o.bias==='reverse'?0:.0043});
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=state(o);H.title(ctx,o,'A diode has direction',s.forward?'Forward bias • anode at the higher potential':'Reverse bias • cathode at the higher potential');
    H.part(ctx,o,'physical-diode','group',()=>{
      H.part(ctx,o,'leads','edge',()=>{H.line(ctx,[[110,230],[240,230]],C.blueLt,8);H.line(ctx,[[480,230],[610,230]],C.blueLt,8);});
      H.part(ctx,o,'body','region',(_,col)=>H.box(ctx,240,190,240,80,col(C.ink),24));
      H.part(ctx,o,'cathode-band','mark',()=>{H.box(ctx,433,192,22,76,C.blueLt,1);H.annotation(ctx,o,'caption','Band = cathode (K)',460,330,{align:'center'});if(o.labels)H.line(ctx,[[444,270],[444,292]],C.blueLt,2);});
      H.text(ctx,o,'anode','Anode (A)',100,330);
    });
    H.part(ctx,o,'circuit','group',()=>{
      // Separate source terminals make the source orientation explicit.
      H.part(ctx,o,'source','region',()=>{
        H.dot(ctx,95,460,7,C.blueLt);H.dot(ctx,610,460,7,C.blueLt);
        H.text(ctx,o,'left',s.forward?'+5 V':'0 V',95,411,{align:'center'});
        H.text(ctx,o,'right',s.forward?'0 V':'+5 V',610,411,{align:'center'});
      });
      H.wire(ctx,o,'input-wire',[[95,460],[150,460]],s.forward);
      H.part(ctx,o,'resistor','region',(_,col)=>{H.resistor(ctx,240,460,col(C.tealLt));H.text(ctx,o,'value','1 kΩ',240,549,{align:'center'});});
      H.wire(ctx,o,'middle-wire',[[330,460],[350,460]],s.forward);
      H.part(ctx,o,'diode','region',(_,col)=>{H.diode(ctx,440,460,col(C.tealLt));H.text(ctx,o,'anode','A',390,525);H.text(ctx,o,'cathode','K',485,525);});
      H.wire(ctx,o,'output-wire',[[530,460],[610,460]],s.forward);
    });
    H.part(ctx,o,'model','card',(_,col)=>{
      H.box(ctx,730,175,494,430,col(C.indigo));
      H.text(ctx,o,'state',s.forward?'FORWARD':'REVERSE',765,236,{size:44,color:C.amber});
      const rows=s.forward?['Assume Vf = 0.7 V.','I = (5 − 0.7) / 1000','I ≈ 4.3 mA','Vf varies with current','and temperature.']:['Idealized I = 0.','Real leakage exists.','Respect the reverse','voltage rating.','Breakdown not shown.'];
      rows.forEach((line,i)=>(H.annotationEnabled(o, 'model/line-'+i) ? H.text(ctx,o,'line-'+i,line,765,300+i*56) : undefined));
    });
    H.note(ctx,o,'Example silicon diode • 0.7 V is an approximation, not a universal threshold.');return s;
  });}
  H.register('electronicsDiode',{draw,state});
})();
