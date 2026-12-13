/* EXPLAIN.notDinosaurs.draw(ctx,V,{page:0|1,p,t,alpha,labels,highlight})
   Two examples per plate. icon(ctx,id,x,y,s,o) uses x=0..400 local units.
   ids: pterosaur, plesiosaur, mosasaur, dimetrodon. Curved shaded symbols;
   fixed name/feature/reason captions, no leaders over animal silhouettes.
   Group membership defines a dinosaur. Schematic and not to common scale. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  const library=[
    {id:'pterosaur',name:'Pterosaurs',why:['Flying archosaurs;','a separate branch.'],part:'Wing on finger IV'},
    {id:'plesiosaur',name:'Plesiosaurs',why:['Marine sauropterygians;','outside Dinosauria.'],part:'Four flippers'},
    {id:'mosasaur',name:'Mosasaurs',why:['Marine squamates;','relatives of lizards.'],part:'Marine lizard'},
    {id:'dimetrodon',name:'Dimetrodon',why:['Synapsid, on the','mammal side of the tree.'],part:'Before dinosaurs'}
  ];
  function flipper(ctx,x,y,tx,ty,w,color){ return window.EXPLAIN.parts.part(ctx, "flipper", 'region', () => {
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',x-w,y],['C',x-w,ty+(y-ty)*0.4,tx-11,ty-6,tx,ty],['Q',tx+16,ty+4,tx+10,ty+14],['C',tx+4,ty+20,x+w,y+19,x+w,y],['Z']],H.gradient(ctx,color,Math.min(y,ty),Math.max(y,ty)+14))));
  }); }
  function finish(ctx,outline,color,belly){ return window.EXPLAIN.parts.part(ctx, "body", 'region', () => {
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,outline,H.gradient(ctx,color,-150,45))));
    ctx.save();H.path(ctx,outline);ctx.clip();
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,...belly,F.rgba(C.blueLt,0.22))));
    ctx.save();ctx.translate(0,2);window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,outline,F.rgba(C.tealLt,0.46),4)));ctx.restore();ctx.restore();
  }); }
  function icon(ctx,id,x,y,s,o={}){ return window.EXPLAIN.parts.part(ctx, "animal", 'group', () => {
    if(!library.some(d=>d.id===id)||!Number.isFinite(s)||s<=0)return;
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    const t=H.time(o),col=C.teal,light=C.tealLt;
    if(id==='pterosaur'){
      // Concave membrane trailing edges; the leading edge follows the long digit.
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',199,-39],['Q',173,-81,155,-100],['C',121,-125,52,-157,10,-178],['C',54,-127,67,-78,92,-60],['Q',148,-55,183,8],['L',200,0],['Z']],H.gradient(ctx,C.blue,-178,10))));
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',213,-39],['Q',248,-83,270,-100],['C',302,-127,362,-153,396,-169],['C',360,-123,345,-76,318,-58],['Q',259,-50,230,9],['L',210,0],['Z']],H.gradient(ctx,C.teal,-170,10))));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',199,-39],['Q',173,-81,155,-100],['C',121,-125,52,-157,10,-178]],F.rgba(light,0.65),3.5)));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',213,-39],['Q',248,-83,270,-100],['C',302,-127,362,-153,396,-169]],F.rgba(light,0.65),3.5)));
      for(const a of [[155,-100,180,4],[270,-100,231,4]])window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',a[0],a[1]],['Q',(a[0]+a[2])/2,a[1]+58,a[2],a[3]]],F.rgba(C.blueLt,0.2),2)));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,205,-10,18,40,H.gradient(ctx,col,-60,30))));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',207,-38],['Q',207,-62,225,-71]],col,17)));
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',215,-74],['Q',224,-96,241,-91],['Q',272,-85,296,-83],['Q',269,-72,240,-69],['Q',224,-65,215,-74],['Z']],H.gradient(ctx,col,-95,-64))));
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',222,-85],['Q',207,-104,207,-114],['Q',226,-106,243,-87],['Z']],C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,235,-82,3.3,t)));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',199,20],['Q',185,28,181,43],['L',190,45]],col,6)));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',214,20],['Q',232,28,236,42],['L',245,43]],col,6)));
    }else if(id==='plesiosaur'){
      flipper(ctx,113,-25,65,-76,16,C.blue);flipper(ctx,194,-24,218,-77,16,C.blue);
      const outline=[['M',0,1],['C',33,-5,54,-19,85,-30],['C',127,-59,189,-47,220,-33],['C',256,-35,273,-95,307,-105],['Q',344,-118,367,-104],['Q',381,-94,365,-89],['Q',338,-82,320,-88],['C',293,-86,282,-31,249,-6],['C',217,24,168,33,123,27],['C',75,16,41,4,0,1],['Z']];
      finish(ctx,outline,col,[160,13,85,21]);
      flipper(ctx,111,7,66,70,17,C.teal);flipper(ctx,198,10,235,68,18,C.teal);
      window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,354,-102,3.6,t)));window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',350,-92],['Q',360,-90,370,-94]],C.tealDk,2)));
    }else if(id==='mosasaur'){
      flipper(ctx,162,-22,125,-65,12,C.blue);flipper(ctx,273,-16,293,-54,12,C.blue);
      const outline=[['M',0,-46],['Q',32,-34,53,-23],['Q',80,-40,101,-57],['Q',93,-23,78,-5],['C',131,-23,188,-48,245,-39],['C',286,-37,320,-21,351,-16],['Q',382,-11,400,-7],['Q',400,4,391,9],['C',350,23,295,27,247,24],['C',177,20,122,5,80,15],['Q',63,37,43,51],['Q',45,23,43,9],['Q',21,-21,0,-46],['Z']];
      finish(ctx,outline,col,[236,12,109,15]);
      flipper(ctx,157,9,119,64,12,C.teal);flipper(ctx,279,11,307,55,13,C.teal);
      window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,352,-9,4,t)));window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',349,8],['Q',373,8,394,3]],C.tealDk,2.3)));
    }else{
      const sail=[['M',96,-29],['C',116,-105,143,-160,176,-165],['C',215,-166,241,-95,269,-25],['Z']];
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,sail,H.gradient(ctx,C.blueLt,-165,-25))));
      ctx.save();H.path(ctx,sail);ctx.clip();
      for(let i=0;i<7;i++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',112+i*22,-28],['Q',110+i*23,-95,121+i*20,-164]],F.rgba(C.blue,0.58),3)));ctx.restore();
      for(const a of [[154,-12,112,30],[262,-10,294,31]])window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',a[0],a[1]],['Q',a[2]-12,a[3]-11,a[2],a[3]],['Q',a[2]+8,a[3]+14,a[2]+26,a[3]+17]],C.tealDk,12)));
      const outline=[['M',0,-9],['C',54,-13,102,-37,153,-48],['C',202,-60,257,-47,300,-29],['Q',324,-26,344,-39],['C',365,-48,385,-31,397,-22],['Q',404,-12,393,0],['Q',371,18,337,9],['Q',313,-2,287,-4],['C',242,10,172,13,117,-2],['C',76,-9,37,-8,0,-9],['Z']];
      finish(ctx,outline,col,[219,0,88,14]);
      for(const a of [[158,-9,118,34],[267,-8,305,36]]){
        window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',a[0],a[1]],['Q',a[2]-10,a[3]-13,a[2],a[3]],['Q',a[2]+9,a[3]+12,a[2]+26,a[3]+15]],col,15)));
        for(let j=0;j<3;j++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',a[2]+18,a[3]+11],['Q',a[2]+26+j*5,a[3]+11,a[2]+28+j*5,a[3]+17]],C.tealLt,2.4)));
      }
      window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,359,-25,4,t)));window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',359,-9],['Q',378,-3,393,-13]],C.tealDk,2.5)));
    }
    ctx.restore();
  }); }
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;
    const p=H.progress(o),page=Math.round(K.unit(o.page,0)),t=H.time(o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Not dinosaurs','Kinship defines the group—not where an animal lived.',o)));
    library.slice(page*2,page*2+2).forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
      const x=60+i*620,q=window.EXPLAIN.parts.progress(F.stagger(p,i,2));
      window.EXPLAIN.parts.leaf(ctx, d.id, 'group', () => (H.pop(ctx,x,150,q,()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,0,560,460,F.rgba(C.ink,0.42))));window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.emphasis(ctx,0,0,560,460,H.hi(o,d.id),t)));
        icon(ctx,d.id,70,240,1.02,o);
        {
          window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.label(ctx,d.name,25,50,1,{size:42})));window.EXPLAIN.parts.leaf(ctx, "label-part", 'label', () => (H.label(ctx,d.part,25,330,1)));
          d.why.forEach((s,j)=>window.EXPLAIN.parts.part(ctx, "why" + '-' + (j + 1), 'group', () => (H.label(ctx,s,25,390+j*43,1,{color:C.textDim}))));
        }
      })));
    }); });
    if(o.labels!==false)window.EXPLAIN.parts.leaf(ctx, "label-all-four-are-outside-dinosauria-schematic-not-to-scale", 'label', () => (H.label(ctx,'All four are outside Dinosauria · schematic, not to scale',60,685,p,{color:C.textDim})));
    ctx.restore();
  }
  K.register('notDinosaurs',{draw,icon,library});
window.EXPLAIN.parts.attach(window.EXPLAIN.notDinosaurs, 'notDinosaurs', 5, ['icon']);
})();
