/* EXPLAIN.plotWeave.draw(ctx,V,{p,t,alpha,labels,highlight,playhead,threads,scenes,links,title,note}).
   threads: <=3 {id,label}; scenes: <=6 {thread,label} in presentation order.
   links: <=6 {from,to} scene indices: an authored consequence, NOT mere proximity.
   playhead=0..1, default mod(t/8,1); highlights use thread ids. x is ordinal scene
   order, never duration; all lanes have equal visual weight. Unmatched threads
   and invalid links are skipped. Data is not modified. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
  const threads=[{id:'A',label:'A · Theft'},{id:'B',label:'B · Trust'},{id:'C',label:'C · Debt'}];
  const scenes=[{thread:'A',label:'Loss'},{thread:'B',label:'Pact'},{thread:'A',label:'Lead'},
    {thread:'C',label:'Debt'},{thread:'B',label:'Trust'},{thread:'A',label:'Choice'}];
  const links=[{from:1,to:2},{from:3,to:5},{from:4,to:5}];
  const colors=[C.tealLt,C.blueLt,C.teal];
  function draw(ctx,V,options) {
    const o=K.state(options,{labels:'boolean'}),ts=H.list(o.threads,threads,3),ss=H.list(o.scenes,scenes,6),ls=H.list(o.links,links,6);
    const u=K.number(o.playhead,{fallback:F.mod(o.t/8,1),min:0,max:1}),xAt=i=>350+(ss.length>1?i/(ss.length-1):0.5)*805;
    const lane=id=>ts.findIndex(q=>q.id===id),yAt=i=>240+i*126;
    return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    H.title(ctx,o,'Weaving A, B and C plots','Alternate threads; connect their consequences');
    ts.forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
      const p=R.progress(K.progress(o.p,{i,n:ts.length,spread:.48})),y=yAt(i),hot=K.hot(o.highlight,{id:item.id});
      H.group(ctx,p,640,y,()=>{
        K.box(ctx,{x:60,y:y-44,w:1160,h:88,fill:C.navy,stroke:hot?C.coral:undefined,radius:22,isolate:false,part:H.boxPart});
        H.nameCall(ctx,o,{x:288,y,lx:84,ly:y-9,text:H.str(item.label),width:190,p,color:colors[i]});
        K.path(ctx,{points:[[327,y],[1180,y]],stroke:F.rgba(colors[i],0.4),width:4,dash:[],part:H.linePart});
        H.energy(ctx,327+853*u,y,o.t+i,hot?0.8:0.28);
      });
    }); });
    ls.forEach((link,i)=>{ return R.part(ctx,String('scene-'+(link.from+1)+'-to-scene-'+(link.to+1)),'edge',()=>{
      if(!Number.isInteger(link.from)||!Number.isInteger(link.to)) return;
      const a=ss[link.from],b=ss[link.to]; if(!a||!b||link.from===link.to) return;
      const ai=lane(a.thread),bi=lane(b.thread); if(ai<0||bi<0) return;
      const p=Math.min(R.progress(K.progress(o.p,{i:ai,n:ts.length,spread:.48})),R.progress(K.progress(o.p,{i:bi,n:ts.length,spread:.48})));
      const pts=[[xAt(link.from),yAt(ai)],[xAt(link.from)+30,yAt(ai)-55],[xAt(link.to)-30,yAt(bi)-55],[xAt(link.to),yAt(bi)]];
      R.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,pts,p,{color:C.amber,width:3,head:9})));
      if(i===0) H.callout(ctx,o,{x:(xAt(link.from)+xAt(link.to))/2,y:(yAt(ai)+yAt(bi))/2-40,
        lx:800,ly:176,text:'Shared consequence',width:410,p});
    }); });
    ss.forEach((item,i)=>{ return R.fragment(ctx,String(item.thread+'/scene-'+(item.id||item.label||i+1)),'group',String(item.thread),()=>{
      const row=lane(item.thread); if(row<0) return;
      const p=R.progress(K.progress(o.p,{i,n:ss.length,spread:.48})),x=xAt(i),y=yAt(row);
      H.group(ctx,p,x,y,()=>{
        K.marker(ctx,{x,y,rx:17,fill:C.ink,clampRadius:true,isolate:false,part:H.dotPart}); K.marker(ctx,{x,y,rx:11,fill:colors[row],clampRadius:true,isolate:false,part:H.dotPart});
        if(Math.round(u*Math.max(0,ss.length-1))===i) {H.energy(ctx,x,y,o.t,1); R.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx,x,y,18,32,F.mod(o.t*0.6,1),C.amber,2)));}
        K.path(ctx,{points:[[x,540],[x,561]],stroke:F.rgba(colors[row],0.5),dash:[],part:H.linePart});
        {
          H.text(ctx,H.str(item.thread),x,597,130,{p,align:'center',weight:600,color:colors[row]});
          H.text(ctx,H.str(item.label),x,639,140,{p,align:'center'});
        }
      });
    }); });
    H.nameCall(ctx,o,{x:285,y:582,lx:60,ly:604,text:'Scene order',width:210,p:o.p});
    H.footer(ctx,o,'One possible weave; spacing is not scene duration.'); });
  }
  K.register('plotWeave',{draw,threads,scenes,links});
})();
