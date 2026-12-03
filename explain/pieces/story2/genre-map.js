/* EXPLAIN.genreMap.draw(ctx, V, {p,t,alpha,labels,highlight,items,links,title,note}).
   items: up to 6 {id,label,promise,icon}; links: pairs of item ids (hybrids).
   Omit items for six common genre promises. highlight accepts shared forms.
   Icon names: lens, pulse, heart, star, planet, eye; others use a document.
   Positions are categorical, NOT a taxonomy, distance scale or exhaustive map. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.story2, C=F.C;
  const defaults=[
    {id:'mystery',label:'Mystery',promise:'A puzzle to solve',icon:'lens'},
    {id:'thriller',label:'Thriller',promise:'Suspense under threat',icon:'pulse'},
    {id:'romance',label:'Romance',promise:'Love is central; optimistic ending',icon:'heart'},
    {id:'fantasy',label:'Fantasy',promise:'Wonder through the impossible',icon:'star'},
    {id:'scienceFiction',label:'Science fiction',promise:'Speculation and consequences',icon:'planet'},
    {id:'horror',label:'Horror',promise:'Fear, dread or the uncanny',icon:'eye'}
  ];
  const position=i=>[60+(i%3)*400,160+Math.floor(i/3)*245];
  function draw(ctx,V,options) {
    const o=H.state(options), items=H.list(o.items,defaults,6); if(!H.begin(ctx,V,o)) return;
    H.title(ctx,o,'Genre map','Common reader promises');
    window.EXPLAIN.parts.part(ctx,String("hub"),'region',()=> (H.group(ctx,o.p,640,380,()=>{
      items.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx,String('item-'+(i+1)),'group',()=>{const [x,y]=position(i); H.line(ctx,[[640,382],[x+180,y+105]],F.rgba(C.blueLt,0.2),2);}); });
      H.dot(ctx,640,382,10,C.teal); H.energy(ctx,640,382,o.t,0.6);
    })));
    items.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx,String(item.id),'group',()=>{
      const [x,y]=position(i), p=window.EXPLAIN.parts.progress(H.part(o,i,items.length)), hot=H.hot(o,item.id);
      H.group(ctx,p,x+180,y+102,()=>{
        H.box(ctx,x,y,360,205,F.mixHex(C.navy,C.tealDk,0.25),hot?C.coral:C.dusk);
        H.icon(ctx,item.icon,x+40,y+40,o.t+i,hot?C.coral:C.tealLt);
        H.nameCall(ctx,o,{x:x+40,y:y+65,lx:x+82,ly:y+45,text:H.str(item.label,'Category'),width:260,p,color:hot?C.coral:C.amber});
        (H.wrap(ctx,item.promise,x+24,y+117,312,2,{p}));
        if(hot) H.energy(ctx,x+332,y+177,o.t,hot);
      });
    }); });
    const links=Array.isArray(o.links)?o.links.slice(0,6):[];
    links.forEach(pair=>{ return window.EXPLAIN.parts.part(ctx,String(pair[0]+'-to-'+pair[1]),'edge',()=>{
      if(!Array.isArray(pair)) return;
      const a=items.findIndex(q=>q.id===pair[0]), b=items.findIndex(q=>q.id===pair[1]);
      if(a<0||b<0||a===b) return;
      const A=position(a), B=position(b), p=Math.min(window.EXPLAIN.parts.progress(H.part(o,a,items.length)),window.EXPLAIN.parts.progress(H.part(o,b,items.length)));
      // Hybrid connections route through the gap between rows, clear of text.
      const ay=A[1]<300?A[1]+205:A[1], by=B[1]<300?B[1]+205:B[1];
      const path=F.poly([[A[0]+180,ay],[A[0]+180,382],[B[0]+180,382],[B[0]+180,by]]);
      H.line(ctx,F.sub(path,0,F.ease.out(p)),F.rgba(C.coral,p),3,[6,7]);
    }); });
    H.footer(ctx,o,'Simplified promises; genres overlap and can combine.'); H.end(ctx);
  }
  EX.genreMap={draw,defaults}; window.EXPLAIN.parts.attach(EX.genreMap,'genreMap'); EX.pieces.genreMap=EX.genreMap;
})();
