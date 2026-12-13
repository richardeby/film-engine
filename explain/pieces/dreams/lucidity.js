/* EXPLAIN.dreamsLucidity.draw(ctx,V,{p,t,alpha,labels,highlight,animate,
   awareness=1}) — awareness 0..1 reveals recognizing the dream; 0 is an
   ordinary dream illustration. It never denotes waking or degree of control.
   Parts: dream/{island-1,island-2,moon,awareness/{bubble,label}}, sleeper,
   definition, control-note. Floating islands are invented dream imagery. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){
    const clock=K.number(H.time(H.options(o)),{min:0,max:16});
    // A recognition travels through the still dream; decorative floating and
    // breathing hold their original final pose, independently of the clock.
    o={...H.options(o),p:1,t:16};
    const recognition=F.smooth(F.seg(clock,10.4,12.4));
    H.view(ctx,V,o,()=>{
    H.part(ctx,'dream','group',o,q=>{
      H.box(ctx,205,155,900,350,H.color(o,'dream',C.indigo),q,55);
      H.oval(ctx,230,525,14,14,C.blueLt,q);H.oval(ctx,208,555,8,8,C.blueLt,q);
      [0,1].forEach(i=>H.part(ctx,'island-'+(i+1),'region',o,z=>{
        const xx=350+i*230,yy=340-i*70+Math.sin(H.time(o)*.8+i)*7;
        H.oval(ctx,xx,yy,98,23,H.color(o,'island-'+(i+1),C.teal),z);
        H.line(ctx,[[xx,yy-3],[xx,yy-65]],C.tealLt,10,z);
        H.oval(ctx,xx,yy-82,32,34,C.tealLt,z);
      }));
      H.part(ctx,'moon','mark',o,z=>H.oval(ctx,425,220,28,28,C.amber,z));
      H.part(ctx,'awareness','group',o,()=>{
        const a=K.unit(o.awareness),state=Object.assign({},o,{p:a});
        H.part(ctx,'bubble','region',state,z=>{
          H.box(ctx,735,215,320,165,H.color(o,'awareness',C.tealDk),z,28);
          H.line(ctx,[[760,380],[745,409],[790,380]],C.tealLt,4,z);
        });
        // The complete bubble is present. Recognition is a changing state,
        // not a fixed measurement: its full-size words grow into that bubble.
        // not yet in EXPLAIN.kit: a reveal clip for existing full-size text.
        ctx.save();
        if(recognition<1){ctx.beginPath();ctx.rect(745,232,300,110*recognition);ctx.clip();}
        H.lines(ctx,'label',["I'm",'dreaming'],895,280,state,{align:'center',size:44,color:C.amberCore});
        ctx.restore();
      });
    });
    H.sleeper(ctx,'sleeper',95,540,250,o);
    H.annotation(ctx,'definition',K.unit(o.awareness)>0?'Awareness while dreaming':'A dream without recognizing it',785,566,o,{align:'center',size:40});
    H.annotationLines(ctx,'control-note',['Dream control is possible,','but is not required for lucidity.'],785,628,o,{align:'center',color:C.textDim});
    if(K.unit(o.awareness)>0){
      EX.motion.mover(ctx,clock,{start:1.5,end:4.5,path:[[208,555],[230,525],[280,440],[350,340]]});
      EX.motion.arrival(ctx,F.seg(clock,4.5,5.2),{x:350,y:340,r:32});
      // Pause at the tree crown, keeping the original floating-tree envelope
      // available to the shared fitter without decorative island motion.
      EX.motion.mover(ctx,clock,{start:5.2,end:8.5,position:time=>
        EX.motion.moverPoint([[350,340],[580,161.75]],F.smooth(F.seg(time,5.2,7.8)))});
      EX.motion.arrival(ctx,F.seg(clock,7.8,8.5),{x:580,y:194,r:32});
      EX.motion.mover(ctx,clock,{start:8.5,end:10.4,path:[[580,161.75],[680,420],[745,409],[760,380]]});
      EX.motion.arrival(ctx,F.seg(clock,10.4,12.4),[735,215,320,165]);
    }
  });}
  K.register('dreamsLucidity',{draw});
})();
