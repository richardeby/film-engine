/* EXPLAIN.charts.draw(ctx,V,data,o). data.type='bars'|'line'|'donut'|'stacked'.
   bars/donut: {values:[{label,value,color?}],unit:'kg'}; bars values may be signed.
   line/stacked: {series:[{name,color?,values:[{x,y}]}],xUnit:'s',unit:'kg'}.
   All x values strictly increase. Stacks are nonnegative and share x samples.
   o={x:160,y:280,w:960,h:260,p:1,t:0,alpha:1,labels:true,highlight:index,
      yDomain?:[min,max],xDomain?:[min,max],digits:0,counters:true,
      callout:{index:barIndex|undefined,series:0,point:sampleIndex,x,y,text?,side?}}.
   Callout x/y are authored world coordinates; no automatic collision solver.
   donut uses o={cx:410,cy:380,r:170,hole:0.54,legendX:730,legendY:250}.
   No numeric overshoot: bars grow from zero; lines/areas reveal exact data;
   donut reveals fixed final proportions, never renormalizes partial wedges.
   charts.model(data,o) exposes validated domains, total and interpolation.
   No error bars, missing samples, dates, dual axes, percentages stacks or log axes. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.connect,C=F.C;
  const palette=[C.teal,C.blue,C.coral,C.tealLt,C.blueLt];
  const col=(entry,i)=>H.color(entry.color,palette[i%palette.length]);
  function sample(values,x){
    if(x<=values[0].x)return values[0].y;
    for(let i=1;i<values.length;i++)if(x<=values[i].x){const a=values[i-1],b=values[i];return F.lerp(a.y,b.y,(x-a.x)/(b.x-a.x));}
    return values[values.length-1].y;
  }
  function model(d={},o={}){
    const type=d.type||'bars',series=H.list(d.series),values=H.list(d.values);
    if(!['bars','line','donut','stacked'].includes(type))return {error:'Unknown chart type'};
    let ys=[],xs=[];
    if(type==='bars'||type==='donut'){
      if(!values.length||values.some(v=>!v||!Number.isFinite(v.value)))return {error:'Chart needs finite values'};
      ys=values.map(v=>v.value);
      if(type==='donut'&&(ys.some(v=>v<0)||!Number.isFinite(ys.reduce((a,b)=>a+b,0))||ys.reduce((a,b)=>a+b,0)<=0))return {error:'Donut needs nonnegative values and a positive total'};
    }else{
      if(!series.length||series.some(s=>!s||!Array.isArray(s.values)||s.values.length<2))return {error:'Each series needs at least two samples'};
      for(const s of series){for(let i=0;i<s.values.length;i++){const v=s.values[i];
        if(!v||!Number.isFinite(v.x)||!Number.isFinite(v.y)||(i>0&&v.x<=s.values[i-1].x))return {error:'Use finite samples with increasing x'};
      }xs.push(...s.values.map(v=>v.x));ys.push(...s.values.map(v=>v.y));}
      if(type==='stacked'){
        if(ys.some(y=>y<0))return {error:'Stacked areas need nonnegative values'};
        const first=series[0].values;
        if(series.some(s=>s.values.length!==first.length||s.values.some((v,i)=>v.x!==first[i].x)))return {error:'Stacked series must share x samples'};
        ys=first.map((v,i)=>series.reduce((sum,s)=>sum+s.values[i].y,0));
        if(ys.some(y=>!Number.isFinite(y)))return {error:'Stack totals are too large'};
      }
    }
    const total=values.reduce((s,v)=>s+v.value,0);
    if(type==='donut')return {type,values,total,series:[]};
    let lo=Math.min(0,...ys),hi=Math.max(0,...ys);if(lo===hi)hi=lo+1;
    const step=Math.pow(10,Math.floor(Math.log10((hi-lo)/4))),nice=Math.ceil((hi-lo)/4/step)*step;
    const yd=o.yDomain||[Math.floor(lo/nice)*nice,Math.ceil(hi/nice)*nice];
    if(!Array.isArray(yd)||yd.length!==2||!yd.every(Number.isFinite)||yd[1]<=yd[0]||yd[0]>lo||yd[1]<hi)return {error:'Y domain must include zero and every value'};
    const xd=o.xDomain||(xs.length?[Math.min(...xs),Math.max(...xs)]:[0,values.length]);
    if(!Array.isArray(xd)||xd.length!==2||!xd.every(Number.isFinite)||!Number.isFinite(xd[1]-xd[0])||xd[1]<=xd[0]||(xs.length&&(xd[0]>Math.min(...xs)||xd[1]<Math.max(...xs))))return {error:'X domain must contain all samples'};
    return {type,values,series,total,yd,xd,sample};
  }
  function axes(ctx,b,m,d,q,o){return window.EXPLAIN.parts.part(ctx,"axes",'axis',()=>{
    const X=x=>b.x+(x-m.xd[0])/(m.xd[1]-m.xd[0])*b.w,Y=y=>b.y+b.h-(y-m.yd[0])/(m.yd[1]-m.yd[0])*b.h;
    const valueBoxes=[];
    if(m.type==='bars'&&o.counters!==false){ctx.save();ctx.font=F.font(36);
      m.values.forEach((v,i)=>{ return window.EXPLAIN.parts.part(ctx, String('bar-' + (v.id == null ? i : v.id)), 'bar', () => {const value=v.value*F.ease.out(window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.values.length,0.45)));
        const x=b.x+b.w/m.values.length*(i+0.5),y=Y(value),baseline=v.value<0?Math.min(y+42,b.y+b.h-14):y-16;
        const half=ctx.measureText(H.format(value,H.num(o.digits))).width/2+12;
        valueBoxes.push([x-half,baseline-40,x+half,baseline+10]);}); });ctx.restore();}
    for(let i=0;i<=4;i++){ const _partToken1 = window.EXPLAIN.parts.begin(ctx, 'y-tick-' + i, 'group'); try {
      const value=F.lerp(m.yd[0],m.yd[1],i/4),y=Y(value);
      // Leave real gaps behind counting labels instead of drawing grid through type.
      const gaps=valueBoxes.filter(r=>y>=r[1]&&y<=r[3]).sort((a,b)=>a[0]-b[0]);let left=b.x;
      ctx.save();ctx.globalAlpha*=0.12;
      for(const gap of gaps){ const _partToken3 = window.EXPLAIN.parts.begin(ctx, 'axis-gap-' + gap, 'group'); try {if(gap[0]>left)window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[left,y],[Math.min(gap[0],b.x+b.w),y]],C.blueLt,1,F.ease.out(q.p))));left=Math.max(left,gap[2]);} finally { window.EXPLAIN.parts.end(_partToken3); } }
      if(left<b.x+b.w)window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[left,y],[b.x+b.w,y]],C.blueLt,1,F.ease.out(q.p))));ctx.restore();
      window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,H.tick(value),b.x-22,y+12,q.p,{align:'right',color:C.textDim})));
    } finally { window.EXPLAIN.parts.end(_partToken1); } }
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[b.x,b.y],[b.x,b.y+b.h]],C.blueLt,3,F.ease.out(q.p))));
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[b.x,Y(0)],[b.x+b.w,Y(0)]],C.blueLt,3,F.ease.out(q.p))));
    {window.EXPLAIN.parts.leaf(ctx, "label-b-x", 'label', () => (H.label(ctx,d.unit||'units',b.x,b.y-35,q.p,{color:C.textDim})));
      if(m.type!=='bars'){for(let i=0;i<=4;i++){ const _partToken11 = window.EXPLAIN.parts.begin(ctx, 'x-tick-' + i, 'group'); try {const value=F.lerp(m.xd[0],m.xd[1],i/4),x=X(value);
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x,b.y+b.h],[x,b.y+b.h+10]],C.blueLt,2,F.ease.out(q.p))));
        window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,H.tick(value),x,b.y+b.h+49,q.p,{align:'center',color:C.textDim})));} finally { window.EXPLAIN.parts.end(_partToken11); } }
        window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,d.xUnit||'x units',b.x+b.w/2,b.y+b.h+96,q.p,{align:'center',color:C.textDim})));}}
    return {X,Y};
  });}
  function legend(ctx,b,m,q){return window.EXPLAIN.parts.part(ctx,"legend",'legend',()=>{
    // A colour key is diagram content.
    m.series.forEach((s,i)=>{ return window.EXPLAIN.parts.part(ctx, String('series-' + i), 'region', () => {const x=b.x+i*b.w/m.series.length;
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,x,b.y-119,22,22,6,col(s,i))));window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,s.name||'Series '+(i+1),x+34,b.y-96,q.p)));}); });
  });}
  function callout(ctx,V,at,c,p,t,text){
    if(!c||p<=0)return;
    const label=H.point([H.num(c.x,840),H.num(c.y,230)],V);
    window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.callout(ctx,c.text||text,at,label,p,t,{side:c.side||'right',color:C.coral,size:36})));
  }
  function donut(ctx,V,m,d,o,q){
    const v=H.view(V),a=H.point([H.num(o.cx,410),H.num(o.cy,380)],v),r=H.pos(o.r,170)*v.s,inner=r*H.unit(o.hole,0.54);
    const lx=H.point([H.num(o.legendX,730),0],v)[0],ly=H.point([0,H.num(o.legendY,250)],v)[1],limit=F.TAU*F.ease.out(q.p);
    let angle=0,shown=0;
    m.values.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx, String('slice-' + (item.id == null ? i : item.id)), 'bar', () => {
      const span=item.value/m.total*F.TAU,visible=Math.max(0,Math.min(span,limit-angle));
      if(visible>0){const start=angle-Math.PI/2,end=start+visible;ctx.fillStyle=col(item,i);ctx.beginPath();ctx.arc(a[0],a[1],r,start,end);
        if(inner>0){ctx.arc(a[0],a[1],inner,end,start,true);}else ctx.lineTo(a[0],a[1]);ctx.closePath();window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
        if(window.EXPLAIN.parts.hot(null, o.highlight===i)){ctx.strokeStyle=C.coral;ctx.lineWidth=4;ctx.beginPath();ctx.arc(a[0],a[1],r+8,start,end);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));}}
      shown+=visible/F.TAU*m.total;
      {const p=window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.values.length,0.35));window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,lx,ly+i*105-24,24,24,6,col(item,i))));
        window.EXPLAIN.parts.leaf(ctx, "label-item-label", 'label', () => (H.label(ctx,item.label,lx+40,ly+i*105,p)));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,H.format(item.value,H.num(o.digits))+' '+(d.unit||'units')+' · '+H.format(item.value/m.total*100,1)+'%',lx+40,ly+i*105+44,p,{color:C.textDim})));}
      angle+=span;
    }); });
    if(q.labels&&o.counters!==false&&inner>0){window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,H.format(shown,H.num(o.digits)),a[0],a[1]+3,q.p,{align:'center',size:44})));
      window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,q.p===1?'total':'revealed',a[0],a[1]+48,q.p,{align:'center',color:C.textDim})));}
  }
  function draw(ctx,V,d={},o={}){
    const m=model(d,o);if(m.error)return H.notice(ctx,V,m.error,o);const q=H.state(o);if (!window.EXPLAIN.parts.build(q.p) ||!q.alpha)return m;
    ctx.save();ctx.globalAlpha*=q.alpha;
    if(m.type==='donut'){donut(ctx,V,m,d,o,q);ctx.restore();return m;}
    const b=H.box(V,Object.assign({y:280,w:960,h:260},o)),{X,Y}=axes(ctx,b,m,d,q,o),base=Y(0);
    if(m.type==='bars'){
      const cell=b.w/m.values.length,bw=cell*0.58;
      m.values.forEach((v,i)=>{ return window.EXPLAIN.parts.part(ctx, String('bar-' + (v.id == null ? i : v.id)), 'bar', () => {
        const p=F.ease.out(window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.values.length,0.45))),value=v.value*p,x=b.x+cell*(i+0.5),y=Y(value),h=Math.abs(y-base);
        if(h>0){const fill=ctx.createLinearGradient(x,Math.min(y,base),x,Math.max(y,base));
          fill.addColorStop(0,F.mixHex(col(v,i),C.blueLt,0.22));fill.addColorStop(1,F.mixHex(col(v,i),C.navy,0.14));
          ctx.fillStyle=fill;ctx.beginPath();F.rrect(ctx,x-bw/2,Math.min(y,base),bw,h,Math.min(12,h/2));window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));}
        if(window.EXPLAIN.parts.hot(null, o.highlight===i)&&p>0)window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x-bw/2-8,y],[x+bw/2+8,y]],C.coral,4)));
        {window.EXPLAIN.parts.leaf(ctx, "label-v-label", 'label', () => (H.label(ctx,v.label,x,b.y+b.h+54,q.p,{align:'center'})));
          if(o.counters!==false)window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,H.format(value,H.num(o.digits)),x,v.value<0?Math.min(y+42,b.y+b.h-14):y-16,q.p,{align:'center'})));}
        if(q.labels&&o.callout&&o.callout.index===i){const cp=F.seg(window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.values.length,0.45)),0.7,1);
          callout(ctx,V,[x+bw/2-12,y],o.callout,cp,q.t,H.format(value,H.num(o.digits))+' '+(d.unit||'units'));}
      }); });
    }else if(m.type==='line'){
      legend(ctx,b,m,q);
      m.series.forEach((s,i)=>{ return window.EXPLAIN.parts.part(ctx, String('series-' + i), 'region', () => {
        const p=F.ease.out(window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.series.length,0.3))),pts=s.values.map(v=>[X(v.x),Y(v.y)]),P=F.poly(pts);
        const hasCallout=q.labels&&o.callout&&H.num(o.callout.series,0)===i&&Number.isInteger(o.callout.point)&&o.callout.point>=0&&o.callout.point<pts.length;
        const c=window.EXPLAIN.parts.hot(null, o.highlight===i)&&!hasCallout?C.coral:col(s,i);window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,pts,c,5,p)));
        P.L.forEach((len,j)=>{ return window.EXPLAIN.parts.part(ctx, String('point-' + j), 'group', () => {if(p>0&&len<=P.len*p)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,pts[j][0],pts[j][1],6,c)));}); });
        if(hasCallout&&p>0&&P.L[o.callout.point]<=P.len*p){
          const j=o.callout.point,at=pts[j];window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glow(ctx,at[0],at[1],30,C.coral,0.2)));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,at[0],at[1],8,C.coral)));
          if(q.labels)callout(ctx,V,at,o.callout,F.seg(p,P.L[j]/(P.len||1),1),q.t,H.format(s.values[j].y,H.num(o.digits))+' '+(d.unit||'units'));}
        if(p>0&&P.len){const at=F.at(P,p),value=m.yd[0]+(b.y+b.h-at[1])/b.h*(m.yd[1]-m.yd[0]);
          if(window.EXPLAIN.parts.hot(null, o.highlight===i)&&!hasCallout)window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.ring(ctx,at[0],at[1],9,24,F.mod(q.t*0.8,1),C.coral,2)));
          if(q.labels&&o.counters!==false)window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,H.format(value,H.num(o.digits)),b.x+b.w-20,b.y-35-i*45,q.p,{align:'right',color:c})));}
      }); });
    }else{
      legend(ctx,b,m,q);const p=F.ease.out(q.p),first=m.series[0].values,cumulative=first.map(()=>0);
      ctx.save();ctx.beginPath();ctx.rect(b.x,b.y,b.w*p,b.h);if(!EX.parts.enabled(ctx))ctx.clip();
      m.series.forEach((s,i)=>{ return window.EXPLAIN.parts.part(ctx, String('series-' + i), 'region', () => {
        const bottom=s.values.map((v,j)=>[X(v.x),Y(cumulative[j])]);s.values.forEach((v,j)=>{cumulative[j]+=v.y;});
        const top=s.values.map((v,j)=>[X(v.x),Y(cumulative[j])]);
        const cut=b.x+b.w*F.ease.out(EX.parts.progress(q.p));
        const trim=pts=>{const out=[];for(let j=0;j<pts.length;j++){const v=pts[j];if(v[0]<=cut)out.push(v);else{if(j){const a=pts[j-1];out.push([cut,F.lerp(a[1],v[1],(cut-a[0])/(v[0]-a[0]))]);}break;}}return out;};
        const shownTop=EX.parts.enabled(ctx)?trim(top):top,shownBottom=EX.parts.enabled(ctx)?trim(bottom):bottom;ctx.fillStyle=col(s,i);ctx.beginPath();F.line(ctx,shownTop.concat(shownBottom.reverse()));ctx.closePath();window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,shownTop,window.EXPLAIN.parts.hot(null, o.highlight===i)?C.coral:C.blueLt,window.EXPLAIN.parts.hot(null, o.highlight===i)?4:1)));
      }); });ctx.restore();
      if(q.labels&&o.counters!==false){const x=F.lerp(m.xd[0],m.xd[1],p),hasData=x>=first[0].x&&x<=first[first.length-1].x;
        if(hasData){const value=m.series.reduce((sum,s)=>sum+sample(s.values,x),0);
          window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,'Total: '+H.format(value,H.num(o.digits)),b.x+b.w-15,b.y-35,q.p,{align:'right'})));}}
    }
    ctx.restore();return m;
  }
  H.register('charts',{draw,model,sample});
})();
