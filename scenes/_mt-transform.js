/* Heating water at ordinary pressure, schematic molecular spacing.
   Shared transformation clock owns phase changes. Temperature holds throughout
   both changes; additional heat still enlarges the burner flame. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,M=EX.motion,C=F.C;
  const stages=[{label:'Ice',transition:'Melting'},{label:'Liquid water',transition:'Boiling'},{label:'Water vapor'}];
  const water=EX.chemMolecule.get('H2O');
  const ice=Array.from({length:8},(_,i)=>[225+i%4*175,365+Math.floor(i/4)*165]);
  const liquid=[[235,425],[408,438],[575,425],[750,438],[220,530],[395,524],[570,536],[745,526]];
  const gas=[[170,211],[365,187],[566,223],[780,196],[220,333],[430,315],[645,349],[825,311]];
  const text=(c,s,x,y,size=36,color=C.text,align='left')=>F.text(c,s,x,y,{size,color,align});
  function heat(time){
    const t=F.clamp(time,0,15);
    const temperature=t<2?F.lerp(-20,0,F.seg(t,1,2)):t<7?0:t<9?100*F.seg(t,7,9):t<14?100:F.lerp(100,110,F.seg(t,14,15));
    const label=t<2?'Ice warms':t<7?'Melting: temperature holds at 0 °C':t<9?'Liquid water warms':t<14?'Boiling: temperature holds at 100 °C':'Water vapor warms';
    return {t,temperature,label,energy:F.seg(t,1,15)};
  }
  function draw(ctx,t){return M.transformation(ctx,t,{stages,ease:'linear',draw(c,s){
    const h=heat(s.t),clock=Math.max(0,h.t-1);
    c.fillStyle=C.ink;c.fillRect(0,0,1280,720);
    text(c,'Heating water',64,60,52);
    text(c,h.label,64,123,36,C.amber);
    c.fillStyle=C.navy;c.fillRect(120,270,770,338);
    c.strokeStyle=C.blueLt;c.lineWidth=7;c.beginPath();c.moveTo(120,265);c.lineTo(120,580);
    c.quadraticCurveTo(120,608,150,608);c.lineTo(860,608);c.quadraticCurveTo(890,608,890,580);c.lineTo(890,265);c.stroke();
    c.fillStyle=C.dusk;c.beginPath();F.rrect(c,285,680,440,18,9);c.fill();
    for(let i=0;i<5;i++){
      const x=340+i*82,fh=15+55*h.energy;
      c.fillStyle=C.amber;c.beginPath();c.moveTo(x-24,679);
      c.bezierCurveTo(x-31,667,x-6,666-fh,x,679-fh);
      c.bezierCurveTo(x+7,666-fh,x+32,667,x+24,679);c.closePath();c.fill();
    }
    const liquidFraction=s.from===0?s.p:s.from===1?1:0;
    if(liquidFraction>0&&s.from<2){
      c.fillStyle=F.rgba(C.teal,.14*(s.from===1&&s.to===2?1-s.p:liquidFraction));
      c.fillRect(126,375,758,227);
    }
    const points=[];
    for(let i=0;i<8;i++){
      let a,b,q;
      if(s.from===0){a=ice[i];b=liquid[i];q=s.p;}
      else if(s.from===1){a=liquid[i];b=gas[i];q=s.to===2?s.p:0;}
      else{a=b=gas[i];q=0;}
      const amp=clock===0?0:2+10*(h.temperature+20)/130;
      const liquidMove=s.from===1&&s.to===1?26:0;
      const x=F.lerp(a[0],b[0],q)+amp*Math.sin(clock*(4+5*h.energy)+i*2.3)+liquidMove*Math.sin(clock*1.7+i);
      const y=F.lerp(a[1],b[1],q)+amp*.45*Math.sin(clock*(5+5*h.energy)+i*3.1);
      points.push([x,y]);
    }
    if(s.from===0&&s.p<1){
      c.strokeStyle=C.tealDk;c.lineWidth=5;
      for(let i=0;i<8;i++)for(const j of [i%4<3?i+1:-1,i<4?i+4:-1])if(j>=0){
        const a=points[i],b=points[j],q=(1-s.p)*.5;
        c.beginPath();c.moveTo(...a);c.lineTo(F.lerp(a[0],b[0],q),F.lerp(a[1],b[1],q));
        c.moveTo(...b);c.lineTo(F.lerp(b[0],a[0],q),F.lerp(b[1],a[1],q));c.stroke();
      }
    }
    points.forEach(([x,y],i)=>{
      c.save();c.translate(x,y);c.rotate(s.from===0?0:.15*Math.sin(clock*2+i));
      const atoms=water.atoms.map(a=>[a.x*51,a.y*51]);
      c.strokeStyle=C.tealLt;c.lineWidth=12;c.beginPath();
      for(const [a,b] of water.bonds){c.moveTo(...atoms[a]);c.lineTo(...atoms[b]);}c.stroke();
      water.atoms.forEach((a,j)=>{c.fillStyle=j?C.tealLt:C.teal;c.beginPath();c.arc(...atoms[j],j?24:42,0,F.TAU);c.fill();});c.restore();
    });
    const tx=1004,ty=temp=>F.lerp(552,244,(temp+20)/130);
    c.fillStyle=C.dusk;c.beginPath();F.rrect(c,tx-18,225,36,345,18);c.fill();
    c.fillStyle=C.amber;c.fillRect(tx-9,ty(h.temperature),18,570-ty(h.temperature));
    c.beginPath();c.arc(tx,577,28,0,F.TAU);c.fill();
    for(const temp of [-20,0,100]){
      c.strokeStyle=C.textDim;c.lineWidth=3;c.beginPath();c.moveTo(tx+26,ty(temp));c.lineTo(tx+43,ty(temp));c.stroke();
      text(c,String(temp),tx+54,ty(temp)+10,30,C.textDim);
    }
    text(c,Math.round(h.temperature)+' °C',1040,192,48,C.text,'center');
  }});}
  window.SCENE={explain:true,fps:24,duration:16,draw:(ctx,t)=>draw(ctx,t),heat,info:()=>({type:'transformation',stages:stages.map(s=>s.label),pressure:'ordinary atmospheric',holds:[[2,7,0],[9,14,100]]})};
})();
