/* EXPLAIN.frequency.draw(ctx,V,{p,t,labels,alpha,highlight,text,data})
   chart({text}) counts A-Z percentages; chart({data:[{label,value}]}) plots
   1..26 custom percentage categories. Default: conventional English frequencies.
   Values are percentages, not a universal language constant. highlight selects
   one bar; t supplies a slowly moving selection if highlight is omitted. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit;
  const ENGLISH=[8.167,1.492,2.782,4.253,12.702,2.228,2.015,6.094,6.966,0.153,0.772,4.025,2.406,
    6.749,7.507,1.929,0.095,5.987,6.327,9.056,2.758,0.978,2.360,0.150,1.974,0.074];
  function chart(o={}) { return H.result(()=>{
    let data,kind='English reference',count=0;
    if(o.data!==undefined){
      H.require(Array.isArray(o.data)&&o.data.length>0&&o.data.length<=26,'Provide 1 to 26 percentage categories.');
      H.require(o.data.every(d=>d&&typeof d.label==='string'&&d.label.length>=1&&d.label.length<=2&&Number.isFinite(d.value)&&d.value>=0&&d.value<=100),'Use short labels and values from 0 to 100.');
      data=o.data.map(d=>({label:d.label,value:d.value}));kind='Custom percentages';
    }else if(o.text!==undefined){
      const s=H.letters(o.text);count=s.length;H.require(count>0,'Enter text containing A-Z letters.');
      const counts=Array(26).fill(0);for(const c of s)counts[H.AZ.indexOf(c)]++;
      data=counts.map((n,i)=>({label:H.AZ[i],value:100*n/count}));kind='Observed sample: '+count+' letters';
    }else data=ENGLISH.map((value,i)=>({label:H.AZ[i],value}));
    return {data,kind,count};
  }); }
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;const m=chart(o),t=H.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Frequency analysis',m.error?'Letter counts':m.kind)));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    const n=m.data.length,w=1120/n,x=100,base=552,max=Math.max(15,Math.ceil(Math.max(...m.data.map(d=>d.value))/5)*5);
    if(!m.data.every(d=>H.fits(ctx,d.label,w-3))){H.error(ctx,o,'Use shorter labels or fewer categories.');H.end(ctx);return;}
    const active=H.index(o.highlight,n,o.text===undefined&&o.data===undefined?4:Math.floor(t*0.5)%n);
    for(const v of [0,max/2,max]){ const _partC2219 = window.EXPLAIN.parts.begin(ctx, 'tick-'+v, 'axis', undefined); try {
      const yy=base-v/max*300;
      ctx.save();ctx.globalAlpha*=F.ease.out(window.EXPLAIN.parts.progress(H.unit(window.EXPLAIN.parts.progress(o.p))));ctx.strokeStyle=F.rgba(C.blueLt,0.15);ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(1220,yy);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,String(v),96,yy+12,{size:36,align:'right',color:C.textDim})));
    } finally { window.EXPLAIN.parts.end(_partC2219); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'%',60,211,{color:C.textDim})));
    m.data.forEach((d,i)=>{ const _partC2614 = window.EXPLAIN.parts.begin(ctx, 'bar-'+d.label, 'bar', undefined); try {
      const b=window.EXPLAIN.parts.progress(H.build(o,i,n)),hh=d.value/max*300*F.ease.out(b),bw=Math.min(72,w-6),xx=x+i*w+(w-bw)/2;
      if(hh>0)window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,xx,base-hh,bw,hh,i===active?C.tealLt:C.teal,b,i===active?C.amber:null)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,d.label,x+(i+0.5)*w,600,window.EXPLAIN.parts.progress(b),{size:36,align:'center'})));
    } finally { window.EXPLAIN.parts.end(_partC2614); } });
    const d=m.data[active],xx=x+(active+0.5)*w,yy=base-d.value/max*300;
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'bar-'+d.label, () => (H.callout(ctx,o,{x:xx,y:yy,lx:650,ly:191,text:d.label+' = '+d.value.toFixed(1)+'%',sub:o.data!==undefined?'Supplied percentage':'Share of letters counted'})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Counts suggest substitutions; they do not prove them.',60,680)));
    H.end(ctx);
  }
  H.register('frequency',{draw,chart,ENGLISH});
})();
