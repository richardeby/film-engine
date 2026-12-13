/* Story pack helpers. Requires FLAT and EXPLAIN; no DOM, I/O or frame history.
   Pieces use a 1280x720 local artboard; V={ox,oy,s} maps it into a scene.
   Internal API only. Public pieces document their supported content options. */
(function () {
  'use strict';
    const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, C = F.C;
  const H = {};

  // not in EXPLAIN.kit: string-only content.
  H.str = (v, fallback) => typeof v === 'string' ? v : fallback;
  // not in EXPLAIN.kit: object-only records.
  H.options = (o) => o && typeof o === 'object' ? o : {};

  // not in EXPLAIN.kit: pack palette.
  H.col = (h, base) => F.mixHex(base || C.teal, C.coral, h);
  // not in EXPLAIN.kit: in-scope progress and legacy text layout.
  H.text = (ctx, text, x, y, p, o = {}) => {
    K.text(ctx,{text:String(text),x,y,p,...o});
  };
  // not in EXPLAIN.kit: pack row semantics.
  H.lines = (ctx, text, x, y, p, o = {}) => {
    const step = o.step || 44;
    String(text).split('\n').forEach((line, i) => H.text(ctx, line, x, y + i * step, p, o));
  };
  // not in EXPLAIN.kit: authored title/footer layout.
  H.heading = (ctx, s, title, note) => {
    if (!s.labels) return;
    H.text(ctx, H.str(s.title, title), 56, 72, s.p, { size: 48 });
    H.text(ctx, H.str(s.note, note), 56, 679, s.p, { color: C.textDim, weight: 400 });
  };
  // not in EXPLAIN.kit: authored card content/layout.
  H.card = (ctx, x, y, w, h, p, color = C.teal, highlight = 0) => {
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    const e = F.ease.back(p, 1.1), k = 0.94 + 0.06 * e;
    ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 10); ctx.scale(k, k);
    ctx.fillStyle = F.mix(color, C.coral, highlight, 0.19);
    ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 22); ctx.fill();
    ctx.strokeStyle = F.rgba(H.col(highlight, color), 0.85); ctx.lineWidth = 2;
    ctx.stroke(); ctx.restore();
  };
  // not in EXPLAIN.kit: legacy ink order/radius guards.
  H.dot = (ctx, x, y, r, p, color, t = 0, active = 0) => {
    if (p <= 0) return;
    const rr = r * Math.max(0, F.ease.back(p, 1.25));
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    if (active > 0) F.glow(ctx, x, y, r * 3.6, C.amber, active * (0.2 + 0.05 * Math.sin(t * 2.2)));
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, rr, 0, F.TAU); ctx.fill();
    ctx.fillStyle = F.rgba(C.text, 0.3); ctx.beginPath(); ctx.arc(x - rr * 0.25, y - rr * 0.3, rr * 0.23, 0, F.TAU); ctx.fill();
    ctx.restore();
  };

  // not in EXPLAIN.kit: FLAT arrow geometry.
  H.arrow = (ctx, pts, p, color = C.tealLt, dash) =>
    F.arrow(ctx, pts, F.ease.out(p), { color, width: 3, head: 10, smooth: false, dash });
  // not in EXPLAIN.kit: route/spark choreography.
  H.flow = (ctx, pts, p, t, phase = 0) => {
    if (p <= 0 || pts.length < 2) return;
    // The spark traverses only the revealed portion; it is a reading cue, not data.
    const visible = F.sub(F.poly(pts), 0, F.ease.out(p));
    if (visible.length > 1) F.spark(ctx, F.poly(visible), F.mod(t * 0.14 + phase, 1.2), 0.12, C.amber, 2.5, F.ease.out(p) * 0.65);
  };

  // not in EXPLAIN.kit: bare-name layout/timing.
  H.nameCall = (ctx, s, point, lx, ly, text, p, o = {}) => {
    if (s.labels) return K.callout(ctx,{x:point[0],y:point[1],lx,ly,text:String(text),p,t:s.t,labels:s.labels,color:C.tealLt,...o});
    H.text(ctx, text, lx, ly, p, Object.assign({color:C.tealLt}, o));
  };
  // not in EXPLAIN.kit: figure artwork.
  H.person = (ctx, x, y, p, color, t, mind) => {
    if (p <= 0) return;
    const bob = 1.5 * Math.sin(t * 1.8);
    H.dot(ctx, x, y - 20 + bob, 21, p, color, t, mind ? 0.6 : 0);
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.fillStyle = color;
    ctx.beginPath(); F.rrect(ctx, x - 29, y + 8 + bob, 58, 48, 19); ctx.fill(); ctx.restore();
    if (mind) {
      H.dot(ctx, x + 28, y - 46, 4, p, C.amber, t);
      H.dot(ctx, x + 40, y - 63, 7, p, C.amber, t);
      H.dot(ctx, x + 54, y - 86, 15, p, C.amber, t, 0.4);
    }
  };
  // not in EXPLAIN.kit: camera artwork.
  H.camera = (ctx, x, y, p) => {
    H.card(ctx, x - 35, y - 24, 70, 48, p, C.blue);
    H.dot(ctx, x, y, 13, p, C.blueLt);
    K.path(ctx,{points:[[x + 35, y - 12], [x + 53, y - 23], [x + 53, y + 23], [x + 35, y + 12]],p:F.ease.out(p),trim:true,width:4});
  };
  
  // Opt-in approved playback. These pages are build-controlled: p is the clock.
  // A stationary full plate uses the original 16-second endpoint pose.
  // not in EXPLAIN.kit: pack playback clock.
  H.mechanism = o => {
    const s = K.state(o,{labels:'boolean'});
    return Object.assign({}, s, {clock: s.p * 16, p: 1, t: 16});
  };
  // Keep every figure and thought bubble present; access fills its existing
  // bubbles only after the narrative token arrives. The endpoint is unchanged.
  // not in EXPLAIN.kit: clipped figure artwork.
  H.accessPerson = (ctx, x, y, p, color, t, mind, access) => {
    if (!mind || access >= 1) return H.person(ctx,x,y,p,color,t,mind);
    const bob=1.5*Math.sin(t*1.8);
    H.dot(ctx,x,y-20+bob,21,p,color,t,.6*access);
    ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.fillStyle=color;
    ctx.beginPath();F.rrect(ctx,x-29,y+8+bob,58,48,19);ctx.fill();ctx.restore();
    [[28,-46,4],[40,-63,7],[54,-86,15]].forEach(([dx,dy,r],i)=>{
      H.dot(ctx,x+dx,y+dy,r,p,C.textDim,t);
      if(access>0){
        ctx.save();ctx.beginPath();ctx.rect(x+dx-r*4,y+dy+r-r*2*access,r*8,r*8);ctx.clip();
        H.dot(ctx,x+dx,y+dy,r,p,C.amber,t,i===2?.4*access:0);ctx.restore();
      }
    });
  };
  EX.story = H;

  // Semantic helper hooks: dormant on the ordinary draw path.

  EX.parts.decorate(H, 'text', a => ['row', 'row', a[1]], false, {p:4});

  // Constituent names keep their callout text placement, without annotation marks.
  // not in EXPLAIN.kit: bare-name ownership starts after the timing gate.
  const plainName = (ctx, text, lx, ly, p, side = 'right', sub, opt = {}) => {
    const pt = F.seg(p || 0, 0.42, 1), fade = 1 - F.ease.inOut(opt.out || 0);
    if (!(pt > 0) || !(fade > 0)) return;
    const align = side === 'left' ? 'right' : 'left', subSize = opt.subSize || 36;
    K.scope(ctx,{id:'name',kind:'label',mode:'leaf'},() => {
      K.text(ctx,{text,x:lx,y:ly,p:pt,shadow:true,size: opt.size || 36, align, alpha: fade});
      if (sub) K.text(ctx,{text:sub,x:lx,y:ly + 14 + subSize + 8,p:opt.subP !== undefined ? opt.subP : F.seg(p, 0.6, 1),shadow:true,size: subSize, weight: 400, align, color: C.textDim, alpha: fade});
    });
  };
  // not in EXPLAIN.kit: bare-name ownership.
  H.stageName = (ctx, s, point, lx, ly, text, p, o = {}) => {
    if (s.labels) return K.callout(ctx,{x:point[0],y:point[1],lx,ly,text:String(text),p,t:s.t,labels:s.labels,color:C.tealLt,...o});
    plainName(ctx, String(text), lx, ly, p, o.side, o.sub, o);
  };
})();
