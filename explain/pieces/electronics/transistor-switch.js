/* EXPLAIN.electronicsTransistorSwitch.draw(ctx,V,{on,p,t,labels,alpha,highlight})
   NPN low-side switch, 5 V / 1 kohm resistive load, 3.3 V control / 4.7 kohm
   base resistor. on:boolean overrides a 6 s OFF/ON illustration (3 s each).
   state(o): assumed VBE=.7 V, VCE(sat)=.2 V; saturation is an explicit model
   assumption, not a guarantee for arbitrary transistors. No inductive loads. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C,K=EX.kit;
  function state(o={}){const on=typeof o.on==='boolean'?o.on:F.mod(K.num(o.t),6)>=3;return {on,baseCurrent:on?(3.3-.7)/4700:0,collectorCurrent:on?(5-.2)/1000:0};}
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=state(o);H.title(ctx,o,'A transistor as a switch','NPN low-side switch • resistive load • assumed saturation');
    H.part(ctx,o,'circuit','group',()=>{
      H.part(ctx,o,'supply','node',()=>{H.dot(ctx,600,160,7,C.amber);H.text(ctx,o,'value','+5 V',670,176);});
      H.part(ctx,o,'load','region',(_,col)=>{ctx.save();ctx.translate(600,250);ctx.rotate(Math.PI/2);H.resistor(ctx,0,0,col(C.tealLt));ctx.restore();H.text(ctx,o,'value','1 kΩ',675,250);});
      H.wire(ctx,o,'collector-wire',[[600,340],[600,355]],s.on);
      H.part(ctx,o,'transistor','group',()=>{
        H.part(ctx,o,'base','edge',(_,col)=>{H.line(ctx,[[530,365],[530,445]],col(C.tealLt),6);H.line(ctx,[[480,405],[530,405]],col(C.tealLt));H.text(ctx,o,'label','B',495,365);});
        H.part(ctx,o,'collector','edge',(_,col)=>{H.line(ctx,[[530,384],[600,355]],col(C.tealLt));H.text(ctx,o,'label','C',637,365);});
        H.part(ctx,o,'emitter','edge',(_,col)=>{H.line(ctx,[[530,426],[600,465]],col(C.tealLt));H.arrow(ctx,[[554,440],[589,459]],col(C.tealLt));H.text(ctx,o,'label','E',637,478);});
        H.text(ctx,o,'name','NPN',690,415,{color:C.amber});
      });
      H.part(ctx,o,'base-resistor','region',(_,col)=>{H.resistor(ctx,390,405,col(C.tealLt));H.text(ctx,o,'value','4.7 kΩ',390,476,{align:'center'});});
      H.wire(ctx,o,'input-wire',[[160,405],[300,405]],s.on);
      H.part(ctx,o,'control','node',()=>{H.dot(ctx,160,405,7,C.blueLt);H.text(ctx,o,'value',s.on?'3.3 V':'0 V',130,355);H.text(ctx,o,'label','Control',110,476);});
      H.wire(ctx,o,'return-wire',[[600,465],[600,535],[160,535]],s.on);
      H.part(ctx,o,'ground','region',()=>{H.ground(ctx,600,535);H.text(ctx,o,'label','Shared 0 V reference',160,610);});
    });
    H.part(ctx,o,'state','card',(_,col)=>{
      H.box(ctx,840,165,384,455,col(C.indigo));
      H.text(ctx,o,'heading',s.on?'ON':'OFF',875,230,{size:48,color:C.amber});
      const rows=s.on?['Base drive flows.','Assume saturation:','VCE ≈ 0.2 V','Load I ≈ 4.8 mA','Base I ≈ 0.55 mA']:['No base drive.','Ideal load I = 0.','Leakage omitted.','Collector rises','toward +5 V.'];
      rows.forEach((line,i)=>(H.annotationEnabled(o, 'state/line-'+i) ? H.text(ctx,o,'line-'+i,line,875,295+i*56) : undefined));
    });
    H.note(ctx,o,'Check pinout, drive and ratings in the datasheet • inductive loads need protection.');return s;
  });}
  H.register('electronicsTransistorSwitch',{draw,state});
})();
