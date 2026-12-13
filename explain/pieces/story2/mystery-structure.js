/* EXPLAIN.mysteryStructure.draw(ctx,V,{p,t,alpha,labels,highlight,reveal,evidence,question,solution,title,note}).
   reveal=0..1 is timeline-driven: links build, then interpretations crossfade.
   evidence: <=3 {id,label,observed,meaning,kind:'clue'|'redHerring'}.
   clue links support the solution; dashed red-herring links end at an explanation.
   Default is a toy key-copy puzzle, not a logically unique deduction. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
  const evidence=[
    {id:'wax',label:'Clue 1',observed:'Wax on the key.',meaning:'An impression.',kind:'clue'},
    {id:'candle',label:'Clue 2',observed:'Candle by the lock.',meaning:'A source of wax.',kind:'clue'},
    {id:'mud',label:'Red herring',observed:'Muddy boots. Ivo gardens.',meaning:'Garden explains mud.',kind:'redHerring'}
  ];
  function draw(ctx,V,options) {
    const o=K.state(options,{labels:'boolean'}),r=K.number(o.reveal,{min:0,max:1}), items=H.list(o.evidence,evidence,3);
    return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    H.title(ctx,o,'Mystery structure','Plant evidence, then change what it means');
    items.forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
      const x=60+i*400,p=R.progress(K.progress(o.p,{i,n:items.length,spread:.48})),hot=K.hot(o.highlight,{id:item.id}),red=item.kind==='redHerring';
      H.group(ctx,p,x+180,280,()=>{
        K.box(ctx,{x,y:169,w:360,h:235,fill:C.navy,stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
        H.icon(ctx,red?'eye':'lens',x+37,208,o.t+i);
        H.nameCall(ctx,o,{x:x+38,y:236,lx:x+80,ly:214,text:H.str(item.label),width:260,p,color:red?C.coral:C.amber});
        H.wrap(ctx,item.observed,x+22,284,316,2,{p});
        K.path(ctx,{points:[[x+24,394],[x+336,394]],stroke:F.rgba(C.blueLt,0.15),width:2,dash:[],part:H.linePart});
        if(!red && r>0.7) H.text(ctx,item.meaning,x+22,380,316,{p:F.seg(r,0.7,1),color:C.tealLt});
      });
      const path=[[x+180,408],[x+180,438],[red?1035:445,465]];
      R.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,path,F.ease.out(p)*r,{color:red?C.coral:C.amber,dash:red?[7,8]:undefined,width:3,head:9})));
      if(r>0) H.energy(ctx,x+180,438,o.t+i,r*p*0.5);
    }); });
    R.leaf(ctx,String("outcomes"),'region',()=> (H.group(ctx,o.p,640,536,()=>{
      R.fragment(ctx,'solution','card',null,()=> (K.box(ctx,{x:60,y:480,w:760,h:132,fill:C.navy,stroke:C.tealDk,radius:22,isolate:false,part:H.boxPart})));
      R.fragment(ctx,'red-herring','card',null,()=> (K.box(ctx,{x:860,y:480,w:360,h:132,fill:C.navy,stroke:C.dusk,radius:22,isolate:false,part:H.boxPart})));
      {
        const blend=F.ease.inOut(F.seg(r,0.35,1));
        ctx.save(); ctx.globalAlpha*=1-blend;
        R.fragment(ctx,'solution','card',null,()=> (H.wrap(ctx,H.str(o.question,'How was the key copied?'),86,532,708,2,{p:o.p,size:38}))); ctx.restore();
        ctx.save(); ctx.globalAlpha*=blend;
        R.fragment(ctx,'solution','card',null,()=> (H.wrap(ctx,H.str(o.solution,'The key was copied using a wax impression.'),86,532,708,2,{p:o.p,size:38}))); ctx.restore();
        const red=items.find(q=>q.kind==='redHerring');
        if(red) {
          const rb=F.ease.inOut(F.seg(r,0.7,1));
          ctx.save(); ctx.globalAlpha*=1-rb;
          R.fragment(ctx,'red-herring','card',null,()=> (H.wrap(ctx,'A misleading lead',882,529,316,2,{p:o.p}))); ctx.restore();
          ctx.save(); ctx.globalAlpha*=rb;
          R.fragment(ctx,'red-herring','card',null,()=> (H.wrap(ctx,red.meaning,882,529,316,2,{p:o.p}))); ctx.restore();
        } else R.fragment(ctx,'red-herring','card',null,()=> (H.wrap(ctx,'Revisit the clues',882,529,316,2,{p:o.p})));
      }
    })));
    if(o.labels) H.text(ctx,'Show decisive clues before the solution.',60,646,1160,{p:o.p});
    H.footer(ctx,o,'Toy example: these clues support, but do not prove, a solution.'); });
  }
  K.register('mysteryStructure',{draw,evidence});
})();
