/* EXPLAIN.longevitySleep.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Four dimensions of sleep plus two evidence cards. No hourly target, risk
   percentage, sleep-stage sequence or treatment recommendation. Crescent is
   an icon, not a lunar phase. Parts: duration, quality, regularity, timing,
   cohorts, experiments. t changes emphasis, not clock time or health. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C;
  H.register('longevitySleep',(ctx,S)=>{
    H.header(ctx,S,'Sleep and health: more than hours','Evidence: observational cohorts + short sleep experiments');
    const dims=[['duration','Duration'],['quality','Quality'],['regularity','Regularity'],['timing','Timing']];
    dims.forEach((d,i)=>{
      const x=48+i*302;
      H.group(ctx,d[0],'card',()=>{
        H.mark(ctx,S,'surface','region',(q,hot)=>H.box(ctx,x,157,278,170,C.indigo,hot?C.coral:undefined),d[0]);
        H.mark(ctx,S,'symbol','mark',(q,hot)=>{
          if(i===0){H.dot(ctx,x+139,212,29,hot?C.coral:C.amberCore);H.dot(ctx,x+151,200,27,C.indigo);}
          else if(i===1){H.line(ctx,[[x+101,214],[x+125,235],[x+172,192]],hot?C.coral:C.tealLt,6);}
          else if(i===2){for(let k=0;k<3;k++)H.line(ctx,[[x+103+k*36,194],[x+103+k*36,234]],hot?C.coral:C.tealLt,8);}
          else {ctx.strokeStyle=hot?C.coral:C.blueLt;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x+139,212,29,0,FLAT.TAU);ctx.stroke();H.line(ctx,[[x+139,191],[x+139,212],[x+155,219]],C.blueLt,4);}
        },d[0]);
        H.text(ctx,S,'label',d[1],x+139,294,{align:'center'});
      });
    });
    H.panel(ctx,S,'cohorts',48,366,566,244,'Cohorts: mortality links','Short and long sleep can\ntrack higher mortality.\nIllness may affect sleep.','Observational',C.tealDk,{annotationLines:[2]});
    H.panel(ctx,S,'experiments',644,366,588,244,'Sleep restriction studies','Short-term effects on\nmetabolism and alertness.\nNo extra-years estimate.','Experimental; short term',C.indigo,{annotationLines:[2]});
    H.footer(ctx,S,'Association alone does not establish the direction of cause.\nIcons are symbolic; this is not individual sleep advice.');
  });
})();
