/* EXPLAIN.govTerritory.draw(ctx,V,{p,t,labels,highlight}). Three reusable
   ideal-type models. Highlight federal|unitary|confederal. Central/regional
   icons are symbolic, not equal populations, budgets or real boundaries.
   Federal enclosure = constitutional protection, NOT central delegation. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=EX.govKit,F=window.FLAT,C=F.C;
  const models=[
    {id:'federal',title:'Federal',note:['Constitution protects','both levels of power']},
    {id:'unitary',title:'Unitary',note:['Centre can change','regional powers']},
    {id:'confederal',title:'Confederal',note:['Sovereign members','grant joint powers']},
  ];
  function draw(ctx,V,o={}) {
    const s=K.begin(ctx,V,o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'Where does territorial power sit?','Simplified models; the amount of regional autonomy varies.')));
    models.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, String(d.id), 'card', () => {
      const x=230+410*i,p=window.EXPLAIN.parts.progress(K.part(s,i+1)),q=window.EXPLAIN.parts.progress(K.part(s,i+4)),hot=K.hot(s,d.id);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,x-185,149,370,545,p,i%2?C.blue:C.teal,hot)));
       window.EXPLAIN.parts.leaf(ctx, "label-d-title", 'label', () => (K.text(ctx,d.title,x,196,p,{size:40,align:'center'})));
      if(d.id==='federal') {
        // No arrow from central to regional government: both are protected by the constitution.
        ctx.save(); ctx.globalAlpha*=F.ease.out(q);ctx.setLineDash([7,7]);
        ctx.strokeStyle=F.rgba(C.blueLt,0.8);ctx.lineWidth=3;ctx.beginPath();F.rrect(ctx,x-162,220,324,348,20);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));ctx.restore();
      }
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,'building',x,277,80,p,s.t,hot)));
      window.EXPLAIN.parts.leaf(ctx, "label-callout", 'label', () => (K.nameCall(ctx,s,x+30,289,x-70,351,d.id==='confederal'?'Joint body':'Central',null,p)));
      [-100,0,100].forEach((dx,j)=>{ return window.EXPLAIN.parts.part(ctx, String('local-government-' + j), 'group', () => {
        const r=window.EXPLAIN.parts.progress(F.stagger(q,j,3,0.3));
        window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,'building',x+dx,494,57,r,s.t,hot)));
        if(d.id==='unitary') window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[x,383],[x+dx,438]],r,s.t,hot,j*0.3)));
        if(d.id==='confederal') window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[x+dx,438],[x,383]],r,s.t,hot,j*0.3)));
      }); });
       {
        window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,d.id==='confederal'?'Member states':'Regions',x,553,q,{align:'center'})));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,d.note,x,619,window.EXPLAIN.parts.progress(K.part(s,7)),{align:'center',leading:43})));
      }
    }); });
    K.end(ctx);
  }
  K.register('govTerritory',{draw,models});
})();
