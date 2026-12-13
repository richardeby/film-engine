/* EXPLAIN.feathers.draw(ctx,V,{view:'forms'|'detail',p,t,alpha,labels,
   highlight:'filament'|'tuft'|'vaned'|'flight'|'shaft'|'barbs'})
   feather(ctx,x,y,size,{kind,p,t,highlight}) draws a standalone form, base at
   x,y. kind=filament|tuft|vaned|flight. t supplies a subtle illustrative sway.
   Observed morphologies are not a proven four-step ladder. Dashed links are
   hypotheses. No claim that scales literally stretched into flight feathers. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  const kinds=['filament','tuft','vaned','flight'];
  function feather(ctx,x,y,size,o={}){ return window.EXPLAIN.parts.part(ctx, "feather", 'region', () => {
    if(!Number.isFinite(size)||size<=0)return;
    const kind=kinds.includes(o.kind)?o.kind:'vaned',p=H.progress(o),t=H.time(o);
    window.EXPLAIN.parts.leaf(ctx, kind, 'group', () => (H.pop(ctx,x,y,p,()=>{
      ctx.scale(size/250,size/250);ctx.rotate(Math.sin(t*0.8)*0.015);
      const col=(H.hi(o,kind)||(['vaned','flight'].includes(kind)&&H.hi(o,'barbs')))?C.coral:C.tealLt;
      if(kind==='filament')window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',0,0],['C',-9,-83,8,-158,0,-235]],col,7)));
      else if(kind==='tuft'){
        for(let i=0;i<9;i++){
          const a=-2.55+i/8*1.95,dx=Math.cos(a)*155,dy=Math.sin(a)*190;
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0,0],[dx*0.5,dy*0.55],[dx,dy]],col,4)));
          for(let j=1;j<5;j++){
            const u=j/5;
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[dx*u,dy*u],[dx*u-15,dy*u-23]],col,2)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[dx*u,dy*u],[dx*u+15,dy*u-18]],col,2)));
          }
        }
      }else{
        // Continuous vane silhouette plus repeated barbs. Flight form has a
        // narrow leading vane and broad trailing vane (not every flight feather).
        const left=kind==='flight'?30:65,right=65;
        const vane=[[0,-250],[-left*0.8,-211],[-left,-155],[-left*0.7,-72],[0,-35],[right*0.8,-85],[right,-165],[right*0.65,-221]];
const _scopeA1811 = window.EXPLAIN.parts.begin(ctx, "vane", 'region', undefined); try {
        window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,vane,H.gradient(ctx,C.teal,-250,-35))));
        ctx.save();ctx.beginPath();F.spline(ctx,vane,true);ctx.clip();
        for(let i=0;i<18;i++){const _scopeA1971 = window.EXPLAIN.parts.begin(ctx, 'barb-' + (i + 1), 'region', undefined); try {

          const u=i/17,y0=-45-u*193,w=Math.sin(u*Math.PI)*0.8+0.17;
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0,y0],[-left*w,Math.max(-250,y0-28)]],col,3)));
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0,y0],[right*w,Math.max(-250,y0-31)]],col,3)));
        
} finally { window.EXPLAIN.parts.end(_scopeA1971); }
}
        ctx.restore();

} finally { window.EXPLAIN.parts.end(_scopeA1811); }
        window.EXPLAIN.parts.part(ctx, "shaft", 'region', () => (H.line(ctx,[[0,0],[0,-250]],H.hi(o,'shaft')?C.coral:C.blueLt,6)));
      }
    })));
  }); }
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;
    const p=H.progress(o),t=H.time(o);
    if(o.view!=='detail'){
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'From simple filaments to flight feathers','Observed forms; evolutionary branching and order are inferred.',o)));
      const names=['Filament','Downy tuft','Vaned feather','Flight feather'];
      kinds.forEach((id,i)=>{ return window.EXPLAIN.parts.part(ctx, id, 'group', () => {
        const x=180+i*305,q=window.EXPLAIN.parts.progress(F.stagger(p,i,4));
        window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx,x,440,q,()=>{
          window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-115,-262,230,300,F.rgba(C.ink,0.3))));
          feather(ctx,0,0,id==='tuft'?185:230,{kind:id,t,highlight:o.highlight});
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[-72,0],[72,0]],C.blue,8))); // symbolic skin base
        })));
        if(i<3)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[x+115,310],[x+183,310]],q,{color:C.blueLt,width:3,dash:[7,9],head:9})));
        window.EXPLAIN.parts.leaf(ctx, "label-names-i", 'label', () => (H.label(ctx,names[i],x,525,q,{align:'center'})));
      }); });
      if(o.labels!==false){
        window.EXPLAIN.parts.leaf(ctx, "label-dashed-links-simplified-model-not-a-universal-sequence", 'label', () => (H.label(ctx,'Dashed links: simplified model, not a universal sequence.',60,609,p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-feathers-evolved-before-powered-flight", 'label', () => (H.label(ctx,'Feathers evolved before powered flight.',60,656,p)));
        window.EXPLAIN.parts.leaf(ctx, "label-not-literal-scales-unfolding-into-feathers", 'label', () => (H.label(ctx,'Not literal scales unfolding into feathers.',60,702,p,{color:C.textDim})));
      }
    }else{
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'A flight feather · structure and evidence','Asymmetric vanes occur in many wing flight feathers.',o)));
      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx,390,580,p,()=>feather(ctx,0,0,390,{kind:'flight',t,highlight:o.highlight}))));
      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx,925,365,window.EXPLAIN.parts.progress(F.stagger(p,1,3)),()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-210,-165,430,320,F.rgba(C.ink,0.4))));
        // Two enlarged barbs and schematic linking barbules with hooklets.
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[-170,105],[135,-100]],C.tealLt,10)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[-120,135],[185,-70]],C.tealLt,10)));
        for(let i=0;i<8;i++){
          const x=-130+i*34,y=77-i*23;
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,y],[x+59,y+2]],C.blueLt,3)));
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+44,y+24],[x+52,y+2],[x+61,y+1]],C.blueLt,3)));
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+59,y+2],[x+61,y+9],[x+54,y+11]],C.coral,2)));
        }
      })));
      if(o.labels!==false){
        window.EXPLAIN.parts.leaf(ctx, "label-barbs-form", 'label', () => (H.label(ctx,'Barbs form',65,230,p)));window.EXPLAIN.parts.leaf(ctx, "label-the-vane", 'label', () => (H.label(ctx,'the vane',65,274,p)));
        window.EXPLAIN.parts.leaf(ctx, "leader", 'mark', () => (H.leader(ctx,[[350,320],[300,320],[280,292]],p)));
        window.EXPLAIN.parts.leaf(ctx, "label-shaft", 'label', () => (H.label(ctx,'Shaft',200,620,p)));
        window.EXPLAIN.parts.leaf(ctx, "leader", 'mark', () => (H.leader(ctx,[[390,568],[390,603],[310,603]],p)));
        window.EXPLAIN.parts.leaf(ctx, "label-barbules-and-hooklets", 'label', () => (H.label(ctx,'Barbules and hooklets',755,570,p)));
        window.EXPLAIN.parts.leaf(ctx, "label-enlarged-schematic", 'label', () => (H.label(ctx,'Enlarged schematic',755,622,p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-fossils-preserve-feather-forms-developmental-models-infer-origin", 'label', () => (H.label(ctx,'Fossils preserve feather forms; developmental models infer origins.',60,692,p,{color:C.textDim})));
      }
    }
    ctx.restore();
  }
  K.register('feathers',{draw,feather,kinds});
window.EXPLAIN.parts.attach(window.EXPLAIN.feathers, 'feathers', 4, ['feather']);
})();
