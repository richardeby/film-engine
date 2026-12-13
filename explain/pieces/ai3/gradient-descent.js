/* EXPLAIN.aiGradientDescent.draw(ctx,V,{p,t,alpha,labels,highlight})
   Three rates on the same nonconvex loss f(x)=x^4-2*x^2+.4*x+1.4.
   x starts at 1.3; xNext=x-rate*f'(x). Exact discrete updates, not a
   simulation of real training. Right basin is a local, not global minimum.
   Source: docs/ai3/FACTS-AI3.md [GBC], chapters 4 and 8. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  const loss=x=>x**4-2*x*x+.4*x+1.4,slope=x=>4*x**3-4*x+.4;
  function steps(rate,n=12){let x=1.3;const a=[x];for(let i=0;i<n;i++){x-=rate*slope(x);a.push(x);}return a;}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Gradient descent: step against the slope');
    const t=H.clock(o,18);
    [['steady','Steady: 0.10',.1],['small','Small: 0.015',.015],['large','Large: 0.28',.28]].forEach(([id,label,rate],j)=>{
      const x0=75+j*405,point=x=>[x0+(x+1.6)/3.2*320,510-loss(x)*69];
      H.part(ctx,o,id+'-curve','chart',hot=>{
        H.text(ctx,label,x0,155,hot||C.text);H.line(ctx,[[x0,195],[x0,520],[x0+330,520]],hot||C.blue,2);
        const curve=Array.from({length:101},(_,i)=>point(-1.6+i*3.2/100));H.line(ctx,curve,hot||C.tealLt,4);
        H.text(ctx,'weight',x0+170,570,hot||C.textDim);if(j===0)H.text(ctx,'loss',x0,195,hot||C.textDim);
      });
      H.part(ctx,o,id+'-steps','path',hot=>{
        // Three exact updates per rate, compared sequentially. The trajectory
        // and all three initial weights are calm and visible before execution.
        const a=steps(rate,3),start=1.2+j*5.1;
        const legs=a.slice(1).map((x,i)=>({start:start+i*1.5,end:start+i*1.5+1.05,points:[point(a[i]),point(x)]}));
        H.line(ctx,a.map(point),hot||C.blue,2);
        let x=a[0];
        for(let i=0;i<3;i++){
          const leg=legs[i],u=H.ease(t,leg.start,leg.end);
          if(t>=leg.start)x=a[i]+(a[i+1]-a[i])*u;
          if(t>=leg.end){H.dot(ctx,...point(a[i+1]),5,hot||C.amber);const q=point(a[i+1]);EX.motion.arrival(ctx,window.FLAT.seg(t,leg.end,(leg.end)+.3),[q[0]-23,q[1]-23,46,46]);}
        }
        const q=point(x);
        // Slope stays at the source during travel and updates only on arrival.
        const completed=legs.filter(leg=>t>=leg.end).length;
        const turn=completed?H.ease(t,legs[completed-1].end,legs[completed-1].end+.3):0;
        const source=a[Math.max(0,completed-1)],current=source+(a[completed]-source)*turn,anchor=point(current),s=slope(current);
        H.line(ctx,[[anchor[0]-20,anchor[1]+s*69*20/(320/3.2)],[anchor[0]+20,anchor[1]-s*69*20/(320/3.2)]],hot||C.coral,3);
        if(!H.leg(t,legs))H.dot(ctx,...q,10,hot||C.coral);
        EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
      });
    });
    H.part(ctx,o,'local-minimum','label',hot=>{H.text(ctx,'Left basin is lower; the right basin is a local minimum',76,112,hot||C.textDim);});
    H.note(ctx,o,['New weight = weight - learning rate x slope.', 'Toy loss; large steps can overshoot, small steps creep.']);
  });}
  H.register('aiGradientDescent',{draw,loss,slope,steps});
})();
