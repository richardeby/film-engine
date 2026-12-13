/* EXPLAIN.spineGrowth.draw(ctx,V,{p,t,labels,highlight,growth,alpha})
   growth:0..1 new candidate spine outgrowth + enlargement (default .7).
   highlight:'new'|'existing'. Schematic structural plasticity, not inevitable
   learning or guaranteed synapse stabilization. Explicit authored state. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const g=F.clamp(H.num(o.growth,0.7));
    const shaft=F.sample([[125,465],[400,480],[710,460],[1130,475]]);
K.scope(ctx,{id:"dendritic-shaft",kind:'region'},()=>{
    H.line(ctx,shaft,C.teal,60,H.g(o));
    H.line(ctx,shaft.map(pt=>[pt[0],pt[1]-14]),F.rgba(C.tealLt,0.4),8,H.g(o));

});
    const spines=[{x:280,y:390,r:23,id:'existing'},{x:490,y:360,r:29,id:'existing'},
      {x:770,y:460-g*127,r:3+g*30,id:'new'},{x:1010,y:385,r:25,id:'existing'}];
    spines.forEach((d,i)=>{ return P.part(ctx, d.id + '-' + (i + 1), 'region', () => {
      const q=H.g(o,i,4), col=K.hot(o.highlight,{id:d.id})?C.coral:C.tealLt;
      H.line(ctx,[[d.x,466],[d.x+7,d.y+18],[d.x,d.y]],col,d.id==='new'?5+g*8:13,q);
      H.oval(ctx,d.x,d.y,d.r,d.r*0.74,col,q,o.t);
      if(d.id==='existing'||g>0.75) {
        H.oval(ctx,d.x,d.y-51,d.r+9,19,C.blue,q,o.t);
        H.line(ctx,[[d.x-9,d.y-27],[d.x+9,d.y-27]],C.blueLt,3,q);
      }
    }); });
    P.link(ctx, "label", 'label', "existing-1", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:280,y:390,lx:60,ly:235,text:'Existing spine',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "new-3", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:770,y:460-g*127,lx:1210,ly:235,text:'Growing spine',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.link(ctx, "label", 'label', "existing-2", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:490,y:308,lx:60,ly:135,text:'Axon bouton',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "dendritic-shaft", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:625,y:473,lx:60,ly:593,text:'Dendritic shaft',p:H.g(o),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "label-some-new-spines-stabilize", 'label', () => (H.txt(ctx,'Some new spines stabilize',715,588,o)));
    P.leaf(ctx, "label-structural-plasticity-simplified-many-new-spines-also-retract", 'label', () => (H.note(ctx,'Structural plasticity, simplified; many new spines also retract.',o)));
    });
  }
  K.register('spineGrowth',{draw});
})();
