/* EXPLAIN.fungiMycorrhiza.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight,
   mode:'exchange'|'network'}). Default exchange: a schematic root-fungus pair.
   network: two plants sharing a hyphal network, explicitly qualified.
   Parts: plant-a/*, plant-b/* (network only), fungus/hypha-*, root-contact,
   carbon, nutrients (exchange only), evidence, title, qualification.
   t animates exchange dots; the network state is static. No messaging animation. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,o,a=>{
    const network=a.mode==='network';
    H.title(ctx,a,'Mycorrhizae: roots + fungi',network?'Fungal hyphae can connect roots of different plants':'Plants supply carbon; fungi can supply mineral nutrients');
    H.part(ctx,a,'ground','region',b=>H.box(ctx,b,74,354,1128,205,C.indigo,null));
    H.tree(ctx,a,'plant-a',network?315:400,335,.8);
    if(network)H.tree(ctx,a,'plant-b',950,335,.8);
    H.network(ctx,a,'fungus',654,495,745,96);
    H.linkText(ctx,a,'fungus','Fungal hyphae',654,550,{align:'center'});
    H.linkText(ctx,a,'plant-a/roots','Plant roots',220,450,{align:'center'});
    H.part(ctx,a,'root-contact','region',b=>{
      const xs=network?[315,950]:[400];
      for(const x of xs){H.line(ctx,b,[[x+92,403],[x+55,429],[x+12,460],[x,495]],H.color(b,'root-contact',C.tealLt),7);
        H.line(ctx,b,[[x-92,403],[x-60,431],[x-36,466],[x,495]],C.tealLt,7);}
    });
    if(!network){
      H.flow(ctx,a,'carbon',[[502,340],[670,340],[670,463]],'Carbon compounds',841,321);
      H.flow(ctx,a,'nutrients',[[595,484],[539,431],[480,407]],'Mineral nutrients',810,421,C.blueLt);
    }
    H.part(ctx,a,'evidence','legend',b=>{
      if (!a.labels) return;
      H.box(ctx,b,70,573,1140,51,C.navy,H.color(b,'evidence',network?C.coral:C.tealLt),14);
      H.text(ctx,b,'label',network?'“Wood wide web” claims are contested':'Exchange varies with partners and conditions',640,610,{align:'center',color:network?C.coral:C.text});
    });
    H.note(ctx,a,network?'Connections do not prove purposeful sharing or messages.':'Schematic association; root interfaces differ among fungi.',network?'Benefits and transfer in forests are context-dependent.':'Moving dots show direction, not measured exchange rates.');
  });}K.register('fungiMycorrhiza',{draw});
})();
