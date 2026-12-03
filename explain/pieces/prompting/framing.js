/* EXPLAIN.promptingFraming.draw(ctx,V,{p,t,alpha,labels,highlight,focusX:.35,...parts}).
   Exact 16:9,1:1,9:16 rectangles, equal height=288 design px; widths 512,288,162.
   focusX=0..1 is the same normalized subject centre in each independently
   composed frame. t moves corner attention ticks only. This is reframing, not
   a crop of one photograph. Parts: landscape,square,portrait and their subject. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  const frames=[{id:'landscape',x:60,w:512,ratio:'16:9',label:'Landscape'},
    {id:'square',x:636,w:288,ratio:'1:1',label:'Square'},
    {id:'portrait',x:1034,w:162,ratio:'9:16',label:'Portrait'}];
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    H.heading(ctx,o,'Aspect ratios and framing','Aspect ratio = width : height');
    const u=H.unit(o.focusX,.35);
    frames.forEach((a,i)=>H.part(ctx,o,a.id,'group',F.stagger(o.p,i,3,.4),(q,h)=>{
      // Square corners preserve the exact visible rectangle dimensions.
      H.part(ctx,o,'frame','region',q,(r,b)=>H.ink(ctx,r,()=>{ctx.fillStyle=C.indigo;ctx.fillRect(a.x,235,a.w,288);ctx.strokeStyle=b||h?C.coral:C.blueLt;ctx.lineWidth=3;ctx.strokeRect(a.x,235,a.w,288);}));
      H.part(ctx,o,'composition','group',q,r=>{
        // Deliberate viewport clip: subject movement remains within this frame.
        ctx.save();try{ctx.beginPath();ctx.rect(a.x+2,237,a.w-4,284);ctx.clip();
          H.person(ctx,o,'subject',a.x+a.w*u,505,1.17,r);
          H.part(ctx,o,'ground','edge',r,(z,b)=>H.line(ctx,[[a.x,510],[a.x+a.w,510]],z,b?C.coral:C.tealLt));
        }finally{ctx.restore();}
      });
      H.text(ctx,o,'ratio',a.ratio,a.x+a.w/2,200,q,44,C.amberCore,'center');
      H.text(ctx,o,'label',a.label,a.x+a.w/2,580,q,36,C.text,'center');
      H.part(ctx,o,'attention','mark',q,(r,b)=>H.line(ctx,[[a.x,535],[a.x+a.w*(.2+.1*Math.sin(o.t)),535]],r,b?C.coral:C.amber,3));
    }));
    H.note(ctx,o,'Equal heights shown. Recompose for the intended frame.');
  });}
  H.register('promptingFraming',draw,{ratios:[[16,9],[1,1],[9,16]]});
})();
