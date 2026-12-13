/* EXPLAIN.cerebellum.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:'cerebellum'. Lateral position plus enlarged folia detail.
   Roles are selected contributions, not functions exclusive to this region. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    H.brain(ctx,o,{ox:90,oy:210,s:440});
    P.leaf(ctx, 'cerebellum', 'mark', () => (H.oval(ctx,446,500,73,49,K.hot(o.highlight,{id:'cerebellum'})?C.coral:C.blue,H.g(o),o.t)));
    H.line(ctx,[[492,473],[665,325]],C.blueLt,2,H.p(o),[7,7]);
K.scope(ctx,{id:"detail",kind:'region'},()=>{
    H.oval(ctx,865,350,205,133,C.blue,H.g(o,1,3),o.t);
    ctx.save(); ctx.beginPath(); ctx.ellipse(865,350,203,131,0,0,F.TAU); ctx.clip();
    for(let i=0;i<11;i++) {K.scope(ctx,{id:'folium-' + (i + 1),kind:'region'},()=>{

      const y=235+i*23;
      H.line(ctx,F.sample([[655,y+24],[850,y],[1074,y+23]]),C.tealDk,5,H.g(o,i,11));
      H.line(ctx,F.sample([[655,y+19],[850,y-5],[1074,y+18]]),F.rgba(C.blueLt,0.3),2,H.g(o,i,11));
    
});
}
    ctx.restore();

});
    P.link(ctx, "label", 'label', "cerebellum", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:446,y:500,lx:70,ly:595,text:'Cerebellum',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "detail", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:960,y:326,lx:1200,ly:180,text:'Folia: fine folds',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.leaf(ctx, "label-coordination-and-balance", 'label', () => (H.txt(ctx,'Coordination and balance',665,555,o)));
    P.leaf(ctx, "label-error-based-motor-learning", 'label', () => (H.txt(ctx,'Error-based motor learning',665,602,o)));
    P.leaf(ctx, "label-selected-roles-lateral-view-and-enlarged-detail-not-to-scale", 'label', () => (H.note(ctx,'Selected roles; lateral view and enlarged detail, not to scale.',o)));
    });
  }
  K.register('cerebellum',{draw});
})();
