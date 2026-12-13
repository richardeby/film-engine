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
    const t=H.clock(o,18),v=compute(),update=H.ease(t,15.5,16.7);
    const legs=[
      {start:1.2,end:3,points:[[160,270],[490,270]]},
      {start:3.7,end:5.3,points:[[490,270],[820,270]]},
      {start:6,end:7,points:[[820,270],[900,270]]},
      {start:7.8,end:9.4,points:[[900,270],[900,430],[820,430]],label:'0.4'},
      {start:10,end:11.7,points:[[820,430],[490,430]],label:'0.32'},
      {start:12.3,end:14,points:[[490,430],[160,430]],label:'0.16'},
      {start:14.5,end:15.5,points:[[160,430],[70,430],[70,510]]}
    ];
    H.title(ctx,o,'Backpropagation: follow the chain rule');
    H.part(ctx,o,'network','group',hot=>{
      H.line(ctx,[[160,270],[490,270],[820,270]],hot||C.blueLt,5);
      [[160,'x = 1'],[490,'h = '+(.5*H.ease(t,3,3.6)).toFixed(1)],[820,'y = '+(.4*H.ease(t,5.3,5.9)).toFixed(1)]].forEach(([x,s])=>{H.dot(ctx,x,270,48,hot||C.tealDk);H.text(ctx,s,x,360,hot||C.text,36,'center');});
      H.text(ctx,'w1 = 0.5',315,235,hot||C.text,36,'center');H.text(ctx,'w2 = 0.8',655,235,hot||C.text,36,'center');
      EX.motion.arrival(ctx,window.FLAT.seg(t,3,(3)+.3),[442,222,96,96]);EX.motion.arrival(ctx,window.FLAT.seg(t,5.3,(5.3)+.3),[772,222,96,96]);
    });
    H.part(ctx,o,'forward','edge',hot=>{H.line(ctx,[[140,155],[840,155]],hot||C.blueLt);H.text(ctx,'Forward: multiply by weights',140,125,hot||C.text);});
    H.part(ctx,o,'error','card',hot=>{H.box(ctx,920,205,290,190,hot||C.coral);H.text(ctx,'Target = 0',945,250,hot||C.text);H.text(ctx,'Error = '+(.4*H.ease(t,7,7.7)).toFixed(1),945,305,hot||C.text);H.text(ctx,'Loss = '+(.08*H.ease(t,7,7.7)).toFixed(2),945,360,hot||C.text);H.line(ctx,[[870,270],[910,270]],hot||C.blueLt);EX.motion.arrival(ctx,window.FLAT.seg(t,7,(7)+.3),[920,205,290,190]);});
    H.part(ctx,o,'gradients','edge',hot=>{
      H.line(ctx,[[1100,430],[820,430],[490,430],[160,430]],hot||C.blueLt);
      H.text(ctx,'dL/dy = '+(.4*H.ease(t,9.4,10)).toFixed(1),855,480,hot||C.text);H.text(ctx,'x 0.8 = '+(.32*H.ease(t,11.7,12.3)).toFixed(2),450,480,hot||C.text);H.text(ctx,'x 0.5 = '+(.16*H.ease(t,14,14.5)).toFixed(2),100,480,hot||C.text);
      [[9.4,845,260],[11.7,440,280],[14,90,280]].forEach(([at,x,w])=>EX.motion.arrival(ctx,window.FLAT.seg(t,at,(at)+.3),[x,447,w,43]));
    });
    H.part(ctx,o,'weight-update','label',hot=>{
      const handoff=H.ease(t,15.5,15.8);
      if(handoff<1){ctx.save();ctx.globalAlpha*=1-handoff;H.text(ctx,'Weight gradients: w1 = '+(v.g1*H.ease(t,11.7,12.3)).toFixed(2)+'; w2 = '+(v.g2*H.ease(t,9.4,10)).toFixed(2),70,540,hot||C.text);ctx.restore();}
      if(handoff>0){ctx.save();ctx.globalAlpha*=handoff;H.text(ctx,'Update: w1 = '+(.5+(v.w1-.5)*update).toFixed(3)+'; w2 = '+(.8+(v.w2-.8)*update).toFixed(3),70,540,hot||C.amber);ctx.restore();}
      H.text(ctx,'w1: 0.32 x 1; w2: 0.4 x 0.5',70,585,hot||C.textDim);EX.motion.arrival(ctx,window.FLAT.seg(t,15.5,(15.5)+.3),[64,502,760,47]);EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
    });
    H.note(ctx,o,['Multiply local derivatives; sum at branching paths.', 'One linear path; shown values precede one weight update.']);
  });}
  H.register('aiBackprop',{draw,compute});
})();
