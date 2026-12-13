/* EXPLAIN.fungiLifeCycle.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   Gross stages in a mushroom-forming fungus, NOT a universal fungal cycle.
   Four states remain present; t moves schematic directional dots and spores.
   Parts: spores/spore-0..5, hyphae, mycelium, fruiting-body, germination,
   growth, fruiting, release, title, qualification. Mating/meiosis omitted. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,{...o,p:1,mechanism:true},a=>{
    const M=window.EXPLAIN.motion,time=K.number(a.t,{min:0,max:16});
    const rounds=[1.2,8];
    H.title(ctx,a,'A mushroom-forming life cycle','Four visible stages; reproductive details are omitted');
    H.part(ctx,a,'spores','group',b=>{
      for(let i=0;i<6;i++)H.part(ctx,b,'spore-'+i,'mark',d=>H.oval(ctx,d,280+(i%3)*50,216+Math.floor(i/3)*40+Math.sin(16+i)*4,11,15,H.color(d,'spores',C.amber)));
      H.text(ctx,b,'label','Spores',330,322,{align:'center'});
    });
    H.network(ctx,a,'hyphae',920,245,190,95);
    H.linkText(ctx,a,'hyphae','Hyphae',920,322,{align:'center'});
    H.network(ctx,a,'mycelium',920,482,270,115);
    H.linkText(ctx,a,'mycelium','Mycelium',920,574,{align:'center'});
    H.mushroom(ctx,a,'fruiting-body',330,437,.48);
    H.linkText(ctx,a,'fruiting-body','Fruiting body',330,574,{align:'center'});
    H.flow(ctx,a,'germination',[[432,240],[750,240]],'Germination',590,213);
    H.flow(ctx,a,'growth',[[1098,320],[1098,465]],'Growth',1155,398);
    H.flow(ctx,a,'fruiting',[[730,482],[462,482]],'Fruiting',595,452);
    H.flow(ctx,a,'release',[[159,475],[159,265]],'Release',118,382);
    // Detour around the original Growth and Release captions, then rejoin their arrows.
    const routes=[[[380,240],[750,240],[825,245]],[[1015,245],[1098,320],[1098,345],[1076,345],[1076,430],[1098,430],[1098,465],[920,482]],
      [[785,482],[730,482],[462,482],[330,482]],[[250,447],[159,475],[159,415],[210,415],[210,330],[159,330],[159,265],[280,240]]];
    const targets=[[810,180,260,108],[775,410,340,128],[240,375,180,156],[260,196,145,78]];
    for(const start of rounds)for(let i=0;i<4;i++){
      const at=start+i*1.65;
      M.mover(ctx,time,{start:at,end:at+1.1,path:routes[i]});
      M.arrival(ctx,F.seg(time,at+1.1,at+1.6),targets[i]);
    }
    H.note(ctx,a,'Simplified: mating and nuclear stages are omitted.','Not all fungi form mushrooms. Speeds are schematic.');
  });}K.register('fungiLifeCycle',{draw});
})();
