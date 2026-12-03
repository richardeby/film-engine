/* EXPLAIN.musicKit: music-pack helpers; requires FLAT, film.js and parts.js.
   No other pack dependency. All pieces draw(ctx,V,o), V={ox:0,oy:0,s:1}.
   Common o={p:1,t:0,alpha:1,labels:true,highlight}; p reveals, never changes data.
   highlight is a local part name, array, or {name:0..1}; exact nested IDs use
   parts[id].highlight. Shapes and labels resolve progress inside their scopes.
   Labels are 36 design px or larger. Container scopes never gate their children.
   See docs/music/ASSETS-MUSIC.md and FACTS-MUSIC.md. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, P=EX.parts, C=F.C, H={};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num=(v,d=0)=>typeof v==='number'&&Number.isFinite(v)?v:d;
  H.clamp=(v,d=0,lo=0,hi=1)=>F.clamp(H.num(v,d),lo,hi);
  H.int=(v,d,lo,hi)=>Math.round(H.clamp(v,d,lo,hi));
  H.fmt=(v,d=2)=>Number(v.toFixed(d)).toString();
  H.time=o=>H.num(o.t);
  H.high=(o,id)=>typeof o.highlight==='string'?+(o.highlight===id):
    Array.isArray(o.highlight)?+o.highlight.includes(id):H.clamp(o.highlight&&o.highlight[id]);
  H.color=(base,hot)=>F.mixHex(base,C.coral,H.clamp(hot));
  H.stage=(ctx,V,o,fn)=>{
    V=V||{};ctx.save();
    try {ctx.translate(H.num(V.ox),H.num(V.oy));const s=H.clamp(V.s,1,.01,100);
      ctx.scale(s,s);ctx.globalAlpha*=H.clamp(o.alpha,1);ctx.lineCap='round';ctx.lineJoin='round';fn();
    } finally {ctx.restore();}
  };
  H.part=(ctx,o,id,kind,fn)=>P.part(ctx,id,kind,()=>{
    const p=H.clamp(P.progress(o.p),1),hot=H.clamp(P.hot(id,H.high(o,id)));
    return fn(p,hot);
  });
  H.ink=(ctx,p,fn)=>{ctx.save();try{ctx.globalAlpha*=F.ease.out(p);if(p>0)fn();}finally{ctx.restore();}};
  H.line=(ctx,points,color=C.blueLt,width=3,p=1,dash=[])=>{
    if(p<=0||points.length<2)return;ctx.save();try{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
      ctx.beginPath();F.line(ctx,F.sub(F.poly(points),0,F.ease.out(p)));ctx.stroke();}finally{ctx.restore();}
  };
  H.box=(ctx,x,y,w,h,color,p=1,r=16)=>H.ink(ctx,p,()=>{ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();});
  H.dot=(ctx,x,y,r,color,p=1)=>H.ink(ctx,p,()=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();});
  H.arrow=(ctx,a,b,color,p=1)=>F.arrow(ctx,[a,b],F.ease.out(p),{color,width:4,head:12});
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text=(ctx,o,id,text,x,y,extra={})=>H.part(ctx,o,id,'label',(p,hot)=>{
    F.label(ctx,String(text),x,y,p,{size:36,shadow:false,...extra,color:H.color(extra.color||C.text,hot)});
  });
  H.title=(ctx,o,title,sub)=>H.part(ctx,o,'title','title',()=>{
    H.annotation(ctx,o,'heading',title,56,66,{size:44});
    if(sub)H.annotation(ctx,o,'subtitle',sub,56,119,{color:C.textDim});
  });
  H.note=(ctx,o,text)=>H.annotation(ctx,o,'note',text,56,682,{color:C.textDim});
  H.error=(ctx,o,message)=>{H.title(ctx,o,'Music asset: check options','Unsupported musical state.');H.annotation(ctx,o,'error',message,56,300,{color:C.coral});return {error:message};};
  H.pulse=o=>.5+.5*Math.sin(F.TAU*H.time(o)/2);
  H.display=s=>String(s).replaceAll('#','♯').replaceAll('b','♭');
  H.register=(name,api)=>{
    if(!name.startsWith('music')||EX[name]||EX.pieces[name])throw Error('Music registration collision: '+name);
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;
  };
  const naturals={C:0,D:2,E:4,F:5,G:7,A:9,B:11},letters='CDEFGAB';
  H.parseNote=name=>{
    const m=typeof name==='string'&&/^([A-G])([#b]?)$/.exec(name);
    return m?{letter:m[1],pc:F.mod(naturals[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),12)}:null;
  };
  H.scale=(tonic='C',mode='major')=>{
    const root=H.parseNote(tonic);
    if(!root||!['major','natural-minor'].includes(mode))return {error:'Use an A–G tonic with optional # or b; major or natural-minor.'};
    const steps=mode==='major'?[2,2,1,2,2,2,1]:[2,1,2,2,1,2,2],offsets=[0];
    steps.forEach(n=>offsets.push(offsets.at(-1)+n));
    const notes=offsets.map((n,i)=>{const l=letters[(letters.indexOf(root.letter)+i)%7];
      const d=F.mod(root.pc+n-naturals[l]+6,12)-6;
      return l+(d>0?'#'.repeat(d):'b'.repeat(-d));});
    return {tonic,mode,steps,offsets,notes};
  };
  H.noteSymbol=(ctx,x,y,value,color,p=1)=>H.ink(ctx,p,()=>{
    const open=value>=2,whole=value===4,rx=whole?22:18,ry=12;
    ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,-.25,0,F.TAU);if(open)ctx.stroke();else ctx.fill();
    if(!whole){H.line(ctx,[[x+16,y-3],[x+16,y-78]],color,4);
      const flags=value===.5?1:value===.25?2:0;
      for(let i=0;i<flags;i++){ctx.beginPath();ctx.moveTo(x+16,y-78+i*18);ctx.bezierCurveTo(x+55,y-58+i*18,x+45,y-42+i*18,x+32,y-30+i*18);ctx.bezierCurveTo(x+40,y-49+i*18,x+24,y-52+i*18,x+16,y-55+i*18);ctx.fill();}
    }
  });
  if(EX.musicKit)throw Error('Music helper collision');EX.musicKit=H;
})();
