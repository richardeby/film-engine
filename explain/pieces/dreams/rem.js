/* EXPLAIN.dreamsREM.draw(ctx,V,{p,t,alpha,labels,highlight,animate})
   REM features, not a sleep-stage diagnostic. Closed lids on sleeper;
   enlarged eyes are CUTAWAY symbols. t drives schematic eye bursts/breathing.
   Parts: sleeper/{bed,pillow,body,head/closed-eye}, dream/{star-*},
   eyes/{eye-left/pupil,eye-right/pupil,label}, muscle/{trace,label},
   dream-label, rem-label, nrem-note, breathing-note. No pack dependencies. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    H.sleeper(ctx,'sleeper',100,340,450,o);
    H.part(ctx,'dream','group',o,q=>{
      H.box(ctx,120,165,380,143,H.color(o,'dream',C.indigo),q,52);
      H.oval(ctx,165,325,12,12,C.blueLt,q);
      [[210,230,24],[320,205,15],[410,255,20]].forEach((d,i)=>H.part(ctx,'star-'+(i+1),'mark',o,z=>
        H.star(ctx,d[0],d[1]+4*Math.sin(H.time(o)+i),d[2],C.amber,z)));
    });
    H.annotation(ctx,'dream-label','Dreams often vivid',325,575,o,{align:'center'});
    H.text(ctx,'rem-label','REM sleep',325,140,o,{align:'center',size:42});
    H.part(ctx,'eyes','group',o,()=>{
      ['left','right'].forEach((side,i)=>H.part(ctx,'eye-'+side,'region',o,q=>{
        const xx=790+i*225;H.oval(ctx,xx,245,76,52,H.color(o,'eye-'+side,H.color(o,'eyes',C.blueLt)),q);
        H.part(ctx,'pupil','mark',o,z=>{
          const a=F.mod(H.time(o),4),shift=a<1.5?Math.sin(a*12)*20:0;
          H.oval(ctx,xx+shift,245,24,28,H.color(o,'pupil',C.tealDk),z);
        });
      }));
      H.lines(ctx,'label',o.labels === false ? ['Eye movements'] : ['Eye movements','Cutaway; lids stay closed'],905,345,o,{align:'center'});
    });
    H.part(ctx,'muscle','group',o,q=>{
      const pts=Array.from({length:61},(_,i)=>[700+i*6.8,468+Math.sin(i*1.2)*3]);
      H.line(ctx,pts,H.color(o,'muscle',C.tealLt),5,q);
      H.lines(ctx,'label',o.labels === false ? ['Skeletal muscles'] : ['Most skeletal muscles:','low tone'],905,533,o,{align:'center'});
    });
    H.annotation(ctx,'nrem-note','Dreaming also occurs in NREM sleep.',640,639,o,{align:'center'});
    H.annotation(ctx,'breathing-note','Breathing continues. All motion is schematic.',640,688,o,{align:'center',color:C.textDim});
  });}
  K.register('dreamsREM',{draw});
})();
