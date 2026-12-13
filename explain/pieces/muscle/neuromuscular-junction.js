/* EXPLAIN.neuromuscularJunction.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     phase:0..4,highlight:'ach'|'ap'|'calcium'|'contraction'})
   phase overrides elapsed animation t. Default phase=clamp(t,0,4), no loop.
   0 ready; 0..1 ACh release/binding; 1..2 muscle AP along sarcolemma/T-tubule;
   2..3 Ca2+ from SR; 3..4 activation/shortening. Sequence slowed nonuniformly.
   state(o) reports cumulative stage progress; molecular channels symbolic.
   No physical time calibration, relaxation, transmitter clearance or force model. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  function state(o = {}) {
    const phase = F.clamp(K.number(o.phase,{fallback:K.number(o.t)}), 0, 4);
    return { phase, ach: F.seg(phase, 0, 1), ap: F.seg(phase, 1, 2), calcium: F.seg(phase, 2, 3), contraction: F.seg(phase, 3, 4) };
  }
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, t = o.t, st = state(o);
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Nerve signal → muscle contraction',p:P.progress(o.p)});
    K.text(ctx,{...H.subInk,text:'Neuromuscular junction and excitation–contraction coupling',p:K.progress(o.p,{i:1,n:3})});
})));
    P.leaf(ctx, "nerve-terminal", 'region', () => (H.part(ctx, p, 0, 4, 290, 275, () => {
      H.box(ctx, 94, 243, 145, 32, C.teal, 16);
      H.box(ctx, 197, 204, 256, 107, C.teal, 48);
      for (let k = 0; k < 5; k++) {K.scope(ctx,{id:'vesicle-' + (k + 1),kind:'cell'},()=>{

        const vx = 245 + k * 40, fuse = F.seg(st.ach, 0, 0.25);
        const vy = k === 2 ? 294 + 14 * fuse : 251 + Math.sin(k) * 14;
        if (k === 2) {
          const gap = fuse * 1.05;
          ctx.strokeStyle = C.tealLt; ctx.lineWidth = 3; ctx.beginPath();
          ctx.arc(vx, vy, 15, Math.PI / 2 + gap, Math.PI * 2.5 - gap); ctx.stroke();
        } else H.ellipse(ctx, vx, vy, 15, 15, C.tealDk);
        if (k !== 2 || fuse < 0.6) for (let j = 0; j < 3; j++) H.ellipse(ctx, vx - 5 + j * 5, vy, 2.5, 2.5, C.amber);
      
});
}
      // Presynaptic Ca2+ entry is separately drawn; SR calcium is below/right.
      F.arrow(ctx, [[168, 237], [222, 255]], P.progress(F.stagger(p, 1, 4)), { color: C.amber, width: 3 });
      P.leaf(ctx, "label-ca2", 'label', () => (K.text(ctx,{...H.ink,text:'Ca2+',x:78,y:235,p:P.progress(1),color: C.amber})));
      for (let k = 0; k < 9; k++) {K.scope(ctx,{id:'acetylcholine-' + (k + 1),kind:'mark'},()=>{

        const u = F.seg(st.ach, 0.08 + (k % 3) * 0.06, 0.85 + (k % 3) * 0.06);
        if (u > 0) {
          const x = F.lerp(325, 266 + (k % 5) * 33, F.ease.inOut(u)) + Math.sin(u * 7 + k) * 7 * (1 - u);
          H.ellipse(ctx, x, F.lerp(317, 355, F.ease.inOut(u)), 4, 4, C.amber);
          F.glow(ctx, x, F.lerp(317, 355, F.ease.inOut(u)), 12, C.amber, 0.22);
        }
      
});
}
    })));
    P.leaf(ctx, "muscle-fibre", 'region', () => (H.part(ctx, p, 1, 4, 640, 460, () => {
      H.box(ctx, 75, 365, 1128, 225, C.tealDk, 28, 0.65);
      // The T-tubule lumen is continuous with extracellular space.
K.scope(ctx,{id:"t-tubule",kind:'region'},()=>{
      H.box(ctx, 620, 353, 42, 165, C.navy, 20);
      H.line(ctx, [[90, 365], [620, 365], [620, 497], [641, 517], [662, 497], [662, 365], [1185, 365]], C.tealLt, 5);

});
      for (let k = 0; k < 5; k++) {K.scope(ctx,{id:'receptor-' + (k + 1),kind:'region'},()=>{

        const x = 254 + k * 33;
        H.box(ctx, x, 353, 9, 27, st.ach > 0.7 ? C.amber : C.blueLt, 4);
        H.box(ctx, x + 15, 353, 9, 27, st.ach > 0.7 ? C.amber : C.blueLt, 4);
      
});
}
      if (st.ap > 0) {
        const path = F.poly([[425, 365], [620, 365], [620, 497]]);
        F.spark(ctx, path, st.ap, 0.22, C.amber, 4, 1);
        // Surface propagation in both directions, not ACh travelling inside.
        F.spark(ctx, F.poly([[320, 365], [95, 365]]), st.ap, 0.22, C.amber, 3, 0.8);
      }
K.scope(ctx,{id:"calcium-store",kind:'region'},()=>{
      H.box(ctx, 703, 421, 451, 34, C.blue, 15);
      H.box(ctx, 703, 548, 451, 24, C.blue, 12);
      H.line(ctx, [[1136, 439], [1167, 500], [1136, 560]], C.blue, 18);

});
      for (let j = 0; j < 13; j++) {K.scope(ctx,{id:'calcium-' + (j + 1),kind:'mark'},()=>{

        const u = st.calcium, x = 732 + j * 30;
        const y = F.lerp(437, 471 + (j % 3) * 12, u);
        H.ellipse(ctx, x, y, 3.4, 3.4, u > 0 ? C.amber : C.blueLt);
        if (u > 0) F.glow(ctx, x, y, 13, C.amber, u * 0.22);
      
});
}
      H.sarcomere(ctx, 750, 510, 335, 65, { shorten: st.contraction, t, highlight: K.hot(o.highlight,{id:'contraction',arrays:'map'}) ? 'myosin' : '' });
    })));
    const steps = ['1  ACh', '2  Muscle AP', '3  SR calcium', '4  Contraction'];
    steps.forEach((s, i) => { return P.part(ctx, ['ach','ap','calcium','contraction'][i], 'label', () => {
      const id = ['ach', 'ap', 'calcium', 'contraction'][i], on = st[id] > 0;
      K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:s,x:57 + i * 308,y:169,p:K.number(P.progress(P.progress(F.stagger(p,
      i, 4))),{min:0,max:1}),color: on || K.hot(o.highlight,{id,arrays:'map'}) ? C.amber : C.textDim})));
    }); });
    P.link(ctx, "label", 'label', "muscle-fibre/receptor-3", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:330,y:365,lx:72,ly:570,text:'ACh receptors',sub:null,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "muscle-fibre/t-tubule", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:641,y:438,lx:526,ly:286,text:'T-tubule',sub:null,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "muscle-fibre/calcium-store", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:989,y:438,lx:811,ly:286,text:'Calcium store (SR)',sub:null,color:C.blueLt,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['ACh = acetylcholine; AP = action potential; SR = calcium store.',
      'Simplified and slowed; Ca2+ acts via troponin. ATP is required.']).slice(0,2).forEach((s,i)=>K.text(ctx,
      {...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    });
  }
  K.register('neuromuscularJunction',{draw,state});
})();
