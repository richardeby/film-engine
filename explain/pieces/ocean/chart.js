/* EXPLAIN.oceanChart.draw(ctx,V,{data:[{label:'A',value:2},...],
   box:[180,200,900,350], domain:[0,4], ticks:[0,2,4], connect:false,
   unit:'', title:'', p:1,t:0,labels:true,highlight:'A',alpha:1}).
   A reusable categorical dot chart; any finite scalar values, including
   negatives. Values always retain their true positions while marks fade/pop.
   Default domain includes zero; explicit domains are displayed as supplied.
   Out-of-domain marks are omitted, not silently clamped. Empty/malformed
   data is safe. Labels should be short; caller controls box and category count.
   layout(o) returns validated data, domain and plotting coordinates. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.oceanHelpers, C = F.C;
  function layout(o = {}) {
    const data = (Array.isArray(o.data) ? o.data : []).filter(d => d && Number.isFinite(d.value)).map(d => ({label:String(d.label === undefined ? '' : d.label), value:d.value}));
    const b = Array.isArray(o.box) && o.box.length === 4 && o.box.every(Number.isFinite) && o.box[2] > 0 && o.box[3] > 0 ? o.box : [180,200,900,350];
    let lo = Math.min(0, ...data.map(d=>d.value)), hi = Math.max(0, ...data.map(d=>d.value));
    if (Array.isArray(o.domain) && o.domain.length === 2 && o.domain.every(Number.isFinite) && o.domain[1] > o.domain[0]) [lo,hi] = o.domain;
    if (hi === lo) hi = lo + 1;
    const at = (i,v) => [b[0] + b[2] * (i+0.5)/Math.max(1,data.length), b[1] + b[3]*(1-(v-lo)/(hi-lo))];
    return {data,box:b,domain:[lo,hi],at};
  }
  function draw(ctx, V, options = {}) {
    const o = H.options(options), L = layout(o), [x,y,w,h] = L.box, [lo,hi] = L.domain;
    if (!H.begin(ctx,V,o)) return;
    window.EXPLAIN.parts.part(ctx,String("axes"),'region',()=> (H.item(ctx,o,0,1,x,y,()=> {
      H.path(ctx,[[x,y],[x,y+h],[x+w,y+h]],C.blueLt,3);
      const ticks = Array.isArray(o.ticks) ? o.ticks.filter(Number.isFinite) : [lo,(lo+hi)/2,hi];
      ticks.filter(v=>v>=lo && v<=hi).forEach(v=> { return window.EXPLAIN.parts.part(ctx,String(v),'axis',()=>{
        const yy=L.at(0,v)[1]; H.path(ctx,[[x,yy],[x+w,yy]],F.rgba(C.blueLt,0.18),2);
        H.content(ctx,o,String(+v.toFixed(3)),x-18,yy+12,{align:'right'});
      }); });
    })));
    L.data.forEach((d,i)=>window.EXPLAIN.parts.part(ctx,String(d.label),'group',()=> (H.item(ctx,o,i,L.data.length,...L.at(i,d.value),p=> {
      if (d.value < lo || d.value > hi) return;
      const a=L.at(i,d.value), c=H.color(o,d.label,C.tealLt);
      if(o.connect && i>0 && L.data[i-1].value>=lo && L.data[i-1].value<=hi) H.path(ctx,[L.at(i-1,L.data[i-1].value),a],C.teal,4);
      H.dot(ctx,a[0],a[1],10*F.ease.back(p),c);
      if(H.highlight(o,d.label)>0)H.ellipse(ctx,a[0],a[1],16+Math.sin(o.t*2),16+Math.sin(o.t*2),F.rgba(C.coral,0.6),false,2);
      H.content(ctx,o,String(d.value)+(o.unit || ''),a[0],a[1]-22,{align:'center'});
      H.content(ctx,o,d.label,a[0],y+h+54,{align:'center'});
    }))));
    if(o.title) H.text(ctx,o,o.title,x,y-48);
    ctx.restore();
  }
  H.register('oceanChart',{draw,layout});
})();
