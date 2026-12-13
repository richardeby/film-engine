/* Prompting pack helpers: EXPLAIN.promptingKit. Requires FLAT, film and parts.
   Design coordinates: 1280x720. No ground, model calls, images or external data.
   Common options: {p:1,t:0,alpha:1,labels:true,highlight:id|[ids]|{id:amount},
     parts,only,except}; V={ox:0,oy:0,s:1}. Text is >=36 design px.
   Every semantic scope resolves progress/highlight locally. Parent geometry
   never early-returns or fades child paint, allowing independent child builds.
   Helpers do not mutate caller data. All clocks are explicit and deterministic. */
(function () {
  'use strict';
    const F=window.FLAT,E=window.EXPLAIN,K=E.kit,P=E.parts,C=F.C,H={};
  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: annotationEnabled selects descendants; choice validates content.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

  H.choice =(v,allowed,d)=>allowed.includes(v)?v:d;

  // not in EXPLAIN.kit: part/text resolve p/h inside ownership; annotation/heading/note/card retain authored layout.
  // box/line/dot/poly preserve legacy paint order; edge uses FLAT arrow geometry.
  H.part =(ctx,o,id,kind,p,fn)=>K.scope(ctx,{id,kind},()=>fn(K.number(P.progress(p),{fallback:1,min:0,max:1}),K.number(P.hot(null,K.hot(o.highlight,{id})),{min:0,max:1})));

  H.box =(ctx,x,y,w,h,p,fill=C.navy,edge=C.dusk)=>K.paint(ctx,{p,skipZero:false},()=>{
    K.box(ctx,{x,y,w,h,fill,stroke:edge||null,isolate:false});
  });
  H.line =(ctx,pts,p=1,color=C.blueLt,width=3,dash=[])=>K.paint(ctx,{p,skipZero:false},()=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();
  });
  H.dot =(ctx,x,y,r,p=1,color=C.tealLt)=>K.paint(ctx,{p,skipZero:false},()=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();});
  H.poly =(ctx,pts,p,color)=>K.paint(ctx,{p,skipZero:false},()=>{ctx.fillStyle=color;ctx.beginPath();F.line(ctx,pts);ctx.closePath();ctx.fill();});
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text =(ctx,o,id,text,x,y,p=1,size=36,color=C.text,align='left')=>{
    H.part(ctx,o,id,'label',p,(q,h)=>K.paint(ctx,{p:q,skipZero:false},()=>K.text(ctx,{text,x,y,enter:'none',size:Math.max(36,size),color:h?F.mixHex(color,C.coral,h):color,align})));
  };
  H.heading =(ctx,o,title,sub)=>{
    H.annotation(ctx,o,'title',title,60,76,o.p,48);
    H.annotation(ctx,o,'subtitle',sub,60,126,o.p,36,C.textDim);
  };
  H.note =(ctx,o,text)=>H.annotation(ctx,o,'note',text,60,680,o.p,36,C.textDim);
  H.edge =(ctx,o,id,pts,p,color=C.amber)=>H.part(ctx,o,id,'edge',p,(q,h)=>{
    K.paint(ctx,{p:q,skipZero:false},()=>F.arrow(ctx,pts,q,{color:h?C.coral:color,width:4,head:10,smooth:false}));
  });
  H.card =(ctx,o,id,x,y,w,h,p,title,lines,fn)=>H.part(ctx,o,id,'card',p,(q,hot)=>{
    H.box(ctx,x,y,w,h,q,C.navy,hot?F.mixHex(C.tealLt,C.coral,hot):C.dusk);
    (H.text(ctx,o,'heading',title,x+22,y+48,q,38,hot?C.coral:C.tealLt));
    lines.forEach((line,i)=>(id==='avoid-list'&&i===1?H.annotation:H.text)(ctx,o,'line-'+(i+1),line,x+22,y+96+i*44,q));
    if(fn)fn(q,hot);
  });
  // Original symbolic courier. Height 170*s from cap to boots; y is feet.
  // Identity cues are the cap, teal coat and coral scarf, not a likeness.
  // not in EXPLAIN.kit: person/sun/camera are authored illustrations.
  H.person =(ctx,o,id,x,y,s,p,pose=0)=>H.part(ctx,o,id,'group',p,(q)=>{
    H.part(ctx,o,'legs','region',q,(r,h)=>{
      for(const side of [-1,1])H.line(ctx,[[x+side*15*s,y-65*s],[x+side*18*s,y]],r,h?C.coral:C.blueLt,14*s);
    });
    H.part(ctx,o,'coat','region',q,(r,h)=>H.box(ctx,x-33*s,y-118*s,66*s,64*s,r,h?C.coral:C.teal,null));
    H.part(ctx,o,'arms','region',q,(r,h)=>{
      H.line(ctx,[[x-31*s,y-103*s],[x-48*s,y-64*s]],r,h?C.coral:C.tealLt,12*s);
      H.line(ctx,[[x+31*s,y-103*s],[x+(48+pose*15)*s,y-(64+pose*60)*s]],r,h?C.coral:C.tealLt,12*s);
    });
    H.part(ctx,o,'head','region',q,(r,h)=>{
      H.dot(ctx,x,y-139*s,23*s,r,h?C.coral:C.amberCore);
      H.part(ctx,o,'cap','region',r,(a,b)=>{H.box(ctx,x-26*s,y-170*s,52*s,18*s,a,b?C.coral:C.blue,null);H.line(ctx,[[x-27*s,y-152*s],[x+33*s,y-152*s]],a,b?C.coral:C.blue,7*s);});
      H.part(ctx,o,'face','mark',r,(a,b)=>{for(const dx of [-8,8])H.dot(ctx,x+dx*s,y-137*s,2*s,a,b?C.coral:C.ink);});
    });
    H.part(ctx,o,'scarf','region',q,(r,h)=>{H.line(ctx,[[x-24*s,y-116*s],[x+23*s,y-116*s],[x+17*s,y-87*s]],r,h?C.amber:C.coral,9*s);});
  });
  H.sun =(ctx,o,id,x,y,p)=>H.part(ctx,o,id,'mark',p,(q,h)=>H.dot(ctx,x,y,25,q,h?C.coral:C.amber));
  H.camera =(ctx,o,id,x,y,p,angle=0)=>H.part(ctx,o,id,'group',p,(q,h)=>{
    // Optical centre at (x,y); angle rotates body and lens together.
    ctx.save();try{ctx.translate(x,y);ctx.rotate(angle);
      H.part(ctx,o,'body','region',q,(r,b)=>H.box(ctx,-42,-25,59,50,r,b?C.coral:C.blue,h?C.coral:C.blueLt));
      H.part(ctx,o,'lens','region',q,(r,b)=>H.poly(ctx,[[17,-12],[42,-25],[42,25],[17,12]],r,b?C.coral:C.tealLt));
    }finally{ctx.restore();}
  });
  // Approved playback: complete scaffold, a single causal carrier, then a hold.
  // p remains available to the parts API; it is not a whole-picture reveal clock.
  
  // not in EXPLAIN.kit: ease/beat/arrival/carrier/rail retain event timing and ownership.
  H.ease =(time,start,end)=>F.smooth(F.seg(time,start,end));
  H.beat =(time,start,travel=1.3,grow=.7)=>({start,arrival:start+travel,end:start+travel+.15+grow,
    value:H.ease(time,start+travel+.15,start+travel+.15+grow)});
  // These adapters retain named parts and the pack's clock/envelope only.
  // Route sampling, tokens, measured pills, trails and emphasis belong to motion.
  H.arrival =(ctx,o,id,box,time,arrival)=>H.part(ctx,o,id,'mark',1,()=>{
    E.motion.arrival(ctx,F.seg(time,arrival,arrival+.3),box);
  });
  H.carrier =(ctx,o,id,points,time,start,end,label)=>H.part(ctx,o,id,'mark',1,(q,hot)=>{
    const scale=16/Math.max(14,K.number(o.duration,{fallback:16}));
    E.motion.mover(ctx,time,{start,end:end+.15,label:label||undefined,
      color:hot?C.coral:C.amber,trail:.25*scale,
      sample:t=>({point:E.motion.moverPoint(points,H.ease(t,start,end)),
        alpha:q*H.ease(time,start,start+.15)*(1-H.ease(time,end,end+.15))})});
  });
  // Quiet rails preserve selectable edge IDs without drawing more arrowheads.
  H.rail =(ctx,o,id,points)=>H.part(ctx,o,id,'edge',1,(q,h)=>H.line(ctx,points,q,h?C.coral:C.dusk,2));
  
  // not in EXPLAIN.kit: draw sets the authored clock; alternate modes retain builds.
  H.draw=(ctx,V,options,fn,playback=true)=>{
    const o=K.state(options);
    const time=16*K.number(o.phase,{min:0,max:1,
      fallback:o.t/Math.max(14,K.number(o.duration,{fallback:16}))});
    if(playback)o.p=1;
    K.view(ctx,{view:V,alpha:o.alpha},()=>fn(o,time));
  };
  E.promptingKit=H;
})();
