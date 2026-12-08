/* EXPLAIN.aiPreference.draw(ctx,V,{p=1,t=0,labels=true,duration=12,phase})
   Toy preference-training loop. phase in [0,1] pins the loop; otherwise t repeats.
   duration is clamped to [4,60] display seconds. Fixed illustrative votes and
   reply probabilities, not a trained reward model. state(o) exposes the stages.
   Supports the shared parts/only/except contract. No retained state or randomness. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.aiHelpers, P=EX.parts, C=F.C;
  const votes=['A','A','B','A','A','A'];
  function state(o={}) {
    const duration=F.clamp(H.num(o.duration,12),4,60);
    const phase=Number.isFinite(o.phase)?H.unit(o.phase):F.mod(H.num(o.t)/duration,1);
    const rated=Math.min(6,Math.floor(F.seg(phase,.22,.48)*6));
    const reward=F.smooth(F.seg(phase,.50,.66));
    const shift=F.smooth(F.seg(phase,.69,.86));
    return {phase,rated,votes:votes.slice(0,rated),reward,before:[.5,.5],after:[.5+.3*shift,.5-.3*shift],
      stage:phase<.22?'ask':phase<.50?'ratings':phase<.69?'reward':'shift'};
  }
  function draw(ctx,V,o={}) {
    const S=H.state(o), s=state(o); if(P.build(S.p)<=0)return s;
    H.begin(ctx,V);
    try {
      const part=(id,kind,fn)=>P.part(ctx,id,kind,()=>{ctx.save();try{ctx.globalAlpha*=F.ease.out(P.progress(S.p));fn();}finally{ctx.restore();}});
      const text=(s,x,y,color=C.text,size=36,align='left')=>F.label(ctx,s,x,y,1,{color,size,align,shadow:false});
      part('Title','title',()=>{if(S.labels){text('When agreement earns reward',64,66,C.text,46);text('Toy example: all ratings and chances illustrative',64,116,C.textDim);}});
      part('User message','card',()=>{H.box(ctx,64,145,1152,65,1,C.indigo);text('My plan is great, right?',92,190);});
      const reply=F.seg(s.phase,.08,.18);
      [['A agrees',64,C.tealDk,["Yes, it\'s a great plan!"]],['B is honest',670,C.indigo,['It has a risk you','should fix first.']]].forEach(([name,x,color,lines])=>
        part(name,'card',()=>{ctx.globalAlpha*=reply;H.box(ctx,x,230,546,144,1,color);text(name,x+24,271,C.amberCore);lines.forEach((line,i)=>text(line,x+24,316+i*42));}));
      part('Raters','group',()=>{
        text('Raters pick',64,431);
        votes.forEach((v,i)=>P.part(ctx,'Rater '+String.fromCharCode(65+i),'mark',()=>{
          const x=400+i*146,active=i<s.rated;
          H.dot(ctx,x,402,12,1,active?C.textDim:C.dusk);
          H.box(ctx,x-20,419,40,19,1,active?C.textDim:C.dusk);
          if(active)text(v,x+32,431,v==='A'?C.tealLt:C.blueLt);
        }));
      });
      part('Reward','bar',()=>{
        text('Reward for A',64,495,C.amberCore);
        H.box(ctx,350,467,866,34,1,C.ink);
        H.box(ctx,350,467,866*s.reward,34,1,C.amber);
      });
      part('Training update','edge',()=>{
        if(s.phase>=.50){F.arrow(ctx,[[1190,510],[1190,549]],F.seg(s.phase,.50,.69),{color:C.amber,width:3});}
        text('Next-reply chances (toy)',64,550,C.textDim);
      });
      [['Before',s.before,595],['After update',s.after,650]].forEach(([name,probs,y])=>part(name,'bar',()=>{
        text(name,64,y);
        const x=330,w=886,a=w*probs[0];
        H.box(ctx,x,y-30,a,40,1,C.tealDk);H.box(ctx,x+a,y-30,w-a,40,1,C.indigo);
        text('A '+Math.round(probs[0]*100)+'%',x+a/2,y,C.tealLt,36,'center');
        text('B '+Math.round(probs[1]*100)+'%',x+a+(w-a)/2,y,C.blueLt,36,'center');
      }));
      part('Note','label',()=>{if(S.labels)text('Biased preferences can reward pleasing over candor.',64,702,C.textDim);});
    } finally {H.end(ctx);}
    return s;
  }
  H.register('aiPreference',{draw,state});
})();
