/* EXPLAIN.decLinearB.draw(ctx,V,{p,t,alpha,labels,highlight})
   Kober's patterns, Ventris's reduced grid and the tripod confirmation.
   Source: decipher fact ledger D025-D049 [CAM], [DAV26], [SAL20].
   Latin syllables stand for grid signs; the tablet is schematic.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,C=window.FLAT.C,F=window.FLAT;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // One sound clue travels from the ending pattern through the grid and
    // place-name reading, then the independent tripod tablet checks the result.
    H.title(ctx,o,'Linear B: patterns to Greek');
    H.part(ctx,o,'kober','comparison',hot=>{
      H.text(ctx,'Kober',48,124,hot||C.tealLt);
      H.text(ctx,'bu-o-no',48,173,hot||C.text);H.text(ctx,'bu-o-na',48,223,hot||C.text);
      H.reveal(ctx,o,0.18,0.23,()=>{
        H.line(ctx,[[200,151],[229,151],[229,222],[200,222]],hot||C.amber);
      H.lines(ctx,['same consonant','n-'],48,276,hot||C.amber);
      });
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:1.2,end:3.8+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[244,206],[300,206],[300,225],[426,225],[426,251]],H.progress({clock:time},1.2,3.8)),
          alpha:F.smooth(F.seg(time,1.2,1.2+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,3.8,3.8+.2*o.clockScale)))
        })
      }));
    },0);
    H.part(ctx,o,'grid','grid',hot=>{
      const x=386,y=139,w=80,h=45;
      ['-a','-i','-o'].forEach((s,i)=>H.text(ctx,s,x+35+i*w,y-22,hot||C.blueLt,36,'center'));
      ['','m-','n-','s-','k-'].forEach((s,i)=>H.text(ctx,s,x-12,y+34+i*h,hot||C.blueLt,36,'right'));
      for(let i=0;i<=3;i++)H.line(ctx,[[x+i*w,y],[x+i*w,y+5*h]],hot||C.blueLt,2);
      for(let i=0;i<=5;i++)H.line(ctx,[[x,y+i*h],[x+3*w,y+i*h]],hot||C.blueLt,2);
      [['a',0,0],['mi',1,1],['ni',1,2],['so',2,3],['no',2,2],['ko',2,4]].forEach(([s,col,row],i)=>{
        H.resolve(ctx,H.progress(o,3.8,4.8),[x,y,3*w,5*h],()=>H.text(ctx,s,x+40+col*w,y+34+row*h,hot||C.text,36,'center'));
      });
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,3.8,3.8+.3*o.clockScale),[386,229,240,45]));
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:5.2,end:7.7+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[620,341],[650,341],[650,405],[306,405],[260,417]],H.progress({clock:time},5.2,7.7)),
          alpha:F.smooth(F.seg(time,5.2,5.2+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,7.7,7.7+.2*o.clockScale)))
        })
      }));
    },1);
    H.part(ctx,o,'place-names','words',hot=>{
      H.resolve(ctx,H.progress(o,7.7,8.7),[44,364,244,174],()=>H.lines(ctx,['a-mi-ni-so','Amnisos','ko-no-so','Knossos'],48,398,hot||C.tealLt,44));
      H.arrow(ctx,[[378,382],[288,382]],hot||C.amber);
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,7.7,7.7+.3*o.clockScale),[44,364,244,174]));
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:9.1,end:11.8+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[272,510],[308,510],[308,541],[610,541]],H.progress({clock:time},9.1,11.8)),
          alpha:F.smooth(F.seg(time,9.1,9.1+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,11.8,11.8+.2*o.clockScale)))
        })
      }));
    },2);
    H.part(ctx,o,'timeline','timeline',hot=>{
      H.line(ctx,[[720,117],[720,461]],hot||C.blueLt);
      [['1948',"Kober's triplets"],['1950','Kober dies'],['Feb 1952','Work Note 17'],['1 Jul 1952','BBC broadcast'],['1953','Tripod tablet']].forEach(([a,b],i)=>{
        const y=119+i*79;H.dot(ctx,720,y,5,hot||C.amber);H.text(ctx,a,746,y,hot||C.amber);H.text(ctx,b,746,y+38,hot||C.text);
      });
    },3);
    H.part(ctx,o,'tripod-tablet','tablet',hot=>{
      H.box(ctx,337,436,348,199,hot||C.tealLt);H.text(ctx,'PY Ta 641',358,478,hot||C.tealLt);
      H.resolve(ctx,H.progress(o,11.8,12.8),[350,488,235,42],()=>H.text(ctx,'ti-ri-po-de',358,523,hot||C.text));
      H.line(ctx,[[372,551],[445,551],[431,575],[386,575],[372,551]],hot||C.tealLt,4);
      H.line(ctx,[[389,575],[381,615]],hot||C.tealLt,4);H.line(ctx,[[408,575],[408,615]],hot||C.tealLt,4);H.line(ctx,[[430,575],[440,615]],hot||C.tealLt,4);
      H.reveal(ctx,o,0.81,0.81,()=>{
        H.resolve(ctx,H.progress(o,12.8,13.5),[490,550,40,54],()=>H.text(ctx,'2',495,596,hot||C.amber,44));
      });
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,11.8,11.8+.3*o.clockScale),[337,436,348,199]));
    },4);
    H.part(ctx,o,'linear-a-limit','card',hot=>{
      H.box(ctx,720,527,510,108,hot||C.blueLt);H.lines(ctx,['Linear A: no trios,','no known language'],742,570,hot||C.text);
    },5);
    H.note(ctx,o,['Schematic tablet; reduced grid; a few steps.']);
  });}H.register('decLinearB',{draw});
})();
