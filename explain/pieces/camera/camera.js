/* EXPLAIN.camera.make(spec), .beats(times,{every:1,offset:0}), .draw(ctx,V,o).
   A library camera for the 1280x720 design frame. cam.view(V,t,layer='action')
   returns a view; cam.inspect(t) returns framing/target boxes for review.
   spec={shots:[{at,frame,move:{kind:'cut'|'push'|'pan'|'follow'|'hold',dur,arrive}}],
   place:{piece,V,o},shake:[{at,amp,dur}],seed:1,depth:{back:1,action:1,front:1.15}}.
   Frames: 'wide', {mark}, {part:[name,id],data,o,V}, {mover:drawOptions}, {box:[x,y,w,h]}.
   Frame pad is design units; zoom is an absolute scale, constrained to 1..4 and fit.
   Optional spec.safe and shot.safe={top:0,right:0,bottom:0,left:0} reserve design-screen
   insets; shot fields override camera defaults. inspect(t).safe reports actual fit.
   draw options: {cam,t:0,p:1,alpha:1,labels:true,highlight,parts,only,except}.
   Parts: frame, target, thirds, title. No blur, rotation, frame history or global patching.
   See docs/camera/ASSETS-CAMERA.md for limits and placement composition. */
(function () {
  'use strict';
  const EX=window.EXPLAIN, F=window.FLAT, P=EX.parts, I=Object.freeze({ox:0,oy:0,s:1});
  const W=1280,H=720;
  const fail=s=>{throw new Error('camera: '+s);};
  const finite=(x,name)=>Number.isFinite(x)?x:fail(name+' must be finite');
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function copy(x) {
    if(Array.isArray(x))return x.map(copy);
    if(x && typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,copy(v)]));
    return x;
  }
  function box(b) {
    const r=Array.isArray(b)?{x:b[0],y:b[1],w:b[2],h:b[3]}:{...b};
    for(const k of ['x','y','w','h'])finite(r[k],'box.'+k);
    if(r.w<0||r.h<0)fail('negative box size');
    return r;
  }
  function bounded(v) {
    const s=clamp(v.s,1,4);
    return {ox:clamp(v.ox,W-W*s,0),oy:clamp(v.oy,H-H*s,0),s};
  }
  const framed=v=>({x:-v.ox/v.s,y:-v.oy/v.s,w:W/v.s,h:H/v.s});
  function safeInsets(base={},overrides={}) {
    const s={top:0,right:0,bottom:0,left:0,...base,...overrides};
    for(const k of Object.keys(s)) {
      if(!['top','right','bottom','left'].includes(k))fail('unknown safe inset '+k);
      if(finite(s[k],'safe.'+k)<0)fail('safe insets must be nonnegative');
    }
    if(s.left+s.right>=W||s.top+s.bottom>=H)fail('safe insets must leave a positive frame');
    return s;
  }
  function safeReport(v,b,pad,insets) {
    const overflow={
      top:Math.max(0,insets.top-(v.oy+(b.y-pad)*v.s)),
      right:Math.max(0,v.ox+(b.x+b.w+pad)*v.s-(W-insets.right)),
      bottom:Math.max(0,v.oy+(b.y+b.h+pad)*v.s-(H-insets.bottom)),
      left:Math.max(0,insets.left-(v.ox+(b.x-pad)*v.s))
    };
    return {insets:{...insets},fits:Object.values(overflow).every(n=>n<=1e-7),overflow};
  }
  function constrainSafe(v,b,pad,safe,include=null) {
    if(!Object.values(safe).some(n=>n>0))return v;
    const z=v.s;
    const constrain=(value,size,start,length,low,high,base)=>{
      let lo=Math.max(size-size*z,low-(start-pad)*z);
      let hi=Math.min(0,size-high-(start+length+pad)*z);
      if(include) {
        if(lo>hi)lo=hi=clamp((lo+hi)/2,size-size*z,0);
        // Never correct the underlying motion abruptly: include its current
        // position while acquiring. Once it fits, this is the true safe interval.
        lo=Math.min(lo,base);hi=Math.max(hi,base);
      }
      return lo<=hi?clamp(value,lo,hi):value;
    };
    return {ox:constrain(v.ox,W,b.x,b.w,safe.left,safe.right,include?.ox),
      oy:constrain(v.oy,H,b.y,b.h,safe.top,safe.bottom,include?.oy),s:z};
  }
  function anchorContext() {
    // A private paint sink: execute the public mover's actual solve/draw path,
    // without allocating parts geometry or painting a second person. Never shared
    // across queries. Explicit methods keep unsupported Canvas calls visible.
    const noop=()=>{},ctx={canvas:{width:W,height:H},globalAlpha:1},stack=[];
    for(const key of ['beginPath','closePath','moveTo','lineTo','bezierCurveTo','quadraticCurveTo',
      'arc','arcTo','ellipse','rect','roundRect','fill','stroke','clip','fillRect','strokeRect',
      'translate','rotate','scale','transform','setTransform','resetTransform','setLineDash','fillText','strokeText'])ctx[key]=noop;
    ctx.save=()=>stack.push({...ctx});
    ctx.restore=()=>{const s=stack.pop();if(s)Object.assign(ctx,s);};
    ctx.getTransform=()=>({a:1,b:0,c:0,d:1,e:0,f:0});
    ctx.getLineDash=()=>[];
    ctx.measureText=s=>({width:String(s).length*16});
    ctx.createLinearGradient=ctx.createRadialGradient=()=>({addColorStop:noop});
    return ctx;
  }
  function make(spec={}) {
    // Snapshot author inputs. No last-view cache: every query evaluates the same timeline.
    spec=copy(spec);
    const defaultSafe=safeInsets(spec.safe);
    const depth={back:1,action:1,front:1.15,...spec.depth};
    if(depth.back!==1||depth.action!==1||Object.keys(depth).some(k=>!['back','action','front'].includes(k)))fail('only front may have parallax; no far layer');
    if(!Number.isFinite(depth.front)||depth.front<1||depth.front>1.5)fail('front depth must be 1..1.5');
    const place=spec.place;
    function target(frame,t) {
      if(frame==='wide')return {x:0,y:0,w:W,h:H};
      if(!frame||typeof frame!=='object')fail('frame required');
      if(frame.box)return box(frame.box);
      if(frame.mark) {
        const d=frame.place||place;
        if(!d)fail('mark needs spec.place or frame.place');
        const api=typeof d.piece==='string'?EX[d.piece]:d.piece;
        const m=api?.marks(d.V||I,d.o||{})[frame.mark];
        if(!m)fail('unknown mark '+frame.mark);
        return {x:m.x,y:m.y,w:0,h:0};
      }
      if(frame.part) {
        const [name,id]=frame.part;
        // Capture in design space, including the optional piece placement.
        // This also keeps screen-unit part offsets faithful to the actual call.
        const records=frame.data===undefined?P.list(name,frame.V||I,frame.o||{}):P.list(name,frame.V||I,frame.data,frame.o||{});
        const r=records.find(p=>p.id===id);
        if(!r)fail('unknown part '+name+'/'+id);
        return {...r.box};
      }
      if(frame.mover) {
        let a;
        const o={...frame.mover,t};
        if(P.active(o)||o.highlight)P.capture(c=>{a=EX.mover.draw(c,I,o);});
        else a=EX.mover.draw(anchorContext(),I,o);
        // Use the public mover result, including its native track and floor conversion.
        // The floor anchor removes gait bob; a symmetric finite window smooths motion
        // without a stateful spring or a second path calculation.
        const h=a.floor?.height || (frame.mover.height??300);
        const feet=a.floor?.point || [(a.feet.L[0]+a.feet.R[0])/2,(a.feet.L[1]+a.feet.R[1])/2];
        return {x:feet[0]-h*.42,y:feet[1]-h*1.12,w:h*.84,h:h*1.17};
      }
      fail('unknown frame');
    }
    function aim(frame,t,smooth=false,safe=defaultSafe) {
      let b=target(frame,t);
      if(smooth&&frame.mover) {
        const a=target(frame,t-.12),c=target(frame,t+.12);
        b=Object.fromEntries(['x','y','w','h'].map(k=>[k,(a[k]+2*b[k]+c[k])/4]));
      }
      if(frame==='wide')return {v:{...I},target:b,pad:0};
      const pad=finite(frame.pad??32,'pad');
      if(pad<0)fail('pad must be nonnegative');
      const width=W-safe.left-safe.right,height=H-safe.top-safe.bottom;
      const fit=Math.min(width/Math.max(1,b.w+2*pad),height/Math.max(1,b.h+2*pad));
      const requested=finite(frame.zoom??(frame.mark?2:fit),'zoom');
      const z=clamp(Math.min(requested,fit),1,4);
      const v=bounded({ox:safe.left+width/2-(b.x+b.w/2)*z,oy:safe.top+height/2-(b.y+b.h/2)*z,s:z});
      // Intersect legal world coverage with target/padding containment. Keep
      // zoom and edges authoritative when the intervals do not intersect.
      return {v:constrainSafe(v,b,pad,safe),target:b,pad};
    }
    const shots=(spec.shots||[]).map((s,i,all)=>{
      finite(s.at,'shot.at');
      if(i&&s.at<=all[i-1].at)fail('shots must be in strictly increasing time order');
      const m=typeof s.move==='string'?{kind:s.move}:s.move||{kind:'cut'};
      const kind=m.kind||'push';
      if(!['cut','push','pan','follow','hold'].includes(kind))fail('unknown move '+kind);
      const end=m.arrive??s.arrive??(s.at+(m.dur??s.dur??1));
      if(!['cut','hold'].includes(kind)&&(!Number.isFinite(end)||end-s.at<.5))fail('moves need at least 0.5 seconds; arrive must follow at');
      // Static target is frozen at its arrival time; only follow resamples motion.
      const safe=safeInsets(defaultSafe,s.safe);
      return {...s,kind,end,safe,goal:kind==='hold'?null:aim(s.frame,kind==='cut'?s.at:end,kind==='follow',safe)};
    });
    const impacts=(spec.shake||[]).map((q,i)=>{
      finite(q.at,'shake.at');finite(q.amp,'shake.amp');finite(q.dur,'shake.dur');
      if(q.amp<0||q.amp>12||q.dur<.2)fail('shake amp must be 0..12, dur at least 0.2');
      const r=F.rng((spec.seed??1)+i*997);
      return {...q,fx:5+r()*2,fy:6+r()*2,phase:r()*Math.PI*2};
    });
    const safeJoins=shots.filter((s,i)=>s.kind!=='cut'&&
      [s.safe,shots[i-1]?.safe||defaultSafe].some(q=>Object.values(q).some(n=>n>0))).map(s=>s.at);
    function state(index,t) {
      if(index<0)return {v:{...I},target:{x:0,y:0,w:W,h:H}};
      const s=shots[index];
      if(s.kind==='cut')return s.goal;
      if(s.kind==='hold')return s.from||state(index-1,s.at);
      const to=s.kind==='follow'?aim(s.frame,t,true,s.safe):s.goal;
      if(t>=s.end)return to;
      const from=s.from||state(index-1,s.at);
      const v=EX.motion.camera([{t:s.at,V:from.v,mode:s.kind==='pan'?'pan':'zoom'},
        {t:s.end,V:to.v}],t);
      return {v:bounded(v),target:to.target,pad:to.pad};
    }
    // Resolve incoming endpoints once during compilation, never from frame history.
    shots.forEach((s,i)=>{s.from=state(i-1,s.at);});
    function inspect(t=0) {
      finite(t,'time');
      let i=shots.length-1;
      while(i>=0&&shots[i].at>t)i--;
      const a=state(i,t),v={...a.v};
      let dx=0,dy=0;
      for(const q of impacts) {
        const u=(t-q.at)/q.dur;
        if(u<=0||u>=1)continue;
        const e=Math.sin(Math.PI*u)*(1-u)*(1-u)*q.amp;
        dx+=e*Math.sin((t-q.at)*q.fx*Math.PI*2+q.phase);
        dy+=e*Math.sin((t-q.at)*q.fy*Math.PI*2+q.phase/2);
      }
      // Safe constraints can change at a new target. Bring shake smoothly to
      // zero on both sides of such non-cut joins, so its clamp cannot pop.
      const gate=safeJoins.reduce((g,at)=>Math.min(g,F.ease.inOut(clamp(Math.abs(t-at)/.2,0,1))),1);
      v.ox+=clamp(dx,-12,12)*gate;v.oy+=clamp(dy,-12,12)*gate;
      const shot=shots[i],safe=shot?.safe||defaultSafe;
      let action=bounded(v);
      // Reduce shake at safe boundaries, but never snap an acquiring shot into
      // place. Its continuous incoming composition may still be outside the band.
      if(impacts.length)action=constrainSafe(action,a.target,a.pad??0,safe,a.v);
      return {view:action,box:framed(action),target:{...a.target},shot:i,
        safe:safeReport(action,a.target,a.pad??0,safe)};
    }
    function view(V,t=0,layer='action') {
      if(!['back','action','front'].includes(layer))fail('unknown layer '+layer);
      finite(V.ox,'V.ox');finite(V.oy,'V.oy');finite(V.s,'V.s');
      if(V.s<=0)fail('V.s must be positive');
      let v=inspect(t).view;
      if(layer==='front') {
        // Magnify only displacement from a centred view, never the floor or zoom.
        const cx=W*(1-v.s)/2,cy=H*(1-v.s)/2;
        v=bounded({ox:cx+(v.ox-cx)*depth.front,oy:cy+(v.oy-cy)*depth.front,s:v.s});
      }
      if(v.ox===0&&v.oy===0&&v.s===1)return V;
      return {ox:V.ox+v.ox*V.s,oy:V.oy+v.oy*V.s,s:V.s*v.s};
    }
    return Object.freeze({view,inspect});
  }
  function beats(times,{every=1,offset=0}={}) {
    if(!Number.isInteger(every)||every<1||!Number.isInteger(offset)||offset<0)fail('every is positive and offset is a nonnegative beat index');
    times.forEach((t,i)=>{finite(t,'beat');if(i&&t<=times[i-1])fail('beats must strictly increase');});
    return times.filter((_,i)=>i>=offset&&(i-offset)%every===0);
  }
  function draw(ctx,V,o={}) {
    const a=(o.cam||make()).inspect(o.t??0),b=a.box;
    ctx.save();
    try {
      ctx.translate(V.ox,V.oy);ctx.scale(V.s,V.s);
      const paint=(id,kind,fn)=>P.part(ctx,id,kind,()=>{
        ctx.save();try{ctx.globalAlpha*=(o.alpha??1)*F.ease.out(P.progress(o.p??1));
          ctx.strokeStyle=P.hot(id,o.highlight===true||o.highlight===id)?F.C.coral:F.C.amberCore;
          ctx.lineWidth=2;fn();}finally{ctx.restore();}
      });
      paint('frame','region',()=>ctx.strokeRect(b.x,b.y,b.w,b.h));
      paint('target','mark',()=>{const r=a.target,x=r.x+r.w/2,y=r.y+r.h/2;
        ctx.strokeRect(r.x,r.y,r.w,r.h);ctx.beginPath();ctx.moveTo(x-9,y);ctx.lineTo(x+9,y);ctx.moveTo(x,y-9);ctx.lineTo(x,y+9);ctx.stroke();});
      paint('thirds','group',()=>{ctx.beginPath();for(const q of [1/3,2/3]){
        ctx.moveTo(b.x+b.w*q,b.y);ctx.lineTo(b.x+b.w*q,b.y+b.h);
        ctx.moveTo(b.x,b.y+b.h*q);ctx.lineTo(b.x+b.w,b.y+b.h*q);}ctx.stroke();});
      if(o.labels!==false)paint('title','title',()=>{ctx.fillStyle=F.C.amberCore;ctx.font=F.font(24,600);ctx.fillText('Camera framing',b.x+12,b.y+30);});
    } finally {ctx.restore();}
  }
  const api={make,beats,draw};
  P.attach(api,'camera');EX.camera=api;EX.pieces.camera=api;
})();
