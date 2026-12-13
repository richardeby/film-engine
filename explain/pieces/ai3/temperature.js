/* EXPLAIN.aiTemperature.draw(ctx,V,{p,t,alpha,labels,highlight})
   Prompt 'The cat sat on the ...'; toy complete vocabulary mat/bed/moon.
   Fixed scores [2,1,0], exact softmax(scores/T) at T=.4,1,2; same seeded
   uniform quantile samples each distribution. No top-k/top-p filtering.
   Source: docs/ai3/FACTS-AI3.md [HVD], [GBC]. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,F=window.FLAT,C=F.C,words=['mat','bed','moon'];
  function probabilities(T=1){T=F.clamp(H.num(T,1),.05,5);const a=[2,1,0].map(z=>Math.exp((z-2)/T)),sum=a.reduce((s,x)=>s+x,0);return a.map(x=>x/sum);}
  function choose(p,u){let s=0;for(let i=0;i<p.length;i++){s+=p[i];if(u<s)return i;}return p.length-1;}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=H.clock(o),u=F.rng(73)();
    H.title(ctx,o,'Temperature: change the chances, then sample');
    H.part(ctx,o,'prompt','label',hot=>H.text(ctx,'The cat sat on the ...',64,140,hot||C.text));
    [['low',.4],['medium',1],['high',2]].forEach(([id,T],j)=>{
      const x=75+j*405,start=1.2+j*4.5,growth=H.ease(t,start+1,start+1.8),target=probabilities(T);
      const currentT=1+(T-1)*growth,probs=probabilities(currentT),selected=choose(target,u),bx=x+52+selected*100;
      const legs=[
        {start,end:start+1,points:[[x+160,175],[x+160,245]]},
        {start:start+1.8,end:start+2.8,points:[[x+160,245],[x+345,245],[x+345,515],[bx,515]]},
        {start:start+3.1,end:start+3.7,points:[[bx,515],[x+145,558]],label:words[selected]}
      ];
      H.part(ctx,o,id,'chart',hot=>{
        H.text(ctx,'T = '+Number(currentT.toFixed(1)),x,220,hot||C.text,40);
        H.line(ctx,[[x,255],[x,440],[x+325,440]],hot||C.blue,2);
        words.forEach((word,i)=>{const bx=x+22+i*100,y=440-probs[i]*180;
          ctx.beginPath();ctx.rect(bx,y,63,440-y);ctx.fillStyle=hot||C.tealLt;ctx.fill();
          H.text(ctx,word,bx+30,485,hot||C.text,36,'center');H.text(ctx,Math.round(probs[i]*100)+'%',bx+30,y-14,hot||C.textDim,36,'center');
        });
        EX.motion.arrival(ctx,window.FLAT.seg(t,start+1,(start+1)+.3),[x,250,325,195]);
      });
      H.part(ctx,o,id+'-sample','node',hot=>{
        // The pick slot is visible from frame zero; the arriving sample fills it.
        H.dot(ctx,bx,515,9,hot||H.mix(C.blue,C.amber,H.ease(t,start+2.8,start+3.1)));
        H.text(ctx,'Pick:',x,570,hot||C.amber);
        const reveal=H.ease(t,start+4.25,start+4.45);
        ctx.save();ctx.beginPath();ctx.rect(x+112,535,160*reveal,44);ctx.clip();H.text(ctx,words[selected],x+112,570,hot||C.amber);ctx.restore();
        EX.motion.arrival(ctx,window.FLAT.seg(t,start+3.7,(start+3.7)+.3),[x-5,534,320,47]);EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
      });
    });
    H.note(ctx,o,['Divide scores by T, then softmax, then sample.', 'Toy words and scores; higher T does not ensure truth.']);
  });}
  H.register('aiTemperature',{draw,probabilities,choose});
})();
