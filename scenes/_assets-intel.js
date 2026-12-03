/* Intel asset review ONLY. Each frame selects a complete board or key state.
   Not a film: do not play this 23-frame contact-sheet sequence as a lesson.
   The JSON frame index is assets/intel/showcase.json. No narration or audio. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const frames=[
    ['intelCycle',{highlight:5,t:3}],
    ['intelDisciplines',{mode:'grid',highlight:'GEOINT/IMINT',t:2}],
    ['intelDisciplines',{mode:'focus',id:'HUMINT',highlight:'HUMINT',t:2}],
    ['intelDeadDrop',{highlight:1,t:2}],
    ['intelBrushPass',{highlight:1,t:2}],
    ['intelConcealment',{highlight:1,t:2}],
    ['intelMicrodot',{highlight:2,t:2}],
    ['intelCaesar',{shift:3,letter:'A',t:2}],
    ['intelOTP',{highlight:2,t:2}],
    ['intelOTP',{mode:'decrypt',highlight:2,t:2}],
    ['intelEnigma',{positions:[0,0,0],letter:'A',signal:0.5,t:4}],
    ['intelEnigma',{positions:[0,0,0],letter:'A',signal:1,t:8}],
    ['intelPublicKey',{phase:1,highlight:'private',t:6}],
    ['intelCells',{highlight:'cutA',t:2}],
    ['intelLinks',{pathProgress:1,highlight:'B',t:2}],
    ['intelDoubleAgent',{highlight:'left',t:2}],
    ['intelDoubleAgent',{highlight:'right',t:2}],
    ['intelCanary',{match:1,highlight:1,t:2}],
    ['intelACH',{highlight:['1:1','2:2'],t:2}],
    ['intelProbability',{highlight:4,t:2}],
    ['intelConfidence',{highlight:'moderate',t:2}],
    ['intelTimeline',{page:0,highlight:0,t:2}],
    ['intelTimeline',{page:1,highlight:4,t:2}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(frames.length-1,Number.isFinite(frame)?Math.floor(frame):0)),entry=frames[f];
      F.ground(ctx,1280,720,entry[1].t,{motes:{n:28,seed:81,alpha:0.35}});
      EX[entry[0]].draw(ctx,V,Object.assign({p:1,labels:true},entry[1]));
    }
  };
})();
