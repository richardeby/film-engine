/* EXPLAIN.stressPaths.draw(ctx,V,{p,t,labels,highlight,progress,alpha})
   highlight:fast|hpa|medulla|cortex. progress:0..1 of an illustrative response
   (default 1). t sends signals along both chains with different visual speeds.
   Left: preganglionic sympathetic ACh -> adrenal medulla -> adrenaline.
   Right: hypothalamic CRH -> anterior pituitary ACTH -> adrenal cortex cortisol.
   Cortisol negative feedback to hypothalamus/pituitary is shown with a T-bar. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function gland(ctx,x,y,part,o) { return window.EXPLAIN.parts.part(ctx, 'adrenal-' + part, 'group', () => {
    window.EXPLAIN.parts.leaf(ctx, 'cortex', 'mark', () => (H.oval(ctx,x,y,71,43,H.hot(o,'cortex')?C.coral:C.blue,H.p(o),H.t(o))));
    window.EXPLAIN.parts.leaf(ctx, 'medulla', 'mark', () => (H.oval(ctx,x,y,34,23,H.hot(o,'medulla')?C.coral:C.tealLt,H.p(o),H.t(o))));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-55,y+54],[x-70,y+75],[x-35,y+90]],C.tealDk,12,H.p(o))));
    if(part==='medulla')window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,y,12,9,C.amber,H.p(o))));
    else window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-46,y-14],[x-22,y-30],[x+25,y-29],[x+48,y-11]],C.amber,6,H.p(o))));
  }); }
  function draw(ctx,V,o={}) {window.EXPLAIN.parts.fragment(ctx,'fast','group',null,()=>{});window.EXPLAIN.parts.fragment(ctx,'hpa','group',null,()=>{});
    if(!H.begin(ctx,V,o))return;
    const progress=F.clamp(H.num(o.progress,1));
    const fast=Object.assign({},o,{p:Math.min(H.p(o),F.clamp(progress*2))});
    const slow=Object.assign({},o,{p:Math.min(H.p(o),F.seg(progress,0.2,1))});
    window.EXPLAIN.parts.part(ctx, "divider", 'axis', () => (H.line(ctx,[[640,134],[640,625]],F.rgba(C.blueLt,0.2),2,H.p(o))));
    window.EXPLAIN.parts.link(ctx, "label-fast-sympathetic", 'label', "fast", () => (H.txt(ctx,'Fast: sympathetic',60,135,o,{color:C.tealLt})));
    window.EXPLAIN.parts.link(ctx, "label-slower-hpa-axis", 'label', "hpa", () => (H.txt(ctx,'Slower: HPA axis',710,135,o,{color:C.blueLt})));
    window.EXPLAIN.parts.fragment(ctx, "fast", 'group', null, () => (o.labels !== false && H.line(ctx,[[60,150],[400,150]],H.hot(o,'fast')?C.coral:C.tealLt,3,H.p(o))));
    window.EXPLAIN.parts.fragment(ctx, "hpa", 'group', null, () => (o.labels !== false && H.line(ctx,[[710,150],[1050,150]],H.hot(o,'hpa')?C.coral:C.blueLt,3,H.p(o))));
    window.EXPLAIN.parts.link(ctx, "label-hypothalamus-brainstem", 'label', "fast", () => (H.content(ctx,'Hypothalamus / brainstem',60,215,o)));
    window.EXPLAIN.parts.link(ctx, "label-hypothalamus", 'label', "hpa", () => (H.content(ctx,'Hypothalamus',710,215,o)));
    window.EXPLAIN.parts.link(ctx, "preganglionic-signal", 'edge', "fast", () => (H.flow(ctx,[[330,238],[330,280]],fast,0,1,C.amber,0.35)));
    window.EXPLAIN.parts.link(ctx, "label-sympathetic-neurons", 'label', "fast", () => (H.content(ctx,'Sympathetic neurons',60,324,o)));
    window.EXPLAIN.parts.link(ctx, "label-spinal-cord-ach-release", 'label', "fast", () => (H.txt(ctx,'Spinal cord; ACh release',60,369,o,{weight:400,color:C.textDim})));
    window.EXPLAIN.parts.link(ctx, "adrenal-signal", 'edge', "fast", () => (H.flow(ctx,[[330,385],[330,423]],fast,0,1,C.amber,0.35)));
    window.EXPLAIN.parts.link(ctx, "crh", 'edge', "hpa", () => (H.flow(ctx,[[930,238],[930,286]],slow,0,1,C.amber,0.12)));
    window.EXPLAIN.parts.link(ctx, "label-crh", 'label', "hpa", () => (H.content(ctx,'CRH',1000,270,o,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, "label-anterior-pituitary", 'label', "hpa", () => (H.content(ctx,'Anterior pituitary',710,330,o)));
    window.EXPLAIN.parts.link(ctx, "acth", 'edge', "hpa", () => (H.flow(ctx,[[930,354],[930,423]],slow,0,1,C.amber,0.12)));
    window.EXPLAIN.parts.link(ctx, "label-acth", 'label', "hpa", () => (H.content(ctx,'ACTH',1000,389,o,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, "adrenal", 'group', "fast", () => (gland(ctx,330,468,'medulla',o))); window.EXPLAIN.parts.link(ctx, "adrenal", 'group', "hpa", () => (gland(ctx,930,468,'cortex',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "fast/adrenal", () => (H.call(ctx,[330,468],60,560,'Adrenal medulla',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "hpa/adrenal", () => (H.call(ctx,[976,454],710,560,'Adrenal cortex',o)));
    window.EXPLAIN.parts.link(ctx, "label-adrenaline-fight-or-flight", 'label', "fast", () => (H.txt(ctx,'Adrenaline: fight or flight',60,613,o,{color:C.amber})));
    window.EXPLAIN.parts.link(ctx, "label-cortisol-energy-availability", 'label', "hpa", () => (H.txt(ctx,'Cortisol: energy availability',710,613,o,{color:C.amber})));
    // Inhibitory feedback is a routed line ending in T-bars, not excitatory arrows.
    window.EXPLAIN.parts.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1020,500],[1215,500],[1215,184],[1060,184]],C.coral,3,H.g(o,1,2),[6,6])));
    window.EXPLAIN.parts.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1060,173],[1060,195]],C.coral,4,H.g(o,1,2))));
    window.EXPLAIN.parts.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1215,306],[1080,306]],C.coral,3,H.g(o,1,2),[6,6])));
    window.EXPLAIN.parts.fragment(ctx, "hpa/feedback", 'edge', "hpa", () => (H.line(ctx,[[1080,295],[1080,317]],C.coral,4,H.g(o,1,2))));
    window.EXPLAIN.parts.leaf(ctx, "label-simplified-timing-not-to-scale-coral-t-bars-cortisol-negative-fe", 'label', () => (H.note(ctx,'Simplified; timing not to scale. Coral T-bars: cortisol negative feedback.',o)));
    H.end(ctx);
  }
  H.register('stressPaths',{draw});
})();
