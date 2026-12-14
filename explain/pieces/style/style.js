/* Measured light/colour tools. Logical frame 1280x720; V maps logical units.
   No load-time paint, caches, random state or changes to existing pieces.
   Call grade once after drawing, on a CPU 2D context (willReadFrequently:true).
   See docs/style/ASSETS-STYLE.md for calibration, coverage and limits.
   Step 2 (2026-12-06): each family has its own subject hues; archival is warm and
   muted; light carries the saturated accent in its body; pale grounds (bright)
   get a saturated warm glow and rays in a deeper tint of the ground itself. */
(function () {
  'use strict';
  const EX=window.EXPLAIN, W=1280,H=720,TAU=Math.PI*2,I={ox:0,oy:0,s:1};
  const fail=s=>{throw new Error('style: '+s);};
  const num=(x,n,lo=-1e7,hi=1e7)=>Number.isFinite(x)&&x>=lo&&x<=hi?x:fail(n+' outside '+lo+'..'+hi);
  const opt=(o,k,d,lo,hi)=>num(o[k]??d,k,lo,hi);
  const clamp=x=>Math.max(0,Math.min(1,x));
  const rgb=c=>/^#[0-9a-f]{6}$/i.test(c)?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):fail('colour must be #rrggbb');
  const rgba=(c,a)=>'rgba('+rgb(c).join(',')+','+clamp(a)+')';
  const mix=(c,d,k)=>{const a=rgb(c),b=rgb(d);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('');};
  const mod=(x,n)=>((x%n)+n)%n;
  function hash(i,seed=1) {let h=Math.imul(i^seed,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967296;}
  /* One cool ground family, three subject hues that fit it, ONE warm accent (rule 4).
     night: blue-violet space; abstract: lighter, more saturated blue-violet; bright:
     cream and mint with dark saturated subjects; archival: warm and muted (rule 11). */
  const palettes={
    night:{ground:'#15144f',groundLight:'#1d1c5e',subject1:'#4a3aa8',subject2:'#2a8cff',subject3:'#d2459c',accent:'#ffe800'},
    abstract:{ground:'#352d72',groundLight:'#463c94',subject1:'#8b3cf0',subject2:'#1a9bff',subject3:'#ff4f86',accent:'#ffe000'},
    bright:{ground:'#c8ecd8',groundLight:'#f4ecd0',subject1:'#2d1f7a',subject2:'#b0285f',subject3:'#8cc63f',accent:'#ff8000'},
    archival:{ground:'#33200f',groundLight:'#5a3a1c',subject1:'#c08a3e',subject2:'#a2553a',subject3:'#5f7f7a',accent:'#e8a040'}
  };
  function palette(family='night') {if(!Object.hasOwn(palettes,family))fail('unknown palette '+family);return {...palettes[family]};}
  function view(V=I) {return {ox:num(V.ox??0,'V.ox'),oy:num(V.oy??0,'V.oy'),s:num(V.s??1,'V.s',.0001,100)};}
  function paint(ctx,V,fn) {const v=view(V);ctx.save();try{ctx.translate(v.ox,v.oy);ctx.scale(v.s,v.s);fn();}finally{ctx.restore();}}
  function disk(ctx,x,y,r) {ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}
  /* CIE Lab (D65), the same conversion as docs/style/reference/measure.py */
  function lab(hex) {
    const c=rgb(hex).map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;});
    const f=[(.4124*c[0]+.3576*c[1]+.1805*c[2])/.95047,.2126*c[0]+.7152*c[1]+.0722*c[2],(.0193*c[0]+.1192*c[1]+.9505*c[2])/1.08883].map(v=>v>.008856?Math.cbrt(v):7.787*v+16/116);
    return [116*f[1]-16,500*(f[0]-f[1]),200*(f[1]-f[2])];
  }
  const pale=hex=>lab(hex)[0]>=70;
  function ground(ctx,V,o={}) {
    const p=palette(o.family),t=opt(o,'t',0);
    paint(ctx,V,()=>{ctx.fillStyle=p.ground;ctx.fillRect(0,0,W,H);
      const x=700+40*Math.sin(t*.09),g=ctx.createRadialGradient(x,210,0,x,210,720);
      g.addColorStop(0,p.groundLight);g.addColorStop(1,rgba(p.groundLight,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);});
  }
  /* A light source. size = radius of its body (design units); the body carries the
     saturated accent (rule 3) around a pale-hot centre. Dark grounds: an additive
     halo lifts what is near (rule 5). Pale grounds (family 'bright', pale:true): the
     glow is a saturated warm tint and ring over the ground, plus a small additive
     lift where there is headroom; darkness is never added. spread (0..2) scales the
     halo alone, so a family can glow less without a paler body. */
  function light(ctx,V,o={}) {
    const x=opt(o,'x',640),y=opt(o,'y',300),size=opt(o,'size',6,0,128),strength=opt(o,'strength',1,0,2),color=o.color??palettes.night.accent;
    const col=rgb(color),onPale=o.pale??o.family==='bright',body=opt(o,'body',.4,0,1),ring=opt(o,'ring',onPale?1.55:0,0,4),spread=opt(o,'spread',1,0,2);
    const hot=mix(color,'#ffffff',.72),glow=o.halo??mix(color,'#fff1cf',.45);rgb(glow);
    const radius=size+W*.09;
    paint(ctx,V,()=>{
      if(!onPale){ctx.globalCompositeOperation='lighter';
        const g=ctx.createRadialGradient(x,y,0,x,y,radius);
        // Calibrated on rendered frames with the reference ring measure (1/2/4/8% of width):
        // a bright corona at the body's edge, then the measured falloff.
        for(const [d,a] of [[0,.95],[size,.95],[size+W*.002,.85],[size+W*.0045,.33],[size+W*.01,.235],[size+W*.02,.14],[size+W*.04,.088],[size+W*.08,.032],[radius,0]])
          g.addColorStop(d/radius,rgba(glow,a*strength*spread));
        ctx.fillStyle=g;disk(ctx,x,y,radius);
      }else{
        // Saturated warm tint, source-over: the ground turns toward the accent.
        const R=size+W*.06,g=ctx.createRadialGradient(x,y,0,x,y,R);
        for(const [d,a] of [[0,.55],[size,.55],[size+W*.01,.32],[size+W*.02,.14],[size+W*.04,.04],[R,0]])g.addColorStop(d/R,rgba(color,a*Math.min(1,strength*spread)));
        ctx.fillStyle=g;disk(ctx,x,y,R);
        // A small lift, additive, which only shows where there is headroom.
        ctx.globalCompositeOperation='lighter';const L=size+W*.025,h=ctx.createRadialGradient(x,y,0,x,y,L);
        h.addColorStop(0,rgba(glow,.16*strength));h.addColorStop(size/L,rgba(glow,.16*strength));h.addColorStop(1,rgba(glow,0));ctx.fillStyle=h;disk(ctx,x,y,L);
        ctx.globalCompositeOperation='source-over';
        if(ring&&size&&strength){const r0=size*ring,r1=r0+Math.max(2,size*.22),q=ctx.createRadialGradient(x,y,0,x,y,r1+1);
          q.addColorStop(0,rgba(color,0));q.addColorStop(r0/(r1+1),rgba(color,0));q.addColorStop((r0+1)/(r1+1),rgba(color,.9*Math.min(1,strength)));
          q.addColorStop(r1/(r1+1),rgba(color,.9*Math.min(1,strength)));q.addColorStop(1,rgba(color,0));ctx.fillStyle=q;disk(ctx,x,y,r1+1);}
      }
      if(size&&strength){ctx.globalCompositeOperation='source-over';const a=Math.min(1,strength),c0=size*(1-body);
        // Body: the full accent at its rim; centre: pale-hot, one soft step between.
        const b=ctx.createRadialGradient(x,y,0,x,y,size);
        b.addColorStop(0,rgba(hot,a));b.addColorStop(Math.max(0,c0/size-.2),rgba(hot,a));b.addColorStop(c0/size,rgba(color,a));b.addColorStop(1,rgba(color,a));
        ctx.fillStyle=b;disk(ctx,x,y,size);}
    });
  }
  function rim(ctx,V,o={}) {
    const path=o.path??o.part?.path;if(!Array.isArray(path)||path.length<3)fail('rim needs a closed polygon path or a parts.list report');
    const pts=path.map(p=>[num(p[0],'path.x'),num(p[1],'path.y')]);
    if(String(pts[0])===String(pts.at(-1)))pts.pop();
    const dir=o.lightDir??[-1,-1],dx=num(dir[0],'lightDir.x'),dy=num(dir[1],'lightDir.y'),len=Math.hypot(dx,dy);
    if(!len)fail('lightDir cannot be zero');
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const width=opt(o,'width',Math.min(x1-x0,y1-y0)*.06,0,Math.max(64,Math.min(x1-x0,y1-y0)*.08)),color=o.color??palettes.night.accent;rgb(color);
    const area=pts.reduce((s,p,i)=>{const q=pts[(i+1)%pts.length];return s+p[0]*q[1]-q[0]*p[1];},0);
    if(!area)fail('rim polygon has zero area');
    paint(ctx,V,()=>{if(!width)return;
      ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip();
      const ux=dx/len,uy=dy/len,cx=(x0+x1)/2,cy=(y0+y1)/2,span=Math.abs(ux)*(x1-x0)+Math.abs(uy)*(y1-y0);
      const diffuse=ctx.createLinearGradient(cx-ux*span/2,cy-uy*span/2,cx+ux*span/2,cy+uy*span/2);
      diffuse.addColorStop(0,rgba(color,0));diffuse.addColorStop(.5,rgba(color,0));diffuse.addColorStop(1,rgba(color,.09));
      ctx.fillStyle=diffuse;ctx.fillRect(x0,y0,x1-x0,y1-y0);
      for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],ex=b[0]-a[0],ey=b[1]-a[1],n=Math.hypot(ex,ey);
        if(!n)continue;const facing=(ey*dx-ex*dy)*Math.sign(area)/(n*len);if(facing<=0)continue;
        const nx=ey/n*Math.sign(area),ny=-ex/n*Math.sign(area),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
        const g=ctx.createLinearGradient(mx,my,mx-nx*width,my-ny*width);
        g.addColorStop(0,rgba(color,.30*facing));g.addColorStop(.35,rgba(color,.17*facing));g.addColorStop(1,rgba(color,0));ctx.fillStyle=g;
        ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(b[0]-nx*width,b[1]-ny*width);ctx.lineTo(a[0]-nx*width,a[1]-ny*width);ctx.closePath();ctx.fill();}
    });
  }
  /* Depth haze: a veil in the family's air colour (groundLight; on pale grounds that
     is the cream, so far bands lose contrast toward the light ground). */
  function haze(ctx,V,o={}) {
    const band=o.band??'far',p=palette(o.family),amount=opt(o,'amount',.35,0,1),f={far:1,mid:.25,near:0},color=o.color??p.groundLight;rgb(color);
    if(!Object.hasOwn(f,band))fail('unknown depth band');
    // Apply immediately after the chosen band (or inside its silhouette clip).
    paint(ctx,V,()=>{ctx.fillStyle=rgba(color,amount*f[band]);ctx.fillRect(0,0,W,H);});
  }
  function life(ctx,V,t=0,o={}) {
    num(t,'t');const kind=o.kind??'dust';if(!['dust','twinkle','bubbles'].includes(kind))fail('unknown life kind');
    const density=opt(o,'density',1,0,4),seed=opt(o,'seed',47,-2147483648,2147483647),color=o.color??'#b4b1ff';rgb(color);
    const r=o.region??[0,0,W,H];if(!Array.isArray(r)||r.length!==4)fail('region is [x,y,w,h]');
    const [x,y,w,h]=r.map((v,i)=>num(v,'region',i>1?.001:-1e7,1e7));
    paint(ctx,V,()=>{ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();const alpha=ctx.globalAlpha;ctx.fillStyle=color;ctx.strokeStyle=color;
      for(let i=0;i<Math.floor(64*density);i++){
        const a=hash(i*5,seed),b=hash(i*5+1,seed),c=hash(i*5+2,seed),phase=hash(i*5+3,seed)*TAU;
        const px=x+mod(a*w+t*(kind==='bubbles'?3:7+10*c),w),py=y+mod(b*h-t*(kind==='bubbles'?16+18*c:4+6*c),h);
        ctx.globalAlpha=alpha*(kind==='twinkle'?.18+.72*(.5+.5*Math.sin(t*(1+c)+phase)):.2+.35*c);
        if(kind==='bubbles'){ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(px+3*Math.sin(t+phase),py,3+5*c,0,TAU);ctx.stroke();}
        else disk(ctx,px,py,.9+1.8*c);
      }
    });
  }
  /* The ground's own hue at L* + lift, with chroma + boost; chroma is reduced only to stay in gamut. */
  function tint(hex,lift,boost=0) {
    const [L0,a0,b0]=lab(hex),C0=Math.hypot(a0,b0),s=C0?Math.max(0,C0+boost)/C0:1;
    const L=Math.max(2,Math.min(98,L0+lift)),a=a0*s,b=b0*s;
    const convert=k=>{const fy=(L+16)/116,xyz=[fy+a*k/500,fy,fy-b*k/200].map((v,i)=>(v**3>.008856?v**3:(v-16/116)/7.787)*[.95047,1,1.08883][i]);
      return [3.240625*xyz[0]-1.537208*xyz[1]-.498629*xyz[2],-.968931*xyz[0]+1.875756*xyz[1]+.041518*xyz[2],.055710*xyz[0]-.204021*xyz[1]+1.056996*xyz[2]].map(v=>v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055);};
    let lo=0,hi=1;for(let i=0;i<16;i++){const mid=(lo+hi)/2;if(convert(mid).every(v=>v>=0&&v<=1))lo=mid;else hi=mid;}
    return '#'+convert(lo).map(v=>Math.round(clamp(v)*255).toString(16).padStart(2,'0')).join('');
  }
  /* Emphasis rays (rule 11) in a tint of the ground they sit on: +20 L* on dark grounds;
     on pale grounds a deeper (-10 L*), more saturated (+18 C*) tint, never the accent. */
  function rays(ctx,V,t=0,o={}) {
    num(t,'t');const x=opt(o,'x',640),y=opt(o,'y',360),count=Math.floor(opt(o,'count',16,3,64)),speed=opt(o,'speed',.025,-2,2),strength=opt(o,'strength',1,0,1),base=o.ground??palette(o.family).ground;
    const deep=pale(base),color=tint(base,opt(o,'lift',deep?-10:20,-25,25),opt(o,'chroma',deep?18:0,0,40)),radius=Math.max(Math.hypot(x,y),Math.hypot(W-x,y),Math.hypot(x,H-y),Math.hypot(W-x,H-y));
    paint(ctx,V,()=>{const g=ctx.createRadialGradient(x,y,0,x,y,radius);g.addColorStop(0,rgba(color,strength));g.addColorStop(.25,rgba(color,strength));g.addColorStop(1,rgba(color,0));ctx.fillStyle=g;
      for(let i=0;i<count;i++){const a=i*TAU/count+t*speed,b=a+TAU/count*.38;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+1800*Math.cos(a),y+1800*Math.sin(a));ctx.lineTo(x+1800*Math.cos(b),y+1800*Math.sin(b));ctx.closePath();ctx.fill();}});
  }
  function label(ctx,V,text,o={}) {
    const x=opt(o,'x',48),y=opt(o,'y',48),size=opt(o,'size',32,8,128),pad=opt(o,'pad',16,0,64),color=o.color??'#ffe12a',ink=o.ink??'#1c0a56';rgb(color);rgb(ink);
    paint(ctx,V,()=>{ctx.font='800 '+size+'px "Arial Rounded MT Bold", "Segoe UI", sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';
      const s=String(text),w=ctx.measureText(s).width;ctx.fillStyle=color;ctx.fillRect(x,y,w+2*pad,size*1.3+2*pad);ctx.fillStyle=ink;ctx.fillText(s,x+pad,y+pad+size*.65);});
  }
  // Separable, edge-clamped box blur, fixed work per pixel regardless of radius.
  function blur(a,w,h,r) {
    const b=new Float32Array(a.length),c=new Float32Array(a.length),k=2*r+1;
    for(let y=0;y<h;y++)for(let ch=0;ch<3;ch++){let sum=0;for(let j=-r;j<=r;j++)sum+=a[(y*w+Math.max(0,Math.min(w-1,j)))*3+ch];
      for(let x=0;x<w;x++){b[(y*w+x)*3+ch]=sum/k;sum+=a[(y*w+Math.min(w-1,x+r+1))*3+ch]-a[(y*w+Math.max(0,x-r))*3+ch];}}
    for(let x=0;x<w;x++)for(let ch=0;ch<3;ch++){let sum=0;for(let j=-r;j<=r;j++)sum+=b[(Math.max(0,Math.min(h-1,j))*w+x)*3+ch];
      for(let y=0;y<h;y++){c[(y*w+x)*3+ch]=sum/k;sum+=b[(Math.min(h-1,y+r+1)*w+x)*3+ch]-b[(Math.max(0,y-r)*w+x)*3+ch];}}
    return c;
  }
  function grade(ctx,V,o={}) {
    view(V);const black=opt(o,'blackPoint',0,0,.2),sat=opt(o,'saturation',1,0,2),bloom=opt(o,'bloom',0,0,1),vignette=opt(o,'vignette',0,0,1),grain=opt(o,'grain',0,0,.1),warmth=opt(o,'warmth',0,0,1),seed=opt(o,'seed',47,-2147483648,2147483647);
    if(!black&&sat===1&&!bloom&&!vignette&&!grain&&!warmth)return;
    const w=num(ctx.canvas.width,'canvas.width',1,8192),h=num(ctx.canvas.height,'canvas.height',1,8192);
    const im=ctx.getImageData(0,0,w,h),d=im.data;let halo;
    if(bloom){const a=new Float32Array(w*h*3);for(let i=0;i<w*h;i++){const lum=(.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2])/255,m=clamp((lum-.78)/.22)*d[i*4+3]/255;for(let j=0;j<3;j++)a[i*3+j]=d[i*4+j]*m;}
      const r=Math.max(1,Math.round(w*.012));halo=blur(blur(a,w,h,r),w,h,r);}
    for(let i=0;i<w*h;i++){
      const x=i%w,y=Math.floor(i/w),lum=.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2],n=(hash(i,seed)-.5)*grain*255;
      const edge=clamp((Math.hypot((x+.5-w/2)/(w/2),(y+.5-h/2)/(h/2))-.3)/1.1142),v=1-vignette*edge*edge;
      for(let j=0;j<3;j++){let c=(lum+(d[i*4+j]-lum)*sat)/255;c=(c-black)/(1-black);c=c*(1-warmth*.14)+warmth*[.10,.035,-.06][j];
        // Screen-like headroom limits: bloom cannot add a second white core.
        c=clamp(c);if(halo)c+=(1-c)*halo[i*3+j]/255*bloom*.5;
        d[i*4+j]=Math.round(clamp(c*v+n/255)*255);}
    }
    // ImageData is in device pixels, intentionally independent of V, clip and CTM.
    ctx.putImageData(im,0,0);
  }
  /* History segments (rule 11): warm desaturation, vignette, changing grain, scan lines
     and an old-TV frame in the archival family's dark umber. The pixel pass goes through
     the public grade, so trace exports can intercept it. */
  function archival(ctx,V,t=0,o={}) {
    num(t,'t');const amount=opt(o,'amount',1,0,1),seed=opt(o,'seed',47,-2147483648,2147483647),frame=opt(o,'frame',24,0,100),p=palette(o.family??'archival');
    api.grade(ctx,V,{saturation:1-.3*amount,warmth:.5*amount,vignette:.38*amount,grain:.025*amount,seed:(seed^Math.floor(t*30))|0});
    paint(ctx,V,()=>{ctx.fillStyle=rgba(p.ground,amount);ctx.fillRect(0,0,W,frame);ctx.fillRect(0,H-frame,W,frame);ctx.fillRect(0,0,frame,H);ctx.fillRect(W-frame,0,frame,H);
      ctx.fillStyle=rgba(p.ground,.045*amount);for(let y=frame;y<H-frame;y+=4)ctx.fillRect(frame,y,W-2*frame,1);
      // Rounded screen corners, drawn as solid frame wedges.
      const r=40;for(const [x,y,sx,sy] of [[frame,frame,1,1],[W-frame,frame,-1,1],[frame,H-frame,1,-1],[W-frame,H-frame,-1,-1]]){
        ctx.save();try{ctx.translate(x,y);ctx.scale(sx,sy);ctx.fillStyle=rgba(p.ground,amount);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r,0);ctx.quadraticCurveTo(0,0,0,r);ctx.closePath();ctx.fill();}finally{ctx.restore();}}
    });
  }
  // The default draw owns its two layers as named parts (the library's parts contract; LIBRARY.md captures this call).
  function draw(ctx,V,o={}) {const P=EX.parts;P.part(ctx,'ground','region',()=>ground(ctx,V,o));P.part(ctx,'life','mark',()=>life(ctx,V,o.t??0,{kind:'twinkle'}));}
  /* tint(hex, lift, boost): the same hue at L* + lift and C* + boost (in gamut), for scene shades. */
  function shade(hex,lift=0,boost=0) {rgb(hex);return tint(hex,num(lift,'lift',-100,100),num(boost,'boost',-100,100));}
  const api={palette,ground,light,rim,haze,life,rays,archival,label,grade,draw,tint:shade};
  EX.parts.attach(api,'style',2);EX.style=api;EX.pieces.style=api;
})();
