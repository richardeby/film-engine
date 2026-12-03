/* EXPLAIN.induction.draw(ctx,V,o): magnet oscillates toward/away from a closed coil.
   period:4 s, phase:0 radians, turns:20, resistance:10 ohm, flux:0.004 Wb per turn
   (peak positive flux). northFacing:true; stationary:false freezes at t=0.
   Prescribed flux model Phi=polarity*flux*exp(-distance/160), distance px schematic.
   sample(o,t) returns flux,dFlux,emf=-N*dFlux,I=emf/R,dxdt.
   Positive flux is rightward; positive current is CLOCKWISE viewed from magnet
   (right-hand rule). Negative current is counterclockwise. No self-inductance.
   p,t,labels,highlight:'coil'|'current',alpha. Demonstration generator model. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function sample(o={},time=H.time(o)){
    const period=H.range(o.period,4,1,20),turns=Math.round(H.range(o.turns,20,1,1000)),resistance=H.range(o.resistance,10,0.1,1000),peak=H.range(o.flux,0.004,1e-6,1);
    const phase=F.TAU*(o.stationary?0:H.num(time))/period+H.num(o.phase),polarity=o.northFacing===false?-1:1;
    const x=320+90*Math.sin(phase),dxdt=o.stationary?0:90*F.TAU/period*Math.cos(phase),distance=600-(x+100);
    const flux=polarity*peak*Math.exp(-distance/160),dFlux=flux*dxdt/160,emf=-turns*dFlux;
    return {x,dxdt,distance,flux,dFlux,emf,I:emf/resistance,turns,resistance,polarity};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o),zero=Math.abs(s.I)<1e-10;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Moving magnet → induced current','Changing flux induces an emf: ε = −N dΦ/dt',o)));
    H.part(ctx,o,0,3,460,360,()=>{
      H.reference(ctx, "axis", 'edge', () => (H.line(ctx,[[130,360],[770,360]],C.textDim,2,[5,8])));
      H.reference(ctx, "magnet", 'region', () => (H.box(ctx,s.x-100,322,100,76,s.polarity>0?C.blue:C.coral,10)));H.reference(ctx, "magnet", 'region', () => (H.box(ctx,s.x,322,100,76,s.polarity>0?C.coral:C.blue,10)));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,s.polarity>0?'S':'N',s.x-75,373,o,{size:40})));H.leaf(ctx, "text", 'label', () => (H.content(ctx,s.polarity>0?'N':'S',s.x+28,373,o,{size:40})));
      for(let i=0;i<6;i++){ H.scope(ctx, "ring-" + i, 'region', () => {
        ctx.strokeStyle=H.color(o,'coil',C.tealLt);ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(600+i*16,360,24,94,0,0,F.TAU);H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      }); }
      H.reference(ctx, "wire", 'edge', () => (H.line(ctx,[[600,454],[600,555],[760,555],[760,454],[680,454]],C.tealLt,4)));
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,680,555,28,C.blue)));H.reference(ctx, "needle", 'edge', () => (H.line(ctx,[[680,567],[680+F.clamp(s.I*2000,-18,18),535]],C.amber,4)));
      const direction=Math.abs(s.dxdt)<1e-9?0:Math.sign(s.dxdt);
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[s.x,265],[s.x+direction*80,265],C.amber,window.EXPLAIN.parts.progress(H.p(o)))));
    });
    H.reference(ctx, 'coil', 'label', () => (H.call(ctx,o,'coil + meter',680,460,900,210,{name:'coil'})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`${s.turns} turns • ${H.fmt(s.resistance)} Ω`,880,300,o)));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`ε = ${H.fmt(s.emf,3)} V`,880,365,o)));H.leaf(ctx, "text", 'label', () => (H.text(ctx,`I = ${H.fmt(s.I*1000,2)} mA`,880,425,o,{color:C.amber})));
    H.reference(ctx, 'current', 'label', () => (H.text(ctx,zero?'No induced current':s.I>0?'Clockwise':'Counterclockwise',880,500,o,{color:H.color(o,'current',C.amber)})));
    H.leaf(ctx, "viewed from magnet", 'label', () => (H.text(ctx,'viewed from magnet',880,550,o)));
    H.leaf(ctx, "Positive flux →", 'label', () => (H.text(ctx,'Positive flux →',130,605,o)));
    H.leaf(ctx, "Prescribed flux • resistive coil • motion supplies electrical energy.", 'label', () => (H.note(ctx,'Prescribed flux • resistive coil • motion supplies electrical energy.',o)));
  });}
  H.register('induction',{draw,sample});
})();
