/* EXPLAIN.promptingNegative.draw(ctx,V,{p,t,alpha,labels,highlight,avoid:1,...parts}).
   avoid=0..1 fades the unwanted background figures in the schematic target.
   t moves an attention marker along the instruction arrow. Negative fields
   are conditional on tool support; no syntax, hard exclusion or measured
   effect is implied. Parts: request,avoid-list,instruction,target,attention,note. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    const avoid=H.unit(o.avoid,1);
    H.heading(ctx,o,'Negative prompts','Describe what to avoid, where the tool supports it');
    H.card(ctx,o,'request',60,180,555,150,o.p,'Describe the target',['One courier, empty plaza']);
    H.card(ctx,o,'avoid-list',60,365,555,190,o.p,'Optional exclusions',['Crowds in the background','A preference, not a ban']);
    H.edge(ctx,o,'instruction',[[635,365],[713,365]],o.p);
    H.part(ctx,o,'attention','mark',o.p,(q,h)=>H.dot(ctx,640+64*F.mod(o.t/3,1),365,6,q,h?C.coral:C.amber));
    H.part(ctx,o,'target','group',o.p,(q,h)=>{
      H.box(ctx,745,180,475,375,q,C.indigo,h?C.coral:C.blueLt);
      H.part(ctx,o,'plaza','region',q,(r,b)=>H.line(ctx,[[770,500],[1195,500]],r,b?C.coral:C.tealLt));
      H.person(ctx,o,'background-left',820,448,.65,q*(1-avoid));
      H.person(ctx,o,'background-right',1138,455,.65,q*(1-avoid));
      H.person(ctx,o,'courier',975,500,1.5,q);
      H.annotation(ctx,o,'caption','Desired result',982,600,q,36,C.textDim,'center');
    });
    H.note(ctx,o,'Illustrated intent only. Inspect the actual result.');
  });}
  H.register('promptingNegative',draw);
})();
