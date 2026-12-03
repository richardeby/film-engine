/* EXPLAIN.comedyCallbacks.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   recall:0..1,highlight,parts,only,except}). recall defaults to seg(t,1.2,2.4).
   highlight: earlier|intervening|later|recognition. Earlier/later tokens own
   biscuit/crumb children. The repeated motif is an invented craft example,
   not a memory circuit, mandatory repetition interval, or guaranteed laugh.
   t moves a reading cue across the recognition link after recall begins. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function biscuit(ctx,s){
    H.token(ctx,s,'biscuit',s.cx,365,'circle',44,C.amber);
    [[-16,-12],[16,-10],[0,16]].forEach(([dx,dy],i)=>H.dot(ctx,s,'crumb-'+(i+1),s.cx+dx,365+dy,5,C.ink));
  }
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    const recall=H.unit(s.recall,F.seg(s.t,1.2,2.4));
    H.heading(ctx,s,'Callbacks: an earlier idea returns','A craft example; no fixed delay or guaranteed laugh.');
    [['earlier',56,'Earlier','Plan B:\na biscuit.',1],['later',884,'Later','Still using\nPlan B.',recall]].forEach(([id,x,label,line,r])=>{
      H.part(ctx,{...s,p:s.p*r},id,'card',a=>{
        H.box(ctx,a,x,220,340,350);H.text(ctx,a,'name',label,x+170,280,{size:40,align:'center',weight:600});
        H.part(ctx,a,'motif','group',b=>biscuit(ctx,{...b,cx:x+170}));
        H.text(ctx,a,'line',line,x+170,469,{size:38,align:'center'});
      });
    });
    H.part(ctx,s,'intervening','card',a=>{
      H.box(ctx,a,490,295,300,207,C.blue);
      H.text(ctx,a,'name','New\nsituation',640,377,{size:40,align:'center'});
      H.line(ctx,a,'ellipsis',[[580,452],[700,452]],C.blueLt,4,[2,18]);
    });
    H.part(ctx,{...s,p:s.p*recall},'recognition','group',a=>{
      const path=[[226,210],[226,150],[1054,150],[1054,210]];
      H.arrow(ctx,a,'link',path,C.amber);
      H.annotation(ctx,a,'label','Recognize the earlier idea',640,128,{size:36,align:'center',color:C.amber});
      H.marker(ctx,a,'reading-marker',path,F.mod(s.t*.18,1));
    });
    H.part(ctx,s,'time','axis',a=>{
      H.arrow(ctx,a,'arrow',[[100,590],[1180,590]],C.blueLt);
      H.text(ctx,a,'label','Time →',1100,632,{size:36,align:'center',color:C.textDim});
    });
  });}
  H.register('comedyCallbacks',draw);
})();
