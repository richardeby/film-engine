/* EXPLAIN.objectKit source painters: extracted closure dependencies only.
   Private implementation for obj* pieces. Load after objects/_helpers.js.
   Every public piece is defined in a category file. No move registration or body solver. */
(function(){'use strict';const OBJ41=window.EXPLAIN.objectKit;
// Painter extraction: scenes/musicvideo/moves/phonecall.js; sha256 f92c5c1c288b22f852718d760d12ab42068935dfd9c16987e49d0aeb0096560b
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx, X, at, right, up, w, h, col, pass, inset=0) {
    const c=X.p(at), a=X.p.dir(right), b=X.p.dir(up), sc=X.px;
    function path(k,dx,dy) {
      const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[c[0]+dx+(a[0]*w*i+b[0]*h*j)*sc*k/2,c[1]+dy+(a[1]*w*i+b[1]*h*j)*sc*k/2]);
      const mix=(a,b,t)=>[U.lerp(a[0],b[0],t),U.lerp(a[1],b[1],t)];
      let v=mix(pts[3],pts[0],.85);ctx.moveTo(...v);
      for(let i=0;i<4;i++){const q=pts[i],n=pts[(i+1)%4];ctx.quadraticCurveTo(...q,...mix(q,n,.15));ctx.lineTo(...mix(q,n,.85));}
      ctx.closePath();
    }
    if(pass==='rim'){path(1,X.ro[0],X.ro[1]);return;}
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1,0,0);OBJ41.ink(ctx,X,"surface-12",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.91,X.S.light[0]*sc*.002,X.S.light[1]*sc*.002);OBJ41.ink(ctx,X,"surface-13",()=>ctx.fill());
    if(inset){ctx.fillStyle='#9be9ed';ctx.beginPath();path(inset,0,0);OBJ41.ink(ctx,X,"screen-14",()=>ctx.fill());}
  }
if (!F.PROPS.phone) F.PROPS.phone={pts:['at'],draw(ctx,it,X,pass){
    panel(ctx,X,it.at,it.right||[.9,0,-.44],it.up||[0,1,0],.058,.105,it.col||'#7757db',pass,it.screenOn===false?0:.74);
  }};
})();
// Painter extraction: scenes/musicvideo/moves/texting.js; sha256 1ad00fe27a974fea9bf7a574c58c4ef4636203ae537651784950c6d11fa4678e
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx, X, at, right, up, w, h, col, pass, inset=0) {
    const c=X.p(at), a=X.p.dir(right), b=X.p.dir(up), sc=X.px;
    function path(k,dx,dy) {
      const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[c[0]+dx+(a[0]*w*i+b[0]*h*j)*sc*k/2,c[1]+dy+(a[1]*w*i+b[1]*h*j)*sc*k/2]);
      const mix=(a,b,t)=>[U.lerp(a[0],b[0],t),U.lerp(a[1],b[1],t)];
      let v=mix(pts[3],pts[0],.85);ctx.moveTo(...v);
      for(let i=0;i<4;i++){const q=pts[i],n=pts[(i+1)%4];ctx.quadraticCurveTo(...q,...mix(q,n,.15));ctx.lineTo(...mix(q,n,.85));}
      ctx.closePath();
    }
    if(pass==='rim'){path(1,X.ro[0],X.ro[1]);return;}
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1,0,0);OBJ41.ink(ctx,X,"surface-12",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.91,X.S.light[0]*sc*.002,X.S.light[1]*sc*.002);OBJ41.ink(ctx,X,"surface-13",()=>ctx.fill());
    if(inset){ctx.fillStyle='#9be9ed';ctx.beginPath();path(inset,0,0);OBJ41.ink(ctx,X,"screen-14",()=>ctx.fill());}
  }
if (!F.PROPS.phone) F.PROPS.phone={pts:['at'],draw(ctx,it,X,pass){
    panel(ctx,X,it.at,it.right||[.9,0,-.44],it.up||[0,1,0],.058,.105,it.col||'#7757db',pass,.74);
  }};
})();
// Painter extraction: scenes/musicvideo/moves/laptop.js; sha256 ae05d330245952bcf85fb239e3c798f2bafa14945595d22241cd0d5325e6f08b
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx, X, at, right, up, w, h, col, pass, inset=0) {
    const c=X.p(at), a=X.p.dir(right), b=X.p.dir(up), sc=X.px;
    function path(k,dx,dy) {
      const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[c[0]+dx+(a[0]*w*i+b[0]*h*j)*sc*k/2,c[1]+dy+(a[1]*w*i+b[1]*h*j)*sc*k/2]);
      const mix=(a,b,t)=>[U.lerp(a[0],b[0],t),U.lerp(a[1],b[1],t)];
      let v=mix(pts[3],pts[0],.85);ctx.moveTo(...v);
      for(let i=0;i<4;i++){const q=pts[i],n=pts[(i+1)%4];ctx.quadraticCurveTo(...q,...mix(q,n,.15));ctx.lineTo(...mix(q,n,.85));}
      ctx.closePath();
    }
    if(pass==='rim'){path(1,X.ro[0],X.ro[1]);return;}
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1,0,0);OBJ41.ink(ctx,X,"surface-12",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.91,X.S.light[0]*sc*.002,X.S.light[1]*sc*.002);OBJ41.ink(ctx,X,"surface-13",()=>ctx.fill());
    if(inset){ctx.fillStyle='#9be9ed';ctx.beginPath();path(inset,0,0);OBJ41.ink(ctx,X,"screen-14",()=>ctx.fill());}
  }
F.PROPS.laptop={pts:['at'],draw(ctx,it,X,pass){
    const c=it.at;
    OBJ41.child(ctx,X,"body-18",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[0,-.005,0]),size:[.18,.01,.26],col:'#516ab4'},Y,pass),"box");
    panel(ctx,X,c,[0,0,1],[1,0,0],.26,.18,'#6487db',pass);
    panel(ctx,X,V.add(c,[.115,.085*(it.open===undefined?1:it.open),0]),[0,0,1],(it.open===undefined||it.open===1?[.28,.96,0]:[Math.cos(it.open*1.287),Math.sin(it.open*1.287),0]),.26,.175,'#6651be',pass,.82);
    if(pass==='fill'){
      // Small blank keys, no glyphs.
      for(let row=0;row<3;row++)for(let col=0;col<7;col++)
        panel(ctx,X,V.add(c,[-.035+row*.025,.004,(col-3)*.029]),[0,0,1],[1,0,0],.021,.017,'#c1daf5',pass);
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/drinkcoffee.js; sha256 84aa273fd651ad5f343d5b21aacd0a5e27fc62d3a7ac7f801a0e3cb1f51be8d5
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.cup={pts:['at'],draw(ctx,it,X,pass){
    const up=it.up||[0,1,0],right=[0,0,1],forward=V.norm(V.cross(up,right)),c=it.at,r=.035,h=.065;
    const ring=(height,rad)=>Array.from({length:24},(_,i)=>X.p(V.addk(V.addk(V.addk(c,up,height),right,rad*Math.cos(TAU*i/24)),forward,rad*Math.sin(TAU*i/24))));
    const top=ring(h/2,r),bottom=ring(-h/2,r*.88);
    const poly=(pts,dx=0,dy=0)=>{pts.forEach((q,i)=>i?ctx.lineTo(q[0]+dx,q[1]+dy):ctx.moveTo(q[0]+dx,q[1]+dy));ctx.closePath();};
    // Convex silhouette of the two projected rings, including a tilted sip.
    const pts=[...top,...bottom].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    const half=points=>{const h=[];for(const q of points){while(h.length>1&&cross(h[h.length-2],h[h.length-1],q)<=0)h.pop();h.push(q);}return h;};
    const all=[...half(pts).slice(0,-1),...half(pts.slice().reverse()).slice(0,-1)];
    const handle=Array.from({length:17},(_,i)=>V.addk(V.addk(c,right,.038+.024*Math.sin(Math.PI*i/16)),up,.025*Math.cos(Math.PI*i/16)));
    for(let i=0;i<16;i++)OBJ41.child(ctx,X,"handle-13",Y=>F.PROPS.stick.draw(ctx,{a:handle[i],b:handle[i+1],r:.006,col:'#f6b747',shine:false},Y,pass),"stick");
    if(pass==='rim'){poly(all,...X.ro);return;}
    const col=it.col||'#f5b640';ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();poly(all);OBJ41.ink(ctx,X,"surface-15",()=>ctx.fill());
    for(let i=0;i<24;i++){
      const j=(i+1)%24,q=[top[i],top[j],bottom[j],bottom[i]];
      const norm=X.p.dir(V.addk(V.mul(right,Math.cos(TAU*(i+.5)/24)),forward,Math.sin(TAU*(i+.5)/24)));
      if(norm[2]>0)continue;
      ctx.fillStyle=U.mix(col,X.S.shade,.12+.32*Math.max(0,-norm[0]*X.S.light[0]-norm[1]*X.S.light[1]));
      ctx.beginPath();poly(q);OBJ41.ink(ctx,X,"surface-21",()=>ctx.fill());
    }
    ctx.fillStyle='#6d3544';ctx.beginPath();poly(ring(-h/2+h*(it.level===undefined?1:it.level)+.001,r*.78));OBJ41.ink(ctx,X,"liquid-23",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/sweep.js; sha256 a82f0e4a34f1db883dfd2660346332185cc9f55932ca66d00a32b4472067eb16
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.broom={pts:['a','b'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.009,col:'#dc8b52'},Y,pass),"stick");
    const c=it.a;
    // Rounded bristle bundles, all with their bottom exactly at floor level.
    for(let j=-5;j<=5;j++)OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[0,.025,j*.014]),b:V.add(c,[.015,-.024,j*.016]),r:.006,col:j%2?'#ffbf55':'#ee944d',shine:false},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[0,.024,-.083]),b:V.add(c,[0,.024,.083]),r:.014,col:'#b45191'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/stirpot.js; sha256 cfba96217cacbcc9c80f381b1b0d6be7531556ce2b08fd04d8e721c416955486
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.pot={pts:['at'],draw(ctx,it,X,pass){
    const c=X.p(it.at),r=.079*X.px,h=.065*X.px;
    const path=(k,dx,dy)=>{ctx.moveTo(c[0]+dx-r*k,c[1]+dy-h*.3);ctx.lineTo(c[0]+dx-r*k,c[1]+dy+h*.35);ctx.quadraticCurveTo(c[0]+dx,c[1]+dy+h*.8,c[0]+dx+r*k,c[1]+dy+h*.35);ctx.lineTo(c[0]+dx+r*k,c[1]+dy-h*.3);ctx.ellipse(c[0]+dx,c[1]+dy-h*.3,r*k,r*.28,0,0,Math.PI,true);ctx.closePath();};
    for(const sg of [-1,1]) OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,.015,sg*.07]),b:V.add(it.at,[0,.015,sg*.125]),r:.012,col:'#7356bf'},Y,pass),"stick");
    if(pass==='rim'){path(1,...X.ro);return;}
    ctx.fillStyle=U.mix('#eb7377',X.S.shade,.45);ctx.beginPath();path(1,0,0);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    ctx.fillStyle='#eb7377';ctx.beginPath();path(.9,X.S.light[0]*r*.05,X.S.light[1]*r*.05);OBJ41.ink(ctx,X,"surface-8",()=>ctx.fill());
    ctx.fillStyle='#f3bd66';ctx.beginPath();ctx.ellipse(c[0],c[1]-h*.3,r*.86,r*.24,0,0,TAU);OBJ41.ink(ctx,X,"liquid-9",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hammernail.js; sha256 6c8273637ffa665939317c9d9e53f5d9b1a9c77ff46f1f601bfbb78f5895f2db
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
if(!F.PROPS.nailClaw)F.PROPS.nailClaw={pts:['at'],draw(ctx,it,X,pass){
    for(const z of [-.009,.009]){
      const a=V.addk(it.at,it.axis,.025),b=V.addk(V.add(a,[0,0,z]),it.back,.045);
      OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:V.add(a,[0,0,z]),b,r:.008,col:'#9baac4'},Y,pass),"stick");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/saw.js; sha256 010ffb11cddeeb69ab5e91a4eab0383b8ff4ac2eed0905afcaa6be276e37cf25
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
if(!F.PROPS.workSawBlade)F.PROPS.workSawBlade={pts:['a','b'],draw(ctx,it,X,pass){
    // A tapered steel blade, with small triangular teeth on its lower edge.
    const d=V.sub(it.b,it.a),pts=[it.a,V.add(it.b,[0,-.012,0]),V.add(it.b,[0,-.046,0])];
    for(let i=12;i>=0;i--){const q=V.addk(it.a,d,i/12);pts.push(V.add(q,[0,-.046-(i%2?.008:0),0]));}
    const path=(dx=0,dy=0)=>{pts.map(q=>X.p(q)).forEach((q,i)=>i?ctx.lineTo(q[0]+dx,q[1]+dy):ctx.moveTo(q[0]+dx,q[1]+dy));ctx.closePath();};
    if(pass==='rim'){path(...X.ro);return;}
    ctx.fillStyle='#667d9d';ctx.beginPath();path();OBJ41.ink(ctx,X,"surface-8",()=>ctx.fill());
    OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.a,[0,-.012,0]),b:V.add(it.b,[0,-.019,0]),r:.012,col:'#c2d7e5'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/drill.js; sha256 67dfa9946b2d5f44345913f13ae1ef9e0bd60b3dcdb842c77ea520391a43c65c
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
if(!F.PROPS.workDrillBody)F.PROPS.workDrillBody={pts:['at'],draw(ctx,it,X,pass){
    const c=it.at,d=it.axis;
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.block.draw(ctx,{at:c,axis:d,len:.12,r:.035,col:'#25bbb4',face:'#83e9d1'},Y,pass),"block");
    OBJ41.child(ctx,X,"body-5",Y=>F.PROPS.block.draw(ctx,{at:V.addk(c,d,.075),axis:d,len:.035,r:.021,col:'#60718d',face:'#bfd4dd'},Y,pass),"block");
    if(pass==='fill'){
      const radial=V.add(V.mul([0,1,0],Math.cos(it.spin)),V.mul(V.norm(V.cross(d,[0,1,0])),Math.sin(it.spin)));
      OBJ41.child(ctx,X,"handle-8",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(V.addk(c,d,.076),radial,.021),b:V.addk(V.addk(c,d,.093),radial,.021),r:.003,col:'#ffdb70'},Y,pass),"stick");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/sortline.js; sha256 a09e5173d01559fbf1d08b1274712addc1c073bdab47e074db990dbc85b3eeaf
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
const BLOCK=[[-.88,-1],[.75,-1],[1,-.65],[1,.85],[.7,1],[-.9,.88],[-1,.45],[-1,-.65]];
const LUMP=[[-1,-.30],[-.65,-.88],[-.12,-1],[.34,-.75],[.90,-.57],[1,.12],[.64,.78],[.10,1],[-.55,.70],[-.92,.30]];
if(!F.PROPS.sortMetalChunk)F.PROPS.sortMetalChunk={pts:['at'],draw(ctx,it,X,pass){
    if(it.visible===false)return;
    const c=X.p(it.at),r=(it.kind===3?.034:.032)*X.px,rot=(it.spin||0)+(it.kind===0?.18:0);
    const cs=Math.cos(rot),sn=Math.sin(rot),light=X.S.light,col=it.col;
    const xy=(x,y,k=1,dx=0,dy=0)=>[c[0]+r*k*(x*cs-y*sn)+dx,c[1]+r*k*(x*sn+y*cs)+dy];
    const poly=(points,k,dx,dy)=>{
      const q=points.map(a=>xy(a[0],a[1],k,dx,dy)),mix=(a,b,t)=>[U.lerp(a[0],b[0],t),U.lerp(a[1],b[1],t)];
      ctx.moveTo(...mix(q[q.length-1],q[0],.82));
      for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];ctx.quadraticCurveTo(...a,...mix(a,b,.18));ctx.lineTo(...mix(a,b,.82));}
      ctx.closePath();
    };
    if(pass==='rim'){if(it.kind===0||it.kind===3)poly(it.kind===0?BLOCK:LUMP,1,...X.ro);return;}
    const shade=U.mix(col,X.S.shade,.48),shine=U.mix(col,'#fff1cf',.65);
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    if(it.kind===1) {
      // A short, visibly bent bar with bright cut ends.
      const pts=[[-.70,-.72],[-.12,.70],[.72,-.15]];
      for(const [w,tone,off] of [[.40,shade,0],[.26,col,.07]]){
        ctx.strokeStyle=tone;ctx.lineWidth=r*w;ctx.beginPath();
        pts.forEach((p,i)=>{const a=xy(...p,1,light[0]*r*off,light[1]*r*off);i?ctx.lineTo(...a):ctx.moveTo(...a);});OBJ41.ink(ctx,X,"edge-23",()=>ctx.stroke());
      }
      ctx.strokeStyle=shine;ctx.lineWidth=r*.11;ctx.beginPath();ctx.moveTo(...xy(-.77,-.70));ctx.lineTo(...xy(-.59,-.78));OBJ41.ink(ctx,X,"edge-25",()=>ctx.stroke());
    } else if(it.kind===2) {
      // A thick ring: the belt remains visible through its centre.
      ctx.strokeStyle=shade;ctx.lineWidth=r*.32;ctx.beginPath();ctx.ellipse(c[0],c[1],r*.83,r*.83,rot,0,TAU);OBJ41.ink(ctx,X,"edge-28",()=>ctx.stroke());
      ctx.strokeStyle=col;ctx.lineWidth=r*.20;ctx.beginPath();ctx.ellipse(c[0]+light[0]*r*.05,c[1]+light[1]*r*.05,r*.83,r*.83,rot,0,TAU);OBJ41.ink(ctx,X,"edge-29",()=>ctx.stroke());
      ctx.strokeStyle=shine;ctx.lineWidth=r*.075;ctx.beginPath();ctx.arc(c[0],c[1],r*.83,Math.PI*1.10,Math.PI*1.65);OBJ41.ink(ctx,X,"edge-30",()=>ctx.stroke());
    } else {
      const shape=it.kind===0?BLOCK:LUMP;
      ctx.fillStyle=shade;ctx.beginPath();poly(shape,1,0,0);OBJ41.ink(ctx,X,"surface-33",()=>ctx.fill());
      ctx.fillStyle=col;ctx.beginPath();poly(shape,.82,light[0]*r*.12,light[1]*r*.12);OBJ41.ink(ctx,X,"surface-34",()=>ctx.fill());
      if(it.kind===3){
        ctx.fillStyle=U.mix(col,X.S.shade,.22);ctx.beginPath();ctx.moveTo(...xy(-.45,-.15));ctx.lineTo(...xy(.22,-.65));ctx.lineTo(...xy(.64,.33));ctx.lineTo(...xy(-.10,.55));ctx.closePath();OBJ41.ink(ctx,X,"surface-36",()=>ctx.fill());
      }
      ctx.strokeStyle=shine;ctx.lineWidth=Math.max(.6,r*.10);ctx.beginPath();ctx.moveTo(...xy(-.50,-.62));ctx.lineTo(...xy(.30,-.70));OBJ41.ink(ctx,X,"edge-38",()=>ctx.stroke());
    }
    ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/magnifier.js; sha256 46a921e1111f033fa0061eb3f27119730839b7a97d14f12626b86d9bc8105515
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
if(!F.PROPS.inspectLens)F.PROPS.inspectLens={pts:['at'],draw(ctx,it,X,pass){
    const r=.052,c=it.at,rt=V.norm([.92,0,-.39]),up=[0,1,0];
    if(pass==='rim')return;
    // Segmented ring projects correctly from both selected views, with translucent glass.
    const pts=Array.from({length:33},(_,i)=>V.addk(V.addk(c,rt,r*Math.cos(TAU*i/32)),up,r*Math.sin(TAU*i/32)));
    ctx.fillStyle='rgba(117,224,241,0.23)';ctx.beginPath();
    pts.forEach((q,i)=>{const a=X.p(q);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]);});ctx.closePath();OBJ41.ink(ctx,X,"surface-8",()=>ctx.fill());
    for(let i=0;i<32;i++)OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:pts[i],b:pts[i+1],r:.0055,col:i<16?'#ffe298':'#dc9b42',shine:false},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-10",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.023,.025,.01]),b:V.add(c,[.012,.035,-.005]),r:.003,col:'#d7fcff'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/whiteboard.js; sha256 cf9fedbed7311e140b188e2565da2d7dfb0a6ad9a2de3445ec4933c06237da5b
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
const at=[.21,.84,-.205];
const penPoint=s=>[.16+.16*s,.790+.015*Math.sin(TAU*3*s),-.185];
if(!F.PROPS.lessonInk)F.PROPS.lessonInk={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim'||it.alpha<=0)return;
    ctx.save();ctx.globalAlpha*=it.alpha;ctx.lineWidth=.005*X.px;ctx.strokeStyle='#7460d6';ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
    const n=Math.max(1,Math.ceil(it.progress*60));
    for(let i=0;i<=n;i++){const q=X.p(V.add(penPoint(it.progress*i/n),V.sub(it.at,at)));i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}
    OBJ41.ink(ctx,X,"edge-9",()=>ctx.stroke());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/pointer.js; sha256 0f0b442c15ba3c0cd299b559d2bd266026b35e3ee012e9399adde10593802c00
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
if(!F.PROPS.pointerDiagram)F.PROPS.pointerDiagram={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const a=it.at;
    for(const [dx,dy,col] of [[-.1,.07,'#efaa53'],[.07,.025,'#4bbab7'],[-.03,-.07,'#a47cda']]){
      OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(a,[dx-.035,dy,.019]),b:V.add(a,[dx+.035,dy+.014,.019]),r:.008,col},Y,pass),"stick");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/pourbeaker.js; sha256 a5f41b5b35706431ba58c1fd4eef48d64c502499f0e6f8211cb577b5a8995c8f
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
if(!F.PROPS.labGlass)F.PROPS.labGlass={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const up=it.up||[0,1,0],rt=V.norm([up[1],-up[0],0]),flask=it.flask;
    const outline=flask?[[-.017,.063],[.017,.063],[.017,.026],[.052,-.04],[.044,-.055],[-.044,-.055],[-.052,-.04],[-.017,.026]]:
      [[-.035,.05],[.035,.05],[.039,.04],[.032,-.05],[-.032,-.05]];
    const pts=outline.map(([x,y])=>X.p(V.addk(V.addk(it.at,rt,x),up,y)));
    const path=()=>{pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();};
    ctx.save();ctx.fillStyle='rgba(123,217,232,0.30)';ctx.beginPath();path();OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());ctx.clip();
    const ys=pts.map(p=>p[1]),xs=pts.map(p=>p[0]),top=Math.min(...ys),bottom=Math.max(...ys),left=Math.min(...xs),right=Math.max(...xs);
    const surface=bottom-(bottom-top)*it.level;
    ctx.fillStyle=it.col||'#d77bea';OBJ41.ink(ctx,X,"liquid-12",()=>ctx.fillRect(left,surface,right-left,bottom-surface+.01*X.px));
    ctx.fillStyle='rgba(234,249,255,0.32)';OBJ41.ink(ctx,X,"liquid-13",()=>ctx.fillRect(left+.007*X.px,top,.009*X.px,bottom-top));
    ctx.restore();
    ctx.strokeStyle='#86c6d8';ctx.lineWidth=.004*X.px;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();path();OBJ41.ink(ctx,X,"edge-15",()=>ctx.stroke());
  }};
if(!F.PROPS.labStream)F.PROPS.labStream={pts:['a','b'],draw(ctx,it,X,pass){
    if(pass==='rim'||it.flow<=0)return;
    const a=X.p(it.a),b=X.p(it.b),c=X.p(V.add(V.lerp(it.a,it.b,.5),[.025,.015,0]));
    ctx.save();ctx.globalAlpha*=it.flow;ctx.lineCap='round';
    for(const [width,col] of [[.007,'#92dee7'],[.003,'#e6b0fc']]){
      ctx.strokeStyle=col;ctx.lineWidth=width*X.px;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(c[0],c[1],b[0],b[1]);OBJ41.ink(ctx,X,"edge-22",()=>ctx.stroke());
    }ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/traceair.js; sha256 47bb8e76b02cdfd420ad32c74102afe16e94a83c9b9e4d77efd311221492920b
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
const finger=u=>[.24,.64+.115*Math.sin(TAU*u),.105+.115*Math.cos(TAU*u)];
if(!F.PROPS.explainTrail)F.PROPS.explainTrail={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    for(let i=0;i<24;i++){
      const t0=it.u-.24+.24*i/24,t1=it.u-.24+.24*(i+1)/24;
      const a=X.p(V.add(finger(t0),it.at)),b=X.p(V.add(finger(t1),it.at));
      ctx.strokeStyle=U.rgba('#8bebe2',.65*(i+1)/24);ctx.lineWidth=X.px*(.002+.003*i/24);
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);OBJ41.ink(ctx,X,"edge-10",()=>ctx.stroke());
    }ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/micrap.js; sha256 4576f7e8449fefa3a898111944f6c5cf79d3505828b74ab9d81dad17a93ba69a
(function(){
const F = OBJ41.core, U = F.U, V = U.v;
if (!F.PROPS.mic) F.PROPS.mic = {pts: ['at', 'tip'], draw(ctx, it, X, pass) {
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx, {a: it.at, b: it.tip, r: .012, col: '#6555a0'}, Y, pass),"stick");
    OBJ41.child(ctx,X,"detail-4",Y=>F.PROPS.ball.draw(ctx, {at: it.tip, r: .025, col: '#bfcddd', hi: '#edf6ff'}, Y, pass),"ball");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/footballthrow.js; sha256 606a2edbf8190e07eadc7faf4be83d38af4347a6ad4121a4d3d0f24476d492c3
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
if(!F.PROPS.spiralFootball)F.PROPS.spiralFootball={pts:['at'],draw(ctx,it,X,pass){
    const c=X.p(it.at),d=X.p.dir(it.axis||[1,0,0]),ang=Math.atan2(d[1],d[0]),r=.033*X.px;
    if(pass==='rim')return;
    ctx.save();ctx.translate(c[0],c[1]);ctx.rotate(ang);
    ctx.fillStyle='#783d36';ctx.beginPath();ctx.ellipse(0,0,r*1.65,r,0,0,U.TAU);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle='#d88b54';ctx.beginPath();ctx.ellipse(-r*.1,-r*.18,r*1.48,r*.73,0,0,U.TAU);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    // A plain rotating highlight makes the spiral readable without markings.
    ctx.fillStyle='#edb679';ctx.beginPath();ctx.ellipse(0,r*.48*Math.sin(it.spin||0),r*1.05,r*.12,0,0,U.TAU);OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/pipette.js; sha256 d88c0888fd2e73fd0db411342781234f933a7df693a919afb593012d7487be30
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.pipette_thumb={pts:['a','b'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.009,col:X.S.skin,shine:false},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/dig.js; sha256 36aab5c02adee6510ad03b02e630537f87aae78c22c5cb756724d19318df58aa
(function(){
const F=OBJ41.core,U=F.U,V=U.v,FLOOR=.063*.989/Math.hypot(.15,.989);
F.PROPS.dig_blade={pts:['at'],draw(ctx,it,X,pass){
    const right=V.norm(V.cross(it.up,[1,0,0]));
    const shape=[[-.046,.045],[.046,.045],[.05,-.025],[0,-.063],[-.05,-.025]];
    function path(scale,dx,dy){shape.forEach(([x,y],i)=>{const q=X.p(V.addk(V.addk(it.at,right,x*scale),it.up,y*scale));i?ctx.lineTo(q[0]+dx,q[1]+dy):ctx.moveTo(q[0]+dx,q[1]+dy);});ctx.closePath();}
    if(pass==='rim'){path(1,...X.ro);return;}
    ctx.fillStyle=U.mix('#58a8b9',X.S.shade,.4);ctx.beginPath();path(1,0,0);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    ctx.fillStyle='#70c8d0';ctx.beginPath();path(.83,X.S.light[0]*.002*X.px,X.S.light[1]*.002*X.px);OBJ41.ink(ctx,X,"surface-8",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/piano.js; sha256 4aa11357c3ee038e4173e0116a3394f88f2a0962ea22d321b73242c4238e746c
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.piano_keys={pts:['at'],draw(ctx,it,X,pass){
    const box=(off,size,col)=>OBJ41.child(ctx,X,"body-3",Y=>F.PROPS.box.draw(ctx,{at:V.add(it.at,off),size,col},Y,pass),"box");
    box([0,-.012,0],[.15,.024,.64],'#302b62');
    for(let i=0;i<21;i++)box([0,.002,(i-10)*.03],[.14,.008,.028],'#fff1d3');
    for(let i=0;i<20;i++)if(![2,6].includes(i%7))box([.035,.012,(i-9.5)*.03],[.075,.014,.014],'#292e50');
  }};
})();
// Painter extraction: scenes/musicvideo/moves/violin.js; sha256 6420aabeecb28f3670a048a908b61259005e01815acba0206adea92c67515ca2
(function(){
const F=OBJ41.core,U=F.U,V=U.v,H=V.norm([.15,.65,.745]);
const raw=[1,.06,-.24],N=V.norm(V.addk(raw,H,-V.dot(raw,H))),A=V.norm(V.cross(N,H)),B=A;
const HALF=[[-.10,0],[-.09,.033],[-.06,.047],[-.03,.041],[-.012,.023],[.012,.021],[.027,.035],[.058,.038],[.08,.024],[.085,0]];
const OUTLINE=HALF.concat(HALF.slice(1,-1).reverse().map(([x,y])=>[x,-y]));
F.PROPS.violin_body={pts:['at'],draw(ctx,it,X,pass){
    const at=it.at,col=it.col||'#e68a2e';
    // Two bouts and a narrow waist; the tilted soundboard reads from both views.
    const path=(offset,scale,ro)=>{const q=OUTLINE.map(([x,y])=>X.p(V.addk(V.addk(V.addk(at,H,offset),N,x*scale),A,y*scale)));ctx.moveTo(q[0][0]+ro[0],q[0][1]+ro[1]);for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];ctx.quadraticCurveTo(a[0]+ro[0],a[1]+ro[1],(a[0]+b[0])/2+ro[0],(a[1]+b[1])/2+ro[1]);}ctx.closePath();};
    if(pass==='rim')path(0,1,X.ro);
    else {ctx.fillStyle='#985137';ctx.beginPath();path(-.018,1,[0,0]);OBJ41.ink(ctx,X,"surface-10",()=>ctx.fill());ctx.fillStyle=col;ctx.beginPath();path(0,1,[0,0]);OBJ41.ink(ctx,X,"surface-10",()=>ctx.fill());ctx.fillStyle='#f8b454';ctx.beginPath();path(.001,.88,[0,0]);OBJ41.ink(ctx,X,"surface-10",()=>ctx.fill());}
    OBJ41.child(ctx,X,"handle-11",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(at,N,.02),b:V.addk(at,N,.245),r:.013,col:'#604065'},Y,pass),"stick");
    OBJ41.child(ctx,X,"body-12",Y=>F.PROPS.block.draw(ctx,{at:V.addk(at,N,.25),axis:[0,1,0],len:.025,r:.021,col:'#eea64e'},Y,pass),"block");
    if(pass==='fill')for(let k=-1.5;k<=1.5;k++)OBJ41.child(ctx,X,"handle-13",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(V.addk(V.addk(at,N,-.075),A,k*.004),H,.021),b:V.addk(V.addk(V.addk(at,N,.23),A,k*.003),H,.021),r:.001,col:'#ffe5a0'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/drumkit.js; sha256 2d779cccdaf3ab04ce7cca1e7bcc9a119bde732288aa564a64e94eec9f50ab96
(function(){
const F=OBJ41.core,U=F.U,V=U.v,HAT=[.12,.53,-.20],SNARE=[.14,.405,.11],TOM=[.29,.47,-.015],CRASH=[.24,.635,-.23];
const CIRCLE=Array.from({length:24},(_,i)=>[Math.cos(U.TAU*i/24),Math.sin(U.TAU*i/24)]);
F.PROPS.drumkit_drum={pts:['at'],draw(ctx,it,X,pass){
    const axis=it.axis||[0,1,0],depth=it.shell||.09;
    const a=V.norm(V.cross(axis,Math.abs(axis[1])>.8?[1,0,0]:[0,1,0])),b=V.cross(axis,a);
    const ring=(off,scale=1)=>CIRCLE.map(([c,s])=>X.p(V.addk(V.addk(V.addk(it.at,axis,off),a,c*it.r*scale),b,s*it.r*scale)));
    const top=ring(0),bottom=ring(-depth),col=it.col||'#e25172';
    const path=(q,off)=>{ctx.moveTo(q[0][0]+off[0],q[0][1]+off[1]);for(const p of q.slice(1))ctx.lineTo(p[0]+off[0],p[1]+off[1]);ctx.closePath();};
    const faces=CIRCLE.map((_,i)=>{const j=(i+1)%24;return [top[i],top[j],bottom[j],bottom[i]];});
    faces.sort((a,b)=>b.reduce((s,p)=>s+p[2],0)-a.reduce((s,p)=>s+p[2],0));
    for(const q of faces){if(pass==='rim'){path(q,X.ro);continue;}ctx.fillStyle=U.mix(col,X.S.shade,.18+.20*Math.abs((q[0][0]+q[1][0])/2-X.p(it.at)[0])/(it.r*X.px));ctx.beginPath();path(q,[0,0]);OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());}
    if(pass==='rim'){path(top,X.ro);return;}
    ctx.fillStyle='#a095bd';ctx.beginPath();path(top,[0,0]);OBJ41.ink(ctx,X,"surface-13",()=>ctx.fill());
    ctx.fillStyle='#f5e9d4';ctx.beginPath();path(ring(.001,.91),[0,0]);OBJ41.ink(ctx,X,"surface-14",()=>ctx.fill());
  }};
F.PROPS.drumkit_pedal={pts:['a','b'],draw(ctx,it,X,pass){
    const q=[V.add(it.a,[0,0,-.027]),V.add(it.b,[0,0,-.027]),V.add(it.b,[0,0,.027]),V.add(it.a,[0,0,.027])];
    const path=(points,off)=>{const p=points.map(X.p);ctx.moveTo(p[0][0]+off[0],p[0][1]+off[1]);for(const a of p.slice(1))ctx.lineTo(a[0]+off[0],a[1]+off[1]);ctx.closePath();};
    if(pass==='rim'){path(q,X.ro);return;}
    ctx.fillStyle='#504c79';ctx.beginPath();path(q.map(a=>V.add(a,[0,-.006,0])),[0,0]);OBJ41.ink(ctx,X,"surface-20",()=>ctx.fill());
    ctx.fillStyle='#a6b4d5';ctx.beginPath();path(q,[0,0]);OBJ41.ink(ctx,X,"surface-21",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/trumpet.js; sha256 4a23a1fe0fe4a43e35718b33049939a3980c13c31daba21869e2075414645bcb
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.trumpet_bell={pts:['at','tip'],draw(ctx,it,X,pass){
    const axis=V.norm(V.sub(it.tip,it.at)),side=V.norm(V.cross(axis,[0,1,0])),up=V.norm(V.cross(side,axis));
    const ring=(p,r)=>Array.from({length:24},(_,i)=>X.p(V.add(V.addk(p,up,r*Math.cos(U.TAU*i/24)),V.mul(side,r*Math.sin(U.TAU*i/24)))));
    const a=ring(it.at,.012),b=ring(it.tip,.059),col=it.col||'#f5ba3f';
    const path=(q,offset)=>{ctx.moveTo(q[0][0]+offset[0],q[0][1]+offset[1]);for(const p of q.slice(1))ctx.lineTo(p[0]+offset[0],p[1]+offset[1]);ctx.closePath();};
    for(let i=0;i<24;i++){
      const j=(i+1)%24,q=[a[i],a[j],b[j],b[i]];
      if(pass==='rim'){path(q,X.ro);continue;}
      ctx.fillStyle=U.mix(col,X.S.shade,.10+.32*(.5+.5*Math.sin(U.TAU*i/24)));ctx.beginPath();path(q,[0,0]);OBJ41.ink(ctx,X,"surface-10",()=>ctx.fill());
    }
    if(pass==='fill'){
      ctx.fillStyle='#996126';ctx.beginPath();path(b,[0,0]);OBJ41.ink(ctx,X,"surface-13",()=>ctx.fill());
      ctx.strokeStyle=col;ctx.lineWidth=.006*X.px;OBJ41.ink(ctx,X,"edge-14",()=>ctx.stroke());
      ctx.fillStyle='#4b3a46';ctx.beginPath();path(ring(V.addk(it.tip,axis,-.005),.024),[0,0]);OBJ41.ink(ctx,X,"surface-15",()=>ctx.fill());
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/mop.js; sha256 678503ab1ff3c1d015cc4970da1336351b99284aab7a5a313cbb56c456304bbf
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.mop_head={pts:['at'],draw(ctx,it,X,pass){
    for(let j=-5;j<=5;j++) OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.035,.004,j*.012]),b:V.add(it.at,[.045,0,j*.015]),r:.009,col:j%2?'#7ee4dc':'#38a9bd'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,.013,-.066]),b:V.add(it.at,[0,.013,.066]),r:.012,col:'#a552cf'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/washdishes.js; sha256 2ac385c13139592532f12753a749464cf17c732dac3c1c9dfbd87f7c4bc943ca
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.washdishes_plate={pts:['at'],draw(ctx,it,X,pass){
    if(it.alpha<=0)return;if(pass==='rim')return;
    ctx.save();ctx.globalAlpha*=it.alpha;OBJ41.child(ctx,X,"disc-4",Y=>F.PROPS.plate.draw(ctx,{...it,r:.075,th:.006,col:'#e4eece',ring:'#3ac2c9'},Y,pass),"plate");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/chopveg.js; sha256 1ef949475535c74d68028fdd64aac8ef26a4d56fc68f2bd14fcde9bf0d9252a6
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.chopveg_knife={pts:['tip','grip'],draw(ctx,it,X,pass){
    const h=it.grip,t=it.tip,d=V.norm(V.sub(t,h)),heel=V.addk(h,d,.035);
    const pts=[heel,V.add(t,[0,.025,0]),t,V.add(heel,[0,-.032,0])].map(a=>X.p(a));
    const path=(dx,dy)=>{pts.forEach((a,i)=>i?ctx.lineTo(a[0]+dx,a[1]+dy):ctx.moveTo(a[0]+dx,a[1]+dy));ctx.closePath();};
    if(pass==='rim')path(...X.ro);else{ctx.fillStyle='#80a8bf';ctx.beginPath();path(0,0);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());ctx.strokeStyle='#e3f5ed';ctx.lineWidth=.004*X.px;ctx.beginPath();const a=pts[2],b=pts[3];ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);OBJ41.ink(ctx,X,"edge-6",()=>ctx.stroke());}
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(h,d,-.035),b:heel,r:.013,col:'#8c4ac0'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/iron.js; sha256 42e8de015cfe9bae5305bc21f665101ed89c2b45026c42e76a4c3e409ee65b30
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
const SHIRT=[[-.09,-.07],[-.07,-.14],[-.015,-.13],[-.015,-.09],[.10,-.09],[.10,.09],[-.015,.09],[-.015,.13],[-.07,.14],[-.09,.07]];
F.PROPS.iron_cloth={pts:['at'],draw(ctx,it,X,pass){
    const q=SHIRT.map(([x,z])=>X.p(V.add(it.at,[x,0,z]))),path=(dx,dy)=>{q.forEach((v,i)=>i?ctx.lineTo(v[0]+dx,v[1]+dy):ctx.moveTo(v[0]+dx,v[1]+dy));ctx.closePath();};
    if(pass==='rim'){path(...X.ro);return;}ctx.fillStyle='#cc467a';ctx.beginPath();path(0,0);OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());ctx.fillStyle='#f27da3';ctx.beginPath();path(X.S.light[0]*.002*X.px,X.S.light[1]*.002*X.px);OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());
  }};
F.PROPS.iron_iron={pts:['at'],draw(ctx,it,X,pass){
    const c=it.at;OBJ41.child(ctx,X,"body-8",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[0,-.045,0]),size:[.11,.018,.065],col:'#789bb7',top:'#c6ebef'},Y,pass),"box");
    OBJ41.child(ctx,X,"body-9",Y=>F.PROPS.block.draw(ctx,{at:V.add(c,[0,-.028,0]),axis:[1,0,0],len:.07,r:.025,col:'#e56851',face:'#ffb36c'},Y,pass),"block");
    for(const x of [-.035,.035])OBJ41.child(ctx,X,"handle-10",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[x,-.025,0]),b:V.add(c,[x,0,0]),r:.008,col:'#704dab'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-11",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.035,0,0]),b:V.add(c,[.035,0,0]),r:.01,col:'#704dab'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/foldlaundry.js; sha256 87cc56ad5fea412c02859cf7fb24ccf270bbb6e99d6898571db3086ec1067286
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
const PANELS=[];
for(const xa of [-.08,0])for(const za of [-.075,0])PANELS.push([[xa,za],[xa+.08,za],[xa+.08,za+.075],[xa,za+.075]]);
for(const sg of [-1,1])PANELS.push([[-.065,sg*.075],[-.02,sg*.075],[-.02,sg*.12],[-.065,sg*.12]]);
function clothPoint(at,x,z,a,b){
    let y=0;if(z>0){y=z*Math.sin(a);z*=Math.cos(a);}
    if(x>0){const ox=x;x=ox*Math.cos(b)-y*Math.sin(b);y=ox*Math.sin(b)+y*Math.cos(b);}
    return V.add(at,[x,y,z]);
  }
F.PROPS.foldlaundry_cloth={pts:['at'],draw(ctx,it,X,pass){
    if(it.alpha<=0||pass==='rim')return;
    const projected=PANELS.map(panel=>panel.map(([x,z])=>X.p(clothPoint(it.at,x,z,it.a,it.b)))).sort((a,b)=>b.reduce((s,p)=>s+p[2],0)-a.reduce((s,p)=>s+p[2],0));
    for(const q of projected){
    ctx.save();ctx.globalAlpha*=it.alpha;ctx.fillStyle='#6054ba';ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-14",()=>ctx.fill());
    ctx.fillStyle='#9b8aee';ctx.beginPath();q.forEach((v,i)=>{const c=X.p(it.at),x=c[0]+(v[0]-c[0])*.94,y=c[1]+(v[1]-c[1])*.94-1;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.closePath();OBJ41.ink(ctx,X,"surface-15",()=>ctx.fill());ctx.restore();}
  }};
})();
// Painter extraction: scenes/musicvideo/moves/waterplants.js; sha256 767fd783e890abf9d9e731c6c5c0a14a3d04aa4068a06b95312feffd643cce14
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function point(at,a,v){const c=Math.cos(a),s=Math.sin(a);return V.add(at,[c*v[0]-s*v[1],s*v[0]+c*v[1],v[2]]);}
F.PROPS.waterplants_can={pts:['at'],draw(ctx,it,X,pass){
    const P=v=>point(it.at,it.tilt,v),axis=[-Math.sin(it.tilt),Math.cos(it.tilt),0];
    OBJ41.child(ctx,X,"body-5",Y=>F.PROPS.block.draw(ctx,{at:P([.025,-.063,0]),axis,len:.09,r:.052,col:'#20aeb5',face:'#83e0c7'},Y,pass),"block");
    OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:P([.055,-.085,0]),b:P([.15,-.02,0]),r:.014,taper:.65,col:'#53d4c2'},Y,pass),"stick");
    OBJ41.child(ctx,X,"disc-7",Y=>F.PROPS.plate.draw(ctx,{at:P([.15,-.02,0]),axis:[Math.cos(it.tilt),Math.sin(it.tilt),0],r:.025,th:.006,col:'#efc060'},Y,pass),"plate");
    const arc=[[-.025,-.07,0],[-.045,-.025,0],[-.025,0,0],[.025,0,0],[.055,-.03,0]];
    for(let j=1;j<arc.length;j++)OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:P(arc[j-1]),b:P(arc[j]),r:.009,col:'#7357b8'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/rake.js; sha256 bce6b9ba33ad730c95eb325e4fde781c0518f1c88b5d2031d54ade7b11ce654a
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.rake_head={pts:['at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,.025,-.12]),b:V.add(it.at,[0,.025,.12]),r:.009,col:'#eb7653'},Y,pass),"stick");
    for(let i=-5;i<=5;i++)OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,.025,i*.023]),b:V.add(it.at,[-.04,0,i*.023]),r:.004,col:'#ffc367'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/wrench.js; sha256 f08cd9706e2100cf865b3384b62a5046baa07c248de85b35d93bc678d088ce48
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.wrench_head={pts:['at'],draw(ctx,it,X,pass){
    const P=v=>V.add(it.at,[v[0],v[1]*Math.cos(it.angle)+v[2]*Math.sin(it.angle),-v[1]*Math.sin(it.angle)+v[2]*Math.cos(it.angle)]);
    for(const s of [-1,1])OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:P([0,-.022,s*.023]),b:P([0,.023,s*.023]),r:.008,col:'#abd1e2'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:P([0,-.022,-.023]),b:P([0,-.022,.023]),r:.009,col:'#71a1bd'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/cashier.js; sha256 2e2c200ff30ff0fcaf5e90f54b1f8623da62fb44bb1ac0de5c6d293e13f9c92d
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.cashier_item={pts:['at'],draw(ctx,it,X,pass){
    if(it.alpha<=0||pass==='rim')return;ctx.save();ctx.globalAlpha*=it.alpha;
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.box.draw(ctx,{at:it.at,size:[.06,.075,.055],col:'#ec8952',top:'#f8c66d'},Y,pass),"box");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/waitertray.js; sha256 b1978a1408234597d8206d7ed4fa190225c9ef01a44b4a95d80bd91f608be132
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.waitertray_glass={pts:['at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"body-3",Y=>F.PROPS.block.draw(ctx,{at:V.add(it.at,[0,.035,0]),axis:[0,1,0],len:.055,r:.019,col:'#86dadd',face:'#cbf3e7'},Y,pass),"block");
    OBJ41.child(ctx,X,"disc-4",Y=>F.PROPS.plate.draw(ctx,{at:V.add(it.at,[0,.064,0]),axis:[0,1,0],r:.019,th:.003,col:'#f2b566',ring:'#e5f6ef'},Y,pass),"plate");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/wheelbarrow.js; sha256 f3b599bdd819d86c6353fb255815ff53741f66e42ee2e14e4866fac8970cfe12
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.wheelbarrow_bucket={pts:['at'],draw(ctx,it,X,pass){
    const c=it.at;
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.box.draw(ctx,{at:c,size:[.34,.07,.28],col:'#de7548',top:'#9b6247'},Y,pass),"box");
    for(const z of [-.155,.155])OBJ41.child(ctx,X,"body-5",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[0,.065,z]),size:[.40,.13,.025],col:'#e7844b',top:'#ffc06b'},Y,pass),"box");
    for(const x of [-.19,.19])OBJ41.child(ctx,X,"body-6",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[x,.065,0]),size:[.025,.13,.32],col:'#cf613e',top:'#ffc06b'},Y,pass),"box");
    for(let j=0;j<Math.round(7*(it.load===undefined?1:it.load));j++)OBJ41.child(ctx,X,"body-7",Y=>F.PROPS.block.draw(ctx,{at:V.add(c,[(j%3-1)*.09,.06+Math.floor(j/3)*.019,(j%2?1:-1)*.063]),axis:[1,0,0],len:.06,r:.035,col:j%2?'#895340':'#aa7047',face:'#bd8755'},Y,pass),"block");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/tennisserve.js; sha256 5f6bfba1dfa50eaad44fdcc4f6274fe42f4576c58ca94a3a9d4d6fa8c7d4d809
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.tennisserve_racket={pts:['grip','head'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const a=V.norm(V.sub(it.head,it.grip)),b=V.norm(V.cross(a,it.normal)),c=it.head;
    const line=(x,y,r,col)=>OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:x,b:y,r,col,shine:false},Y,pass),"stick");
    line(V.addk(it.grip,a,-.035),V.addk(c,a,-.095),.009,'#473267');
    const at=t=>V.add(V.addk(c,a,.11*Math.cos(t)),V.mul(b,.075*Math.sin(t)));
    for(let j=0;j<28;j++)line(at(j*U.TAU/28),at((j+1)*U.TAU/28),.006,'#22c7be');
    for(let j=-2;j<=2;j++){
      const q=j*.024,h=Math.sqrt(1-(q/.075)**2)*.105;
      line(V.add(V.addk(c,b,q),V.mul(a,-h)),V.add(V.addk(c,b,q),V.mul(a,h)),.0016,'#ffe699');
      const y=j*.033,w=Math.sqrt(1-(y/.11)**2)*.071;
      line(V.add(V.addk(c,a,y),V.mul(b,-w)),V.add(V.addk(c,a,y),V.mul(b,w)),.0016,'#ffe699');
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/forehand.js; sha256 93e4ff24795f9df3d4ddeba53ab0c674af560c969d5b1f9268f4e2d77061726d
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.forehand_racket={pts:['grip','head'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const a=V.norm(V.sub(it.head,it.grip)),b=V.norm(V.cross(a,it.normal)),c=it.head;
    const line=(x,y,r,col)=>OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:x,b:y,r,col,shine:false},Y,pass),"stick");
    line(V.addk(it.grip,a,-.035),V.addk(c,a,-.095),.009,'#473267');
    const at=t=>V.add(V.addk(c,a,.11*Math.cos(t)),V.mul(b,.075*Math.sin(t)));
    for(let j=0;j<28;j++)line(at(j*U.TAU/28),at((j+1)*U.TAU/28),.006,'#22c7be');
    for(let j=-2;j<=2;j++){
      const q=j*.024,h=Math.sqrt(1-(q/.075)**2)*.105;
      line(V.add(V.addk(c,b,q),V.mul(a,-h)),V.add(V.addk(c,b,q),V.mul(a,h)),.0016,'#ffe699');
      const y=j*.033,w=Math.sqrt(1-(y/.11)**2)*.071;
      line(V.add(V.addk(c,a,y),V.mul(b,-w)),V.add(V.addk(c,a,y),V.mul(b,w)),.0016,'#ffe699');
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hockeyshot.js; sha256 addcc90970fb2eefd5b2b346a8d4080883d96aed32cd676704626c0a4dfad9dc
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.hockeyshot_stick={pts:['a','b'],draw(ctx,it,X,pass){if(pass!=='fill')return;
    const mid=V.add(V.lerp(it.a,it.b,.55),[it.flex,0,0]);
    for(const [a,b] of [[it.a,mid],[mid,it.b]])OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a,b,r:.009,col:'#f7b83e'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:it.b,b:V.addk(it.b,it.axis,.09),r:.015,col:'#493562'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/skateboard.js; sha256 f70d2fe790d9faa20d95fbc462a1129440339124e742e66d16eab40c001bbd04
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.skateboard_board={pts:['at'],draw(ctx,it,X,pass){if(pass!=='fill')return;
    OBJ41.child(ctx,X,"body-3",Y=>F.PROPS.box.draw(ctx,{at:it.at,size:[.48,.016,.16],yaw:0,col:'#944dd4',top:'#c179ed'},Y,pass),"box");
    for(const x of [-.16,.16])for(const z of [-.07,.07])OBJ41.child(ctx,X,"disc-4",Y=>F.PROPS.plate.draw(ctx,{at:V.add(it.at,[x,-.032,z]),axis:[0,0,1],r:.02,th:.025,col:'#ffbe3b'},Y,pass),"plate");
    for(const x of [-.16,.16])OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[x,-.028,-.075]),b:V.add(it.at,[x,-.028,.075]),r:.008,col:'#5a467b'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/ski.js; sha256 c6ddd20848721f2b81bca5ea2b08e74a0dd88e62659d453f0e88c6f6f39dac5f
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.ski_ski={pts:['at'],draw(ctx,it,X,pass){if(pass!=='fill')return;const f=V.rotY([1,0,0],it.yaw);
    OBJ41.child(ctx,X,"body-3",Y=>F.PROPS.box.draw(ctx,{at:it.at,size:[.78,.024,.045],yaw:it.yaw,col:it.col,top:'#ffdd66'},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:V.add(V.addk(it.at,f,.38),[0,.012,0]),b:V.add(V.addk(it.at,f,.46),[0,.035,0]),r:.018,col:it.col},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/heavybag.js; sha256 0f32ec9d2001e169a837aab87afe78e1ab5bc82279b4fb16945806479b8776a5
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.heavybag_bag={pts:['anchor','top','bottom'],draw(ctx,it,X,pass){if(pass!=='fill')return;
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:it.anchor,b:it.top,r:.006,col:'#9ab7c9'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:it.bottom,b:it.top,r:.105,col:'#ea4c70'},Y,pass),"stick");
    for(const t of [.13,.87]){const at=V.lerp(it.bottom,it.top,t);OBJ41.child(ctx,X,"disc-5",Y=>F.PROPS.plate.draw(ctx,{at,axis:V.norm(V.sub(it.top,it.bottom)),r:.107,th:.018,col:'#762c65'},Y,pass),"plate");}
  }};
})();
// Painter extraction: scenes/musicvideo/moves/kettlebell.js; sha256 fd5fdd0139422a2e2b55a4bca3d24d8d46be6d749f5812f18f9cec97a5e7b53a
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.kettlebell_bell={pts:['left','right'],draw(ctx,it,X,pass){if(pass!=='fill')return;
    const c=V.lerp(it.left,it.right,.5),ball=V.addk(c,it.axis,.092);
    OBJ41.child(ctx,X,"detail-4",Y=>F.PROPS.ball.draw(ctx,{at:ball,r:.061,col:'#20bbb7',hi:'#6be8cf'},Y,pass),"ball");
    const a=V.addk(it.left,it.axis,.047),b=V.addk(it.right,it.axis,.047);
    for(const [x,y] of [[a,it.left],[it.left,it.right],[it.right,b]])OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:x,b:y,r:.01,col:'#51336d'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/battleropes.js; sha256 41be1fa7ed998497203f210853b6d452033cb94ccb405dc125bf0b80d5aedeee
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.battleropes_rope={pts:['hand','anchor'],draw(ctx,it,X,pass){if(pass!=='fill')return;
    let prev=it.hand;
    for(let j=1;j<=40;j++){const t=j/40,q=V.lerp(it.hand,it.anchor,t);
      q[1]=it.anchor[1]+(it.hand[1]-it.anchor[1])*(1-t)**2+.065*Math.sin(Math.PI*t)**2*(1+Math.sin(U.TAU*(2.5*t-2*it.phase)+it.offset));
      OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:prev,b:q,r:.012,col:it.col,shine:false},Y,pass),"stick");prev=q;
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/darts.js; sha256 b765d49816dea9823fbd0ec67b960d25a3f3a5edbac4837a7f0603fa9ee4fa20
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.darts_dart={pts:['tail','tip'],draw(ctx,it,X,pass){if(pass!=='fill'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;OBJ41.child(ctx,X,"arrow-2",Y=>F.PROPS.arrow.draw(ctx,it,Y,pass),"arrow");ctx.restore();}};
})();
// Painter extraction: scenes/musicvideo/moves/checkwatch.js; sha256 8ad2854ecb27e3d67c1a7534fdd6976172b86205563be9c39093e3d9bae5c02c
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.checkwatch_watch={pts:['at'],draw(ctx,it,X,pass){
    for(const d of [-.006,.006])OBJ41.child(ctx,X,"disc-3",Y=>F.PROPS.plate.draw(ctx,{at:V.addk(it.at,it.axis,d),axis:it.axis,r:.025,th:.006,col:'#375599'},Y,pass),"plate");
    const face=V.add(it.at,it.face);
    OBJ41.child(ctx,X,"disc-5",Y=>F.PROPS.plate.draw(ctx,{at:face,axis:V.norm(it.face),r:.019,th:.004,col:'#55e8db'},Y,pass),"plate");
    if(pass==='fill')OBJ41.child(ctx,X,"light-6",Y=>F.PROPS.glow.draw(ctx,{at:face,r:.027,col:'#7dffee',a:.22},Y,pass),"glow");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/readmap.js; sha256 83e017fae424f65e55cb68a4f92345060b24bae4a2797c1aa59b60d851049276
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.readmap_paper={pts:['at'],draw(ctx,it,X,pass){
    const pt=(a,b)=>X.p(V.addk(V.addk(it.at,it.right,a),it.up,b));
    const poly=(q,col)=>{ctx.fillStyle=col;ctx.beginPath();q.forEach((v,i)=>{const p=pt(...v);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();OBJ41.ink(ctx,X,"surface-4",()=>ctx.fill());};
    if(pass!=='fill')return;
    poly([[-.19,-.12],[.19,-.12],[.19,.12],[-.19,.12]],'#d5a349');
    for(let j=0;j<3;j++){const a=-.185+j*.124;poly([[a,-.115],[a+.119,-.115],[a+.119,.115],[a,.115]],j%2?'#f9e2a1':'#fff0bc');}
    poly([[-.17,.02],[-.09,.085],[.01,.06],[.07,.10],[.15,.065],[.08,-.015],[-.03,-.035]],'#69bf8d');
    ctx.lineCap='round';ctx.lineJoin='round';
    for(const [line,col,w] of [[[[ -.16,-.08],[-.07,-.02],[.02,-.055],[.16,.08]],'#ed765f',.009],[[[-.13,.10],[-.04,.02],[.06,.035],[.17,-.08]],'#51a9d0',.008]]){
      ctx.strokeStyle=col;ctx.lineWidth=w*X.px;ctx.beginPath();line.forEach((v,i)=>{const p=pt(...v);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});OBJ41.ink(ctx,X,"edge-11",()=>ctx.stroke());
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/umbrella.js; sha256 65bdc8ae540bc23f80d22954da5546987f0d58024ad78ca7d8554a1ef7f98935
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.umbrella_canopy={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const top=V.add(it.at,[0,.14,0]),N=12,patches=[];
    for(let i=0;i<N;i++){
      const a=TAU*i/N,b=TAU*(i+1)/N,ring=t=>V.add(it.at,[.36*Math.cos(t),0,.36*Math.sin(t)]);
      const q=[top,V.add(it.at,[.245*Math.cos(a),.10,.245*Math.sin(a)]),ring(a),ring(b),V.add(it.at,[.245*Math.cos(b),.10,.245*Math.sin(b)])].map(X.p);
      patches.push({q,d:q.reduce((s,p)=>s+p[2],0)/q.length,col:i%2?'#f082af':'#ae4bb3'});
    }
    patches.sort((a,b)=>b.d-a.d);
    for(const {q,col} of patches){ctx.fillStyle=col;ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());}
    OBJ41.child(ctx,X,"detail-12",Y=>F.PROPS.ball.draw(ctx,{at:top,r:.014,col:'#ffd39b'},Y,pass),"ball");
  }};
F.PROPS.umbrella_rain={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;ctx.save();ctx.globalAlpha*=it.alpha;
    const a=X.p(it.at),b=X.p(V.add(it.at,[-.012,-.075,0]));
    ctx.strokeStyle='#8de1fc';ctx.lineWidth=.003*X.px;ctx.lineCap='round';ctx.shadowColor='#7dcaff';ctx.shadowBlur=.008*X.px;
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);OBJ41.ink(ctx,X,"edge-18",()=>ctx.stroke());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/groceries.js; sha256 358d159ef111d7a50a75be2c2164e62a5b1018e072482d4fc13440982f93f88e
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.groceries_bag={pts:['at'],draw(ctx,it,X,pass){
    const c=V.add(it.at,[.012*Math.sin(it.swing||0),-.155,0]);
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.box.draw(ctx,{at:c,size:[.105,.19,.13],col:it.col,top:U.mix(it.col,'#fff5c7',.28)},Y,pass),"box");
    for(const sg of [-1,1]){
      OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:V.add(c,[0,.10,sg*.052]),r:.007,col:U.mix(it.col,'#fff0b5',.4)},Y,pass),"stick");
    }
    OBJ41.child(ctx,X,"body-8",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[.014,.108,-.025]),size:[.045,.038,.055],col:'#70c874'},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.014,.09,.03]),b:V.add(c,[-.026,.165,.03]),r:.019,col:'#efbd60'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hailtaxi.js; sha256 64a79f3f9765712c0eaccae2f3cbe1447fba458b8e5f89bec8dbfd0ea7e0aa1e
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.hailtaxi_bag={pts:['at'],draw(ctx,it,X,pass){
    const c=V.add(it.at,[.012*Math.sin(it.swing||0),-.155,0]);
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.box.draw(ctx,{at:c,size:[.105,.19,.13],col:it.col,top:U.mix(it.col,'#fff5c7',.28)},Y,pass),"box");
    for(const sg of [-1,1]){
      OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:V.add(c,[0,.10,sg*.052]),r:.007,col:U.mix(it.col,'#fff0b5',.4)},Y,pass),"stick");
    }
    OBJ41.child(ctx,X,"body-8",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[.014,.108,-.025]),size:[.045,.038,.055],col:'#70c874'},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.014,.09,.03]),b:V.add(c,[-.026,.165,.03]),r:.019,col:'#efbd60'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/newspaper.js; sha256 ab484d49f438ac4c077d8f69570c8484e5722ef7597b6bbd9c696540250f81c1
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.newspaper_sheet={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const rt=it.right,up=it.up,n=V.mul(V.norm(V.cross(rt,up)),-1);
    const page=(dir,w,col,rows)=>{
      const pt=(a,b)=>X.p(V.addk(V.addk(it.at,dir,a),up,b));
      ctx.fillStyle=col;ctx.beginPath();[[0,-.135],[w,-.135],[w,.135],[0,.135]].forEach((q,i)=>{const p=pt(...q);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
      ctx.lineCap='round';ctx.strokeStyle='#6c7792';ctx.lineWidth=.0025*X.px;
      if(rows)for(let j=0;j<9;j++)for(let c=0;c<2;c++){
        const a=pt(w*(.09+c*.47),.095-j*.023),b=pt(w*(.43+c*.47),.095-j*.023);
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);OBJ41.ink(ctx,X,"edge-11",()=>ctx.stroke());
      }
    };
    page(V.mul(rt,-1),.19,'#d0dbdf',true);page(rt,.19,'#f5edd3',true);
    const a=Math.PI*it.flip;
    if(it.flip>0&&it.flip<1)page(V.addk(V.mul(rt,Math.cos(a)),n,Math.sin(a)),.19,U.mix('#f5edd3','#d0dbdf',it.flip),true);
    // A broad coloured rule, with no letter shapes.
    OBJ41.child(ctx,X,"handle-18",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(V.addk(it.at,rt,-.17),up,.118),b:V.addk(V.addk(it.at,rt,.17),up,.118),r:.006,col:'#3e7e9a'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/unlockdoor.js; sha256 c989f1e10e04875bd54ef4aa03834fb8c4cdb48e7dc4f2888f349f3d5fc4218c
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.unlockdoor_keys={pts:['at'],draw(ctx,it,X,pass){
    const a=it.angle,axis=it.axis,rt=V.addk(V.mul(it.right,Math.cos(a)),[0,1,0],Math.sin(a));
    OBJ41.child(ctx,X,"disc-4",Y=>F.PROPS.plate.draw(ctx,{at:it.at,axis,r:.018,th:.004,col:'#ffd580',ring:'#fff0c0'},Y,pass),"plate");
    // One key enters the lock; the spare hangs freely from the same ring.
    OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:V.addk(it.at,axis,.047),r:.004,col:'#f7c36c'},Y,pass),"stick");
    for(const d of [.032,.043])OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(it.at,axis,d),b:V.addk(V.addk(it.at,axis,d),rt,.009),r:.004,col:'#f7c36c'},Y,pass),"stick");
    const spare=V.addk(it.at,it.right,.014),end=V.add(spare,[0,-.064,0]);
    OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:spare,b:end,r:.004,col:'#e5ad59'},Y,pass),"stick");
    for(const y of [-.048,-.059])OBJ41.child(ctx,X,"handle-10",Y=>F.PROPS.stick.draw(ctx,{a:V.add(spare,[0,y,0]),b:V.addk(V.add(spare,[0,y,0]),it.right,.012),r:.004,col:'#e5ad59'},Y,pass),"stick");

  }};
})();
// Painter extraction: scenes/musicvideo/moves/walktext.js; sha256 6d86797874a06c2a933b67031d06a394550edf5d2817948ade460353cf972865
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.walktext_thumb={pts:['at'],draw(ctx,it,X,pass){OBJ41.child(ctx,X,"detail-2",Y=>F.PROPS.ball.draw(ctx,{at:it.at,r:.009,col:X.S.skin},Y,pass),"ball");}};
})();
// Painter extraction: scenes/musicvideo/moves/microscope.js; sha256 5a3964125b38feb87bdf8a1f07a7badab57f4e2ff6f297ced1118c273e89111a
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx,X,at,right,up,w,h,col) {
    const p=(x,y)=>X.p(V.addk(V.addk(at,right,x),up,y));
    const path=(k)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>p(x*w*k/2,y*h*k/2));
      ctx.moveTo(q[0][0],q[0][1]);for(let i=1;i<4;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath();};
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.93);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());return p;
  }
F.PROPS.microscope_note={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const q=panel(ctx,X,it.at,[0,0,1],[1,0,0],.11,.13,'#ffedbb');
    ctx.save();ctx.globalAlpha=it.a;ctx.strokeStyle='#4f7bac';ctx.lineWidth=.0025*X.px;ctx.lineCap='round';
    for(let j=0;j<2;j++){const a=q(-.025+j*.025,-.008),b=q(-.025+j*.025,-.008+.045*U.clamp(it.progress-j));
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);OBJ41.ink(ctx,X,"edge-14",()=>ctx.stroke());}
    ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/clipboard.js; sha256 5cdd426e4a64efd9aff25b80a05af4f786e5245865ba8e2565244ab2a5643a81
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx,X,at,right,up,w,h,col) {
    const p=(x,y)=>X.p(V.addk(V.addk(at,right,x),up,y));
    const path=(k)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>p(x*w*k/2,y*h*k/2));
      ctx.moveTo(q[0][0],q[0][1]);for(let i=1;i<4;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath();};
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.93);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());return p;
  }
const RIGHT=V.norm([-.35,0,1]),UP=V.norm([.78,.62,.273]),NORMAL=V.norm(V.cross(RIGHT,UP));
F.PROPS.clipboard_board={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    panel(ctx,X,it.at,RIGHT,UP,.23,.205,'#ebad47');
    const q=panel(ctx,X,V.addk(it.at,NORMAL,.002),RIGHT,UP,.199,.174,'#fff1cd');
    const stroke=(points,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=X.px*w;ctx.lineCap='round';ctx.beginPath();points.forEach(([x,y],i)=>{const a=q(x,y);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]);});OBJ41.ink(ctx,X,"edge-14",()=>ctx.stroke());};
    // Abstract strokes, never letters. Their wipe is continuous during the return.
    ctx.save();ctx.globalAlpha=it.ink;
    for(let j=0;j<3;j++)stroke([[-.058,.045-j*.037],[-.058+.11*U.clamp(it.progress-j),.045-j*.037]],'#467d9f',.003);
    stroke([[.068,.065],[.088,.065],[.088,.045],[.068,.045],[.068,.065]],'#467d9f',.002);
    ctx.globalAlpha*=it.tick;stroke([[.071,.055],[.078,.049],[.089,.065]],'#4fa581',.004);ctx.restore();
    panel(ctx,X,V.addk(V.addk(it.at,UP,.087),NORMAL,.005),RIGHT,UP,.057,.023,'#6276ae');
  }};
})();
// Painter extraction: scenes/musicvideo/moves/testtube.js; sha256 1df6f3c057b6492c5a290fe6c7a2470aa1c354d16768b43b04f95e8a90175e9b
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function glass(ctx,it,X,flask) {
    const c=X.p(it.at),axis=it.axis||[0,1,0],d=X.p.dir(axis),len=Math.hypot(d[0],d[1])||1;
    const up=[d[0]/len,d[1]/len],side=[-up[1],up[0]],s=X.px;
    const q=(x,y)=>[c[0]+s*(side[0]*x+up[0]*y*len),c[1]+s*(side[1]*x+up[1]*y*len)];
    const outline=flask?[[-.015,.025],[.015,.025],[.015,-.025],[.059,-.110],[.054,-.137],[-.054,-.137],[-.059,-.110],[-.015,-.025]]:
      [[-.014,.025],[.014,.025],[.014,-.112],[.009,-.13],[-.009,-.13],[-.014,-.112]];
    const path=()=>{ctx.moveTo(...q(...outline[0]));for(let j=1;j<outline.length;j++)ctx.lineTo(...q(...outline[j]));ctx.closePath();};
    ctx.fillStyle='#438fae';ctx.beginPath();path();OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());
    ctx.save();ctx.beginPath();path();ctx.clip();
    ctx.fillStyle='#a2dfeb';ctx.beginPath();ctx.moveTo(...q(-.045,.03));ctx.lineTo(...q(.009,.03));ctx.lineTo(...q(.045,-.15));ctx.lineTo(...q(-.06,-.15));ctx.closePath();OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());
    const w=flask?.07:.017,y=flask?-.078:-.055,tilt=it.tilt||0;
    ctx.fillStyle=U.mix(it.col||'#d85ac7','#ffe3a5',it.glow||0);ctx.beginPath();
    ctx.moveTo(...q(-w,y-tilt));ctx.lineTo(...q(w,y+tilt));ctx.lineTo(...q(w,-.15));ctx.lineTo(...q(-w,-.15));ctx.closePath();OBJ41.ink(ctx,X,"surface-14",()=>ctx.fill());
    ctx.strokeStyle='#e2fbef';ctx.lineWidth=.0025*s;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(...q(flask?-.029:-.008,-.073));ctx.lineTo(...q(flask?-.042:-.008,-.105));OBJ41.ink(ctx,X,"edge-16",()=>ctx.stroke());
    ctx.restore();
    ctx.strokeStyle='#d4f7ef';ctx.lineWidth=.0035*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...q(-.014,.025));ctx.lineTo(...q(.014,.025));OBJ41.ink(ctx,X,"edge-18",()=>ctx.stroke());
  }
F.PROPS.testtube_glass={pts:['at'],draw(ctx,it,X,pass){if(pass==='fill')glass(ctx,it,X,false);}};
})();
// Painter extraction: scenes/musicvideo/moves/tablet.js; sha256 1c0be0498b3c5bf8512b51d9439604a5e5c457471fcc3756865446ce92677651
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx,X,at,right,up,w,h,col) {
    const p=(x,y)=>X.p(V.addk(V.addk(at,right,x),up,y));
    const path=(k)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>p(x*w*k/2,y*h*k/2));
      ctx.moveTo(q[0][0],q[0][1]);for(let i=1;i<4;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath();};
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.93);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());return p;
  }
const RIGHT=V.norm([-.35,0,1]),UP=V.norm([.78,.62,.273]),NORMAL=V.norm(V.cross(RIGHT,UP)),C=[.23,.65,-.025];
F.PROPS.tablet_screen={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    panel(ctx,X,it.at,RIGHT,UP,.235,.19,'#6553ba');
    const q=panel(ctx,X,V.addk(it.at,NORMAL,.003),RIGHT,UP,.207,.162,'#80e2ed');
    ctx.save();ctx.globalAlpha=it.ink;ctx.strokeStyle='#a94fc0';ctx.lineWidth=.005*X.px;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();const end=Math.floor(70*it.progress);
    for(let i=0;i<=end;i++){const t=i/70,a=q(-.078+.156*t,.04*Math.sin(TAU*t));i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]);}
    OBJ41.ink(ctx,X,"edge-17",()=>ctx.stroke());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/mortar.js; sha256 a176f1d4c96d06e11c1810ba764cb5653802380f932c8bc040afccf9f98130a8
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.mortar_bowl={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const c=X.p(it.at),s=X.px;
    const path=(k)=>{ctx.moveTo(c[0]-.079*s*k,c[1]);ctx.bezierCurveTo(c[0]-.068*s*k,c[1]+.068*s,c[0]+.068*s*k,c[1]+.068*s,c[0]+.079*s*k,c[1]);ctx.closePath();};
    ctx.fillStyle='#6c3f9f';ctx.beginPath();path(1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());ctx.fillStyle='#b384df';ctx.beginPath();path(.87);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle='#47385e';ctx.beginPath();ctx.ellipse(c[0],c[1],.077*s,.021*s,0,0,TAU);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    ctx.fillStyle='#74c9a0';ctx.beginPath();ctx.ellipse(c[0],c[1]+.006*s,.05*s,.012*s,0,0,TAU);OBJ41.ink(ctx,X,"surface-8",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/flippapers.js; sha256 c7dd1660f71a98c9ce3964a7752669f6f2d93e758a6311de7ef4213c1d0cb12e
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx,X,at,right,up,w,h,col) {
    const p=(x,y)=>X.p(V.addk(V.addk(at,right,x),up,y));
    const path=(k)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>p(x*w*k/2,y*h*k/2));
      ctx.moveTo(q[0][0],q[0][1]);for(let i=1;i<4;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath();};
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.93);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());return p;
  }
const RIGHT=V.norm([-.3,0,1]),UP=V.norm([.8,.6,.24]),N=V.norm(V.cross(RIGHT,UP)),C=[.20,.60,-.015];
F.PROPS.flippapers_stack={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    for(let j=2;j>=0;j--)panel(ctx,X,V.add(it.at,[0,-j*.004,0]),RIGHT,UP,.21,.12,j%2?'#c2dbec':'#fff0cd');
    // Two persistent sheets turn about the held top edge, then gather back.
    for(let j=0;j<2;j++){
      const hinge=V.addk(V.add(it.at,[0,.002*j,0]),UP,.06),a=it.turns[j];
      const axis=V.sub(V.mul(UP,Math.cos(a)),V.mul(N,Math.sin(a)));
      panel(ctx,X,V.addk(hinge,axis,-.06),RIGHT,axis,.21,.12,j?'#ffedbc':'#d0e8ee');
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/standingdesk.js; sha256 950f133d87e86f41dda860e631b90a6c6e556fef4702aed1ee5deb42e018680f
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function panel(ctx,X,at,right,up,w,h,col) {
    const p=(x,y)=>X.p(V.addk(V.addk(at,right,x),up,y));
    const path=(k)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>p(x*w*k/2,y*h*k/2));
      ctx.moveTo(q[0][0],q[0][1]);for(let i=1;i<4;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath();};
    ctx.fillStyle=U.mix(col,X.S.shade,.45);ctx.beginPath();path(1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    ctx.fillStyle=col;ctx.beginPath();path(.93);OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());return p;
  }
F.PROPS.standingdesk_monitor={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const right=[1,0,0],up=[0,1,0]; // Far-side screen faces the two selected cameras.
    panel(ctx,X,it.at,right,up,.26,.19,'#5c4daf');
    panel(ctx,X,V.add(it.at,[-.006,0,.002]),right,up,.225,.155,'#6ce1dd');
    // A few luminous rectangles are abstract windows, without icons or glyphs.
    for(let j=0;j<3;j++)panel(ctx,X,V.add(it.at,[-.008,.037-j*.035,(j%2)*.018]),right,up,.13,.012,'#acf6da');
  }};
})();
// Painter extraction: scenes/musicvideo/moves/solder.js; sha256 5e351f029f09387bcde842b970b48555d9a02508c445cd1847903746f096f704
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.solder_smoke={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill'||it.a<=0)return;
    ctx.save();ctx.globalAlpha=it.a;
    for(let i=0;i<3;i++){const q=X.p(V.add(it.at,[.01*Math.sin(it.t*6+i),.025+i*.018+it.t*.055,-i*.008]));
      ctx.fillStyle=i%2?'#b4dce0':'#d9eeee';ctx.beginPath();ctx.arc(q[0],q[1],X.px*(.008+it.t*.012+i*.002),0,TAU);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());}
    ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/beakerswirl.js; sha256 4207338c6316d150b446e9f6debe6caf00bb00a60c46cfcd2347c23808a14bce
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
function glass(ctx,it,X,flask) {
    const c=X.p(it.at),axis=it.axis||[0,1,0],d=X.p.dir(axis),len=Math.hypot(d[0],d[1])||1;
    const up=[d[0]/len,d[1]/len],side=[-up[1],up[0]],s=X.px;
    const q=(x,y)=>[c[0]+s*(side[0]*x+up[0]*y*len),c[1]+s*(side[1]*x+up[1]*y*len)];
    const outline=flask?[[-.015,.025],[.015,.025],[.015,-.025],[.059,-.110],[.054,-.137],[-.054,-.137],[-.059,-.110],[-.015,-.025]]:
      [[-.014,.025],[.014,.025],[.014,-.112],[.009,-.13],[-.009,-.13],[-.014,-.112]];
    const path=()=>{ctx.moveTo(...q(...outline[0]));for(let j=1;j<outline.length;j++)ctx.lineTo(...q(...outline[j]));ctx.closePath();};
    ctx.fillStyle='#438fae';ctx.beginPath();path();OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());
    ctx.save();ctx.beginPath();path();ctx.clip();
    ctx.fillStyle='#a2dfeb';ctx.beginPath();ctx.moveTo(...q(-.045,.03));ctx.lineTo(...q(.009,.03));ctx.lineTo(...q(.045,-.15));ctx.lineTo(...q(-.06,-.15));ctx.closePath();OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());
    const w=flask?.07:.017,y=flask?-.078:-.055,tilt=it.tilt||0;
    ctx.fillStyle=U.mix(it.col||'#d85ac7','#ffe3a5',it.glow||0);ctx.beginPath();
    ctx.moveTo(...q(-w,y-tilt));ctx.lineTo(...q(w,y+tilt));ctx.lineTo(...q(w,-.15));ctx.lineTo(...q(-w,-.15));ctx.closePath();OBJ41.ink(ctx,X,"surface-14",()=>ctx.fill());
    ctx.strokeStyle='#e2fbef';ctx.lineWidth=.0025*s;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(...q(flask?-.029:-.008,-.073));ctx.lineTo(...q(flask?-.042:-.008,-.105));OBJ41.ink(ctx,X,"edge-16",()=>ctx.stroke());
    ctx.restore();
    ctx.strokeStyle='#d4f7ef';ctx.lineWidth=.0035*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...q(-.014,.025));ctx.lineTo(...q(.014,.025));OBJ41.ink(ctx,X,"edge-18",()=>ctx.stroke());
  }
F.PROPS.beakerswirl_flask={pts:['at'],draw(ctx,it,X,pass){if(pass==='fill')glass(ctx,it,X,true);}};
})();
// Painter extraction: scenes/musicvideo/moves/canoe.js; sha256 5084519594445f6578a7c083763bb3bc05d00ce88d7862f9de446f9a10f82a88
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
F.PROPS.canoe_hull={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const pts=[[-.68,.13,0],[-.44,0,it.side*.16],[0,.01,it.side*.17],[.36,0,it.side*.17],[.72,.13,0],[.35,.18,it.side*.18],[0,.18,it.side*.18],[-.4,.18,it.side*.18]].map(q=>X.p(V.add(it.at,q)));
    ctx.beginPath();ctx.moveTo(...pts[0].slice(0,2));for(let i=1;i<8;i+=2){const end=pts[(i+1)%8];ctx.quadraticCurveTo(pts[i][0],pts[i][1],end[0],end[1]);}ctx.closePath();ctx.fillStyle=it.side>0?'#d96839':'#a74747';OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());
    OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.40,.18,it.side*.18]),b:V.add(it.at,[.35,.18,it.side*.18]),r:.016,col:'#ffb456'},Y,'fill'),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/frisbee.js; sha256 1699630bff1095a845ad99add2c4fbf549376c0b67e08e27e8a23a8ba6302c22
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
F.PROPS.frisbee_disc={pts:['at'],draw(ctx,it,X,pass){if(pass==='rim'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;
    const path=(dy,r)=>{ctx.beginPath();for(let i=0;i<=32;i++){const a=T*i/32,q=X.p(V.add(it.at,[r*Math.cos(a),dy,r*Math.sin(a)]));if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);}ctx.closePath();};
    ctx.fillStyle='#bc4f52';path(-.012,.077);OBJ41.ink(ctx,X,"surface-4",()=>ctx.fill());ctx.fillStyle='#ffb74f';path(0,.077);OBJ41.ink(ctx,X,"surface-4",()=>ctx.fill());ctx.fillStyle='#ffdc76';path(.002,.058);OBJ41.ink(ctx,X,"surface-4",()=>ctx.fill());ctx.restore();}};
})();
// Painter extraction: scenes/musicvideo/moves/pingpong.js; sha256 e76b0f326852044e9c6ecd0a3cb5830e906df8b9a05336120402b1edf3553443
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
F.PROPS.pingpong_paddle={pts:['grip','at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.grip,[-.035,-.015,0]),b:it.at,r:.012,col:'#f7c581'},Y,pass),"stick");if(pass==='rim')return;
    const path=(dx,k)=>{ctx.beginPath();for(let i=0;i<=24;i++){const a=T*i/24,q=X.p(V.add(it.at,[dx,.075*k*Math.cos(a),.058*k*Math.sin(a)]));if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);}ctx.closePath();};
    ctx.fillStyle='#933d68';path(-.009,1);OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());ctx.fillStyle='#fa648d';path(0,1);OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());ctx.fillStyle='#ff93a0';path(.001,.75);OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/badminton.js; sha256 421f663a938a12d612aee31d4c5e1089a1b82f6802ba2c168bf20caed0ded298
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
F.PROPS.badminton_racket={pts:['grip','at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(it.grip,it.axis,-.045),b:it.at,r:.007,col:'#78bad8'},Y,pass),"stick");
    const up=V.mul(it.axis,.105),right=[0,0,.075],point=t=>V.add(it.at,V.add(V.mul(up,Math.cos(t)),V.mul(right,Math.sin(t))));
    for(let i=0;i<24;i++)OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:point(T*i/24),b:point(T*(i+1)/24),r:.006,col:i<12?'#66e0d4':'#379cbd'},Y,pass),"stick");
    for(const t of [-.5,0,.5]){const w=Math.sqrt(1-t*t);OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,V.add(V.mul(up,-w),V.mul(right,t))),b:V.add(it.at,V.add(V.mul(up,w),V.mul(right,t))),r:.0015,col:'#d5eff2'},Y,pass),"stick");OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,V.add(V.mul(up,t),V.mul(right,-w))),b:V.add(it.at,V.add(V.mul(up,t),V.mul(right,w))),r:.0015,col:'#d5eff2'},Y,pass),"stick");}
  }};
F.PROPS.badminton_shuttle={pts:['at'],draw(ctx,it,X,pass){if(pass==='rim'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;
    const back=V.addk(it.at,it.axis,-.065),cross=V.norm(V.cross(it.axis,[0,0,1]));
    for(let i=0;i<7;i++){const a=T*i/7,end=V.add(back,V.add(V.mul(cross,.033*Math.cos(a)),[0,0,.033*Math.sin(a)]));OBJ41.child(ctx,X,"handle-10",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:end,r:.007,col:i%2?'#d7efff':'#ffffff'},Y,'fill'),"stick");}
    OBJ41.child(ctx,X,"detail-11",Y=>F.PROPS.ball.draw(ctx,{at:it.at,r:.019,col:'#ffd889'},Y,'fill'),"ball");ctx.restore();}};
})();
// Painter extraction: scenes/musicvideo/moves/surf.js; sha256 8d5e91987dc40c440114e0c7de94e0f19b9cd87293fc8299dde553ca16b2ec16
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
const tilt=(q,a)=>[q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a),q[2]];
F.PROPS.surf_board={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const path=(dy,k)=>{ctx.beginPath();for(let i=0;i<=40;i++){const a=T*i/40,q=X.p(V.add(it.at,tilt([.57*Math.cos(a)*k,dy,.18*Math.sin(a)*k],it.pitch)));if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);}ctx.closePath();};
    ctx.fillStyle='#ba4b69';path(-.018,1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());ctx.fillStyle='#fa826f';path(0,1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());ctx.fillStyle='#ffd68a';path(.001,.72);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/snowboard.js; sha256 75bd32afe0fc40fc868c3e8c2aab3203c09fab9b70e4d3c1be256833a1a079a4
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
const tilt=(q,a)=>[q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a),q[2]];
F.PROPS.snowboard_board={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const path=(dy,k)=>{ctx.beginPath();for(let i=0;i<=40;i++){const a=T*i/40,q=X.p(V.add(it.at,tilt([.13*Math.cos(a)*k,dy,.52*Math.sin(a)*k],it.pitch)));if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);}ctx.closePath();};
    ctx.fillStyle='#413774';path(-.016,1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());ctx.fillStyle='#8466e8';path(0,1);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());ctx.fillStyle='#45dcce';path(.001,.68);OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hulahoop.js; sha256 3129d58b914591c60b5530941434b40d998d04e9d4f03f0d22acebd92830ce0e
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU,N=32;
F.PROPS.hulahoop_arc={pts:['a','b'],draw(ctx,it,X,pass){OBJ41.child(ctx,X,"handle-2",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.012,col:it.col},Y,pass),"stick");}};
})();
// Painter extraction: scenes/musicvideo/moves/header.js; sha256 ac57a08b724b44efc2687e9622127aaac9aaaf45a962067cdf055ca5d013a842
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.header_ball={pts:['at'],draw(ctx,it,X,pass){if(pass==='rim'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;OBJ41.child(ctx,X,"detail-2",Y=>F.PROPS.ball.draw(ctx,{at:it.at,r:.065,col:'#e9f2ff',hi:'#ffffff'},Y,'fill'),"ball");
    const q=X.p(V.add(it.at,[.02,.015,.057]));ctx.fillStyle='#516ab0';ctx.beginPath();ctx.arc(q[0],q[1],.021*X.px,0,U.TAU);OBJ41.ink(ctx,X,"surface-3",()=>ctx.fill());ctx.restore();}};
})();
// Painter extraction: scenes/musicvideo/moves/gaming.js; sha256 284ee2269b3251f2c70de36c559dcef52e2afbbfac0de4fcc1c00fd1cb371f75
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.gaming_controller={pts:['a','b'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.03,col:'#6754bc'},Y,pass),"stick");
    for(const at of [it.a,it.b]){OBJ41.child(ctx,X,"detail-4",Y=>F.PROPS.ball.draw(ctx,{at:V.add(at,[-.012,-.013,0]),r:.032,col:'#7b63d5'},Y,pass),"ball");OBJ41.child(ctx,X,"detail-4",Y=>F.PROPS.ball.draw(ctx,{at:V.add(at,[.012,.025,0]),r:.011,col:'#3bd2c3'},Y,pass),"ball");}
  }};
})();
// Painter extraction: scenes/musicvideo/moves/carrybasket.js; sha256 8033c5586b785a9fbf43da6716f909ece64dbe7d21203fcb643039dd28b10c32
(function(){
const F=OBJ41.core,U=F.U,V=U.v,STEP=.14,TRAVEL=2*STEP;
F.PROPS.carrybasket_basket={pts:['at'],draw(ctx,it,X,pass){
    const c=it.at;
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.box.draw(ctx,{at:c,size:[.18,.145,.29],col:'#dd8f36',top:'#f7bd60'},Y,pass),"box");
    for(const sg of [-1,1]){
      for(let j=-3;j<=3;j++)OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[sg*.092,-.062,j*.039]),b:V.add(c,[sg*.092,.061,j*.039]),r:.004,col:'#a96a2c'},Y,pass),"stick");
      for(let j=-2;j<=2;j++)OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.09,j*.024,sg*.147]),b:V.add(c,[.09,j*.024,sg*.147]),r:.004,col:'#fbd17a'},Y,pass),"stick");
      OBJ41.child(ctx,X,"handle-8",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.094,.075,sg*.15]),b:V.add(c,[.094,.075,sg*.15]),r:.009,col:'#ffd482'},Y,pass),"stick");
    }
    for(let j=0;j<3;j++)OBJ41.child(ctx,X,"detail-10",Y=>F.PROPS.ball.draw(ctx,{at:V.add(c,[(j%2)*.045-.025,.066,(j-1)*.075]),r:.047,col:['#54bfc3','#ec6d92','#b29be3'][j]},Y,pass),"ball");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/trashbag.js; sha256 6654f98fa86b2ec0a27866c3d1d09e949ad3916a4165640b713b78028403a75a
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.trashbag_bag={pts:['at'],draw(ctx,it,X,pass){
    const c=it.at;
    for(const [off,r] of [[[0,-.11,0],.084],[[.027,-.16,0],.072],[[-.025,-.16,.025],.064]])OBJ41.child(ctx,X,"detail-4",Y=>F.PROPS.ball.draw(ctx,{at:V.add(c,off),r,col:'#344d65'},Y,pass),"ball");
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:c,b:V.add(c,[0,-.09,0]),r:.022,taper:.65,col:'#476d80'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[0,-.018,-.028]),b:V.add(c,[0,-.018,.028]),r:.007,col:'#edaf4c'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/knit.js; sha256 acdea72ec53cd80e792cd1bc516154e009269f2771ee139c6c11dbf8152b1110
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.knit_swatch={pts:['a','b'],draw(ctx,it,X,pass){
    for(let j=0;j<9;j++){
      const t=j/8,at=V.lerp(it.a,it.b,t),end=V.add(at,[.018,-it.len,0]);
      OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:at,b:end,r:.006,col:j%2?'#e772a5':'#f6a0c1'},Y,pass),"stick");
      for(let k=1;k<6;k++){const c=V.lerp(at,end,k/6);OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.004,.007,-.004]),b:V.add(c,[.003,-.002,.004]),r:.002,col:'#ffd1df'},Y,pass),"stick");}
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/easel.js; sha256 a23b28146cac924aab22dfe0f31b01b015bc8e13ad1197c2c3d365def7e0d4d5
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.easel_mark={pts:['a','b'],draw(ctx,it,X,pass){if(pass==='rim'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;OBJ41.child(ctx,X,"handle-2",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.018,col:it.col},Y,'fill'),"stick");ctx.restore();}};
})();
// Painter extraction: scenes/musicvideo/moves/pourcoffee.js; sha256 e3d30d416acd560b76b7e9ed5fc9ea940aa090fe58b386fa0cc0675f30ca863e
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
function point(g,local,t){const x=local[0]*Math.cos(t)+local[1]*Math.sin(t),y=-local[0]*Math.sin(t)+local[1]*Math.cos(t);return V.add(g,[x,y,local[2]]);}
F.PROPS.pourcoffee_pot={pts:['at'],draw(ctx,it,X,pass){
    const pt=a=>point(it.at,a,it.tilt),c=pt([.055,-.015,0]);
    OBJ41.child(ctx,X,"detail-5",Y=>F.PROPS.ball.draw(ctx,{at:c,r:.055,col:'#e68d48'},Y,pass),"ball");
    OBJ41.child(ctx,X,"disc-6",Y=>F.PROPS.plate.draw(ctx,{at:pt([.055,.034+.08*(it.lidOpen||0),0]),axis:[Math.sin(it.tilt),Math.cos(it.tilt),0],r:.046,th:.012,col:'#f5be68'},Y,pass),"plate");
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:pt([.09,.005,0]),b:pt([.14,.04,-.035]),r:.013,taper:.5,col:'#f0ae63'},Y,pass),"stick");
    for(const [a,b] of [[[0,-.025,0],[-.022,-.025,0]],[[-.022,-.025,0],[-.022,.026,0]],[[-.022,.026,0],[.02,.026,0]]])OBJ41.child(ctx,X,"handle-8",Y=>F.PROPS.stick.draw(ctx,{a:pt(a),b:pt(b),r:.008,col:'#59518a'},Y,pass),"stick");
  }};
F.PROPS.pourcoffee_mug={pts:['at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"body-11",Y=>F.PROPS.box.draw(ctx,{at:it.at,size:[.075,.07,.075],col:'#399fba',top:'#75d6dc'},Y,pass),"box");
    OBJ41.child(ctx,X,"disc-12",Y=>F.PROPS.plate.draw(ctx,{at:V.add(it.at,[0,.036,0]),axis:[0,1,0],r:.035,th:.002,col:'#234c65'},Y,pass),"plate");
    OBJ41.child(ctx,X,"disc-13",Y=>F.PROPS.plate.draw(ctx,{at:V.add(it.at,[0,.012+.023*it.fill,0]),axis:[0,1,0],r:.031,th:.002,col:'#683b2c'},Y,pass),"plate");
    OBJ41.child(ctx,X,"handle-14",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,-.015,.049]),b:V.add(it.at,[0,.022,.049]),r:.01,col:'#70d0d7'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hangpicture.js; sha256 16763a3c5acd89384f59d046841ad35c6d621bca1e4faecdad9b6912e13df0ea
(function(){
const F=OBJ41.core,U=F.U,V=U.v,A=Math.SQRT1_2,RIGHT=[A,0,A],NORMAL=[-A,0,A];
function axes(t){return {right:V.add(V.mul(RIGHT,Math.cos(t)),[0,Math.sin(t),0]),up:V.add(V.mul(RIGHT,-Math.sin(t)),[0,Math.cos(t),0])};}
F.PROPS.hangpicture_frame={pts:['at'],draw(ctx,it,X,pass){
    const {right,up}=axes(it.tilt),pt=(x,y)=>V.add(V.addk(it.at,right,x),V.mul(up,y)),corners=[pt(-.115,-.10),pt(.115,-.10),pt(.115,.10),pt(-.115,.10)];
    if(pass==='fill'){
      ctx.fillStyle='#315784';ctx.beginPath();corners.forEach((a,i)=>{const q=X.p(a);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
      // An abstract landscape made from colour alone.
      OBJ41.child(ctx,X,"detail-8",Y=>F.PROPS.ball.draw(ctx,{at:pt(-.035,.035),r:.029,col:'#ffd06b'},Y,pass),"ball");
      OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:pt(-.08,-.045),b:pt(.075,-.025),r:.026,col:'#4bc2b5'},Y,pass),"stick");
    }
    for(let j=0;j<4;j++)OBJ41.child(ctx,X,"handle-11",Y=>F.PROPS.stick.draw(ctx,{a:corners[j],b:corners[(j+1)%4],r:.012,col:j<2?'#f8b94f':'#ce8435'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/openfridge.js; sha256 a83ac2e89ba22fd8608924082eaef9f2b77fdcb618d50942f1c6c9e617e86616
(function(){
const F=OBJ41.core,U=F.U,V=U.v,HINGE=[.42,.49,-.28];
F.PROPS.openfridge_bottle={pts:['at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"body-3",Y=>F.PROPS.box.draw(ctx,{at:V.add(it.at,[0,-.04,0]),size:[.05,.09,.05],col:'#42bcb5',top:'#a4eee3'},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,-.005,0]),b:V.add(it.at,[0,.028,0]),r:.013,col:'#75d8c9'},Y,pass),"stick");
    OBJ41.child(ctx,X,"body-5",Y=>F.PROPS.block.draw(ctx,{at:V.add(it.at,[0,.028,0]),axis:[0,1,0],len:.018,r:.015,col:'#edb75a'},Y,pass),"block");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/selfie.js; sha256 bd23c8dcdd77dcbe5468b6fca6666c36fa8315d5ee1dea6f92c8bafc4d704e56
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.selfie_phone={pts:['at'],draw(ctx,it,X,pass){
    const face=V.norm(it.face),up=[0,1,0],right=V.norm(V.cross(up,face)),c=it.at;
    const quad=(center,w,h,col)=>{const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>X.p(V.add(V.addk(center,right,a*w/2),V.mul(up,b*h/2))));if(pass==='rim')return;ctx.fillStyle=col;ctx.beginPath();pts.forEach((q,j)=>j?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-4",()=>ctx.fill());};
    quad(c,.059,.108,'#4e4484');
    // The screen faces the sitter; the review camera normally sees the lit back.
    const screen=X.p.dir(face)[2]<0;
    quad(V.addk(c,face,screen?.002:-.002),.047,.09,screen?'#8adddf':'#8b76cb');
    OBJ41.child(ctx,X,"detail-9",Y=>F.PROPS.ball.draw(ctx,{at:V.add(V.addk(c,face,screen?.004:-.004),[0,.039,0]),r:.006,col:'#31486e'},Y,pass),"ball");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/torchcut.js; sha256 a758a4f76ecb296a91074b2a2e5bb3633dd43ba1d24f0a6cdebaa232a6ed73bb
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.torchcut_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.torchcut_sparks={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    for(let i=0;i<12;i++){
      const t=U.fract(it.u*4+i/12),a=it.power*Math.pow(Math.sin(Math.PI*t),2);
      const at=V.add(it.at,[.055*t+.13*t*t,-.32*t*t,(i%5-2)*.023*t]);
      OBJ41.child(ctx,X,"light-14",Y=>F.PROPS.glow.draw(ctx,{at,r:.012,col:i%3?'#ff9c30':'#ffe59c',a},Y,pass),"glow");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/weld.js; sha256 3e7d0c50e859066af652b0a9f1fc58b438b5bb78b6b64ddc4d21d7232c447648
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.weld_sparks={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    for(let i=0;i<12;i++){
      const t=U.fract(it.u*4+i/12),a=it.power*Math.pow(Math.sin(Math.PI*t),2);
      const at=V.add(it.at,[.055*t+.13*t*t,-.32*t*t,(i%5-2)*.023*t]);
      OBJ41.child(ctx,X,"light-7",Y=>F.PROPS.glow.draw(ctx,{at,r:.012,col:i%3?'#ff9c30':'#ffe59c',a},Y,pass),"glow");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/grind.js; sha256 07312eca33f1b853fe858874f29678884a185e6e5ea4594d989d90d01d1c0150
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.grind_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.grind_sparks={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    for(let i=0;i<12;i++){
      const t=U.fract(it.u*4+i/12),a=it.power*Math.pow(Math.sin(Math.PI*t),2);
      const at=V.add(it.at,[.055*t+.13*t*t,-.32*t*t,(i%5-2)*.023*t]);
      OBJ41.child(ctx,X,"light-14",Y=>F.PROPS.glow.draw(ctx,{at,r:.012,col:i%3?'#ff9c30':'#ffe59c',a},Y,pass),"glow");
    }
  }};
F.PROPS.grind_disc={pts:['at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"disc-18",Y=>F.PROPS.plate.draw(ctx,{at:it.at,axis:[0,0,1],r:.06,th:.013,col:'#617a8e',ring:'#c3d7de'},Y,pass),"plate");
    for(let i=0;i<3;i++){
      const a=it.angle+TAU*i/3,b=a+.28;
      OBJ41.child(ctx,X,"handle-21",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[.043*Math.sin(a),.043*Math.cos(a),.014]),b:V.add(it.at,[.043*Math.sin(b),.043*Math.cos(b),.014]),r:.002,col:'#d9e7e5'},Y,pass),"stick");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/cranecab.js; sha256 eba4eb6fdbec1ce7e7faa6634b71ebb72038f83da4c87a1f8ba4cc9ba486c898
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.cranecab_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/forklift.js; sha256 cbea7088fc4984dabf79f6d19b345fefb5afe1b1dbfef46bab5c024eb3e657af
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.forklift_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.forklift_wheel={pts:['at'],draw(ctx,it,X,pass){
    for(let i=0;i<32;i++){
      const a=TAU*i/32,b=TAU*(i+1)/32;
      OBJ41.child(ctx,X,"handle-12",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,it.r*Math.sin(a),it.r*Math.cos(a)]),b:V.add(it.at,[0,it.r*Math.sin(b),it.r*Math.cos(b)]),r:.009,col:'#334b60'},Y,pass),"stick");
    }
    for(let i=0;i<3;i++){const a=it.angle+TAU*i/3;OBJ41.child(ctx,X,"handle-14",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:V.add(it.at,[0,it.r*Math.sin(a),it.r*Math.cos(a)]),r:.005,col:'#9ebdc8'},Y,pass),"stick");}
  }};
})();
// Painter extraction: scenes/musicvideo/moves/carrysheet.js; sha256 4418f11719b657c38bcec0f7dc956459af811c20c2ff2cd1b18108ee95188657
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.carrysheet_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.carrysheet_metal={pts:['a','b'],draw(ctx,it,X,pass){
    const axis=V.norm(V.sub(it.b,it.a)),c=V.add(V.lerp(it.a,it.b,.5),[0,-.235,0]);
    const yaw=Math.atan2(axis[2],axis[0]);
    OBJ41.child(ctx,X,"body-12",Y=>F.PROPS.box.draw(ctx,{at:c,size:[.52,.47,.012],yaw:yaw,col:'#789bad',top:'#d6eced'},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-13",Y=>F.PROPS.stick.draw(ctx,{a:V.addk(it.a,axis,-.13),b:V.addk(it.b,axis,.13),r:.005,col:'#c3e4e7'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/loadbin.js; sha256 905f2828c1175b6e6a3c63daa8753dda275cad4c969691f255b0f94f30c239a1
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.loadbin_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.loadbin_chunk={pts:['at'],draw(ctx,it,X,pass){
    if(!it.visible)return;OBJ41.child(ctx,X,"body-10",Y=>F.PROPS.box.draw(ctx,{at:it.at,size:[.09,.065,.11],col:it.col},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-11",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.035,.035,-.05]),b:V.add(it.at,[.035,.035,.05]),r:.008,col:'#edc77e'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/signaltruck.js; sha256 f66da00e22e475c5045d15bd0da7029708ccee0a84f65838574e6be25fd8019c
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.signaltruck_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hosedown.js; sha256 a5a507f188cb0d0ebd52e5e43eb924058ec3defd1df69a1ccce17241bbd58cb1
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.hosedown_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.hosedown_spray={pts:['at','tip'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const a=X.p(it.at),b=X.p(V.add(it.tip,[0,0,-.09])),c=X.p(V.add(it.tip,[0,0,.09]));
    ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(151,225,255,.30)';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();OBJ41.ink(ctx,X,"screen-12",()=>ctx.fill());ctx.restore();
    for(let i=0;i<7;i++){
      const t=U.fract(4*it.u+i/7),end=V.add(it.tip,[0,0,(i-3)*.026]),at=V.lerp(it.at,end,t);
      OBJ41.child(ctx,X,"light-15",Y=>F.PROPS.glow.draw(ctx,{at,r:.012,col:'#c1f5ff',a:.6*Math.sin(Math.PI*t)**2},Y,pass),"glow");
    }
    for(let i=0;i<5;i++)OBJ41.child(ctx,X,"light-17",Y=>F.PROPS.glow.draw(ctx,{at:V.add(it.tip,[.018*i,.035,(i-2)*.043]),r:.055,col:'#b6edf6',a:.19+.035*Math.sin(TAU*(it.u*4+i/5))},Y,pass),"glow");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/rollbarrel.js; sha256 e0c4a37a914981ead85edaa35303d701db4b437998c6305d12dd193f0b23ca0b
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.rollbarrel_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.rollbarrel_drum={pts:['at'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"body-10",Y=>F.PROPS.block.draw(ctx,{at:it.at,axis:[0,0,1],len:.29,r:it.r,col:'#267f9e',face:'#92bdca'},Y,pass),"block");
    for(const z of [-.145,.145])OBJ41.child(ctx,X,"disc-11",Y=>F.PROPS.plate.draw(ctx,{at:V.add(it.at,[0,0,z]),axis:[0,0,1],r:it.r,th:.004,col:'#348ca9',ring:'#bdcdd0'},Y,pass),"plate");
    for(let i=0;i<2;i++){
      const a=it.angle+i*Math.PI,tip=[it.r*.83*Math.sin(a),it.r*.83*Math.cos(a),.151];
      OBJ41.child(ctx,X,"handle-14",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,0,.151]),b:V.add(it.at,tip),r:.008,col:'#f3b43c'},Y,pass),"stick");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/strapload.js; sha256 58eb9f65751a711ffeca9523cea9e59e0b1716abe59438091f446afaa51590e0
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.strapload_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/scalecheck.js; sha256 18e0a64f58477c753d5e14eefa52b691668648ed8ffb6ad35c1741102ac57e3c
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.scalecheck_hat={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const c=X.p(it.at),r=.091*X.px;
    const dome=(dx,dy,k)=>{ctx.beginPath();ctx.moveTo(c[0]+dx-r*k,c[1]+dy);ctx.arc(c[0]+dx,c[1]+dy,r*k,Math.PI,TAU);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());};
    ctx.fillStyle='#ad6a17';dome(0,0,1);ctx.fillStyle='#ffc43b';dome(-r*.08,-r*.045,.9);
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.105,0,0]),b:V.add(it.at,[.11,0,0]),r:.009,col:'#ffd956'},Y,pass),"stick");
  }};
F.PROPS.scalecheck_clipboard={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const up=[.94,.342,0],right=[0,0,1],normal=[-.342,.94,0];
    function panel(w,h,col,offset){
      const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>X.p(V.addk(V.addk(V.addk(it.at,right,a*w/2),up,b*h/2),normal,offset)));
      ctx.fillStyle=col;ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-14",()=>ctx.fill());
    }
    panel(.22,.16,'#9b673b',-.004);panel(.204,.145,'#f6dfab',0);
    OBJ41.child(ctx,X,"handle-17",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[.065,.026,-.033]),b:V.add(it.at,[.065,.026,.033]),r:.008,col:'#839ca9'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/hopscotch.js; sha256 efbd870e6383a18015e53e1312aff1758ebb05aff24ebb5ebc02b3d8fa6b205f
(function(){
const F=OBJ41.core,U=F.U,V=U.v,PI=Math.PI;
F.PROPS.hopscotch_squares={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    for(let i=0;i<4;i++)for(const z of i%2?[-.09,.09]:[0]){
      const w=i%2?.17:.20,pts=[[-.09,-w/2],[.09,-w/2],[.09,w/2],[-.09,w/2]].map(q=>X.p(V.add(it.at,[i*.20+q[0],0,z+q[1]])));
      ctx.lineWidth=.006*X.px;ctx.lineJoin='round';ctx.strokeStyle=i%2?'#ffd56f':'#80e8ed';ctx.beginPath();
      pts.forEach((q,j)=>j?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();OBJ41.ink(ctx,X,"edge-7",()=>ctx.stroke());
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/swingset.js; sha256 1680d53c921cf95b1ac4a35b631cfcaea1e46fcb0a4a5b340eb7d76a85dffef6
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a),v[2]];
F.PROPS.swingset_seat={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const pts=[[-.105,.015,-.19],[.105,.015,-.19],[.105,.015,.19],[-.105,.015,.19],[-.105,-.015,.19],[.105,-.015,.19]].map(v=>X.p(V.add(it.at,rot(v,it.angle))));
    for(const [inds,col] of [[[0,1,2,3],'#ffb83f'],[[3,2,5,4],'#cf663a']]){
      ctx.fillStyle=col;ctx.beginPath();inds.forEach((j,i)=>i?ctx.lineTo(pts[j][0],pts[j][1]):ctx.moveTo(pts[j][0],pts[j][1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/kite.js; sha256 7e431b772133ef0bdb3611c4c0993f4444ce1f0845c2cbe87e9c40a8121cbdd1
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.kite_diamond={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const a=it.sway,off=[[0,.17,0],[.13,0,0],[0,-.14,0],[-.13,0,0],[0,0,.014]];
    const pts=off.map(q=>X.p(V.add(it.at,[q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a),q[2]])));
    for(const [inds,col] of [[[0,1,4],'#ffb947'],[[1,2,4],'#e9589c'],[[2,3,4],'#9d49ce'],[[3,0,4],'#41d9e4']]){
      ctx.fillStyle=col;ctx.beginPath();inds.forEach((j,i)=>i?ctx.lineTo(pts[j][0],pts[j][1]):ctx.moveTo(pts[j][0],pts[j][1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    }
    let prev=V.add(it.at,[.14*Math.sin(a),-.14*Math.cos(a),0]);
    for(let i=1;i<=7;i++){
      const next=V.add(it.at,[.14*Math.sin(a)+.035*Math.sin(it.phase-i*.7),-.14*Math.cos(a)-i*.045,0]);
      OBJ41.child(ctx,X,"handle-12",Y=>F.PROPS.stick.draw(ctx,{a:prev,b:next,r:i%2?.005:.010,col:i%2?'#ffe8a6':'#ff6e9f'},Y,pass),"stick");prev=next;
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/bubbles.js; sha256 27dacdcd96fcb6a892e76ee8aa14bee3010410ab516633a67e73043bd31b19a7
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.bubbles_ring={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;const c=X.p(it.at),r=.029*X.px;
    ctx.lineWidth=.008*X.px;ctx.strokeStyle='#d33d89';ctx.beginPath();ctx.arc(c[0],c[1],r,0,U.TAU);OBJ41.ink(ctx,X,"edge-4",()=>ctx.stroke());
    ctx.lineWidth=.003*X.px;ctx.strokeStyle='#ffabdf';ctx.beginPath();ctx.arc(c[0]-.001*X.px,c[1]-.002*X.px,r,-2.8,-.4);OBJ41.ink(ctx,X,"edge-5",()=>ctx.stroke());
  }};
F.PROPS.bubbles_bubble={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill'||it.alpha<=0)return;const c=X.p(it.at),r=it.r*X.px;
    ctx.save();ctx.globalAlpha*=it.alpha;ctx.fillStyle='rgba(97,214,255,0.20)';ctx.beginPath();ctx.arc(c[0],c[1],r,0,U.TAU);OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());
    ctx.lineWidth=.0025*X.px;ctx.strokeStyle='#8eeaff';OBJ41.ink(ctx,X,"edge-10",()=>ctx.stroke());ctx.strokeStyle='#fff0fe';ctx.lineWidth=.004*X.px;
    ctx.beginPath();ctx.arc(c[0],c[1],r*.80,-2.8,-1.2);OBJ41.ink(ctx,X,"edge-11",()=>ctx.stroke());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/snowball.js; sha256 d8e6fb86428efabcb43e8a9a04d8192199d1003f3227aabca445541718671153
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.snowball_snow={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;
    OBJ41.child(ctx,X,"detail-4",Y=>F.PROPS.ball.draw(ctx,{at:it.at,r:.031,col:'#cfedff',hi:'#ffffff'},Y,pass),"ball");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/sandcastle.js; sha256 98df483256f670a0d96c43d47a1fa43475d6dccbb9c0cdc3ed90dabc17fc7353
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
const RING=Array.from({length:16},(_,i)=>[Math.cos(U.TAU*i/16),Math.sin(U.TAU*i/16)]);
F.PROPS.sandcastle_mound={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const base=RING.map(q=>X.p(V.add(it.at,[.17*q[0],0,.17*q[1]])));
    const top=RING.map(q=>X.p(V.add(it.at,[.125*q[0],.095,.125*q[1]]))),peak=X.p(V.add(it.at,[0,.108,0])),faces=[];
    for(let i=0;i<16;i++){const j=(i+1)%16;
      faces.push({q:[base[i],base[j],top[j],top[i]],col:U.mix('#efb458',X.S.shade,.10+.12*Math.max(0,RING[i][1]))},
        {q:[top[i],top[j],peak],col:'#ffce7a'});
    }
    faces.sort((a,b)=>b.q.reduce((v,q)=>v+q[2],0)/b.q.length-a.q.reduce((v,q)=>v+q[2],0)/a.q.length);
    for(const f of faces){ctx.fillStyle=f.col;ctx.beginPath();f.q.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-12",()=>ctx.fill());}
  }};
F.PROPS.sandcastle_bucket={pts:['at','grip'],draw(ctx,it,X,pass){
    if(pass!=='fill')return;
    const axis=[0,Math.cos(it.angle),Math.sin(it.angle)],side=[0,-Math.sin(it.angle),Math.cos(it.angle)];
    const pts=[];for(const y of [-.05,.05])for(let i=0;i<16;i++){
      const a=U.TAU*i/16,r=y<0?.043:.060;pts.push(X.p(V.add(V.addk(it.at,axis,y),[r*Math.cos(a),side[1]*r*Math.sin(a),side[2]*r*Math.sin(a)])));}
    for(let i=0;i<16;i++){
      const j=(i+1)%16;ctx.fillStyle=i<8?'#ff8e45':'#cb4858';ctx.beginPath();
      for(const [n,k] of [i,j,j+16,i+16].entries()){const q=pts[k];n?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}ctx.closePath();OBJ41.ink(ctx,X,"surface-21",()=>ctx.fill());
    }
    const end=it.angle<Math.PI/2?16:0;ctx.fillStyle=it.angle<Math.PI/2?'#8e3a70':'#ffb15e';ctx.beginPath();
    for(let i=0;i<16;i++){const q=pts[end+i];i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}ctx.closePath();OBJ41.ink(ctx,X,"surface-24",()=>ctx.fill());
    OBJ41.child(ctx,X,"handle-25",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:it.grip,r:.007,col:'#ffe07c'},Y,pass),"stick");
  }};
F.PROPS.sandcastle_tower={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;
    OBJ41.child(ctx,X,"body-29",Y=>F.PROPS.box.draw(ctx,{at:V.add(it.at,[0,.055,0]),size:[.105,.11,.105],col:'#db9a43',top:'#ffce77'},Y,pass),"box");
    for(const x of [-.038,.038])for(const z of [-.038,.038])OBJ41.child(ctx,X,"body-30",Y=>F.PROPS.box.draw(ctx,{at:V.add(it.at,[x,.12,z]),size:[.03,.03,.03],col:'#e8ad54',top:'#ffe49c'},Y,pass),"box");
    ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/skipstone.js; sha256 5b8e8f99872709923672f6da0009c8a1609444e20f82b676fc30fe0f6760ce0c
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.skipstone_stone={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;
    OBJ41.child(ctx,X,"disc-4",Y=>F.PROPS.plate.draw(ctx,{at:it.at,axis:[0,1,0],r:.025,th:.012,col:'#70c6df'},Y,pass),"plate");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/paperplane.js; sha256 c04a08af1296508b3bbf3777625862421984d5654f3c3865f54c197a304388cf
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.paperplane_plane={pts:['at'],draw(ctx,it,X,pass){
    if(pass!=='fill'||it.alpha<=0)return;
    const pts=[[.12,0,0],[-.075,.014,-.075],[-.045,-.018,0],[-.075,.014,.075]].map(v=>X.p(V.add(it.at,v)));
    ctx.save();ctx.globalAlpha*=it.alpha;
    for(const [inds,col] of [[[0,1,2],'#bcefff'],[[0,2,3],'#549edb']]){
      ctx.fillStyle=col;ctx.beginPath();inds.forEach((j,i)=>i?ctx.lineTo(pts[j][0],pts[j][1]):ctx.moveTo(pts[j][0],pts[j][1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
    }ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/magician.js; sha256 2a6f2163e8c7bf66e631ce205bd58ad9842b07228831681f5326101e60747616
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.magician_hat={pts:['at'],draw(ctx,it,X,pass){
    const c=X.p(it.at),s=X.px;
    const path=(k,dx,dy)=>{
      ctx.moveTo(c[0]+dx-.063*s*k,c[1]+dy-.012*s);
      ctx.lineTo(c[0]+dx-.053*s*k,c[1]+dy-.117*s);
      ctx.quadraticCurveTo(c[0]+dx,c[1]+dy-.128*s,c[0]+dx+.053*s*k,c[1]+dy-.117*s);
      ctx.lineTo(c[0]+dx+.063*s*k,c[1]+dy-.012*s);ctx.closePath();
    };
    if(pass==='rim'){path(1,...X.ro);return;}
    ctx.fillStyle='#30284e';ctx.beginPath();path(1,0,0);OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());
    ctx.fillStyle='#7256bd';ctx.beginPath();path(.8,-.005*s,-.002*s);OBJ41.ink(ctx,X,"surface-12",()=>ctx.fill());
    ctx.fillStyle='#f15b9d';OBJ41.ink(ctx,X,"surface-13",()=>ctx.fillRect(c[0]-.058*s,c[1]-.037*s,.116*s,.018*s));
    ctx.fillStyle='#483477';ctx.beginPath();ctx.ellipse(c[0],c[1]-.009*s,.10*s,.018*s,0,0,U.TAU);OBJ41.ink(ctx,X,"surface-14",()=>ctx.fill());
    ctx.fillStyle='#221f3b';ctx.beginPath();ctx.ellipse(c[0],c[1]-.119*s,.05*s,.009*s,0,0,U.TAU);OBJ41.ink(ctx,X,"surface-15",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/spotlight.js; sha256 b2e36b07b8cddf3a6016cb014406cb688d956efd4c8220abbdb5cee802531e50
(function(){
const F=OBJ41.core,U=F.U;
F.PROPS.spotlight_cone={pts:['at','tip'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const a=X.p(it.at),b=X.p(it.tip),r=.41*X.px;
    ctx.save();const g=ctx.createLinearGradient(b[0],b[1],a[0],a[1]);
    g.addColorStop(0,'rgba(255,223,119,0.03)');g.addColorStop(1,'rgba(255,223,119,0.13)');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(a[0]-r,a[1]);
    ctx.quadraticCurveTo(a[0],a[1]+.065*X.px,a[0]+r,a[1]);ctx.closePath();OBJ41.ink(ctx,X,"surface-8",()=>ctx.fill());
    ctx.fillStyle='rgba(255,222,112,0.24)';ctx.beginPath();ctx.ellipse(a[0],a[1],r,.065*X.px,0,0,U.TAU);OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/puppet.js; sha256 fc2406e0c90393dd302c6e91e8c1ee056ca55374e9c9cd14bb77759cc454ba7a
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.puppet_sock={pts:['at','tip','jaw'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,-.065,0]),b:V.add(it.at,[0,.045,0]),r:.036,col:'#22bfb1'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,.038,0]),b:it.tip,r:.035,col:'#57e3c1'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[0,.014,0]),b:it.jaw,r:.022,col:'#22bfb1'},Y,pass),"stick");
    if(pass==='rim')return;
    const a=X.p(it.tip),b=X.p(it.jaw),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    ctx.strokeStyle='#21566c';ctx.lineWidth=Math.max(1,.005*X.px);ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(m[0]-.018*X.px,m[1]);ctx.quadraticCurveTo(m[0],m[1]+.004*X.px,m[0]+.018*X.px,m[1]);/* mouth removed: faceless object contract */
  }};
})();
// Painter extraction: scenes/musicvideo/moves/cheerleader.js; sha256 90a78e14175f2c31fe72810104b0101117d9e73039d778827504b64e44f283c1
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.cheerleader_pom={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    OBJ41.child(ctx,X,"light-4",Y=>F.PROPS.glow.draw(ctx,{at:it.at,r:.10,col:it.col,a:.5},Y,pass),"glow");
    const c=X.p(it.at),r=.058*X.px;
    ctx.save();ctx.lineCap='round';
    for(let j=0;j<18;j++){
      const t=U.TAU*j/18,itR=r*(j%3===0?1.15:.86);
      ctx.strokeStyle=j%2?it.col:U.mix(it.col,X.S.shade,.35);ctx.lineWidth=.009*X.px;
      ctx.beginPath();ctx.moveTo(c[0]+.15*r*Math.cos(t),c[1]+.15*r*Math.sin(t));
      ctx.quadraticCurveTo(c[0]+.65*itR*Math.cos(t+.16),c[1]+.65*itR*Math.sin(t+.16),c[0]+itR*Math.cos(t),c[1]+itR*Math.sin(t));OBJ41.ink(ctx,X,"edge-11",()=>ctx.stroke());
    }
    ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/windwalk.js; sha256 411f3d875080e91caba0f60a5bd83da9c792e6be86bde1960b2fc6cf0e53d8e1
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
F.PROPS.windwalk_streak={pts:['a','b'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const a=X.p(it.a),b=X.p(it.b);ctx.save();ctx.globalCompositeOperation='screen';
    ctx.strokeStyle=U.rgba('#a9eaff',it.alpha);ctx.lineWidth=X.px*.004;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);OBJ41.ink(ctx,X,"screen-6",()=>ctx.stroke());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/wade.js; sha256 8a5910da73f4a0c0eda99ddbbe508717b6dccc749265fa2c8c1815f9ac41c35d
(function(){
const F=OBJ41.core,U=F.U,T=U.TAU;
F.PROPS.wade_water={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;ctx.save();ctx.globalCompositeOperation='screen';
    const c=X.p(it.at);ctx.translate(c[0],c[1]);
    const d=X.p.dir([1,0,0]),e=X.p.dir([0,0,1]);
    // A world-plane ellipse with a minimum projected thickness reads as a water band.
    ctx.fillStyle=U.rgba('#23bfe3',it.alpha);ctx.beginPath();
    for(let j=0;j<=48;j++){const a=T*j/48,x=it.r*Math.cos(a),z=it.r*.85*Math.sin(a);
      const px=(d[0]*x+e[0]*z)*X.px,py=(d[1]*x+e[1]*z)*X.px+Math.sin(a)*.012*X.px;
      if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
    ctx.closePath();OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());ctx.strokeStyle=U.rgba('#91f4ff',it.alpha*1.8);ctx.lineWidth=.003*X.px;OBJ41.ink(ctx,X,"edge-11",()=>ctx.stroke());ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/chopwood.js; sha256 2e98a2741d201caaa007a44276f0a34a010e557e9807111724bb710d95768cca
(function(){
const F=OBJ41.core,U=F.U,V=U.v,L=.32,A=-.767,HIT_Y=.32-(L+.055)*Math.sin(A)+.075*Math.cos(A);
F.PROPS.chopwood_axe={pts:['at'],draw(ctx,it,X,pass){
    const d=it.axis,n=[d[1],-d[0],0];
    const pts=[V.addk(V.addk(it.at,d,-.034),n,-.018),V.addk(V.addk(it.at,d,.034),n,-.018),
      V.addk(V.addk(it.at,d,.055),n,.075),V.addk(V.addk(it.at,d,-.055),n,.075)];
    function face(dx,dy,k){const c=X.p(it.at),q=pts.map(a=>X.p(a));ctx.moveTo(c[0]+(q[0][0]-c[0])*k+dx,c[1]+(q[0][1]-c[1])*k+dy);
      for(let i=1;i<4;i++)ctx.lineTo(c[0]+(q[i][0]-c[0])*k+dx,c[1]+(q[i][1]-c[1])*k+dy);ctx.closePath();}
    if(pass==='rim'){face(X.ro[0],X.ro[1],1);return;}
    ctx.fillStyle='#315c7b';ctx.beginPath();face(0,0,1);OBJ41.ink(ctx,X,"surface-9",()=>ctx.fill());
    ctx.fillStyle='#88d7e6';ctx.beginPath();face(-X.px*.003,-X.px*.003,.86);OBJ41.ink(ctx,X,"surface-10",()=>ctx.fill());
  }};
F.PROPS.chopwood_log={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;ctx.save();ctx.globalAlpha*=it.alpha;
    OBJ41.child(ctx,X,"body-14",Y=>F.PROPS.block.draw(ctx,it,Y,pass),"block");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/plantseed.js; sha256 70689cd8fd673b7d1ae04fb34cbe165642883ce601c122df1a382a04796e28c4
(function(){
const F=OBJ41.core,U=F.U,V=U.v,T=U.TAU;
F.PROPS.plantseed_can={pts:['grip','spout'],draw(ctx,it,X,pass){
    const c=V.add(it.grip,[0,-.07,0]);
    OBJ41.child(ctx,X,"body-4",Y=>F.PROPS.box.draw(ctx,{at:c,size:[.095,.09,.09],col:'#16aaae',top:'#65e3d0'},Y,pass),"box");
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[.035,.005,0]),b:it.spout,r:.013,col:'#26c7be'},Y,pass),"stick");
    for(const z of [-1,1])OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[0,.035,z*.035]),b:V.add(it.grip,[0,0,z*.035]),r:.007,col:'#f6b64c'},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.grip,[0,0,-.035]),b:V.add(it.grip,[0,0,.035]),r:.008,col:'#f6b64c'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/pillcount.js; sha256 eac109710bcb7006a41ede0ff6700902aec7c01777b1b460fb9b02afd9302cdb
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.pillcount_capsule={pts:['at'],draw(ctx,it,X,pass){
    if(it.visible===false)return;
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.at,[-.005,0,0]),b:it.at,r:.0045,col:'#f9ead3',shine:false},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:V.add(it.at,[.005,0,0]),r:.0045,col:'#e8658d',shine:false},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/wheelchair.js; sha256 e7c1b9fc4a015343d60893851d6e98d39339d6f2195568931726b4237688ef51
(function(){
const F=OBJ41.core,U=F.U,V=U.v,RR=.19;
F.PROPS.wheelchair_wheel={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const at=it.at,point=(a,r)=>X.p(V.add(at,[r*Math.cos(a),r*Math.sin(a),0]));
    ctx.save();ctx.lineCap='round';
    for(const [r,w,col] of [[RR-.009,.018,'#293e66'],[RR-.009,.006,'#6397ba'],[RR-.028,.005,'#c2e4ed']]){
      ctx.beginPath();for(let i=0;i<=48;i++){const q=point(U.TAU*i/48,r);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}ctx.lineWidth=w*X.px;ctx.strokeStyle=col;OBJ41.ink(ctx,X,"edge-7",()=>ctx.stroke());
    }
    for(let i=0;i<8;i++){const a=it.angle+U.TAU*i/8;OBJ41.child(ctx,X,"handle-9",Y=>F.PROPS.stick.draw(ctx,{a:at,b:V.add(at,[(RR-.022)*Math.cos(a),(RR-.022)*Math.sin(a),0]),r:.003,col:'#72bed1'},Y,'fill'),"stick");}
    OBJ41.child(ctx,X,"disc-10",Y=>F.PROPS.plate.draw(ctx,{at,axis:[0,0,1],r:.022,th:.015,col:'#e6ad55'},Y,'fill'),"plate");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/swordslash.js; sha256 c0c74952b19e4ed72bba2d03e9afb49d8ecb6cf0c47a9679990da6c40acb3360
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.swordslash_blade={pts:['a','b'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const d=V.norm(V.sub(it.b,it.a)),w=V.mul(V.norm(V.cross(d,[0,0,1])),.026);
    const q=[V.add(it.a,w),V.add(V.lerp(it.a,it.b,.85),w),it.b,V.sub(V.lerp(it.a,it.b,.85),w),V.sub(it.a,w)].map(X.p);
    ctx.fillStyle='#32d9ed';ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
    const a=X.p(it.a),b=X.p(it.b);ctx.fillStyle='#baf9ff';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(q[0][0],q[0][1]);ctx.lineTo(q[1][0],q[1][1]);ctx.lineTo(b[0],b[1]);ctx.closePath();OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
  }};
F.PROPS.swordslash_streak={pts:['a','b'],draw(ctx,it,X,pass){
    if(pass==='rim'||it.alpha<=0)return;
    ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha*=it.alpha*.20;
    OBJ41.child(ctx,X,"handle-12",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.022,col:'#52c9ff',shine:false},Y,pass),"stick");
    ctx.globalAlpha*=4;OBJ41.child(ctx,X,"handle-13",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.006,col:'#b4fcff',shine:false},Y,pass),"stick");ctx.restore();
  }};
})();
// Painter extraction: scenes/musicvideo/moves/flypose.js; sha256 e2c4ec9bea09f1b944ccf034d89d75dda049c5ea59981f006ecb9938fb85542c
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.flypose_cape={pts:['a','b','c','d'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const q=[it.a,it.b,it.c,it.d].map(X.p);
    ctx.fillStyle=it.col;ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(...v.slice(0,2)):ctx.moveTo(...v.slice(0,2)));ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());
    const m=X.p(V.lerp(it.a,it.b,.38)),n=X.p(V.lerp(it.d,it.c,.38));
    ctx.fillStyle='#ff639a';ctx.beginPath();ctx.moveTo(...q[0].slice(0,2));ctx.lineTo(...m.slice(0,2));ctx.lineTo(...n.slice(0,2));ctx.lineTo(...q[3].slice(0,2));ctx.closePath();OBJ41.ink(ctx,X,"surface-7",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/spearthrust.js; sha256 ea194036f1454f475b8ea9aff0bfcc136dfbc95c58f03c553b1ae8860bce52f2
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.spearthrust_tip={pts:['a','b'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const a=X.p(it.a),b=X.p(it.b),dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,w=.035*X.px;
    ctx.fillStyle='#1db8ce';ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(a[0]-dy*w/n,a[1]+dx*w/n);ctx.lineTo(a[0]+dy*w/n,a[1]-dx*w/n);ctx.closePath();OBJ41.ink(ctx,X,"surface-5",()=>ctx.fill());
    ctx.fillStyle='#a5f7fb';ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(a[0]-dy*w/n,a[1]+dx*w/n);ctx.lineTo(a[0],a[1]);ctx.closePath();OBJ41.ink(ctx,X,"surface-6",()=>ctx.fill());
  }};
})();
// Painter extraction: scenes/musicvideo/moves/ropeclimb.js; sha256 5dd016d23e2156ecb4e3c5d1a3622b4adce7aadaf69bcbdc47c34e5df2aa6c5c
(function(){
const F=OBJ41.core,U=F.U,V=U.v;
F.PROPS.ropeclimb_rope={pts:['a','b'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    OBJ41.child(ctx,X,"handle-4",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.014,col:'#eea544'},Y,pass),"stick");
    // The braid is periodic in height: no visible reset of the hanging rope.
    for(let j=-1;j<30;j++){
      const y=it.a[1]+j*.05-it.scroll,lo=Math.max(it.a[1],y),hi=Math.min(it.b[1],y+.025);
      if(hi>lo)OBJ41.child(ctx,X,"handle-8",Y=>F.PROPS.stick.draw(ctx,{a:[it.a[0]-.004,lo,it.a[2]+.011],b:[it.a[0]+.004,hi,it.a[2]+.011],r:.003,col:'#ffe48b'},Y,pass),"stick");
    }
  }};
})();
// Painter extraction: scenes/musicvideo/moves/rollsuitcase.js; sha256 7928c44452abd23a5796b58a6ff1407b445ccce9352ee2f26272153926b7da72
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.rollsuitcase_case={pts:['at','grip'],draw(ctx,it,X,pass){
    const up=V.norm(V.sub(it.grip,it.at)),fwd=[up[1],-up[0],0],c=V.addk(it.at,up,.185);
    const point=(x,y,z)=>V.add(V.addk(V.addk(c,fwd,x),up,y),[0,0,z]);
    const face=(pts,col)=>{const q=pts.map(X.p);ctx.moveTo(q[0][0]+(pass==='rim'?X.ro[0]:0),q[0][1]+(pass==='rim'?X.ro[1]:0));for(const a of q.slice(1))ctx.lineTo(a[0]+(pass==='rim'?X.ro[0]:0),a[1]+(pass==='rim'?X.ro[1]:0));ctx.closePath();};
    for(const [pts,col] of [
      [[point(-.07,-.135,-.085),point(.07,-.135,-.085),point(.07,.135,-.085),point(-.07,.135,-.085)],'#a32b79'],
      [[point(-.07,-.135,.085),point(.07,-.135,.085),point(.07,.135,.085),point(-.07,.135,.085)],'#eb4b9c'],
      [[point(.07,-.135,-.085),point(.07,-.135,.085),point(.07,.135,.085),point(.07,.135,-.085)],'#c72b86'],
      [[point(-.07,.135,-.085),point(.07,.135,-.085),point(.07,.135,.085),point(-.07,.135,.085)],'#ff91c5']]){
      if(pass==='fill'){ctx.beginPath();ctx.fillStyle=col;}face(pts,col);if(pass==='fill')OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());
    }
    for(const s of [-1,1]){
      OBJ41.child(ctx,X,"handle-14",Y=>F.PROPS.stick.draw(ctx,{a:V.add(V.addk(it.at,up,.30),[0,0,s*.05]),b:V.add(it.grip,[0,0,s*.05]),r:.007,col:'#a8cbe4'},Y,pass),"stick");
      OBJ41.child(ctx,X,"disc-15",Y=>F.PROPS.plate.draw(ctx,{at:V.add(it.at,[0,0,s*.102]),axis:[0,0,1],r:.035,th:.013,col:'#3c4477'},Y,pass),"plate");
    }
    OBJ41.child(ctx,X,"handle-17",Y=>F.PROPS.stick.draw(ctx,{a:V.add(it.grip,[0,0,-.06]),b:V.add(it.grip,[0,0,.06]),r:.013,col:'#683c9c'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/steerwheel.js; sha256 6e18d7c19a59ef39af1c36004736cbcf9516b5fa36e9884d2b6a649c1edb9bd4
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
const centre=[.075,.54,0],radius=.106;
F.PROPS.steerwheel_wheel={pts:['at'],draw(ctx,it,X,pass){
    const pt=a=>V.add(it.at,[-.02*Math.sin(a),radius*Math.sin(a),radius*Math.cos(a)]);
    for(let j=0;j<32;j++)OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:pt(TAU*j/32),b:pt(TAU*(j+1)/32),r:.012,col:'#8b65db',shine:false},Y,pass),"stick");
    for(let j=0;j<3;j++)OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:it.at,b:pt(it.angle+TAU*j/3),r:.009,col:'#b89cef'},Y,pass),"stick");
    OBJ41.child(ctx,X,"disc-7",Y=>F.PROPS.plate.draw(ctx,{at:it.at,axis:[1,.19,0],r:.025,th:.012,col:'#5a47a1'},Y,pass),"plate");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/shovelsnow.js; sha256 b2c73ebd2a56e97179ef11c6068af54990f0e2157ab687b5c7b0833e0aada567
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.shovelsnow_blade={pts:['at'],draw(ctx,it,X,pass){
    const axis=it.axis,w=V.norm(V.sub([0,0,1],V.mul(axis,axis[2])));
    const point=(s,t)=>V.addk(V.addk(it.at,w,s),axis,t);
    const corners=[point(-.10,-.055),point(.10,-.055),point(.12,.055),point(-.12,.055)];
    const path=k=>{const q=corners.map(v=>X.p(V.lerp(it.at,v,k))),off=pass==='rim'?X.ro:[0,0];
      const mid=(a,b,t)=>[U.lerp(a[0],b[0],t)+off[0],U.lerp(a[1],b[1],t)+off[1]];
      ctx.moveTo(...mid(q[3],q[0],.85));
      for(let j=0;j<4;j++){const c=q[j],n=q[(j+1)%4];ctx.quadraticCurveTo(c[0]+off[0],c[1]+off[1],...mid(c,n,.15));ctx.lineTo(...mid(c,n,.85));}ctx.closePath();};
    if(pass==='rim'){path(1);return;}
    ctx.beginPath();path(1);ctx.fillStyle='#216798';OBJ41.ink(ctx,X,"surface-11",()=>ctx.fill());
    ctx.beginPath();path(.88);ctx.fillStyle='#32bce4';OBJ41.ink(ctx,X,"surface-12",()=>ctx.fill());
    OBJ41.child(ctx,X,"handle-13",Y=>F.PROPS.stick.draw(ctx,{a:point(-.106,.05),b:point(.106,.05),r:.008,col:'#a1f0ef'},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/carrybaby.js; sha256 1dc02fc94340a2bae6346857dee68e3b1e7556190bf11f616ab79adb31d416a9
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.carrybaby_bundle={pts:['a','b'],draw(ctx,it,X,pass){
    OBJ41.child(ctx,X,"handle-3",Y=>F.PROPS.stick.draw(ctx,{a:it.a,b:it.b,r:.069,col:'#a060e8',taper:.8,shine:false},Y,pass),"stick");
    const c=V.lerp(it.a,it.b,.56);
    OBJ41.child(ctx,X,"handle-5",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[.047,.039,-.045]),b:V.add(c,[.047,-.04,.045]),r:.015,col:'#e7b4ff',shine:false},Y,pass),"stick");
  }};
})();
// Painter extraction: scenes/musicvideo/moves/pushstroller.js; sha256 e4ef3a237fe6f78538cde74caa8aae5736bfd00c80080e8c34f4a5bac947c853
(function(){
const F=OBJ41.core,U=F.U,V=U.v,TAU=U.TAU;
F.PROPS.pushstroller_pram={pts:['at','left','right'],draw(ctx,it,X,pass){
    const c=it.at;
    for(const s of [-1,1]){
      for(const x of [-.16,.16])OBJ41.child(ctx,X,"disc-5",Y=>F.PROPS.plate.draw(ctx,{at:V.add(c,[x,.05,s*.17]),axis:[0,0,1],r:.05,th:.018,col:'#51477f'},Y,pass),"plate");
      for(const x of [-.16,.16])OBJ41.child(ctx,X,"handle-6",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[x,.08,s*.145]),b:V.add(c,[-x*.5,.36,s*.145]),r:.012,col:'#69c7d3'},Y,pass),"stick");
      OBJ41.child(ctx,X,"handle-7",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[-.1,.32,s*.145]),b:s<0?it.left:it.right,r:.014,col:'#4b8cb6'},Y,pass),"stick");
    }
    OBJ41.child(ctx,X,"body-9",Y=>F.PROPS.box.draw(ctx,{at:V.add(c,[0,.37,0]),size:[.35,.17,.31],col:'#14aaad',top:'#63e4cf'},Y,pass),"box");
    // A rounded hood covers the far end; the handle stays clear of the figure.
    OBJ41.child(ctx,X,"handle-11",Y=>F.PROPS.stick.draw(ctx,{a:V.add(c,[.105,.49,-.105]),b:V.add(c,[.105,.49,.105]),r:.083,col:'#1bcab6',shine:false},Y,pass),"stick");
    OBJ41.child(ctx,X,"handle-12",Y=>F.PROPS.stick.draw(ctx,{a:it.left,b:it.right,r:.017,col:'#7454aa'},Y,pass),"stick");
  }};
})();
})();
