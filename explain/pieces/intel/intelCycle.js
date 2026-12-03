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
    const data = Array.isArray(o.stages) && o.stages.length === 6 && o.stages.every(d=>d&&typeof d==='object') ? o.stages : stages;
    H.heading(ctx,o,'The intelligence cycle','A teaching model: stages overlap and can be revisited');
    const routes = [ [[402,260],[475,260]], [[802,260],[875,260]], [[1204,260],[1230,260],[1230,520],[1204,520]],
      [[878,520],[805,520]], [[478,520],[405,520]], [[76,520],[50,520],[50,260],[76,260]] ];
    routes.forEach((path,i) => window.EXPLAIN.parts.part(ctx,String('step-'+(i+1)+'-to-step-'+((i+1)%6+1)),'edge',()=> (H.flow(ctx,path,window.EXPLAIN.parts.progress(H.part(o,i,6)),o.t + i, H.on(o,i)))));
    xy.forEach(([x,y],i) => window.EXPLAIN.parts.part(ctx,String('step-'+(i+1)),'group',()=> (H.item(ctx,x,y,window.EXPLAIN.parts.progress(H.part(o,i,6)),() => {
      H.box(ctx,-156,-88,312,180,C.ink,H.on(o,i)?C.coral:C.tealDk);
      H.icon(ctx,data[i].icon,0,-35,64,C.tealLt,o.t);
       H.lines(ctx,data[i].label,-132,28,1);
    }))));
    H.call(ctx,o,'New questions',640,385,490,408,o.p,'right',C.amber);
    H.note(ctx,o,'Feedback refines requirements; the loop is not a fixed timetable.');
  }, {stages});
})();
