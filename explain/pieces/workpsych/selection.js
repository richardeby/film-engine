/* EXPLAIN.workpsychSelection.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Selected revised mean operational validities: Sackett, Zhang, Berry & Lievens
   (2022), JAP 107:2040-2068. Corrected correlations with overall job performance,
   not % correct / % variance. Claude verified all four values against the source
   in fix round 1; the estimates and geometry are unchanged.
   Fixed estimates: structured interview .42, work sample .33, cognitive ability
   .31, unstructured interview .19. Exported frozen .estimates includes source.
   Parts: axis, each method (bar/name/value), revision, title, evidence.
   p reveals constant-length bars by opacity, never counts an estimate up from 0.
   t pulses selected bar outline only; data length never changes with time. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  const source='Sackett et al. (2022), doi:10.1037/apl0000994';
  const estimates=Object.freeze([
    {id:'structured-interview',label:'Structured interview',r:.42},
    {id:'work-sample',label:'Work sample',r:.33},
    {id:'cognitive-ability',label:'Cognitive ability',r:.31},
    {id:'unstructured-interview',label:'Unstructured interview',r:.19}
  ].map(d=>Object.freeze(Object.assign({source},d))));
  H.enableMechanism('workpsychSelection');
  H.register('workpsychSelection',(ctx,s)=>{
    // The fixed estimate rides to the scale origin. Its arrival inks the
    // existing full-length bar; this is encoding a value, not changing the data.
    const time=s.clock;
    H.heading(ctx,s,'Selection and job performance','Sackett et al., 2022 · corrected validity estimates');
    const x=548,w=548,top=176,gap=80;
    estimates.forEach((d,i)=>{const y=top+i*gap;
      H.group(ctx,d.id,'bar',()=>{
        const start=1.3+i*3.2,arrival=start+1.8;
        const ink=FLAT.smooth(FLAT.seg(time,arrival,arrival+.9));
        H.paint(ctx,s,'bar','bar',(q,hot)=>{
          const color=i===0?C.teal:C.blue;
          ctx.fillStyle=ink<1?FLAT.mixHex(C.ink,color,.28):color;ctx.fillRect(x,y,w*d.r/.5,45);
          if(ink>0&&ink<1){ctx.fillStyle=color;ctx.fillRect(x,y,w*d.r/.5*ink,45);}
          if(hot||H.on(s,d.id)){
            ctx.strokeStyle=FLAT.rgba(C.coral,.72+.28*Math.sin(s.t*2)**2);ctx.lineWidth=4;
            ctx.strokeRect(x,y,w*d.r/.5,45);
          }
          EXPLAIN.motion.arrival(ctx,FLAT.seg(time,arrival,arrival+.3),[x,y,w*d.r/.5,45]);
        });
        H.text(ctx,s,'name',d.label,48,y+36,{size:38});
        H.text(ctx,s,'value',d.r.toFixed(2),1121,y+36,{size:40});
        H.paint(ctx,s,'estimate','mark',()=>EXPLAIN.motion.mover(ctx,time,{start,end:arrival,
          path:[[1150,y+61],[x,y+61],[x,y+22.5]],label:d.r.toFixed(2)}));
      });
    });
    H.group(ctx,'axis','axis',()=>{
      H.paint(ctx,s,'line','axis',(q,hot)=>H.line(ctx,[[x,489],[x+w,489]],hot?C.coral:C.blueLt,3));
      [0,.1,.2,.3,.4,.5].forEach((v,i)=>{
        H.paint(ctx,s,'tick-'+i,'mark',(q,hot)=>H.line(ctx,[[x+w*v/.5,484],[x+w*v/.5,496]],hot?C.coral:C.blueLt,3));
        H.text(ctx,s,'value-'+i,v.toFixed(1),x+w*v/.5,536,{align:'center'});
      });
      H.text(ctx,s,'name','Corrected correlation',x+w/2,585,{align:'center'});
    });
    H.annotationLines(ctx,s,'revision','2022 revision:\nmany estimates\nrevised downward',48,516,{leading:38,color:C.amber});
    H.footer(ctx,s,'Selected averages, not percentages or a universal ranking.',
      'Corrections and job context matter; uncertainty not shown.');
  },{estimates,source});
})();
