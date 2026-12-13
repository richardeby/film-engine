/* EXPLAIN.monoaminePathways.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'dopamine' or 'serotonin-ne'. highlight:mesolimbic|mesocortical|
   nigrostriatal|raphe|lc. Arrows indicate selected projection directions,
   not transmitter diffusion, timing, anatomical trajectories or axon counts. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const dop=o.mode!=='serotonin-ne';
    if(dop) {
      const rows=[{y:215,source:'VTA',target:'Nucleus accumbens',name:'Mesolimbic',id:'mesolimbic'},
        {y:365,source:'VTA',target:'Prefrontal cortex',name:'Mesocortical',id:'mesocortical'},
        {y:515,source:'SNc',target:'Dorsal striatum',name:'Nigrostriatal',id:'nigrostriatal'}];
      rows.forEach((r,i)=>{ return P.part(ctx, r.id, 'row', () => {
        const q=Object.assign({},o,{p:H.g(o,i,3)}), col=K.hot(o.highlight,{id:r.id})?C.coral:C.amber;
        P.part(ctx, r.id, 'node', () => (H.node(ctx,165,r.y,64,r.id,q))); P.part(ctx, r.id, 'node', () => (H.node(ctx,995,r.y,72,r.id,q,0,1,C.blue)));
        H.flow(ctx,[[235,r.y],[910,r.y]],q,0,1,col);
        [
      {id:"label-source",text:r.source,x:165,y:r.y+12},
      {id:"label-name",text:r.name,x:575,y:r.y-28,color:col}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,p:H.g(q),align:'center',...caption}))));
        P.leaf(ctx, "label-target", 'label', () => (H.cardName(ctx,[995,r.y],1210,r.y+59,r.target,q,{side:'left'})));
      }); });
      P.leaf(ctx, "label-vta-ventral-tegmental-area", 'label', () => (H.txt(ctx,'VTA: ventral tegmental area',60,118,o,{color:C.textDim})));
      P.leaf(ctx, "label-snc-substantia-nigra-pars-compacta", 'label', () => (H.txt(ctx,'SNc: substantia nigra pars compacta',60,625,o,{color:C.textDim})));
    } else {
      const groups=[{x:325,id:'raphe',name:'Raphe nuclei',sub:'Serotonin',loc:'Brainstem groups'},
        {x:955,id:'lc',name:'Locus coeruleus',sub:'Norepinephrine',loc:'Pons'}];
      groups.forEach((d,i)=>{ return P.part(ctx, d.id, 'group', () => {
        const q=Object.assign({},o,{p:H.g(o,i,2)});
        H.box(ctx,d.x-280,135,560,480,F.rgba(C.ink,0.45),H.p(q));
        P.leaf(ctx, "label-sub", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:d.sub,x:d.x,y:187,p:H.g(q),align:'center',color:C.amber}))));
        const pts=[[d.x-145,283],[d.x,254],[d.x+145,283]];
        pts.forEach((pt,j)=>{ return P.part(ctx, d.id, 'group', () => { H.flow(ctx,[[d.x,477],[d.x+(j-1)*70,370],pt],q,j,3,K.hot(o.highlight,{id:d.id})?C.coral:C.amber);
          P.part(ctx, d.id, 'node', () => (H.node(ctx,pt[0],pt[1],34,d.id,q,j,3,C.blue))); }); });
        P.leaf(ctx, "label-widespread-forebrain-targets", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:'Widespread forebrain targets',x:d.x,y:350,p:H.g(q),align:'center'}))));
        P.part(ctx, d.id, 'node', () => (H.node(ctx,d.x,490,55,d.id,q)));
        P.leaf(ctx, "label-name", 'label', () => (H.cardName(ctx,[d.x,490],d.x-240,565,d.name,q)));
        P.leaf(ctx, "label-loc", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:d.loc,x:d.x+230,y:607,p:H.g(q),align:'right',color:C.textDim}))));
      }); });
    }
    P.leaf(ctx, "label-selected-projections-schematic-not-an-exhaustive-wiring-map", 'label', () => (H.note(ctx,'Selected projections; schematic, not an exhaustive wiring map.',o)));
    });
  }
  K.register('monoaminePathways',{draw});
})();
