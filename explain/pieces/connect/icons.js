/* EXPLAIN.icons.draw(ctx,V,name,{x:0,y:0,size:100,p:1,t:0,alpha:1,
     labels:true,label:name,highlight:0,color:FLAT.C.teal,accent:FLAT.C.blueLt}).
   icons.names lists 30 original symbolic pictograms. Geometry is normalized to
   a 100 px square, labels remain 36 screen px. Unknown names draw 'question'.
   Symbols are not anatomical, geographic, molecular or engineering models. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.connect, C = F.C;
  const names = ['person', 'group', 'house', 'factory', 'money', 'clock', 'energy', 'heart', 'brain', 'sun',
    'water', 'leaf', 'car', 'ship', 'plane', 'book', 'gear', 'lock', 'warning', 'check', 'cross', 'question',
    'globe', 'building', 'food', 'phone', 'computer', 'document', 'atom', 'dna'];
  function glyph(ctx, name, col, accent) {
    const line = (pts, w = 7, c = accent) => window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx, pts, c, w)));
    const dot = (x, y, r, c = col) => window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, r, c)));
    const box = (x, y, w, h, r = 6, c = col) => window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx, x, y, w, h, r, c)));
    const poly = (pts, c = col) => { ctx.fillStyle = c; ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); };
    const ellipse = (x, y, rx, ry, angle = 0, c = accent, w = 5) => { ctx.strokeStyle = c; ctx.lineWidth = w;
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); };
    const person = (x, y, s) => { dot(x, y - 22 * s, 12 * s); box(x - 15 * s, y - 5 * s, 30 * s, 38 * s, 12 * s); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    switch (name) {
      case 'person': person(0, 0, 1.1); break;
      case 'group': person(-28, 5, 0.7); person(28, 5, 0.7); person(0, 0, 1); break;
      case 'house': poly([[-44,-4],[0,-40],[44,-4]]); box(-32,-6,64,46); box(-8,12,16,28,2,accent); break;
      case 'factory': box(-40,-4,80,44); poly([[-40,-4],[-14,-25],[-14,-4],[12,-25],[12,-4]]);
        box(23,-43,13,45,3); for (let x=-26;x<=26;x+=26) box(x-6,12,12,12,2,accent); break;
      case 'money': box(-45,-27,90,54); ellipse(0,0,15,19,0,accent,5); line([[-33,0],[-26,0]],4); line([[26,0],[33,0]],4); break;
      case 'clock': dot(0,0,41); ellipse(0,0,34,34,0,accent,3); line([[0,-24],[0,0],[21,12]],5); dot(0,0,4,accent); break;
      case 'energy': poly([[6,-46],[-29,6],[-4,6],[-13,45],[32,-10],[8,-10]]); break;
      case 'heart': ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(0,38); ctx.bezierCurveTo(-65,-3,-36,-57,0,-23);
        ctx.bezierCurveTo(36,-57,65,-3,0,38); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); break;
      case 'brain': ctx.fillStyle=col; ctx.beginPath(); F.spline(ctx,[[-35,20],[-42,-6],[-28,-28],[-7,-36],[14,-31],[35,-17],[40,7],[24,29],[2,30],[-16,35]],true); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
        line([[0,-27],[-5,-7],[4,10],[0,28]],4); line([[-26,-15],[-15,-7],[-22,9]],4); line([[19,-18],[10,-2],[24,12]],4); break;
      case 'sun': for(let i=0;i<8;i++){const a=i*F.TAU/8;line([[Math.cos(a)*32,Math.sin(a)*32],[Math.cos(a)*44,Math.sin(a)*44]],5,col);} dot(0,0,24); break;
      case 'water': ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(0,-44); ctx.bezierCurveTo(-10,-25,-34,0,-31,18);
        ctx.bezierCurveTo(-27,49,27,49,31,18); ctx.bezierCurveTo(34,0,10,-25,0,-44); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); line([[-18,15],[-12,25],[-4,27]],4); break;
      case 'leaf': ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(-31,33); ctx.bezierCurveTo(-48,-22,-8,-42,37,-38);
        ctx.bezierCurveTo(44,10,20,44,-31,33); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); line([[-35,39],[22,-22]],4); line([[-9,13],[-15,-10]],3); line([[3,0],[25,0]],3); break;
      case 'car': box(-43,-7,86,31,10); poly([[-29,-7],[-17,-29],[20,-29],[34,-7]]); box(-14,-23,29,15,4,accent);
        dot(-26,25,12,C.ink); dot(26,25,12,C.ink); dot(-26,25,5,accent); dot(26,25,5,accent); break;
      case 'ship': poly([[-46,6],[43,6],[28,31],[-29,31]]); box(-23,-17,45,23,3); box(-8,-35,14,18,3);
        line([[-40,40],[-22,36],[0,40],[22,36],[40,40]],4); break;
      case 'plane': poly([[0,-46],[8,-10],[42,12],[41,23],[9,10],[7,32],[20,39],[20,45],[0,39],[-20,45],[-20,39],[-7,32],[-9,10],[-41,23],[-42,12],[-8,-10]]); break;
      case 'book': box(-43,-32,40,67,5); box(3,-32,40,67,5); line([[0,-28],[0,39]],3);
        for(let y=-16;y<=16;y+=16){line([[-32,y],[-13,y]],3);line([[13,y],[32,y]],3);} break;
      case 'gear': for(let i=0;i<8;i++){ const _partToken10 = window.EXPLAIN.parts.begin(ctx, 'gear-tooth-' + i, 'group'); try {ctx.save();ctx.rotate(i*F.TAU/8);box(-8,-44,16,23,4);ctx.restore();} finally { window.EXPLAIN.parts.end(_partToken10); } }
        dot(0,0,33); dot(0,0,17,C.ink); ellipse(0,0,14,14,0,accent,4); break;
      case 'lock': ellipse(0,-15,23,27,0,col,9); box(-35,-9,70,51,9); dot(0,10,7,accent); box(-3,12,6,15,2,accent); break;
      case 'warning': poly([[0,-44],[-46,39],[46,39]]); line([[0,-13],[0,10]],7,C.ink); dot(0,25,4,C.ink); break;
      case 'check': line([[-34,0],[-10,25],[35,-28]],12,col); break;
      case 'cross': line([[-29,-29],[29,29]],12,col); line([[-29,29],[29,-29]],12,col); break;
      case 'question': ctx.strokeStyle=col;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-22,-22);
        ctx.bezierCurveTo(-22,-48,29,-46,25,-19);ctx.bezierCurveTo(23,-4,0,-3,0,15);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));dot(0,35,6);break;
      case 'globe': dot(0,0,41); ellipse(0,0,19,40,0,accent,3); ellipse(0,0,40,15,0,accent,3); line([[-39,0],[39,0]],3); break;
      case 'building': box(-30,-43,60,86); for(let y=-30;y<26;y+=21) for(let x=-17;x<=17;x+=17) box(x-4,y,8,10,2,accent);
        box(-6,27,12,16,2,accent); break;
      case 'food': dot(2,2,29); ellipse(2,2,21,21,0,accent,3); line([[-39,-34],[-39,36]],4);
        line([[-46,-34],[-46,-13],[-32,-13],[-32,-34]],4); line([[43,-34],[43,36]],5); break;
      case 'phone': box(-25,-44,50,88,10); box(-18,-32,36,59,4,accent); dot(0,35,3,C.ink); break;
      case 'computer': box(-44,-34,88,58,7); box(-36,-26,72,42,3,accent); box(-7,23,14,16,2); box(-27,36,54,7,3); break;
      case 'document': poly([[-30,-44],[11,-44],[32,-23],[32,44],[-30,44]]); poly([[11,-44],[11,-23],[32,-23]],accent);
        for(let y=-8;y<=28;y+=18)line([[-18,y],[18,y]],4); break;
      case 'atom': for(const a of [0,Math.PI/3,-Math.PI/3])ellipse(0,0,43,17,a,col,4); dot(0,0,9,accent); dot(36,9,5,accent); break;
      case 'dna': { const a=[],b=[];for(let i=0;i<=40;i++){const y=-44+i*2.2,x=25*Math.sin(i/40*F.TAU);a.push([x,y]);b.push([-x,y]);}
        for(let i=3;i<40;i+=5)line([a[i],b[i]],4,accent);line(a,6,col);line(b,6,col);break; }
      default: break;
    }
  }
  function draw(ctx, V, name, o = {}) {return window.EXPLAIN.parts.leaf(ctx,"icon-" + name,'mark',()=>{
    const q = H.state(o); if (!window.EXPLAIN.parts.build(q.p) || !q.alpha) return;
    const at = H.point([H.num(o.x), H.num(o.y)], V), size = H.pos(o.size, 100) * H.view(V).s;
    const e = F.ease.back(q.p, 1.2), chosen = names.includes(name) ? name : 'question';
    ctx.save(); ctx.globalAlpha *= q.alpha * F.ease.out(q.p);
    ctx.translate(at[0], at[1] + (1 - e) * 10); ctx.scale(size / 100 * (0.85 + e * 0.15), size / 100 * (0.85 + e * 0.15));
    glyph(ctx, chosen, H.color(o.color, C.teal), F.mixHex(H.color(o.accent, C.blueLt), C.text, 0.08 + 0.05 * Math.sin(q.t * 1.8))); ctx.restore();
    ctx.save(); ctx.globalAlpha *= q.alpha;
    if (H.unit(o.highlight)) { ctx.strokeStyle = F.rgba(C.coral, 0.65 + 0.2 * Math.sin(q.t * 3)); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(at[0],at[1],size*0.56,0,F.TAU*F.ease.out(q.p));window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); }
    if (q.labels) window.EXPLAIN.parts.leaf(ctx, "label-at-0", 'label', () => (H.label(ctx, o.label || name || 'question', at[0], at[1] + size * 0.6 + 38, q.p, { align: 'center' })));
    ctx.restore();
  });}
  H.register('icons', { draw, names: Object.freeze(names) });
})();
