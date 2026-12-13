/* EXPLAIN.lenses.draw(ctx,V,o): ideal thin-lens paraxial ray diagram.
   focal:3 (positive converging, negative diverging), distance:8 (>0), height:1.5.
   Distances use consistent arbitrary length units. solve -> di,m,hi,kind.
   Lens formula 1/f=1/do+1/di. For do=f, di=null and image is at infinity.
   p,t,labels,highlight:'image'|'lens',alpha. Dashed lines are virtual extensions.
   Custom scenes may use solve directly. Extreme diagrams auto-fit to the panel. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function solve(o={}){
    const raw=K.number(o.focal,O.n20),f=Math.abs(raw)<0.2?(raw<0?-0.2:0.2):raw;
    const distance=K.number(o.distance,O.n21),height=K.number(o.height,O.n22),den=1/f-1/distance;
    const di=Math.abs(den)<1e-9?null:1/den,m=di===null?null:-di/distance;
    return {f,distance,height,di,m,hi:m===null?null:m*height,kind:di===null?'infinity':di>0?'real':'virtual'};
  }
  function draw(ctx,V,o={}){const clock=K.unit(o.p)*16;o=K.state({...o,p:1});K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:o.alpha<=0},()=>{
    const s=solve(o),bounded=s.di!==null&&Math.abs(s.di)<200;
    const xmin=Math.min(-s.distance,-Math.abs(s.f),bounded?s.di:0)-1,xmax=Math.max(Math.abs(s.f),bounded?s.di:0)+2;
    const k=Math.min(990/(xmax-xmin),160/Math.max(s.height,bounded?Math.abs(s.hi):0,1)),x0=140-xmin*k,y0=380,P=(x,y)=>[x0+x*k,y0-y*k];
    K.scope(ctx,O.heading,() => (H.title(ctx,s.f>0?'Converging lens':'Diverging lens','Thin-lens model • 1/f = 1/dₒ + 1/dᵢ',o)));
    H.part(ctx,o,0,4,x0,y0,()=>{
      K.scope(ctx,O.line,()=>H.line(ctx,[P(xmin,0),P(xmax,0)],C.textDim,2,[5,7]));
      const h=175,w=22;
      ctx.beginPath();ctx.moveTo(x0,y0-h);
      if(s.f>0){ctx.quadraticCurveTo(x0+w*2,y0,x0,y0+h);ctx.quadraticCurveTo(x0-w*2,y0,x0,y0-h);}
      else{ctx.lineTo(x0+w,y0-h);ctx.quadraticCurveTo(x0-4,y0,x0+w,y0+h);ctx.lineTo(x0-w,y0+h);ctx.quadraticCurveTo(x0+4,y0,x0-w,y0-h);ctx.closePath();}
      ctx.fillStyle=F.rgba(H.color(o,'lens',C.blue),0.5);K.scope(ctx,{...O.mark,id:"lens"},() => (ctx.fill()));ctx.strokeStyle=C.blueLt;ctx.lineWidth=2;K.scope(ctx,{...O.mark,id:"lens"},() => (ctx.stroke()));
      for(const x of [-Math.abs(s.f),Math.abs(s.f)]){ K.scope(ctx,{...O.region,id:"particle-" + x},() => {H.dot(ctx,(P(x,0))[0],(P(x,0))[1],5,C.tealLt);K.scope(ctx,{...O.label,id:"F"},() => (H.content(ctx,'F',P(x,0)[0],y0+46,o,{align:'center'})));}); }
      const object=P(-s.distance,s.height),lens=P(0,s.height);
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,P(-s.distance,0),object,C.tealLt,K.progress(pr(o.p || bd(o.p)),{spread:.45}))));
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,object,lens,C.amber,K.progress(pr(o.p || bd(o.p)),{i:1,n:4,spread:.45}))));
      // Two paraxial rays: parallel -> focal direction; central -> undeviated.
      // Stop both outgoing rays before leaving the vertical drawing band.
      const parallelLimit=s.f>0?(175/k+s.height)*s.f/s.height:(175/k-s.height)*Math.abs(s.f)/s.height;
      const centralLimit=175/k*s.distance/s.height;
      const endX=Math.max(0.01,Math.min(xmax,parallelLimit,centralLimit));
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,lens,P(endX,s.height-endX*s.height/s.f),C.amber,K.progress(pr(o.p || bd(o.p)),{i:2,n:4,spread:.45}))));
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,object,P(endX,-endX*s.height/s.distance),C.coral,K.progress(pr(o.p || bd(o.p)),{i:2,n:4,spread:.45}))));
      if(bounded){
        if(s.di<0){K.scope(ctx,O.line,()=>H.line(ctx,[lens,P(s.di,s.hi)],C.amber,2,[6,7]));K.scope(ctx,O.line,()=>H.line(ctx,[P(0,0),P(s.di,s.hi)],C.coral,2,[6,7]));}
        K.scope(ctx,{...O.route,id:'image'},() => (H.arrow(ctx,P(s.di,0),P(s.di,s.hi),H.color(o,'image',C.blueLt),K.progress(pr(o.p || bd(o.p)),{i:3,n:4,spread:.45}),5,s.di<0?[6,6]:undefined)));
      }
    });
    // Follow the two principal rays in turn. Their arrivals at the same
    // inverted image point explain the image; every original ray stays drawn.
    if(bounded&&s.di>0){
      const object=P(-s.distance,s.height),lens=P(0,s.height),image=P(s.di,s.hi);
      // not yet in EXPLAIN.kit: an inverse text mask keeps the existing F
      // label readable where either outgoing ray passes behind it. No label moves.
      ctx.save();ctx.beginPath();ctx.rect(0,0,1280,720);
      ctx.rect(P(Math.abs(s.f),0)[0]-19,y0+6,38,49);ctx.clip('evenodd');
      EX.motion.mover(ctx,clock,{start:1.2,end:4.1,path:[object,lens],ease:'linear'});
      EX.motion.arrival(ctx,F.seg(clock,4.1,4.5),{x:lens[0],y:lens[1],r:22});
      EX.motion.mover(ctx,clock,{start:4.5,end:7.1,path:[lens,image],ease:'linear'});
      EX.motion.arrival(ctx,F.seg(clock,7.1,7.7),{x:image[0],y:image[1],r:24});
      EX.motion.mover(ctx,clock,{start:8.2,end:11.3,path:[object,P(0,0)],ease:'linear'});
      EX.motion.arrival(ctx,F.seg(clock,11.3,11.7),{x:x0,y:y0,r:22});
      EX.motion.mover(ctx,clock,{start:11.7,end:13.8,path:[P(0,0),image],ease:'linear'});
      EX.motion.arrival(ctx,F.seg(clock,13.8,14.5),{x:image[0],y:image[1],r:24});
      ctx.restore();
    }
    K.scope(ctx,{...O.label,id:"object"},() => (H.text(ctx,'object',P(-s.distance,0)[0],590,o,{align:'center',color:C.tealLt})));
    if(bounded)K.scope(ctx,O.annotation,() => (H.call(ctx,o,`${s.kind} image`,...P(s.di,s.hi),850,590,{color:C.blueLt,name:'image'})));
    else K.scope(ctx,O.text,() => (H.text(ctx,s.kind==='infinity'?'Image at infinity':'Image beyond view',850,590,o,{color:C.blueLt})));
    K.scope(ctx,O.text,() => (H.text(ctx,`f = ${H.fmt(s.f)}`,70,165,o)));K.scope(ctx,O.text,() => (H.text(ctx,`dₒ = ${H.fmt(s.distance)}`,380,165,o)));
    K.scope(ctx,O.text,() => (H.text(ctx,`dᵢ = ${s.di===null?'∞':H.fmt(s.di,2)}`,690,165,o)));K.scope(ctx,O.text,() => (H.text(ctx,`m = ${s.m===null?'—':H.fmt(s.m,2)}`,1000,165,o)));
    K.scope(ctx,{...O.label,id:"note"},() => (H.note(ctx,s.kind==='virtual'?'Dashed rays: backward extensions • virtual image is upright.':'Paraxial rays • lens thickness and aberrations omitted.',o)));
  });}
  K.register('lenses',{draw,solve});
})();
