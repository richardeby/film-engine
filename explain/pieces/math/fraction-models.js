/* EXPLAIN.fractionModels.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'fraction'|'ratio',
   numerator:3,denominator:4,whole:80,ratio:[2,3]}).
   fraction: 0<=integer numerator<=denominator<=12; equal pie sectors and bars.
   ratio: two positive integer parts <=8; part-to-part and part-to-whole differ.
   highlight:'pie'|'bar'|'part'. model(o) exposes exact underlying quantities. */
(function(){
  'use strict';const F=FLAT,C=F.C,H=EXPLAIN.math;
  function model(o={}){
    const denominator=H.integer(o.denominator,4,1,12),numerator=H.integer(o.numerator,3,0,denominator),whole=H.limit(o.whole,80,0,10000);
    const ratio=Array.isArray(o.ratio)?o.ratio:[2,3],a=H.integer(ratio[0],2,1,8),b=H.integer(ratio[1],3,1,8);
    return{numerator,denominator,whole,fraction:numerator/denominator,percent:100*numerator/denominator,part:whole*numerator/denominator,a,b};
  }
  function draw(ctx,V,o={}){
    const s=H.begin(ctx,V,o);if(!s)return;const d=model(o);
    if(o.mode==='ratio'){
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Ratios compare parts','Part-to-part is different from part-to-whole.')));
      const total=d.a+d.b,width=1000/total;
      for(let i=0;i<total;i++)H.group(ctx,s,i,total,()=>window.EXPLAIN.parts.part(ctx, 'unit-'+(i+1), 'cell', () => (H.box(ctx,140+i*width,260,width-6,130,i<d.a?(window.EXPLAIN.parts.hot(null, s.highlight==='part')?C.coral:C.teal):C.blue,1,10))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,s,{x:140+d.a*width/2,y:320,lx:160,ly:200,text:'Teal: '+d.a,color:C.tealLt})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,s,{x:140+(d.a+d.b/2)*width,y:320,lx:850,ly:200,text:'Blue: '+d.b,color:C.blueLt})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,'Teal : blue = '+d.a+' : '+d.b,160,490,{size:42})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,'Teal / total = '+d.a+'/'+total+' ≈ '+H.fmt(100*d.a/total)+'%',160,560,{size:42})));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,s,'Equal-sized units. The whole contains '+total+' parts.')));
    }else{
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Fractions and percentages',d.numerator+'/'+d.denominator+' of the same whole')));
      const cx=285,cy=345,r=155; window.EXPLAIN.parts.fragment(ctx,'pie','region',null,()=>{}); window.EXPLAIN.parts.fragment(ctx,'bar','region',null,()=>{});
      for(let i=0;i<d.denominator;i++)H.group(ctx,s,i,d.denominator,()=>{
        const a=-Math.PI/2+i*F.TAU/d.denominator,b=a+F.TAU/d.denominator;
        window.EXPLAIN.parts.link(ctx,'sector-'+(i+1),'region','pie',()=>{window.EXPLAIN.parts.outline(ctx,[[cx,cy],...Array.from({length:33},(_,j)=>[cx+r*Math.cos(a+(b-a)*j/32),cy+r*Math.sin(a+(b-a)*j/32)]),[cx,cy]]);ctx.fillStyle=i<d.numerator?(window.EXPLAIN.parts.hot(null, s.highlight==='pie')?C.coral:C.teal):C.blue;
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a,b);ctx.closePath();window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));ctx.strokeStyle=C.navy;ctx.lineWidth=3;window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));});
        const w=560/d.denominator;window.EXPLAIN.parts.link(ctx, 'segment-'+(i+1), 'cell', 'bar', () => (H.box(ctx,580+i*w,270,w-3,120,i<d.numerator?(window.EXPLAIN.parts.hot(null, s.highlight==='bar')?C.coral:C.teal):C.blue,1,0)));
      });
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,s,{x:750,y:330,lx:620,ly:185,text:'Equal parts',color:C.amber})));
      const decimalExact=Math.abs(Number(d.fraction.toFixed(4))-d.fraction)<1e-12;
      const percentExact=Math.abs(Number(d.percent.toFixed(2))-d.percent)<1e-12;
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,d.numerator+'/'+d.denominator+(decimalExact?' = ':' ≈ ')+H.fmt(d.fraction,4)+(percentExact?' = ':' ≈ ')+H.fmt(d.percent,2)+'%',580,475,{size:42})));
      const answerExact=percentExact&&Math.abs(Number(d.part.toFixed(3))-d.part)<1e-12;
      const share=percentExact?H.fmt(d.percent)+'%':d.numerator+'/'+d.denominator;
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "worked-percent-example") ? H.text(ctx,s,share+' of '+H.fmt(d.whole)+(answerExact?' = ':' ≈ ')+H.fmt(d.part,3),580,545,{size:40}) : undefined)));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,s,'Teal is the selected share. Decimal labels may be rounded.')));
    }ctx.restore();
  }
  H.register('fractionModels',{draw,model});
})();
