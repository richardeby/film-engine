/* EXPLAIN.blackholesFormation.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,title:true,
   highlight:0,mode:'collapse'|'scales',phase:0..1,parts,only,except}).
   Collapse phase overrides clamped t/8. Schematic massive-star BH channel only.
   Scales: chosen masses on a log ruler; galaxy inset, uncertain seed origin.
   Parts: star/{envelope,core,infall,caption}, collapse-arrow, remnant/{horizon,caption};
   or mass-axis, stellar-example, galaxy/{stars,centre,caption}, growth, scale-notes.
   No other pack dependency. Black-hole symbols are not photographs or surfaces. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  const radiusKm=m=>2.953339382*K.num(m,10,.01,1e11);
  function collapse(ctx,s){const u=K.phase(s),r=55-30*u;
    K.heading(ctx,s,'From a massive star to a black hole','One possible core-collapse outcome');
    K.group(ctx,s,'star',a=>{
      K.part(ctx,a,'envelope','region',(q,h)=>K.ellipse(ctx,310,350,145,145,F.rgba(C.amber,.16),h?C.coral:C.amber,4));
      K.part(ctx,a,'core','region',(q,h)=>K.ellipse(ctx,310,350,r,r,h?C.coral:C.amberCore));
      K.part(ctx,a,'infall','edge',(q,h)=>{for(let j=0;j<6;j++){const angle=j*F.TAU/6,rr=100-25*F.mod(s.t*.18,1);
        K.arrow(ctx,[[310+Math.cos(angle)*rr,350+Math.sin(angle)*rr],[310+Math.cos(angle)*(r+14),350+Math.sin(angle)*(r+14)]],h?C.coral:C.amber,q);}});
      K.text(ctx,a,'caption','Core collapses',310,555,{align:'center'});
      K.text(ctx,a,'fuel','Pressure support fails',310,602,{align:'center',color:C.textDim});
    });
    K.part(ctx,s,'collapse-arrow','edge',(q,h)=>K.arrow(ctx,[[510,350],[680,350]],h?C.coral:C.tealLt,q));
    K.group(ctx,s,'remnant',a=>{
      K.part(ctx,a,'horizon','region',(q,h)=>K.ellipse(ctx,915,350,75,75,C.ink,h?C.coral:C.tealLt,4));
      K.text(ctx,a,'caption','Black-hole remnant',915,555,{align:'center'});
      K.text(ctx,a,'boundary','Event horizon',915,602,{align:'center',color:C.textDim});
    });
    K.note(ctx,s,'MODEL · sizes and timing arbitrary; explosion optional.',642);
    K.note(ctx,s,'Other cores leave neutron stars; outcomes vary.');
  }
  function scales(ctx,s){K.heading(ctx,s,'Stellar to supermassive','Many large galaxies have central supermassive black holes');
    K.group(ctx,s,'mass-axis',a=>{
      K.part(ctx,a,'ruler','axis',(q,h)=>{K.line(ctx,[[140,275],[1140,275]],h?C.coral:C.blueLt,4,q);
        for(let j=1;j<=9;j++)K.line(ctx,[[140+(j-1)*125,265],[140+(j-1)*125,285]],C.blueLt,3);});
      [[1,'10'],[3,'1,000'],[6,'1 million'],[9,'1 billion']].forEach(([n,label])=>K.content(ctx,a,'tick-'+n,label,140+(n-1)*125,239,{align:'center'}));
      K.content(ctx,a,'unit',a.labels ? 'Mass in Suns · equal gaps mean equal ratios' : 'Mass in Suns',640,177,{align:'center',color:C.textDim});
    });
    K.group(ctx,s,'stellar-example',a=>{
      K.part(ctx,a,'marker','mark',(q,h)=>{K.line(ctx,[[140,290],[240,350]],h?C.coral:C.tealLt,3,q);K.ellipse(ctx,240,398,36,36,C.ink,C.tealLt);});
      K.content(ctx,a,'mass','10 Suns',240,488,{align:'center'});K.content(ctx,a,'radius','Rs ≈ 30 km',240,535,{align:'center',color:C.textDim});
    });
    K.group(ctx,s,'galaxy',a=>{
      K.part(ctx,a,'stars','region',(q,h)=>{K.ellipse(ctx,930,398,175,68,F.rgba(C.teal,.18));
        for(let arm=0;arm<2;arm++){const pts=[];for(let j=0;j<=60;j++){const z=j/60,ang=arm*Math.PI+z*6;pts.push([930+170*z*Math.cos(ang),398+63*z*Math.sin(ang)]);}K.line(ctx,pts,h?C.coral:C.teal,9,q);}});
        K.part(ctx,a,'centre','region',(q,h)=>{K.line(ctx,[[765,290],[930,346]],C.tealLt,3,q);K.ellipse(ctx,930,398,25,25,C.ink,h?C.coral:C.tealLt);});
      K.text(ctx,a,'caption','Galaxy-centre example',930,488,{align:'center'});
      K.content(ctx,a,'mass','1 million Suns',930,535,{align:'center'});
      K.content(ctx,a,'radius','Rs ≈ 3 million km',930,582,{align:'center',color:C.textDim});
    });
    K.group(ctx,s,'growth',a=>{K.text(ctx,a,'seed','Seeds grow by accretion and mergers; origins uncertain.',56,636,{color:C.amber});});
    K.note(ctx,s,'Rs = 2GM/c² · non-spinning MODEL; icons not to scale.');
  }
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>s.mode==='scales'?scales(ctx,s):collapse(ctx,s));}
  R.register('blackholesFormation',{draw,radiusKm});
})();
