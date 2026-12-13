/* EXPLAIN.govTerritory.draw(ctx,V,{p,t,labels,highlight}). Three reusable
   ideal-type models. Highlight federal|unitary|confederal. Central/regional
   icons are symbolic, not equal populations, budgets or real boundaries.
   Federal enclosure = constitutional protection, NOT central delegation. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P}=window.EXPLAIN,F=window.FLAT,C=F.C;
  const models=[
    {id:'federal',title:'Federal',note:['Constitution protects','both levels of power']},
    {id:'unitary',title:'Unitary',note:['Centre can change','regional powers']},
    {id:'confederal',title:'Confederal',note:['Sovereign members','grant joint powers']},
  ];
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'});
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['Where does territorial power sit?',62,44,C.text],
      ['Simplified models; the amount of regional autonomy varies.',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    models.forEach((d,i)=>{ return P.part(ctx,d.id,'card',() => {
      const x=230+410*i,p=K.progress(s.p,{i:i+1,n:8}),q=K.progress(s.p,{i:i+4,n:8}),hot=K.hot(s.highlight,{id:d.id});
      K.paint(ctx,{p,anchor:[x-185+185,421.5],...H.pop},()=>
        K.box(ctx,{...H.cards[i%2?C.blue:C.teal][(hot)?1:0],x:-185,y:-272.5,w:370,h:545}));
       P.leaf(ctx,"label-d-title",'label',() => K.scope(ctx,{...H.row,label:d.title},()=>
        K.text(ctx,{text:d.title,x,y:196,p:P.progress(p),size:40,...H.center})));
      if(d.id==='federal') {
        // No arrow from central to regional government: both are protected by the constitution.
        ctx.save(); ctx.globalAlpha*=F.ease.out(q);ctx.setLineDash([7,7]);
        ctx.strokeStyle=F.rgba(C.blueLt,0.8);ctx.lineWidth=3;ctx.beginPath();F.rrect(ctx,x-162,220,324,348,20);ctx.stroke();ctx.restore();
      }
      H.icon(ctx,'building',x,277,80,p,s.t,hot);
      P.leaf(ctx,"label-callout",'label',() => H.nameCall(ctx,s,x+30,289,x-70,351,d.id==='confederal'?'Joint body':'Central',p));
      [-100,0,100].forEach((dx,j)=>{ return P.part(ctx,'local-government-' + j,'group',() => {
        const r=P.progress(F.stagger(q,j,3,0.3));
        H.icon(ctx,'building',x+dx,494,57,r,s.t,hot);
        if(d.id==='unitary') H.edge(ctx,[[x,383],[x+dx,438]],r,s.t,hot,j*0.3);
        if(d.id==='confederal') H.edge(ctx,[[x+dx,438],[x,383]],r,s.t,hot,j*0.3);
      }); });
       {
        P.leaf(ctx,"label-text",'label',() => { const text=d.id==='confederal'?'Member states':'Regions'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x,y:553,p:P.progress(q),...H.center})); });
        P.leaf(ctx,"label",'label',() => (d.note).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x,y:619+i*43,p:K.progress(s.p,{i:7,n:8}),...H.center}))));
      }
    }); });
    });
  }
  K.register('govTerritory',{draw,models});
})();
