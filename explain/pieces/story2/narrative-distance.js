/* EXPLAIN.narrativeDistance.draw(ctx,V,{p,t,alpha,labels,highlight,mode,distances,tenses,title,note}).
   mode: 'distance' (default) | 'tense'. distances: <=3 {id,label,text}.
   tenses: <=2 {id,label,before,verb,after}. Defaults keep the same tense while
   distance changes, then compare past/present verbs separately. No POV switch
   or automatic conjugation; custom examples are authored by the caller. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
  const distances=[
    {id:'distant',label:'Distant',text:'Mara was anxious about the door.'},
    {id:'closer',label:'Closer',text:'Mara felt her pulse quicken.'},
    {id:'close',label:'Close',text:'Locked. Of course. Now what?'}
  ];
  const tenses=[{id:'past',label:'Past tense',before:'Mara ',verb:'opened',after:' the door.'},
    {id:'present',label:'Present tense',before:'Mara ',verb:'opens',after:' the door.'}];
  function draw(ctx,V,options) {
    const o=K.state(options,{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    if(o.mode==='tense') {
      H.title(ctx,o,'Narrative tense','The same event, a different verb form');
      H.list(o.tenses,tenses,2).forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
        const x=60+i*600,p=R.progress(K.progress(o.p,{i,n:2,spread:.48})),hot=K.hot(o.highlight,{id:item.id});
        H.group(ctx,p,x+280,380,()=>{
          K.box(ctx,{x,y:179,w:560,h:412,fill:C.navy,stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
          H.icon(ctx,'document',x+46,225,o.t+i);
          H.nameCall(ctx,o,{x:x+46,y:251,lx:x+98,ly:230,text:H.str(item.label),width:400,p});
          {
            H.text(ctx,H.str(item.before),x+36,341,488,{p,size:42});
            H.text(ctx,H.str(item.verb),x+36,410,488,{p,size:48,weight:600,color:C.coral});
            H.text(ctx,H.str(item.after).trim(),x+36,479,488,{p,size:42});
          }
          K.path(ctx,{points:[[x+36,426],[x+240,426]],stroke:C.coral,dash:[],part:H.linePart});
          H.energy(ctx,x+500,538,o.t+i,hot||0.45);
        });
      }); });
      H.footer(ctx,o,'Tense alone does not set narrative distance.');
    } else {
      H.title(ctx,o,'Narrative distance','From narrated report toward a character’s experience');
      const items=H.list(o.distances,distances,3);
      items.forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
        const y=168+i*151,p=R.progress(K.progress(o.p,{i,n:items.length,spread:.48})),hot=K.hot(o.highlight,{id:item.id});
        H.group(ctx,p,640,y+64,()=>{
          K.box(ctx,{x:60,y,w:1160,h:128,fill:C.navy,stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
          const r=30-i*7;
          K.marker(ctx,{x:382,y:y+65,rx:34,fill:C.indigo,clampRadius:true,isolate:false,part:H.dotPart});
          ctx.strokeStyle=C.tealLt; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(382,y+65,r,0,F.TAU); R.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
          K.marker(ctx,{x:382,y:y+65,rx:5,fill:C.amber,clampRadius:true,isolate:false,part:H.dotPart}); H.energy(ctx,382,y+65,o.t+i,0.35+hot*0.4);
          H.nameCall(ctx,o,{x:342,y:y+65,lx:90,ly:y+45,text:H.str(item.label),width:230,p});
          H.wrap(ctx,item.text,455,y+51,720,2,{p,size:38});
        });
      }); });
      H.footer(ctx,o,'Distance is a spectrum; examples share a past-tense context.');
    }
    });
  }
  K.register('narrativeDistance',{draw,distances,tenses});
})();
