/* EXPLAIN.geologicTime.draw(ctx, V, {p,t,alpha,labels,highlight,zoom})
   zoom 0: Earth context + expanded Phanerozoic; 1: expanded Mesozoic.
   highlight uses interval ids. Optional range:[olderMa,youngerMa] overrides
   the expanded window. band(ctx,items,rect,range,o) accepts arbitrary dated
   intervals {id,name,older,younger,color}. Ma = million years ago.
   Frozen educational boundary convention: see FACTS-DINO.md; not a live ICS chart. */
(function () {
  'use strict';
  const F = window.FLAT, E = window.EXPLAIN, H = E.dinoHelpers, C = F.C,K=E.kit;
  const row = (id, name, older, younger, color) => ({id, name, older, younger, color});
  const eons = [row('hadean','Hadean',4540,4000,C.dusk),row('archean','Archean',4000,2500,C.blue),row('proterozoic','Proterozoic',2500,538.8,C.teal),row('phanerozoic','Phanerozoic',538.8,0,C.blueLt)];
  const eras = [row('paleozoic','Paleozoic',538.8,251.9,C.blue),row('mesozoic','Mesozoic',251.9,66,C.teal),row('cenozoic','Cenozoic',66,0,C.dusk)];
  const periods = [
    row('cambrian','Cambrian',538.8,485.4,C.blue),row('ordovician','Ordovician',485.4,443.8,C.teal),
    row('silurian','Silurian',443.8,419.2,C.dusk),row('devonian','Devonian',419.2,358.9,C.blue),
    row('carboniferous','Carboniferous',358.9,298.9,C.teal),row('permian','Permian',298.9,251.9,C.dusk),
    row('triassic','Triassic',251.9,201.4,C.blue),row('jurassic','Jurassic',201.4,145,C.teal),
    row('cretaceous','Cretaceous',145,66,C.blue),row('paleogene','Paleogene',66,23.03,C.dusk),
    row('neogene','Neogene',23.03,2.58,C.teal),row('quaternary','Quaternary',2.58,0,C.blue)
  ];
  const xAt = (age, range, x, w) => x + (range[0] - age) / (range[0] - range[1]) * w;
  const fmt = (n) => { const rounded=Math.round(n*100)/100; return Number.isInteger(rounded)?rounded.toFixed(1):String(rounded); };
  function band(ctx, items, rect, range, o = {}) {
    if (!Array.isArray(items) || !range || !Number.isFinite(range[0]) || !Number.isFinite(range[1]) || range[0] <= range[1]) return;
    const [x,y,w,h] = rect;
    items.forEach((a,i) => { return window.EXPLAIN.parts.part(ctx, a.id, 'region', () => {
      if (!Number.isFinite(a.older) || !Number.isFinite(a.younger)) return;
      const older = Math.min(range[0],a.older), younger = Math.max(range[1],a.younger);
      if (older <= younger) return;
      const left=xAt(older,range,x,w), right=xAt(younger,range,x,w), width=right-left;
      const q=window.EXPLAIN.parts.progress(F.stagger(H.progress(o),i,items.length,0.35));
      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx,left,y,q,() => {
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,0,width,h,a.color || C.teal,Math.min(8,width/2))));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0,0],[0,h]],C.navy,2)));
        window.EXPLAIN.parts.leaf(ctx, a.id, 'mark', () => (H.emphasis(ctx,1,1,Math.max(0,width-2),h-2,H.hi(o,a.id),H.time(o))));
        if (o.bandText !== false) {
          ctx.font=F.font(36);
          if (width > ctx.measureText(a.name).width + 22) window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.label(ctx,a.name,width/2,38,q,{align:'center',color:C.text})));
          const dates=fmt(a.older)+'–'+fmt(a.younger);
          if (h>=100 && width>ctx.measureText(dates).width+22) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,dates,width/2,84,q,{align:'center',color:C.text})));
        }
      },false)));
    }); });
  }
  function draw(ctx,V,o={}) {
    if (!H.begin(ctx,V,o)) return;
    const p=H.progress(o),z=F.ease.inOut(K.unit(o.zoom,0)),t=H.time(o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Earth: 4.54 billion years','Rounded boundary convention · older → younger',o)));
    band(ctx,eons,[90,220,1100,60],[4540,0],Object.assign({},o,{labels:false,bandText:false}));
    {
      const names=[['Hadean','4.54–4.00 Ga',60,160,'right'],['Archean','4.00–2.50 Ga',310,326,'right'],['Proterozoic','2.50–0.539 Ga',650,160,'right'],['Phanerozoic','538.8–0 Ma',1210,326,'left']];
      eons.forEach((a,i)=> { return window.EXPLAIN.parts.link(ctx, "caption", 'label', a.id, () => {const n=names[i];window.EXPLAIN.parts.leaf(ctx, "label-n-0", 'label', () => (o.labels!==false ? H.call(ctx,xAt((a.older+a.younger)/2,[4540,0],90,1100),250,n[2],n[3],n[0],n[1],window.EXPLAIN.parts.progress(F.stagger(p,i,4)),{side:n[4],t}) : F.label(ctx,n[0],n[2],n[3],F.seg(window.EXPLAIN.parts.progress(F.stagger(p,i,4)),0.42,1),{size:36,weight:600,align:n[4]==='left'?'right':'left',alpha:1})));}); });
    }
    const supplied=Array.isArray(o.range)&&o.range.length===2&&Number.isFinite(o.range[0])&&Number.isFinite(o.range[1])&&o.range[0]>o.range[1];
    const range=supplied?o.range:[F.lerp(538.8,251.9,z),F.lerp(0,66,z)];
    if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,'Expanded window: '+fmt(range[0])+'–'+fmt(range[1])+' Ma',60,425,p)));
    band(ctx,eras,[90,450,1100,54],range,o);
    band(ctx,periods,[90,525,1100,z<0.5&&!supplied?86:104],range,o);
    if(o.labels!==false) {
      window.EXPLAIN.parts.leaf(ctx, "label-ga-billion-years-ago-ma-million-years-ago", 'label', () => (H.label(ctx,'Ga = billion years ago; Ma = million years ago',60,686,p,{color:C.textDim})));
      if(z<0.5&&!supplied) window.EXPLAIN.parts.leaf(ctx, "label-eras-above-periods-below-zoom-for-narrow-labels", 'label', () => (H.label(ctx,'Eras above; periods below. Zoom for narrow labels.',60,670-24,p,{size:36,color:C.textDim})));
    }
    ctx.restore();
  }
  K.register('geologicTime',{draw,band,eons,eras,periods,xAt});
window.EXPLAIN.parts.attach(window.EXPLAIN.geologicTime, 'geologicTime', 4, ['band']);
})();
