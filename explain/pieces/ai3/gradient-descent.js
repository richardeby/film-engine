/* EXPLAIN.aiGradientDescent.draw(ctx,V,{p,t,alpha,labels,highlight})
   Three rates on the same nonconvex loss f(x)=x^4-2*x^2+.4*x+1.4.
   x starts at 1.3; xNext=x-rate*f'(x). Exact discrete updates, not a
   simulation of real training. Right basin is a local, not global minimum.
   Source: docs/ai3/FACTS-AI3.md [GBC], chapters 4 and 8. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  const loss=x=>x**4-2*x*x+.4*x+1.4,slope=x=>4*x**3-4*x+.4;
  function steps(rate,n=12){let x=1.3;const a=[x];for(let i=0;i<n;i++){x-=rate*slope(x);a.push(x);}return a;}
  function draw(ctx,V,options={}){((state)=>K.view(ctx,{view:V,alpha:state.alpha,skip:!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(state.p))||!state.alpha},()=>(o=>{
    (o.labels?K.scope(ctx,{id:'title',kind:'title'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'title',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:'Gradient descent: step against the slope',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}))(accent?C.coral:null));}):undefined);
    const t=H.clock(o,18);
    [['steady','Steady: 0.10',.1],['small','Small: 0.015',.015],['large','Large: 0.28',.28]].forEach(([id,label,rate],j)=>{
      const x0=75+j*405,point=x=>[x0+(x+1.6)/3.2*320,510-loss(x)*69];
      K.scope(ctx,{id:id+'-curve',kind:'chart'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:id+'-curve',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
        K.text(ctx,{text:label,x:x0,y:155,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[x0,195],[x0,520],[x0+330,520]],stroke:hot||C.blue,width:2,isolate:false});
        const curve=Array.from({length:101},(_,i)=>point(-1.6+i*3.2/100));K.path(ctx,{points:curve,stroke:hot||C.tealLt,width:4,isolate:false});
        K.text(ctx,{text:'weight',x:x0+170,y:570,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});if(j===0)K.text(ctx,{text:'loss',x:x0,y:195,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      })(accent?C.coral:null));});
      K.scope(ctx,{id:id+'-steps',kind:'path'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:id+'-steps',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
        // Three exact updates per rate, compared sequentially. The trajectory
        // and all three initial weights are calm and visible before execution.
        const a=steps(rate,3),start=1.2+j*5.1;
        const legs=a.slice(1).map((x,i)=>({start:start+i*1.5,end:start+i*1.5+1.05,points:[point(a[i]),point(x)]}));
        K.path(ctx,{points:a.map(point),stroke:hot||C.blue,width:2,isolate:false});
        let x=a[0];
        for(let i=0;i<3;i++){
          const leg=legs[i],u=window.FLAT.smooth(window.FLAT.seg(t,leg.start,leg.end));
          if(t>=leg.start)x=a[i]+(a[i+1]-a[i])*u;
          if(t>=leg.end){((point)=>K.marker(ctx,{x:point[0],y:point[1],rx:5,fill:hot||C.amber,isolate:false}))(point(a[i+1]));const q=point(a[i+1]);EX.motion.arrival(ctx,window.FLAT.seg(t,leg.end,(leg.end)+.3),[q[0]-23,q[1]-23,46,46]);}
        }
        const q=point(x);
        // Slope stays at the source during travel and updates only on arrival.
        const completed=legs.filter(leg=>t>=leg.end).length;
        const turn=completed?window.FLAT.smooth(window.FLAT.seg(t,legs[completed-1].end,legs[completed-1].end+.3)):0;
        const source=a[Math.max(0,completed-1)],current=source+(a[completed]-source)*turn,anchor=point(current),s=slope(current);
        K.path(ctx,{points:[[anchor[0]-20,anchor[1]+s*69*20/(320/3.2)],[anchor[0]+20,anchor[1]-s*69*20/(320/3.2)]],stroke:hot||C.coral,width:3,isolate:false});
        if(!H.leg(t,legs))((point)=>K.marker(ctx,{x:point[0],y:point[1],rx:10,fill:hot||C.coral,isolate:false}))(q);
        EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
      })(accent?C.coral:null));});
    });
    K.scope(ctx,{id:'local-minimum',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'local-minimum',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{K.text(ctx,{text:'Left basin is lower; the right basin is a local minimum',x:76,y:112,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});})(accent?C.coral:null));});
    (o.labels?K.scope(ctx,{id:'limits',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'limits',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:['New weight = weight - learning rate x slope.', 'Toy loss; large steps can overshoot, small steps creep.'],x:64,y:620,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44}))(accent?C.coral:null));}):undefined);
  })(state)))(K.state(options,{labels:'boolean'}));}
  K.register('aiGradientDescent',{draw,loss,slope,steps});
})();
