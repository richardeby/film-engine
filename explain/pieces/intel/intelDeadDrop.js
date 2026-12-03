/* EXPLAIN.intelDeadDrop.draw(ctx,V,{p,t,labels,highlight,title})
   highlight: 0 container, 1 symbolic signal, 2 separate visits.
   Museum concept only: no sites, timings, signals to use or concealment plans. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  H.register('intelDeadDrop',(ctx,o)=>H.exhibit(ctx,o,'Dead drop: an indirect exchange',
    [['Concealment','container'],(o.labels ? ['Signal mark','(symbolic)'] : ['Signal mark']),['Visits at','different times']],(i)=>{
      if(i===0){
        H.box(ctx,-113,-75,226,112,C.tealDk,C.tealLt);
        H.box(ctx,-85,-53,170,68,C.ink);H.icon(ctx,'document',0,-18,58,C.amber);
        H.line(ctx,[[-113,-75],[113,-75]],C.tealLt,8);
        H.call(ctx,o,'Cutaway',82,-36,-115,78,1,'right',C.tealLt);
      }else if(i===1){
        H.box(ctx,-85,-87,170,170,C.navy,C.dusk);
        H.line(ctx,[[-30,-10],[30,-10]],C.amber,9);H.circle(ctx,0,20,7,C.amber);
      }else{
        H.icon(ctx,'person',-96,-19,82,C.tealLt,o.t);H.icon(ctx,'clock',0,-40,70,C.blueLt);
        H.icon(ctx,'person',96,13,82,C.blueLt,o.t);
        H.box(ctx,-27,27,54,34,C.tealDk,C.tealLt);
      }
    },'Historical concept: material exchanged without a face-to-face meeting.'));
})();
