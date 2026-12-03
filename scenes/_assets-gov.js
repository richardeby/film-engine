/* Government assets: a still-review page, not a film. Frames 0..14 match
   assets/gov/showcase.json. All pieces are fully built; t is intentionally
   fixed per frame so a review still is independent of playback history. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN;
  const frames=[
    ['govTypes',{page:0}],['govTypes',{page:1}],
    ['govPowers',{view:'laws',highlight:'legislative'}],['govPowers',{view:'courts',highlight:'judicial'}],
    ['govExecutive',{system:'presidential'}],['govExecutive',{system:'parliamentary'}],
    ['govTerritory',{highlight:'federal'}],
    ['govElections',{method:'compare'}],['govElections',{method:'irv',round:0,transfer:1}],
    ['govBill',{view:'passage'}],['govBill',{view:'veto',outcome:'override'}],
    ['govConstitution',{view:'framework'}],['govConstitution',{view:'amendment'}],
    ['govCompare',{page:0}],['govCompare',{page:1}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),spec=frames[i],at=2.4+i*0.19;
      F.ground(ctx,1280,720,at,{motes:{n:36,seed:71,alpha:0.5}});
      EX[spec[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:at,labels:true},spec[1]));
    },
  };
})();
