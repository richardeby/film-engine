/* EXPLAIN.nervesKneeReflex.draw(ctx,V,o={p,t,phase:0..1,labels,alpha,highlight}).
   phase defaults to clamp(t/4): 0 rest, .12 stretch, .25 afferent,
   .45 spinal excitation, .60 motor output, .8 extension; no automatic loop.
   Patellar tap stretches quadriceps spindles; Ia afferent excites quadriceps
   alpha motor neuron directly. Side branch uses inhibitory interneuron for
   reciprocal inhibition of hamstrings. L2-L4, chiefly L4; symbolic slowed timing.
   Fixed wire routes are a circuit diagram, NOT axons stretching with the leg. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  function draw(ctx,V,o={}){
    const clock=Number.isFinite(o.phase)?16*K.unit(o.phase):F.clamp(H.time(o),0,16);
    o={...o,p:1};
    H.begin(ctx,V,o);try{
    const kick=F.smooth(F.seg(clock,12.5,14.5));
    H.group(ctx,'leg','group',()=>{
      H.group(ctx,'outline','region',()=>{H.stroke(ctx,[[102,290],[307,355]],C.dusk,58,o);});
      H.group(ctx,'lower-leg','region',()=>{
        const ankle=[307+145*kick,554-45*kick];H.stroke(ctx,[[307,355],ankle],C.blue,43,o);H.stroke(ctx,[ankle,[ankle[0]+42,ankle[1]+12]],C.blue,28,o);
      });
      H.group(ctx,'quadriceps','region',()=>{
        H.stroke(ctx,[[126,283],[278,326]],H.col(o,'quadriceps',C.teal),29+7*kick,o);
        H.text(ctx,'label','Quadriceps',67,202,o,{color:C.tealLt});
        H.group(ctx,'spindle','node',()=>{H.oval(ctx,213,306,25,10,H.col(o,'spindle',C.amber),o);H.content(ctx,'label','Muscle spindle',62,250,o);});
      });
      H.group(ctx,'hamstrings','region',()=>{H.stroke(ctx,[[118,330],[273,370]],H.col(o,'hamstrings',C.blueLt),18,o);H.text(ctx,'label','Hamstrings',63,427,o,{color:C.blueLt});});
      H.group(ctx,'patellar-tendon','edge',()=>{H.stroke(ctx,[[307,346],[319,392]],C.textDim,9,o);H.lines(ctx,'label',['Patellar','tendon'],395,378,o);H.leader(ctx,'leader',[[389,386],[328,385]],C.textDim,o);});
      H.group(ctx,'tap','mark',()=>{
        const tap=F.bump(clock,1.8,.6);H.stroke(ctx,[[399-31*tap,465],[353-31*tap,408]],C.textDim,9,o);H.stroke(ctx,[[340-31*tap,419],[366-31*tap,397]],C.amber,18,o);
        H.text(ctx,'label','Tap',375,531,o);EX.motion.arrival(ctx,F.seg(clock,2.1,2.6),{x:317,y:384,r:24});
      });
    });
    H.group(ctx,'cord','group',()=>{
      H.box(ctx,848,180,358,404,C.indigo,o,40);
      H.text(ctx,'title','Spinal cord',1025,148,o,{align:'center'});
      H.text(ctx,'levels','L2\u2013L4 (chiefly L4)',1025,190,o,{align:'center'});
      H.group(ctx,'quadriceps-motor-neuron','node',()=>{H.oval(ctx,942,439,25,24,H.col(o,'quadriceps-motor-neuron',C.teal),o);H.lines(ctx,'label',['Alpha motor','neuron'],680,530,o,{align:'center'});H.leader(ctx,'leader',[[781,523],[927,451]],C.tealLt,o);});
      H.group(ctx,'excitatory-synapse','node',()=>{H.oval(ctx,942,402,8,8,H.col(o,'excitatory-synapse',C.amber),o);H.content(ctx,'sign','+',898,418,o,{color:C.amber});});
      H.group(ctx,'inhibitory-interneuron','node',()=>{H.oval(ctx,1130,332,17,17,H.col(o,'inhibitory-interneuron',C.blue),o);H.contentLines(ctx,'label',['Inhibitory','interneuron'],1175,228,o,{align:'right'});});
      H.group(ctx,'hamstrings-motor-neuron','node',()=>{H.oval(ctx,1129,470,23,23,H.col(o,'hamstrings-motor-neuron',C.blueLt),o);});
      H.edge(ctx,'collateral',[[942,283],[1067,283],[1120,315]],Object.assign({},o,{animate:false}),C.amber);
      H.group(ctx,'inhibition','edge',()=>{H.stroke(ctx,[[1130,353],[1130,434]],C.blueLt,4,o);H.stroke(ctx,[[1114,435],[1146,435]],C.blueLt,5,o);H.content(ctx,'sign','\u2212',1087,426,o,{color:C.blueLt});});
      H.lines(ctx,'direct-label',['Direct','excitation'],830,345,o,{align:'right'});
    });
    H.group(ctx,'sensory-route','edge',()=>{
      const pts=[[215,306],[370,306],[370,222],[942,222],[942,391]];H.stroke(ctx,pts,H.col(o,'sensory-route',C.amber),5,o);
      H.paint(ctx,o,()=>F.arrow(ctx,[[942,330],[942,391]],1,{color:C.amber,width:4,head:10}));

      H.lines(ctx,'label',['Ia sensory fibre','Toward spinal cord'],530,145,o,{align:'center',color:C.amber});
      H.group(ctx,'ganglion','node',()=>{H.oval(ctx,770,221,22,15,C.blue,o);H.content(ctx,'label','DRG',770,277,o,{align:'center'});});
    });
    H.group(ctx,'motor-route','edge',()=>{
      const pts=[[921,442],[860,480],[571,480],[571,320],[279,320]];H.stroke(ctx,pts,H.col(o,'motor-route',C.tealLt),5,o);
      H.paint(ctx,o,()=>F.arrow(ctx,[[340,320],[279,320]],1,{color:C.tealLt,width:4,head:10}));

      H.text(ctx,'label','Motor output',700,434,o,{align:'center',color:C.tealLt});
    });
    H.group(ctx,'hamstrings-output','edge',()=>{H.stroke(ctx,[[1129,493],[1195,493],[1195,590],[555,590],[264,371]],C.blueLt,3,o,[8,8]);H.text(ctx,'label','Reduced drive',1050,562,o,{color:C.blueLt,align:'center'});});
    // One slowed direct reflex. The inhibitory side branch remains readable
    // throughout; fixed wires never move with the leg.
    const M=EX.motion;
    M.mover(ctx,clock,{start:2.6,end:7.5,alpha:F.smooth(F.seg(clock,2.6,2.78))*(1-F.smooth(F.seg(clock,7.32,7.5))),path:[[215,306],[370,306],[370,222],[942,222],[942,402]]});
    M.arrival(ctx,F.seg(clock,7.5,8.2),{x:942,y:439,r:31});
    // Four pixels beside the vertical wire keeps the full token clear of the
    // adjacent Motor output caption while its footprint still follows it.
    M.mover(ctx,clock,{diameter:26,start:8.2,end:12.5,alpha:F.smooth(F.seg(clock,8.2,8.38))*(1-F.smooth(F.seg(clock,12.32,12.5))),path:[[921,442],[860,480],[567.3,480],[567.3,320],[279,320]]});
    M.arrival(ctx,F.seg(clock,12.5,13.1),{x:213,y:306,r:32});
    H.note(ctx,['Tap stretches muscle spindles; knee extension follows.','Slowed schematic. DRG = dorsal root ganglion.'],o);
  }finally{ctx.restore();}}
  K.register('nervesKneeReflex',{draw});
})();
