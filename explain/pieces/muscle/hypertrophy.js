/* EXPLAIN.hypertrophy.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     view:'balance'|'cells',hour:0..24,fusion:0..1,tension:0..1,
     highlight:'synthesis'|'breakdown'|'satellite'|'nuclei'})
   balance: illustrative daily synthesis/breakdown; no grams or growth prediction.
   cells: satellite-cell contribution to existing fibres, not new-fibre creation.
   fusion defaults to clamp(t/4); tension is a force-arrow cue, not load units.
   series() returns fresh example data for the generic muscleKit.chart. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P,motion:M}=window.EXPLAIN, F = window.FLAT, C = F.C;
  function series() {
    const synth = [], breakdown = [];
    for (let h = 0; h <= 24; h += 0.25) {
      let fed = 0;
      for (const meal of [7, 12, 18]) fed += F.bump(h, meal + 1.5, 2.5);
      synth.push([h, 0.29 + 0.46 * fed]); breakdown.push([h, 0.39 - 0.10 * fed]);
    }
    return [{ id: 'synthesis', color: C.tealLt, points: synth }, { id: 'breakdown', color: C.coral, points: breakdown, dash: [10, 7] }];
  }
  function draw(ctx, V, o = {}) {
    o=K.state({...o,p:1},{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, t = o.t, cells = o.view === 'cells';
    const rates=series(), clock=F.clamp(t,0,16);
    // Three authored rate pulses, with a reading pause at each peak. This
    // is a schematic day, not an estimate of protein mass or fibre growth.
    const day=[[1.2,5.2,8.5],[5.8,8.2,5],[8.8,11.5,6],[12.1,14.8,4.5]];
    const hour=K.number(o.hour,{fallback:day.reduce((sum,[a,b,h])=>sum+h*F.smooth(F.seg(clock,a,b)),0),min:0,max:24});
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Hypertrophy: growing existing fibres',p:P.progress(o.p)});
    if (cells ? 'Satellite cells can add nuclei to a muscle fibre' : 'Mechanical tension stimulates remodelling over repeated bouts') K.text(ctx,{...H.subInk,
      text:cells ? 'Satellite cells can add nuclei to a muscle fibre' : 'Mechanical tension stimulates remodelling over repeated bouts',p:K.progress(o.p,{i:1,n:3})});
})));
    if (!cells) {
      P.leaf(ctx, "tension-fibre", 'region', () => (H.part(ctx, p, 0, 3, 280, 220, () => {
        H.fibre(ctx, 130, 217, 285, 68);
        const force = 35 + 35 * K.number(o.tension,{fallback:0.7,min:0,max:1});
        F.arrow(ctx, [[145, 217], [145 - force, 217]], 1, { color: C.amber, width: 4 });
        F.arrow(ctx, [[401, 217], [401 + force, 217]], 1, { color: C.amber, width: 4 });
      })));
      P.leaf(ctx, "label-mechanical-tension", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:270,y:217,lx:65,ly:160,text:'Mechanical tension',sub:null,color:C.amber,p:K.progress(o.p,{}),t:16,labels:o.labels}))));
      P.leaf(ctx, "balance-legend", 'legend', () => (H.part(ctx, p, 1, 3, 810, 209, () => {
        // The existing rate keys respond to the current sample. Their changes
        // are relative to their own resting lengths; the graph carries the
        // common rate scale. Both return exactly to the original final ink.
        H.line(ctx, [[650-140*(H.sample(rates[0].points,hour)-.29), 175], [702, 175]], C.tealLt, 5);
        ctx.setLineDash([10, 7]); H.line(ctx, [[650-140*(H.sample(rates[1].points,hour)-.39), 227], [702, 227]], C.coral, 5); ctx.setLineDash([]);
        {
          [
      {id:"label-protein-synthesis",text:'Protein synthesis',y:187},
      {id:"label-protein-breakdown",text:'Protein breakdown',y:239}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:725,p:P.progress(1),...caption})));
          P.leaf(ctx, "label-relative-rates-schematic-day", 'label', () => ((o.labels && K.text(ctx,{...H.ink,text:'Relative rates — schematic day',x:100,y:291,p:P.progress(1),color: C.textDim}))));
        }
      })));
      H.chart(ctx, { x: 100, y: 316, w: 1060, h: 177 }, Object.assign({}, o, {
        series: series(), xDomain: [0, 24], yDomain: [0, 1],
        xTicks: [0, 6, 12, 18, 24].map(h => ({ value: h, label: String(h) })),
        xLabel: (o.labels === false ? "Hours in a day" : 'Hours in an illustrative day'), cursor: F.clamp(K.number(o.hour,{fallback:16}), 0, 24), t:16
      }));
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['Net protein gain requires synthesis to exceed breakdown over time.', 'Simplified day; a brief synthesis peak does not prove muscle growth.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
      // The retained sample dots are the original 16-hour comparison, not
      // extra moving cursors. One shared token follows the illustrative day.
      M.mover(ctx,clock,{start:1.2,end:14.8,alpha:F.smooth(F.seg(clock,1.2,1.38))*(1-F.smooth(F.seg(clock,14.62,14.8))),position:sampleTime=>{
        const sampleHour=K.number(o.hour,{fallback:day.reduce((sum,[a,b,h])=>sum+h*F.smooth(F.seg(sampleTime,a,b)),0),min:0,max:24});
        return [100+1060*sampleHour/24,493-177*H.sample(rates[0].points,sampleHour)];
      }});
      // Each of the three synthesis pulses reaches the same comparison key.
      for(const at of [5.2,8.2,11.5])
        M.arrival(ctx,F.seg(clock,at,at+.6),{x:702,y:175,r:18});
    } else {
      const fusion = K.number(o.fusion,{fallback:t / 4,min:0,max:1});
      P.leaf(ctx, 'satellite', 'group', () => (H.part(ctx, p, 0, 3, 640, 403, () => {
        // Basal lamina outside the fibre; the resting satellite cell lies between.
        ctx.strokeStyle = F.rgba(C.blueLt, 0.65); ctx.lineWidth = 3; ctx.setLineDash([9, 7]);
        ctx.beginPath(); F.rrect(ctx, 100, 286, 1080, 223, 65); ctx.stroke(); ctx.setLineDash([]);
        H.fibre(ctx, 120, 401, 1040, 164, { nuclei: false });
        for (let i = 0; i < 7; i++) H.ellipse(ctx, 210 + i * 140, 460, 18, 8, C.blueLt);
        H.ellipse(ctx, 330, 304, 19, 12, K.hot(o.highlight,{id:'satellite',arrays:'map'}) ? C.coral : C.blue);
        H.ellipse(ctx, 330, 304, 7, 6, C.blueLt);
        F.arrow(ctx, [[355, 297], [465, 254], [576, 254]], fusion, { color: C.blueLt, width: 3 });
        // Two symbolic progeny: one remains outside, one approaches and fuses.
        if (fusion > 0) {
          H.ellipse(ctx, 600, 254, 19, 14, C.blue, F.ease.out(fusion));
          H.ellipse(ctx, 600, 254, 7, 7, C.blueLt, F.ease.out(fusion));
          const u = F.seg(fusion, 0.35, 1), x = F.lerp(650, 800, u), y = F.lerp(254, 340, u);
          H.ellipse(ctx, x, y, 20 * (1 - 0.5 * u), 14 * (1 - 0.4 * u), C.blue, 1 - u);
          H.ellipse(ctx, x, y, 8 + 5 * u, 7, K.hot(o.highlight,{id:'nuclei',arrays:'map'}) ? C.coral : C.blueLt);
          F.arrow(ctx, [[677, 257], [746, 284], [795, 327]], F.seg(fusion, 0.25, 0.9), { color: C.blueLt, width: 3 });
        }
      })));
      P.leaf(ctx, "label-satellite-cell", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:330,y:304,lx:60,ly:188,text:'Satellite cell',sub:null,color:C.blueLt,p:K.progress(o.p,{n:3}),t:16,labels:o.labels}))));
      P.leaf(ctx, "label-activation-division", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:600,y:254,lx:490,ly:188,text:'Activation + division',sub:null,color:C.blueLt,p:K.progress(o.p,{i:1,n:3}),t:16,labels:o.labels}))));
      P.leaf(ctx, "label-fusion", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:800,y:340,lx:892,ly:188,text:'Fusion',sub:null,color:C.blueLt,p:K.progress(o.p,{i:2,n:3}),t:16,labels:o.labels}))));
      P.leaf(ctx, "label-basal-lamina", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:1100,y:290,lx:885,ly:572,text:'Basal lamina',sub:null,color:C.blueLt,p:K.progress(o.p,{}),t:16,labels:o.labels}))));
      P.leaf(ctx, "label-fibre-nuclei", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:350,y:460,lx:60,ly:572,text:'Fibre nuclei',sub:null,color:C.blueLt,p:K.progress(o.p,{}),t:16,labels:o.labels}))));
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['Simplified lineage: satellite cells can contribute new myonuclei.', 'Contribution varies; early hypertrophy need not require added nuclei.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    }
    });
  }
  K.register('hypertrophy',{draw,series});
})();
