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
    const n=Math.min(12,Math.floor(Math.max(0,o.t)*1.5));
    [['steady','Steady: 0.10',.1],['small','Small: 0.015',.015],['large','Large: 0.28',.28]].forEach(([id,label,rate],j)=>{
      const x0=75+j*405,point=x=>[x0+(x+1.6)/3.2*320,510-loss(x)*69];
      H.part(ctx,o,id+'-curve','chart',hot=>{
        H.text(ctx,label,x0,155,hot||C.text);H.line(ctx,[[x0,195],[x0,520],[x0+330,520]],hot||C.blue,2);
        const curve=Array.from({length:101},(_,i)=>point(-1.6+i*3.2/100));H.line(ctx,curve,hot||C.tealLt,4);
        H.text(ctx,'weight',x0+170,570,hot||C.textDim);if(j===0)H.text(ctx,'loss',x0,195,hot||C.textDim);
      });
      H.part(ctx,o,id+'-steps','path',hot=>{
        const a=steps(rate).slice(0,n+1);for(let i=1;i<a.length;i++)H.arrow(ctx,[point(a[i-1]),point(a[i])],hot||C.amber,3);
        a.forEach(x=>H.dot(ctx,...point(x),5,hot||C.amber));const x=a.at(-1),q=point(x);
        H.line(ctx,[[q[0]-20,q[1]+slope(x)*69*20/(320/3.2)],[q[0]+20,q[1]-slope(x)*69*20/(320/3.2)]],hot||C.coral,3);
        H.dot(ctx,...q,10,hot||C.coral);
      });
    });
    H.part(ctx,o,'local-minimum','label',hot=>{H.text(ctx,'Left basin is lower; the right basin is a local minimum',76,112,hot||C.textDim);});
    H.note(ctx,o,['New weight = weight - learning rate x slope.', 'Toy loss; large steps can overshoot, small steps creep.']);
  });}
  H.register('aiGradientDescent',{draw,loss,slope,steps});
})();
