/* Body-language pack helpers: EXPLAIN.bodyKit (not a drawable piece).
   Requires FLAT, film.js and parts.js; no other pack dependency. Native space:
   1280x720. Every piece is draw(ctx,V={ox:0,oy:0,s:1},o={p:1,t:0,alpha:1,
   labels:true,highlight:null,parts,only,except}). No frame history or random state.
   Highlights accept exact part IDs, arrays, maps of amounts, or a numeric amount.
   Groups never fade/gate children: progress/highlight are resolved inside each
   scope, so a deep child can build while its ancestors have p=0. All paint owned.
   Figures, hands and faces are original schematic diagrams, not anatomical rigs.
   See docs/body/ASSETS-BODY.md and FACTS-BODY.md for claims and limitations. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, P=EX.parts, C=F.C, H={};
  H.num=(x,d=0)=>typeof x==='number'&&Number.isFinite(x)?x:d;
  H.unit=(x,d=1)=>F.clamp(H.num(x,d));
  H.pick=(x,values,d)=>values.includes(x)?x:d;
  H.selected=(h,id)=>typeof h==='string'?+(h===id):Array.isArray(h)?+h.includes(id):
    h&&typeof h==='object'?H.unit(h[id],0):H.unit(h,0);
  H.group=function(ctx,S,id,kind,fn) {
    return P.part(ctx,id,kind,()=>{
      const path=S.path?S.path+'/'+id:id;
      const T=Object.assign({},S,{path,p:P.progress(S.p),hot:P.hot(path,Math.max(S.hot||0,H.selected(S.highlight,path)))});
      return fn(T);
    });
  };
  H.paint=function(ctx,S,id,kind,fn) {
    return H.group(ctx,S,id,kind,T=>{
      if(T.p<=0)return;
      ctx.save();
      try {ctx.globalAlpha*=F.ease.out(T.p);return fn(T);} finally {ctx.restore();}
    });
  };
  H.color=(S,base)=>F.mixHex(base,C.coral,H.unit(S.hot,0)*(.88+.12*Math.cos(S.t*2)));
  H.line=function(ctx,pts,color=C.blueLt,width=3,dash=[]) {
    ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,pts);ctx.stroke();ctx.restore();
  };
  H.box=function(ctx,x,y,w,h,color=C.indigo,r=18) {
    ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();
  };
  H.ellipse=function(ctx,x,y,rx,ry,color) {
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,F.TAU);ctx.fill();
  };
  H.capsule=function(ctx,a,b,r,color) {ctx.fillStyle=color;ctx.beginPath();F.capsule(ctx,a[0],a[1],b[0],b[1],r);ctx.fill();};
  H.text=function(ctx,S,id,text,x,y,o={}) {
    H.group(ctx,S,id,'label',T=>{
      
      String(text).split('\n').forEach((line,i)=>H.paint(ctx,T,'line-'+i,'row',U=>{
        F.label(ctx,line,x,y+i*(o.leading||43),1,{size:o.size||36,align:o.align||'left',
          color:H.color(U,o.color||C.text),weight:o.weight||600,shadow:false});
      }));
    });
  };
  H.header=(ctx,S,title,sub)=>{ if (S.labels === false) return ; return H.group(ctx,S,'title','title',T=>{
    H.text(ctx,T,'heading',title,52,62,{size:44});
    H.text(ctx,T,'subtitle',sub,52,112,{color:C.textDim});
  }); };
  H.footer=(ctx,S,note)=>{ if (S.labels === false) return ; 
    H.text(ctx,S,'scope-note',note,640,606,{align:'center',color:C.textDim});
    H.text(ctx,S,'research-caveat','Research caveat: tendencies, not mind reading.',640,677,{align:'center',color:C.amberCore});
  };
  H.card=function(ctx,S,id,x,y,w,h,lines,color=C.indigo) {
    H.group(ctx,S,id,'card',T=>{
      // Content cards retain their surface and text in bare mode.
      H.paint(ctx,T,'panel','region',U=>{H.box(ctx,x,y,w,h,H.color(U,color));});
      H.text(ctx,T,'caption',lines,x+w/2,y+h/2-((String(lines).split('\n').length-1)*43)/2+12,{align:'center'});
    });
  };
  H.arrow=(ctx,S,id,pts,color=C.blueLt,dash=[])=>H.paint(ctx,S,id,'edge',T=>
    F.arrow(ctx,pts,F.ease.out(T.p),{color:H.color(T,color),width:3.5,head:11,smooth:false,dash}));

  // Facial prototypes: neutral head, separately movable brows, eyes and mouth.
  // Emotion names describe conventional posed drawings, never a diagnosis.
  H.face=function(ctx,S,id,x,y,r,expression='neutral',gaze=0,mouth=0) {
    H.group(ctx,S,id,'group',T=>{
      ctx.save();ctx.translate(x,y);ctx.scale(r/50,r/50);
      try {
        H.paint(ctx,T,'outline','region',U=>H.ellipse(ctx,0,0,45,50,H.color(U,C.tealLt)));
        const wide=expression==='surprise'||expression==='fear',sad=expression==='sadness',angry=expression==='anger';
        ['left','right'].forEach((side,i)=>{
          const sg=i?1:-1,ex=sg*17;
          H.paint(ctx,T,side+'-eye','region',U=>{
            H.ellipse(ctx,ex,-5,8,wide?11:6,H.color(U,C.text));
            H.ellipse(ctx,ex+F.clamp(gaze,-1,1)*3,-5,3.5,wide?6:4,C.ink);
          });
          H.paint(ctx,T,side+'-brow','edge',U=>{
            const inner=sad||expression==='fear'?-6:angry?6:0;
            const by=wide?-24:-20;
            H.line(ctx,[[ex-sg*9,by+inner],[ex+sg*9,by]],H.color(U,C.ink),4);
          });
        });
        H.paint(ctx,T,'nose','mark',U=>{
          H.line(ctx,[[-2,0],[2,8],[-3,8]],H.color(U,C.tealDk),2.5);
          if(expression==='disgust')H.line(ctx,[[-11,3],[-7,-1],[-3,3],[2,-1],[7,3]],H.color(U,C.ink),3);
        });
        H.paint(ctx,T,'mouth','region',U=>{
          const color=H.color(U,C.ink);
          if(expression==='surprise'||mouth>.05)H.ellipse(ctx,0,25,expression==='surprise'?8:13,expression==='surprise'?12:3+mouth*9,color);
          else if(expression==='fear')H.box(ctx,-17,20,34,10,color,4);
          else {ctx.strokeStyle=color;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-15,24);
            ctx.quadraticCurveTo(0,expression==='happiness'?40:sad?9:expression==='disgust'?14:24,15,24);ctx.stroke();}
        });
      } finally {ctx.restore();}
    });
  };
  // Front-view person, feet anchor (x,y); height 260*s. openness is geometric.
  H.person=function(ctx,S,id,x,y,s=1,o={}) {
    H.group(ctx,S,id,'group',T=>{
      const open=H.unit(o.openness,.55),lean=F.clamp(H.num(o.lean),-1,1)*12;
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      try {
        ['left','right'].forEach((side,i)=>H.paint(ctx,T,'leg-'+side,'region',U=>{
          const sg=i?1:-1;H.capsule(ctx,[sg*20,-82],[sg*26,-12],12,H.color(U,C.blue));
          H.box(ctx,sg*26-15,-16,34,16,C.blueLt,7);
        }));
        H.paint(ctx,T,'torso','region',U=>{
          H.box(ctx,-43+lean,-170,86,94,H.color(U,o.color||C.teal),26);
          H.box(ctx,-12+lean,-185,24,23,C.tealLt,7);
          H.line(ctx,[[-25+lean,-143],[25+lean,-143]],C.blueLt,5);
        });
        ['left','right'].forEach((side,i)=>H.group(ctx,T,'arm-'+side,'group',U=>{
          const sg=i?1:-1,sh=[sg*40+lean,-153],el=[sg*F.lerp(53,70,open)+lean,-111];
          const ha=[F.lerp(-sg*24,sg*109,open)+lean,F.lerp(-132,-110,open)];
          H.paint(ctx,U,'upper','region',A=>H.capsule(ctx,sh,el,11,H.color(A,o.color||C.teal)));
          H.paint(ctx,U,'forearm','region',A=>H.capsule(ctx,el,ha,9,H.color(A,C.tealLt)));
          H.paint(ctx,U,'hand','region',A=>H.ellipse(ctx,ha[0],ha[1],11,11,H.color(A,C.tealLt)));
        }));
        H.face(ctx,T,'head',lean,-217,37,'neutral',H.num(o.gaze),H.unit(o.mouth,0));
      } finally {ctx.restore();}
    });
  };
  H.register=function(name,draw,extra={}) {
    if(!/^body[A-Z]/.test(name)||EX[name])throw Error('Body registration collision: '+name);
    const api=Object.assign({},extra,{draw(ctx,V,o={}) {
      o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
      const S=Object.assign({},o,{p:H.unit(o.p),t:H.num(o.t),labels:o.labels!==false,hot:0,path:''});
      const alpha=H.unit(o.alpha);if(alpha===0)return;
      ctx.save();
      try {ctx.translate(H.num(V.ox),H.num(V.oy));const scale=F.clamp(H.num(V.s,1),.01,20);ctx.scale(scale,scale);
        ctx.globalAlpha*=alpha;ctx.lineCap='round';ctx.lineJoin='round';return draw(ctx,S);
      } finally {ctx.restore();}
    }});
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;return api;
  };
  if(EX.bodyKit)throw Error('Body helper already loaded');
  EX.bodyKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
