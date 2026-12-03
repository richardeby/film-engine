/* EXPLAIN.waves.draw(ctx,V,o): mode:'transverse'|'longitudinal'.
   amplitude:.35 m, wavelength:2 m, frequency:.5 Hz; y=A sin(kx-wt).
   Longitudinal mode uses x=x_rest+A sin(k*x_rest-wt); A capped to lambda/(4*pi)
   in that mode so particles cannot cross. sample(o,x,t) exposes actual A and speed.
   p,t,labels,highlight:'amplitude'|'wavelength'|'particle',alpha.
   Medium particles oscillate; the phase travels right. Linear ideal wave. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function sample(o={},x=0,t=H.time(o)){
    const wavelength=H.range(o.wavelength,2,1,4),frequency=H.range(o.frequency,0.5,0.1,3);
    const amplitude=Math.min(H.range(o.amplitude,0.35,0.02,0.7),o.mode==='longitudinal'?wavelength/(4*Math.PI):0.7);
    const phase=F.TAU*(H.num(x)/wavelength-frequency*H.num(t));
    return {amplitude,wavelength,frequency,speed:wavelength*frequency,displacement:amplitude*Math.sin(phase),velocity:-F.TAU*frequency*amplitude*Math.cos(phase)};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o),long=o.mode==='longitudinal',left=100,right=1180,y=365,scale=180;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,long?'Longitudinal wave':'Transverse wave',long?'Particles move parallel to the wave direction.':'Particles move perpendicular to the wave direction.',o)));
    H.part(ctx,o,0,3,640,y,()=>{
      H.reference(ctx, "baseline", 'edge', () => (H.line(ctx,[[left,y],[right,y]],C.textDim,2,[5,8])));
      if(!long)H.reference(ctx, "wave", 'edge', () => (H.path(ctx,H.samples(x=>[left+x*scale,y-scale*sample(o,x).displacement],0,6),C.tealLt,window.EXPLAIN.parts.progress(H.p(o)))));
      for(let j=0;j<=60;j++){ H.scope(ctx, "particle-" + j, 'region', () => {
        const x=j/10,a=sample(o,x),mark=j===25;
        const px=left+scale*(x+(long?a.displacement:0)),py=y-(long?0:scale*a.displacement);
        if(long){H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[px,py-38],[px,py+38]],mark?C.coral:C.tealLt,mark?7:3)));}
        else H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,px,py,mark?10:4,mark?C.coral:C.teal)));
        if(mark){
          H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,left+scale*x,y,4,C.textDim)));
          const direction=Math.abs(a.velocity)<1e-9?0:Math.sign(a.velocity);
          H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[px,py],[px+(long?direction*54:0),py-(long?0:direction*54)],C.coral,window.EXPLAIN.parts.progress(H.p(o)))));
        }
      }); }
    });
    // A crest (transverse) or a compression centre (longitudinal), modulo lambda.
    const x0=F.mod((long?0.5:0.25)*s.wavelength+H.time(o)*s.speed,s.wavelength),ax=left+x0*scale,bx=ax+s.wavelength*scale;
    H.reference(ctx, 'wavelength', 'edge', () => (H.arrow(ctx,[ax,225],[bx,225],H.color(o,'wavelength',C.amber),window.EXPLAIN.parts.progress(H.p(o,1,3)))));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[ax,240],[ax,y]],C.amber,1,[3,6])));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[bx,240],[bx,y]],C.amber,1,[3,6])));
    H.leaf(ctx, "text", 'label', () => (H.content(ctx,`λ = ${H.fmt(s.wavelength)} m`,(ax+bx)/2,200,o,{align:'center',color:C.amber})));
    // Dimension A from equilibrium to maximum displacement, independent of phase.
    if(long){
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[860,440],[860,465]],C.textDim,2)));
      H.reference(ctx, 'amplitude', 'edge', () => (H.arrow(ctx,[860,452],[860+s.amplitude*scale,452],H.color(o,'amplitude',C.tealLt),window.EXPLAIN.parts.progress(H.p(o,2,3)),3)));
    }else{
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[1185,y],[1215,y]],C.textDim,2)));
      H.reference(ctx, 'amplitude', 'edge', () => (H.arrow(ctx,[1200,y],[1200,y-s.amplitude*scale],H.color(o,'amplitude',C.tealLt),window.EXPLAIN.parts.progress(H.p(o,2,3)),3)));
    }
    H.reference(ctx, 'particle', 'label', () => (H.call(ctx,o,long?'one particle':'particle',left+scale*(2.5+(long?sample(o,2.5).displacement:0)),y-(long?0:scale*sample(o,2.5).displacement),70,555,{color:C.coral,name:'particle'})));
    H.reference(ctx, 'amplitude', 'label', () => (H.text(ctx,`A = ${H.fmt(s.amplitude,2)} m`,530,540,o,{color:H.color(o,'amplitude',C.tealLt)})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`f = ${H.fmt(s.frequency)} Hz`,900,540,o)));
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[900,600],[1150,600],C.amber,window.EXPLAIN.parts.progress(H.p(o,2,3)))));H.leaf(ctx, "text", 'label', () => (H.content(ctx,`v = λf = ${H.fmt(s.speed)} m/s`,530,610,o)));
    H.leaf(ctx, "Ideal wave • displacement enlarged • particles do not travel with it.", 'label', () => (H.note(ctx,'Ideal wave • displacement enlarged • particles do not travel with it.',o)));
  });}
  H.register('waves',{draw,sample});
})();
