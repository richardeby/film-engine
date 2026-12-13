/* EXPLAIN.stressPaths.draw(ctx,V,{p,t,labels,highlight,progress,alpha})
   highlight:fast|hpa|medulla|cortex. progress:0..1 of an illustrative response
   (default 1). t sends signals along both chains with different visual speeds.
   Left: preganglionic sympathetic ACh -> adrenal medulla -> adrenaline.
   Right: hypothalamic CRH -> anterior pituitary ACTH -> adrenal cortex cortisol.
   Cortisol negative feedback to hypothalamus/pituitary is shown with a T-bar. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function gland(ctx,x,y,part,o) { return P.part(ctx, 'adrenal-' + part, 'group', () => {
    H.oval(ctx,x,y,71,43,K.hot(o.highlight,{id:'cortex'})?C.coral:C.blue,H.p(o),K.number(o.t));
    H.oval(ctx,x,y,34,23,K.hot(o.highlight,{id:'medulla'})?C.coral:C.tealLt,H.p(o),K.number(o.t));
    H.line(ctx,[[x-55,y+54],[x-70,y+75],[x-35,y+90]],C.tealDk,12,H.p(o));
    if(part==='medulla')H.oval(ctx,x,y,12,9,C.amber,H.p(o));
    else H.line(ctx,[[x-46,y-14],[x-22,y-30],[x+25,y-29],[x+48,y-11]],C.amber,6,H.p(o));
  }); }
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});P.fragment(ctx,'fast','group',null,()=>{});P.fragment(ctx,'hpa','group',null,()=>{});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const progress=F.clamp(H.num(o.progress,1));
    const fast=Object.assign({},o,{p:Math.min(H.p(o),F.clamp(progress*2))});
    const slow=Object.assign({},o,{p:Math.min(H.p(o),F.seg(progress,0.2,1))});
    P.part(ctx, "divider", 'axis', () => (H.line(ctx,[[640,134],[640,625]],F.rgba(C.blueLt,0.2),2,H.p(o))));
    P.link(ctx, "label-fast-sympathetic", 'label', "fast", () => (H.txt(ctx,'Fast: sympathetic',60,135,o,{color:C.tealLt})));
    P.link(ctx, "label-slower-hpa-axis", 'label', "hpa", () => (H.txt(ctx,'Slower: HPA axis',710,135,o,{color:C.blueLt})));
    P.fragment(ctx, "fast", 'group', null, () => (o.labels !== false && H.line(ctx,[[60,150],[400,150]],K.hot(o.highlight,{id:'fast'})?C.coral:C.tealLt,3,H.p(o))));
    P.fragment(ctx, "hpa", 'group', null, () => (o.labels !== false && H.line(ctx,[[710,150],[1050,150]],K.hot(o.highlight,{id:'hpa'})?C.coral:C.blueLt,3,H.p(o))));
    P.link(ctx, "label-hypothalamus-brainstem", 'label', "fast", () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'Hypothalamus / brainstem',x:60,y:215,p:H.g(o)}))));
    P.link(ctx, "label-hypothalamus", 'label', "hpa", () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'Hypothalamus',x:710,y:215,p:H.g(o)}))));
    P.link(ctx, "preganglionic-signal", 'edge', "fast", () => (H.flow(ctx,[[330,238],[330,280]],fast,0,1,C.amber,0.35)));
    P.link(ctx, "label-sympathetic-neurons", 'label', "fast", () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'Sympathetic neurons',x:60,y:324,p:H.g(o)}))));
    P.link(ctx, "label-spinal-cord-ach-release", 'label', "fast", () => (H.txt(ctx,'Spinal cord; ACh release',60,369,o,{weight:400,color:C.textDim})));
    P.link(ctx, "adrenal-signal", 'edge', "fast", () => (H.flow(ctx,[[330,385],[330,423]],fast,0,1,C.amber,0.35)));
    P.link(ctx, "crh", 'edge', "hpa", () => (H.flow(ctx,[[930,238],[930,286]],slow,0,1,C.amber,0.12)));
    P.link(ctx, "label-crh", 'label', "hpa", () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'CRH',x:1000,y:270,p:H.g(o),color:C.amber}))));
    P.link(ctx, "label-anterior-pituitary", 'label', "hpa", () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'Anterior pituitary',x:710,y:330,p:H.g(o)}))));
    P.link(ctx, "acth", 'edge', "hpa", () => (H.flow(ctx,[[930,354],[930,423]],slow,0,1,C.amber,0.12)));
    P.link(ctx, "label-acth", 'label', "hpa", () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'ACTH',x:1000,y:389,p:H.g(o),color:C.amber}))));
    P.link(ctx, "adrenal", 'group', "fast", () => (gland(ctx,330,468,'medulla',o))); P.link(ctx, "adrenal", 'group', "hpa", () => (gland(ctx,930,468,'cortex',o)));
    P.link(ctx, "label", 'label', "fast/adrenal", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:330,y:468,lx:60,ly:560,text:'Adrenal medulla',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "hpa/adrenal", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:976,y:454,lx:710,ly:560,text:'Adrenal cortex',p:H.g(o),t:o.t,labels:o.labels}))));
    P.link(ctx, "label-adrenaline-fight-or-flight", 'label', "fast", () => (H.txt(ctx,'Adrenaline: fight or flight',60,613,o,{color:C.amber})));
    P.link(ctx, "label-cortisol-energy-availability", 'label', "hpa", () => (H.txt(ctx,'Cortisol: energy availability',710,613,o,{color:C.amber})));
    // Inhibitory feedback is a routed line ending in T-bars, not excitatory arrows.
    P.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1020,500],[1215,500],[1215,184],[1060,184]],C.coral,3,H.g(o,1,2),[6,6])));
    P.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1060,173],[1060,195]],C.coral,4,H.g(o,1,2))));
    P.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1215,306],[1080,306]],C.coral,3,H.g(o,1,2),[6,6])));
    P.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1080,295],[1080,317]],C.coral,4,H.g(o,1,2))));
    P.leaf(ctx, "label-simplified-timing-not-to-scale-coral-t-bars-cortisol-negative-fe", 'label', () => (H.note(ctx,'Simplified; timing not to scale. Coral T-bars: cortisol negative feedback.',o)));
    });
  }
  K.register('stressPaths',{draw});
})();
