/* Cipher pack shared helpers. Load after FLAT and film.js, before this pack.
   EXPLAIN.cipherKit: drawing in a 1280x720 local coordinate system; pure math.
   Common draw(ctx, V, o) options: V={ox:0,oy:0,s:1}; p=1, t=0, alpha=1,
   labels=true, highlight=0. Data glyphs remain visible with labels=false.
   No network, browser crypto, random state, timers, or asynchronous work. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (x, fallback = 0) => typeof x === 'number' && Number.isFinite(x) ? x : fallback;
  H.unit = (x, fallback = 1) => F.clamp(H.num(x, fallback));
  H.letters = (s) => String(s == null ? '' : s).toUpperCase().replace(/[^A-Z]/g, '');
  H.AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  H.index = (x, n, fallback = 0) => Math.max(0, Math.min(n - 1, Math.floor(H.num(x, fallback))));
  H.state = (o) => ({ p: H.unit(o.p), t: H.num(o.t), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false });
  // Opt in only on the six approved playback pages. Their plate is complete
  // at frame zero; only the carrier and its receiving result use the clock.
  H.playback = (o, control = 'time') => Object.assign({}, o, {
    clock: control === 'build' ? H.unit(o.p) * 16 : F.clamp(H.num(o.t),0,16),
    p: 1, t: 0, mechanism: true
  });
  H.easeAt = (time, at, duration = .7) => F.smooth(F.seg(time,at,at+duration));
  H.rail = (ctx,points,color=C.textDim) => {
    ctx.save();ctx.strokeStyle=F.rgba(color,.25);ctx.lineWidth=2;
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();
  };
  // A wipe replaces exact values: no invented intermediate AES bytes or
  // cipher letters, no opacity pop. Both endpoints use the original painter.
  H.replace = (ctx,u,[x,y,w,h],before,after) => {
    if(u<=0){before();return;}if(u>=1){after();return;}
    ctx.save();ctx.beginPath();ctx.rect(x,y+h*u,w,h*(1-u));ctx.clip();before();ctx.restore();
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h*u);ctx.clip();after();ctx.restore();
  };
  H.build = (o, i, n) => F.stagger(H.unit(o.p), i, n, 0.45);
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  H.begin = (ctx, V, o) => {
    const p = window.EXPLAIN.parts.progress(H.unit(window.EXPLAIN.parts.progress(o.p))), a = H.unit(o.alpha);
    if (window.EXPLAIN.parts.build(p) <= 0 || a <= 0) return false;
    V = V || {};
    ctx.save(); ctx.translate(H.num(V.ox), H.num(V.oy));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  };
  H.end = (ctx) => ctx.restore();
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.label(...args); };
  H.label = (ctx, o, text, x, y, extra = {}) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(text), x, y, window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(H.unit(window.EXPLAIN.parts.progress(o.p)))), Object.assign({size:36}, extra))));
  };
  H.title = (ctx, o, title, sub) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, o, title, 60, 67, {size:46})));
    if (sub) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, o, sub, 60, 117, {color:C.textDim})));
  };
  H.callout = (ctx, o, data) => {
    if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx, Object.assign({p:window.EXPLAIN.parts.progress(H.unit(window.EXPLAIN.parts.progress(o.p))), t:H.num(o.t), size:36, subSize:36}, data))));
  };
  H.rect = (ctx, x, y, w, h, color, p = 1, accent) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    const s = 0.9 + 0.1 * F.ease.back(p, 1.15);
    ctx.translate(x + w / 2, y + h / 2); ctx.scale(s,s);
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx,-w/2,-h/2,w,h,Math.min(16,h/4)); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    if (accent) { ctx.strokeStyle = accent; ctx.lineWidth = 3; window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
    ctx.restore();
  };
  H.tile = (ctx, text, x, y, w, h, p, color = C.tealDk, lit = false, t = 0, size = 40) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    lit=window.EXPLAIN.parts.hot(null,lit);if (lit) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x+w/2,y+h/2,Math.max(w,h)*0.85,C.amber,(0.13+0.03*Math.sin(t*3))*p)));
    window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx,x,y,w,h,color,p,lit ? C.amber : null)));
    if (text !== '') window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx,String(text),x+w/2,y+h/2+size*0.35,window.EXPLAIN.parts.progress(p),{size,align:'center'})));
  };
  H.arrow = (ctx, pts, o, i = 0, n = 1, color = C.amber) => {
    if(o.mechanism){window.EXPLAIN.parts.leaf(ctx,"arrow",'edge',()=>H.rail(ctx,pts,color));return;}
    const p = window.EXPLAIN.parts.progress(H.build(o,i,n)); window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,window.EXPLAIN.parts.progress(F.ease.out(p)),{color,width:3,head:9})));
    if (p > 0.8) window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx,F.poly(pts),F.mod(H.num(o.t)*0.28 + i*0.17,1),0.12,color,1.8,0.45*p)));
  };
  H.error = (ctx, o, error) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Input needs attention',60,245,{color:C.coral})));
    // Validator messages are deliberately short enough for this slot.
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,error,60,305)));
  };
  H.result = (fn) => { try { return fn(); } catch (e) { return {error:String(e.message || e)}; } };
  H.require = (ok, message) => { if (!ok) throw new Error(message); };
  H.short = (s, n, name = 'Text') => {
    s = String(s); H.require(s.length <= n, name + ' is too long for this view.'); return s;
  };
  H.fits = (ctx, text, width, size = 36) => {
    ctx.save();ctx.font=F.font(size,600);const fits=ctx.measureText(String(text)).width<=width;ctx.restore();return fits;
  };
  H.gcd = (a,b) => { while (b) { const r=a%b; a=b; b=r; } return Math.abs(a); };
  H.prime = (n) => {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let k=2;k*k<=n;k++) if (n%k===0) return false; return true;
  };
  H.modPow = (base, exponent, modulus) => {
    H.require([base,exponent,modulus].every(Number.isSafeInteger) && exponent >= 0 && modulus > 1,
      'Use nonnegative integer powers and modulus > 1.');
    let b=BigInt(F.mod(base,modulus)), e=BigInt(exponent), m=BigInt(modulus), r=1n;
    while(e>0n) { if(e&1n) r=r*b%m; b=b*b%m; e >>= 1n; } return Number(r);
  };
  H.inverse = (a,m) => {
    let [r,nr,t,nt]=[m,a,0,1];
    while(nr) { const q=Math.floor(r/nr); [r,nr]=[nr,r-q*nr]; [t,nt]=[nt,t-q*nt]; }
    H.require(r===1,'Exponent must be coprime to phi.'); return F.mod(t,m);
  };
  H.bits = (n) => (n&255).toString(2).padStart(8,'0');
  H.hex = (n) => (n&255).toString(16).padStart(2,'0');
  H.bitDistance = (a,b) => {
    let count=0; for(let i=0;i<a.length;i+=2) {
      let v=parseInt(a.slice(i,i+2),16)^parseInt(b.slice(i,i+2),16);
      while(v) { count+=v&1; v>>>=1; }
    } return count;
  };
  // SHA-256, FIPS 180-4. Synchronous UTF-8 implementation for deterministic stills.
  // Educational code, not a security library. Native TextEncoder handles Unicode.
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const rr=(x,n)=>(x>>>n)|(x<<(32-n));
  H.sha256 = (text) => {
    const bytes=Array.from(new TextEncoder().encode(String(text))), bits=bytes.length*8;
    bytes.push(128); while(bytes.length%64!==56) bytes.push(0);
    const high=Math.floor(bits/4294967296), low=bits>>>0;
    for(const n of [high,low]) for(let j=3;j>=0;j--) bytes.push((n>>>(j*8))&255);
    const h=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    for(let offset=0;offset<bytes.length;offset+=64) {
      const w=new Array(64);
      for(let i=0;i<16;i++) { const j=offset+4*i; w[i]=((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
      for(let i=16;i<64;i++) { const a=w[i-15], b=w[i-2];
        w[i]=(w[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+w[i-7]+(rr(b,17)^rr(b,19)^(b>>>10)))>>>0; }
      let [a,b,c,d,e,f,g,h0]=h;
      for(let i=0;i<64;i++) { const t1=(h0+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[i]+w[i])>>>0;
        const t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b)^(a&c)^(b&c)))>>>0;
        [a,b,c,d,e,f,g,h0]=[(t1+t2)>>>0,a,b,c,(d+t1)>>>0,e,f,g]; }
      [a,b,c,d,e,f,g,h0].forEach((v,i)=>{h[i]=(h[i]+v)>>>0;});
    }
    return h.map(n=>n.toString(16).padStart(8,'0')).join('');
  };
  EX.cipherKit=H;
})();
