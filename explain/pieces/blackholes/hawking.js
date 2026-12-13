/* EXPLAIN.blackholesHawking.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   massSolar:10 [1,1e9],parts,only,except}); .temperatureK(massSolar).
   Schwarzschild Hawking law T≈6.17e-8 K / (M/Msun); theoretical, not observed
   from astrophysical black holes. Log-log graph; cursor is exact for chosen mass.
   Parts temperature-plot/{axes,law,cursor,labels}, prediction, formula, model-note.
   t pulses cursor only; no literal pair creation, radiation particles or evaporation movie. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  const temperatureK=m=>6.17e-8/K.num(m,10,1,1e9);
  function draw(ctx,V,o={}){K.stage(ctx,V,{...o,p:1},s=>{const time=16*R.unit(o.p),mass=K.num(s.massSolar,10,1,1e9),temp=temperatureK(mass),x=n=>240+Math.log10(n)/9*855,y=T=>230+(Math.log10(6.17e-8)-Math.log10(T))/9*290;
    K.heading(ctx,s,'Hawking radiation','THEORETICAL · not observed from black holes');
    K.group(ctx,s,'temperature-plot',a=>{
      K.part(ctx,a,'axes','axis',(q,h)=>{K.line(ctx,[[240,215],[240,540],[1110,540]],h?C.coral:C.blueLt,3,q);
        for(const m of [1,1e3,1e6,1e9]){K.line(ctx,[[x(m),540],[x(m),550]],C.blueLt,3);K.line(ctx,[[240,y(temperatureK(m))],[1095,y(temperatureK(m))]],F.rgba(C.blueLt,.14),2);}});
      K.part(ctx,a,'law','edge',(q,h)=>K.line(ctx,[[x(1),y(temperatureK(1))],[x(1e9),y(temperatureK(1e9))]],h?C.coral:C.amber,5,q));
      K.part(ctx,a,'cursor','mark',(q,h)=>{const xx=x(mass),yy=y(temp),r=7+Math.sin(32)*1.1;K.ellipse(ctx,xx,yy,r,r,h?C.coral:C.amberCore);});
      K.content(ctx,a,'temperature-unit','Temperature (K)',56,180,{color:C.amber});
      [1,1e3,1e6,1e9].forEach((m,i)=>K.content(ctx,a,'temp-'+i,temperatureK(m).toExponential(2),220,y(temperatureK(m))+12,{align:'right',color:C.textDim}));
      [[1,'1'],[1e3,'1,000'],[1e6,'1 million'],[1e9,'1 billion']].forEach(([m,txt])=>K.content(ctx,a,'mass-'+m,txt,x(m),589,{align:'center'}));
      K.content(ctx,a,'unit',a.labels ? 'Mass in Suns · both axes logarithmic' : 'Mass in Suns',640,634,{align:'center',color:C.textDim});
    });
    K.group(ctx,s,'prediction',a=>{K.text(ctx,a,'value','M = '+mass.toExponential(1)+' Suns',620,180);
      K.text(ctx,a,'temperature','T ≈ '+temp.toExponential(2)+' K',620,224,{color:C.amber});});
    K.group(ctx,s,'formula',a=>{K.text(ctx,a,'inverse','T ∝ 1/M',790,320,{size:44});K.text(ctx,a,'comparison','More mass → colder',790,367,{color:C.textDim});});
    // Evaluate the selected mass: up to the law, across to its temperature,
    // then return that result below the prediction labels. No particle cartoon.
    const xx=x(mass),yy=y(temp);
    EX.motion.mover(ctx,time,{start:1.4,end:5.2,path:[[xx,540],[xx,yy]]});
    EX.motion.arrival(ctx,F.seg(time,5.2,5.8),{x:xx,y:yy,r:20});
    EX.motion.mover(ctx,time,{start:5.8,end:8.4,path:[[xx,yy],[240,yy]]});
    EX.motion.arrival(ctx,F.seg(time,8.4,9),[52,yy-23,185,47]);
    EX.motion.mover(ctx,time,{start:9,end:13.6,
      path:[[350,yy+46],[570,yy+46],[570,255],[740,255]],label:temp.toExponential(2)+' K'});
    EX.motion.arrival(ctx,F.seg(time,13.6,14.4),[608,187,375,48]);
    K.note(ctx,s,'Non-spinning, uncharged MODEL; no particle-pair cartoon.');
  });}R.register('blackholesHawking',{draw,temperatureK});
})();
