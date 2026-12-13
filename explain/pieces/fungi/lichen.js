/* EXPLAIN.fungiLichen.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   A simplified layered foliose lichen section; green alga photobiont example.
   Parts: thallus/{upper-cortex,photobionts/cell-0..5,medulla,
   lower-cortex,rhizines}, light, title, qualification.
   t moves direction dots. Not all lichens share these layers; not just two species. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,{...o,p:1,mechanism:true},a=>{
    const M=window.EXPLAIN.motion,time=K.number(a.t,{min:0,max:16});
    const rounds=[1.2,5.6,10];
    H.title(ctx,a,'Lichens: living partnerships','A fungus with a photosynthetic alga or cyanobacterium');
    H.part(ctx,a,'thallus','group',b=>{
      H.part(ctx,b,'upper-cortex','region',d=>{
        H.box(ctx,d,145,245,535,48,H.color(d,'thallus/upper-cortex',C.teal),C.tealLt,18);
        H.call(ctx,d,'label','Fungal cortex',650,263,810,232);
      });
      H.part(ctx,b,'photobionts','group',d=>{
        for(let i=0;i<6;i++)H.part(ctx,d,'cell-'+i,'cell',e=>H.oval(ctx,e,190+i*86,330,26,27,H.color(e,'thallus/photobionts',C.amber),C.amberCore));
        H.call(ctx,d,'label','Algal cells',650,330,810,333);
      });
      H.part(ctx,b,'medulla','region',d=>{
        for(let i=0;i<5;i++)H.line(ctx,d,[[150,381+i*22],[265,365+i*23],[390,390+i*21],[515,370+i*23],[678,386+i*21]],H.color(d,'thallus/medulla',C.tealLt),6);
        H.call(ctx,d,'label','Loose fungal hyphae',650,430,810,430);
      });
      H.part(ctx,b,'lower-cortex','region',d=>H.box(ctx,d,145,496,535,30,H.color(d,'thallus/lower-cortex',C.teal),null,12));
      H.part(ctx,b,'rhizines','region',d=>{for(let i=0;i<5;i++)H.line(ctx,d,[[195+i*100,526],[184+i*100,555],[194+i*100,568]],H.color(d,'thallus/rhizines',C.tealLt),6);
        H.call(ctx,d,'label','Anchoring hyphae',594,551,810,540);});
    });
    H.flow(ctx,a,'light',[[379,168],[379,221]],'Light',457,196,C.amber);
    for(const start of rounds){
      M.mover(ctx,time,{start,end:start+1.4,path:[[379,168],[379,221],[362,303]]});
      M.arrival(ctx,F.seg(time,start+1.4,start+2),{x:362,y:330,r:30});
      M.mover(ctx,time,{start:start+2,end:start+3.3,path:[[362,330],[390,390],[515,416]],label:a.labels?'Sugars':null});
      M.arrival(ctx,F.seg(time,start+3.3,start+4.1),[145,360,535,130]);
    }
    H.note(ctx,a,'Partner supplies sugars; fungus gives structure and shelter.','Layered example, not to scale; other microbes may occur.');
  });}K.register('fungiLichen',{draw});
})();
