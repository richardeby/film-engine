/* EXPLAIN.omega3.draw(ctx,V,o): three-node pathway with a direct source route.
   Common p,t,alpha,labels,highlight,title,subtitle,note; highlight ids:
   'ala','epa','dha','conversion','algae'. nodes: three short token strings;
   sourceLabel,sourceDetail,conversionLabel,directLabel,directDetail override text.
   showConversion/showDirect (default true) permit separate teaching states.
   Dashed conversion arrows are QUALITATIVE; sparks are relationship highlights,
   not molecules, efficiencies, reaction speeds or physiological flow counts. */
(function () {
  'use strict';
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C = F.C;
  function draw(ctx, V, o = {}) {
    const clock=K.number(o.t,{min:0,max:16});
    // Freeze incidental artwork at its original final pose; only the shared mover runs.
    o=K.state({...o,p:1,t:16},{labels:'boolean'});
    const {title='Omega-3: two routes',
      subtitle='ALA is essential; conversion to EPA and DHA is limited.',
      note='Direct source: check the EPA / DHA on the product label.'}=o;
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
      const nodes = Array.isArray(o.nodes) && o.nodes.length === 3 ? o.nodes : ['ALA', 'EPA', 'DHA'];
      const ids = ['ala', 'epa', 'dha'];
      nodes.forEach((s, i) => P.part(ctx, ids[i], 'edge', () => (H.token(ctx, s, 240 + i * 400, 320, 67, K.progress(o.p,H.timing[8][i + 1]), { labels: o.labels, light: K.hot(o.highlight,{id:ids[i]}) }))));
      P.link(ctx, "label", 'label', "ala", () => (K.callout(ctx,{...H.callInk,t:o.t,labels:o.labels,x: 280,y: 268,lx: 350,
      ly: 175,text: o.sourceLabel || 'Flax, chia, walnuts',sub: o.sourceDetail || 'ALA sources',p: K.progress(o.p,H.timing[8][2])})));
      if (o.showConversion !== false) {K.scope(ctx,{id:"conversion",kind:'group'},()=>{

        const col = K.hot(o.highlight,{id:'conversion'}) ? C.coral : C.amber;
        H.route(ctx, [[320, 320], [425, 320], [555, 320]], K.progress(o.p,H.timing[8][3]), o.t, { dash: true, color: col });
        H.route(ctx, [[720, 320], [825, 320], [955, 320]], K.progress(o.p,H.timing[8][4]), o.t + 0.6, { dash: true, color: col });
        if (o.labels) K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:o.conversionLabel || 'Limited conversion',x:820,y:215,p:K.progress(o.p,H.timing[8][4]),align: 'center',color: C.textDim})));
      
});
}
      if (o.showDirect !== false) {K.scope(ctx,{id:"algae-source",kind:'group'},()=>{

        H.icon(ctx, 'algae', 240, 526, 130, K.progress(o.p,H.timing[8][4]), o.t, K.hot(o.highlight,{id:'algae'}));
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: 285, y: 523, lx: 355, ly: 500, text: o.directLabel || 'Algae oil', sub: o.directDetail || 'DHA; some EPA', p: K.progress(o.p,H.timing[8][5]) })));
        const col = K.hot(o.highlight,{id:'algae'}) ? C.coral : C.tealLt;
        H.route(ctx, [[645, 528], [666, 468], [646, 402]], K.progress(o.p,H.timing[8][5]), o.t, { color: col });
        H.route(ctx, [[680, 552], [1000, 532], [1040, 402]], K.progress(o.p,H.timing[8][6]), o.t + 1.4, { color: col });
      
});
}
      // One qualitative conversion chain, then the two product-dependent
      // direct routes, visited separately. Token size encodes no conversion yield.
      const journeys=[];
      if(o.showConversion!==false)journeys.push(
        {start:1.2,end:3.3,path:[[320,320],[425,320],[555,320]],x:640},
        {start:4.1,end:6.2,path:[[720,320],[825,320],[955,320]],x:1040});
      if(o.showDirect!==false)journeys.push(
        {start:8,end:10.1,path:[[645,528],[666,468],[646,402]],x:640},
        {start:11.3,end:13.8,path:[[680,552],[1000,532],[1040,402]],x:1040});
      journeys.forEach(j=>{
        window.EXPLAIN.motion.mover(ctx,clock,{start:j.start,end:j.end,path:F.sample(j.path,false,8)});
        window.EXPLAIN.motion.arrival(ctx,F.seg(clock,j.end,j.end+.7),{x:j.x,y:320,r:67});
      });
      P.leaf(ctx, "label-direct-source-check-the-epa-dha-on-the-product-label", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
    });
  }
  K.register('omega3',{draw});
})();
