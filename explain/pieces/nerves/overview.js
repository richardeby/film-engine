/* EXPLAIN.nervesOverview.draw(ctx,V,o={p:1,t:0,labels:true,alpha:1,
   highlight:'cns'|'pns'|partId,animate:true}). CNS/PNS anterior body schematic.
   Not a nerve atlas: branches, root levels and tissue colours are illustrative.
   CNS cord stops in the torso; lower peripheral roots continue toward the legs. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  function draw(ctx,V,o={}){
    const clock=16*K.unit(o.p), animate=o.animate!==false;
    o={...o,p:1,animate:false};
    H.begin(ctx,V,o);try{
    H.body(ctx,o);
    H.group(ctx,'cns','group',()=>{
      const co=H.hot(o,'cns')?Object.assign({},o,{highlight:H.hot(o,'cns')}):o;
      H.brain(ctx,640,171,.8,co);
      H.group(ctx,'spinal-cord','region',()=>{H.stroke(ctx,[[640,198],[640,265],[640,399]],H.col(co,'spinal-cord',C.tealLt),12,o);});
      H.group(ctx,'emphasis','mark',()=>{if(o.animate!==false&&H.hot(o,'cns'))H.paint(ctx,o,()=>F.ring(ctx,640,171,43,59,F.mod(H.time(o)*.4,1),C.coral,2));});
      H.lines(ctx,'label',['CNS','Central nervous','system'],65,166,o,{color:H.col(o,'cns',C.tealLt)});
      H.text(ctx,'brain-label','Brain',320,310,o);H.leader(ctx,'brain-leader',[[430,302],[490,302],[615,188]],C.tealLt,o);
      H.lines(ctx,'cord-label',['Spinal','cord'],330,450,o);H.leader(ctx,'cord-leader',[[450,441],[550,441],[634,353]],C.tealLt,o);
    });
    H.group(ctx,'pns','group',()=>{
      const po=H.hot(o,'pns')?Object.assign({},o,{highlight:H.hot(o,'pns')}):o;
      for(const side of [-1,1]){
        const sideName=side===-1?'image-left':'image-right';
        H.group(ctx,sideName,'group',()=>{
          H.group(ctx,'cranial-branches','edge',()=>{H.stroke(ctx,[[640+side*28,187],[640+side*45,212],[640+side*39,227]],H.col(po,'cranial-branches',C.blueLt),4,o);});
          H.group(ctx,'arm-nerves','edge',()=>{H.stroke(ctx,[[640,268],[640+side*68,277],[640+side*107,350],[640+side*147,420]],H.col(po,'arm-nerves',C.blueLt),5,o);});
          H.group(ctx,'trunk-nerves','edge',()=>{for(let j=0;j<4;j++)H.stroke(ctx,[[640,295+j*25],[640+side*35,305+j*25],[640+side*62,318+j*25]],H.col(po,'trunk-nerves',C.blueLt),3,o);});
          H.group(ctx,'lower-roots-and-leg-nerves','edge',()=>{H.stroke(ctx,[[640+side*4,395],[640+side*17,430],[640+side*35,455],[640+side*40,517],[640+side*47,597],[640+side*65,605]],H.col(po,'lower-roots-and-leg-nerves',C.blueLt),5,o);});
        });
      }
      H.lines(ctx,'label',['PNS','Peripheral nervous','system'],845,166,o,{color:H.col(o,'pns',C.blueLt)});
      H.lines(ctx,'definition',['Nerves and ganglia','outside the CNS'],845,352,o);
      H.leader(ctx,'definition-leader',[[838,398],[800,398],[754,365]],C.blueLt,o);
      H.group(ctx,'ganglion','node',()=>{H.oval(ctx,680,309,9,7,H.col(po,'ganglion',C.blueLt),o);});
      H.lines(ctx,'ganglion-label',['Ganglion','Cell-body cluster'],845,508,o);
      H.leader(ctx,'ganglion-leader',[[838,530],[810,530],[680,309]],C.blueLt,o);
    });
    // Authored distribution routes; the whole anatomical map stays still.
    if(animate){
      const M=EX.motion;
      M.mover(ctx,clock,{start:1.5,end:5,alpha:F.smooth(F.seg(clock,1.5,1.68))*(1-F.smooth(F.seg(clock,4.82,5))),path:[[787,420],[747,350],[708,277],[640,268],[640,198],[640,171]]});
      M.arrival(ctx,F.seg(clock,5,5.7),{x:640,y:171,r:38});
      M.mover(ctx,clock,{start:6,end:9.5,alpha:F.smooth(F.seg(clock,6,6.18))*(1-F.smooth(F.seg(clock,9.32,9.5))),path:[[640,171],[640,198],[640,268],[572,277],[533,350],[493,420]]});
      M.arrival(ctx,F.seg(clock,9.5,10.2),{x:493,y:420,r:23});
      M.mover(ctx,clock,{start:10.8,end:14.7,alpha:F.smooth(F.seg(clock,10.8,10.98))*(1-F.smooth(F.seg(clock,14.52,14.7))),path:[[640,171],[640,198],[640,395],[644,395],[657,430],[675,455],[680,517],[687,597],[705,605]]});
      M.arrival(ctx,F.seg(clock,14.7,15.4),{x:705,y:605,r:22});
    }
    H.note(ctx,['Schematic branches and colours; not a nerve-location atlas.'],o);
  }finally{ctx.restore();}}
  K.register('nervesOverview',{draw});
})();
