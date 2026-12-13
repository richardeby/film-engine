/* Mental-model pack helpers: EXPLAIN.modelsKit. Requires FLAT, film.js, parts.js.
   Local 1280x720 coordinates; transparent surroundings; no other pack dependency.
   Common draw(ctx,V,o): V={ox:0,oy:0,s:1}, o={p:1,t:0,alpha:1,labels:true,
   highlight:null,parts,only,except}. highlight: exact ID string, array or map.
   All paint belongs to a semantic part. Groups never gate or fade their children:
   progress/highlight resolve inside every painted leaf, including text rows.
   t moves reading cues / emphasis only, never counts or causal simulation time. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,F=window.FLAT,EX=window.EXPLAIN,P=EX.parts,C=F.C,H={};
  H.amount=v=>v===true?1:v===false?0:K.unit(v,0);
  H.on=(s,id)=>typeof s.highlight==='string'?+(s.highlight===id):
    Array.isArray(s.highlight)?+s.highlight.includes(id):
    s.highlight&&typeof s.highlight==='object'?K.unit(s.highlight[id],0):0;
  H.group=(ctx,id,kind,fn)=>P.part(ctx,id,kind,fn);
  H.paint=function(ctx,s,id,kind,fn,i=0,n=1){
    return P.part(ctx,id,kind,()=>{
      // NaN asks for an explicit scoped override without the legacy zero-build
      // fallback that would also reveal unselected siblings at piece p=0.
      const scoped=P.progress(NaN),q=K.unit(Number.isFinite(scoped)?scoped:F.stagger(s.p,i,n,.45));
      const hi=H.amount(P.hot(id,H.on(s,id)));
      ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn(q,hi);}finally{ctx.restore();}
    });
  };
  H.text=function(ctx,s,id,text,x,y,o={}){
    
    H.group(ctx,id,o.kind||'label',()=>String(text).split('\n').forEach((line,i)=>
      H.paint(ctx,s,'line-'+i,'row',(q,hi)=>{
        if(q>0)F.label(ctx,line,x,y+i*(o.leading||43),q,{size:o.size||36,weight:o.weight||600,
          align:o.align||'left',color:hi?C.coral:(o.color||C.text),shadow:false});
      },o.i||0,o.n||1)));
  };
  H.heading=(ctx,s,title,sub)=>{ if (s.labels === false) return ; 
    H.text(ctx,s,'title',title,52,60,{size:44,kind:'title'});
    H.text(ctx,s,'subtitle',sub,52,108,{color:C.textDim});
  };
  H.note=(ctx,s,text)=>{ if (s.labels === false) return ; return H.text(ctx,s,'limitation',text,52,648,{color:C.textDim,leading:42}); };
  H.box=function(ctx,x,y,w,h,color=C.tealDk,stroke){
    ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fillStyle=color;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  };
  H.line=function(ctx,pts,color=C.blueLt,width=4,dash=[]){
    ctx.save();try{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
      ctx.beginPath();F.line(ctx,pts);ctx.stroke();}finally{ctx.restore();}
  };
  H.dot=function(ctx,x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fillStyle=color;ctx.fill();};
  H.card=function(ctx,s,id,x,y,w,h,label,o={}){
    H.group(ctx,id,'card',()=>{
      H.paint(ctx,s,'surface','region',(q,hi)=>{
        if(q>0){
          const fill=K.unit(o.fill);
          // not yet in EXPLAIN.kit: a card's authored result fills upward inside its retained surface.
          if(fill<1){
            H.box(ctx,x,y,w,h,F.mixHex(C.ink,o.color||C.tealDk,.45),hi?C.coral:undefined);
            if(fill<=0)return;
            ctx.save();ctx.beginPath();ctx.rect(x,y+h*(1-fill),w,h*fill);ctx.clip();
          }
          H.box(ctx,x,y,w,h,o.color||C.tealDk,hi?C.coral:undefined);
          if(fill<1)ctx.restore();
        }
      },o.i||0,o.n||1);
      const rows=String(label).split('\n').length;
      H.text(ctx,s,'caption',label,x+w/2,y+h/2-(rows-1)*21.5+12,{align:'center',i:o.i,n:o.n});
    });
  };
  H.arrow=function(ctx,s,id,pts,o={}){
    H.paint(ctx,s,id,'edge',(q,hi)=>{
      F.arrow(ctx,pts,F.ease.out(q),{color:hi?C.coral:(o.color||C.blueLt),width:4,head:11,smooth:false,dash:o.dash});
      if(q===1&&o.cue!==false){const a=F.at(F.poly(pts),F.mod(s.t/4,1));H.dot(ctx,a[0],a[1],5,C.amber);}
    },o.i||0,o.n||1);
  };
  H.badge=function(ctx,s,id,x,y,text,color=C.amber){
    H.group(ctx,id,'mark',()=>{
      H.paint(ctx,s,'disc','mark',(q,hi)=>{if(q>0)H.dot(ctx,x,y,26,hi?C.coral:color);});
      H.text(ctx,s,'caption',text,x,y+12,{align:'center',color:C.ink});
    });
  };
  H.error=function(ctx,s,message){ if (s.labels === false) return {error:message}; H.text(ctx,s,'error',message,70,300,{color:C.coral});return {error:message};};
  H.register=function(name,body,extra={}){
    if(!/^models[A-Z]/.test(name)||EX[name])throw Error('Invalid or occupied models name: '+name);
    const api=Object.assign({},extra,{draw(ctx,V,o={}){
      o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
      const s=Object.assign({},o,{p:K.unit(o.p),t:K.num(o.t,0),labels:o.labels!==false});
      const scale=K.num(V.s,1);
      ctx.save();try{
        ctx.translate(K.num(V.ox,0),K.num(V.oy,0));ctx.scale(scale>0?scale:1,scale>0?scale:1);
        ctx.globalAlpha*=K.unit(o.alpha);ctx.lineCap='round';ctx.lineJoin='round';
        return body(ctx,s);
      }finally{ctx.restore();}
    }});
    P.attach(api,name);
    const controlled=api.draw;
    api.draw=function(ctx,V,o={}){
      o=o&&typeof o==='object'?o:{};
      const h=o.highlight;
      if(h!==null&&h!==undefined){
        const entries=typeof h==='string'?[[h,1]]:Array.isArray(h)?h.map(id=>[id,1]):typeof h==='object'?Object.entries(h):[];
        const parts=Object.assign({},o.parts);
        for(const [id,value] of entries)parts[id]=Object.assign({highlight:H.amount(value)},parts[id]);
        return controlled(ctx,V,Object.assign({},o,{highlight:null,parts}));
      }
      return controlled(ctx,V,o);
    };
    EX[name]=api;EX.pieces[name]=api;
  };
  EX.modelsKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
