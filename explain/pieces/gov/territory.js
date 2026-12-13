/* EXPLAIN.govTerritory.draw(ctx,V,{p,t,labels,highlight}). Three reusable
   ideal-type models. Highlight federal|unitary|confederal. Central/regional
   icons are symbolic, not equal populations, budgets or real boundaries.
   Federal enclosure = constitutional protection, NOT central delegation. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P,motion:M}=window.EXPLAIN,F=window.FLAT,C=F.C;
  const models=[
    {id:'federal',title:'Federal',note:['Constitution protects','both levels of power']},
    {id:'unitary',title:'Unitary',note:['Centre can change','regional powers']},
    {id:'confederal',title:'Confederal',note:['Sovereign members','grant joint powers']},
  ];
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'});
    // The site supplies build progress. Keep its clock, but draw the whole plate.
    const clock=s.p*16;
    s.p=1;s.t=16;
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
        // Freeze the original 16 s arrow artwork, including its terminal glint.
        // The shared mover supplies motion; the complete authority links stay put.
        if(d.id==='unitary') H.edge(ctx,[[x,383],[x+dx,438]],1,16,hot,j*.3);
        if(d.id==='confederal') H.edge(ctx,[[x+dx,438],[x,383]],1,16,hot,j*.3);
      }); });
       {
        P.leaf(ctx,"label-text",'label',() => { const text=d.id==='confederal'?'Member states':'Regions'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x,y:553,p:P.progress(q),...H.center})); });
        P.leaf(ctx,"label",'label',() => (d.note).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x,y:619+i*43,p:K.progress(s.p,{i:7,n:8}),...H.center}))));
      }
    }); });
    // Federal authority starts at the protective enclosure, independently at
    // both levels; there is deliberately no central-to-regional federal leg.
    M.mover(ctx,clock,{start:1.2,end:2.8,path:[[68,240],[230,240],[230,277]]});
    M.arrival(ctx,F.seg(clock,2.8,3.1),{x:230,y:277,r:48});
    M.mover(ctx,clock,{start:3.6,end:5.2,path:[[68,240],[68,450],[230,450],[230,494]]});
    M.arrival(ctx,F.seg(clock,5.2,5.5),{x:230,y:494,r:36});
    M.mover(ctx,clock,{start:6.6,end:9,path:[[640,383],[640,438],[640,494]],label:'powers'});
    M.arrival(ctx,F.seg(clock,9,9.3),{x:640,y:494,r:36});
    M.mover(ctx,clock,{start:10.5,end:12.9,path:[[1050,494],[1050,438],[1050,383]],label:'powers'});
    M.arrival(ctx,F.seg(clock,12.9,13.2),{x:1050,y:277,r:48});
    });
  }
  K.register('govTerritory',{draw,models});
})();
