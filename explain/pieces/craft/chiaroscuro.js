/* EXPLAIN.craftChiaroscuro.draw(ctx,V,{p,t,alpha,labels,highlight})
   Chiaroscuro as a transformation: a flat disc on a table and a lamp at the
   upper left. The lamp lights; the disc splits into a lit side and a shadow
   side; half-tones, a core shadow and a cast shadow appear as recoloured value
   bands; a highlight and reflected light finish the form until it reads as a
   sphere. Every band exists from the first frame and only changes tone.
   Flat value bands simplify painted shading. Source: craft ledger C059-C066. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const CX=760,CY=392,R=168,TABLE=CY+R,LAMP=[400,200],LX=-.882,LY=-.471; // LX,LY: unit vector from the sphere toward the lamp
  const stages=[{label:'A flat disc: one tone, no form',transition:'The lamp lights from the upper left'},
    {label:'A lit side and a shadow side',transition:'Half-tones, core shadow, cast shadow'},
    {label:'Graded tones and a cast shadow',transition:'Adding the highlight and reflected light'},
    {label:'Highlight and reflected light: a sphere'}];
  const MID=C.dusk,DARK='#1a1f52',CORE='#10143a',LIT='#7f9ee6';
  // Tone of each band at each stage: [reflected rim, core, half-tone, light, lighter, highlight].
  const tones=[
    [MID,MID,MID,MID,MID,MID],
    [DARK,DARK,LIT,LIT,LIT,LIT],
    [DARK,CORE,'#4f69c4',LIT,'#b9cdf6','#b9cdf6'],
    ['#2c3a86',CORE,'#4f69c4',LIT,'#b9cdf6',C.amberCore]];
  const bands=[[0,1],[.1,.97],[.34,.9],[.45,.66],[.53,.38],[.57,.12]]; // [offset toward light, radius] in R
  const names=['reflected-light','core-shadow','half-tone','light','lighter','highlight'];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Chiaroscuro: light and dark make form');
    M.transformation(ctx,o.clock,{stages,hold:2,draw(c,s){
      H.stage(c,o,s.label);
      // Change 1 runs in two sub-steps: the lamp lights first, then the disc splits.
      const lamp=s.from>0?1:s.phase==='change'?H.sub(s.p,0,2):0;
      const q=s.from===0&&s.phase==='change'?H.sub(s.p,1,2):s.p;
      const tone=i=>H.mix(tones[s.from][i],tones[s.to][i],s.from===s.to?0:q);
      H.part(c,o,'table','surface',hot=>K.box(c,{x:120,y:TABLE,w:1120,h:84,radius:8,fill:hot||'#141a3e',stroke:null,isolate:true}));
      H.part(c,o,'cast-shadow','shadow',hot=>{
        const dark=s.from>=2?1:s.from===1&&s.to===2?q:0;
        c.save();c.beginPath();c.rect(120,TABLE,1120,84);c.clip();
        c.fillStyle=hot||H.mix('#141a3e','#060818',dark);c.beginPath();c.ellipse(CX+120,TABLE+8,R*1.35,34,0,0,F.TAU);c.fill();c.restore();
      });
      H.part(c,o,'lamp','light',hot=>{
        for(const a of [-.6,-.15,.3]){const th=Math.atan2(LY,LX)+a,tx=CX+R*Math.cos(th),ty=CY+R*Math.sin(th);
          c.save();c.setLineDash([12,14]);K.path(c,{points:[[F.lerp(LAMP[0],tx,.12),F.lerp(LAMP[1],ty,.12)],[F.lerp(LAMP[0],tx,.86),F.lerp(LAMP[1],ty,.86)]],stroke:hot||H.mix(C.tealDk,C.amber,lamp),width:3,isolate:true});c.restore();}
        K.marker(c,{x:LAMP[0],y:LAMP[1],rx:34,fill:hot||H.mix(C.navy,C.amber,lamp),stroke:H.mix(C.blueLt,C.amberCore,lamp),width:3,isolate:true});
      });
      H.part(c,o,'sphere','form',hot=>{
        c.save();c.beginPath();c.arc(CX,CY,R,0,F.TAU);c.clip();
        bands.forEach(([off,r],i)=>H.part(c,o,names[i],'band',h=>{
          c.fillStyle=h||hot||tone(i);c.beginPath();c.arc(CX+LX*off*R,CY+LY*off*R,r*R,0,F.TAU);c.fill();
        },i));
        c.restore();
        c.strokeStyle=hot||H.mix(C.blueLt,'#2a3486',s.from>0?1:q);c.lineWidth=3;c.beginPath();c.arc(CX,CY,R,0,F.TAU);c.stroke();
      });
    }});
    H.note(ctx,o,'Flat value bands simplify painted shading.');
  });}
  K.register('craftChiaroscuro',{draw});
})();
