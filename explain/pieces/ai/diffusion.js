/* EXPLAIN.aiDiffusion.draw(ctx,V,{p,t,labels,highlight,step,steps=20,seed=43,
     shape:'landscape'|'orbit',resolution=24})
   Schematic pixel-space noise-to-image storyboard. step defaults clamp(t*3).
   frame({step,steps,seed,shape,resolution}) -> {pixels,side,alpha,step,steps}.
   alpha=(step/steps)^2. A fixed clean geometric image and fixed seeded Gaussian
   noise are mixed as sqrt(alpha)*clean + sqrt(1-alpha)*noise in centered RGB.
   This is an illustration of noise levels, NOT a learned reverse process.
   highlight='noise'|'current'|'image'. The three plates show endpoints and the
   current illustrative step. No external assets, model, fetching, or randomness
   dependent on prior frames. Display clipping to RGB gamut is documented. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.aiHelpers,C=F.C;
  function target(x,y,shape){
    if(shape==='orbit'){
      if(Math.hypot(x-.5,y-.5)<.22)return C.teal;
      if(Math.abs(Math.hypot((x-.5)/1.3,y-.5)-.30)<.025)return C.blueLt;
      if(Math.hypot(x-.8,y-.32)<.08)return C.amber;
      return C.navy;
    }
    if(Math.hypot(x-.74,y-.24)<.12)return C.amber;
    if(y>.68+.09*Math.sin(x*7))return C.tealDk;
    if(y>.55+.10*Math.sin(x*5+1))return C.teal;
    if(x>.19&&x<.39&&y>.36&&y<.64)return C.blue;
    return C.navy;
  }
  function frame(o={}){
    const side=H.int(o.resolution,24,8,40),steps=H.int(o.steps,20,1,100),step=F.clamp(H.num(o.step),0,steps),alpha=(step/steps)**2,R=F.rng(H.num(o.seed,43));
    const normal=()=>Math.sqrt(-2*Math.log(Math.max(1e-9,R())))*Math.cos(F.TAU*R());
    const pixels=[];
    for(let y=0;y<side;y++)for(let x=0;x<side;x++){
      const rgb=F.hex(target((x+.5)/side,(y+.5)/side,o.shape));
      const channels=rgb.map(v=>Math.round(F.clamp((Math.sqrt(alpha)*(v/127.5-1)+Math.sqrt(1-alpha)*normal()+1)/2)*255));
      pixels.push('#'+channels.map(v=>v.toString(16).padStart(2,'0')).join(''));
    }
    return {pixels,side,alpha,step,steps};
  }
  function draw(ctx,V,o={}){
    const S=H.state(o);if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(S.p)) <= 0)return;
    const steps=H.int(o.steps,20,1,100),step=F.clamp(H.num(o.step,S.t*3),0,steps);
    const options=Object.assign({},o,{steps}),plates=[frame(Object.assign({},options,{step:0})),frame(Object.assign({},options,{step})),frame(Object.assign({},options,{step:steps}))];
    H.begin(ctx,V);window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Diffusion: from noise to an image','Schematic denoising • hand-authored abstract image',S)));
    const xs=[80,490,900],keys=['noise','current','image'],captions=['Noise','Step '+Math.round(step)+' / '+steps,'Image'];
    plates.forEach((a,i)=>{ const _partC2629 = window.EXPLAIN.parts.begin(ctx, keys[i], 'card', undefined); try {
      const p=window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),i,3)),x=xs[i],y=230,size=300,cell=size/a.side;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x-10,y-10,size+20,size+20,p,window.EXPLAIN.parts.hot(null, o.highlight===keys[i])?C.coral:C.tealDk)));
      if(p>0){ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.beginPath();F.rrect(ctx,x,y,size,size,16);ctx.clip();
        a.pixels.forEach((col,k)=>{ctx.fillStyle=col;window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(x+(k%a.side)*cell,y+Math.floor(k/a.side)*cell,cell+.1,cell+.1)));});ctx.restore();}
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,captions[i],x+150,587,p,{align:'center',size:40})));
    } finally { window.EXPLAIN.parts.end(_partC2629); } });
    [[[403,380],[466,380]],[[813,380],[876,380]]].forEach(a=>{ const _partC3199 = window.EXPLAIN.parts.begin(ctx, String('403-380-466-380-813-380-876-380'), 'group', undefined); try {window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,a,window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(S.p)),{color:C.amber,width:4,head:10})));window.EXPLAIN.parts.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx,a,S.t*.5,window.EXPLAIN.parts.progress(S.p))));} finally { window.EXPLAIN.parts.end(_partC3199); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:640,y:230,lx:700,ly:183,text:'Denoising steps',color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,'Not a trained sampler • shown in pixel space',S)));
    H.end(ctx);return plates[1];
  }
  H.register('aiDiffusion',{draw,frame});
})();
