/* EXPLAIN.startupLeanLoop.draw(ctx,V,{p,t,alpha,labels,highlight,
   active:'build'|'measure'|'learn',parts,only,except}). Optional active is a
   discrete lesson state. t moves symbolic arrow markers, never observations.
   Parts: build, measure, learn, build-measure, measure-learn, learn-build,
   hypothesis, title, note. Cards own their title/detail labels. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit;
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Build → measure → learn','Test an assumption, gather evidence, then decide.');
    const nodes=[['build',56,205,'Build',['Small experiment'],C.teal],['measure',856,205,'Measure',['Observe behavior'],C.blue],['learn',456,438,'Learn',['Revise the idea'],C.amber]];
    H.arrow(ctx,S,'build-measure',[[420,270],[840,270]]);
    H.arrow(ctx,S,'measure-learn',[[1038,390],[1038,508],[836,508]]);
    H.arrow(ctx,S,'learn-build',[[440,508],[238,508],[238,390]]);
    nodes.forEach((a,i)=>H.part(ctx,S,a[0],'card',(q,h)=>{
      H.panel(ctx,a[1],a[2],368,158,a[5],q,Math.max(h,o.active===a[0]?1:0),S.t);
      H.text(ctx,S,'name',a[3],a[1]+24,a[2]+60,q,{size:44});
      H.lines(ctx,S,'detail',a[4],a[1]+24,a[2]+116,q);
    },i,3));
    H.part(ctx,S,'hypothesis','label',q=>{
      H.text(ctx,S,'line-1','What must',640,343,q,{align:'center',color:C.amberCore});
      H.text(ctx,S,'line-2','be true?',640,387,q,{align:'center',color:C.amberCore});
    });
    H.note(ctx,S,['Plan the evidence before building the experiment.','Simplified: learn, then pivot or persevere.']);
  });}H.register('startupLeanLoop',{draw});
})();
