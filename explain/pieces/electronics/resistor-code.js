/* EXPLAIN.electronicsResistorCode.draw(ctx,V,{digits:[1,0],multiplier:2,tolerance:'gold',p,t,labels,alpha,highlight})
   Four bands only. digits: [1..9,0..9]; multiplier integer -2..6;
   tolerance:'gold' (5%)|'silver' (10%)|'brown' (1%)|'red' (2%).
   decode(o) returns ohms, tolerance, min,max,bands or {error}.
   True semantic band colours; the legend names every digit. t pulses the read arrow. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C;
  const colors=[['Black','#161616'],['Brown','#92542c'],['Red','#e53232'],['Orange','#f58a24'],['Yellow','#f4d447'],['Green','#369952'],['Blue','#356acb'],['Violet','#9b60bd'],['Grey','#949494'],['White','#f6f6f6']];
  const tol={gold:[5,'#c7a24a'],silver:[10,'#c4cbd1'],brown:[1,colors[1][1]],red:[2,colors[2][1]]};
  function decode(o={}){
    const d=o.digits===undefined?[1,0]:o.digits,m=o.multiplier===undefined?2:o.multiplier,t=o.tolerance===undefined?'gold':o.tolerance;
    if(!Array.isArray(d)||d.length!==2||!Number.isInteger(d[0])||d[0]<1||d[0]>9||!Number.isInteger(d[1])||d[1]<0||d[1]>9)return {error:'Use two digits: first 1–9, second 0–9.'};
    if(!Number.isInteger(m)||m< -2||m>6||!Object.prototype.hasOwnProperty.call(tol,t))return {error:'Use multiplier −2…6 and a listed tolerance.'};
    const value=(d[0]*10+d[1])*10**m,percent=tol[t][0];
    return {ohms:value,tolerance:percent,min:value*(1-percent/100),max:value*(1+percent/100),digits:d.slice(),multiplier:m,
      bands:[colors[d[0]],colors[d[1]],m===-1?['Gold',tol.gold[1]]:m===-2?['Silver',tol.silver[1]]:colors[m],[t[0].toUpperCase()+t.slice(1),tol[t][1]]]};
  }
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=decode(o);H.title(ctx,o,'Read a four-band resistor','Two digits × multiplier • last band: tolerance');
    if(s.error){H.notice(ctx,o,s.error);return s;}
    H.part(ctx,o,'resistor','group',()=>{
      H.part(ctx,o,'leads','edge',()=>{H.line(ctx,[[90,220],[200,220]],C.blueLt,8);H.line(ctx,[[1080,220],[1190,220]],C.blueLt,8);});
      H.part(ctx,o,'body','region',(_,col)=>H.box(ctx,200,163,880,114,col(C.amberCore),45));
      const xs=[285,485,685,985];
      xs.forEach((x,i)=>H.part(ctx,o,'band-'+(i+1),'region',(_,col)=>{
        const leader=col(C.blueLt); // Consume native highlight BEFORE semantic colour paint.
        H.box(ctx,x-15,166,30,108,s.bands[i][1],1);
        H.line(ctx,[[x,278],[x,305]],leader,2);
        H.text(ctx,o,'colour',s.bands[i][0],x,343,{align:'center'});
        const meaning=i<2?String(s.digits[i]):i===2?'× '+H.fmt(10**s.multiplier,2):'± '+s.tolerance+'%';
        H.text(ctx,o,'meaning',meaning,x,390,{align:'center',color:C.amberCore});
        // Role is retained as semantic metadata in the guide; numbers are on screen.
      }));
    });
    H.part(ctx,o,'read-direction','edge',()=>H.arrow(ctx,[[330,143],[720+8*Math.sin(o.t*2),143]],C.amber));
    H.text(ctx,o,'result',`${s.digits.join('')} × ${H.fmt(10**s.multiplier,2)} = ${H.fmt(s.ohms,2)} Ω  ±${s.tolerance}%`,640,452,{align:'center',size:42});
    H.part(ctx,o,'digit-key','legend',()=>colors.forEach(([name,color],i)=>{
      const x=56+(i%5)*239,y=510+Math.floor(i/5)*65;
      H.part(ctx,o,'digit-'+i,'row',(_,col)=>{col(C.text);H.box(ctx,x,y-26,24,30,color,4);H.text(ctx,o,'label',`${i} ${name}`,x+35,y);});
    }));
    H.note(ctx,o,'Four bands only • identify orientation before reading • not a power-rating code.');return s;
  });}
  H.register('electronicsResistorCode',{draw,decode});
})();
