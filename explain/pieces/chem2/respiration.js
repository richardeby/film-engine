/* EXPLAIN.respiration.draw(ctx,V,{p,t,labels,highlight:'glycolysis'|
   'oxidation'|'krebs'|'etc',alpha}). Aerobic eukaryotic overview per glucose.
   Fixed accounting: net 2 + 0 + 2 + about 26–28 ATP = about 30–32.
   Electron carriers feed oxidative phosphorylation, NOT a direct carbon arrow.
   No detailed pathway, transport stoichiometry or prokaryotic location model. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.chem2,C=window.FLAT.C,K=EX.kit;
  const stages=[{id:'glycolysis',lines:['glycolysis'],loc:'cytosol',out:'2 pyruvate',atp:'2 ATP net'},
    {id:'oxidation',lines:['pyruvate','oxidation'],loc:'matrix',out:'2 acetyl-CoA',atp:'0 ATP'},
    {id:'krebs',lines:['Krebs cycle'],loc:'matrix',out:'4 CO₂',atp:'2 ATP equiv.'},
    {id:'etc',lines:['ETC + ATP','synthase'],loc:'inner membrane',out:'O₂ → H₂O',atp:'≈ 26–28 ATP'}];
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Cellular respiration · per glucose',o)));
    H.reference(ctx, "mitochondrion", 'region', () => (H.box(ctx,355,183,870,320,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.navy,C.dusk)));
    if(o.labels){H.reference(ctx, "mitochondrion", 'label', () => (H.text(ctx,'mitochondrion',830,240,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{color:C.textDim})));H.leaf(ctx, "glucose", 'label', () => (H.text(ctx,'glucose',73,222,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));}
    stages.forEach((s,i)=>{ return H.scope(ctx, i ? "mitochondrion/" + s.id : s.id, 'region', () => {
      const x=70+i*300,p=window.EXPLAIN.parts.progress(H.part(o,i,4));H.leaf(ctx, "box", 'region', () => (H.box(ctx,x,273,260,217,p,H.hot(o,s.id)?C.blue:C.tealDk,C.teal)));
      {s.lines.forEach((line,j)=>H.scope(ctx, "line-" + j, 'region', () => (H.text(ctx,line,x+130,320+j*40,p,{align:'center'}))));H.leaf(ctx, "text", 'label', () => (H.text(ctx,s.loc,x+130,411,p,{align:'center',color:C.textDim,size:36})));H.leaf(ctx, "text", 'label', () => (H.text(ctx,s.atp,x+130,463,p,{align:'center',color:C.amber})));}
      if(i<2)H.reference(ctx, s.id, 'edge', () => (H.flow(ctx,[[x+260,370],[x+295,370]],Object.assign({},o,{p}),s.id)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,s.out,x+130,551,p,{align:'center'})));
    }); });
    // Carrier route is above the boxes; no arrow implies that CO2 becomes oxygen.
    H.reference(ctx, 'etc', 'edge', () => (H.flow(ctx,[[200,273],[200,145],[1100,145],[1100,273]],o,'etc')));
    H.reference(ctx, 'oxidation', 'edge', () => (H.flow(ctx,[[500,273],[500,145]],o,'oxidation')));
    H.reference(ctx, 'krebs', 'edge', () => (H.flow(ctx,[[800,273],[800,145]],o,'krebs')));
    {H.reference(ctx, "NADH / FADH₂ carry electrons to the ETC", 'label', () => ((o.labels && H.text(ctx,'NADH / FADH₂ carry electrons to the ETC',640,125,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'}))));H.leaf(ctx, "+ 2 CO₂", 'label', () => (H.text(ctx,'+ 2 CO₂',500,599,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));}
    H.reference(ctx, "call", 'label', () => (H.call(ctx,o,1100,490,820,605,'≈ 30–32 ATP total')));
    H.leaf(ctx, "Simplified aerobic eukaryotic model; ATP yield varies.", 'label', () => (H.note(ctx,'Simplified aerobic eukaryotic model; ATP yield varies.',o)));
  });}K.register('respiration',{draw,stages});
})();
