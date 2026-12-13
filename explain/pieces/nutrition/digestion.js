/* EXPLAIN.digestion.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'tract'|'absorption', flow:0..1})
   .anchor(name,V) -> screen point in tract mode: mouth, oesophagus, stomach,
   liver, pancreas, small, large. flow is bolus position; omitted follows t.
   Frontal schematic: patient's right is viewer's left. Accessory organs
   deliver secretions into the small intestine; food does not pass through
   liver/pancreas. Absorption view shows a symbolic villus, blood and lymph.
   Geometry, particle numbers and transit times are explicitly not to scale. */
(function(){
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P,motion:M}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const anchors={mouth:[580,164],oesophagus:[605,226],stomach:[711,309],liver:[492,301],pancreas:[643,376],small:[617,483],large:[452,500]};
  const route=[[580,164],[603,209],[611,265],[702,300],[690,345],[580,355],[548,387],[585,420],[678,439],[555,460],[681,484],[556,507],[477,536],[452,510],[452,416],[598,408],[757,419],[760,548],[652,585],[650,620]];
  const anchor=(name,V={ox:0,oy:0,s:1})=>F.pt(anchors[name]||anchors.small,V);
  function tract(ctx,q,o){
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Digestion: the route through the body',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Frontal schematic; organs and transit time not to scale',p:P.progress(q.p)});
})));
    const organs=[
      ['mouth',()=>{P.leaf(ctx, "box", 'mark', () => (K.box(ctx,{...H.boxInk,x:546,y:151,w:68,h:25,fill:C.teal,radius:12})));P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[555,163],[605,163]],C.tealLt,3)));}],
      ['oesophagus',()=>P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[580,171],[603,211],[611,271]],C.teal,22)))],
      ['stomach',()=>{
        H.shape(ctx,[[612,266],[661,268],[687,246],[726,263],[752,304],[735,346],[682,359],[632,336],[601,345],[591,323],[632,310]],C.teal);
        [0,1,2].forEach(k=>P.part(ctx, "0-1-2" + '-' + (0 + 1), 'group', () => (H.stroke(ctx,[[668+k*15,276],[692+k*12,303],[672+k*12,331]],C.tealDk,4))));
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[616,338],[573,350],[543,380],[560,407],[587,421]],C.teal,22)));
      }],
      ['liver',()=>{
        H.shape(ctx,[[420,274],[495,260],[573,284],[575,318],[512,340],[439,327]],C.blue);
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[516,280],[501,305],[505,332]],C.blueLt,3)));
        // Schematic bile duct, distinguished from the wide food lumen.
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[540,321],[550,348],[555,380]],C.blueLt,5)));
      }],
      ['pancreas',()=>{
        H.shape(ctx,[[568,368],[599,359],[652,363],[707,381],[668,393],[607,389],[575,384]],C.blue);
        for(let i=0;i<7;i++)P.leaf(ctx, "dot", 'mark', () => (K.marker(ctx,{...H.dotInk,x:588+i*16,y:374+Math.sin(i)*4,rx:5,fill:C.blueLt})));
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[677,380],[598,377],[556,380]],C.blueLt,4)));
      }],
      ['large',()=>{
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[455,551],[452,490],[452,417],[543,407],[650,410],[755,419],[761,490],[758,548],[712,576],[652,585],[650,620]],C.blue,30)));
        for(let i=0;i<6;i++){P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[443,438+i*19],[461,440+i*19]],C.blueLt,3,1,false)));P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[750,443+i*18],[769,445+i*18]],C.blueLt,3)));}
        for(let i=0;i<9;i++)P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[480+i*29,398],[478+i*29,418]],C.blueLt,3)));
      }],
      ['small',()=>{
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[587,421],[675,439],[556,460],[683,483],[556,506],[506,526],[476,538]],C.teal,23)));
        P.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[587,418],[675,436],[556,457],[683,480],[556,503],[506,523],[476,535]],C.tealLt,4)));
      }],
    ];
    organs.forEach(([id,fn],i)=>P.part(ctx, id, 'region', () => (H.item(ctx,q,i,organs.length,()=>{
      fn();if(K.hot(q.highlight,{id})){const a=anchors[id];ctx.strokeStyle=F.rgba(C.coral,K.hot(q.highlight,{id}));ctx.lineWidth=4;ctx.beginPath();ctx.arc(a[0],a[1],29+Math.sin(q.t*2)*2,0,F.TAU);ctx.stroke();}
    }))));
    // One bolus follows the actual lumen, with a pause at each organ.
    // Local data is the authored route and its itinerary; motion owns all ink.
    const itinerary=[
      {start:1.2,end:3.3,from:0,to:3,at:anchors.stomach},
      {start:4,end:6.2,from:3,to:7,at:[585,420]},
      {start:6.9,end:10.2,from:7,to:12,at:[477,536]},
      {start:10.9,end:14.5,from:12,to:19,at:[650,620]}
    ];
    const lumen=F.sample(route,false,12);
    P.leaf(ctx, "dot", 'mark', () => {
      if(Number.isFinite(o.flow)){
        M.mover(ctx,q.clock,{point:M.moverPoint(lumen,F.clamp(o.flow)),echoes:0});
        return;
      }
      for(const leg of itinerary){
        const path=lumen.slice(leg.from*12,leg.to*12+1);
        M.mover(ctx,q.clock,{start:leg.start,end:leg.end,path});
        M.mover(ctx,q.clock,{start:leg.end,end:leg.end+.6,point:path.at(-1),echoes:0});
      }
    });
    P.leaf(ctx, "glow", 'mark', () => {
      if(Number.isFinite(o.flow))return;
      for(const leg of itinerary)M.arrival(ctx,F.seg(q.clock,leg.end,leg.end+.6),{x:leg.at[0],y:leg.at[1],r:28});
    });
    const labels=[
      ['mouth',64,180,'Mouth',null],['oesophagus',900,185,'Oesophagus',null],
      ['liver',64,309,'Liver','Makes bile'],['stomach',900,294,'Stomach',null],
      ['pancreas',900,409,'Pancreas','Digestive enzymes'],
      ['large',64,515,'Large intestine','Water recovery'],
      ['small',900,542,'Small intestine','Most absorption'],
    ];
    labels.forEach((a,i)=>P.link(ctx, "label", 'label', a[0], () => (K.callout(ctx,{x:anchors[a[0]][0],y:anchors[a[0]][1],lx:a[1],ly:a[2],text:a[3],sub:a[4],
      color:F.mixHex(C.tealLt,C.coral,K.hot(q.highlight,{id:a[0]})),p:P.progress(P.progress(F.stagger(q.p,i,7,0.42))),t:q.t,labels:q.labels,part:H.labelPart}))));
    P.leaf(ctx, "label-food-stays-in-the-tract-liver-and-pancreas-add-secretions", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Food stays in the tract; liver and pancreas add secretions.',p:P.progress(q.p)});
})));
  }
  function absorption(ctx,q){
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Most nutrient absorption: small intestine',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Enlarged villus schematic; routes and sizes simplified',p:P.progress(q.p)});
})));
    P.part(ctx, "villus", 'region', () => (H.item(ctx,q,0,3,p=>{
      K.box(ctx,{...H.boxInk,x:440,y:562,w:380,h:44,fill:C.tealDk});
      H.shape(ctx,[[466,572],[478,359],[518,239],[562,191],[612,216],[655,331],[684,568]],C.teal);
      H.stroke(ctx,[[486,551],[495,363],[531,258],[562,219],[596,241],[632,347],[656,551]],C.tealLt,5);
      // Blood capillary loop and blind-ended lymph vessel are separate.
      P.part(ctx, "blood-capillary", 'region', () => (H.stroke(ctx,[[512,581],[516,388],[539,286],[566,263],[600,303],[628,416],[630,580]],C.blueLt,13,F.ease.out(p))));
      P.part(ctx, "lymph-vessel", 'region', () => (H.stroke(ctx,[[573,579],[574,446],[566,338]],C.blue,22,F.ease.out(p))));
      P.link(ctx, "tip", 'mark', "villus/lymph-vessel", () => (K.marker(ctx,{...H.dotInk,x:566,y:338,rx:11,fill:C.blue})));
      for(let i=0;i<11;i++)K.marker(ctx,{...H.dotInk,x:478+i*3,y:475-i*18,rx:4,fill:C.textDim});
    })));
    const transfers=[
      {pts:[[315,320],[448,321],[517,340]],color:C.amber,phase:0},
      {pts:[[838,420],[699,421],[575,452]],color:C.coral,phase:0.4},
    ];
    transfers.forEach((a,i)=>P.part(ctx, "transfers" + '-' + (i + 1), 'group', () => (H.item(ctx,q,i+1,3,p=>{
      F.arrow(ctx,a.pts,F.ease.out(p),{color:a.color,width:4});
      if(P.build(q.p)>0.95){const at=F.at(F.poly(a.pts),F.mod(q.t*0.22+a.phase,1));K.marker(ctx,{...H.dotInk,x:at[0],y:at[1],rx:7,fill:a.color});}
    }))));
    P.link(ctx, "label", 'label', "villus/blood-capillary", () => (K.callout(ctx,{x:514,y:347,lx:48,ly:213,text:'Sugars + amino acids',sub:'Into the blood',color:C.amber,p:P.progress(q.p),t:q.t,labels:q.labels,part:H.labelPart})));
    P.link(ctx, "label", 'label', "villus/lymph-vessel", () => (K.callout(ctx,{x:569,y:448,lx:871,ly:324,text:'Most dietary fats',sub:'First into lymph',color:C.coral,p:P.progress(q.p),t:q.t,labels:q.labels,part:H.labelPart})));
    P.link(ctx, "label", 'label', "villus", () => (K.callout(ctx,{...H.callInk,x:620,y:538,lx:871,ly:520,text:'Villus',sub:'Adds surface area',p:P.progress(q.p),t:q.t,labels:q.labels})));
    P.leaf(ctx, "label-most-water-is-also-absorbed-in-the-small-intestine", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Most water is also absorbed in the small intestine.',p:P.progress(q.p)});
})));
  }
  function draw(ctx,V,o={}){const q=K.state(o,{labels:'boolean'});
    if(o.mode!=='absorption'){q.clock=F.clamp(q.t,0,16);q.p=1;q.t=16;}
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{if(o.mode==='absorption')absorption(ctx,q);else tract(ctx,q,o);});}
  K.register('digestion',{draw,anchor,anchors});
})();
