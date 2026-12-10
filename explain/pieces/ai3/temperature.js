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
    H.title(ctx,o,'Temperature: change the chances, then sample');
    H.part(ctx,o,'prompt','label',hot=>H.text(ctx,'The cat sat on the ...',64,140,hot||C.text));
    const u=F.rng(73+Math.floor(Math.max(0,o.t)/2))();
    [['low',.4],['medium',1],['high',2]].forEach(([id,T],j)=>{
      const x=75+j*405,probs=probabilities(T),selected=choose(probs,u);
      H.part(ctx,o,id,'chart',hot=>{
        H.text(ctx,'T = '+T,x,220,hot||C.text,40);
        H.line(ctx,[[x,255],[x,440],[x+325,440]],hot||C.blue,2);
        words.forEach((word,i)=>{const bx=x+22+i*100,y=440-probs[i]*180;
          ctx.beginPath();ctx.rect(bx,y,63,440-y);ctx.fillStyle=hot||C.tealLt;ctx.fill();
          H.text(ctx,word,bx+30,485,hot||C.text,36,'center');H.text(ctx,Math.round(probs[i]*100)+'%',bx+30,y-14,hot||C.textDim,36,'center');
        });
      });
      H.part(ctx,o,id+'-sample','node',hot=>{H.dot(ctx,x+52+selected*100,515,9,hot||C.amber);H.text(ctx,'Pick: '+words[selected],x,570,hot||C.amber);});
    });
    H.note(ctx,o,['Divide scores by T, then softmax, then sample.', 'Toy words and scores; higher T does not ensure truth.']);
  });}
  H.register('aiTemperature',{draw,probabilities,choose});
})();
