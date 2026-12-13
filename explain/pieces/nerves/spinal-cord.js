/* EXPLAIN.nervesSpinalCord.draw(ctx,V,o={p,t,alpha,labels,highlight,animate}).
   Generic spinal-cord transverse section, dorsal at TOP, ventral at BOTTOM.
   Parts: cord/{white-matter,grey-matter,central-canal}, dorsal-root/{ganglion},
   ventral-root,mixed-nerve,orientation. One side's roots shown. Shapes and root
   sizes vary by level; no particular spinal segment or tract map is claimed. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  const grey=[[450,355],[431,323],[406,274],[388,263],[390,308],[407,359],[404,390],[372,431],[382,465],[415,467],[442,422],[450,410],[458,422],[485,467],[518,465],[528,431],[496,390],[493,359],[510,308],[512,263],[494,274],[469,323],[450,355]];
  function greyPath(ctx){F.line(ctx,grey);ctx.closePath();}
  function draw(ctx,V,o={}){
    const clock=F.clamp(H.time(o),0,16), animate=o.animate!==false;
    o={...o,p:1,animate:false};
    H.begin(ctx,V,o);try{
    H.group(ctx,'cord','group',()=>{
      H.group(ctx,'white-matter','region',()=>{
        H.paint(ctx,o,()=>{ctx.fillStyle=H.col(o,'white-matter',C.blueLt);ctx.beginPath();ctx.ellipse(450,367,182,183,0,0,F.TAU);greyPath(ctx);ctx.fill('evenodd');});
        H.stroke(ctx,[[450,187],[450,246]],C.indigo,3,o);H.stroke(ctx,[[450,548],[450,480]],C.indigo,7,o);
        H.text(ctx,'label','White matter',62,200,o);H.leader(ctx,'leader',[[261,214],[318,244]],C.blueLt,o);
      });
      H.group(ctx,'grey-matter','region',()=>{
        H.poly(ctx,grey,H.col(o,'grey-matter',C.teal),o);EX.parts.outline(ctx,grey);
        H.text(ctx,'label','Grey matter',62,510,o);
        H.leader(ctx,'leader',[[285,500],[387,446]],C.tealLt,o);
      });
      H.group(ctx,'central-canal','region',()=>{H.oval(ctx,450,377,7,9,H.col(o,'central-canal',C.ink),o);H.text(ctx,'label','Central canal',640,600,o);H.leader(ctx,'leader',[[636,575],[450,377]],C.textDim,o);});
    });
    H.group(ctx,'dorsal-root','edge',()=>{
      H.stroke(ctx,[[507,276],[631,242],[807,264],[963,361]],H.col(o,'dorsal-root',C.blue),9,o);
      H.edge(ctx,'sensory-in',[[913,323],[822,272],[646,253],[526,281]],o,C.blueLt);
      H.group(ctx,'ganglion','node',()=>{H.oval(ctx,807,264,36,22,H.col(o,'ganglion',C.blue),o);H.lines(ctx,'label',['Dorsal root ganglion','Sensory cell bodies'],774,141,o);H.leader(ctx,'leader',[[806,202],[806,240]],C.blueLt,o);});
      H.lines(ctx,'label',['Dorsal root','Sensory in'],1000,251,o,{align:'center',color:C.blueLt});
    });
    H.group(ctx,'ventral-root','edge',()=>{
      H.stroke(ctx,[[508,440],[636,492],[806,481],[963,377]],H.col(o,'ventral-root',C.teal),9,o);
      H.edge(ctx,'motor-out',[[529,445],[641,484],[800,472],[927,391]],o,C.tealLt);
      H.lines(ctx,'label',['Ventral root','Motor out'],1000,510,o,{align:'center',color:C.tealLt});
    });
    H.group(ctx,'mixed-nerve','edge',()=>{H.stroke(ctx,[[963,369],[1190,369]],H.col(o,'mixed-nerve',C.amber),12,o);H.lines(ctx,'label',['Spinal nerve','Mixed fibres'],1086,418,o,{align:'center'});});
    H.group(ctx,'orientation','legend',()=>{H.content(ctx,'dorsal','Dorsal / back',450,145,o,{align:'center'});H.content(ctx,'ventral','Ventral / front',430,596,o,{align:'center'});});
    // Sensory entry and motor exit are separate routes, not a synapse in
    // the ganglion or an invented connection through the central canal.
    if(animate){
      const M=EX.motion;
      M.mover(ctx,clock,{start:1.5,end:6.5,alpha:F.smooth(F.seg(clock,1.5,1.68))*(1-F.smooth(F.seg(clock,6.32,6.5))),path:[[1190,369],[963,369],[913,323],[822,272],[646,253],[526,281],[507,276]]});
      M.arrival(ctx,F.seg(clock,6.5,7.2),{x:507,y:281,r:24});
      M.mover(ctx,clock,{start:8,end:14.5,alpha:F.smooth(F.seg(clock,8,8.18))*(1-F.smooth(F.seg(clock,14.32,14.5))),path:[[508,440],[529,445],[641,484],[800,472],[927,391],[963,369],[1190,369]]});
      M.arrival(ctx,F.seg(clock,14.5,15.2),{x:1180,y:369,r:22});
    }
    H.note(ctx,['Schematic section; one side\u2019s roots shown, not to scale.'],o);
  }finally{ctx.restore();}}
  K.register('nervesSpinalCord',{draw});
})();
