/* EXPLAIN.monoaminePathways.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'dopamine' or 'serotonin-ne'. highlight:mesolimbic|mesocortical|
   nigrostriatal|raphe|lc. Arrows indicate selected projection directions,
   not transmitter diffusion, timing, anatomical trajectories or axon counts. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    const dop=o.mode!=='serotonin-ne';
    if(dop) {
      const rows=[{y:215,source:'VTA',target:'Nucleus accumbens',name:'Mesolimbic',id:'mesolimbic'},
        {y:365,source:'VTA',target:'Prefrontal cortex',name:'Mesocortical',id:'mesocortical'},
        {y:515,source:'SNc',target:'Dorsal striatum',name:'Nigrostriatal',id:'nigrostriatal'}];
      rows.forEach((r,i)=>{ return window.EXPLAIN.parts.part(ctx, r.id, 'row', () => {
        const q=Object.assign({},o,{p:H.g(o,i,3)}), col=H.hot(o,r.id)?C.coral:C.amber;
        window.EXPLAIN.parts.part(ctx, r.id, 'node', () => (H.node(ctx,165,r.y,64,r.id,q))); window.EXPLAIN.parts.part(ctx, r.id, 'node', () => (H.node(ctx,995,r.y,72,r.id,q,0,1,C.blue)));
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[235,r.y],[910,r.y]],q,0,1,col)));
        window.EXPLAIN.parts.leaf(ctx, "label-source", 'label', () => (H.content(ctx,r.source,165,r.y+12,q,{align:'center'})));
        window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.content(ctx,r.name,575,r.y-28,q,{align:'center',color:col})));
        window.EXPLAIN.parts.leaf(ctx, "label-target", 'label', () => (H.cardName(ctx,[995,r.y],1210,r.y+59,r.target,q,{side:'left'})));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-vta-ventral-tegmental-area", 'label', () => (H.txt(ctx,'VTA: ventral tegmental area',60,118,o,{color:C.textDim})));
      window.EXPLAIN.parts.leaf(ctx, "label-snc-substantia-nigra-pars-compacta", 'label', () => (H.txt(ctx,'SNc: substantia nigra pars compacta',60,625,o,{color:C.textDim})));
    } else {
      const groups=[{x:325,id:'raphe',name:'Raphe nuclei',sub:'Serotonin',loc:'Brainstem groups'},
        {x:955,id:'lc',name:'Locus coeruleus',sub:'Norepinephrine',loc:'Pons'}];
      groups.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
        const q=Object.assign({},o,{p:H.g(o,i,2)});
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,d.x-280,135,560,480,F.rgba(C.ink,0.45),H.p(q))));
        window.EXPLAIN.parts.leaf(ctx, "label-sub", 'label', () => (H.content(ctx,d.sub,d.x,187,q,{align:'center',color:C.amber})));
        const pts=[[d.x-145,283],[d.x,254],[d.x+145,283]];
        pts.forEach((pt,j)=>{ return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => { window.EXPLAIN.parts.leaf(ctx, d.id, 'edge', () => (H.flow(ctx,[[d.x,477],[d.x+(j-1)*70,370],pt],q,j,3,H.hot(o,d.id)?C.coral:C.amber)));
          window.EXPLAIN.parts.part(ctx, d.id, 'node', () => (H.node(ctx,pt[0],pt[1],34,d.id,q,j,3,C.blue))); }); });
        window.EXPLAIN.parts.leaf(ctx, "label-widespread-forebrain-targets", 'label', () => (H.content(ctx,'Widespread forebrain targets',d.x,350,q,{align:'center',size:36})));
        window.EXPLAIN.parts.part(ctx, d.id, 'node', () => (H.node(ctx,d.x,490,55,d.id,q)));
        window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.cardName(ctx,[d.x,490],d.x-240,565,d.name,q)));
        window.EXPLAIN.parts.leaf(ctx, "label-loc", 'label', () => (H.content(ctx,d.loc,d.x+230,607,q,{align:'right',color:C.textDim})));
      }); });
    }
    window.EXPLAIN.parts.leaf(ctx, "label-selected-projections-schematic-not-an-exhaustive-wiring-map", 'label', () => (H.note(ctx,'Selected projections; schematic, not an exhaustive wiring map.',o)));
    H.end(ctx);
  }
  H.register('monoaminePathways',{draw});
})();
