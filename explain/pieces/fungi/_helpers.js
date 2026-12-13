/* Fungi pack helpers: EXPLAIN.fungiKit. Requires FLAT, film.js and parts.js.
   Identity V={ox:0,oy:0,s:1}; design frame 1280x720. No other pack dependencies.
   All public pieces: draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight:null,...}).
   highlight is an exact part id, an array of ids, or {id:0..1}. Labels use 36px
   design units minimum. Every paint is enclosed by an authored semantic part.
   Parent scopes never gate child traversal: independent child builds work at p=0.
   Timed marks are explanatory cues, never measured rates. No mutable frame state. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, P=EX.parts, C=F.C, H={},K=EX.kit;
  H.options=o=>Object.assign({},o||{},{p:K.unit(o&&o.p,1),t:K.num(o&&o.t),alpha:K.unit(o&&o.alpha,1),labels:!o||o.labels!==false});
  H.draw=(ctx,V,options,fn)=>{
    const o=H.options(options),v=V||{},s=K.num(v.s,1); if(s<=0)return;
    ctx.save();try{ctx.translate(K.num(v.ox),K.num(v.oy));ctx.scale(s,s);ctx.globalAlpha*=o.alpha;
      ctx.lineCap='round';ctx.lineJoin='round';fn(o);
    }finally{ctx.restore();}
  };
  H.part=(ctx,o,id,kind,fn)=>P.part(ctx,id,kind,()=>fn(Object.assign({},o,{p:K.unit(P.progress(o.p),1)})));
  H.hot=(o,id)=>{
    const matches=key=>id===key||id.startsWith(key+'/'),h=o.highlight;
    const value=typeof h==='string'?+matches(h):Array.isArray(h)?+h.some(matches):h&&typeof h==='object'?Math.max(0,...Object.keys(h).filter(matches).map(k=>K.unit(h[k],0))):0;
    return P.hot(id,value);
  };
  H.color=(o,id,color)=>F.mixHex(color,C.coral,K.unit(H.hot(o,id),0)*.85);
  H.paint=(ctx,o,fn)=>{const q=K.unit(P.progress(o.p),0);if(!q)return;ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn(q);}finally{ctx.restore();}};
  H.oval=(ctx,o,x,y,rx,ry,fill,stroke)=>H.paint(ctx,o,()=>{
    ctx.beginPath();ctx.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,F.TAU);
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  });
  H.box=(ctx,o,x,y,w,h,fill,stroke,r=18)=>H.paint(ctx,o,()=>{
    ctx.beginPath();F.rrect(ctx,x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  });
  H.shape=(ctx,o,points,fill,stroke)=>H.paint(ctx,o,()=>{
    ctx.beginPath();F.spline(ctx,points,true);if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  });
  H.line=(ctx,o,points,color=C.tealLt,width=5)=>H.paint(ctx,o,q=>{
    const pts=F.sub(F.poly(points),0,q);if(pts.length<2)return;
    ctx.beginPath();F.line(ctx,pts);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  });
  H.text=(ctx,o,id,text,x,y,extra={})=>H.part(ctx,o,id,'label',a=>{
    if(a.labels)H.paint(ctx,a,()=>F.text(ctx,text,x,y,Object.assign({size:36,color:C.text},extra)));
  });
  H.title=(ctx,o,title,sub)=>H.part(ctx,o,'title','title',a=>{
    H.text(ctx,a,'heading',title,48,66,{size:46});
    if(sub)H.text(ctx,a,'subtitle',sub,48,116,{color:C.textDim});
  });
  H.note=(ctx,o,line1,line2)=>H.part(ctx,o,'qualification','legend',a=>{
    H.text(ctx,a,'line-1',line1,48,line2?645:685,{color:C.textDim});
    if(line2)H.text(ctx,a,'line-2',line2,48,691,{color:C.textDim});
  });
  // Explicit leader routes avoid a spline overshooting into neighbouring text.
  H.call=(ctx,o,id,text,x,y,lx,ly,side='right')=>H.part(ctx,o,id,'label',a=>{
    if(!a.labels)return;
    ctx.save();ctx.font=F.font(36);const width=ctx.measureText(text).width;ctx.restore();
    const left=side==='left'?lx-width:lx,right=left+width;
    const color=H.color(a,id,C.tealLt),end=x>(left+right)/2?right+12:left-12;
    H.line(ctx,a,[[x,y],[end,y],[end,ly+14]],color,2.5);
    H.line(ctx,a,[[left-6,ly+14],[right+6,ly+14]],color,2.5);
    H.oval(ctx,a,x,y,5,5,color);
    H.paint(ctx,a,()=>F.text(ctx,text,lx,ly,{size:36,align:side==='left'?'right':'left'}));
  });
  H.linkText=(ctx,o,parent,text,x,y,extra={})=>P.link(ctx,'caption','label',parent,()=>H.text(ctx,o,'text',text,x,y,extra));
  H.linkCall=(ctx,o,parent,text,x,y,lx,ly,side='right')=>P.link(ctx,'caption','label',parent,()=>H.call(ctx,o,'text',text,x,y,lx,ly,side));
  H.flow=(ctx,o,id,pts,label,lx,ly,color=C.amber)=>H.part(ctx,o,id,'edge',a=>{
    const c=H.color(a,id,color);
    // not yet in EXPLAIN.motion/kit: the original four-vertex FLAT arrowhead is not a kit path head style.
    // Keep the complete original arrow and its parked direction dot; only the shared mover travels.
    if(a.mechanism)H.paint(ctx,a,()=>{
      F.arrow(ctx,pts,1,{color:c,width:4,head:10,smooth:false});
      const at=F.at(F.poly(pts),F.mod(16*.13,1));H.oval(ctx,{p:1},at[0],at[1],5,5,c);
    });
    else H.paint(ctx,a,q=>{F.arrow(ctx,pts,q,{color:c,width:4,head:10,smooth:false});
      const at=F.at(F.poly(pts),F.mod(a.t*.13,1)*q);H.oval(ctx,{p:1},at[0],at[1],5,5,c);
    });
    if(label)H.text(ctx,a,'label',label,lx,ly,{align:'center',color:C.text});
  });
  // Branched hyphae: branches touch the parent at authored vertices, no roots.
  H.network=(ctx,o,id,x,y,w,h)=>H.part(ctx,o,id,'region',a=>{
    const trunk=[[x-w/2,y],[x-w/4,y+h*.1],[x,y],[x+w/4,y-h*.1],[x+w/2,y]];
    H.part(ctx,a,'hypha-main','region',b=>H.line(ctx,b,trunk,H.color(b,id+'/hypha-main',C.tealLt),8));
    for(let i=0;i<5;i++)H.part(ctx,a,'hypha-'+i,'region',b=>{
      const bx=trunk[i][0],by=trunk[i][1],sign=i%2?-1:1,pts=[[bx,by],[bx+w*.07,by+sign*h*.28],[bx+w*.03,by+sign*h*.48]];
      const col=H.color(b,id+'/hypha-'+i,C.tealLt);H.line(ctx,b,pts,col,6);
      H.line(ctx,b,[pts[1],[pts[1][0]+w*.10,pts[1][1]+sign*h*.12]],col,4);
    });
  });
  // A symbolic gilled fruiting body. y is the cap underside, not ground level.
  H.mushroom=(ctx,o,id,x,y,s=1,extra={})=>H.part(ctx,o,id,'group',a=>{
    const pt=points=>points.map(v=>[x+v[0]*s,y+v[1]*s]);
    H.part(ctx,a,'stipe','region',b=>{
      H.shape(ctx,b,pt([[-20,8],[20,8],[24,158],[34,190],[-32,190],[-24,154]]),H.color(b,id+'/stipe',C.blueLt));
      if(extra.calls)H.call(ctx,b,'label','Stipe (stalk)',x+20*s,y+145*s,1040,465,'left');
    });
    if(extra.volva)H.part(ctx,a,'volva','region',b=>{
      H.shape(ctx,b,pt([[-46,164],[-31,207],[0,216],[34,204],[47,164],[17,184],[-15,182]]),H.color(b,id+'/volva',C.tealLt),C.tealDk);
      if(extra.calls)H.call(ctx,b,'label','Volva',x-29*s,y+198*s,80,562);
    });
    H.part(ctx,a,'gills','region',b=>{
      H.oval(ctx,b,x,y+10*s,174*s,28*s,H.color(b,id+'/gills',C.tealDk),C.tealLt);
      for(let i=-7;i<=7;i++)H.line(ctx,b,pt([[i*20,2],[i*22,26-Math.abs(i)*1.4]]),C.tealLt,2);
      if(extra.calls)H.call(ctx,b,'label','Gills',x+110*s,y+22*s,1040,340,'left');
    });
    H.part(ctx,a,'cap','region',b=>{
      const contour=pt([[-178,0],[-138,-57],[-65,-105],[0,-118],[72,-101],[146,-52],[178,0],[88,9],[0,3],[-90,9]]);
      P.outline(ctx,F.sample(contour,true,12));
      H.shape(ctx,b,contour,H.color(b,id+'/cap',C.teal),C.tealLt);
      if(extra.calls)H.call(ctx,b,'label','Cap',x-98*s,y-68*s,80,225);
    });
    if(extra.ring)H.part(ctx,a,'ring','region',b=>{
      H.shape(ctx,b,pt([[-24,80],[-46,99],[-20,105],[0,100],[28,106],[44,99],[24,80]]),H.color(b,id+'/ring',C.amberCore),C.blueLt);
      if(extra.calls)H.call(ctx,b,'label','Ring',x-32*s,y+96*s,80,412);
    });
  });
  H.tree=(ctx,o,id,x,y,s=1)=>H.part(ctx,o,id,'group',a=>{
    H.part(ctx,a,'roots','region',b=>{
      for(const side of [-1,1]){H.line(ctx,b,[[x,y],[x+side*36*s,y+54*s],[x+side*115*s,y+85*s]],H.color(b,id+'/roots',C.blueLt),9*s);
        H.line(ctx,b,[[x+side*36*s,y+54*s],[x+side*45*s,y+104*s]],C.blueLt,5*s);}
    });
    H.part(ctx,a,'trunk','region',b=>H.line(ctx,b,[[x,y],[x,y-115*s]],H.color(b,id+'/trunk',C.blueLt),19*s));
    H.part(ctx,a,'canopy','region',b=>H.shape(ctx,b,[[x-88*s,y-80*s],[x-80*s,y-150*s],[x,y-200*s],[x+88*s,y-140*s],[x+90*s,y-80*s],[x,y-65*s]],H.color(b,id+'/canopy',C.teal),C.tealLt));
  });
  if(EX.fungiKit)throw Error('fungiKit already registered');
  EX.fungiKit=H;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.text(...args);
  };
})();
