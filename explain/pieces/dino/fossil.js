/* EXPLAIN.fossil.draw(ctx,V,{stage:0..4,p,t,alpha,labels,highlight})
   stage: 0 death, 1 burial, 2 mineralization, 3 uplift/erosion, 4 discovery.
   Fractional stages interpolate environmental changes; p builds the plate.
   highlight: burial, minerals, uplift, discovery. bone(ctx,x,y,s,color) is
   a generic illustrative long bone, not a named dinosaur bone. Cutaway only.
   Pore filling and replacement are distinct; neither is universal fossilization. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  const stages=['Death','Burial','Minerals','Uplift','Discovery'];
  function bone(ctx,x,y,s,color=C.blueLt){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[-130,-18],[-142,-38],[-164,-35],[-170,-13],[-152,0],[-170,15],[-160,37],[-138,34],[-127,18],[124,18],[139,37],[163,35],[171,14],[151,0],[171,-15],[160,-37],[139,-34],[125,-18]],color)));
    ctx.restore();
  }
  function draw(ctx,V,o={}){
    const clock=H.progress(o)*16;
    o={...o,p:1,t:16};
    if(!H.begin(ctx,V,o))return;
    const p=H.progress(o),t=H.time(o),stage=F.clamp(K.num(o.stage,2),0,4);
    const burial=F.seg(stage,0,1),mineral=F.seg(stage,1,2),lift=F.seg(stage,2,3),expose=F.seg(stage,3,4);
    // Three deliveries progressively fill the existing pore groups. The fixed
    // stage-2 cutaway and scattered groundwater remain a schematic context.
    const filling=[0,1,2].map(round=>F.smooth(F.seg(clock,4+round*4,5+round*4)));
    const filled=(filling[0]*6+filling[1]*5+filling[2]*5)/16;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'How a body fossil can form','One possible pathway · cutaway, not a time scale',o)));
    stages.forEach((name,i)=>{ return window.EXPLAIN.parts.part(ctx, name.toLowerCase(), 'node', () => {
      const x=130+i*250,q=window.EXPLAIN.parts.progress(F.stagger(p,i,5));
      window.EXPLAIN.parts.leaf(ctx, "stage-marker", 'node', () => (H.pop(ctx,x,166,q,()=>{
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0,0,16,16,stage>=i?C.teal:C.dusk)));
        if(i<4)window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[22,0],[224,0]],C.dusk,3)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,name,0,54,1,{align:'center',color:Math.floor(stage)===i?C.coral:C.text})));
      })));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "cutaway", 'group', () => (H.pop(ctx,60,260,p,()=>{
      const top=205-135*burial-55*lift,by=207-55*lift;
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,0,710,330,F.rgba(C.ink,0.38))));
      // Layered sediment occupies the cutaway. Later strata rise together.
      for(let i=0;i<5;i++){const _scopeA1869 = window.EXPLAIN.parts.begin(ctx, 'stratum-' + (i + 1), 'region', undefined); try {

        const y=Math.max(0,top+i*56);
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,10,y,690,Math.max(0,Math.min(56,330-y)),i%2?C.indigo:C.dusk,0)));
        for(let j=0;j<19;j++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,26+j*35,y+19+(j%3)*8,2.5,1.5,F.rgba(C.blueLt,0.23))));
      
} finally { window.EXPLAIN.parts.end(_scopeA1869); }
}
      if(expose>0){
        // Erosion lowers the surface toward the fossil, rather than making it float.
        const surf=F.lerp(top,by+4,expose);
        window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[10,0],[700,0],[700,surf-22],[550,surf-38],[380,surf+7],[190,surf-10],[10,surf-30]],C.navy,false)));
      }
      window.EXPLAIN.parts.part(ctx, "bone", 'region', () => (H.pop(ctx,355,by,window.EXPLAIN.parts.progress(F.stagger(p,1,3)),()=>{
        // Original bone outline stays visible while mineral-filled pores appear.
        bone(ctx,0,0,0.88,F.mixHex(C.blueLt,C.tealLt,mineral*filled*0.65));
        for(let i=0;i<16;i++){const _scopeA2600 = window.EXPLAIN.parts.begin(ctx, 'pore-' + (i + 1), 'mark', undefined); try {

          const x=-102+(i%8)*29,y=-9+Math.floor(i/8)*18;
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,x,y,5,5,F.mixHex(C.navy,mineral>(i/16)?C.teal:C.navy,filling[i<6?0:i<11?1:2]))));
        
} finally { window.EXPLAIN.parts.end(_scopeA2600); }
}
        if(stage<0.5)window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0,-4,7,3,C.tealDk)));
      })));
      if(burial>0&&mineral<1){
        for(let i=0;i<18;i++){const x=85+i*31,y=top+F.mod(t*22+i*13,Math.max(1,by-top+30));window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,x,y,3,2,C.blueLt)));}
      }
      if(mineral>0&&expose<0.7){
        for(let i=0;i<12;i++){
          const u=F.mod(t*0.18+i/12,1),x=210+i*21;
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,x,F.lerp(top,by,u),3,3,F.rgba(C.tealLt,mineral))));
        }
      }
      if(mineral>0)for(let round=0;round<3;round++){
        const start=1.4+round*4,px=253+round*87;
        E.motion.mover(ctx,clock,{start,end:4+round*4,
          path:[[px-50,top+18],[px-25,top+62],[px,by-22]]});
        E.motion.arrival(ctx,F.seg(clock,4+round*4,5+round*4),
          {x:190,y:by-42,w:330,h:84});
      }
      if(lift>0)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[660,270],[660,95]],lift,{color:C.tealLt,width:4})));
      if(expose>0){
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[485,by-80],[423,by-27]],C.blueLt,9)));
        for(let i=0;i<6;i++)window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[423,by-27],[409+i*6,by-8]],C.teal,3)));
        window.EXPLAIN.parts.leaf(ctx, 'discovery', 'mark', () => (H.emphasis(ctx,190,by-55,330,110,H.hi(o,'discovery'),t)));
      }
    })));
    const lines=[
      ['Death and decay','Remains reach sediment.','Most remains never fossilize.'],
      ['Sediment burial','Burial can protect remains.','Scavenging and decay may continue.'],
      ['Minerals fill pores','Groundwater carries minerals.','Replacement may also occur.'],
      ['Uplift and erosion','Rock rises; surface wears away.','Buried fossils approach the surface.'],
      ['Discovery','Erosion exposes the fossil.','Careful excavation records context.']
    ][Math.floor(stage)];
    if(o.labels!==false){
const _scopeA4019 = window.EXPLAIN.parts.begin(ctx, "description", 'card', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "label-lines-0", 'label', () => (H.label(ctx,lines[0],810,304,p)));
      // Wrapped explicitly to preserve 36px typography in the right column.
      const wraps=[
        ['Remains reach sediment.','Most remains do not','become fossils.'],
        ['Burial can protect remains.','Decay may continue.'],
        ['Minerals in groundwater','fill spaces in bone.','They may also replace','original bone material.'],
        ['Rock rises.','Erosion wears it away.','Fossils near the surface.'],
        ['Erosion exposes remains.','Excavation records','their rock-layer context.']
      ][Math.floor(stage)];
      wraps.forEach((s,i)=>window.EXPLAIN.parts.part(ctx, 'row-' + "wraps" + '-' + i, 'group', () => (H.label(ctx,s,810,368+i*46,p,{color:C.textDim}))));

} finally { window.EXPLAIN.parts.end(_scopeA4019); }
      window.EXPLAIN.parts.leaf(ctx, "label-simplified-long-bone-mineralization-is-not-the-only-fossil-proce", 'label', () => (H.label(ctx,'Simplified long bone · mineralization is not the only fossil process.',60,660,p,{color:C.textDim})));
      window.EXPLAIN.parts.leaf(ctx, "label-steps-can-overlap-time-and-preservation-vary-greatly", 'label', () => (H.label(ctx,'Steps can overlap; time and preservation vary greatly.',60,702,p,{color:C.textDim})));
    }
    window.EXPLAIN.parts.link(ctx, "highlight", 'mark', "cutaway", () => (H.emphasis(ctx,60,260,710,330,H.hi(o,stages[Math.floor(stage)].toLowerCase()),t)));
    ctx.restore();
  }
  K.register('fossil',{draw,bone,stages});
})();
