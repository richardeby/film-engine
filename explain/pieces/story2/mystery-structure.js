/* EXPLAIN.mysteryStructure.draw(ctx,V,{p,t,alpha,labels,highlight,reveal,evidence,question,solution,title,note}).
   reveal=0..1 is timeline-driven: links build, then interpretations crossfade.
   evidence: <=3 {id,label,observed,meaning,kind:'clue'|'redHerring'}.
   clue links support the solution; dashed red-herring links end at an explanation.
   Default is a toy key-copy puzzle, not a logically unique deduction. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.story2, C=F.C;
  const evidence=[
    {id:'wax',label:'Clue 1',observed:'Wax on the key.',meaning:'An impression.',kind:'clue'},
    {id:'candle',label:'Clue 2',observed:'Candle by the lock.',meaning:'A source of wax.',kind:'clue'},
    {id:'mud',label:'Red herring',observed:'Muddy boots. Ivo gardens.',meaning:'Garden explains mud.',kind:'redHerring'}
  ];
  function draw(ctx,V,options) {
    const o=H.state(options),r=H.unit(o.reveal), items=H.list(o.evidence,evidence,3);
    if(!H.begin(ctx,V,o)) return;
    H.title(ctx,o,'Mystery structure','Plant evidence, then change what it means');
    items.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx,String(item.id),'group',()=>{
      const x=60+i*400,p=window.EXPLAIN.parts.progress(H.part(o,i,items.length)),hot=H.hot(o,item.id),red=item.kind==='redHerring';
      H.group(ctx,p,x+180,280,()=>{
        H.box(ctx,x,169,360,235,C.navy,hot?C.coral:C.dusk);
        H.icon(ctx,red?'eye':'lens',x+37,208,o.t+i);
        H.nameCall(ctx,o,{x:x+38,y:236,lx:x+80,ly:214,text:H.str(item.label),width:260,p,color:red?C.coral:C.amber});
        H.wrap(ctx,item.observed,x+22,284,316,2,{p});
        H.line(ctx,[[x+24,394],[x+336,394]],F.rgba(C.blueLt,0.15),2);
        if(!red && r>0.7) H.text(ctx,item.meaning,x+22,380,316,{p:F.seg(r,0.7,1),color:C.tealLt});
      });
      const path=[[x+180,408],[x+180,438],[red?1035:445,465]];
      window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,path,F.ease.out(p)*r,{color:red?C.coral:C.amber,dash:red?[7,8]:undefined,width:3,head:9})));
      if(r>0) H.energy(ctx,x+180,438,o.t+i,r*p*0.5);
    }); });
    window.EXPLAIN.parts.leaf(ctx,String("outcomes"),'region',()=> (H.group(ctx,o.p,640,536,()=>{
      window.EXPLAIN.parts.fragment(ctx,'solution','card',null,()=> (H.box(ctx,60,480,760,132,C.navy,C.tealDk)));
      window.EXPLAIN.parts.fragment(ctx,'red-herring','card',null,()=> (H.box(ctx,860,480,360,132,C.navy,C.dusk)));
      {
        const blend=F.ease.inOut(F.seg(r,0.35,1));
        ctx.save(); ctx.globalAlpha*=1-blend;
        window.EXPLAIN.parts.fragment(ctx,'solution','card',null,()=> (H.wrap(ctx,H.str(o.question,'How was the key copied?'),86,532,708,2,{p:o.p,size:38}))); ctx.restore();
        ctx.save(); ctx.globalAlpha*=blend;
        window.EXPLAIN.parts.fragment(ctx,'solution','card',null,()=> (H.wrap(ctx,H.str(o.solution,'The key was copied using a wax impression.'),86,532,708,2,{p:o.p,size:38}))); ctx.restore();
        const red=items.find(q=>q.kind==='redHerring');
        if(red) {
          const rb=F.ease.inOut(F.seg(r,0.7,1));
          ctx.save(); ctx.globalAlpha*=1-rb;
          window.EXPLAIN.parts.fragment(ctx,'red-herring','card',null,()=> (H.wrap(ctx,'A misleading lead',882,529,316,2,{p:o.p}))); ctx.restore();
          ctx.save(); ctx.globalAlpha*=rb;
          window.EXPLAIN.parts.fragment(ctx,'red-herring','card',null,()=> (H.wrap(ctx,red.meaning,882,529,316,2,{p:o.p}))); ctx.restore();
        } else window.EXPLAIN.parts.fragment(ctx,'red-herring','card',null,()=> (H.wrap(ctx,'Revisit the clues',882,529,316,2,{p:o.p})));
      }
    })));
    if(o.labels) H.text(ctx,'Show decisive clues before the solution.',60,646,1160,{p:o.p});
    H.footer(ctx,o,'Toy example: these clues support, but do not prove, a solution.'); H.end(ctx);
  }
  EX.mysteryStructure={draw,evidence}; window.EXPLAIN.parts.attach(EX.mysteryStructure,'mysteryStructure'); EX.pieces.mysteryStructure=EX.mysteryStructure;
})();
