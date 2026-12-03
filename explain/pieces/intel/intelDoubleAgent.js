/* EXPLAIN.intelDoubleAgent.draw(ctx,V,{p,t,labels,highlight,left,right,agent,title})
   Short label strings; highlight 'left'|'right'. Arrows point from agent to recipients.
   Simplified historical reporting model, not a recruitment or deception procedure. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelDoubleAgent',(ctx,o)=>{
    H.heading(ctx,o,'Double agent: two lines of reporting','One side may be unaware of the agent’s relationship with the other');
    [[220,C.blueLt,'left'],[640,C.tealLt,'agent'],[1060,C.blueLt,'right']].forEach(([x,color,id],i)=>
      window.EXPLAIN.parts.part(ctx,String(id),'group',()=> (H.item(ctx,x,386,window.EXPLAIN.parts.progress(H.part(o,i,3)),()=>{
        H.circle(ctx,0,0,id==='agent'?91:80,C.ink);
        H.icon(ctx,id==='agent'?'person':'document',0,0,116,H.on(o,id)?C.coral:color,o.t);
      }))));
    H.flow(ctx,[[540,360],[395,283],[315,330]],o.p,o.t,H.on(o,'left'),C.amber);
    H.flow(ctx,[[740,360],[885,283],[965,330]],o.p,o.t+1,H.on(o,'right'),C.coral);
    H.nameCall(ctx,o,o.left||'Service A',220,305,65,230,o.p,'right',C.blueLt);
    H.nameCall(ctx,o,o.right||'Service B',1060,305,1215,230,o.p,'left',C.blueLt);
    {
      window.EXPLAIN.parts.fragment(ctx,String('agent'),'region',null,()=> (H.text(ctx,o.agent||'Double agent',640,536,o.p,{align:'center'})));
      if(o.labels) window.EXPLAIN.parts.fragment(ctx,String('caption'),'region',null,()=> (H.text(ctx,'Reports',400,264,o.p,{align:'center',color:C.amber})));
      if(o.labels) window.EXPLAIN.parts.fragment(ctx,String('caption'),'region',null,()=> (H.text(ctx,'Reports',880,264,o.p,{align:'center',color:C.coral})));
    }
    H.note(ctx,o,'Simplified: control, loyalty and the truth of reports vary by case.');
  });
})();
