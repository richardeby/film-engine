/* EXPLAIN.aiBackprop.draw(ctx,V,{p,t,alpha,labels,highlight})
   One scalar path x=1 -> h=w1*x -> y=w2*h, target=0, L=.5*(y-target)^2.
   Initially w1=.5,w2=.8; dL/dw2=.2,dL/dw1=.32. One simultaneous
   gradient-descent update at rate .1 gives .468 and .780. Linear nodes,
   no biases or branches. Source: docs/ai3/FACTS-AI3.md [RHW], [GBC]. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  function compute(){const x=1,w1=.5,w2=.8,target=0,h=w1*x,y=w2*h,error=y-target;return {x,h,y,error,loss:.5*error**2,g1:error*w2*x,g2:error*h,w1:w1-.1*error*w2*x,w2:w2-.1*error*h};}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const phase=Math.min(2,Math.floor(Math.max(0,o.t)/2.5)),v=compute();
    H.title(ctx,o,'Backpropagation: follow the chain rule');
    H.part(ctx,o,'network','group',hot=>{
      H.line(ctx,[[160,270],[490,270],[820,270]],hot||C.blueLt,5);
      [[160,'x = 1'],[490,'h = 0.5'],[820,'y = 0.4']].forEach(([x,s])=>{H.dot(ctx,x,270,48,hot||C.tealDk);H.text(ctx,s,x,360,hot||C.text,36,'center');});
      H.text(ctx,'w1 = 0.5',315,235,hot||C.text,36,'center');H.text(ctx,'w2 = 0.8',655,235,hot||C.text,36,'center');
    });
    H.part(ctx,o,'forward','edge',hot=>{H.arrow(ctx,[[140,155],[840,155]],hot||(phase===0?C.amber:C.blueLt));H.text(ctx,'Forward: multiply by weights',140,125,hot||C.text);});
    H.part(ctx,o,'error','card',hot=>{H.box(ctx,920,205,290,190,hot||C.coral);H.text(ctx,'Target = 0',945,250,hot||C.text);H.text(ctx,'Error = 0.4',945,305,hot||C.text);H.text(ctx,'Loss = 0.08',945,360,hot||C.text);H.arrow(ctx,[[870,270],[910,270]],hot||C.amber);});
    H.part(ctx,o,'gradients','edge',hot=>{
      const c=hot||(phase===1?C.amber:C.blueLt);H.arrow(ctx,[[1100,430],[820,430],[490,430],[160,430]],c);
      H.text(ctx,'dL/dy = 0.4',855,480,hot||C.text);H.text(ctx,'x 0.8 = 0.32',450,480,hot||C.text);H.text(ctx,'x 0.5 = 0.16',100,480,hot||C.text);
    });
    H.part(ctx,o,'weight-update','label',hot=>{H.text(ctx,phase===2?'Update: w1 = 0.468; w2 = 0.780':'Weight gradients: w1 = 0.32; w2 = 0.20',70,540,hot||(phase===2?C.amber:C.text));H.text(ctx,'w1: 0.32 x 1; w2: 0.4 x 0.5',70,585,hot||C.textDim);});
    H.note(ctx,o,['Multiply local derivatives; sum at branching paths.', 'One linear path; shown values precede one weight update.']);
  });}
  H.register('aiBackprop',{draw,compute});
})();
