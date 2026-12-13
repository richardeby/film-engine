/* Research practices helpers, EXPLAIN.research2Kit. Requires FLAT, film, parts.
   Pieces: .draw(ctx,V,o), V={ox:0,oy:0,s:1}; local 1280x720 design pixels.
   Common o={p:1,t:0,labels:true,alpha:1,highlight:null,parts,only,except}.
   highlight is an ID, array of IDs, or {ID:amount}. No clock, fetch or cache.
   All painting has semantic ownership. Groups do not gate child progress.
   Text uses FLAT labels, >=36 design px; custom text must fit its stated slot. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={}, K=EX.kit;
  H.dim={color:C.textDim};
  // not in EXPLAIN.kit: title fallback is a model string rule.
  H.str=(v,d)=>typeof v==='string'&&v.length?v:d;
  // not in EXPLAIN.kit: authored highlight pulse; paint passes resolved values into the composition.
  H.accent=(S,amount,base=C.blueLt)=>F.mixHex(base,C.coral,amount*(.65+.35*Math.sin(S.t*2)**2));
  H.paint=function(ctx,S,id,kind,fn,i=0,n=1,key=id){
    K.scope(ctx,{id,kind},()=>{
      const q=K.progress(S.p,{i,n}),hot=K.hot(S.highlight,{id:key});
      return K.paint(ctx,{p:q,skipZero:false},()=>fn(q,hot));
    });
  };
  // not in EXPLAIN.kit: legacy style/dash writes precede the path.
  H.line=function(ctx,pts,color=C.blueLt,width=3,dash=[]){
    ctx.save();try{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();}finally{ctx.restore();}
  };
  // not in EXPLAIN.kit: per-row timed result ink and highlight.
  H.text=function(ctx,S,id,text,x,y,o={}){
    K.scope(ctx,{id,kind:o.kind||'label'},()=>{
      String(text).split('\n').forEach((line,i)=>H.paint(ctx,S,'line-'+i,'row',(q,hot)=>{
        const base=o.color||C.text,at=S.ink?.[o.key||id];
        const color=at===undefined||S.clock>=at+1?base:F.mixHex(C.textDim,base,F.smooth(F.seg(S.clock,at+.3,at+1)));
        K.text(ctx,{text:line,x,y:y+i*(o.leading||44),p:1,...{size:Math.max(36,K.number(o.size,{fallback:36})),weight:o.weight||600,align:o.align||'left',color:hot?H.accent(S,hot,base):color,shadow:false}});
      },o.i||0,o.n||1,o.key||id));
    });
  };
  // not in EXPLAIN.kit: paired headings/notes use timed row ink.
  H.title=(ctx,S,title,sub)=>{ if (S.labels === false) return ; 
    K.scope(ctx,{id:'title',kind:'title'},()=>{
      H.text(ctx,S,'heading',H.str(S.title,title),52,63,{size:44});
      if(sub)H.text(ctx,S,'subtitle',sub,52,114,H.dim);
    });
  };
  H.note=(ctx,S,text)=>{ if (S.labels === false) return ; return H.text(ctx,S,'note',text,52,650,H.dim); };
  // not in EXPLAIN.kit: clipped result fills, arrivals and moving attention.
  H.card=function(ctx,S,id,x,y,w,h,text,o={}){
    K.scope(ctx,{id,kind:'card'},()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>{
        const fill=o.fill||C.tealDk,stroke=hot?H.accent(S,hot):o.stroke,at=S.arrivals?.[id];
        if(at===undefined||S.clock>=at+1)K.box(ctx,{x,y,w,h,fill,stroke,radius:18,width:3,isolate:false});
        else {
          // The card and its words exist from frame one. Only its result fill
          // advances, after the carrier arrives; no object scales or fades in.
          K.box(ctx,{x,y,w,h,fill:F.mixHex(C.ink,fill,.3),stroke,radius:18,width:3,isolate:false});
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
      if(hot&&q===1&&o.flow!==false){const a=F.at(F.poly(pts),F.mod(S.t*.2,1));K.marker(ctx,{x:a[0],y:a[1],rx:5,fill:C.amber,isolate:false});}
    },o.i||0,o.n||1,id);
  };
  // not in EXPLAIN.kit: nonpositive scales skip; missing scales default to one.
  H.draw=(ctx,V,o,body,name)=>{
    const S=K.state(o,{labels:'boolean'}),s=K.number(V&&V.s,{fallback:1});
    return K.view(ctx,{view:{...V,s},scaleMin:0,skip:s<=0,alpha:S.alpha},()=>body(S));
  };
  // not in EXPLAIN.kit: authored carrier intervals own a timed moving mark.
  H.carrier=(ctx,S,id,event)=>{
    if(S.clock>=event.start&&S.clock<event.end)
      H.paint(ctx,S,id,'mark',()=>EX.motion.mover(ctx,S.clock,event));
  };
  EX.research2Kit=H;

  // Opt-in to the approved mechanism style. These six site pages use build:
  // p supplies the clock, while every ordinary part stays fully painted.
  // Keeping this opt-in leaves all other research2 pieces byte-for-byte alike.
  // not in EXPLAIN.kit: build-clock choreography with fully painted ink.
  H.mechanism=S=>Object.assign({},S,{clock:K.number(S.p,{fallback:1,min:0,max:1})*16,p:1,t:0});

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
