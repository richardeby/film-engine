/* EXPLAIN.aiTemperature.draw(ctx,V,{p,t,alpha,labels,highlight})
   Prompt 'The cat sat on the ...'; toy complete vocabulary mat/bed/moon.
   Fixed scores [2,1,0], exact softmax(scores/T) at T=.4,1,2; same seeded
   uniform quantile samples each distribution. No top-k/top-p filtering.
   Source: docs/ai3/FACTS-AI3.md [HVD], [GBC]. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.ai3,F=window.FLAT,C=F.C,words=['mat','bed','moon'];
  function probabilities(T=1){T=F.clamp(K.number(T,{fallback:1}),.05,5);const a=[2,1,0].map(z=>Math.exp((z-2)/T)),sum=a.reduce((s,x)=>s+x,0);return a.map(x=>x/sum);}
  function choose(p,u){let s=0;for(let i=0;i<p.length;i++){s+=p[i];if(u<s)return i;}return p.length-1;}
  function draw(ctx,V,options={}){((state)=>K.view(ctx,{view:V,alpha:state.alpha,skip:!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(state.p))||!state.alpha},()=>(o=>{
    const t=H.clock(o),u=F.rng(73)();
    (o.labels?K.scope(ctx,{id:'title',kind:'title'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'title',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:'Temperature: change the chances, then sample',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}))(accent?C.coral:null));}):undefined);
    K.scope(ctx,{id:'prompt',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'prompt',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:'The cat sat on the ...',x:64,y:140,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}))(accent?C.coral:null));});
    [['low',.4],['medium',1],['high',2]].forEach(([id,T],j)=>{
      const x=75+j*405,start=1.2+j*4.5,growth=window.FLAT.smooth(window.FLAT.seg(t,start+1,start+1.8)),target=probabilities(T);
      const currentT=1+(T-1)*growth,probs=probabilities(currentT),selected=choose(target,u),bx=x+52+selected*100;
      const legs=[
        {start,end:start+1,points:[[x+160,175],[x+160,245]]},
        {start:start+1.8,end:start+2.8,points:[[x+160,245],[x+345,245],[x+345,515],[bx,515]]},
        {start:start+3.1,end:start+3.7,points:[[bx,515],[x+145,558]],label:words[selected]}
      ];
      K.scope(ctx,{id:id,kind:'chart'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:id,index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
        K.text(ctx,{text:'T = '+Number(currentT.toFixed(1)),x:x,y:220,color:hot||C.text,size:40,align:'left',weight:500,enter:'direct'});
        K.path(ctx,{points:[[x,255],[x,440],[x+325,440]],stroke:hot||C.blue,width:2,isolate:false});
        words.forEach((word,i)=>{const bx=x+22+i*100,y=440-probs[i]*180;
          ctx.beginPath();ctx.rect(bx,y,63,440-y);ctx.fillStyle=hot||C.tealLt;ctx.fill();
          K.text(ctx,{text:word,x:bx+30,y:485,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});K.text(ctx,{text:Math.round(probs[i]*100)+'%',x:bx+30,y:y-14,color:hot||C.textDim,size:36,align:'center',weight:500,enter:'direct'});
        });
        EX.motion.arrival(ctx,window.FLAT.seg(t,start+1,(start+1)+.3),[x,250,325,195]);
      })(accent?C.coral:null));});
      K.scope(ctx,{id:id+'-sample',kind:'node'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:id+'-sample',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
        // The pick slot is visible from frame zero; the arriving sample fills it.
        K.marker(ctx,{x:bx,y:515,rx:9,fill:hot||window.FLAT.mixHex(C.blue,C.amber,window.FLAT.smooth(window.FLAT.seg(t,start+2.8,start+3.1))),isolate:false});
        K.text(ctx,{text:'Pick:',x:x,y:570,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
        const reveal=window.FLAT.smooth(window.FLAT.seg(t,start+4.25,start+4.45));
        ctx.save();ctx.beginPath();ctx.rect(x+112,535,160*reveal,44);ctx.clip();K.text(ctx,{text:words[selected],x:x+112,y:570,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});ctx.restore();
        EX.motion.arrival(ctx,window.FLAT.seg(t,start+3.7,(start+3.7)+.3),[x-5,534,320,47]);EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
      })(accent?C.coral:null));});
    });
    (o.labels?K.scope(ctx,{id:'limits',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'limits',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:['Divide scores by T, then softmax, then sample.', 'Toy words and scores; higher T does not ensure truth.'],x:64,y:620,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44}))(accent?C.coral:null));}):undefined);
  })(state)))(K.state(options,{labels:'boolean'}));}
  K.register('aiTemperature',{draw,probabilities,choose});
})();
