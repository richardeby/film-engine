/* EXPLAIN.intelCycle.draw(ctx, V, {p,t,labels,highlight,stages,title})
   highlight: stage index 0..5; stages: six {label:[line,line],icon} entries.
   p builds the loop; t moves a symbolic information pulse, not a process clock. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.intelHelpers;
  const stages = [
    {label:['Planning &','requirements'],icon:'target'}, {label:['Collection'],icon:'people'},
    {label:['Processing'],icon:'process'}, {label:['Analysis'],icon:'search'},
    {label:['Dissemination'],icon:'mail'}, {label:['Feedback'],icon:'document'}
  ];
  const xy = [[240,260],[640,260],[1040,260],[1040,520],[640,520],[240,520]];
  H.register('intelCycle', (ctx,o) => {
    const time=o.clock,lap=6.6,beat=lap/6;
    const data = Array.isArray(o.stages) && o.stages.length === 6 && o.stages.every(d=>d&&typeof d==='object') ? o.stages : stages;
    H.heading(ctx,o,'The intelligence cycle','A teaching model: stages overlap and can be revisited');
    const routes = [ [[402,225],[475,225]], [[802,225],[875,225]], [[1204,225],[1230,225],[1230,485],[1204,485]],
      [[878,485],[805,485]], [[478,485],[405,485]], [[76,485],[50,485],[50,225],[76,225]] ];
    routes.forEach((path,i) => window.EXPLAIN.parts.part(ctx,String('step-'+(i+1)+'-to-step-'+((i+1)%6+1)),'edge',()=> (H.line(ctx,path,H.on(o,i)?C.coral:C.blueLt,2))));
    xy.forEach(([x,y],i) => window.EXPLAIN.parts.part(ctx,String('step-'+(i+1)),'group',()=> (H.item(ctx,x,y,window.EXPLAIN.parts.progress(H.part(o,i,6)),() => {
      H.box(ctx,-156,-88,312,180,C.ink,H.on(o,i)?C.coral:C.tealDk);
      H.icon(ctx,data[i].icon,0,-35,64,C.tealLt,o.t);
       H.lines(ctx,data[i].label,-132,28,1);
      for(let round=0;round<2;round++)EX.motion.arrival(ctx,F.seg(time,1.2+round*lap+((i+5)%6)*beat+.8,(1.2+round*lap+((i+5)%6)*beat+.8)+.3),[-156,-88,312,180]);
    }))));
    H.call(ctx,o,'New questions',640,385,490,408,o.p,'right',C.amber);
    H.note(ctx,o,'Feedback refines requirements; the loop is not a fixed timetable.');
    const travel=[[[240,225],[640,225]],[[640,225],[1040,225]],
      [[1040,225],[1230,225],[1230,485],[1040,485]],[[1040,485],[640,485]],
      [[640,485],[240,485]],[[240,485],[50,485],[50,225],[240,225]]];
    for(let round=0;round<2;round++)for(let i=0;i<6;i++){
      const start=1.2+round*lap+i*beat;
      window.EXPLAIN.parts.fragment(ctx,'step-'+(i+1)+'-to-step-'+((i+1)%6+1),'edge',null,()=>
        EX.motion.mover(ctx,time,{start:start,end:start+.8,path:travel[i]}));
    }
    EX.motion.arrival(ctx,F.seg(time,7.5,(7.5)+.3),[480,365,280,55]);
    EX.motion.arrival(ctx,F.seg(time,14.1,(14.1)+.3),[480,365,280,55]);
  }, {stages});
})();
