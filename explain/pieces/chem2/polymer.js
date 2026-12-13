/* EXPLAIN.polymer.draw(ctx,V,{mode:'addition'|'condensation',u:0..1,
   p,t,labels,highlight:'bond'|'chain',alpha}). u defaults to clamp((t-1)/4).
   Addition morphs ethene units into a polyethylene segment; ends continue.
   Condensation shows the formal net joining of TWO glycine molecules; this is
   a peptide-link teaching model, NOT ribosomal protein synthesis. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const cond=o.mode==='condensation',u=K.unit(o.u,F.seg(o.t,1,5));
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,cond?'Peptide condensation · formal net reaction':'Addition polymer · ethene to polyethylene',o)));
    if(!cond){
      {H.leaf(ctx, "n CH₂=CH₂", 'label', () => (H.text(ctx,'n CH₂=CH₂',270,155,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',size:40})));H.leaf(ctx, "[–CH₂–CH₂–]ₙ", 'label', () => (H.text(ctx,'[–CH₂–CH₂–]ₙ',950,155,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',size:40})));}
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[470,140],[720,140]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
      const pts=[];
      for(let i=0;i<6;i++){const pair=Math.floor(i/2),x0=200+pair*440+(i%2)*130,x1=225+i*166;pts.push([F.lerp(x0,x1,F.ease.inOut(u)),340+Math.sin(o.t*1.2)*2]);}
      for(let i=0;i<5;i++){ H.scope(ctx, "detail-" + i, 'region', () => {
        const p=window.EXPLAIN.parts.progress(H.part(o,i,6)),left=pts[i],right=pts[i+1],isInternal=i%2===0;
        H.reference(ctx, 'bond', 'edge', () => (H.line(ctx,[[left[0]+47,left[1]],[right[0]-47,right[1]]],p*(isInternal?1:u),H.hot(o,'bond')?C.coral:C.blueLt,5)));
        if(isInternal&&u<1){ctx.save();ctx.globalAlpha*=1-u;H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[left[0]+47,left[1]-13],[right[0]-47,right[1]-13]],p,C.blueLt,5)));ctx.restore();}
      }); }
      pts.forEach((q,i)=>{ return H.scope(ctx, 'chain', 'region', () => {H.reference(ctx, 'chain', 'region', () => (H.box(ctx,q[0]-45,q[1]-31,90,62,window.EXPLAIN.parts.progress(H.part(o,i,6)),H.hot(o,'chain')?C.blue:C.tealDk)));H.leaf(ctx, "CH₂", 'label', () => (H.text(ctx,'CH₂',q[0],q[1]+13,window.EXPLAIN.parts.progress(H.part(o,i,6)),{align:'center'})));}); });
      if(u>0){H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[135,340],[180,340]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*u,C.blueLt,4,[6,8])));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[1102,340],[1170,340]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*u,C.blueLt,4,[6,8])));}
      H.reference(ctx, 'bond', 'label', () => (H.call(ctx,o,640,340,420,485,'C=C becomes C–C','New C–C links extend the chain.','right','bond')));
      H.leaf(ctx, "Simplified: short segment; initiation and chain ends omitted.", 'label', () => (H.note(ctx,'Simplified: short segment; initiation and chain ends omitted.',o,624)));
      H.leaf(ctx, "No small molecule is eliminated in this addition reaction.", 'label', () => (H.note(ctx,'No small molecule is eliminated in this addition reaction.',o)));
    }else{
      const p=window.EXPLAIN.parts.progress(H.part(o,1,3));
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,55,160,500,110,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.navy,C.dusk)));H.leaf(ctx, "box", 'region', () => (H.box(ctx,725,160,500,110,p,C.navy,C.dusk)));
      H.leaf(ctx, "H₂N–CH₂–COOH", 'label', () => (H.text(ctx,'H₂N–CH₂–COOH',305,226,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',size:40})));H.leaf(ctx, "+", 'label', () => (H.text(ctx,'+',640,226,p,{align:'center',size:44})));H.leaf(ctx, "H₂N–CH₂–COOH", 'label', () => (H.text(ctx,'H₂N–CH₂–COOH',975,226,p,{align:'center',size:40})));
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[640,285],[640,350]],p)));
      // Product reveal is a reaction-state crossfade, not an atom-resolved mechanism.
      const product=window.EXPLAIN.parts.progress(H.part(o,2,3))*u;
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,55,385,900,105,product,C.tealDk,C.teal)));H.leaf(ctx, "box", 'region', () => (H.box(ctx,1030,385,195,105,product,C.indigo,C.blueLt)));
      const formula='H₂N–CH₂–C(=O)–NH–CH₂–COOH';
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,formula,505,450,product,{align:'center',size:38})));
      H.leaf(ctx, "+", 'label', () => (H.text(ctx,'+',990,450,product,{align:'center'})));H.leaf(ctx, "H₂O", 'label', () => (H.text(ctx,'H₂O',1127,450,product,{align:'center',size:42})));
      ctx.font=F.font(38);const bondX=505-ctx.measureText(formula).width/2+ctx.measureText('H₂N–CH₂–C(=O)').width+ctx.measureText('–').width/2;
      H.reference(ctx, 'bond', 'edge', () => (H.line(ctx,[[bondX-10,467],[bondX+10,467]],product,H.hot(o,'bond')?C.coral:C.tealLt,4)));
      H.reference(ctx, 'bond', 'label', () => (H.call(ctx,Object.assign({},o,{p:product}),bondX,467,370,565,'peptide bond','A longer chain is a polypeptide.','right','bond')));
      H.leaf(ctx, "Formal model: cells use activated substrates and energy.", 'label', () => (H.note(ctx,'Formal model: cells use activated substrates and energy.',o)));
    }
  });}K.register('polymer',{draw});
})();
