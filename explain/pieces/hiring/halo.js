/* EXPLAIN.hiringHalo.draw(ctx,V,{p,t,alpha,labels,highlight})
   Communication spreads to other ratings, then each is rated from its own notes.
   Source: hiring fact ledger F040-F051 [OPM08], [T20], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[1,2,3].map((i)=>({key:'bias'+i,owner:'halo',target:['','problem-solving','planning','teamwork'][i],start:1.5+(i-1)*2,arrive:2.8+(i-1)*2,end:3.5+(i-1)*2,path:[[1165,210],[1225,210],[1225,210+i*95],[1120,210+i*95]],box:[1105,170+i*95,100,80]})).concat(
      [1,2,3].map(i=>({key:'own'+i,owner:'evidence-ratings',target:['','problem-solving','planning','teamwork'][i],start:8+(i-1)*2,arrive:9.2+(i-1)*2,end:10+(i-1)*2,path:[[1020,210+i*95],[1090,210+i*95],[1120,210+i*95]],box:[1105,170+i*95,100,80]}))));

    H.title(ctx,o,'Halo effect: one rating colors the others');
    const values=[5,...[2,3,4].map((v,i)=>v+([2,1,1][i])*(H.effect(o,'bias'+(i+1))-H.effect(o,'own'+(i+1))))];
    const rows=[['communication','Communication','Clear, confident answers'],['problem-solving','Problem solving','Missed the main cause'],['planning','Planning','Plan had no timeline'],['teamwork','Teamwork','Shared credit, asked for input']];
    rows.forEach(([id,name,note],i)=>H.part(ctx,o,id,'row',hot=>{const y=170+i*95;H.box(ctx,65,y,1150,80,hot||(i===0?C.amber:C.blueLt));H.text(ctx,name,85,y+50,hot||C.text);H.text(ctx,note,440,y+50,hot||C.textDim);H.text(ctx,Math.round(values[i]),1165,y+52,hot||C.amber,42,'center');}));
    H.part(ctx,o,'halo','effect',hot=>{const c=hot||C.amber;if(o.labels&&o.u>=.94)H.text(ctx,'One invented candidate; ratings 1 to 5',65,135,hot||C.textDim);ctx.save();ctx.globalAlpha*=.2;H.line(ctx,[[1230,210],[1240,210],[1240,495],[1230,495]],c,6);ctx.restore();});
    H.part(ctx,o,'evidence-ratings','label',hot=>{H.text(ctx,"Re-rate from each competency's own notes",65,575,hot||C.tealLt);});
    H.note(ctx,o,['One strong impression; the rating shift is invented.']);

  });}
  H.register('hiringHalo',{draw});
})();
