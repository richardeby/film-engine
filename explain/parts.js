/* Movable parts. No canvas calls on the ordinary path. See PARTS.md.
   Scratch measurement is geometric, not a pixel segmentation or a raster clip. */
(function (global) {
  'use strict';
  const EX = global.EXPLAIN, F = global.FLAT;
  const contexts = new WeakMap(), originals = new WeakMap();
  const I = [1, 0, 0, 1, 0, 0], finite = (x, d = 0) => Number.isFinite(x) ? x : d;
  const kinds = new Set('card row cell node edge label region bar mark axis legend title group'.split(' '));
  const mul = (a, b) => [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  const point = (m, p) => [m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]];
  const rectangle = b => [[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h],[b.x,b.y]];
  function bounds(points) {
    const a = points.filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]));
    if (!a.length) return {x:0,y:0,w:0,h:0};
    const xs=a.map(p=>p[0]),ys=a.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);
    return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y};
  }
  const union = (a,b) => !a ? b : bounds(rectangle(a).concat(rectangle(b)));
  const intersect = (a,b) => {if(!b)return a;const x=Math.max(a.x,b.x),y=Math.max(a.y,b.y);return {x,y,w:Math.max(0,Math.min(a.x+a.w,b.x+b.w)-x),h:Math.max(0,Math.min(a.y+a.h,b.y+b.h)-y)};};
  const active = o => !!(o && (o.parts != null || o.only != null || o.except != null));
  const defaults = {globalAlpha:1,globalCompositeOperation:'source-over',font:'10px sans-serif',fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',miterLimit:10,textAlign:'start',textBaseline:'alphabetic',shadowBlur:0,shadowOffsetX:0,shadowOffsetY:0,shadowColor:'rgba(0,0,0,0)',filter:'none',lineDashOffset:0};
  let current = null;
  function metrics(s, value, native) {
    if (native) { native.font=s.font; native.textAlign=s.textAlign; native.textBaseline=s.textBaseline; return native.measureText(String(value)); }
    const px=+(s.font.match(/([\d.]+)px/)||[])[1]||10, width=Array.from(String(value)).length*px*0.55;
    return {width,actualBoundingBoxAscent:px*0.8,actualBoundingBoxDescent:px*0.2};
  }
  let metricsContext;
  function scratchMetrics() {
    if (metricsContext !== undefined) return metricsContext;
    if (typeof global.OffscreenCanvas === 'function') return metricsContext = new global.OffscreenCanvas(1,1).getContext('2d', {willReadFrequently:true});
    if (global.document && typeof global.document.createElement === 'function') {
      const canvas=global.document.createElement('canvas'); canvas.width=canvas.height=1;
      return metricsContext = canvas.getContext('2d', {willReadFrequently:true});
    }
    return metricsContext = null;
  }
  function makeContext(env, native, initial) {
    let s=Object.assign({},defaults,initial && initial.s), m=initial ? initial.m.slice() : I.slice(), clip=null, path=[], pathOps=[], stack=[];
    const textContext = native || scratchMetrics();
    if (native && !initial) {for(const k of Object.keys(defaults)){try { if(native[k]!==undefined)s[k]=native[k]; } catch (_) {}}
      try {const t=native.getTransform();m=[t.a,t.b,t.c,t.d,t.e,t.f];} catch (_) {}}
    env.initial={s:Object.assign({},s),m:m.slice()};
    const mapped = (x,y) => point(m,[x,y]);
    const add = (x,y) => path.push(mapped(x,y));
    const extra = () => env.stack.length ? env.stack[env.stack.length-1].matrix : I;
    const gradients=new WeakMap();
    // Highlight decoration is separate from source ink. Recolouring every
    // primitive collapses the contrast of filled cards, text and inner marks.
    const opacity=value=>{
      if(value&&typeof value==='object')return value.stops?Math.max(0,...value.stops.map(opacity)):1;
      if(typeof value!=='string')return 1;
      if(value==='transparent')return 0;
      const hex=value.match(/^#(?:[\da-f]{6}([\da-f]{2})|[\da-f]{3}([\da-f]))$/i);
      if(hex)return parseInt(hex[1]||hex[2]+hex[2],16)/255;
      const alpha=value.match(/(?:,|\/)\s*([\d.]+)(%)?\s*\)$/);
      return /^(?:rgba|hsla)\(|\//.test(value)&&alpha?F.clamp(+alpha[1]/(alpha[2]?100:1)):1;
    };
    const sync = () => {if(native)native.setTransform(...mul(extra(),m));};
    const eligible = () => {
      const n=env.stack[env.stack.length-1];
      if (!n) return env.o.only == null && !(env.o.p===0&&Object.values(env.o.parts||{}).some(v=>v&&Number.isFinite(v.p)));
      const unbuilt=env.o.p===0&&!Number.isFinite(n.progress)&&Object.values(env.o.parts||{}).some(v=>v&&Number.isFinite(v.p));
      return !n.hidden && !unbuilt && (env.o.only == null || n.chain.some(id=>env.o.only.map(String).includes(id)));
    };
    function paint(b, name, args) {
      const node=env.stack[env.stack.length-1];
      if(env.measure&&!node&&!env.unowned&&s.globalAlpha>0)env.unownedPaints++;
      if(b && env.measure && s.globalAlpha>0) {
        b=intersect(b,clip);
        if(node)for(const id of node.chain){const n=env.byId.get(id);if(n)n.box=union(n.box,b);}
      }
      if(native && eligible()) {
        // A primitive may be labelled after its path was constructed. Rebuild
        // that path under the part's screen transform, not a pixel clip.
        if((name==='fill'||name==='stroke')&&node&&node.matrix.some((v,i)=>v!==I[i])){
          native.beginPath();for(const op of pathOps){native.setTransform(...mul(node.matrix,op.m));native[op.name](...op.args);}sync();
        }
        const a=(node ? node.alpha*(Number.isFinite(node.progress)?F.ease.out(F.clamp(node.progress)):1) : 1) *
          ((name==='fillText'||name==='strokeText') ? F.clamp(finite(env.o.partTextAlpha,1)) : 1);
        if(node&&node.highlight&&!node.nativeHighlight&&b&&name!=='clearRect'){
          const alpha=s.globalAlpha*a*opacity(s[name.startsWith('stroke')?'strokeStyle':'fillStyle'])*F.clamp(finite(+node.highlight,1));
          if(alpha>0){
            // Group inherited highlights once, but respect explicit child
            // overrides, native highlight handlers, only/except and hiding.
            const owner=node.chain.slice().reverse().map(id=>env.byId.get(id)).find(n=>n.override.highlight!==undefined)||node;
            const box=bounds(rectangle(intersect(b,clip)).map(p=>point(node.matrix,p)));
            const prior=env.highlights.get(owner.id);
            env.highlights.set(owner.id,{box:union(prior&&prior.box,box),alpha:Math.max(prior?prior.alpha:0,alpha)});
          }
        }
        if(a!==1){native.save();native.globalAlpha=s.globalAlpha*a;native[name](...args);native.restore();}
        else native[name](...args);
      }
    }
    const methods={
      save(){stack.push({s:Object.assign({},s),m:m.slice(),clip:clip&&Object.assign({},clip)});if(native)native.save();},
      restore(){const old=stack.pop();if(old){s=old.s;m=old.m;clip=old.clip;}if(native){native.restore();sync();}},
      getTransform(){return {a:m[0],b:m[1],c:m[2],d:m[3],e:m[4],f:m[5]};},
      translate(x,y){m=mul(m,[1,0,0,1,x,y]);if(native)native.translate(x,y);},
      scale(x,y){m=mul(m,[x,0,0,y,0,0]);if(native)native.scale(x,y);},
      rotate(a){m=mul(m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0]);if(native)native.rotate(a);},
      transform(...a){m=mul(m,a);if(native)native.transform(...a);},
      setTransform(...a){if(typeof a[0]==='object'){const q=a[0];a=[q.a,q.b,q.c,q.d,q.e,q.f];}m=a.slice();sync();},
      resetTransform(){m=I.slice();sync();},
      beginPath(){path=[];pathOps=[];if(native)native.beginPath();},
      closePath(){if(native)native.closePath();},
      moveTo(x,y){add(x,y);if(native)native.moveTo(x,y);},
      lineTo(x,y){add(x,y);if(native)native.lineTo(x,y);},
      bezierCurveTo(...a){
        const p0=path[path.length-1]||mapped(a[0],a[1]),p1=mapped(a[0],a[1]),p2=mapped(a[2],a[3]),p3=mapped(a[4],a[5]);
        const ts=[0,1];for(let axis=0;axis<2;axis++){const A=-p0[axis]+3*p1[axis]-3*p2[axis]+p3[axis],B=2*(p0[axis]-2*p1[axis]+p2[axis]),C=p1[axis]-p0[axis],d=B*B-4*A*C;if(Math.abs(A)<1e-12){if(B)ts.push(-C/B);}else if(d>=0)ts.push((-B+Math.sqrt(d))/(2*A),(-B-Math.sqrt(d))/(2*A));}
        for(const t of ts.filter(t=>t>=0&&t<=1).sort((a,b)=>a-b)){const u=1-t;path.push([0,1].map(k=>u*u*u*p0[k]+3*u*u*t*p1[k]+3*u*t*t*p2[k]+t*t*t*p3[k]));}if(native)native.bezierCurveTo(...a);
      },
      quadraticCurveTo(...a){const p0=path[path.length-1]||mapped(a[0],a[1]),p1=mapped(a[0],a[1]),p2=mapped(a[2],a[3]),ts=[0,1];for(let k=0;k<2;k++){const d=p0[k]-2*p1[k]+p2[k];if(d)ts.push((p0[k]-p1[k])/d);}for(const t of ts.filter(t=>t>=0&&t<=1).sort((a,b)=>a-b))path.push([0,1].map(k=>(1-t)**2*p0[k]+2*(1-t)*t*p1[k]+t*t*p2[k]));if(native)native.quadraticCurveTo(...a);},
      arc(x,y,r,start,end,ccw){methods.ellipse(x,y,r,r,0,start,end,ccw,true);if(native)native.arc(x,y,r,start,end,ccw);},
      ellipse(x,y,rx,ry,rotation,start,end,ccw,internal){
        let span=end-start;if(Math.abs(span)>=Math.PI*2)span=ccw?-Math.PI*2:Math.PI*2;else if(ccw&&span>0)span-=Math.PI*2;else if(!ccw&&span<0)span+=Math.PI*2;
        const n=Math.max(1,Math.ceil(Math.abs(span)/0.025));
        for(let i=0;i<=n;i++){const a=start+span*i/n,u=rx*Math.cos(a),v=ry*Math.sin(a);add(x+u*Math.cos(rotation)-v*Math.sin(rotation),y+u*Math.sin(rotation)+v*Math.cos(rotation));}
        if(native&&!internal)native.ellipse(x,y,rx,ry,rotation,start,end,ccw);
      },
      arcTo(x1,y1,x2,y2,r){add(x1,y1);add(x2,y2);if(native)native.arcTo(x1,y1,x2,y2,r);},
      rect(x,y,w,h){rectangle({x,y,w,h}).forEach(p=>add(...p));if(native)native.rect(x,y,w,h);},
      roundRect(x,y,w,h,r){rectangle({x,y,w,h}).forEach(p=>add(...p));if(native)native.roundRect(x,y,w,h,r);},
      fill(...a){paint(bounds(path),'fill',a);},
      stroke(...a){const b=bounds(path),pad=s.lineWidth/2*Math.max(Math.hypot(m[0],m[1]),Math.hypot(m[2],m[3]));paint({x:b.x-pad,y:b.y-pad,w:b.w+2*pad,h:b.h+2*pad},'stroke',a);},
      clip(...a){clip=intersect(bounds(path),clip);if(native)native.clip(...a);},
      measureText(value){return metrics(s,value,textContext);},
      setLineDash(a){s.dash=a.slice();if(native)native.setLineDash(a);},
      getLineDash(){return (s.dash||[]).slice();},
    };
    for(const name of ['fillRect','strokeRect','clearRect'])methods[name]=(...a)=>paint(bounds(rectangle({x:a[0],y:a[1],w:a[2],h:a[3]}).map(p=>point(m,p))),name,a);
    for(const name of ['fillText','strokeText'])methods[name]=(value,x,y,max)=>{
      const t=metrics(s,value,textContext),px=+(s.font.match(/([\d.]+)px/)||[])[1]||10,w=Math.min(t.width,finite(max,Infinity));
      const left=['center'].includes(s.textAlign)?w/2:['right','end'].includes(s.textAlign)?w:0;
      const up=s.textBaseline==='top'?0:s.textBaseline==='middle'?px/2:s.textBaseline==='bottom'?px:t.actualBoundingBoxAscent||px*.8;
      const b=bounds(rectangle({x:x-left,y:y-up,w,h:(t.actualBoundingBoxAscent||px*.8)+(t.actualBoundingBoxDescent||px*.2)}).map(p=>point(m,p)));
      paint(b,name,max===undefined?[value,x,y]:[value,x,y,max]);
    };
    for(const name of ['createLinearGradient','createRadialGradient','createConicGradient'])methods[name]=(...a)=>{const real=native?native[name](...a):null,value={stops:[],addColorStop(offset,color){value.stops.push(color);if(real)real.addColorStop(offset,color);}};if(real)gradients.set(value,real);return value;};
    for(const name of ['moveTo','lineTo','bezierCurveTo','quadraticCurveTo','arc','arcTo','ellipse','rect','roundRect','closePath']){const fn=methods[name];methods[name]=(...args)=>{if(!(name==='ellipse'&&args[8]))pathOps.push({name,args:args.slice(),m:m.slice()});return fn(...args);};}
    const proxy=new Proxy({}, {get(_,k){if(k==='canvas')return native?native.canvas:{width:1280,height:720};if(k in methods)return methods[k];if(k in s)return s[k];throw Error('parts: unsupported Canvas2D member '+String(k));},set(_,k,v){s[k]=v;if(native)native[k]=v&&typeof v==='object'&&gradients.has(v)?gradients.get(v):v;return true;}});
    contexts.set(proxy,env);env.sync=sync;env.matrix=()=>m.slice();return proxy;
  }
  function transform(box, o) {
    const origin=Array.isArray(o.origin)?o.origin:[o.origin&&o.origin.x,o.origin&&o.origin.y];
    const x=finite(origin[0],box.x+box.w/2),y=finite(origin[1],box.y+box.h/2),a=finite(o.rotate),s=finite(o.scale,1),c=Math.cos(a)*s,d=Math.sin(a)*s;
    return [c,d,-d,c,x+finite(o.dx)-c*x+d*y,y+finite(o.dy)-d*x-c*y];
  }
  function environment(o,measure,known) {return {o:o||{},measure,known:known||new Map(),nodes:[],byId:new Map(),stack:[],counts:new Map(),highlights:new Map(),inside:false,unownedPaints:0,unresolvedParents:[]};}
  function highlightOutlines(ctx,env){
    if(!env.highlights.size)return;
    ctx.save();
    try{
      ctx.setTransform(...I);ctx.globalCompositeOperation='source-over';
      ctx.shadowBlur=0;ctx.shadowOffsetX=ctx.shadowOffsetY=0;ctx.shadowColor='rgba(0,0,0,0)';ctx.filter='none';
      ctx.setLineDash([]);ctx.lineDashOffset=0;ctx.lineJoin='round';
      for(const {box:b,alpha} of env.highlights.values()){
        // The inner edge is two screen pixels outside the measured paint.
        // strokeRect leaves the caller's current path intact.
        ctx.globalAlpha=alpha;ctx.strokeStyle='#111827';ctx.lineWidth=6;
        ctx.strokeRect(b.x-5,b.y-5,b.w+10,b.h+10);
        ctx.strokeStyle='#ff6b57';ctx.lineWidth=2;
        ctx.strokeRect(b.x-5,b.y-5,b.w+10,b.h+10);
      }
    }finally{ctx.restore();}
  }
  function execute(env,ctx,fn) {const old=current;current=env;try{return fn(ctx);}finally{current=old;}}
  const P={};
  P.active=active;
  P.original=fn=>originals.get(fn)||fn;
  P.progress=p=>{if(!current)return p;const n=current.stack.at(-1);if(n&&Number.isFinite(n.progress))return F.clamp(n.progress);if(n&&p<=0&&Object.values(current.o.parts||{}).some(v=>v&&Number.isFinite(v.p)))return 1;return p;};
  P.hot=(id,value)=>{if(!current)return value;const o=current.o.parts||{},n=current.stack[current.stack.length-1];
    if(n&&n.highlight!==undefined){n.nativeHighlight=true;return n.highlight;}
    if(o[id]&&o[id].highlight!==undefined){if(n)n.nativeHighlight=true;return o[id].highlight;}
    return value;};
  P.build=p=>current&&Object.values(current.o.parts||{}).some(v=>v&&Number.isFinite(v.p))?1:p;
  P.enabled=ctx=>!!contexts.get(ctx);
  P.diagnostics=ctx=>{const e=contexts.get(ctx);return e?{unownedPaints:e.unownedPaints,openParts:e.stack.length,unresolvedParents:e.unresolvedParents.map(x=>({...x}))}:null;};
  function enter(ctx,meta){
    const env=contexts.get(ctx);if(!env)return null;
    const parent=meta.parent===null?null:meta.parent!==undefined?env.nodes.find(n=>n.id===meta.parent):env.stack[env.stack.length-1],base=String(meta.id),stem=meta.absolute?base:parent?parent.id+'/'+base:base;
    const prior=meta.reuse?env.byId.get(stem):null;
    const count=env.counts.get(stem)||0;if(!prior)env.counts.set(stem,count+1);const id=prior?stem:count?stem+'~'+(count+1):stem;
    if(meta.parent!=null&&!parent&&!env.unresolvedParents.some(x=>x.id===id&&x.parent===String(meta.parent)))
      env.unresolvedParents.push({id,parent:String(meta.parent)});
    const override=(env.o.parts||{})[id]||{},chain=(parent?parent.chain:[]).concat(id);
    const known=env.known.get(id),box=meta.box||(known&&known.box)||{x:0,y:0,w:0,h:0};
    const ancestor=parent?parent.matrix:I,matrix=mul(transform(bounds(rectangle(box).map(p=>point(ancestor,p))),override),ancestor);
    const node={id,kind:kinds.has(meta.kind)?meta.kind:'group',label:String(meta.label==null?base:meta.label),parent:meta.parent===undefined?(parent?parent.id:null):meta.parent,z:env.nodes.length,box:null,outline:meta.path,anchor:meta.anchor,override,chain,matrix,
      progress:Number.isFinite(override.p)?override.p:parent&&parent.progress,highlight:override.highlight===undefined?(parent?parent.highlight:undefined):override.highlight,nativeHighlight:override.highlight===undefined&&parent?parent.nativeHighlight:false,
      alpha:(parent?parent.alpha:1)*F.clamp(finite(override.alpha,1)),hidden:!!(parent&&parent.hidden)||!!override.hide||(env.o.except||[]).map(String).includes(id)};
    const record=prior||node;if(!prior){env.nodes.push(record);env.byId.set(id,record);}env.stack.push(record);if(!env.measure)env.sync();
    return {env,node:record,meta,box};
  }
  function leave(token){if(!token)return;const {env,node,meta,box}=token;
    if(meta.box)node.box=meta.box;if(!node.box)node.box={x:box.x,y:box.y,w:0,h:0};env.stack.pop();if(!env.measure)env.sync();
  }
  P.begin=(ctx,id,kind,label,parent)=>enter(ctx,{id,kind,label,parent});
  P.end=leave;
  // Temporary ink has no semantic owner. Keep it measurable by callers that
  // wrap individual paints (e.g. scene framing), but not by enclosing parts.
  P.unowned=function(ctx,drawFn){
    const env=contexts.get(ctx);
    if(!env)return drawFn(ctx);
    const stack=env.stack,unowned=env.unowned;env.stack=[];env.unowned=true;
    try {if(!env.measure)env.sync();return drawFn(ctx);}
    finally {env.stack=stack;env.unowned=unowned;if(!env.measure)env.sync();}
  };
  P.wrap=function(ctx,o,meta,drawFn){
    const env=contexts.get(ctx);
    if(env&&!env.inside&&active(o))return P.run(ctx,o,c=>P.wrap(c,null,meta,drawFn));
    if(!env&&!active(o))return drawFn(ctx);
    if(!env)return P.run(ctx,o,c=>P.wrap(c,null,meta,drawFn));
    const token=enter(ctx,meta);try{return execute(env,ctx,()=>drawFn(ctx));}finally{leave(token);}
  };
  P.part=(ctx,id,kind,drawFn,label)=>P.wrap(ctx,null,{id,kind,label},drawFn);
  P.link=(ctx,id,kind,parent,drawFn,label)=>P.wrap(ctx,null,{id,kind,label,parent},drawFn);
  P.named=(ctx,id,kind,parent,drawFn,label)=>P.wrap(ctx,null,{id,kind,label,parent,absolute:true},drawFn);
  P.fragment=(ctx,id,kind,parent,drawFn,label)=>P.wrap(ctx,null,{id,kind,label,parent,absolute:true,reuse:true},drawFn);
  P.semantic=(ctx,id,drawFn)=>{const e=contexts.get(ctx);return e&&e.stack.some(n=>n.id===id)?drawFn():P.fragment(ctx,id,'region',null,drawFn);};
  P.items=(ctx,id,kind,item,drawFn)=>P.fragment(ctx,id,kind,null,()=>P.part(ctx,'item-'+item,kind,drawFn));
  P.outline=(ctx,path)=>{const env=contexts.get(ctx),node=env&&env.stack.at(-1);if(node){node.outline=path.map(p=>point(env.matrix(),p));node.box=bounds(node.outline);node.authoredOutline=true;}};
  P.leaf=(ctx,id,kind,drawFn,label)=>{const env=contexts.get(ctx);return env&&env.stack.length&&kind!=='label'&&kind!=='title'?drawFn():P.part(ctx,id,kind,drawFn,label);};
  P.decorate=function(object,key,describe,leaf=false,indices={}){const original=object[key];object[key]=function(...args){const ctx=args[0];if(!contexts.has(ctx))return original.apply(this,args);const [id,kind,label]=describe(args);return (leaf?P.leaf:P.part)(ctx,id,kind,()=>{if(indices.p!=null)args[indices.p]=P.progress(args[indices.p]);if(indices.state!=null){const s=args[indices.state]||{};args[indices.state]=Object.assign({},s,{p:P.progress(s.p)});}return original.apply(this,args);},label);};originals.set(object[key],original);};
  P.run=function(ctx,o,drawFn){
    const existing=contexts.get(ctx);
    if(existing&&existing.inside)return drawFn(ctx);
    if(!existing&&!active(o))return drawFn(ctx);
    if(existing){const old=existing.o;existing.o=o||{};existing.inside=true;try{return execute(existing,ctx,drawFn);}finally{existing.o=old;existing.inside=false;}}
    const initial={s:{},m:I.slice()};for(const k of Object.keys(defaults)){try{if(ctx[k]!==undefined)initial.s[k]=ctx[k];}catch(_){}}try{const t=ctx.getTransform();initial.m=[t.a,t.b,t.c,t.d,t.e,t.f];}catch(_){}
    const measured=environment(o,true),scratch=makeContext(measured,null,initial), result=execute(measured,scratch,c=>{measured.inside=true;return drawFn(c);});
    const known=new Map(measured.nodes.map(n=>[n.id,n]));
    const rendered=environment(o,false,known),proxy=makeContext(rendered,ctx);rendered.inside=true;
    execute(rendered,proxy,drawFn);highlightOutlines(ctx,rendered);return result;
  };
  P.capture=function(drawFn){
    const env=environment({},true),ctx=makeContext(env,null);execute(env,ctx,drawFn);
    const byId=new Map(env.nodes.map(n=>[n.id,n]));
    const matrix=n=>{if(n.finalMatrix)return n.finalMatrix;const ancestor=n.parent&&byId.has(n.parent)?matrix(byId.get(n.parent)):I,box=n.box||{x:0,y:0,w:0,h:0};return n.finalMatrix=mul(transform(bounds(rectangle(box).map(p=>point(ancestor,p))),n.override),ancestor);};
    const reports=env.nodes.map(n=>{n.matrix=matrix(n);const b=n.box||{x:0,y:0,w:0,h:0},raw=n.outline||rectangle(b),path=raw.map(p=>point(n.matrix,p));if(path.length&&String(path[0])!==String(path[path.length-1]))path.push(path[0].slice());
      return {id:n.id,kind:n.kind,label:n.label,box:bounds(path),path,anchor:point(n.matrix,n.anchor||[b.x+b.w/2,b.y+b.h/2]),parent:n.parent,z:n.z};});
    // A child's own displacement can extend beyond its parent's intrinsic box.
    // Keep that aggregate envelope useful to callers arranging whole groups.
    const reportById=new Map(reports.map(p=>[p.id,p]));
    for(const child of reports.slice().reverse()){const parent=reportById.get(child.parent);if(parent&&(child.box.w||child.box.h)){const merged=union(parent.box,child.box);if(['x','y','w','h'].some(k=>Math.abs(merged[k]-parent.box[k])>1e-7)){parent.box=merged;parent.path=rectangle(merged);}}}
    return reports;
  };
  P.list=(name,V,data,o)=>{const piece=EX[name];if(!piece||typeof piece.draw!=='function')throw Error('parts.list: no draw method for '+name);return P.capture(ctx=>o===undefined?piece.draw(ctx,V,data):piece.draw(ctx,V,data,o));};
  P.attach=function(api,name,optionIndex=2,methods=['draw']){
    for(const key of methods){const original=api[key];if(typeof original!=='function')continue;
      const wrapped=function(...args){const ctx=args[0],o=args[optionIndex]||{};return P.run(ctx,o,c=>{const copy=args.slice();copy[0]=c;return original.apply(this,copy);});};
      originals.set(wrapped,original);api[key]=wrapped;
    }return api;
  };
  P.clip=function(ctx,o,meta,drawFn){return P.wrap(ctx,o,meta,c=>{c.save();try{const source=c.getTransform();c.resetTransform();c.beginPath();F.line(c,meta.path||rectangle(meta.box));c.closePath();c.clip();c.setTransform(source);return drawFn(c);}finally{c.restore();}});};
  P.debug=function(ctx,parts){ctx.save();try{ctx.lineWidth=1;ctx.font='12px sans-serif';ctx.textAlign='left';ctx.textBaseline='bottom';for(const p of parts){ctx.strokeStyle='#ff6b57';ctx.beginPath();F.line(ctx,p.path);ctx.closePath();ctx.stroke();ctx.fillStyle='#fff1cf';ctx.fillText(p.id,p.box.x,p.box.y-2);}}finally{ctx.restore();}};
  P.bounds=bounds;
  EX.parts=P;
})(window);
