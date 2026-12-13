/* EXPLAIN.worldsHistory.draw(ctx,V,{cursor:0..1,p,t,alpha,labels,highlight,
   parts,only,except,events:[{id,year,title,detail}],domain:[0,120]}).
   Four events max; years are fictional years since a founding, INCLUDING 0.
   Linear dates, alternate label lanes. Custom dates must be in domain;
   duplicate ids skipped; caller must space dates/labels and choose a domain.
   cursor omitted: t moves a reading marker (not historical playback speed).
   Parts: axis/unit, event-id/{date,title,detail}, cursor, title,note.
   Default dates are authored lore, not Earth history or inferred causation. */
(function(){'use strict';const K=window.EXPLAIN.kit,E=window.EXPLAIN,H=E.worldsKit,F=window.FLAT,C=F.C;
  const events=[{id:'founding',year:0,title:'Wells founded',detail:'Shared water'},
    {id:'charter',year:28,title:'Pass charter',detail:'Toll bargain'},
    {id:'closure',year:73,title:'Pass closes',detail:'Coastal trade'},
    {id:'accord',year:120,title:'New accord',detail:'Pass reopens'}];
  function model(o={}){o=o||{};let domain=Array.isArray(o.domain)&&o.domain.length===2&&o.domain.every(Number.isFinite)&&o.domain[1]>o.domain[0]?o.domain.slice():[0,120];const seen=new Set();
    const rows=(Array.isArray(o.events)?o.events:events).filter(e=>e&&typeof e.id==='string'&&/^[a-z][a-z0-9-]*$/.test(e.id)&&!['axis','cursor','title','note'].includes(e.id)&&Number.isFinite(e.year)&&e.year>=domain[0]&&e.year<=domain[1]&&!seen.has(e.id)&&seen.add(e.id)).slice(0,4).sort((a,b)=>a.year-b.year);
    return {domain,events:rows.map(e=>Object.assign({},e,{x:140+1000*(e.year-domain[0])/(domain[1]-domain[0])}))};
  }
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const m=model(s);
    H.heading(ctx,s,'A history that leaves consequences','Invented dates · horizontal spacing is elapsed time');
    H.scope(ctx,s,'axis','axis',(q,h)=>{
      H.paint(ctx,q,()=>H.line(ctx,[[140,387],[1140,387]],H.color(C.blueLt,h),4,q));
      H.text(ctx,s,'unit',(s.labels === false ? 'Years since founding' : 'Years since founding (year 0 exists)'),640,621,{align:'center',width:1100,color:C.textDim});
    });
    m.events.forEach((e,i)=>H.scope(ctx,s,e.id,'node',(q,h)=>{
      const upper=i%2===0,y=upper?245:488,lx=Math.max(190,Math.min(1090,e.x));
      H.paint(ctx,q,()=>{H.line(ctx,[[e.x,387],[e.x,upper?318:444],[lx,upper?318:444]],H.color(C.tealLt,h),2,q);H.dot(ctx,e.x,387,11,H.color(C.teal,h));});
      H.text(ctx,s,'date',String(e.year),lx,y,{align:'center',color:C.amber,width:300,weight:600});
      H.text(ctx,s,'title',H.str(e.title),lx,y+47,{align:'center',width:320});
      H.annotation(ctx,s,'detail',H.str(e.detail),lx,upper?194:582,{align:'center',width:330,color:C.textDim});
    },i,m.events.length));
    H.scope(ctx,s,'cursor','mark',(q,h)=>H.paint(ctx,q,()=>{const x=140+1000*(s.cursor===undefined?F.mod(s.t*.09,1):K.unit(s.cursor,0));H.poly(ctx,[[x-9,356],[x+9,356],[x,372]],H.color(C.amber,h));}));
  });}
  H.register('worldsHistory',{draw,model,events});
})();
