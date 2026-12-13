/* EXPLAIN.audioCompression.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'curve'|'timing', threshold:-18 [-30..-6], ratio:4 [1..12],
   attack:.1 [.02...6], release:.5 [.05..1.2], cursor:seconds}).
   transfer(inputDB,o) is hard-knee static downward compression, no makeup.
   timing(seconds,o): gain reduction in dB approaches its target exponentially.
   Demonstration input rises from threshold-12 to threshold+12 at 1 s and falls
   at 3 s; attack/release are 63.2% time constants, not universal compressor specs.
   Parts: axes, unity, transfer, threshold, ratio-example; or input, reduction,
   attack, release, playhead. t/cursor moves an operating point. No detector model. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,F=window.FLAT,C=F.C;
  function params(o={}){return {threshold:H.clamp(o.threshold,-18,-30,-6),ratio:H.clamp(o.ratio,4,1,12),attack:H.clamp(o.attack,.1,.02,.6),release:H.clamp(o.release,.5,.05,1.2)};}
  function transfer(inputDB,o={}){const q=params(o),x=K.num(inputDB,-48);return x<=q.threshold?x:q.threshold+(x-q.threshold)/q.ratio;}
  function timing(time,o={}){const q=params(o),t=K.num(time),target=12*(1-1/q.ratio),peak=target*(1-Math.exp(-2/q.attack));
    const reduction=t<1?0:t<3?target*(1-Math.exp(-(t-1)/q.attack)):peak*Math.exp(-(t-3)/q.release);
    const input=q.threshold+(t>=1&&t<3?12:-12);return {input,target:t>=1&&t<3?target:0,reduction,output:input-reduction};}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const q=params(o),timed=o.mode==='timing';
    H.title(ctx,o,timed?'Compression takes time':'Compression: threshold and ratio',timed?'Gain reduction approaches a target after the input changes':'Hard knee • steady-state curve • no makeup gain');
    if(!timed){const g=H.plot(150,215,650,340,-48,6,-48,6),x=-48+54*H.phase(o,6);
      H.axes(ctx,o,'axes',g,[[-48,'−48'],[-24,'−24'],[0,'0']],[[-48,'−48'],[-24,'−24'],[0,'0']],'Input (dB, relative)','Output (dB, relative)');
      H.part(ctx,o,'unity','edge',(p,c)=>H.line(ctx,[[g.X(-48),g.Y(-48)],[g.X(6),g.Y(6)]],c,2,p,[7,8]),C.textDim);
      H.part(ctx,o,'transfer','edge',(p,c)=>H.curve(ctx,[[-48,-48],[q.threshold,q.threshold],[6,transfer(6,o)]].map(([a,b])=>[g.X(a),g.Y(b)]),c,p));
      H.part(ctx,o,'threshold','mark',(p,c)=>{H.line(ctx,[[g.X(q.threshold),g.Y(-48)],[g.X(q.threshold),g.Y(q.threshold)]],c,2,p,[6,7]);
        H.label(ctx,o,'name','Threshold',870,240);H.label(ctx,o,'value',H.fmt(q.threshold)+' dB',870,290);},C.coral);
      H.part(ctx,o,'ratio-example','group',()=>{H.label(ctx,o,'ratio',H.fmt(q.ratio)+':1 ratio',870,375,{color:C.amber});
        (H.annotationEnabled(o, "ratio-example/input") ? H.label(ctx,o,'input','12 dB over in',870,440) : undefined);(H.annotationEnabled(o, "ratio-example/output") ? H.label(ctx,o,'output',H.fmt(12/q.ratio)+' dB over out',870,492) : undefined);});
      H.part(ctx,o,'playhead','mark',(p,c)=>H.dot(ctx,g.X(x),g.Y(transfer(x,o)),9,c,p),C.amberCore);
      H.note(ctx,o,'Above threshold only • no makeup gain.');
    }else{
      const g=H.plot(140,310,1030,230,0,5,0,12),time=H.clamp(o.cursor,H.time(o),0,5);
      H.axes(ctx,o,'axes',g,[[0,'0'],[1,'1'],[3,'3'],[5,'5']],[[0,'0'],[6,'6'],[12,'12']],'Time (s)','Gain reduction (dB)');
      H.part(ctx,o,'input','edge',(p,c)=>{H.line(ctx,[[g.X(0),230],[g.X(1),230],[g.X(1),180],[g.X(3),180],[g.X(3),230],[g.X(5),230]],c,4,p);
        (H.annotationEnabled(o, "input-caption") ? H.label(ctx,o,'label','Input: below → above → below threshold',140,156) : undefined);},C.blueLt);
      H.part(ctx,o,'reduction','edge',(p,c)=>H.curve(ctx,H.samples(u=>[g.X(5*u),g.Y(timing(5*u,o).reduction)],600),c,p));
      [['attack',1+q.attack,q.attack],['release',3+q.release,q.release]].forEach(([id,at,v],i)=>H.part(ctx,o,id,'mark',(p,c)=>{
        H.line(ctx,[[g.X(at),310],[g.X(at),540]],c,2,p,[6,7]);H.label(ctx,o,'label',(i?'Release':'Attack')+' τ='+H.fmt(v,2)+' s',540+i*320,267,{color:C.amber});
      },C.amber));
      H.part(ctx,o,'playhead','mark',(p,c)=>H.dot(ctx,g.X(time),g.Y(timing(time,o).reduction),8,c,p),C.amberCore);
      H.note(ctx,o,'τ: 63% of the change • simplified dB-domain response.');
    }
  });}
  K.register('audioCompression',{draw,params,transfer,timing});
})();
