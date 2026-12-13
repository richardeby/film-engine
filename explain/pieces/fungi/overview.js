/* EXPLAIN.fungiOverview.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   What a fungus is: kingdom Fungi, a fruiting body connected to mycelium,
   and an enlarged septate hypha. t pulses an attention ring, not cytoplasmic flow.
   Parts: fruiting-body/{cap,gills,stipe}, mycelium/hypha-*, hypha/{wall,
   septa,nuclei}, kingdom, title, qualification. Dimensions are schematic. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,{...o,p:1},a=>{
    const M=window.EXPLAIN.motion,time=K.number(a.t,{min:0,max:16});
    // The token follows the page's structural explanation, not cytoplasmic flow.
    // The original complete structures stay calm; arrivals emphasize each stage.
    H.title(ctx,a,'What is a fungus?','Fungi form their own kingdom');
    H.part(ctx,a,'substrate','region',b=>H.box(ctx,b,72,402,558,174,C.indigo,null,24));
    H.network(ctx,a,'mycelium',345,482,410,120);
    H.part(ctx,a,'connection','edge',b=>H.line(ctx,b,[[345,402],[345,482]],C.tealLt,9));
    H.mushroom(ctx,a,'fruiting-body',345,263,.72);
    H.part(ctx,a,'kingdom','card',b=>{
      H.box(ctx,b,726,164,500,105,C.navy,H.color(b,'kingdom',C.dusk));
      H.content(ctx,b,'name','Kingdom Fungi',754,208,{size:40});
      H.content(ctx,b,'trait','Cells contain nuclei',754,251);
    });
    H.part(ctx,a,'hypha','cell',b=>{
      H.part(ctx,b,'wall','region',d=>H.box(ctx,d,758,347,430,94,C.tealDk,H.color(d,'hypha/wall',C.tealLt),36));
      H.part(ctx,b,'septa','region',d=>{for(const x of [887,1030]){
        H.line(ctx,d,[[x,350],[x,383]],H.color(d,'hypha/septa',C.tealLt),5);
        H.line(ctx,d,[[x,405],[x,438]],H.color(d,'hypha/septa',C.tealLt),5);
      }});
      H.part(ctx,b,'nuclei','region',d=>{for(const x of [818,958,1105])H.oval(ctx,d,x,394,17,20,H.color(d,'hypha/nuclei',C.blue),C.blueLt);});
      H.call(ctx,b,'label','Hypha: one filament',970,350,740,316);
      H.text(ctx,b,'detail','Enlarged; septa vary',740,493,{color:C.textDim});
    });
    H.linkCall(ctx,a,'mycelium','Mycelium: a network',460,510,128,600);
    H.linkCall(ctx,a,'fruiting-body','Fruiting body',340,239,70,180);
    H.part(ctx,a,'attention','mark',b=>H.oval(ctx,b,976,394,232+Math.sin(16*2)*3,66,null,F.rgba(H.color(b,'attention',C.blueLt),.25)));
    M.mover(ctx,time,{start:1.3,end:3.8,path:[[780,420],[1080,420]]});
    M.arrival(ctx,F.seg(time,3.8,4.8),[758,347,430,94]);
    M.mover(ctx,time,{start:5.2,end:8,path:[[976,535],[680,552],[550,482],[345,482]],label:a.labels?'Hypha':null});
    M.arrival(ctx,F.seg(time,8,9.2),[130,410,460,145]);
    M.mover(ctx,time,{start:10,end:12.6,path:[[140,482],[242,494],[345,482],[345,402],[345,286]]});
    M.arrival(ctx,F.seg(time,12.6,14),[210,205,270,197]);
    H.note(ctx,a,'Many fungi grow as hyphae; yeasts can be single-celled.','Not to scale. A mushroom is only part of the fungus.');
  });}K.register('fungiOverview',{draw});
})();
