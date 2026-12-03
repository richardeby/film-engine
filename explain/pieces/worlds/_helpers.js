/* EXPLAIN.worldsKit: pack-local drawing and procedural geometry helpers.
   Requires FLAT, film.js and parts.js. All coordinates use a 1280x720 design
   frame, mapped by V={ox,oy,s}. No real map data, I/O, cache or frame history.
   Common options: p=1,t=0,alpha=1,labels=true,highlight=id|[ids]|{id:amount}.
   Each scope resolves progress/highlight before painting; parents never gate
   their children. Text is >=36 design px; custom overlong lines ellipsize.
   terrain(seed) is a radial-noise island with a synthetic drainage dome,
   NOT a tectonic/erosion model. See docs/worlds/FACTS-WORLDS.md. */
(function () {
  'use strict';
  const F=window.FLAT, E=window.EXPLAIN, P=E.parts, C=F.C, H={};
  H.num=(v,d=0)=>typeof v==='number'&&Number.isFinite(v)?v:d;
  H.unit=(v,d=0)=>F.clamp(H.num(v,d));
  H.str=(v,d='')=>typeof v==='string'?v:d;
  H.state=o=>Object.assign({},o&&typeof o==='object'?o:{},{p:H.unit(o&&o.p,1),t:H.num(o&&o.t),alpha:H.unit(o&&o.alpha,1),labels:!o||o.labels!==false});
  H.selected=(o,id)=>typeof o.highlight==='string'?+(o.highlight===id):Array.isArray(o.highlight)?+o.highlight.includes(id):H.unit(o.highlight&&o.highlight[id]);
  H.run=(ctx,V,o,fn)=>{const s=H.state(o);V=V||{};ctx.save();try{ctx.translate(H.num(V.ox),H.num(V.oy));const k=Math.max(.001,H.num(V.s,1));ctx.scale(k,k);ctx.globalAlpha*=s.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(s);}finally{ctx.restore();}};
  H.scope=(ctx,o,id,kind,fn,i=0,n=1)=>P.part(ctx,id,kind,()=>{
    const q=F.ease.out(P.progress(F.stagger(o.p,i,n,.35)));
    const hot=H.unit(P.hot(id,H.selected(o,id)));
    fn(q,hot);
  });
  H.paint=(ctx,q,fn)=>{ctx.save();try{ctx.globalAlpha*=q;if(q>0)fn();}finally{ctx.restore();}};
  H.color=(base,hot)=>F.mixHex(base,C.coral,hot);
  H.poly=(ctx,points,fill,stroke,width=2)=>{ctx.beginPath();F.line(ctx,points);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}};
  H.line=(ctx,points,color=C.blueLt,width=3,q=1,dash=[])=>{if(q<=0||points.length<2)return;ctx.save();try{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,F.sub(F.poly(points),0,q));ctx.stroke();}finally{ctx.restore();}};
  H.dot=(ctx,x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,F.TAU);ctx.fill();};
  H.box=(ctx,x,y,w,h,color=C.teal,hot=0)=>{ctx.fillStyle=F.mix(color,C.coral,hot,.18);ctx.strokeStyle=H.color(color,hot);ctx.lineWidth=2;ctx.beginPath();F.rrect(ctx,x,y,w,h,20);ctx.fill();ctx.stroke();};
  H.text=(ctx,o,id,value,x,y,opt={})=>{H.scope(ctx,o,id,'label',(q,hot)=>H.paint(ctx,q,()=>{
    const size=Math.max(36,H.num(opt.size,36)),weight=opt.weight||400,width=H.num(opt.width,1160);
    ctx.font=F.font(size,weight);
    String(value).split('\n').slice(0,opt.lines||5).forEach((raw,j)=>{
      let text=raw;if(ctx.measureText(text).width>width){while(text&&ctx.measureText(text+'…').width>width)text=text.slice(0,-1);text+='…';}
      F.text(ctx,text,x,y+j*(size+10),{size,weight,align:opt.align||'left',color:H.color(opt.color||C.text,hot)});
    });
  }));};
  H.heading=(ctx,o,title,note)=>{ if (o.labels === false) return ; 
    H.scope(ctx,o,'title','title',()=>{
      H.text(ctx,o,'name',title,60,72,{size:48,weight:600});
      H.text(ctx,o,'fiction','FICTIONAL WORLD · Nera',60,122,{color:C.tealLt});
    });
    H.text(ctx,o,'note',note,60,681,{color:C.textDim});
  };
  H.card=(ctx,o,id,x,y,w,h,title,body,color=C.teal,i=0,n=1,contentBody=false)=>H.scope(ctx,o,id,'card',(q,hot)=>{
    H.paint(ctx,q,()=>H.box(ctx,x,y,w,h,color,hot));
    H.text(ctx,o,'heading',title,x+24,y+48,{width:w-48,weight:600,color:H.color(color===C.teal?C.tealLt:C.blueLt,hot)});
    H.text(ctx,o,'body',body,x+24,y+105,{width:w-48});
  },i,n);
  H.edge=(ctx,o,id,points,opt={})=>H.scope(ctx,o,id,'edge',(q,hot)=>{
    H.paint(ctx,q,()=>{
      const color=H.color(opt.color||C.amber,hot);
      if(opt.arrow!==false)F.arrow(ctx,points,q,{color,width:3,head:10,smooth:false,dash:opt.dash});
      else H.line(ctx,points,color,3,q,opt.dash);
      if(opt.motion!==false&&q>0){const d=F.at(F.poly(points),F.mod(o.t*.12+H.num(opt.phase),1)*q);H.dot(ctx,d[0],d[1],6,C.amberCore);}
    });
    if(opt.label)H.text(ctx,o,'label',opt.label,opt.x,opt.y,{width:opt.width||430,align:opt.align||'center',color:opt.color||C.textDim});
  });
  H.register=(name,api)=>{if(!/^worlds[A-Z]/.test(name)||E[name]||E.pieces[name])throw Error('worlds: duplicate/invalid export '+name);P.attach(api,name);E[name]=api;E.pieces[name]=api;};
  H.seed=v=>H.num(v,731)>>>0;
  // Periodic one-dimensional value noise, sampled on an elliptical coastline.
  H.terrain=seed=>{
    seed=H.seed(seed);const random=F.rng(seed),layers=[12,28,64].map(n=>Array.from({length:n},()=>random()*2-1));
    const noise=(a,u)=>{const x=F.mod(u,1)*a.length,j=Math.floor(x),f=F.smooth(x-j);return F.lerp(a[j],a[(j+1)%a.length],f);};
    const radii=Array.from({length:128},(_,i)=>1+.13*noise(layers[0],i/128)+.065*noise(layers[1],i/128)+.025*noise(layers[2],i/128));
    const center=[420,400],rx=300,ry=193;
    const coast=radii.map((r,i)=>[center[0]+rx*r*Math.cos(i*F.TAU/128),center[1]+ry*r*Math.sin(i*F.TAU/128)]);
    // Exact intersection of a radial ray with the corresponding polygon edge.
    const rim=a=>{const u=F.mod(a/F.TAU,1)*128,j=Math.floor(u),v=coast[j],w=coast[(j+1)%128];
      const ax=(v[0]-420)/rx,ay=(v[1]-400)/ry,bx=(w[0]-420)/rx,by=(w[1]-400)/ry,dx=Math.cos(a),dy=Math.sin(a);
      return (ax*by-ay*bx)/(dx*(by-ay)-dy*(bx-ax));};
    const point=(a,u)=>{const r=rim(a)*u;return [420+rx*r*Math.cos(a),400+ry*r*Math.sin(a)];};
    const elevation=pt=>{const x=(pt[0]-420)/rx,y=(pt[1]-400)/ry;return Math.max(0,1-Math.hypot(x,y)/rim(Math.atan2(y,x)));};
    const rivers=[['west',3.05],['east',-.22],['south',1.35]].map(([id,a],index)=>{
      const phase=random()*F.TAU,points=[],heights=[];
      for(let i=0;i<=40;i++){const u=.18+.82*i/40,angle=a+.055*Math.sin(i/40*F.TAU*2+phase)*Math.sin(i/40*Math.PI);const pt=point(angle,u);points.push(pt);heights.push(elevation(pt));}
      return {id,points,heights};
    });
    const mountains=Array.from({length:6},(_,i)=>{const x=420+(random()-.5)*8,y=320+i*32;return {id:'peak-'+(i+1),point:[x,y],height:elevation([x,y])};});
    return {seed,center,coast,rivers,mountains,elevation,point};
  };
  // Sutherland-Hodgman clipping of convex fan triangles to a rectangular band.
  // This precomputes real movable fragments; no canvas clip traps pulled parts.
  H.clipRect=(poly,x0,y0,x1,y1)=>{
    for(const [axis,bound,sign] of [[0,x0,1],[0,x1,-1],[1,y0,1],[1,y1,-1]]){
      const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ia=sign*(a[axis]-bound)>=0,ib=sign*(b[axis]-bound)>=0;
        if(ia)out.push(a);if(ia!==ib){const t=(bound-a[axis])/(b[axis]-a[axis]);out.push([F.lerp(a[0],b[0],t),F.lerp(a[1],b[1],t)]);}}
      poly=out;if(!poly.length)break;
    }return poly;
  };
  H.biomes=(terrain,wind='eastward')=>{
    const east=wind!=='westward',defs=[
      {id:'cool',name:'Cool forest',color:C.blueLt,rect:[40,160,800,294]},
      {id:'wet',name:'Wet forest',color:C.teal,rect:east?[40,294,420,630]:[420,294,800,630]},
      {id:'steppe',name:'Dry steppe',color:C.amber,rect:east?[420,294,800,440]:[40,294,420,440]},
      {id:'scrub',name:'Dry scrub',color:C.tealDk,rect:east?[420,440,800,630]:[40,440,420,630]}
    ];
    return defs.map(d=>Object.assign({},d,{polygons:terrain.coast.map((pt,i)=>H.clipRect([terrain.center,pt,terrain.coast[(i+1)%128]],...d.rect)).filter(p=>p.length>=3)}));
  };
  E.worldsKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
