/* EXPLAIN.hiringHalo.draw(ctx,V,{p,t,alpha,labels,highlight})
   Communication spreads to other ratings, then each is rated from its own notes.
   Source: hiring fact ledger F040-F051 [OPM08], [T20], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{

    H.title(ctx,o,'Halo effect: one rating colors the others');
    const spread=F.seg(o.t,1,3),reset=F.seg(o.t,5,7),halo=spread*(1-reset),values=[5,halo>.5?4:2,halo>.5?4:3,halo>.5?5:4];
    const rows=[['communication','Communication','Clear, confident answers'],['problem-solving','Problem solving','Missed the main cause'],['planning','Planning','Plan had no timeline'],['teamwork','Teamwork','Shared credit, asked for input']];
    rows.forEach(([id,name,note],i)=>H.part(ctx,o,id,'row',hot=>{const y=170+i*95;H.box(ctx,65,y,1150,80,hot||(i===0?C.amber:C.blueLt));H.text(ctx,name,85,y+50,hot||C.text);H.text(ctx,note,440,y+50,hot||C.textDim);H.text(ctx,values[i],1165,y+52,hot||C.amber,42,'center');}));
    H.part(ctx,o,'halo','effect',hot=>{const c=hot||C.amber;if(o.labels)H.text(ctx,'One invented candidate; ratings 1 to 5',65,135,hot||C.textDim);ctx.save();ctx.globalAlpha*=.2+.8*halo;H.line(ctx,[[1230,210],[1240,210],[1240,210+285*spread],[1230,210+285*spread]],c,6);ctx.restore();if(halo>0){ctx.save();[18,10,4].forEach((w,i)=>{ctx.globalAlpha=o.alpha*F.ease.out(o.p)*halo*(i+1)*.09;H.line(ctx,[[1120,180],[1195,180],[1195,240+285*spread],[1120,240+285*spread]],c,w);});ctx.restore();}});
    H.part(ctx,o,'evidence-ratings','label',hot=>{H.text(ctx,o.t<1?"Start with each competency's notes":o.t<5?'Halo: Communication lifts other ratings':"Re-rate from each competency's own notes",65,575,hot||C.tealLt);});
    H.note(ctx,o,['One strong impression; the rating shift is invented.']);

  });}
  H.register('hiringHalo',{draw});
})();
