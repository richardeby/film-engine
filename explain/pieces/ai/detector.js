/* EXPLAIN.aiDetector.draw(ctx,V,{p=1,t=0,labels=true,duration=10,threshold})
   Illustrative overlapping score distributions. threshold in [0,1] overrides
   the time sweep; duration is clamped [4,60]. The right side is flagged as AI.
   state(o) returns threshold and conditional falsePositive/falseNegative fractions
   from the same piecewise-linear densities used for drawing (not real accuracy).
   Supports shared parts/only/except. No retained state or randomness. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,H=EX.aiHelpers,P=EX.parts,C=F.C,N=120;
  function curve(mean,sd){return Array.from({length:N+1},(_,i)=>[i/N,Math.exp(-.5*((i/N-mean)/sd)**2)]);}
  const human=curve(.37,.19),ai=curve(.63,.19);
  function slice(points,lo,hi){
    const value=x=>{const i=Math.min(N-1,Math.floor(x*N)),u=x*N-i;return points[i][1]*(1-u)+points[i+1][1]*u;};
    return [[lo,value(lo)],...points.filter(q=>q[0]>lo&&q[0]<hi),[hi,value(hi)]];
  }
  function area(points){return points.slice(1).reduce((s,q,i)=>s+(q[0]-points[i][0])*(q[1]+points[i][1])/2,0);}
  function state(o={}){
    const time=H.mechanism(o).clock;
    // Three deliberate sweeps make the two opposing error areas comparable.
    const threshold=Number.isFinite(o.threshold)?K.number(o.threshold,{fallback:1,min:0,max:1}):
      .5+.3*F.smooth(F.seg(time,2,5))-.6*F.smooth(F.seg(time,6,10))+.3*F.smooth(F.seg(time,11,14));
    return {threshold,falsePositive:area(slice(human,threshold,1))/area(human),falseNegative:area(slice(ai,0,threshold))/area(ai)};
  }
  function draw(ctx,V,o={}){
    const S=H.mechanism(o),s=state(o);if(P.build(S.p)<=0)return s;
    return K.view(ctx,{view:V},()=>{
      const part=(id,kind,fn)=>P.part(ctx,id,kind,fn);
      const text=(s,x,y,color=C.text,size=36,align='left')=>F.label(ctx,s,x,y,1,{color,size,align,shadow:false});
      const xy=q=>[100+1080*q[0],449-184*q[1]];
      const fill=(points,color,alpha)=>{ctx.fillStyle=F.rgba(color,alpha);ctx.beginPath();F.line(ctx,[[xy(points[0])[0],449],...points.map(xy),[xy(points.at(-1))[0],449]]);ctx.closePath();ctx.fill();};
      part('Title','title',()=>{if(S.labels){text('Why detectors make mistakes',64,66,C.text,46);ctx.save();ctx.globalAlpha*=F.ease.out(H.reveal(S,.89,.96));text('Illustrative distributions and percentages',64,116,C.textDim);ctx.restore();}});
      part('Human-written texts','region',()=>{fill(human,C.teal,.12);K.path(ctx,{points:human.map(xy),p:F.ease.out(R.progress(1)),trim:true,stroke:F.rgba(C.tealLt,1),width:4,dash:[]});text('Human-written texts',80,185,C.tealLt);});
      part('AI-written texts','region',()=>{fill(ai,C.blue,.12);K.path(ctx,{points:ai.map(xy),p:F.ease.out(R.progress(1)),trim:true,stroke:F.rgba(C.blueLt,1),width:4,dash:[]});text('AI-written texts',820,185,C.blueLt);});
      part('Human text flagged as AI','region',()=>{
        fill(slice(human,s.threshold,1),C.coral,.55);
        text('Human text flagged as AI',64,592,C.coral);
        text('(false positive): '+Math.round(100*s.falsePositive)+'% toy',64,638,C.coral);
      });
      part('AI text missed','region',()=>{
        fill(slice(ai,0,s.threshold),C.amber,.45);
        text('AI text missed',700,592,C.amber);
        text('(false negative): '+Math.round(100*s.falseNegative)+'% toy',700,638,C.amber);
      });
      part('Predictability axis','axis',()=>{
        F.arrow(ctx,[[100,450],[1180,450]],1,{color:C.textDim,width:3});
        text('Less predictable',100,492,C.textDim);text('More predictable',1180,492,C.textDim,36,'right');
        text('how predictable the text looks to the detector',640,542,C.text,36,'center');
      });
      part('Threshold','axis',()=>{
        const x=100+1080*s.threshold;
        K.path(ctx,{points:[[x,245],[x,450]],p:F.ease.out(R.progress(1)),trim:true,stroke:F.rgba(C.coral,1),width:4,dash:[9,7]});
        text('Threshold',F.clamp(x,180,1080),235,C.coral,36,'center');
        if(!Number.isFinite(o.threshold)){
          const point=t=>[100+1080*state({t}).threshold,252];
          [[2,5],[6,10],[11,14]].forEach(([a,b])=>{
            EX.motion.mover(ctx,S.clock,{start:a,end:b,position:point});
            EX.motion.arrival(ctx,F.seg(S.clock,b,(b)+.3),[x-24,244,48,208]);
          });
        }
      });
      part('Decision rule','legend',()=>{text('Left: not flagged',100,680,C.textDim);text('Right: flagged as AI',1180,680,C.textDim,36,'right');});
    });
    return s;
  }
  K.register('aiDetector',{draw,state});
})();
