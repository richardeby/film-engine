/* EXPLAIN.convolution.draw(ctx,V,{p,t,alpha,labels,highlight,mode,image,kernel,step})
   mode: 'scan' (default) | 'hierarchy'. highlight: input/filter/map or
   input/edges/shapes/objects. Scan: finite 5x5 image and 3x3 kernel arrays;
   malformed matrices use defaults. step: 0..8 pins a settled scan position;
   omit to scan from t (1.4 seconds/cell, row-major, loops).
   compute(image,kernel) -> {image,kernel,map}; valid cross-correlation,
   stride 1, no padding, zero bias, no activation; returns fresh arrays.
   Hierarchy is illustrative, NOT the numerical output of the toy filter. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  const IMAGE=Array.from({length:5},()=>[0,0,1,1,1]);
  const KERNEL=[[-1,0,1],[-1,0,1],[-1,0,1]];
  function matrix(a,n,fallback) {
    const valid=Array.isArray(a)&&a.length===n&&a.every(r=>Array.isArray(r)&&r.length===n&&r.every(v=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=999));
    return (valid?a:fallback).map(r=>r.slice());
  }
  function compute(image,kernel) {
    image=matrix(image,5,IMAGE); kernel=matrix(kernel,3,KERNEL);
    const map=Array.from({length:3},(_,r)=>Array.from({length:3},(_,c)=>{
      let sum=0; for(let j=0;j<3;j++) for(let i=0;i<3;i++) sum+=image[r+j][c+i]*kernel[j][i];
      return sum;
    }));
    return {image,kernel,map};
  }
  const number = v => Number.isInteger(v)?String(v):String(Number(v.toFixed(2)));
  function grid(ctx,a,x,y,s,p,o,visible=Infinity,active=-1) { p=window.EXPLAIN.parts.progress(p);
    const n=a.length, cols=a[0].length, max=Math.max(1,...a.flat().map(Math.abs));
    a.forEach((row,r)=>row.forEach((v,c)=>{ const _partC1635 = window.EXPLAIN.parts.begin(ctx, 'cell-'+(r+1)+'-'+(c+1), 'cell', undefined); try {
      const i=r*cols+c, on=i<=visible;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x+c*s,y+r*s,s-4,s-4,window.EXPLAIN.parts.progress(F.stagger(p,i,n*cols,.35)),{
        fill:on?F.mixHex(C.navy,v<0?C.blue:C.teal,Math.abs(v)/max*.8):C.navy,
        color:i===active?C.coral:C.blueLt,highlight:i===active,faint:!on,
      },()=>{if(on) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,number(v),(s-4)/2,(s-4)/2+12,1,{align:'center'})));})));
    } finally { window.EXPLAIN.parts.end(_partC1635); } }));
  }
  function feature(ctx,x,y,kind,p) { p=window.EXPLAIN.parts.progress(p);
    for(let k=2;k>=0;k--) { const _partC2040=window.EXPLAIN.parts.begin(ctx,'item-' + (k + 1),'group',undefined); try {window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x-74+k*10,y-67-k*9,148,134,p,{fill:k?C.navy:C.tealDk,color:C.blueLt,faint:k>0})));} finally {window.EXPLAIN.parts.end(_partC2040);}}
    if(kind==='edges') {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-44,y+37],[x-44,y-35]],p,C.tealLt,7)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-15,y+37],[x+43,y-35]],p,C.tealLt,7)));
    } else if(kind==='shapes') {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-49,y+16],[x,y-35],[x+49,y+16]],p,C.tealLt,6)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-32,y+8],[x-32,y+42],[x+32,y+42]],p,C.blueLt,6)));
    } else {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-49,y-1],[x,y-43],[x+49,y-1]],p,C.tealLt,6)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-34,y-10],[x-34,y+43],[x+34,y+43],[x+34,y-10]],p,C.tealLt,6)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x-9,y+14,18,27,p,{fill:C.blue,color:C.blueLt})));
    }
  }
  function draw(ctx,V,options) {
    H.draw(ctx,V,options?.mode==='hierarchy'?options:H.calm(options),o=>{
      if(o.mode==='hierarchy') {
        window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Convolutional networks: a feature hierarchy',o)));
        const names=['Image','Edges','Shapes','Object cues'], keys=['input','edges','shapes','objects'];
        keys.forEach((key,i)=>{ const _partC2998 = window.EXPLAIN.parts.begin(ctx, key, 'card', undefined); try {
          const x=185+i*300,p=window.EXPLAIN.parts.progress(H.part(o,i,4));
          window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x-120,235,240,280,p,{fill:i%2?C.indigo:C.tealDk,highlight:window.EXPLAIN.parts.hot(key, H.hi(o,key,i))})));
          feature(ctx,x,375,i===0?'image':key,p);
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,x,245,x-120,178,names[i],undefined,p)));
          if(i<3) window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+130,375],[x+169,375]],p,o.t,{phase:i*.17})));
        } finally { window.EXPLAIN.parts.end(_partC2998); } });
        window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['Simplified hierarchy; learned features vary.','Icons are illustrative, not outputs of the toy filter.'],o)));
        return;
      }
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Convolution: a sliding filter',o)));
      // Three adjacent patches demonstrate the repeated multiply/sum mechanism.
      const time=o.playTime, stage=()=>1, ip=1,fp=1,mp=1;
      const d=compute(o.image,o.kernel), pinned=Number.isFinite(o.step);
      const round=Math.min(2,Math.max(0,Math.floor((time-.9)/4.5)));
      const start=1.5+round*4.5, local=time-start;
      const step=H.int(o.step,round,0,8),r=Math.floor(step/3),c=step%3;
      const rr=r,cc=pinned?c:round===0?0:round-1+H.easeAt(time,start-.6,start),settled=true;
      const shown=d.map.map(row=>row.slice());
      if(!pinned)for(let i=0;i<3;i++)shown[0][i]=d.map[0][i]*H.easeAt(time,1.5+i*4.5+3.1,1.5+i*4.5+3.8);
      window.EXPLAIN.parts.fragment(ctx, "input", 'card', null, () => (grid(ctx,d.image,80,250,56,window.EXPLAIN.parts.progress(ip),o)));
      window.EXPLAIN.parts.fragment(ctx, "filter", 'card', null, () => (grid(ctx,d.kernel,495,302,56,window.EXPLAIN.parts.progress(fp),o)));
      window.EXPLAIN.parts.fragment(ctx, "map", 'card', null, () => (grid(ctx,shown,954,302,68,window.EXPLAIN.parts.progress(mp),o)));
      window.EXPLAIN.parts.fragment(ctx,'input','card',null,()=>{ctx.save(); ctx.strokeStyle=window.EXPLAIN.parts.hot('input', H.hi(o,'input',0))?C.coral:C.amber; ctx.lineWidth=4;
      ctx.globalAlpha*=F.ease.out(window.EXPLAIN.parts.progress(stage(.30,.38))); ctx.beginPath(); F.rrect(ctx,78+cc*56,248+rr*56,168,168,12); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();});
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[380,386],[468,386]],window.EXPLAIN.parts.progress(stage(.40,.46)),o.t,{active:settled})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[685,386],[925,386]],window.EXPLAIN.parts.progress(stage(.56,.64)),o.t,{active:settled})));
      window.EXPLAIN.parts.fragment(ctx, "input", 'card', null, () => (H.nameCall(ctx,o,170,247,80,174,'Image',undefined,window.EXPLAIN.parts.progress(ip))));
      window.EXPLAIN.parts.fragment(ctx, "filter", 'card', null, () => (H.nameCall(ctx,o,577,296,465,174,'3 × 3 filter',undefined,window.EXPLAIN.parts.progress(fp),window.EXPLAIN.parts.hot('filter', H.hi(o,'filter',1))?C.coral:C.amber)));
      window.EXPLAIN.parts.fragment(ctx, "map", 'card', null, () => (H.nameCall(ctx,o,1054,296,920,174,'Feature map',undefined,window.EXPLAIN.parts.progress(mp),window.EXPLAIN.parts.hot('map', H.hi(o,'map',2))?C.coral:C.amber)));
      {
        window.EXPLAIN.parts.leaf(ctx, "multiply", 'label', () => ((H.annotationEnabled(o, "multiply-caption") ? H.text(ctx,'Multiply',790,335,window.EXPLAIN.parts.progress(stage(.44,.50)),{align:'center'}) : undefined)));
        window.EXPLAIN.parts.leaf(ctx, "then-sum", 'label', () => ((H.annotationEnabled(o, "sum-caption") ? H.text(ctx,'then sum',790,445,window.EXPLAIN.parts.progress(stage(.51,.57)),{align:'center'}) : undefined)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "patch-result") ? H.text(ctx,settled?'Patch sum = '+number(pinned?d.map[r][c]:shown[r][c]):'Moving to next patch',640,586,window.EXPLAIN.parts.progress(stage(.57,.63)),{align:'center',color:C.amberCore}) : undefined)));
      }
      if(!pinned){
        window.EXPLAIN.parts.fragment(ctx,'filter','card',null,()=>{
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start,end:start+1.4,path:[[162+c*56,260],[400,260],[400,386],[577,386]]}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,start+1.4,(start+1.4)+.3),[495,302,164,164]));
        });
        window.EXPLAIN.parts.fragment(ctx,'map','card',null,()=>{
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start+1.7,end:start+3.1,path:[[685,386],[925,386],[925,280],[988+c*68,280],[988+c*68,334]],label:(number(d.map[r][c]))||undefined,minWidth:64,height:48}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,start+3.1,(start+3.1)+.3),[954+c*68,302+r*68,64,64]));
        });
      }
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['CNN convention: no kernel flip; stride 1; no padding.','Toy values; zero bias; no activation.'],{...o,p:stage(.88,.98)>0?1:0})));
    });
  }
  H.register('convolution',{draw,compute});
})();
