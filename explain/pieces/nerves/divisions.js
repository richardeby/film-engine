/* EXPLAIN.nervesDivisions.draw(ctx,V,o={p,t,alpha,labels,highlight,animate}).
   Somatic vs autonomic MOTOR OUTPUT. Two rows; sensory divisions are not drawn.
   Somatic output includes voluntary movement AND reflexes. Autonomic ganglia
   are outside the CNS. Typical two-neuron chain; adrenal-medulla exception omitted. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.nervesKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){H.begin(ctx,V,o);try{
    H.group(ctx,'somatic','group',()=>{
      H.text(ctx,'heading','Somatic motor',65,153,o,{size:42,color:C.tealLt});
      H.group(ctx,'cns','node',()=>{H.box(ctx,70,205,160,93,H.col(o,'cns',C.tealDk),o);H.content(ctx,'label','CNS',150,263,o,{align:'center'});});
      H.edge(ctx,'motor-neuron',[[237,250],[950,250]],o,C.tealLt);
      H.text(ctx,'axon-label','One motor neuron',590,219,o,{align:'center'});
      H.group(ctx,'skeletal-muscle','region',()=>{H.oval(ctx,1060,250,96,37,H.col(o,'skeletal-muscle',C.teal),o);for(let i=0;i<4;i++)H.stroke(ctx,[[1010+i*30,227],[1010+i*30,273]],C.tealLt,3,o);H.text(ctx,'label','Skeletal muscle',1030,333,o,{align:'center'});});
    });
    H.group(ctx,'autonomic','group',()=>{
      H.text(ctx,'heading','Autonomic motor',65,414,o,{size:42,color:C.blueLt});
      H.group(ctx,'cns','node',()=>{H.box(ctx,70,463,160,93,H.col(o,'cns',C.tealDk),o);H.content(ctx,'label','CNS',150,521,o,{align:'center'});});
      H.edge(ctx,'preganglionic',[[237,509],[580,509]],o,C.blueLt);
      H.text(ctx,'preganglionic-label','Preganglionic',406,473,o,{align:'center'});
      H.group(ctx,'ganglion','node',()=>{H.oval(ctx,630,509,42,36,H.col(o,'ganglion',C.blue),o);H.content(ctx,'label','Ganglion',630,596,o,{align:'center'});});
      H.edge(ctx,'postganglionic',[[680,509],[952,509]],o,C.blueLt);
      H.text(ctx,'postganglionic-label','Postganglionic',824,448,o,{align:'center'});
      H.group(ctx,'targets','region',()=>{H.box(ctx,978,445,240,145,H.col(o,'targets',C.indigo),o);H.contentLines(ctx,'label',['Smooth muscle,','heart muscle,','glands'],1098,483,o,{align:'center'});});
    });
    H.note(ctx,['Motor output comparison; both systems use sensory input.','Somatic includes reflexes; autonomic output is involuntary.'],o);
  }finally{ctx.restore();}}
  K.register('nervesDivisions',{draw});
})();
