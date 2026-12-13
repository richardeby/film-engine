/* EXPLAIN.aiBackprop.draw(ctx,V,{p,t,alpha,labels,highlight})
   One scalar path x=1 -> h=w1*x -> y=w2*h, target=0, L=.5*(y-target)^2.
   Initially w1=.5,w2=.8; dL/dw2=.2,dL/dw1=.32. One simultaneous
   gradient-descent update at rate .1 gives .468 and .780. Linear nodes,
   no biases or branches. Source: docs/ai3/FACTS-AI3.md [RHW], [GBC]. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  function compute(){const x=1,w1=.5,w2=.8,target=0,h=w1*x,y=w2*h,error=y-target;return {x,h,y,error,loss:.5*error**2,g1:error*w2*x,g2:error*h,w1:w1-.1*error*w2*x,w2:w2-.1*error*h};}
  function draw(ctx,V,options={}){((state)=>K.view(ctx,{view:V,alpha:state.alpha,skip:!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(state.p))||!state.alpha},()=>(o=>{
    const t=H.clock(o,18),v=compute(),update=window.FLAT.smooth(window.FLAT.seg(t,15.5,16.7));
    const legs=[
      {start:1.2,end:3,points:[[160,270],[490,270]]},
      {start:3.7,end:5.3,points:[[490,270],[820,270]]},
      {start:6,end:7,points:[[820,270],[900,270]]},
      {start:7.8,end:9.4,points:[[900,270],[900,430],[820,430]],label:'0.4'},
      {start:10,end:11.7,points:[[820,430],[490,430]],label:'0.32'},
      {start:12.3,end:14,points:[[490,430],[160,430]],label:'0.16'},
      {start:14.5,end:15.5,points:[[160,430],[70,430],[70,510]]}
    ];
    (o.labels?K.scope(ctx,{id:'title',kind:'title'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'title',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:'Backpropagation: follow the chain rule',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}))(accent?C.coral:null));}):undefined);
    K.scope(ctx,{id:'network',kind:'group'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'network',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
      K.path(ctx,{points:[[160,270],[490,270],[820,270]],stroke:hot||C.blueLt,width:5,isolate:false});
      [[160,'x = 1'],[490,'h = '+(.5*window.FLAT.smooth(window.FLAT.seg(t,3,3.6))).toFixed(1)],[820,'y = '+(.4*window.FLAT.smooth(window.FLAT.seg(t,5.3,5.9))).toFixed(1)]].forEach(([x,s])=>{K.marker(ctx,{x:x,y:270,rx:48,fill:hot||C.tealDk,isolate:false});K.text(ctx,{text:s,x:x,y:360,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});});
      K.text(ctx,{text:'w1 = 0.5',x:315,y:235,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});K.text(ctx,{text:'w2 = 0.8',x:655,y:235,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});
      EX.motion.arrival(ctx,window.FLAT.seg(t,3,(3)+.3),[442,222,96,96]);EX.motion.arrival(ctx,window.FLAT.seg(t,5.3,(5.3)+.3),[772,222,96,96]);
    })(accent?C.coral:null));});
    K.scope(ctx,{id:'forward',kind:'edge'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'forward',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{K.path(ctx,{points:[[140,155],[840,155]],stroke:hot||C.blueLt,width:3,isolate:false});K.text(ctx,{text:'Forward: multiply by weights',x:140,y:125,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});})(accent?C.coral:null));});
    K.scope(ctx,{id:'error',kind:'card'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'error',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{K.box(ctx,{x:920,y:205,w:290,h:190,fill:C.navy,stroke:hot||C.coral,radius:14,width:3,isolate:false});K.text(ctx,{text:'Target = 0',x:945,y:250,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Error = '+(.4*window.FLAT.smooth(window.FLAT.seg(t,7,7.7))).toFixed(1),x:945,y:305,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Loss = '+(.08*window.FLAT.smooth(window.FLAT.seg(t,7,7.7))).toFixed(2),x:945,y:360,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[870,270],[910,270]],stroke:hot||C.blueLt,width:3,isolate:false});EX.motion.arrival(ctx,window.FLAT.seg(t,7,(7)+.3),[920,205,290,190]);})(accent?C.coral:null));});
    K.scope(ctx,{id:'gradients',kind:'edge'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'gradients',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
      K.path(ctx,{points:[[1100,430],[820,430],[490,430],[160,430]],stroke:hot||C.blueLt,width:3,isolate:false});
      K.text(ctx,{text:'dL/dy = '+(.4*window.FLAT.smooth(window.FLAT.seg(t,9.4,10))).toFixed(1),x:855,y:480,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'x 0.8 = '+(.32*window.FLAT.smooth(window.FLAT.seg(t,11.7,12.3))).toFixed(2),x:450,y:480,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'x 0.5 = '+(.16*window.FLAT.smooth(window.FLAT.seg(t,14,14.5))).toFixed(2),x:100,y:480,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      [[9.4,845,260],[11.7,440,280],[14,90,280]].forEach(([at,x,w])=>EX.motion.arrival(ctx,window.FLAT.seg(t,at,(at)+.3),[x,447,w,43]));
    })(accent?C.coral:null));});
    K.scope(ctx,{id:'weight-update',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'weight-update',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
      const handoff=window.FLAT.smooth(window.FLAT.seg(t,15.5,15.8));
      if(handoff<1){ctx.save();ctx.globalAlpha*=1-handoff;K.text(ctx,{text:'Weight gradients: w1 = '+(v.g1*window.FLAT.smooth(window.FLAT.seg(t,11.7,12.3))).toFixed(2)+'; w2 = '+(v.g2*window.FLAT.smooth(window.FLAT.seg(t,9.4,10))).toFixed(2),x:70,y:540,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});ctx.restore();}
      if(handoff>0){ctx.save();ctx.globalAlpha*=handoff;K.text(ctx,{text:'Update: w1 = '+(.5+(v.w1-.5)*update).toFixed(3)+'; w2 = '+(.8+(v.w2-.8)*update).toFixed(3),x:70,y:540,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});ctx.restore();}
      K.text(ctx,{text:'w1: 0.32 x 1; w2: 0.4 x 0.5',x:70,y:585,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});EX.motion.arrival(ctx,window.FLAT.seg(t,15.5,(15.5)+.3),[64,502,760,47]);EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
    })(accent?C.coral:null));});
    (o.labels?K.scope(ctx,{id:'limits',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'limits',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:['Multiply local derivatives; sum at branching paths.', 'One linear path; shown values precede one weight update.'],x:64,y:620,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44}))(accent?C.coral:null));}):undefined);
  })(state)))(K.state(options,{labels:'boolean'}));}
  K.register('aiBackprop',{draw,compute});
})();
