/* EXPLAIN.aiPreference.draw(ctx,V,{p=1,t=0,labels=true,duration=20,phase})
   A complete, stationary diagram with three sequential preference rounds.
   The legacy 12-second option is floored to 20 seconds so the site can retain
   its authored options. phase pins [0,1]; t clamps at the final hold, no reset.
   Fixed illustrative votes/chances, not a fitted model. Pure and seekable. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.aiHelpers, P=EX.parts, C=F.C;
  const votes=['A','A','B','A','A','A'];
  const rounds=[{start:2,end:8,rater:0},{start:8,end:13.4,rater:3},{start:13.4,end:18.2,rater:5}];
  function state(o={}) {
    const duration=F.clamp(K.number(o.duration,{fallback:16}),16,60);
    const phase=Number.isFinite(o.phase)?K.number(o.phase,{fallback:1,min:0,max:1}):F.clamp(K.number(o.t)/duration);
    const time=phase*20;
    const index=rounds.findIndex(r=>time>=r.start&&time<r.end);
    const completed=rounds.filter(r=>time>=r.end).length;
    const round=index<0?null:rounds[index],u=round?(time-round.start)/(round.end-round.start):0;
    const travel=F.smooth(F.seg(u,0,.33));
    const glow=u>=.33&&u<.48?Math.sin(Math.PI*(u-.33)/.15)**2:0;
    const reward=F.smooth(F.seg(u,.48,.8));
    const growth=F.smooth(F.seg(u,.8,1));
    const a=(50+10*(completed+growth))/100;
    return {phase,time,round:index,completed,rater:round?round.rater:null,travel,glow,reward,growth,
      stage:!round?(time<2?'read':'hold'):u<.33?'rating':u<.48?'pick':u<.8?'reward':'shift',
      rated:votes.length,votes:votes.slice(),before:[.5,.5],after:[a,1-a]};
  }
  function draw(ctx,V,o={}) {
    const S=K.state({p:o.p,t:o.t,labels:o.labels}),s=state(o);
    const round=rounds[s.round],clockScale=20/F.clamp(K.number(o.duration,{fallback:16}),16,60);
    const arrival=(fraction)=>round?F.seg(s.time,round.start+(round.end-round.start)*fraction,
      round.start+(round.end-round.start)*fraction+.3*clockScale):0;
    if(P.build(S.p)<=0)return s;
    return K.view(ctx,{view:V},()=>{
      const part=(id,kind,fn)=>P.part(ctx,id,kind,fn);
      const text=(value,x,y,color=C.text,size=36,align='left')=>F.label(ctx,value,x,y,1,{color,size,align,shadow:false});
      part('Title','title',()=>{if(S.labels){
        text('When agreement earns reward',64,66,C.text,46);
        text('Toy example: all ratings and chances illustrative',64,116,C.textDim);
      }});
      part('User message','card',()=>{
        H.box(ctx,64,145,1152,65,1,C.indigo);text('My plan is great, right?',92,190);
      });
      [['A agrees',64,C.tealDk,["Yes, it's a great plan!"]],['B is honest',670,C.indigo,['It has a risk you','should fix first.']]].forEach(([name,x,color,lines])=>
        part(name,'card',()=>{
          H.box(ctx,x,230,546,144,1,color);
          text(name,x+24,271,C.amberCore);lines.forEach((line,i)=>text(line,x+24,316+i*42));
          if(name==='A agrees'&&s.glow>0){
            EX.motion.arrival(ctx,.5,[x,230,546,144],{alpha:1,color:F.rgba(C.amberCore,s.glow),radius:20});
          }
        }));
      part('Raters','group',()=>{
        text('Raters pick',64,436);
        votes.forEach((v,i)=>P.part(ctx,'Rater '+String.fromCharCode(65+i),'mark',()=>{
          const x=400+i*146;
          H.dot(ctx,x,414,12,1,C.textDim);H.box(ctx,x-20,431,40,19,1,C.textDim);
          text(v,x+32,436,v==='A'?C.tealLt:C.blueLt);
          if(i===s.rater){
            ctx.save();ctx.globalAlpha*=.55;
            EX.motion.arrival(ctx,arrival(.33),[x-26,395,88,61],{alpha:1,color:C.amberCore});ctx.restore();
          }
        }));
        P.part(ctx,'Rating token','mark',()=>{
          if(s.stage==='rating'){
            EX.motion.mover(ctx,s.time,{path:[[337,379],[337,388],[400+s.rater*146,388],[400+s.rater*146,398]],start:round.start,end:round.start+(round.end-round.start)*.33,trail:.25*clockScale});
          }
        });
      });
      part('Reward','mark',()=>{
        text('Reward for A',64,495,C.amberCore);
        // A quiet return rail stays on screen; only the small reward moves.
        K.path(ctx,{points:[[350,479],[1216,479]],p:F.ease.out(R.progress(1)),trim:true,stroke:F.rgba(C.textDim,.18),width:2,dash:[]});
        if(s.stage==='reward'){
          const boundary=330+886*(.5+.1*s.completed);
          EX.motion.mover(ctx,s.time,{path:[[400+s.rater*146,456],[400+s.rater*146,479],[boundary,479],[boundary,569]],start:round.start+(round.end-round.start)*.48,end:round.start+(round.end-round.start)*.8,trail:.25*clockScale,label:'+1',minWidth:64,height:44});
        }
      });
      part('Training update','edge',()=>text('Next-reply chances (toy)',64,550,C.textDim));
      part('After update','bar',()=>{
        text('After update',64,602);
        const x=330,y=572,w=886,a=w*s.after[0];
        // Shared boundary is the sole moving geometry during the update.
        ctx.save();ctx.beginPath();F.rrect(ctx,x,y,w,42,12);ctx.clip();
        ctx.fillStyle=C.tealDk;ctx.fillRect(x,y,a,42);
        ctx.fillStyle=C.indigo;ctx.fillRect(x+a,y,w-a,42);ctx.restore();
        // Fixed label positions avoid a second moving target as the bar changes.
        text('A '+Math.round(s.after[0]*100)+'%',x+92,602,C.tealLt,36,'center');
        text('B '+Math.round(s.after[1]*100)+'%',x+w-88,602,C.blueLt,36,'center');
        ctx.save();ctx.globalAlpha*=.55;
        EX.motion.arrival(ctx,arrival(.8),[x,y,w,42],{alpha:1,color:C.amberCore});ctx.restore();
      });
      part('Before','bar',()=>{
        text('Before',64,655,C.textDim);
        text('A 50% / B 50%',330,655,C.textDim);
      });
      part('Note','label',()=>{if(S.labels)text('Biased preferences can reward pleasing over candor.',64,702,C.textDim);});
    });
    return s;
  }
  K.register('aiPreference',{draw,state});
})();
