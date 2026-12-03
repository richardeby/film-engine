/* EXPLAIN.comedyKit: private adapters for the existing FLAT/parts kit.
   Requires FLAT, film.js and parts.js. No other pack dependencies.
   1280x720 local design pixels; V={ox:0,oy:0,s:1}. No background or I/O.
   Every semantic scope resolves its own progress/highlight. Parent build fades
   are never applied around children, so a child can build at whole-piece p=0.
   All motion is a deterministic reading cue, not measured scientific data. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, P=EX.parts, C=F.C, H={};
  H.num=(v,f)=>Number.isFinite(v)?v:f;
  H.unit=(v,f=0)=>F.clamp(H.num(v,f));
  H.options=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
  H.state=o=>{o=H.options(o);return Object.assign({},o,{p:H.unit(o.p,1),t:H.num(o.t,0),alpha:H.unit(o.alpha,1),labels:o.labels!==false});};
  H.run=(ctx,V,o,draw)=>{
    const s=H.state(o); V=H.options(V);
    ctx.save();
    try {
      ctx.translate(H.num(V.ox,0),H.num(V.oy,0));
      const scale=Math.max(.001,H.num(V.s,1)); ctx.scale(scale,scale);
      ctx.globalAlpha*=s.alpha;ctx.lineCap='round';ctx.lineJoin='round';draw(s);
    } finally {ctx.restore();}
  };
  H.selected=(h,id)=>typeof h==='string'?+(h===id):Array.isArray(h)?+h.includes(id):h&&typeof h==='object'?H.unit(h[id]):0;
  H.part=(ctx,s,id,kind,draw)=>P.part(ctx,id,kind,()=>{
    const path=s._path?s._path+'/'+id:id;
    const p=P.progress(s.p),hot=P.hot(id,Math.max(s._hot||0,H.selected(s.highlight,path),H.selected(s.highlight,id)));
    draw(Object.assign({},s,{p,_hot:hot,_path:path}));
  });
  H.color=(s,base=C.teal)=>F.mixHex(base,C.coral,s._hot||0);
  H.paint=(ctx,s,draw)=>{
    if(s.p<=0)return;
    ctx.save();try{ctx.globalAlpha*=F.ease.out(s.p);draw();}finally{ctx.restore();}
  };
  H.box=(ctx,s,x,y,w,h,base=C.teal)=>H.paint(ctx,s,()=>{
    ctx.fillStyle=F.rgba(H.color(s,base),.16);ctx.strokeStyle=F.rgba(H.color(s,base),.85);ctx.lineWidth=2;
    ctx.beginPath();F.rrect(ctx,x,y,w,h,20);ctx.fill();ctx.stroke();
  });
  H.text=(ctx,s,id,text,x,y,o={})=>H.part(ctx,s,id,o.kind||'label',a=>{
    
    const style=Object.assign({size:36,weight:500,shadow:false,color:C.text},o);
    style.color=H.color(a,style.color);
    String(text).split('\n').forEach((line,i)=>F.label(ctx,line,x,y+i*(o.step||44),a.p,style));
  });
  H.heading=(ctx,s,title,note)=>{ if (s.labels === false) return ; 
    H.text(ctx,s,'title',title,56,72,{size:48,weight:600,kind:'title'});
    H.text(ctx,s,'note',note,56,676,{color:C.textDim,weight:400});
  };
  H.line=(ctx,s,id,points,base=C.blueLt,width=4,dash)=>H.part(ctx,s,id,'edge',a=>H.paint(ctx,a,()=>{
    ctx.strokeStyle=H.color(a,base);ctx.lineWidth=width;if(dash)ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,F.sub(F.poly(points),0,F.ease.out(a.p)));ctx.stroke();
  }));
  H.arrow=(ctx,s,id,points,base=C.tealLt,dash)=>H.part(ctx,s,id,'edge',a=>
    F.arrow(ctx,points,F.ease.out(a.p),{color:H.color(a,base),width:4,head:11,smooth:false,dash}));
  H.dot=(ctx,s,id,x,y,r,base=C.teal)=>H.part(ctx,s,id,'mark',a=>H.paint(ctx,a,()=>{
    ctx.fillStyle=H.color(a,base);ctx.beginPath();ctx.arc(x,y,r*F.ease.out(a.p),0,F.TAU);ctx.fill();
  }));
  H.token=(ctx,s,id,x,y,kind='circle',r=34,base=C.teal)=>H.part(ctx,s,id,'mark',a=>H.paint(ctx,a,()=>{
    ctx.fillStyle=H.color(a,base);ctx.beginPath();
    if(kind==='triangle'){ctx.moveTo(x,y-r);ctx.lineTo(x+r,y+r);ctx.lineTo(x-r,y+r);ctx.closePath();}
    else if(kind==='square')F.rrect(ctx,x-r,y-r,r*2,r*2,8);
    else ctx.arc(x,y,r,0,F.TAU);
    ctx.fill();
  }));
  H.person=(ctx,s,id,x,y,base=C.teal,laugh=false)=>H.part(ctx,s,id,'group',a=>{
    const bob=laugh?2*Math.sin(a.t*5):0;
    H.dot(ctx,a,'head',x,y-38+bob,25,base);
    H.part(ctx,a,'body','region',b=>H.paint(ctx,b,()=>{
      ctx.fillStyle=H.color(b,base);ctx.beginPath();F.rrect(ctx,x-34,y-3+bob,68,67,24);ctx.fill();
    }));
    H.part(ctx,a,'mouth','mark',b=>H.paint(ctx,b,()=>{
      ctx.fillStyle=C.ink;ctx.beginPath();
      ctx.ellipse(x,y-30+bob,10,laugh?6+2*Math.sin(b.t*5):3,0,0,F.TAU);ctx.fill();
    }));
    if(laugh)H.part(ctx,a,'laugh-marks','mark',b=>H.paint(ctx,b,()=>{
      ctx.strokeStyle=H.color(b,C.amber);ctx.lineWidth=4;
      for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(x+side*38,y-48);ctx.lineTo(x+side*53,y-56);ctx.stroke();}
    }));
  });
  H.bus=(ctx,s,id,x,y)=>H.part(ctx,s,id,'group',a=>{
    H.part(ctx,a,'body','region',b=>H.paint(ctx,b,()=>{
      ctx.fillStyle=H.color(b,C.teal);ctx.beginPath();F.rrect(ctx,x-62,y-30,124,65,13);ctx.fill();
      ctx.fillStyle=C.navy;ctx.fillRect(x-47,y-19,26,23);ctx.fillRect(x-11,y-19,26,23);ctx.fillRect(x+25,y-19,24,23);
    }));
    H.dot(ctx,a,'wheel-left',x-38,y+35,12,C.blueLt);H.dot(ctx,a,'wheel-right',x+38,y+35,12,C.blueLt);
  });
  H.marker=(ctx,s,id,points,u)=>H.part(ctx,s,id,'mark',a=>{
    const pt=F.at(F.poly(points),H.unit(u));
    H.paint(ctx,a,()=>{ctx.fillStyle=H.color(a,C.amber);ctx.beginPath();ctx.arc(pt[0],pt[1],9,0,F.TAU);ctx.fill();});
  });
  H.register=(name,draw,extra={})=>{
    if(!/^comedy[A-Z]/.test(name)||EX[name])throw Error('comedy: invalid or duplicate export '+name);
    const api=Object.assign({draw},extra);P.attach(api,name,2);EX[name]=api;EX.pieces[name]=api;
  };
  EX.comedyKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
