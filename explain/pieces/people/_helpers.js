/* People pack shared drawing primitives. Internal API: EXPLAIN.peopleHelpers.
   person(ctx, x, feetY, height, o) -> screen anchors. Native height: 240 units.
   o: {character, view:'front'|'threeQuarter'|'side', facing:1|-1, pose,
       expression, p:build, t:seconds, alpha, highlight:0..1, motion:0..1,
       phase:walk cycles, mouth:0..1, from, blend:0..1, hands:{L,R},
       target:[screenX,screenY], role, period, skin,hair,shirt,trousers}.
   hands overrides are native coordinates, applied after pose blending.
   p builds on; blend blends poses. Geometry is symbolic, not an anatomy rig.
   All public draws are pure functions of arguments; no random/frame state.
   Load after flat.js / film.js and before all other people pieces. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, d = 0) => Number.isFinite(v) ? v : d;
  H.unit = (v, d = 1) => F.clamp(H.num(v, d));
  H.color = (v, d) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : d;
  H.pick = (v, values, d) => values.includes(v) ? v : d;
  H.point = (v) => Array.isArray(v) && v.length >= 2 && v.slice(0, 2).every(Number.isFinite);
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api, name, name === 'peopleCrowd' ? 3 : 4); EX[name] = api; EX.pieces[name] = api; };
  H.ellipse = (ctx, x, y, rx, ry, color) => { return window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.001, rx), Math.max(0.001, ry), 0, 0, F.TAU); ctx.fill();
  }); };
  H.box = (ctx, x, y, w, h, r, color) => { return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  }); };
  H.poly = (ctx, pts, color) => { return window.EXPLAIN.parts.leaf(ctx, "poly", 'mark', () => { ctx.fillStyle = color; ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill(); }); };
  H.stroke = (ctx, pts, color, width = 2) => { return window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  }); };
  H.curve = (ctx, a, b, c, color, width = 2) => { return window.EXPLAIN.parts.leaf(ctx, "curve", 'mark', () => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]); ctx.stroke();
  }); };
  // Material shading stays within the kit: a soft lit edge, base colour and shadow side.
  H.shade = (ctx,color,x0,y0,x1,y1,light=0.18,dark=0.24) => {
    const g=ctx.createLinearGradient(x0,y0,x1,y1);
    g.addColorStop(0,F.mixHex(color,C.text,light)); g.addColorStop(0.35,color);
    g.addColorStop(0.76,F.mixHex(color,C.ink,dark*0.45)); g.addColorStop(1,F.mixHex(color,C.ink,dark));
    return g;
  };
  // A filled, tapered limb with rounded ends, not a thick centreline stroke.
  H.limb = (ctx,a,b,ra,rb,color) => { return window.EXPLAIN.parts.leaf(ctx, "limb", 'mark', () => {
    const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,nx=-uy,ny=ux;
    ctx.fillStyle=H.shade(ctx,color,Math.min(a[0],b[0])-ra,Math.min(a[1],b[1]),Math.max(a[0],b[0])+ra,Math.max(a[1],b[1]),0.16,0.22);
    ctx.beginPath(); ctx.moveTo(a[0]+nx*ra,a[1]+ny*ra); ctx.lineTo(b[0]+nx*rb,b[1]+ny*rb);
    ctx.quadraticCurveTo(b[0]+ux*rb*1.45,b[1]+uy*rb*1.45,b[0]-nx*rb,b[1]-ny*rb);
    ctx.lineTo(a[0]-nx*ra,a[1]-ny*ra);
    ctx.quadraticCurveTo(a[0]-ux*ra*1.45,a[1]-uy*ra*1.45,a[0]+nx*ra,a[1]+ny*ra); ctx.closePath(); ctx.fill();
    H.stroke(ctx,[[a[0]+nx*ra*0.68,a[1]+ny*ra*0.68],[b[0]+nx*rb*0.68,b[1]+ny*rb*0.68]],F.rgba(F.mixHex(color,C.text,0.38),0.25),1.1);
  }); };
  H.part = (ctx, p, i, n, x, y, fn) => {
    const q = window.EXPLAIN.parts.progress(F.stagger(p, i, n, 0.35)); if (q <= 0) return;
    const e = 0.86 + 0.14 * F.ease.back(q, 1.15);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q); ctx.translate(x, y); ctx.scale(e, e); ctx.translate(-x, -y);
    fn(); ctx.restore();
  };
  H.label = (ctx, text, a, o = {}) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (o.labels === false || !text || !H.point(a) || H.unit(o.alpha)<=0) return;
    ctx.save(); ctx.globalAlpha*=H.unit(o.alpha);
    const x=H.num(o.lx,a[0]),y=H.num(o.ly,a[1]+44),p=H.unit(o.p);
    const align=o.side==='left'?'right':o.side==='right'?'left':'center';
    F.label(ctx,String(text),x,y,p,{align,size:Math.max(36,H.num(o.labelSize,36)),color:H.color(o.labelColor,C.text)});
    if(o.sub) F.label(ctx,String(o.sub),x,y+46,p,{align,size:36,weight:400,color:C.textDim});
    ctx.restore();
  }); };
  H.skinTones = Object.freeze(['#f6dfcf','#efc6a7','#dca37c','#c68b62','#a96f4b','#875538','#623d2b','#40291f']);
  H.characters = Object.freeze([
    {id:'pip', name:'Pip', age:'child', body:'small', outfit:'tee', skin:H.skinTones[0], hair:'#b77443', hairStyle:'crop', shirt:C.teal, trousers:C.blue, stature:0.76},
    {id:'remy', name:'Remy', age:'teen', body:'slender', outfit:'hoodie', skin:H.skinTones[1], hair:'#513b32', hairStyle:'sweep', shirt:C.blue, trousers:C.tealDk, stature:0.91},
    {id:'jo', name:'Jo', age:'adult', body:'broad', outfit:'jacket', skin:H.skinTones[2], hair:'#513525', hairStyle:'bob', shirt:C.teal, trousers:C.blue, stature:0.97},
    {id:'sol', name:'Sol', age:'older adult', body:'round', outfit:'cardigan', skin:H.skinTones[3], hair:C.textDim, hairStyle:'balding', shirt:C.blue, trousers:C.tealDk, stature:0.95, glasses:true},
    {id:'ari', name:'Ari', age:'adult', body:'slender', outfit:'tunic', skin:H.skinTones[4], hair:'#352928', hairStyle:'bun', shirt:C.teal, trousers:C.blue, stature:1.04},
    {id:'nia', name:'Nia', age:'adult', body:'round', outfit:'sweater', skin:H.skinTones[5], hair:'#2b2428', hairStyle:'curls', shirt:C.blue, trousers:C.tealDk, stature:1},
    {id:'kit', name:'Kit', age:'older adult', body:'broad', outfit:'vest', skin:H.skinTones[6], hair:C.textDim, hairStyle:'crop', shirt:C.teal, trousers:C.blue, stature:1.02, glasses:true},
    {id:'dev', name:'Dev', age:'adult', body:'slender', outfit:'shirt', skin:H.skinTones[7], hair:'#242129', hairStyle:'coils', shirt:C.blue, trousers:C.tealDk, stature:1.08}
  ].map(Object.freeze));
  H.character = (v) => {
    const base = H.characters.find(c => c.id === (typeof v === 'string' ? v : v && v.id)) || H.characters[4];
    const c=v && typeof v === 'object' ? Object.assign({}, base, v) : Object.assign({}, base);
    for(const key of ['skin','hair','shirt','trousers']) c[key]=H.color(c[key],base[key]);
    c.body=H.pick(c.body,['small','slender','broad','round'],base.body);
    c.hairStyle=H.pick(c.hairStyle,['crop','sweep','bob','balding','bun','curls','coils','none'],base.hairStyle);
    c.outfit=H.pick(c.outfit,['tee','hoodie','jacket','cardigan','tunic','sweater','vest','shirt'],base.outfit);
    return c;
  };
  H.expressions = Object.freeze(['neutral','happy','sad','surprised','angry','confused','thinking']);
  H.poses = Object.freeze(['standing','walking','pointing','presenting','thinking','celebrating','worried','talking','sitting']);

  // A substantial rounded palm, four short fingers and an opposed thumb.
  H.hand = (ctx, x, y, angle, skin, mode = 'open') => { return window.EXPLAIN.parts.leaf(ctx, "hand", 'mark', () => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    H.box(ctx,-5.5,-4.5,11,12,4.8,H.shade(ctx,skin,-6,-3,7,8,0.12,0.18));
    const lengths = mode === 'point' ? [10,3,2.5,2] : mode === 'grip' ? [3,3.5,3,2.5] : [5.5,7,6,4.5];
    for(let i=0;i<4;i++) H.box(ctx,-5+i*2.55,3,2.6,lengths[i]+3,1.3,H.shade(ctx,skin,-6,0,7,9,0.12,0.18));
    H.limb(ctx,[-4,0],[-8,5],2.8,2.1,skin);
    H.curve(ctx,[-2,4],[0,5],[3,3],F.rgba(F.mixHex(skin,C.ink,0.3),0.4),0.8);
    ctx.restore();
  }); };

  H.face = (ctx, x, y, r, o = {}) => { return window.EXPLAIN.parts.part(ctx, "face", 'group', () => {
    const c = H.character(o.character), skin = H.color(o.skin, c.skin), hair = H.color(o.hair, c.hair);
    const view = H.pick(o.view, ['front','threeQuarter','side'], 'front');
    const profile = view === 'side', q = view === 'threeQuarter', expr = H.pick(o.expression, H.expressions, 'neutral');
    const m = H.unit(o.mouth, 0), t = H.num(o.t), motion = H.unit(o.motion);
    ctx.save(); ctx.translate(x,y); ctx.scale(r/23, r/23);
    // Back hair first. The profile has an actual nose silhouette and one visible eye.
    if (c.hairStyle === 'bob') window.EXPLAIN.parts.part(ctx, "back-hair", 'region', () => (H.box(ctx,-25,-26,48,54,17,hair)));
    if (c.hairStyle === 'bun') window.EXPLAIN.parts.part(ctx, "back-hair", 'region', () => (H.ellipse(ctx,profile ? -19 : -15,-25,10,10,hair)));
    window.EXPLAIN.parts.part(ctx, "skin", 'region', () => (H.ellipse(ctx,0,0,profile ? 19 : 23,25,H.shade(ctx,skin,-23,-15,25,18,0.12,0.22))));
    window.EXPLAIN.parts.part(ctx, "left-ear", 'region', () => (H.ellipse(ctx,profile ? -13 : -22,3,4.8,6.5,H.shade(ctx,skin,-25,0,25,8,0.1,0.2))));
    if (!profile) window.EXPLAIN.parts.part(ctx, "right-ear", 'region', () => (H.ellipse(ctx,22,3,4.8,6.5,F.mixHex(skin,C.ink,0.12))));
    H.curve(ctx,[-17,-13],[-22,-3],[-17,10],F.rgba(F.mixHex(skin,C.text,0.4),0.35),1.1);
    if (profile) H.poly(ctx,[[14,-7],[26,2],[17,6]],H.shade(ctx,skin,14,-7,26,6,0.1,0.14));
    else H.curve(ctx,[q?10:1,-1],[q?14:4,5],[q?10:1,6],F.mixHex(skin,C.ink,0.25),1.4);
    if (c.hairStyle !== 'none') {const _scopeA8596 = window.EXPLAIN.parts.begin(ctx, "hair", 'region', undefined); try {

      if (c.hairStyle === 'balding') {
        H.ellipse(ctx,-19,-9,5,13,hair); if (!profile) H.ellipse(ctx,20,-10,4,11,hair);
      } else if (c.hairStyle === 'curls' || c.hairStyle === 'coils') {
        const rr = c.hairStyle === 'coils' ? 7 : 9;
        for (let i=0;i<8;i++) { const a=Math.PI+i*Math.PI/7; const hx=Math.cos(a)*20,hy=Math.sin(a)*19-10; H.ellipse(ctx,hx,hy,rr,rr,H.shade(ctx,hair,hx-rr,hy-rr,hx+rr,hy+rr,0.12,0.15)); }
      } else {
        ctx.fillStyle=H.shade(ctx,hair,-23,-26,25,-4,0.15,0.15); ctx.beginPath(); ctx.moveTo(-23,2); ctx.quadraticCurveTo(-28,-32,0,-29);
        ctx.quadraticCurveTo(25,-30,23,-7); ctx.quadraticCurveTo(8,-23,-17,-10); ctx.closePath(); ctx.fill();
        H.curve(ctx,[-17,-20],[-6,-28],[7,-24],F.mixHex(hair,C.text,0.24),1.8);
      }
    
} finally { window.EXPLAIN.parts.end(_scopeA8596); }
}
    const blink = motion > 0 && F.mod(t + 1.3, 4.1) < 0.12 ? 0.12 : 1;
    const eyes = profile ? [11] : q ? [-3,15] : [-8,8];
    eyes.forEach((ex,i) => { return window.EXPLAIN.parts.part(ctx, 'eye-' + (i === 0 ? 'left' : 'right'), 'region', () => {
      const ey = -1, wide = expr==='surprised' ? 1.35 : 1;
      H.ellipse(ctx,ex,ey,3.4,4*blink*wide,C.text);
      H.ellipse(ctx,ex,ey,2.3,3.1*blink*wide,C.ink);
      if (blink > 0.5) H.ellipse(ctx,ex-0.5,ey-1,0.7,0.7,C.text);
      const inner = i===0 ? 1 : -1;
      let a=-9,b=-9;
      if(expr==='angry') { a-=inner*2.3; b+=inner*2.3; }
      if(expr==='sad') { a+=inner*2; b-=inner*2; }
      if(expr==='surprised') { a-=4; b-=4; }
      if(expr==='confused') { a-=i===0?4:0; b+=i===0?-1:2; }
      if(expr==='thinking') { a-=i===0?2:0; b-=i===0?4:0; }
      H.stroke(ctx,[[ex-4,a],[ex+4,b]],C.ink,1.8);
    }); });
const _scopeA10169 = window.EXPLAIN.parts.begin(ctx, "mouth", 'region', undefined); try {
    const mx=profile?13:q?6:0, my=12,emphasis=F.clamp(H.num(o.mouthEmphasis,1),1,1.3);
    if (m > 0.03 || expr==='surprised') {
      const opening=Math.max(m,expr==='surprised'?0.65:0);
      const rx=(expr==='surprised'?3.8:6.3)*emphasis,ry=(1+7.5*opening)*emphasis;
      H.ellipse(ctx,mx,my,rx,ry,C.ink);
      // Teeth and tongue give phone-size open shapes a clear interior, without implying phonemes.
      if(opening>0.2) H.box(ctx,mx-rx*0.65,my-ry*0.65,rx*1.3,Math.max(1.4,ry*0.22),0.7,C.text);
      if(opening>0.4) H.ellipse(ctx,mx,my+ry*0.55,rx*0.58,ry*0.24,C.coral);
    } else {
      const bend=expr==='happy'?6:expr==='sad'?-5:expr==='confused'?1:0;
      H.curve(ctx,[mx-5.8*emphasis,my],[mx,my+bend],[mx+5.8*emphasis,my+(expr==='thinking'?-2:0)],C.ink,2.2*emphasis);
    }

} finally { window.EXPLAIN.parts.end(_scopeA10169); }
    if (c.age==='older adult') {
      H.stroke(ctx,[[-11,-16],[-2,-17],[7,-16]],F.mixHex(skin,C.ink,0.22),0.9);
      H.stroke(ctx,[[-13,8],[-10,10]],F.mixHex(skin,C.ink,0.22),1);
    }
const _scopeA11148 = window.EXPLAIN.parts.begin(ctx, "glasses", 'region', undefined); try {
    if (c.glasses) {
      for(const ex of eyes) { ctx.strokeStyle=C.blueLt; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(ex,-1,6,0,F.TAU); ctx.stroke(); }
      if (eyes.length===2) H.stroke(ctx,[[eyes[0]+6,-1],[eyes[1]-6,-1]],C.blueLt,1.5);
    }

} finally { window.EXPLAIN.parts.end(_scopeA11148); }
    ctx.restore();
  }); };

  function skeleton(o, width, t, projection) {
    const pose = H.pick(o.pose,H.poses,'standing'), motion=H.unit(o.motion), phase=H.num(o.phase,t*0.8);
    const z=F.mod(phase,1), walk=pose==='walking';
    const bob=walk ? -2*(1-Math.cos(z*F.TAU*2))*motion : Math.sin(t*1.8)*0.7*motion;
    const seated=pose==='sitting', hipY=seated?-85:-105+bob, shY=hipY-66;
    const lean=walk?8/projection:0;
    const shoulder=[[-width+lean*0.55,shY],[width+lean*0.55,shY]], elbows=[], hands=[], hips=[], knees=[], feet=[];
    for(let i=0;i<2;i++) {
      const sg=i===0?-1:1, sh=shoulder[i];
      let el=[sg*(width+5),shY+30], ha=[sg*(width+7),shY+60];
      if(pose==='presenting'||pose==='talking') { el=[sg*(width+15),shY+28]; ha=[sg*(width+43),shY+8+Math.sin(t*3+i)*2*motion]; }
      if(pose==='celebrating') { el=[sg*(width+20),shY-25]; ha=[sg*(width+32),shY-56+Math.sin(t*4+i)*2*motion]; }
      if(pose==='thinking'&&i===1) { el=[width+13,shY+25]; ha=[8,shY-17]; }
      if(pose==='worried') { el=[sg*(width+7),shY+20]; ha=[sg*8,shY+28]; }
      if(pose==='pointing'&&i===1) { el=[width+27,shY-6]; ha=[width+57,shY-21]; }
      if(seated) { el=[sg*(width+13),shY+36]; ha=[sg*22,-95]; }
      const u=F.mod(z+i*0.5,1);
      const stride=u<0.5?F.lerp(38,-38,u*2):F.lerp(-38,38,F.smooth((u-0.5)*2));
      if(walk) {
        // Swing opposite the SAME leg; keep travel visible in profile instead of compressing it.
        const swing=-stride*0.82/projection;
        el=[sh[0]+swing*0.48,shY+29-Math.abs(stride)*0.08];
        ha=[sh[0]+swing,shY+55-Math.abs(stride)*0.22];
      }
      elbows.push(el); hands.push(ha); hips.push([sg*width*0.43,hipY]);
      if(seated) { knees.push([sg*(width+23),-53]); feet.push([sg*(width+24),-5]); }
      else if(walk) {
        // Half-cycle stance, half-cycle swing: at least one foot stays at ground height.
        const lift=u<0.5?0:22*Math.sin((u-0.5)*F.TAU),ft=[sg*7+stride/projection,-5-lift];
        feet.push(ft);
        // Bent knee from two equal-length segments in projected space; no hyperextended stick legs.
        const hip=hips[i],dx=(ft[0]-hip[0])*projection,dy=ft[1]-hip[1],d=Math.hypot(dx,dy)||1;
        const bend=Math.sqrt(Math.max(0,55*55-d*d/4));
        knees.push([(hip[0]+ft[0])/2+dy/d*bend/projection,(hip[1]+ft[1])/2-dx/d*bend]);
      } else { knees.push([sg*width*0.48,-55]); feet.push([sg*width*0.55,-5]); }
    }
    return {pose,hipY,shY,lean,head:[lean,shY-39],shoulder,elbows,hands,hips,knees,feet};
  }
  H.person = (ctx, x, y, height, o = {}) => { return window.EXPLAIN.parts.part(ctx, "person", 'group', () => {
    x=H.num(x); y=H.num(y); height=F.clamp(H.num(height,240),1,2000);
    const p=window.EXPLAIN.parts.build(H.unit(o.p)), alpha=H.unit(o.alpha), t=H.num(o.t), c=H.character(o.character);
    const view=H.pick(o.view,['front','threeQuarter','side'],'front'), facing=o.facing===-1?-1:1;
    const s=height/240, proj=view==='side'?0.68:view==='threeQuarter'?0.84:1;
    const width=({small:21,slender:23,broad:31,round:33})[c.body]||26;
    const sk=skeleton(o,width,t,proj), from=skeleton(Object.assign({},o,{pose:o.from||o.pose}),width,t,proj), mix=F.ease.inOut(H.unit(o.blend));
    for(const key of ['shoulder','elbows','hands','hips','knees','feet']) sk[key]=sk[key].map((a,i)=>a.map((v,j)=>F.lerp(from[key][i][j],v,mix)));
    for(const key of ['hipY','shY','lean']) sk[key]=F.lerp(from[key],sk[key],mix);
    sk.head=sk.head.map((v,j)=>F.lerp(from.head[j],v,mix));
    if(H.point(o.target) && sk.pose==='pointing') {
      const a=sk.shoulder[1], tx=(o.target[0]-x)/(s*facing*proj), ty=(o.target[1]-y)/s;
      const dx=tx-a[0],dy=ty-a[1],d=Math.hypot(dx,dy)||1;
      sk.hands[1]=[a[0]+dx/d*63,a[1]+dy/d*63]; sk.elbows[1]=[a[0]+dx/d*31,a[1]+dy/d*31+4];
    }
    if(o.hands) ['L','R'].forEach((k,i)=>{if(H.point(o.hands[k])) { sk.hands[i]=o.hands[k].slice(0,2); sk.elbows[i]=[F.lerp(sk.shoulder[i][0],sk.hands[i][0],0.52),F.lerp(sk.shoulder[i][1],sk.hands[i][1],0.52)+15]; }});
    const e=0.94+0.06*F.ease.back(p,1.15), raise=8*(1-F.ease.out(p));
    const screen=a=>[x+facing*proj*a[0]*s*e,y+raise+a[1]*s*e];
    const anchors={head:screen(sk.head),chest:screen([sk.lean*0.55,sk.shY+28]),L:screen(sk.hands[0]),R:screen(sk.hands[1]),footL:screen(sk.feet[0]),footR:screen(sk.feet[1]),feet:[x,y]};
    if(p<=0||alpha<=0) return anchors;
    const skin=H.color(o.skin,c.skin),hair=H.color(o.hair,c.hair), role=o.role||'',period=o.period||'';
    let shirt=H.color(o.shirt,c.shirt),trousers=H.color(o.trousers,c.trousers);
    if(['scientist','doctor','astronaut'].includes(role)) shirt=C.text;
    if(role==='soldier') shirt=C.tealDk;
    if(role==='spy'||period==='1800s') shirt=C.blue;
    if(role==='pilot') shirt=C.indigo;
    const mark=H.unit(o.highlight,0);
    ctx.save(); ctx.globalAlpha*=alpha*F.ease.out(p); ctx.translate(x,y+raise); ctx.scale(s*e*facing,s*e);
    const shadowWidth=sk.pose==='walking'?61:42*proj;
    const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
    shadow.addColorStop(0,F.rgba(C.ink,0.42)); shadow.addColorStop(0.55,F.rgba(C.ink,0.19)); shadow.addColorStop(1,F.rgba(C.ink,0));
    ctx.save(); ctx.translate(0,4); ctx.scale(shadowWidth,7); H.ellipse(ctx,0,0,1,1,shadow); ctx.restore();
    sk.feet.forEach(ft=>window.EXPLAIN.parts.part(ctx, "foot-shadow", 'region', () => (H.ellipse(ctx,ft[0]*proj+3,3,13,2.3,F.rgba(C.ink,0.24)))));
    if(mark>0) { ctx.strokeStyle=F.rgba(C.coral,mark); ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(0,3,46*proj,8,0,0,F.TAU); ctx.stroke(); }
    ctx.scale(proj,1);
    if(role==='astronaut') H.box(ctx,-width-10,sk.shY-1,(width+10)*2,63,10,C.blueLt);
    // Far arm, legs, torso, head, near arm: a consistent painter's order.
    const arm=(i)=>{
      const sh=sk.shoulder[i],el=sk.elbows[i],ha=sk.hands[i];
      const substantial=c.body==='broad'||c.body==='round',upper=substantial?10.8:9.2,elbow=substantial?8.2:7.2;
      const cloth=i===0?F.mixHex(shirt,C.ink,0.13):shirt;
      const armSkin=i===0?F.mixHex(skin,C.ink,0.08):skin;
      const longSleeve=['scientist','doctor','spy','soldier','astronaut','pilot'].includes(role)||period||(!role&&['hoodie','jacket','cardigan','sweater','shirt'].includes(c.outfit));
      window.EXPLAIN.parts.part(ctx, "upper-arm", 'region', () => (H.limb(ctx,sh,el,upper,elbow,cloth)));
      H.ellipse(ctx,el[0],el[1],elbow,elbow,H.shade(ctx,longSleeve?cloth:armSkin,el[0]-elbow,el[1]-elbow,el[0]+elbow,el[1]+elbow));
      window.EXPLAIN.parts.part(ctx, "forearm", 'region', () => (H.limb(ctx,el,ha,elbow-0.5,5.2,armSkin)));
      if(longSleeve) {
        const cuff=[F.lerp(el[0],ha[0],0.82),F.lerp(el[1],ha[1],0.82)];
        window.EXPLAIN.parts.part(ctx, "sleeve", 'region', () => (H.limb(ctx,el,cuff,elbow+0.5,6.2,cloth)));
        const dx=ha[0]-el[0],dy=ha[1]-el[1],d=Math.hypot(dx,dy)||1;
        H.stroke(ctx,[[cuff[0]-dy/d*5,cuff[1]+dx/d*5],[cuff[0]+dy/d*5,cuff[1]-dx/d*5]],F.mixHex(cloth,C.text,0.27),1.3);
      } else H.curve(ctx,[el[0]-3,el[1]],[el[0],el[1]+2],[el[0]+3,el[1]],F.rgba(F.mixHex(armSkin,C.ink,0.35),0.38),0.9);
      const mode=sk.pose==='pointing'&&i===1?'point':sk.pose==='thinking'||sk.pose==='worried'?'grip':'open';
      window.EXPLAIN.parts.part(ctx, "hand", 'region', () => (H.hand(ctx,ha[0],ha[1],Math.atan2(ha[1]-el[1],ha[0]-el[0])-Math.PI/2,armSkin,mode)));
    };
    window.EXPLAIN.parts.part(ctx, "far-arm", 'region', () => (H.part(ctx,p,0,5,0,sk.shY,()=>arm(0))));
    window.EXPLAIN.parts.part(ctx, "legs", 'region', () => (H.part(ctx,p,0,5,0,0,()=>{
      sk.feet.forEach((ft,i)=>{ return window.EXPLAIN.parts.part(ctx, i === 0 ? "far-leg" : "near-leg", 'region', () => {
        const trouserColor=role==='astronaut'?C.text:i===0?F.mixHex(trousers,C.ink,0.12):trousers;
        const thigh=c.body==='broad'||c.body==='round'?12.5:10.2;
        window.EXPLAIN.parts.part(ctx, "thigh", 'region', () => (H.limb(ctx,sk.hips[i],sk.knees[i],thigh,9,trouserColor)));
        window.EXPLAIN.parts.part(ctx, "shin", 'region', () => (H.limb(ctx,sk.knees[i],ft,9,7.2,trouserColor)));
        H.box(ctx,ft[0]-9,ft[1]-4.5,25,9,4,H.shade(ctx,C.ink,ft[0]-9,ft[1]-4,ft[0]+16,ft[1]+4,0.23,0.05));
        H.stroke(ctx,[[ft[0]-6,ft[1]+3],[ft[0]+13,ft[1]+3]],C.blueLt,1.5);
        H.stroke(ctx,[[ft[0]+1,ft[1]-2],[ft[0]+6,ft[1]-2]],F.rgba(C.text,0.45),1);
      }); });
    })));
    window.EXPLAIN.parts.part(ctx, "torso", 'region', () => (H.part(ctx,p,1,5,0,sk.shY,()=>{
      ctx.save(); ctx.translate(sk.lean*0.55,0);
      const longCoat=['scientist','doctor','spy'].includes(role), hem=longCoat?sk.hipY+22:!role&&!period&&c.outfit==='tunic'?sk.hipY+17:sk.hipY+3;
      const round=c.body==='round'?1.16:c.body==='slender'?0.86:1,hip=c.body==='broad'?0.83:c.body==='round'?1.02:0.90;
      const garment=H.shade(ctx,shirt,-width,sk.shY,width,hem,0.22,0.24);
      const torso=[[-width,sk.shY+1],[-width*round,sk.shY+35],[-width*hip,hem],[width*hip,hem],[width*round,sk.shY+35],[width,sk.shY+1],[9,sk.shY-5],[-9,sk.shY-5]];
      ctx.fillStyle=garment; ctx.beginPath(); F.spline(ctx,torso,true); ctx.fill();
      H.box(ctx,-6.5,sk.shY-13,13,17,5,H.shade(ctx,skin,-6,sk.shY-13,7,sk.shY+4,0.1,0.24));
      H.poly(ctx,[[-11,sk.shY-3],[0,sk.shY+13],[11,sk.shY-3]],C.textDim);
      H.stroke(ctx,[[0,sk.shY+13],[0,hem-7]],F.mixHex(shirt,C.ink,0.22),1.3);
      for(let j=0;j<3;j++) H.ellipse(ctx,3,sk.shY+24+j*15,1.4,1.4,C.blueLt);
      H.box(ctx,-width+7,sk.shY+32,13,14,2,F.mixHex(shirt,C.ink,0.13));
      H.stroke(ctx,[[-width+8,sk.shY+33],[-width+19,sk.shY+33]],C.blueLt,1);
      if(!role&&!period&&['tee','hoodie','sweater','tunic'].includes(c.outfit)) {
        H.box(ctx,-width+4,sk.shY+10,(width-4)*2,hem-sk.shY-12,4,garment);
        H.curve(ctx,[-11,sk.shY-2],[0,sk.shY+11],[11,sk.shY-2],C.tealLt,3);
        if(c.outfit==='tee'||c.outfit==='sweater') H.stroke(ctx,[[-width+5,sk.shY+31],[width-5,sk.shY+31]],C.blueLt,c.outfit==='tee'?4:7);
        if(c.outfit==='hoodie') {
          H.curve(ctx,[-15,sk.shY+5],[0,sk.shY-19],[15,sk.shY+5],F.mixHex(shirt,C.ink,0.18),7);
          H.stroke(ctx,[[-5,sk.shY+7],[-6,sk.shY+25]],C.textDim,1.5); H.stroke(ctx,[[5,sk.shY+7],[6,sk.shY+25]],C.textDim,1.5);
          H.box(ctx,-15,sk.shY+39,30,16,5,F.mixHex(shirt,C.ink,0.12));
        }
        if(c.outfit==='tunic') H.stroke(ctx,[[-width+5,hem-6],[width-5,hem-6]],C.blueLt,3);
      }
      if(!role&&!period&&c.outfit==='vest') {
        H.poly(ctx,[[-width,sk.shY+2],[-7,sk.shY+19],[-7,hem],[-width,hem]],C.tealDk);
        H.poly(ctx,[[width,sk.shY+2],[7,sk.shY+19],[7,hem],[width,hem]],C.tealDk);
      }
      if(role==='construction') {
        H.poly(ctx,[[-width,sk.shY+5],[-5,sk.shY+14],[-6,hem],[-width,hem]],C.amber);
        H.poly(ctx,[[width,sk.shY+5],[5,sk.shY+14],[6,hem],[width,hem]],C.amber);
        H.stroke(ctx,[[-width+4,sk.shY+12],[-width+4,hem-3]],C.text,3);
        H.stroke(ctx,[[width-4,sk.shY+12],[width-4,hem-3]],C.text,3);
      }
      if(role==='doctor') {
        H.curve(ctx,[-10,sk.shY+3],[-23,sk.shY+43],[2,sk.shY+35],C.tealDk,2.5);
        H.ellipse(ctx,3,sk.shY+35,4,4,C.blue);
      }
      if(role==='scientist'||role==='doctor') { H.box(ctx,8,sk.shY+22,12,8,1,C.blueLt); H.ellipse(ctx,11,sk.shY+26,1.7,1.7,C.tealDk); }
      if(role==='spy') { H.stroke(ctx,[[-width+2,hem-14],[width-2,hem-14]],C.tealDk,5); H.box(ctx,-5,hem-17,10,6,1,C.amber); }
      if(role==='pilot') { H.stroke(ctx,[[-13,sk.shY+24],[-3,sk.shY+24]],C.amber,2); H.ellipse(ctx,-8,sk.shY+24,2,3,C.amber); }
      if(role==='astronaut') { H.box(ctx,-14,sk.shY+18,28,27,4,C.blue); [C.tealLt,C.amber,C.coral].forEach((col,i)=>H.ellipse(ctx,-7+i*7,sk.shY+28,2,2,col)); }
      if(period==='ancient'||period==='medieval') {
        H.poly(ctx,[[-width,sk.shY+3],[-width-6,sk.hipY+36],[width+6,sk.hipY+36],[width,sk.shY+3]],garment);
        if(period==='ancient') H.poly(ctx,[[-width,sk.shY+2],[width,sk.hipY+18],[width,sk.hipY-3],[-width+10,sk.shY-3]],C.textDim);
        H.stroke(ctx,[[-width,sk.hipY-8],[width,sk.hipY-8]],C.tealDk,5);
        H.box(ctx,-4,sk.hipY-11,8,6,1,C.amber);
      }
      if(period==='1800s'||period==='1940s') H.poly(ctx,[[-4,sk.shY+8],[4,sk.shY+8],[6,sk.shY+28],[0,sk.shY+33],[-6,sk.shY+28]],C.tealLt);
      // Subtle seam and lit edge following the silhouette, including round and broad bodies.
      H.curve(ctx,[-width+2,sk.shY+13],[-width*round+2,sk.shY+36],[-width*hip+3,hem-7],F.rgba(F.mixHex(shirt,C.text,0.48),0.4),1.6);
      H.curve(ctx,[width-4,sk.shY+17],[width*round-4,sk.shY+39],[width*hip-4,hem-7],F.rgba(C.ink,0.18),1);
      H.stroke(ctx,[[-width*hip+5,hem-4],[width*hip-5,hem-4]],F.rgba(C.blueLt,0.32),1);
      if(mark>0) H.box(ctx,width-10,sk.shY+19,6,19,3,F.rgba(C.coral,mark));
      ctx.restore();
    })));
    window.EXPLAIN.parts.part(ctx, "head", 'region', () => (H.part(ctx,p,2,5,0,sk.head[1],()=>{
      // Preserve a friendly head width in profile; only the body depth is compressed.
      const hs=(c.age==='child'?28:26)/23;
      ctx.save(); ctx.translate(sk.head[0],sk.head[1]); ctx.scale(hs/proj,hs);
      H.face(ctx,0,0,23,Object.assign({},o,{character:c,skin,hair,view}));
      const hy=0;
      if(role==='construction') { H.ellipse(ctx,0,hy-19,27,16,C.amber); H.box(ctx,-31,hy-17,62,6,3,C.amber); H.stroke(ctx,[[0,hy-34],[0,hy-20]],C.amberCore,3); }
      if(role==='soldier') { H.ellipse(ctx,0,hy-19,27,16,C.tealDk); H.box(ctx,-28,hy-17,56,5,2,C.teal); }
      if(role==='pilot'||period==='1940s') { H.box(ctx,-23,hy-30,46,13,5,C.blue); H.box(ctx,4,hy-20,25,4,2,C.ink); }
      if(role==='spy'||period==='1800s') { H.box(ctx,-20,hy-39,40,24,5,C.tealDk); H.box(ctx,-31,hy-19,62,5,2,C.tealDk); }
      if(role==='astronaut') {
        ctx.strokeStyle=C.text; ctx.lineWidth=7; ctx.beginPath(); ctx.ellipse(0,hy,32,33,0,0,F.TAU); ctx.stroke();
        H.curve(ctx,[-22,hy-18],[-12,hy-29],[10,hy-26],C.blueLt,2.5);
        H.box(ctx,-28,hy+21,56,10,4,C.textDim);
      }
      ctx.restore();
    })));
    window.EXPLAIN.parts.part(ctx, "near-arm", 'region', () => (H.part(ctx,p,3,5,0,sk.shY,()=>arm(1))));
    ctx.restore();
    return anchors;
  }); };
  H.desk = (ctx, x, y, scale = 1, o = {}) => { return window.EXPLAIN.parts.part(ctx, "desk", 'group', () => {
    const p=H.unit(o.p); if(p<=0||H.unit(o.alpha)<=0) return;
    ctx.save(); ctx.globalAlpha*=H.unit(o.alpha)*F.ease.out(p); ctx.translate(x,y); ctx.scale(scale,scale);
    const e=F.ease.back(p,1.1); ctx.translate(0,8*(1-e));
const _scopeA24887 = window.EXPLAIN.parts.begin(ctx, "table", 'region', undefined); try {
    H.box(ctx,-85,-92,170,8,4,C.blue); H.box(ctx,-76,-84,7,84,3,C.tealDk); H.box(ctx,69,-84,7,84,3,C.tealDk);

} finally { window.EXPLAIN.parts.end(_scopeA24887); }
const _scopeA24997 = window.EXPLAIN.parts.begin(ctx, "laptop", 'region', undefined); try {
    H.box(ctx,-34,-131,68,39,4,C.blueLt); H.box(ctx,-30,-127,60,31,2,C.navy);
    for(let j=0;j<3;j++) H.stroke(ctx,[[-23,-119+j*7],[j===1?8:21,-119+j*7]],j===1?C.amber:C.tealLt,2);
    H.box(ctx,-39,-94,78,4,2,C.textDim);

} finally { window.EXPLAIN.parts.end(_scopeA24997); }
    ctx.restore();
  }); };
  H.chair = (ctx,x,y,s,o={}) => { return window.EXPLAIN.parts.part(ctx, "chair", 'group', () => {
    if(H.unit(o.p)<=0||H.unit(o.alpha)<=0) return;
    ctx.save(); ctx.globalAlpha*=H.unit(o.alpha)*F.ease.out(H.unit(o.p)); ctx.translate(x,y); ctx.scale(s,s);
    H.box(ctx,-35,-130,70,51,8,C.tealDk); H.box(ctx,-43,-81,86,8,4,C.blue); H.stroke(ctx,[[0,-73],[0,-8]],C.blueLt,5);
    H.stroke(ctx,[[-34,-3],[0,-8],[34,-3]],C.blueLt,4); ctx.restore();
  }); };
  H.register('peopleHelpers',H);
window.EXPLAIN.parts.attach(H, 'peopleHelpers', 4, ['person','face','desk','chair']);
})();
