/* EXPLAIN.nervesEnteric.draw(ctx,V,o={mode:'wall'|'circuit',p,t,alpha,
   labels,highlight,animate:true}). wall: generic gut wall cutaway; myenteric
   plexus between longitudinal/circular muscle, submucosal plexus in submucosa.
   circuit: conceptual local sensory-interneuron-motor pathways. Not precise
   GI-region anatomy or a peristaltic timing model. See facts for omissions. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.nervesKit,C=window.FLAT.C;
  function plexus(ctx,id,y,o,col){H.group(ctx,id,'group',()=>{
    for(let i=0;i<6;i++){
      const x=144+i*114;
      if(i<5)H.edge(ctx,'connection-'+(i+1),[[x+12,y],[x+101,y]],o,col,{offset:i*.13});
      H.group(ctx,'ganglion-'+(i+1),'node',()=>{H.oval(ctx,x,y,14,10,H.col(o,'ganglion-'+(i+1),col),o);});
    }
    const ly=id==='submucosal-plexus'?393:y+12;
    H.text(ctx,'label',id==='submucosal-plexus'?'Submucosal plexus':'Myenteric plexus',858,ly,o,{color:col});
    H.leader(ctx,'leader',[[732,y],[785,ly-12],[845,ly-12]],col,o);
  });}
  function draw(ctx,V,o={}){H.begin(ctx,V,o);try{
    if(o.mode==='circuit'){
      H.group(ctx,'sensory','node',()=>{H.box(ctx,55,235,355,202,H.col(o,'sensory',C.tealDk),o);H.contentLines(ctx,'label',['Sensory neurons','Stretch or','chemical signals'],232,294,o,{align:'center'});});
      H.group(ctx,'interneurons','node',()=>{H.box(ctx,480,257,300,158,H.col(o,'interneurons',C.blue),o);H.contentLines(ctx,'label',['Interneurons','Local processing'],630,314,o,{align:'center'});});
      H.group(ctx,'muscle-output','node',()=>{H.box(ctx,906,167,310,154,H.col(o,'muscle-output',C.tealDk),o);H.contentLines(ctx,'label',['Motor neurons','Muscle activity'],1061,222,o,{align:'center'});});
      H.group(ctx,'secretory-output','node',()=>{H.box(ctx,906,398,310,154,H.col(o,'secretory-output',C.indigo),o);H.contentLines(ctx,'label',['Secretomotor','Secretion'],1061,453,o,{align:'center'});});
      H.edge(ctx,'sensory-to-interneurons',[[420,335],[465,335]],o);
      H.edge(ctx,'muscle-path',[[790,315],[837,315],[837,246],[894,246]],o);
      H.edge(ctx,'secretory-path',[[790,356],[837,356],[837,473],[894,473]],o);
      H.text(ctx,'extrinsic-modulation','Sympathetic / parasympathetic inputs modulate local circuits.',640,605,o,{align:'center',size:36,color:C.blueLt});
      H.note(ctx,['Local circuits can function without commands from the brain.','Selected pathways; geometry and signal timing simplified.'],o);
    }else{
      H.text(ctx,'outer','Outside of gut',115,150,o,{color:C.textDim});
      const layers=[['longitudinal-muscle',201,59,C.tealDk,'Longitudinal muscle'],['circular-muscle',306,65,C.teal,'Circular muscle'],['submucosa',371,80,C.indigo,'Submucosa'],['mucosa',451,56,C.blue,'Mucosa'],['lumen',507,82,C.navy,'Lumen']];
      layers.forEach(([id,y,h,col,label])=>H.group(ctx,id,'region',()=>{
        H.box(ctx,103,y,664,h,H.col(o,id,col),o,2);
        if(id==='longitudinal-muscle')for(let j=0;j<3;j++)H.stroke(ctx,[[118,y+13+j*15],[751,y+13+j*15]],C.tealLt,2,o);
        if(id==='circular-muscle')for(let j=0;j<20;j++)H.stroke(ctx,[[120+j*32,y+10],[120+j*32,y+h-10]],C.tealLt,3,o);
        const ly=id==='submucosa'?434:id==='circular-muscle'?347:y+h/2+12;
        H.text(ctx,'label',label,858,ly,o);H.leader(ctx,'leader',[[775,ly-12],[845,ly-12]],C.textDim,o);
        if(id==='submucosa')plexus(ctx,'submucosal-plexus',394,o,C.blueLt);
      }));
      plexus(ctx,'myenteric-plexus',282,o,C.amber);
      H.note(ctx,['Gut-wall cutaway; layer thickness and ganglia enlarged.','Illustrative network activity; not a digestive transit speed.'],o);
    }
  }finally{ctx.restore();}}
  K.register('nervesEnteric',{draw});
})();
