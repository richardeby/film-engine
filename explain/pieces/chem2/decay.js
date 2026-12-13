/* EXPLAIN.decay.draw(ctx,V,{kind:'alpha'|'beta'|'gamma'|'compare',u:0..1,
   p,t,labels,highlight:'emission'|'daughter',alpha}). compare = alpha and beta−
   on separate rows. Defaults: U-238, C-14, Tc-99m gamma branch. u (default t/4)
   stages parent -> daughter + emission, not a prediction of decay time.
   EXPLAIN.decay.reactions is immutable-by-convention source data for auditing. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  const reactions={
    alpha:{title:'alpha (α)',parent:[238,92,'U'],daughter:[234,90,'Th'],equation:'²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He',delta:'A − 4 · Z − 2',emission:'2 protons + 2 neutrons'},
    beta:{title:'beta-minus (β⁻)',parent:[14,6,'C'],daughter:[14,7,'N'],equation:'¹⁴₆C → ¹⁴₇N + e⁻ + ν̄ₑ',delta:'A unchanged · Z + 1',emission:'electron + antineutrino'},
    gamma:{title:'gamma (γ)',parent:[99,43,'Tc*'],daughter:[99,43,'Tc'],equation:'⁹⁹₄₃Tc* → ⁹⁹₄₃Tc + γ',delta:'A and Z unchanged',emission:'photon; lower nuclear energy'}
  };
  function row(ctx,o,kind,y,compact){ return H.scope(ctx, kind, 'region', () => {
    const d=reactions[kind],u=K.unit(o.u,F.seg(o.t,0,4)),after=u>=0.45,iso=after?d.daughter:d.parent;
    const x=compact?505:370,r=compact?58:110;
    {H.leaf(ctx, "text", 'label', () => ((o.labels && H.text(ctx,d.title,64,compact?y-53:170,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{size:38}))));H.leaf(ctx, "text", 'label', () => ((o.labels && H.text(ctx,d.delta,64,compact?y+5:218,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))))));}
    H.scope(ctx, "nucleus", 'group', () => (EX.nucleus.draw(ctx,{ox:x,oy:y,s:1},{A:iso[0],Z:iso[1],r,p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),t:o.t,labels:false,excited:kind==='gamma'&&!after,highlight:H.hot(o,'daughter'),values:false})));
    const travel=F.ease.out(F.seg(u,0.45,1)),ex=F.lerp(x+r+45,compact?980:1000,travel),ep=window.EXPLAIN.parts.progress(H.part(o,1,3))*(after?1:0);
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[x+r+22,y],[compact?1050:1100,y]],ep,C.amber)));
    if(kind==='alpha'){
      H.scope(ctx, "nucleus", 'group', () => (EX.nucleus.draw(ctx,{ox:ex,oy:y,s:1},{A:4,Z:2,r:compact?30:48,p:ep,t:o.t,labels:false,highlight:H.hot(o,'emission'),values:false})));
    }else if(kind==='beta'){
      H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,ex,y-24,24,ep,C.amber,'e⁻',36)));H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,ex,y+43,26,ep,C.blue,'ν̄ₑ',36)));
    }else{
      const wave=Array.from({length:41},(_,i)=>[ex-65+i*3.25,y+14*Math.sin(i*Math.PI/5)]);
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,wave,ep,C.amber,4)));if(ep)H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,ex,y,45,C.amber,0.4*ep)));
    }
    {H.leaf(ctx, "text", 'label', () => (H.text(ctx,d.equation,compact?640:800,compact?y-78:170,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:compact?'left':'center',size:compact?36:42})));H.leaf(ctx, "text", 'label', () => (H.text(ctx,(o.labels === false ? d.emission.split(';')[0] : d.emission),850,y+(compact?86:170),ep,{align:'center'})));}
    if(!compact){H.reference(ctx, "call", 'label', () => (H.call(ctx,o,x,y+r,100,y+200,after?'daughter nucleus':'parent nucleus')));H.leaf(ctx, "note", 'label', () => (H.note(ctx,kind==='beta'?'β⁻: a neutron becomes a proton; e⁻ and ν̄ₑ are created.':kind==='gamma'?'One gamma branch shown; * means excited nuclear state.':'Alpha particle = helium-4 nucleus (no electrons).',o,620)));}
  }); }
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const kind=reactions[o.kind]?o.kind:'alpha';
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o.kind==='compare'?'Radioactive decay · changes in the nucleus':'Radioactive decay · '+reactions[kind].title,o)));
    if(o.kind==='compare'){row(ctx,o,'alpha',250,true);row(ctx,Object.assign({},o,{p:window.EXPLAIN.parts.progress(H.part(o,1,2))}),'beta',495,true);}
    else row(ctx,o,kind,350,false);
    H.leaf(ctx, "Simplified nuclei and emission paths; counts in equations are exact.", 'label', () => (H.note(ctx,'Simplified nuclei and emission paths; counts in equations are exact.',o)));
  });}K.register('decay',{draw,reactions});
})();
