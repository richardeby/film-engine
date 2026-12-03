/* EXPLAIN.comparisons.draw(ctx,V,data,o={p,t,alpha,labels,highlight:index,...}).
   data.type='size': items:[{label,value}], unit, shape:'circle'|'square'. Values
     are DIAMETERS / SIDE LENGTHS, never areas/volumes. Shared linear scale.
     o={x:140,y:520,w:1000,maxHeight:270,scaleValue:1,scaleX:900,scaleY:195}.
   type='count': {value,perDot:1000000,unit:'people',label:'Example',shape:'dot'|'block'};
     o={x:170,y:260,columns:10,gap:52,r:16,maxMarks:400}. Fractions fill exact
     angular AREA for dots or width for blocks. Counter sums revealed mark fractions.
   type='powers': {range:[-3,3],unit:'m',items:[{value,label,lane:-1|1}]};
     o={x:140,y:390,w:1000}. Horizontal ladder; position is log10(value), only >0.
   Model returns scales/fractions/log positions. Counts over the explicit mark limit
   show an error; change the unit key instead of silently omitting quantities. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.connect,C=F.C;
  function model(d={},o={}){
    const type=d.type||'size';
    if(type==='size'){
      const items=H.list(d.items);
      if(!items.length||items.some(i=>!i||!Number.isFinite(i.value)||i.value<0))return {error:'Sizes need finite nonnegative lengths'};
      const max=Math.max(...items.map(i=>i.value)),cell=H.pos(o.w,1000)/items.length;
      const scale=Math.min(H.pos(o.maxHeight,270),cell*0.72)/(max||1);
      return {type,items,scale,cell};
    }
    if(type==='count'){
      if(!Number.isFinite(d.value)||d.value<0||!Number.isFinite(d.perDot)||d.perDot<=0)return {error:'Counts need value >= 0 and perDot > 0'};
      const units=d.value/d.perDot,n=Math.ceil(units-1e-12),limit=Math.min(2000,Math.floor(H.pos(o.maxMarks,400)));
      if(!Number.isFinite(units)||n>limit)return {error:'Too many marks; increase the value per mark'};
      return {type,units,n,fractions:Array.from({length:n},(_,i)=>Math.max(0,Math.min(1,units-i)))};
    }
    if(type==='powers'){
      const r=d.range||[-3,3],items=H.list(d.items);
      if(!Array.isArray(r)||r.length!==2||!r.every(Number.isInteger)||r[1]<=r[0]||r[1]-r[0]>12||r[0]<-300||r[1]>300)return {error:'Choose 1 to 12 finite decades'};
      if(items.some(i=>!i||!Number.isFinite(i.value)||i.value<=0||Math.log10(i.value)<r[0]||Math.log10(i.value)>r[1]))return {error:'Log items must be positive and within range'};
      return {type,range:r,items,position:value=>(Math.log10(value)-r[0])/(r[1]-r[0])};
    }
    return {error:'Unknown comparison type'};
  }
  const superscript=n=>String(n).split('').map(c=>({'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'})[c]).join('');
  function draw(ctx,V,d={},o={}){
    const m=model(d,o);if(m.error)return H.notice(ctx,V,m.error,o);const q=H.state(o),v=H.view(V);if (!window.EXPLAIN.parts.build(q.p) ||!q.alpha)return m;
    ctx.save();ctx.globalAlpha*=q.alpha;
    if(m.type==='size'){
      const a=H.point([H.num(o.x,140),H.num(o.y,520)],v);
      m.items.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx, String(item.id==null?'item-'+(i+1):item.id), 'group', () => {
        const p=F.ease.out(window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.items.length,0.4))),size=item.value*m.scale*p*v.s,x=a[0]+m.cell*(i+0.5)*v.s;
        if(d.shape==='square')window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,x-size/2,a[1]-size,size,size,0,i%2?C.blue:C.teal)));
        else window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,a[1]-size/2,size/2,i%2?C.blue:C.teal)));
        if(window.EXPLAIN.parts.hot(null, o.highlight===i))window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x-size/2,a[1]+8],[x+size/2,a[1]+8]],C.coral,4)));
        {window.EXPLAIN.parts.leaf(ctx, "label-item-label", 'label', () => (H.label(ctx,item.label,x,a[1]+52,q.p,{align:'center'})));
          window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,H.format(item.value*p,2)+' '+(d.unit||'units'),x,a[1]-size-22,q.p,{align:'center'})));}
      }); });
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[a[0],a[1]],[a[0]+H.pos(o.w,1000)*v.s,a[1]]],C.blueLt,2,F.ease.out(q.p))));
      const value=H.pos(o.scaleValue,1),b=H.point([H.num(o.scaleX,900),H.num(o.scaleY,195)],v),len=value*m.scale*v.s;
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[b[0],b[1]-8],[b[0],b[1]],[b[0]+len,b[1]],[b[0]+len,b[1]-8]],C.blueLt,4,F.ease.out(q.p))));
      window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,H.format(value,2)+' '+(d.unit||'units'),b[0]+len/2,b[1]-20,q.p,{align:'center'})));
    }else if(m.type==='count'){
      const a=H.point([H.num(o.x,170),H.num(o.y,260)],v),cols=Math.max(1,Math.floor(H.pos(o.columns,10))),gap=H.pos(o.gap,52)*v.s,r=H.pos(o.r,16)*v.s;
      let shown=0;
      m.fractions.forEach((fraction,i)=>{ return window.EXPLAIN.parts.part(ctx, String('fraction-' + i), 'group', () => {
        const p=F.ease.out(window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.n,0.65))),f=fraction*p,x=a[0]+i%cols*gap,y=a[1]+Math.floor(i/cols)*gap;
        shown+=f;const color=window.EXPLAIN.parts.hot(null, o.highlight===i)?C.coral:C.teal;
        ctx.save();ctx.globalAlpha*=F.ease.out(q.p)*0.25;
        if(d.shape==='block')window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,x-r,y-r,2*r,2*r,0,C.blueLt)));else window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,y,r,C.blueLt)));ctx.restore();
        if(f>0){if(d.shape==='block')window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,x-r,y-r,2*r*f,2*r,0,color)));
          else{ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,r,-Math.PI/2,-Math.PI/2+F.TAU*f);ctx.closePath();window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));}}
      }); });
      {const key='1 '+(d.shape==='block'?'block':'dot')+' = '+H.format(d.perDot,6)+' '+(d.unit||'units');
        window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,key,a[0]-r,a[1]-70,q.p,{color:C.textDim})));
        if (q.labels) window.EXPLAIN.parts.leaf(ctx, "label-q-p", 'label', () => (H.label(ctx,'Shown: '+H.format(shown*d.perDot,6)+' '+(d.unit||'units'),a[0]-r,a[1]+Math.ceil(m.n/cols)*gap+52,q.p)));}
    }else{
      const a=H.point([H.num(o.x,140),H.num(o.y,390)],v),w=H.pos(o.w,1000)*v.s,n=m.range[1]-m.range[0];
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[a[0],a[1]],[a[0]+w,a[1]]],C.blueLt,4,F.ease.out(q.p))));
      for(let e=m.range[0];e<=m.range[1];e++){ const _partToken18 = window.EXPLAIN.parts.begin(ctx, 'power-' + e, 'group'); try {
        const i=e-m.range[0],x=a[0]+w*i/n,p=window.EXPLAIN.parts.progress(F.stagger(q.p,i,n+1,0.4));
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[x,a[1]-18],[x,a[1]+18]],C.blueLt,3,F.ease.out(p))));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,'10'+superscript(e),x,a[1]+66,p,{align:'center'})));
        if (i<n)window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,'×10',x+w/n/2,a[1]-30,p,{align:'center',color:C.textDim})));
      } finally { window.EXPLAIN.parts.end(_partToken18); } }
      m.items.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx, String(item.id==null?'item-'+(i+1):item.id), 'group', () => {const x=a[0]+m.position(item.value)*w,p=window.EXPLAIN.parts.progress(F.stagger(q.p,i,m.items.length,0.4)),y=a[1]+(item.lane===1?150:-125);
        const labelX=item.lane===1?x+56:x,route=item.lane===1?[[x,a[1]],[labelX,a[1]+25],[labelX,y-18]]:[[x,a[1]],[x,y]];
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,route,window.EXPLAIN.parts.hot(null, o.highlight===i)?C.coral:C.amber,3,F.ease.out(p))));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,a[1],7*F.ease.back(p),C.amber)));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,item.label+' · '+H.format(item.value,6)+' '+(d.unit||'units'),labelX,y+(item.lane===1?30:-16),p,{align:'center'})));}); });
    }
    ctx.restore();return m;
  }
  H.register('comparisons',{draw,model,superscript});
})();
