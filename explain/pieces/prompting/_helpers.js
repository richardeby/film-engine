/* Prompting pack helpers: EXPLAIN.promptingKit. Requires FLAT, film and parts.
   Design coordinates: 1280x720. No ground, model calls, images or external data.
   Common options: {p:1,t:0,alpha:1,labels:true,highlight:id|[ids]|{id:amount},
     parts,only,except}; V={ox:0,oy:0,s:1}. Text is >=36 design px.
   Every semantic scope resolves progress/highlight locally. Parent geometry
   never early-returns or fades child paint, allowing independent child builds.
   Helpers do not mutate caller data. All clocks are explicit and deterministic. */
(function () {
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,P=E.parts,C=F.C,H={};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num=(v,d=0)=>typeof v==='number'&&Number.isFinite(v)?v:d;
  H.unit=(v,d=0)=>F.clamp(H.num(v,d));
  H.choice=(v,allowed,d)=>allowed.includes(v)?v:d;
  H.state=o=>Object.assign({},o&&typeof o==='object'?o:{},{p:H.unit(o&&o.p,1),t:H.num(o&&o.t),alpha:H.unit(o&&o.alpha,1),labels: o && Array.isArray(o.labels) ? o.labels : !o || o.labels !== false});
  H.hot=(o,id)=>typeof o.highlight==='string'?+(o.highlight===id):Array.isArray(o.highlight)?+o.highlight.includes(id):H.unit(o.highlight&&o.highlight[id]);
  H.draw=(ctx,V,options,fn)=>{
    const o=H.state(options);V=V||{};ctx.save();
    try{ctx.translate(H.num(V.ox),H.num(V.oy));const s=Math.max(.001,H.num(V.s,1));ctx.scale(s,s);
      ctx.globalAlpha*=o.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(o);
    }finally{ctx.restore();}
  };
  H.part=(ctx,o,id,kind,p,fn)=>P.part(ctx,id,kind,()=>fn(H.unit(P.progress(p),1),H.unit(P.hot(null,H.hot(o,id)))));
  H.ink=(ctx,p,fn)=>{ctx.save();try{ctx.globalAlpha*=F.ease.out(p);fn();}finally{ctx.restore();}};
  H.box=(ctx,x,y,w,h,p,fill=C.navy,edge=C.dusk)=>H.ink(ctx,p,()=>{
    ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fillStyle=fill;ctx.fill();
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=2;ctx.stroke();}
  });
  H.line=(ctx,pts,p=1,color=C.blueLt,width=3,dash=[])=>H.ink(ctx,p,()=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();
  });
  H.dot=(ctx,x,y,r,p=1,color=C.tealLt)=>H.ink(ctx,p,()=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();});
  H.poly=(ctx,pts,p,color)=>H.ink(ctx,p,()=>{ctx.fillStyle=color;ctx.beginPath();F.line(ctx,pts);ctx.closePath();ctx.fill();});
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text=(ctx,o,id,text,x,y,p=1,size=36,color=C.text,align='left')=>{
    H.part(ctx,o,id,'label',p,(q,h)=>H.ink(ctx,q,()=>F.text(ctx,text,x,y,{size:Math.max(36,size),color:h?F.mixHex(color,C.coral,h):color,align})));
  };
  H.heading=(ctx,o,title,sub)=>{
    H.annotation(ctx,o,'title',title,60,76,o.p,48);
    H.annotation(ctx,o,'subtitle',sub,60,126,o.p,36,C.textDim);
  };
  H.note=(ctx,o,text)=>H.annotation(ctx,o,'note',text,60,680,o.p,36,C.textDim);
  H.edge=(ctx,o,id,pts,p,color=C.amber)=>H.part(ctx,o,id,'edge',p,(q,h)=>{
    H.ink(ctx,q,()=>F.arrow(ctx,pts,q,{color:h?C.coral:color,width:4,head:10,smooth:false}));
  });
  H.card=(ctx,o,id,x,y,w,h,p,title,lines,fn)=>H.part(ctx,o,id,'card',p,(q,hot)=>{
    H.box(ctx,x,y,w,h,q,C.navy,hot?F.mixHex(C.tealLt,C.coral,hot):C.dusk);
    (H.text(ctx,o,'heading',title,x+22,y+48,q,38,hot?C.coral:C.tealLt));
    lines.forEach((line,i)=>(id==='avoid-list'&&i===1?H.annotation:H.text)(ctx,o,'line-'+(i+1),line,x+22,y+96+i*44,q));
    if(fn)fn(q,hot);
  });
  // Original symbolic courier. Height 170*s from cap to boots; y is feet.
  // Identity cues are the cap, teal coat and coral scarf, not a likeness.
  H.person=(ctx,o,id,x,y,s,p,pose=0)=>H.part(ctx,o,id,'group',p,(q)=>{
    H.part(ctx,o,'legs','region',q,(r,h)=>{
      H.line(ctx,[[x-15*s,y-65*s],[x-18*s,y]],r,h?C.coral:C.blueLt,14*s);
      H.line(ctx,[[x+15*s,y-65*s],[x+18*s,y]],r,h?C.coral:C.blueLt,14*s);
    });
    H.part(ctx,o,'coat','region',q,(r,h)=>H.box(ctx,x-33*s,y-118*s,66*s,64*s,r,h?C.coral:C.teal,null));
    H.part(ctx,o,'arms','region',q,(r,h)=>{
      H.line(ctx,[[x-31*s,y-103*s],[x-48*s,y-64*s]],r,h?C.coral:C.tealLt,12*s);
      H.line(ctx,[[x+31*s,y-103*s],[x+(48+pose*15)*s,y-(64+pose*60)*s]],r,h?C.coral:C.tealLt,12*s);
    });
    H.part(ctx,o,'head','region',q,(r,h)=>{
      H.dot(ctx,x,y-139*s,23*s,r,h?C.coral:C.amberCore);
      H.part(ctx,o,'cap','region',r,(a,b)=>{H.box(ctx,x-26*s,y-170*s,52*s,18*s,a,b?C.coral:C.blue,null);H.line(ctx,[[x-27*s,y-152*s],[x+33*s,y-152*s]],a,b?C.coral:C.blue,7*s);});
      H.part(ctx,o,'face','mark',r,(a,b)=>{H.dot(ctx,x-8*s,y-137*s,2*s,a,b?C.coral:C.ink);H.dot(ctx,x+8*s,y-137*s,2*s,a,b?C.coral:C.ink);});
    });
    H.part(ctx,o,'scarf','region',q,(r,h)=>{H.line(ctx,[[x-24*s,y-116*s],[x+23*s,y-116*s],[x+17*s,y-87*s]],r,h?C.amber:C.coral,9*s);});
  });
  H.sun=(ctx,o,id,x,y,p)=>H.part(ctx,o,id,'mark',p,(q,h)=>H.dot(ctx,x,y,25,q,h?C.coral:C.amber));
  H.camera=(ctx,o,id,x,y,p,angle=0)=>H.part(ctx,o,id,'group',p,(q,h)=>{
    // Optical centre at (x,y); angle rotates body and lens together.
    ctx.save();try{ctx.translate(x,y);ctx.rotate(angle);
      H.part(ctx,o,'body','region',q,(r,b)=>H.box(ctx,-42,-25,59,50,r,b?C.coral:C.blue,h?C.coral:C.blueLt));
      H.part(ctx,o,'lens','region',q,(r,b)=>H.poly(ctx,[[17,-12],[42,-25],[42,25],[17,12]],r,b?C.coral:C.tealLt));
    }finally{ctx.restore();}
  });
  // Approved playback: complete scaffold, a single causal carrier, then a hold.
  // p remains available to the parts API; it is not a whole-picture reveal clock.
  H.clock=o=>16*(Number.isFinite(o.phase)?H.unit(o.phase):F.clamp(o.t/Math.max(14,H.num(o.duration,16))));
  H.ease=(time,start,end)=>F.smooth(F.seg(time,start,end));
  H.beat=(time,start,travel=1.3,grow=.7)=>({start,arrival:start+travel,end:start+travel+.15+grow,
    value:H.ease(time,start+travel+.15,start+travel+.15+grow)});
  // These adapters retain named parts and the pack's clock/envelope only.
  // Route sampling, tokens, measured pills, trails and emphasis belong to motion.
  H.arrival=(ctx,o,id,box,time,arrival)=>H.part(ctx,o,id,'mark',1,()=>{
    E.motion.arrival(ctx,F.seg(time,arrival,arrival+.3),box);
  });
  H.carrier=(ctx,o,id,points,time,start,end,label)=>H.part(ctx,o,id,'mark',1,(q,hot)=>{
    const scale=16/Math.max(14,H.num(o.duration,16));
    E.motion.mover(ctx,time,{start,end:end+.15,label:label||undefined,
      color:hot?C.coral:C.amber,trail:.25*scale,
      sample:t=>({point:E.motion.moverPoint(points,H.ease(t,start,end)),
        alpha:q*H.ease(time,start,start+.15)*(1-H.ease(time,end,end+.15))})});
  });
  // Quiet rails preserve selectable edge IDs without drawing more arrowheads.
  H.rail=(ctx,o,id,points)=>H.part(ctx,o,id,'edge',1,(q,h)=>H.line(ctx,points,q,h?C.coral:C.dusk,2));
  H.register=(name,draw,extra={})=>{const api=Object.assign({draw},extra);P.attach(api,name);E[name]=api;E.pieces[name]=api;};
  E.promptingKit=H;
})();
