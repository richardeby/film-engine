/* EXPLAIN.electronicsMultimeter.draw(ctx,V,{mode:'voltage'|'current'|'continuity',open:false,p,t,labels,alpha,highlight})
   Fixed 5 V / 1 kohm ideal DC example; continuity uses a separate unpowered wire.
   state(o)->{mode,reading,unit,powered}. Three generic jacks: COM,VΩ,mA.
   Meter loading, burden voltage and lead resistance omitted. Never mains.
   t animates a current marker only in powered circuit modes; no audio is played.
   Continuity threshold/fuses/ranges depend on the actual meter manual. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C;
  function state(o={}){const mode=['voltage','current','continuity'].includes(o.mode)?o.mode:'voltage';return {mode,reading:mode==='voltage'?'5.00':mode==='current'?'5.00':o.open?'OL':'BEEP',unit:mode==='voltage'?'V DC':mode==='current'?'mA DC':'continuity',powered:mode!=='continuity'};}
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=state(o),current=s.mode==='current',continuity=!s.powered;
    H.title(ctx,o,'Using a multimeter',continuity?'Power OFF • discharge safely • isolate the test path':current?'Power OFF to insert IN SERIES; then power on':'Voltage: connect the meter ACROSS the component');
    H.part(ctx,o,'circuit','group',()=>{
      if(continuity){
        H.part(ctx,o,'test-wire','edge',(_,col)=>{H.line(ctx,[[240,320],[380,320]],col(C.tealLt),7);H.line(ctx,[[420,320],[660,320]],col(C.tealLt),7);if(!o.open)H.line(ctx,[[380,320],[420,320]],col(C.tealLt),7);});
        H.annotation(ctx,o,'label',o.open?'Broken wire • open path':'Isolated wire • low resistance',90,230);
        H.text(ctx,o,'warning','No supply connected',90,430,{color:C.amber});
        H.text(ctx,o,'limit','Beep threshold varies by meter.',90,490);
      }else{
        H.part(ctx,o,'source','region',(_,col)=>{H.cell(ctx,120,380,col(C.blueLt));H.text(ctx,o,'positive','+',63,369);H.text(ctx,o,'negative','−',63,418);H.text(ctx,o,'value','5 V',80,547);});
        H.wire(ctx,o,'supply-wire',[[120,315],[120,240],[270,240]],true);
        H.part(ctx,o,'resistor','region',(_,col)=>{H.resistor(ctx,360,240,col(C.tealLt));H.text(ctx,o,'value','1 kΩ',360,185,{align:'center'});});
        H.wire(ctx,o,'load-wire',[[450,240],[500,240]],true);
        if(!current)H.wire(ctx,o,'closed-wire',[[500,240],[660,240]],true);
        H.wire(ctx,o,'return-wire',[[660,240],[660,510],[120,510],[120,445]],true);
        H.annotation(ctx,o,'label',current?'Break the path here':'Both probes span the load',275,365,{color:C.amber});
        if(current)H.part(ctx,o,'gap-marker','edge',()=>{H.line(ctx,[[500,270],[500,293],[660,293],[660,270]],C.amber,3);});
      }
    });
    // Meter comes before leads so all wires visibly terminate at the jack centers.
    H.part(ctx,o,'meter','group',()=>{
      H.part(ctx,o,'case','region',(_,col)=>H.box(ctx,824,183,400,400,col(C.tealDk),30));
      H.part(ctx,o,'display','region',()=>{H.box(ctx,850,213,347,100,C.ink,10);H.text(ctx,o,'reading',s.reading+' '+(continuity?'':s.unit),1023,279,{align:'center',size:44,color:C.amberCore});});
      H.part(ctx,o,'selector','region',()=>{
        H.dot(ctx,1023,399,51,C.ink);const a=continuity?Math.PI*.7:current?-.3:-1.1;
        H.line(ctx,[[1023,399],[1023+38*Math.cos(a),399+38*Math.sin(a)]],C.amber,8);
        H.text(ctx,o,'mode',continuity?'Continuity':current?'DC current':'DC voltage',1023,484,{align:'center'});
      });
      [['com',890,'COM'],['volts',990,'VΩ'],['milliamps',1110,'mA']].forEach(([id,x,label])=>H.part(ctx,o,'jack-'+id,'node',()=>{
        H.dot(ctx,x,548,14,C.ink);H.text(ctx,o,'label',label,x,532,{align:'center'});
      }));
    });
    H.part(ctx,o,'black-lead','edge',()=>{
      const y=continuity?320:240;
      H.line(ctx,[[890,548],[790,590],[710,590],[710,y],[660,y]],C.blueLt,6);H.dot(ctx,660,y,8,C.blueLt);
    });
    H.part(ctx,o,'red-lead','edge',()=>{
      const target=current?[500,240]:continuity?[240,320]:[240,240];
      const pts=current?[[1110,548],[1160,612],[750,612],[750,160],[500,160],target]:[[990,548],[990,612],[40,612],[40,target[1]],target];
      H.line(ctx,pts,C.coral,6);H.dot(ctx,target[0],target[1],8,C.coral);
    });
    H.annotation(ctx,o,'procedure',current?'Use fused input/range; return red lead to VΩ afterward.':continuity?'A beep means low resistance; other faults may remain.':'COM + VΩ jacks • DC volts • use a suitable range.',56,651);
    H.annotation(ctx,o,'note',current?'Never put a current input across a supply.':continuity?'Never use continuity on an energized circuit.':'Low voltage only • read the meter manual before use.',56,699,{color:C.amber});return s;
  });}
  H.register('electronicsMultimeter',{draw,state});
})();
