/* [astro2] EXPLAIN.cosmicInventory.draw(ctx,V,{p,t,alpha,labels,title,
     highlight:'ordinary'|'darkMatter'|'darkEnergy', data, heading, subtitle, note}).
   Default: today's rounded Lambda-CDM mass-energy budget, 5/27/68 percent.
   Reusable composition chart: data accepts 1..6 {key,label,value,color,sub};
   invalid/nonpositive values are discarded, valid values normalized to 100%.
   .normalize(data) returns NEW entries {key,label,value,color,sub,fraction}.
   Arc lengths encode fractions exactly at p=1. Reveal p changes arc visibility,
   never the displayed percentage. No historical evolution is implied by t. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  const defaults = [
    {key: 'ordinary', label: 'Ordinary matter', value: 5, color: C.tealLt, sub: 'Atoms and their particles'},
    {key: 'darkMatter', label: 'Dark matter', value: 27, color: C.blue, sub: 'Gravitates; nature unknown'},
    {key: 'darkEnergy', label: 'Dark energy', value: 68, color: C.coral, sub: 'Accelerated expansion'}
  ];
  function normalize(data) {
    let rows = Array.isArray(data) ? data.filter(d => d && typeof d.label === 'string' && Number.isFinite(d.value) && d.value > 0).slice(0, 6) : [];
    if (!rows.length) rows = defaults;
    const max = Math.max(...rows.map(d => d.value)), total = rows.reduce((n, d) => n + d.value / max, 0);
    return rows.map((d, i) => ({key: typeof d.key === 'string' ? d.key : String(i), label: d.label, sub: typeof d.sub === 'string' ? d.sub : '',
      value: d.value, color: A.col(d.color, [C.tealLt, C.blue, C.coral, C.amber, C.teal, C.blueLt][i]), fraction: (d.value / max) / total}));
  }
  function draw(ctx, V, o = {}) {
    const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{
      const custom = Array.isArray(s.data) && s.data.some(d => d && typeof d.label === 'string' && Number.isFinite(d.value) && d.value > 0), rows = normalize(s.data);
      K.scope(ctx,O.heading,() => (A.title(ctx, s, s.heading || (custom ? 'Composition' : 'What is the universe made of?'),
        s.subtitle || (custom ? 'Proportions of the supplied total' : 'Today’s cosmic mass–energy density'))));
      const cx = 370, cy = 365, r = 172; let start = -Math.PI / 2;
      rows.forEach((d, i) => { return K.scope(ctx,{id:d.key,kind:'row',naming:'legacy'},() => {
        const arc = d.fraction * F.TAU, b = K.progress(s.p || bd(s.p),{...O.progress,i:i,n:rows.length}), mid = start + arc / 2;
        if (b > 0) {
          ctx.save(); ctx.lineCap = 'butt'; ctx.lineWidth = 80; ctx.strokeStyle = d.color;
          ctx.beginPath(); ctx.arc(cx, cy, r, start, start + arc * F.ease.out(b)); ctx.stroke(); ctx.restore();
          const light = K.hot(s.highlight,{id:d.key,arrays:'map'});
          if (light > 0) {
            ctx.save(); ctx.strokeStyle = F.rgba(C.text, light * (0.65 + 0.1 * Math.sin(s.t * 2))); ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(cx, cy, r + 47, start + Math.min(0.01, arc / 4), start + arc - Math.min(0.01, arc / 4)); ctx.stroke(); ctx.restore();
          }
        }
        const ly = rows.length <= 3 ? 218 + i * 165 : 195 + i * 78;
        const pct = (d.fraction * 100).toFixed(custom ? 1 : 0);
        K.scope(ctx,O.callout,() => (A.callout(ctx, s, `${d.label} ${custom ? '' : '≈'}${pct}%`, rows.length <= 3 ? d.sub : '', cx + r * Math.cos(mid), cy + r * Math.sin(mid), 770, ly,
          {color: d.color, i, n: rows.length})));
        start += arc;
      }); });
      K.scope(ctx,O.text,() => (A.text(ctx, s, custom ? 'Total' : 'Today', cx, cy + 12, {size: 44, align: 'center'})));
      K.scope(ctx,{...O.label,id:"note"},() => (A.note(ctx, s, s.note || (custom ? 'User-supplied proportions; total normalized.' : 'Rounded ΛCDM estimates; tiny radiation share omitted.'))));
    });
  }
  K.register('cosmicInventory',{draw, normalize, defaults});
})();
