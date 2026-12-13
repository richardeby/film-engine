/* EXPLAIN.geneProtein.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   mode:'transcription'|'translation',progress:0..1,example:'short'|'glycine'}).
   progress overrides time; otherwise the process runs once over t=0..8 s.
   Two short fixed coding examples avoid implying that arbitrary triplets have
   unchecked amino-acid identities. model(o) exposes sequence/codon/chain state.
   Highlights: template,polymerase,mrna,ribosome,trna,chain. Eukaryotic context;
   processing/export between the two views is omitted, not simultaneous. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  const examples={short:{rna:'AUGGCUUUUUGA',amino:['Met','Ala','Phe']},
    glycine:{rna:'AUGGGUUCUUAA',amino:['Met','Gly','Ser']}};
  const rnaComplement={A:'U',U:'A',G:'C',C:'G'};
  function model(o={}) {
    const ex=examples[o.example]||examples.short;
    const q=K.unit(o.progress,F.clamp(B.number(o.t,0)/8));
    const coding=ex.rna.replace(/U/g,'T');
    const template=Array.from(coding,b=>EX.dna.complement[b]).join('');
    const active=Math.min(3,Math.floor(q*4));
    const phase=q===1?1:F.mod(q*4,1);
    const chainCount=Math.min(3,active+(active<3&&phase>=0.72?1:0));
    return {rna:ex.rna,coding,template,amino:ex.amino.slice(),q,active,phase,chainCount,
      synthesized:Math.floor(q*12),codons:ex.rna.match(/.{3}/g),released:q===1};
  }
  function baseRow(ctx,str,y,count,o,color) {
    for(let i=0;i<count;i++) window.EXPLAIN.parts.items(ctx, String('region-1'), 'region', i, () => (B.part(ctx,o,i,12,-330+i*60,y,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-352+i*60,y-27,44,48,C.ink,color,10,2)));
       window.EXPLAIN.parts.leaf(ctx, "label-str-i", 'label', () => (B.text(ctx,str[i],-330+i*60,y+12,color,36)));
    })));
  }
  function transcription(ctx,V,o,m) {
    const x=-360+m.q*720;
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('template'), 'region', 0, () => (B.part(ctx,o,0,4,0,-65,()=>{
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-370,-110],[370,-110]],C.blue,6)));
      EX.parts.semantic(ctx,"template",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-370,-15],[370,-15]],B.color(o,'template',C.teal),6)))));
      for(let i=0;i<12;i++) if(Math.abs(-330+i*60-x)>64) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-330+i*60,-83],[-330+i*60,-43]],F.rgba(C.blueLt,0.25),2)));
    })));
    window.EXPLAIN.parts.items(ctx, String('polymerase'), 'region', 1, () => (B.part(ctx,o,1,4,x,-65,()=>EX.parts.semantic(ctx,"polymerase",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,-65,66,93,B.color(o,'polymerase',C.tealDk),C.tealLt,4))))))));
    baseRow(ctx,m.coding,-110,12,o,C.blueLt); baseRow(ctx,m.template,-15,12,o,C.tealLt);
    if(m.synthesized>0) {
      const end=-330+(m.synthesized-1)*60;
      window.EXPLAIN.parts.items(ctx, String('mrna'), 'region', 2, () => (B.part(ctx,o,2,4,end,118,()=>{
        EX.parts.semantic(ctx,"mrna",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-355,118],[end,118],[x,85],[x,22]],B.color(o,'mrna',C.amber),5,true)))));
        window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glow(ctx,x,28,26,C.amber,0.15+0.08*Math.sin(o.t*4))));
      })));
      baseRow(ctx,m.rna,118,m.synthesized,o,C.amber);
    }
     {
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"5'",-410,-100))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"3'",410,-100)));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"3'",-410,-5))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"5'",410,-5)));
      if(m.synthesized) { window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"5'",-410,130))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"3'",x+45,72))); }
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-m-rna-grows-5-to-3", 'label', () => (B.text(ctx,'mRNA grows 5\u2032 to 3\u2032',0,258,C.amber,36)));
    }
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[-125,198],[125,198]],F.ease.out(o.p),{color:C.amber,width:4})));
    ctx.restore();
    B.labels(ctx,V,o,[['polymerase','RNA polymerase',x,-157,590,-220],
      ['template','Template DNA',-352,-15,-590,-65],
      ...(m.synthesized?[['mrna','mRNA: U replaces T',-330,142,-590,210,'right',null,[[-230,170],[-230,224]]]]:[])]);
  }
  function translation(ctx,V,o,m) {
    const centers=[-270,-90,90,270];
    const x=centers[m.active]+(m.active<3?180*F.ease.inOut(F.seg(m.phase,0.85,1)):0);
    const dock=F.ease.inOut(F.seg(m.phase,0,0.42));
    const ty=F.lerp(-142,-128,dock);
    const bead=(x,y,text)=>{
      // 36px names retain generous horizontal and vertical padding.
      EX.parts.semantic(ctx,"chain",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,54,34,B.color(o,'chain',C.coral))))));
       window.EXPLAIN.parts.leaf(ctx, "label-c-ink", 'label', () => (B.text(ctx,text,x,y+12,C.ink,36)));
    };
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('mrna'), 'region', 0, () => (B.part(ctx,o,0,5,0,90,()=>EX.parts.semantic(ctx,"mrna",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-380,90],[380,90]],B.color(o,'mrna',C.amber),6))))))));
    window.EXPLAIN.parts.items(ctx, String('ribosome'), 'region', 1, () => (B.part(ctx,o,1,5,x,55,()=>{
      EX.parts.semantic(ctx,"ribosome",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,28,103,72,B.color(o,'ribosome',C.tealDk),C.tealLt,3)))));
      EX.parts.semantic(ctx,"ribosome",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,131,88,31,B.color(o,'ribosome',C.teal),C.tealLt,3)))));
    })));
    baseRow(ctx,m.rna,90,12,o,C.amber);
    if(m.active<3 && m.phase<0.85) window.EXPLAIN.parts.items(ctx, String('trna'), 'region', 2, () => (B.part(ctx,o,2,5,x,ty,()=>{
      ctx.globalAlpha *= 1-F.ease.out(F.seg(m.phase,0.74,0.85));
      // A filled cloverleaf: acceptor stem above, two side loops and a broad
      // anticodon loop below. The enlarged anticodon stays above the ribosome.
      EX.parts.semantic(ctx,"trna",()=>(window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,[[x-8,ty-46],[x-8,ty-20],[x-32,ty-30],[x-50,ty-15],
        [x-42,ty+4],[x-21,ty+8],[x-14,ty+20],[x-45,ty+27],[x-55,ty+47],
        [x-38,ty+64],[x,ty+68],[x+38,ty+64],[x+55,ty+47],[x+45,ty+27],
        [x+14,ty+20],[x+21,ty+8],[x+42,ty+4],[x+50,ty-15],
        [x+32,ty-30],[x+8,ty-20],[x+8,ty-46]],C.navy,B.color(o,'trna',C.blueLt),5)))));
      if(m.phase<0.72) {
        bead(x,ty-80,m.amino[m.active]);
      }
       window.EXPLAIN.parts.leaf(ctx, "label-c-blue-lt", 'label', () => (B.text(ctx,Array.from(m.codons[m.active],b=>rnaComplement[b]).join(''),x,ty+51,C.blueLt,36)));
    })));
    const cy=m.released?-155:-65;
    window.EXPLAIN.parts.items(ctx, String('chain'), 'region', 3, () => (B.part(ctx,o,3,5,x,cy,()=>{
      const pts=[];
      for(let i=0;i<m.chainCount;i++) pts.push([x-112-i*126,cy-30*Math.sin(i*0.8)]);
      if(pts.length) {
        EX.parts.semantic(ctx,"chain",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-35,cy+45],...pts],B.color(o,'chain',C.coral),5,true)))));
        pts.forEach((pt,i)=>{
          bead(...pt,m.amino[m.chainCount-1-i]);
        });
      }
    })));
    if(m.active===3) window.EXPLAIN.parts.items(ctx, "trna", 'region', 2, () => (B.part(ctx,o,2,5,x,-26,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,x-45,-60,90,76,C.blue,C.blueLt,19)));
       window.EXPLAIN.parts.leaf(ctx, "label-rf", 'label', () => (B.text(ctx,'RF',x,-11,C.text,36)));
    })));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[-125,210],[125,210]],F.ease.out(o.p),{color:C.amber,width:4})));
     {
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"5'",-420,102))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"3'",420,102)));
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-c-text", 'label', () => (B.text(ctx,m.active===3?'Stop codon: release factor, no tRNA':'Ribosome reads mRNA 5\u2032 to 3\u2032',0,270,C.text,36)));
    }
    ctx.restore();
    const oldestX=x-112-(m.chainCount-1)*126,oldestY=cy-30*Math.sin((m.chainCount-1)*0.8);
    const chainRoute=[[oldestX,Math.max(-242,oldestY-56)],[-335,Math.max(-242,oldestY-56)]];
    B.labels(ctx,V,o,[...(m.chainCount?[['chain',m.released?'Released chain':'Growing chain',oldestX,oldestY-34,-590,-205,'right',null,chainRoute]]:[]),
      ...(m.active===3||m.phase<0.85?[['trna',m.active===3?'Release factor':m.phase<0.72?'tRNA + amino acid':'tRNA',x+(m.active===3?45:m.phase<0.72?54:48),m.active===3?-26:m.phase<0.72?ty-80:ty-15,590,-205]]:[]),
      ['ribosome','Ribosome',x+103,28,590,50],['mrna','mRNA codons',-352,114,-590,195]]);
  }
  function draw(ctx,V,o) {
    o=B.state(o); if (!window.EXPLAIN.parts.build(o.p) ||!o.alpha) return;
    const m=model(o);
    if(o.mode==='translation') translation(ctx,V,o,m); else transcription(ctx,V,o,m);
  }
  K.register('geneProtein',{draw,model,examples});
})();
