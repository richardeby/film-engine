/* [markets] EXPLAIN.marketsKit: private-to-pack drawing/model helpers.
   Load after FLAT, film and parts, before markets pieces. No other pack dependency.
   1280x720 local pixels; V={ox:0,oy:0,s:1}. Common o={p:1,t:0,alpha:1,
   labels:true,highlight:[]}; exact part IDs, plus only/except/parts from PARTS.md.
   Progress/highlight resolve INSIDE every scope; groups never gate their children.
   Numbers do not tween. Line entrances reveal straight segments, never splines.
   No background, I/O, real prices, mutable clock, advice or recommendation. */
(function () {
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,P=E.parts,C=F.C,H={};
  H.finite=v=>typeof v==='number'&&Number.isFinite(v);
  H.valid=(v,a,b)=>H.finite(v)&&v>=a&&v<=b;
  H.value=(v,d)=>v===undefined?d:v;
  H.unit=(v,d=1)=>F.clamp(H.finite(v)?v:d);
  H.bad=error=>({ok:false,error});
  H.num=(v,d=2)=>v.toLocaleString('en-US',{maximumFractionDigits:d});
  H.money=(v,d=2)=>(v<0?'-$':'$')+H.num(Math.abs(v),d);
  H.signed=(v,d=2)=>(v>0?'+':v<0?'-':'')+'$'+H.num(Math.abs(v),d);
  H.pct=(v,d=1)=>H.num(v*100,d)+'%';
  H.selected=(h,id)=>h===id||(Array.isArray(h)&&h.includes(id));
  H.state=o=>({p:H.unit(o.p),t:H.finite(o.t)?o.t:0,alpha:H.unit(o.alpha),labels:o.labels!==false,highlight:o.highlight,hot:0});
  H.stage=(ctx,V,o,fn)=>{
    const S=H.state(o);V=V||{};ctx.save();
    try{ctx.translate(H.finite(V.ox)?V.ox:0,H.finite(V.oy)?V.oy:0);
      const s=H.valid(V.s,.001,100)?V.s:1;ctx.scale(s,s);ctx.globalAlpha*=S.alpha;
      ctx.lineCap='round';ctx.lineJoin='round';fn(S);
    }finally{ctx.restore();}
  };
  H.part=(ctx,S,id,kind,fn)=>P.part(ctx,id,kind,()=>{
    const path=S.path?S.path+'/'+id:id;
    const q=H.unit(P.progress(S.p)),rawHot=P.hot(null,H.selected(S.highlight,path)||H.selected(S.highlight,id)?1:S.hot);
    const hot=rawHot===true?1:rawHot===false?0:H.unit(rawHot,0);
    fn({...S,p:q,hot,path});
  });
  H.paint=(ctx,S,fn)=>{
    const q=H.unit(P.progress(S.p));if(q<=0)return;
    ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn(q);}finally{ctx.restore();}
  };
  H.color=(S,c)=>S.hot&&!S.highlightedSurface?F.mixHex(c,C.coral,S.hot):c;
  H.text=(ctx,S,id,text,x,y,o={})=>{
    
    H.part(ctx,S,id,'label',T=>F.label(ctx,String(text),x,y,T.p,{size:36,shadow:false,
      ...o,color:H.color(T,o.color||C.text)}));
  };
  H.rect=(ctx,S,x,y,w,h,color=C.ink,r=16)=>{
    H.paint(ctx,S,()=>{
      if(w<=0||h<=0)return;ctx.fillStyle=H.color(S,color);ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();
    });
    // Native part highlights already handle this fill, so the kit fallback
    // cannot fix its children. Keep their authored ink on a hot surface.
    // Gate on the controlled path to preserve all ordinary showcase traces.
    if(P.enabled(ctx)&&S.hot>0&&w>0&&h>0)S.highlightedSurface=true;
  };
  H.panel=(ctx,S,x,y,w,h,color=C.teal)=>{
    H.rect(ctx,{...S,hot:0},x,y,w,h,C.ink);H.rect(ctx,S,x,y,w,6,color,3);
  };
  H.line=(ctx,S,pts,color=C.blueLt,width=3,dash=[])=>H.paint(ctx,S,q=>{
    if(pts.length<2)return;ctx.strokeStyle=H.color(S,color);ctx.lineWidth=width;ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,F.ease.out(q)));ctx.stroke();
  });
  H.dot=(ctx,S,x,y,r=7,color=C.amber,pulse=false)=>H.paint(ctx,S,()=>{
    ctx.fillStyle=H.color(S,color);ctx.beginPath();ctx.arc(x,y,r+(pulse?1.2*Math.sin(S.t*2):0),0,F.TAU);ctx.fill();
  });
  H.arrow=(ctx,S,id,a,b,color=C.amber)=>H.part(ctx,S,id,'edge',T=>{
    H.paint(ctx,T,q=>F.arrow(ctx,[a,b],F.ease.out(q),{color:H.color(T,color),width:4,head:11}));
  });
  H.header=(ctx,S,title,sub)=>{ if (S.labels === false) return ; return H.part(ctx,S,'title','title',T=>{
    H.text(ctx,T,'heading',title,60,65,{size:46});
    H.text(ctx,T,'subtitle',sub,60,116,{color:C.textDim,weight:400});
  }); };
  H.footer=(ctx,S,lines)=>{ if (S.labels === false) return ; return H.part(ctx,S,'notes','legend',T=>{
    lines.forEach((s,i)=>H.text(ctx,T,'line-'+(i+1),s,60,637+i*45,{color:C.textDim,weight:400}));
  }); };
  H.problem=(ctx,S,m)=>{ if (S.labels === false) return ; return H.part(ctx,S,'error','card',T=>{
    H.panel(ctx,T,60,200,1160,240,C.coral);
    H.text(ctx,T,'heading','Example data needs correction',90,274,{color:C.coral,size:42});
    H.text(ctx,T,'reason',m.error,90,344);
  }); };
  H.register=(name,api)=>{
    if(!/^markets[A-Z]/.test(name)||E[name]||E.pieces[name])throw Error('markets: duplicate or invalid export '+name);
    P.attach(api,name);E[name]=api;E.pieces[name]=api;
  };
  /* Axes are separate from data. Linear mapping, zero shown explicitly. */
  H.axes=(ctx,S,o)=>{
    const [x,y,w,h]=o.box,X=v=>x+(v-o.xmin)/(o.xmax-o.xmin)*w,Y=v=>y+h-(v-o.ymin)/(o.ymax-o.ymin)*h;
    H.part(ctx,S,'axes','axis',T=>{
      H.line(ctx,T,[[x,y],[x,y+h],[x+w,y+h]],C.blueLt,2);
      (o.yticks||[]).forEach((v,i)=>H.part(ctx,T,'y-'+i,'axis',U=>{
        H.line(ctx,U,[[x,Y(v)],[x+w,Y(v)]],v===0?C.textDim:C.dusk,v===0?2:1,v===0?[]:[5,8]);
        H.text(ctx,U,'value',o.yformat?o.yformat(v):H.num(v),x-17,Y(v)+12,{align:'right',color:C.textDim});
      }));
      (o.xticks||[]).forEach((v,i)=>H.part(ctx,T,'x-'+i,'axis',U=>{
        H.line(ctx,U,[[X(v),y+h],[X(v),y+h+7]],C.blueLt,2);
        H.text(ctx,U,'value',o.xformat?o.xformat(v):H.num(v),X(v),y+h+43,{align:'center',color:C.textDim});
      }));
      H.text(ctx,T,'y-title',o.ylabel,x,y-26,{color:C.textDim});
      H.text(ctx,T,'x-title',o.xlabel,x+w/2,y+h+88,{align:'center',color:C.textDim});
    });
    return {X,Y};
  };
  H.payoff=(kind,o={})=>{
    const strike=H.value(o.strike,50),premium=H.value(o.premium,5),stockCost=H.value(o.stockCost,50),spot=H.value(o.spot,kind==='put'?40:60);
    if(!H.valid(strike,1,500)||!H.valid(premium,.01,strike*.8)||!H.valid(stockCost,1,500)||!H.valid(spot,0,1000))return H.bad('Use strike/cost 1..500 and valid premium/price.');
    if(kind==='covered'&&(stockCost<=premium||stockCost>strike+premium))return H.bad('Use premium < stock cost <= strike + premium.');
    const profit=s=>kind==='call'?Math.max(s-strike,0)-premium:kind==='put'?Math.max(strike-s,0)-premium:s-stockCost+premium-Math.max(s-strike,0);
    const payoff=s=>kind==='put'?Math.max(strike-s,0):Math.max(s-strike,0);
    const breakeven=kind==='put'?strike-premium:kind==='covered'?stockCost-premium:strike+premium;
    const xmax=Math.max(strike*1.6,spot*1.1,breakeven*1.2),xvalues=[0,strike,xmax];
    const low=Math.min(...xvalues.map(profit),0),high=Math.max(...xvalues.map(profit),premium),span=high-low;
    return {ok:true,kind,strike,premium,stockCost,spot,breakeven,xmax,ymin:low-span*.12,ymax:high+span*.12,
      low,high,profit:profit(spot),intrinsic:payoff(spot),points:xvalues.map(s=>[s,profit(s)]),
      maxLoss:kind==='covered'?stockCost-premium:premium,maxProfit:kind==='call'?null:kind==='put'?strike-premium:strike-stockCost+premium};
  };
  H.drawPayoff=(ctx,V,o,kind)=>H.stage(ctx,V,o,S=>{
    const m=H.payoff(kind,o);if(!m.ok)return H.problem(ctx,S,m);
    const title={call:'Long call: profit at expiry',put:'Long put: profit at expiry',covered:'Covered call: profit at expiry'}[kind];
    H.header(ctx,S,title,'Hypothetical dollars per share; premium included');
    const g=H.axes(ctx,S,{box:[145,212,620,280],xmin:0,xmax:m.xmax,ymin:m.ymin,ymax:m.ymax,
      xticks:[0,m.strike,m.xmax],yticks:[m.low,0,m.high].filter(v=>v===0||Math.abs(v)/(m.ymax-m.ymin)*280>=48),xformat:v=>H.money(v,0),yformat:v=>H.signed(v),
      xlabel:'Share price at expiry',ylabel:'Profit / loss ($)'});
    H.part(ctx,S,'profit-curve','edge',T=>H.line(ctx,T,m.points.map(([x,y])=>[g.X(x),g.Y(y)]),C.tealLt,6));
    H.part(ctx,S,'strike','mark',T=>{
      H.line(ctx,T,[[g.X(m.strike),212],[g.X(m.strike),492]],C.blueLt,2,[6,8]);
      H.text(ctx,T,'label','K',g.X(m.strike),191,{align:'center',color:C.blueLt});
    });
    H.part(ctx,S,'breakeven','mark',T=>H.dot(ctx,T,g.X(m.breakeven),g.Y(0),7,C.blueLt));
    H.part(ctx,S,'example','mark',T=>H.dot(ctx,T,g.X(m.spot),g.Y(m.profit),9,C.amber,true));
    H.part(ctx,S,'worked','card',T=>{
      H.panel(ctx,T,820,161,400,427,C.blue);
      const rows=[['Strike K',H.money(m.strike)],['Premium',H.money(m.premium)],
        [kind==='covered'?'Stock cost':'Expiry price',H.money(kind==='covered'?m.stockCost:m.spot)],
        [kind==='covered'?'Expiry price':'Option payoff',H.money(kind==='covered'?m.spot:m.intrinsic)],
        ['Profit / loss',H.signed(m.profit)],['Break-even',H.money(m.breakeven)]];
      rows.forEach(([label,value],i)=>H.part(ctx,T,'row-'+i,'row',U=>{
        H.text(ctx,U,'label',label,840,206+i*66,{size:36,color:C.textDim});
        H.text(ctx,U,'value',value,1198,206+i*66,{align:'right',color:i===4?C.amber:C.text});
      }));
    });
    H.footer(ctx,S,kind==='covered'?['Own 100 shares + sell 1 call covering 100 shares.','At expiry; early assignment, fees and dividends omitted.']:
      ['Buy 1 option; example contract covers 100 shares.','Expiry only; fees omitted. No advice or recommendations.']);
  });
  E.marketsKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
