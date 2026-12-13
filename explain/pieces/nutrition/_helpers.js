/* Nutrition pack shared primitives. Requires FLAT and EXPLAIN; load first.
   EXPLAIN.nutritionHelpers: begin/end, item, text, call, box, dot, stroke,
   symbol, bars and series. All coordinates are local px on a 1280x720 board.
   V={ox,oy,s} maps that board into a scene; omitted V is identity.
   No canvas allocation, dependencies, unseeded randomness or frame history.
   Generic charts accept caller data; symbol motifs are NOT chemical structures.
   See ASSETS-NUTRITION.md for the shared public contract. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, K=EX.kit, P=EX.parts;
  const H = {labelPart:{id:'label',kind:'label',mode:'leaf'}};

  // not in EXPLAIN.kit: back-rise and exact transform order.
  H.item = (ctx, o, i, n, fn) => {
    const p = P.progress(F.stagger(o.p, i, n, 0.42)); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(0, 18 * (1 - F.ease.back(p, 1.15)));
    fn(p); ctx.restore();
  };

  // A genuine colour key uses the same layout, independently of annotations.

  // not in EXPLAIN.kit: pre-path style and trim order.
  H.stroke = (ctx, points, color, width = 4, p = 1, smooth = true) => {p = P.progress(p);  return P.leaf(ctx, "stroke", 'edge', () => {
    if (!Array.isArray(points) || points.length < 2 || p <= 0) return;
    const pts = smooth ? F.sample(points, false, 10) : points;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
    F.line(ctx, F.sub(F.poly(pts), 0, F.clamp(p))); ctx.stroke();
  }); };
  // not in EXPLAIN.kit: closed FLAT.spline geometry.
  H.shape = (ctx, pts, color) => { return P.leaf(ctx, "shape", 'mark', () => {
    ctx.beginPath(); F.spline(ctx, pts, true); ctx.fillStyle = color; ctx.fill();
  }); };
  /* Six semantic motifs; decorative bead counts do not imply stoichiometry.
     symbol(ctx, kind, x, y, {p,t,scale,color,hot}) */
  // not in EXPLAIN.kit: authored nutrient motif library
  H.symbol = (ctx, kind, x, y, o = {}) => { return P.leaf(ctx, "symbol", 'mark', () => {
    const p = F.clamp(K.number(o.p,{fallback:1})); if (!p) return;
    const t = K.number(o.t), c = o.color || C.teal, sc = Math.max(0.01, K.number(o.scale,{fallback:1}));
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    const pop = 0.85 + 0.15 * F.ease.back(p); ctx.scale(pop, pop);
    if (kind === 'water') {
      H.shape(ctx, [[0,-53],[31,-8],[35,23],[17,43],[-18,43],[-35,22],[-30,-9]], c);
      H.stroke(ctx, [[-17,4],[-20,19],[-11,28]], C.blueLt, 5);
    } else if (kind === 'fat') {
      H.stroke(ctx, [[-37,-36],[-37,36]], c, 10);
      [-30,0,30].forEach((yy, i) => H.stroke(ctx,
        [[-37,yy],[-13,yy-6],[10,yy+5],[37,yy + Math.sin(t+i)*2]], c, 9));
    } else if (kind === 'protein' || kind === 'carbohydrate') {
      const pts = kind === 'protein' ? [[-40,-20],[-20,13],[0,-14],[20,17],[40,-15]]
        : [[-43,0],[-15,0],[14,0],[43,0]];
      H.stroke(ctx, pts, c, 7, p);
      pts.forEach((a,i) => {
        K.marker(ctx,{...H.dotInk,x:a[0],y:a[1] + Math.sin(t*1.4+i)*1.4,rx:11,fill:i%2 ? C.blueLt : c});
        K.marker(ctx,{...H.dotInk,x:a[0]-3,y:a[1]-4,rx:3,fill:C.text});
      });
    } else if (kind === 'alcohol') {
      K.box(ctx,{...H.boxInk,x:-23,y:-34,w:46,h:72,fill:c,radius:12});
      K.box(ctx,{...H.boxInk,x:-11,y:-52,w:22,h:22,fill:c,radius:5});
      K.box(ctx,{...H.boxInk,x:-14,y:-9,w:28,h:26,radius:6});
    } else {
      // Generic cell motif, also used for nutrient badges and tissue.
      K.marker(ctx,{...H.dotInk,x:0,y:0,rx:39,fill:c}); K.marker(ctx,{...H.dotInk,x:7,y:-3,rx:14,fill:C.tealDk});
      for(let i=0;i<5;i++) K.marker(ctx,{...H.dotInk,x:Math.cos(i*1.25)*28,y:Math.sin(i*1.25)*27,rx:3,fill:C.blueLt});
    }
    if (K.number(o.hot)>0) {
      ctx.strokeStyle=F.rgba(C.coral,K.number(o.hot)); ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(0,0,58+Math.sin(t*2)*2,0,F.TAU); ctx.stroke();
    }
    ctx.restore();
  }); };
  /* bars(ctx, rows, {x,y,w,rowH,h,max,p,t,labels,highlight})
     rows = [{id,label,value,unit,color}]; quantitative lengths never overshoot.
     Returns local anchors. Invalid/negative values become zero; no mutation. */
  // not in EXPLAIN.kit: authored bar layout, values and choreography
  H.bars = (ctx, rows, o = {}) => {
    const q = K.state(o,{labels:'boolean'}), x=K.number(o.x,{fallback:430}), y=K.number(o.y,{fallback:200}), w=Math.max(1,K.number(o.w,{fallback:520}));
    const rowH=K.number(o.rowH,{fallback:120}), h=Math.max(1,K.number(o.h,{fallback:36}));
    const data=(Array.isArray(rows)?rows:[]).filter(r=>r && typeof r==='object');
    const max=Math.max(1,K.number(o.max,{fallback:Math.max(1,...data.map(r=>K.number(r.value)))}));
    const anchors=[];
    data.forEach((r,i)=>{ return P.part(ctx, r.id || ("bar-" + (i + 1)), 'bar', () => {
      const yy=y+i*rowH, val=Math.max(0,K.number(r.value)), end=x+w*F.clamp(val/max);
      anchors.push([end,yy+h/2]);
      H.item(ctx,q,i,data.length,p=>{
        K.box(ctx,{...H.boxInk,x,y:yy,w:Math.max(0,w),h:Math.max(0,h),fill:C.indigo,radius:h/2});
        const len=w*F.clamp(val/max)*F.ease.out(p);
        if(len>0) K.box(ctx,{...H.boxInk,x,y:yy,w:Math.max(0,len),h:Math.max(0,h),fill:r.color||C.teal,radius:h/2});
        if(K.hot(q.highlight,{id:r.id})) K.marker(ctx,{...H.dotInk,x:end,y:yy+h/2,rx:8,fill:F.rgba(C.coral,K.hot(q.highlight,{id:r.id}))});
        K.text(ctx,{...H.ink,text:String(val)+(r.unit?' '+r.unit:''),x:x+w+24,y:yy+h-2,p:P.progress(p),size:38});
      });
    }); }); return anchors;
  };
  /* series(ctx, [{id,color,points:[[x,y],...]}], {x,y,w,h,xMax,yMax,p,t,highlight})
     Straight interpolation between measured/caller points; no spline overshoot.
     Finite points in domain only. Returns arrays of local plotted points. */
  // not in EXPLAIN.kit: authored chart data filtering and coordinate model
  H.series = (ctx, data, o = {}) => {
    const q=K.state(o,{labels:'boolean'}), x=K.number(o.x,{fallback:150}), y=K.number(o.y,
      {fallback:190}), w=Math.max(1,K.number(o.w,{fallback:930})), h=Math.max(1,K.number(o.h,{fallback:330}));
    const xm=Math.max(0.0001,K.number(o.xMax,{fallback:1})), ym=Math.max(0.0001,K.number(o.yMax,{fallback:1}));
    return (Array.isArray(data)?data:[]).filter(d=>d && Array.isArray(d.points)).map((d,i)=>{ return P.part(ctx, d.id || ("series-" + (i + 1)), 'region', () => {
      const pts=d.points.filter(a=>Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1]))
        .map(a=>[x+w*F.clamp(a[0]/xm),y+h*(1-F.clamp(a[1]/ym))]);
      H.item(ctx,q,i,data.length,p=>{
        if(pts.length<2) return;
        const col=d.color||C.tealLt;
        H.stroke(ctx,pts,col,5+3*K.hot(q.highlight,{id:d.id}),F.ease.out(p),false);
        const end=F.at(F.poly(pts),F.ease.out(p)); K.marker(ctx,{...H.dotInk,x:end[0],y:end[1],rx:6,fill:col});
      }); return pts;
    }); });
  };
  // not in EXPLAIN.kit: bare-name progress and ownership differ.
  H.nameCall=(ctx,q,a,lx,ly,text,sub,color=C.tealLt,side='right',p=q.p)=>{
    if(q.labels!==false)return K.callout(ctx,{x:a[0],y:a[1],lx,ly,text,sub,color,side,p:P.progress(p),t:q.t,labels:q.labels,part:H.labelPart});
    return K.text(ctx,{...H.ink,text,x:lx,y:ly,p:P.progress(p),color,align:side==='left'?'right':'left'});
  };
  // Shared authored options are data; EXPLAIN.kit owns their drawing.
  H.ink={shadow:true,part:H.labelPart};
  H.dotInk={clampRadius:true,isolate:false,part:{id:'dot',kind:'mark',mode:'leaf'}};
  H.boxInk={radius:22,fill:C.navy,isolate:false,part:{id:'box',kind:'mark',mode:'leaf'}};
  H.unit={fallback:1,min:0,max:1};
  H.callInk={color:C.tealLt,part:H.labelPart};

  H.titleInk={...H.ink,x:48,y:66,size:44};
  H.subInk={...H.ink,x:48,y:112,color:C.textDim};
  H.noteInk={...H.ink,x:48,y:681,color:C.textDim};

  H.titlePart={id:'title',kind:'title',mode:'leaf'};

  EX.nutritionHelpers=H;
})();
