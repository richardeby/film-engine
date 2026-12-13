/* Government pack helpers. Load after FLAT/film and before gov pieces.
   EXPLAIN.govKit: 1280x720 local units; draw through V={ox,oy,s} (identity by
   default). All teaching text is >=36 px at s=1. No backgrounds or clocks.
   Colours, easing, callouts, arrows and glows come from FLAT unchanged. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, C=F.C, K=EX.kit, P=EX.parts, H={};
  // Authored layout/style data; every painter is provided by the shared kit.
  H.row={id:'row',kind:'row'};
  H.pop={scaleFrom:0.95,local:true};
  H.center={align:'center'};
  H.dim={color:C.textDim};
  // not in EXPLAIN.kit: gov accepts ID selectors only, never numeric weight maps.
  H.selection=value=>typeof value==='string'||Array.isArray(value)?value:null;
  H.cards=Object.fromEntries([C.blue,C.teal,C.coral].map(color=>[color,[false,true].map(hot=>({
    radius:22,fill:F.rgba(color,0.16),stroke:F.rgba(hot?C.coral:color,hot?1:0.55),
    width:hot?4:2,isolate:false
  }))]));
  // not in EXPLAIN.kit: four-vertex FLAT arrowheads and timed relationship sparks.
  H.edge = (ctx, pts, p, t, hot = false, phase = 0) => {
    if (p <= 0) return;
    F.arrow(ctx, pts, F.ease.out(p), { color: hot ? C.coral : C.amber, width: 3.5, smooth: false, head: 10 });
    // A decorative pulse denotes the labelled relationship, never a vote or a duration.
    if (p >= 1) F.spark(ctx, F.poly(pts), F.mod(t * 0.18 + phase, 1.4), 0.10, hot ? C.coral : C.amber, 2, 0.6);
  };
  // not in EXPLAIN.kit: authored government symbols and their local animation.
  // Original symbolic icons, not flags, religious emblems or portraits.
  H.icon = (ctx, kind, x, y, size, p, t, hot = false) => {
    if (p <= 0) return;
    ctx.save(); ctx.translate(x, y + (1 - F.ease.back(p)) * 12);
    const z = size / 100 * (0.92 + 0.08 * F.ease.back(p)); ctx.scale(z, z);
    ctx.globalAlpha *= F.ease.out(p);
    const col = hot ? C.coral : C.teal, light = hot ? C.amberCore : C.tealLt, ink=[];
    // Ordered artwork: circles, surfaces, strokes, polygons, border, paper rotation.
    const person = (px,py,r=11) => ink.push(
      [0,px,py-12,r,light], [1,px-r*1.2,py+2,r*2.4,r*2.4,r,col]);
    if (kind === 'people' || kind === 'elite') {
      (kind === 'people' ? [-32,0,32] : [-24,24]).forEach(a=>person(a,0));
      if (kind === 'people') { person(-16,-30,8); person(16,-30,8); }
    } else if (kind === 'crown' || kind === 'boundedCrown') {
      ink.push([3,[[-40,-20],[-22,1],[0,-35],[22,1],[40,-20],[32,28],[-32,28]],col],
        [1,-36,30,72,10,5,light]);
      [-36,0,36].forEach((a,i)=>ink.push([0,a,i===1?-35:-20,5,C.amber]));
      if (kind === 'boundedCrown') ink.push([4,-48,-47,96,94,14,C.blueLt,4]);
    } else if (kind === 'ballot') {
      ink.push([1,-40,-4,80,46,10,col], [2,[[-23,6],[23,6]],C.ink,6],
        [5,-0.15+F.breathe(t,5,0.025)], [1,-22,-43,44,44,7,light],
        [2,[[-12,-24],[-3,-15],[13,-32]],C.tealDk,5], [6]);
    } else if (kind === 'book' || kind === 'charter') {
      ink.push([1,-37,-43,74,86,10,col], [1,-30,-37,60,74,6,light]);
      [-21,-5,11,27].forEach((v,i)=>ink.push([2,[[-19,v],[i===3?5:20,v]],C.tealDk,4]));
      if (kind === 'book') ink.push([0,0,-48,8,C.amber]);
    } else if (kind === 'leader' || kind === 'total') {
      person(0,-12,16);
      (kind === 'total' ? [0,1,2,3,4,5] : [0,2,4]).forEach(a=>{
        const q=[Math.cos(a*Math.PI/3)*44,Math.sin(a*Math.PI/3)*44];
        ink.push([2,[[0,8],q],C.blueLt,2], [0,q[0],q[1],7,col]);
      });
    } else if (kind === 'scales') {
      ink.push([2,[[0,-40],[0,37]],col,8], [2,[[-35,39],[35,39]],light,7],
        [2,[[-36,-20],[36,-20]],light,5]);
      [-29,29].forEach(a=>ink.push([2,[[a,-20],[a,-1]],light,3],
        [3,[[a-18,0],[a+18,0],[a+10,14],[a-10,14]],col]));
      ink.push([0,0,-38,7,C.amber]);
    } else if (kind === 'shield') {
      ink.push([3,[[-36,-33],[0,-45],[36,-33],[32,14],[0,43],[-32,14]],col],
        [2,[[-17,-2],[-3,12],[20,-16]],light,7]);
    } else { // legislature / government building
      ink.push([3,[[-43,-23],[0,-47],[43,-23]],col]);
      [-26,0,26].forEach(a=>ink.push([1,a-7,-17,14,49,5,light]));
      ink.push([1,-44,33,88,11,5,col], [0,0,-30,4,C.amber]);
    }
    for(const [shape,a,b,c,d,e,f,g] of ink) {
      if(shape===0) K.marker(ctx,{x:a,y:b,rx:c,fill:d,isolate:false});
      else if(shape===1||shape===4) K.box(ctx,{x:a,y:b,w:c,h:d,radius:e,
        fill:shape===1?f:null,stroke:shape===4?f:null,width:g,isolate:false});
      else if(shape===2||shape===3) K.path(ctx,{points:a,fill:shape===3?b:null,
        stroke:shape===2?F.rgba(b,1):null,width:c,closed:shape===3,isolate:shape===2});
      else if(shape===5) { ctx.save(); ctx.rotate(a); }
      else ctx.restore();
    }
    ctx.restore();
  };
  // not in EXPLAIN.kit: institution artwork combining a card, symbol and captions.
  H.node = (ctx, s, id, x, y, title, icon, p) => {
    const hot=K.hot(s.highlight,{id});
    K.paint(ctx,{p,anchor:[x,y+3],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][hot?1:0],x:-155,y:-78,w:310,h:156}));
    H.icon(ctx,icon,x,y-23,68,p,s.t,hot);
    { K.scope(ctx,{...H.row,label:title},()=>
        K.text(ctx,{text:title,x,y:y+49,p:P.progress(p),align:'center'})); }
  };
  // Semantic helper hooks: dormant on the ordinary draw path.
  // not in EXPLAIN.kit: bare table cells use 42px subtext spacing and separate row owners.
  H.cellCall = (ctx, s, x, y, lx, ly, text, sub, p = s.p, color = C.amber) => {
    if (s.labels) return K.callout(ctx,{x,y,lx,ly,text,sub,p,t:s.t,labels:s.labels,color});
    K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:lx,y:ly,p:P.progress(p),color}));
    if (sub) K.scope(ctx,{...H.row,label:sub},()=>
        K.text(ctx,{text:sub,x:lx,y:ly + 42,p:P.progress(p),color:C.textDim}));
  };
  // Constituent names keep their callout text placement, without annotation marks.
  // not in EXPLAIN.kit: bare names need a delayed leaf scope, absent before text appears.
  H.nameCall = (ctx, s, x, y, lx, ly, text, p = s.p) => {
    if(s.labels) return K.callout(ctx,{x,y,lx,ly,text,p,t:s.t});
    if(F.seg(p || 0,0.42,1)>0) K.scope(ctx,{id:'name',kind:'label',mode:'leaf'},()=>
      K.callout(ctx,{x,y,lx,ly,text,p,labels:false,role:'name'}));
  };
  EX.govKit=H;
})();
