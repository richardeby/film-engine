/* EXPLAIN.comedyBrainHumour.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   highlight,parts,only,except}). highlight: understanding|appreciation or
   descendants (e.g. appreciation/ventral-striatum). Selected fMRI findings,
   not an anatomical map. Cards separate understanding from appreciation for
   teaching; networks overlap and depend on task. t animates emphasis rings,
   not neural firing or a serial humour pathway. No other pack dependencies. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    H.heading(ctx,s,'The brain and humour: selected findings','Functional schematic; no single humour centre.');
    H.part(ctx,s,'understanding','card',a=>{
      H.box(ctx,a,56,151,568,396);
      H.text(ctx,a,'name','Understanding jokes',340,207,{size:40,align:'center',weight:600});
      H.part(ctx,a,'association','edge',b=>H.line(ctx,b,'link',[[245,333],[435,333]],C.blueLt,5,[9,9]));
      [['frontal',232,'Frontal'],['temporal',448,'Temporal']].forEach(([id,x,label])=>H.part(ctx,a,id,'node',b=>{
        H.dot(ctx,b,'symbol',x,329,52,C.teal);
        H.text(ctx,b,'name',label,x,423,{size:36,align:'center'});
      }));
      H.annotation(ctx,a,'role','Meaning & reinterpretation',340,504,{size:36,align:'center',color:C.textDim});
    });
    H.part(ctx,s,'appreciation','card',a=>{
      H.box(ctx,a,656,151,568,396,C.blue);
      H.text(ctx,a,'name','Feeling amused',940,207,{size:40,align:'center',weight:600});
      H.part(ctx,a,'ventral-striatum','node',b=>{
        H.dot(ctx,b,'symbol',940,329,62,C.blue);
        H.part(ctx,b,'emphasis','mark',d=>H.paint(ctx,d,()=>{
          ctx.strokeStyle=F.rgba(H.color(d,C.blueLt),.5);ctx.lineWidth=3;
          ctx.beginPath();ctx.arc(940,329,75+2*Math.sin(s.t*1.6),0,F.TAU);ctx.stroke();
        }));
        H.text(ctx,b,'name','Ventral striatum',940,423,{size:36,align:'center'});
      });
      H.annotation(ctx,a,'role','Reward-related activity',940,504,{size:36,align:'center',color:C.textDim});
    });
    H.annotation(ctx,s,'evidence','fMRI associations depend on the task.',640,606,{size:40,align:'center',color:C.textDim});
  });}
  H.register('comedyBrainHumour',draw);
})();
