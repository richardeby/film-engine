/* EXPLAIN.genreMap.draw(ctx, V, {p,t,alpha,labels,highlight,items,links,title,note}).
   items: up to 6 {id,label,promise,icon}; links: pairs of item ids (hybrids).
   Omit items for six common genre promises. highlight accepts shared forms.
   Icon names: lens, pulse, heart, star, planet, eye; others use a document.
   Positions are categorical, NOT a taxonomy, distance scale or exhaustive map. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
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
    const o=K.state(options,{labels:'boolean'}), items=H.list(o.items,defaults,6); return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    H.title(ctx,o,'Genre map','Common reader promises');
    R.part(ctx,String("hub"),'region',()=> (H.group(ctx,o.p,640,380,()=>{
      items.forEach((item,i)=>{ return R.part(ctx,String('item-'+(i+1)),'group',()=>{const [x,y]=position(i); K.path(ctx,{points:[[640,382],[x+180,y+105]],stroke:F.rgba(C.blueLt,0.2),width:2,dash:[],part:H.linePart});}); });
      K.marker(ctx,{x:640,y:382,rx:10,fill:C.teal,clampRadius:true,isolate:false,part:H.dotPart}); H.energy(ctx,640,382,o.t,0.6);
    })));
    items.forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
      const [x,y]=position(i), p=R.progress(K.progress(o.p,{i,n:items.length,spread:.48})), hot=K.hot(o.highlight,{id:item.id});
      H.group(ctx,p,x+180,y+102,()=>{
        K.box(ctx,{x,y,w:360,h:205,fill:F.mixHex(C.navy,C.tealDk,0.25),stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
        H.icon(ctx,item.icon,x+40,y+40,o.t+i,hot?C.coral:C.tealLt);
        H.nameCall(ctx,o,{x:x+40,y:y+65,lx:x+82,ly:y+45,text:H.str(item.label,'Category'),width:260,p,color:hot?C.coral:C.amber});
        (H.wrap(ctx,item.promise,x+24,y+117,312,2,{p}));
        if(hot) H.energy(ctx,x+332,y+177,o.t,hot);
      });
    }); });
    const links=Array.isArray(o.links)?o.links.slice(0,6):[];
    links.forEach(pair=>{ return R.part(ctx,String(pair[0]+'-to-'+pair[1]),'edge',()=>{
      if(!Array.isArray(pair)) return;
      const a=items.findIndex(q=>q.id===pair[0]), b=items.findIndex(q=>q.id===pair[1]);
      if(a<0||b<0||a===b) return;
      const A=position(a), B=position(b), p=Math.min(R.progress(K.progress(o.p,{i:a,n:items.length,spread:.48})),R.progress(K.progress(o.p,{i:b,n:items.length,spread:.48})));
      // Hybrid connections route through the gap between rows, clear of text.
      const ay=A[1]<300?A[1]+205:A[1], by=B[1]<300?B[1]+205:B[1];
      const path=F.poly([[A[0]+180,ay],[A[0]+180,382],[B[0]+180,382],[B[0]+180,by]]);
      K.path(ctx,{points:F.sub(path,0,F.ease.out(p)),stroke:F.rgba(C.coral,p),dash:[6,7],part:H.linePart});
    }); });
    H.footer(ctx,o,'Simplified promises; genres overlap and can combine.'); });
  }
  K.register('genreMap',{draw,defaults});
})();
