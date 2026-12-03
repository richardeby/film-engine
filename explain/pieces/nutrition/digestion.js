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
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
  const anchors={mouth:[580,164],oesophagus:[605,226],stomach:[711,309],liver:[492,301],pancreas:[643,376],small:[617,483],large:[452,500]};
  const route=[[580,164],[603,209],[611,265],[702,300],[690,345],[580,355],[548,387],[585,420],[678,439],[555,460],[681,484],[556,507],[477,536],[452,510],[452,416],[598,408],[757,419],[760,548],[652,585],[650,620]];
  const anchor=(name,V={ox:0,oy:0,s:1})=>F.pt(anchors[name]||anchors.small,V);
  function tract(ctx,q,o){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Digestion: the route through the body','Frontal schematic; organs and transit time not to scale')));
    const organs=[
      ['mouth',()=>{window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,546,151,68,25,C.teal,undefined,12)));window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[555,163],[605,163]],C.tealLt,3)));}],
      ['oesophagus',()=>window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[580,171],[603,211],[611,271]],C.teal,22)))],
      ['stomach',()=>{
        window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[612,266],[661,268],[687,246],[726,263],[752,304],[735,346],[682,359],[632,336],[601,345],[591,323],[632,310]],C.teal)));
        [0,1,2].forEach(k=>window.EXPLAIN.parts.part(ctx, "0-1-2" + '-' + (0 + 1), 'group', () => (H.stroke(ctx,[[668+k*15,276],[692+k*12,303],[672+k*12,331]],C.tealDk,4))));
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[616,338],[573,350],[543,380],[560,407],[587,421]],C.teal,22)));
      }],
      ['liver',()=>{
        window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[420,274],[495,260],[573,284],[575,318],[512,340],[439,327]],C.blue)));
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[516,280],[501,305],[505,332]],C.blueLt,3)));
        // Schematic bile duct, distinguished from the wide food lumen.
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[540,321],[550,348],[555,380]],C.blueLt,5)));
      }],
      ['pancreas',()=>{
        window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[568,368],[599,359],[652,363],[707,381],[668,393],[607,389],[575,384]],C.blue)));
        for(let i=0;i<7;i++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,588+i*16,374+Math.sin(i)*4,5,C.blueLt)));
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[677,380],[598,377],[556,380]],C.blueLt,4)));
      }],
      ['large',()=>{
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[455,551],[452,490],[452,417],[543,407],[650,410],[755,419],[761,490],[758,548],[712,576],[652,585],[650,620]],C.blue,30)));
        for(let i=0;i<6;i++){window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[443,438+i*19],[461,440+i*19]],C.blueLt,3,1,false)));window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[750,443+i*18],[769,445+i*18]],C.blueLt,3)));}
        for(let i=0;i<9;i++)window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[480+i*29,398],[478+i*29,418]],C.blueLt,3)));
      }],
      ['small',()=>{
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[587,421],[675,439],[556,460],[683,483],[556,506],[506,526],[476,538]],C.teal,23)));
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[587,418],[675,436],[556,457],[683,480],[556,503],[506,523],[476,535]],C.tealLt,4)));
      }],
    ];
    organs.forEach(([id,fn],i)=>window.EXPLAIN.parts.part(ctx, id, 'region', () => (H.item(ctx,q,i,organs.length,()=>{
      fn();if(H.hot(q,id)){const a=anchors[id];ctx.strokeStyle=F.rgba(C.coral,H.hot(q,id));ctx.lineWidth=4;ctx.beginPath();ctx.arc(a[0],a[1],29+Math.sin(q.t*2)*2,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));}
    }))));
    if(window.EXPLAIN.parts.build(q.p)>0.95){
      const u=F.clamp(H.num(o.flow,F.mod(q.t/14,1))), a=F.at(F.poly(F.sample(route,false,12)),u);
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0],a[1],7,C.amber)));window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,a[0],a[1],29,C.amber,0.3)));
    }
    const labels=[
      ['mouth',64,180,'Mouth',null],['oesophagus',900,185,'Oesophagus',null],
      ['liver',64,309,'Liver','Makes bile'],['stomach',900,294,'Stomach',null],
      ['pancreas',900,409,'Pancreas','Digestive enzymes'],
      ['large',64,515,'Large intestine','Water recovery'],
      ['small',900,542,'Small intestine','Most absorption'],
    ];
    labels.forEach((a,i)=>window.EXPLAIN.parts.link(ctx, "label", 'label', a[0], () => (H.call(ctx,q,anchors[a[0]],a[1],a[2],a[3],a[4],H.accent(q,a[0],C.tealLt),'right',window.EXPLAIN.parts.progress(F.stagger(q.p,i,7,0.42))))));
    window.EXPLAIN.parts.leaf(ctx, "label-food-stays-in-the-tract-liver-and-pancreas-add-secretions", 'label', () => (H.note(ctx,q,'Food stays in the tract; liver and pancreas add secretions.')));
  }
  function absorption(ctx,q){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Most nutrient absorption: small intestine','Enlarged villus schematic; routes and sizes simplified')));
    window.EXPLAIN.parts.part(ctx, "villus", 'region', () => (H.item(ctx,q,0,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,440,562,380,44,C.tealDk)));
      window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[466,572],[478,359],[518,239],[562,191],[612,216],[655,331],[684,568]],C.teal)));
      window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[486,551],[495,363],[531,258],[562,219],[596,241],[632,347],[656,551]],C.tealLt,5)));
      // Blood capillary loop and blind-ended lymph vessel are separate.
      window.EXPLAIN.parts.part(ctx, "blood-capillary", 'region', () => (H.stroke(ctx,[[512,581],[516,388],[539,286],[566,263],[600,303],[628,416],[630,580]],C.blueLt,13,F.ease.out(p))));
      window.EXPLAIN.parts.part(ctx, "lymph-vessel", 'region', () => (H.stroke(ctx,[[573,579],[574,446],[566,338]],C.blue,22,F.ease.out(p))));
      window.EXPLAIN.parts.link(ctx, "tip", 'mark', "villus/lymph-vessel", () => (H.dot(ctx,566,338,11,C.blue)));
      for(let i=0;i<11;i++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,478+i*3,475-i*18,4,C.textDim)));
    })));
    const transfers=[
      {pts:[[315,320],[448,321],[517,340]],color:C.amber,phase:0},
      {pts:[[838,420],[699,421],[575,452]],color:C.coral,phase:0.4},
    ];
    transfers.forEach((a,i)=>window.EXPLAIN.parts.part(ctx, "transfers" + '-' + (i + 1), 'group', () => (H.item(ctx,q,i+1,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,a.pts,F.ease.out(p),{color:a.color,width:4})));
      if(window.EXPLAIN.parts.build(q.p)>0.95){const at=F.at(F.poly(a.pts),F.mod(q.t*0.22+a.phase,1));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,at[0],at[1],7,a.color)));}
    }))));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "villus/blood-capillary", () => (H.call(ctx,q,[514,347],48,213,'Sugars + amino acids','Into the blood',C.amber)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "villus/lymph-vessel", () => (H.call(ctx,q,[569,448],871,324,'Most dietary fats','First into lymph',C.coral)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "villus", () => (H.call(ctx,q,[620,538],871,520,'Villus','Adds surface area')));
    window.EXPLAIN.parts.leaf(ctx, "label-most-water-is-also-absorbed-in-the-small-intestine", 'label', () => (H.note(ctx,q,'Most water is also absorbed in the small intestine.')));
  }
  function draw(ctx,V,o={}){const q=H.begin(ctx,V,o);if(!q)return;if(o.mode==='absorption')absorption(ctx,q);else tract(ctx,q,o);H.end(ctx);}
  EX.digestion={draw,anchor,anchors};window.EXPLAIN.parts.attach(EX.digestion,'digestion',2); EX.pieces.digestion=EX.digestion;
})();
