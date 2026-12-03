/* EXPLAIN.chronology.draw(ctx,V,{range:[start,end],ticks:[years],
     eras:[{start,end,label,color?}],events:[{year,label,lane:-1|1,labelX?}],
     now?:civilYear}, {x:140,y:370,w:1000,p,t,alpha,labels,highlight:eventIndex,
     zoom:[start,end],z:0..1,overview:true}). Returns model or {error}.
   Civil integer years: -1=1 BCE, 1=1 CE; year zero is rejected. Intervals use
   YEAR STARTS, not exact calendar dates. toOrdinal/fromOrdinal/yearLabel exported.
   Zoom interpolates the visible range and preserves a context strip when requested.
   Events have authored lanes/labelX for legible layouts; no automatic collision solver. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.connect,C=F.C;
  const validYear=y=>Number.isSafeInteger(y)&&y!==0;
  const toOrdinal=y=>validYear(y)?(y<0?y+1:y):null;
  const fromOrdinal=y=>Number.isSafeInteger(y)?(y<=0?y-1:y):null;
  const yearLabel=y=>validYear(y)?Math.abs(y)+' '+(y<0?'BCE':'CE'):'Invalid year';
  function model(data={},o={}){
    const range=data.range;
    const validRange=r=>Array.isArray(r)&&r.length===2&&r.every(validYear)&&toOrdinal(r[1])>toOrdinal(r[0]);
    if(!validRange(range))return {error:'Use an increasing range without year zero'};
    if(o.zoom&&!validRange(o.zoom))return {error:'Invalid zoom range'};
    if(o.zoom&&(toOrdinal(o.zoom[0])<toOrdinal(range[0])||toOrdinal(o.zoom[1])>toOrdinal(range[1])))return {error:'Zoom must stay within the full range'};
    const events=H.list(data.events),eras=H.list(data.eras);
    if(events.some(e=>!e||!validYear(e.year))||H.list(data.ticks).some(y=>!validYear(y))||(data.now!==undefined&&!validYear(data.now)))return {error:'Dates must be integer years, excluding zero'};
    if(eras.some(e=>!e||!validRange([e.start,e.end])))return {error:'Each era needs increasing valid years'};
    const full=range.map(toOrdinal),target=(o.zoom||range).map(toOrdinal),z=F.ease.inOut(H.unit(o.z));
    const lo=F.lerp(full[0],target[0],z),hi=F.lerp(full[1],target[1],z);
    const position=y=>(toOrdinal(y)-lo)/(hi-lo);
    let ticks=data.ticks;
    if(!Array.isArray(ticks)){ticks=[];for(let i=0;i<=4;i++){const y=fromOrdinal(Math.round(F.lerp(lo,hi,i/4)));if(y!==null&&!ticks.includes(y))ticks.push(y);}}
    return {full,lo,hi,position,ticks:ticks.filter(y=>position(y)>=-1e-9&&position(y)<=1+1e-9),events,eras};
  }
  function draw(ctx,V,data={},o={}){
    const m=model(data,o);if(m.error)return H.notice(ctx,V,m.error,o);
    const q=H.state(o);if (!window.EXPLAIN.parts.build(q.p) ||!q.alpha)return m;
    const v=H.view(V),a=H.point([H.num(o.x,140),H.num(o.y,370)],v),w=H.pos(o.w,1000)*v.s;
    const X=y=>a[0]+w*m.position(y),y=a[1],p=q.p;
    ctx.save();ctx.globalAlpha*=q.alpha;
    m.eras.forEach((era,i)=>{ return window.EXPLAIN.parts.part(ctx, String(era.id==null?'era-'+(i+1):era.id), 'group', () => {
      const l=Math.max(0,m.position(era.start)),r=Math.min(1,m.position(era.end));if(r<=l)return;
      const ep=window.EXPLAIN.parts.progress(F.stagger(p,i,m.eras.length,0.3));ctx.save();ctx.globalAlpha*=F.ease.out(ep)*0.45;
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,a[0]+w*l,y-52,w*(r-l),104,12,H.color(era.color,i%2?C.blue:C.teal))));ctx.restore();
      if (era.label)window.EXPLAIN.parts.leaf(ctx, "label-era-label", 'label', () => (H.label(ctx,era.label,a[0]+w*(l+r)/2,y-14,ep,{align:'center'})));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[a[0],y],[a[0]+w,y]],C.blueLt,4,F.ease.out(p))));
    m.ticks.forEach(year=>{ return window.EXPLAIN.parts.part(ctx, String('axis-5-' + 'item'), 'axis', () => {const x=X(year);window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x,y],[x,y+14]],C.blueLt,3,F.ease.out(p))));
      window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,yearLabel(year),x,y+58,p,{align:'center'})));}); });
    m.events.forEach((ev,i)=>{ return window.EXPLAIN.parts.part(ctx, String(ev.id == null ? 'event-' + i : ev.id), 'mark', () => {
      const u=m.position(ev.year);if(u<0||u>1)return;
      const ep=window.EXPLAIN.parts.progress(F.stagger(p,i,m.events.length,0.45)),x=X(ev.year),lane=ev.lane===1?1:-1,ey=y+lane*128;
      const col=window.EXPLAIN.parts.hot(null, o.highlight===i)?C.coral:C.amber;
      // Attach the pin to the band boundary, never through the era caption.
      const root=y+lane*52;
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x,root],[x,F.lerp(root,ey,F.ease.out(ep))]],col,3)));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,ey,8*F.ease.back(ep,1.1),col)));
      if(q.labels){const lx=Number.isFinite(ev.labelX)?H.point([ev.labelX,0],v)[0]:x+22;
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.callout(ctx,ev.label,[x,ey],[lx,ey-24],ep,q.t,{color:col,side:ev.side||'right'})));}
    }); });
    if(data.now!==undefined){const u=m.position(data.now);if(u>=0&&u<=1){const x=X(data.now);
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x,y-95],[x,y+18]],C.coral,4,F.ease.out(p),[8,6])));
      if(q.labels)window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,'Now: '+yearLabel(data.now),x,y-112,p,{align:'center',color:C.coral})));}}
    if(o.overview&&o.zoom){const oy=y+218,ox=a[0],ow=w;
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[ox,oy],[ox+ow,oy]],C.blueLt,3,F.ease.out(p))));
      const l=(m.lo-m.full[0])/(m.full[1]-m.full[0]),r=(m.hi-m.full[0])/(m.full[1]-m.full[0]);
      ctx.save();ctx.globalAlpha*=0.5*F.ease.out(p);window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,ox+ow*l,oy-9,ow*(r-l),18,7,C.coral)));ctx.restore();
      {window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,yearLabel(data.range[0]),ox,oy+45,p)));window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,yearLabel(data.range[1]),ox+ow,oy+45,p,{align:'right'})));}
    }
    ctx.restore();return m;
  }
  H.register('chronology',{draw,model,toOrdinal,fromOrdinal,yearLabel});
})();
