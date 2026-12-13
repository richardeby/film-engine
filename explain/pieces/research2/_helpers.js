/* Research practices helpers, EXPLAIN.research2Kit. Requires FLAT, film, parts.
   Pieces: .draw(ctx,V,o), V={ox:0,oy:0,s:1}; local 1280x720 design pixels.
   Common o={p:1,t:0,labels:true,alpha:1,highlight:null,parts,only,except}.
   highlight is an ID, array of IDs, or {ID:amount}. No clock, fetch or cache.
   All painting has semantic ownership. Groups do not gate child progress.
   Text uses FLAT labels, >=36 design px; custom text must fit its stated slot. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.int=(v,d,lo,hi)=>Math.round(F.clamp(H.num(v,d),lo,hi));
  H.str=(v,d)=>typeof v==='string'&&v.length?v:d;
  H.hot=(S,id)=>typeof S.highlight==='string'?+(S.highlight===id):Array.isArray(S.highlight)?+S.highlight.includes(id):S.highlight&&typeof S.highlight==='object'?H.unit(S.highlight[id],0):0;
  H.accent=(S,amount,base=C.blueLt)=>F.mixHex(base,C.coral,amount*(.65+.35*Math.sin(S.t*2)**2));
  H.group=(ctx,id,kind,fn)=>P.part(ctx,id,kind,fn);
  H.paint=function(ctx,S,id,kind,fn,i=0,n=1,key=id){
    P.part(ctx,id,kind,()=>{
      const q=P.progress(F.stagger(S.p,i,n,.5)),nativeHot=P.hot(key,H.hot(S,key)),hot=nativeHot===true?1:H.unit(nativeHot,0);
      ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn(q,hot);}finally{ctx.restore();}
    });
  };
  H.box=function(ctx,x,y,w,h,fill=C.tealDk,stroke){
    ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fillStyle=fill;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  };
  H.line=function(ctx,pts,color=C.blueLt,width=3,dash=[]){
    ctx.save();try{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();}finally{ctx.restore();}
  };
  H.dot=function(ctx,x,y,r,color=C.tealLt,hollow=false){
    ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);
    if(hollow){ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.stroke();}else{ctx.fillStyle=color;ctx.fill();}
  };
  H.text=function(ctx,S,id,text,x,y,o={}){
    H.group(ctx,id,o.kind||'label',()=>{
      String(text).split('\n').forEach((line,i)=>H.paint(ctx,S,'line-'+i,'row',(q,hot)=>{
        const base=o.color||C.text,at=S.ink?.[o.key||id];
        const color=at===undefined||S.clock>=at+1?base:F.mixHex(C.textDim,base,F.smooth(F.seg(S.clock,at+.3,at+1)));
        F.label(ctx,line,x,y+i*(o.leading||44),1,{size:Math.max(36,H.num(o.size,36)),weight:o.weight||600,align:o.align||'left',color:hot?H.accent(S,hot,base):color,shadow:false});
      },o.i||0,o.n||1,o.key||id));
    });
  };
  H.title=(ctx,S,title,sub)=>{ if (S.labels === false) return ; 
    H.group(ctx,'title','title',()=>{
      H.text(ctx,S,'heading',H.str(S.title,title),52,63,{size:44});
      if(sub)H.text(ctx,S,'subtitle',sub,52,114,{color:C.textDim});
    });
  };
  H.note=(ctx,S,text)=>{ if (S.labels === false) return ; return H.text(ctx,S,'note',text,52,650,{color:C.textDim}); };
  H.card=function(ctx,S,id,x,y,w,h,text,o={}){
    H.group(ctx,id,'card',()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>{
        const fill=o.fill||C.tealDk,stroke=hot?H.accent(S,hot):o.stroke,at=S.arrivals?.[id];
        if(at===undefined||S.clock>=at+1)H.box(ctx,x,y,w,h,fill,stroke);
        else {
          // The card and its words exist from frame one. Only its result fill
          // advances, after the carrier arrives; no object scales or fades in.
          H.box(ctx,x,y,w,h,F.mixHex(C.ink,fill,.3),stroke);
          const u=F.smooth(F.seg(S.clock,at+.3,at+1));
          if(u>0){ctx.save();ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.clip();
            ctx.fillStyle=fill;ctx.fillRect(x,y,w*u,h);ctx.restore();}
        }
        if(at!==undefined)EXPLAIN.motion.arrival(ctx,FLAT.seg(S.clock,at,(at)+.3),[x,y,w,h]);
      },o.i||0,o.n||1,id);
      const lines=String(text).split('\n').length;
      H.text(ctx,S,'caption',text,x+w/2,y+h/2+11-(lines-1)*22,{align:'center',i:o.i,n:o.n,key:id,color:o.color});
    });
  };
  H.edge=function(ctx,S,id,pts,o={}){
    H.paint(ctx,S,id,'edge',(q,hot)=>{
      const color=hot?H.accent(S,hot,o.color||C.blueLt):o.color||C.blueLt;
      if(o.arrow===false)H.line(ctx,F.sub(F.poly(pts),0,q),color,3,o.dash||[]);
      else F.arrow(ctx,pts,q,{color,width:3,head:9,dash:o.dash,smooth:false});
      // Moving dot means attention/information flow, never a measured rate.
      if(hot&&q===1&&o.flow!==false){const a=F.at(F.poly(pts),F.mod(S.t*.2,1));H.dot(ctx,a[0],a[1],5,C.amber);}
    },o.i||0,o.n||1,id);
  };
  H.register=function(name,body,extra={}){
    if(!/^research2[A-Z]/.test(name)||EX[name]||EX.pieces[name])throw Error('research2: invalid or occupied name '+name);
    const api=Object.assign({},extra,{draw(ctx,V,o){
      o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
      const s=H.num(V.s,1);if(s<=0)return;
      const S=Object.assign({},o,{p:H.unit(o.p),t:H.num(o.t,0),labels:o.labels!==false});
      ctx.save();try{
        ctx.translate(H.num(V.ox,0),H.num(V.oy,0));ctx.scale(s,s);ctx.globalAlpha*=H.unit(o.alpha);
        ctx.lineCap='round';ctx.lineJoin='round';body(ctx,S);
      }finally{ctx.restore();}
    }});
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;return api;
  };
  EX.research2Kit=H;

  // Opt-in to the approved mechanism style. These six site pages use build:
  // p supplies the clock, while every ordinary part stays fully painted.
  // Keeping this opt-in leaves all other research2 pieces byte-for-byte alike.
  H.mechanism=S=>Object.assign({},S,{clock:H.unit(S.p)*16,p:1,t:0});

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
