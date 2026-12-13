/* EXPLAIN.promptingNegative.draw(ctx,V,{p,t,alpha,labels,highlight,avoid:1,...parts}).
   avoid=0..1 fades the unwanted background figures in the schematic target.
   t moves an attention marker along the instruction arrow. Negative fields
   are conditional on tool support; no syntax, hard exclusion or measured
   effect is implied. Parts: request,avoid-list,instruction,target,attention,note. */
(function(){'use strict';
    const E=window.EXPLAIN,K=E.kit,H=E.promptingKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,options){H.draw(ctx,V,options,(o,time)=>{
    
    const avoid=K.number(o.avoid,{fallback:1,min:0,max:1}),left=avoid*H.ease(time,8.15,9.15),right=avoid*H.ease(time,12.15,13.15);
    // All cards, characters and labels are present before the mechanism starts.
    H.heading(ctx,o,'Negative prompts','Describe what to avoid, where the tool supports it');
    H.card(ctx,o,'request',60,180,555,150,1,'Describe the target',['One courier, empty plaza']);
    H.card(ctx,o,'avoid-list',60,365,555,190,1,'Optional exclusions',['Crowds in the background','A preference, not a ban']);
    H.rail(ctx,o,'instruction',[[635,365],[713,365]]);
    H.part(ctx,o,'attention','mark',1,(q,h)=>H.dot(ctx,640,365,6,q,h?C.coral:C.amber));
    H.part(ctx,o,'target','group',1,(q,h)=>{
      H.box(ctx,745,180,475,375,q,C.indigo,h?C.coral:C.blueLt);
      H.part(ctx,o,'plaza','region',q,(r,b)=>H.line(ctx,[[770,500],[1195,500]],r,b?C.coral:C.tealLt));
      H.person(ctx,o,'background-left',820,448,.65*(1-left),q*(left<1?1:0));
      H.person(ctx,o,'background-right',1138,455,.65*(1-right),q*(right<1?1:0));
      H.person(ctx,o,'courier',1030-55*H.ease(time,4.15,5.15),500,1.5,q);
      H.annotation(ctx,o,'caption','Desired result',982,600,q,36,C.textDim,'center');
    });
    H.carrier(ctx,o,'request-flow',[[590,315],[650,315],[650,365],[975,365]],time,1.5,4);
    H.arrival(ctx,o,'request-arrival',[900,240,150,260],time,4);
    [[820,6,8],[1138,10,12]].forEach(([x,start,end])=>{
      H.carrier(ctx,o,'exclusion-flow-'+x,[[590,540],[650,540],[650,350],[x,350]],time,start,end);
      H.arrival(ctx,o,'exclusion-arrival-'+x,[x-40,330,80,125],time,end);
    });
    H.note(ctx,o,'Illustrated intent only. Inspect the actual result.');
  });}
  K.register('promptingNegative',{draw});
})();
