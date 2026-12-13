/* EXPLAIN.brainstem.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:midbrain|pons|medulla. Side schematic: anterior at left.
   anchor(name,V) exposes the three division centres. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const A={midbrain:[610,245],pons:[590,368],medulla:[645,485]};
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    H.line(ctx,[[630,185],[630,300],[645,440],[650,590]],C.tealDk,78,H.g(o));
    P.leaf(ctx, 'midbrain', 'mark', () => (H.oval(ctx,610,245,66,66,K.hot(o.highlight,{id:'midbrain'})?C.coral:C.teal,H.g(o,0,3),o.t)));
    P.leaf(ctx, 'pons', 'mark', () => (H.oval(ctx,590,368,98,72,K.hot(o.highlight,{id:'pons'})?C.coral:C.blue,H.g(o,1,3),o.t)));
    P.leaf(ctx, 'medulla', 'mark', () => (H.oval(ctx,645,485,47,78,K.hot(o.highlight,{id:'medulla'})?C.coral:C.teal,H.g(o,2,3),o.t)));
    for(let i=0;i<7;i++) {K.scope(ctx,{id:"fold",kind:'region'},()=>{
P.link(ctx, "fold", 'edge', "pons", () => (H.line(ctx,[[515,337+i*11],[578,328+i*12],[652,345+i*9]],F.rgba(C.blueLt,0.3),2,H.g(o,i,7))));
});
}
    P.link(ctx, "label", 'label', "midbrain", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.midbrain[0],y:A.midbrain[1],lx:80,ly:210,text:'Midbrain',p:H.g(o),t:o.t,labels:o.labels,sub:'Eye and motor control'}))));
    P.link(ctx, "label", 'label', "pons", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.pons[0],y:A.pons[1],lx:1190,ly:350,text:'Pons',p:H.g(o),t:o.t,labels:o.labels,side:'left',sub:'Relay; arousal'}))));
    P.link(ctx, "label", 'label', "medulla", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:A.medulla[0],y:A.medulla[1],lx:80,ly:530,text:'Medulla',p:H.g(o),t:o.t,labels:o.labels,sub:'Breathing; circulation'}))));
    P.leaf(ctx, "label-spinal-cord", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:650,y:588,lx:1190,ly:575,text:'Spinal cord',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    P.leaf(ctx, "label-enlarged-side-schematic-selected-roles-overlap-across-regions", 'label', () => (H.note(ctx,'Enlarged side schematic; selected roles overlap across regions.',o)));
    });
  }
  K.register('brainstem',{draw,anchor:(name,V)=>H.anchor(A[name]||A.pons,V)});
})();
