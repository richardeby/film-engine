/* Offline checks, not a renderer. No dependencies, browser, network or external writes.
   node scripts/motion_check.cjs <unique-tag>
   Checks all stills/reel/proof frames with a strict Canvas2D command mock. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const crypto = require('node:crypto'), assert = require('node:assert/strict');
const ROOT = path.resolve(__dirname, '..'), snapshots=new Map();
const read=f=>{if(!snapshots.has(f))snapshots.set(f,fs.readFileSync(path.join(ROOT,f),'utf8'));return snapshots.get(f);};
const inputs = ['explain/motion.js', 'explain/_manifest.js', 'scenes/_assets-motion.js', 'scenes/_motion-reel.js', 'scenes/_motion-proof.js', 'assets/motion/showcase.json', 'scripts/motion_check.cjs'];
inputs.forEach(read);
const tag = process.argv[2];
if (!tag || !/^[a-z0-9-]+$/.test(tag)) throw Error('Supply a unique receipt tag');
const output = path.join(ROOT, 'review', 'motion-check-' + tag + '.json');
if (fs.existsSync(output)) throw Error('Preserve existing receipt: ' + output);
const disk = fs.statfsSync(ROOT), freeBytes = disk.bavail * disk.bsize, bound = 64 * 1024 * 1024, reserve = 53687091200;
assert(freeBytes - bound >= reserve, '64 MiB task bound would cross the 50 GiB reserve');
const checks = [], errors = [], contexts = [];
const initial = () => ({ globalAlpha: 1, globalCompositeOperation: 'source-over', filter: 'none',
  shadowBlur: 0, shadowColor: 'rgba(0,0,0,0)', shadowOffsetX: 0, shadowOffsetY: 0,
  fillStyle: '#000000', strokeStyle: '#000000', lineWidth: 1, lineCap: 'butt', lineJoin: 'miter', miterLimit: 10,
  font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic', direction: 'inherit',
  imageSmoothingEnabled: true, imageSmoothingQuality: 'low', lineDashOffset: 0, _matrix: [1,0,0,1,0,0] });
const multiply=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
function finite(args) {
  for (const v of args) {
    if (typeof v === 'number') assert(Number.isFinite(v), 'nonfinite Canvas2D argument');
    if (Array.isArray(v)) finite(v);
  }
}
class Canvas {
  constructor(w = 1280, h = 720) {
    this._w = w; this._h = h; this.events = []; this.stack = []; this.values = initial(); this.trace = crypto.createHash('sha256');
    const log = (name, ...args) => { finite(args); this.trace.update(JSON.stringify([name, ...args]) + '\n'); };
    const methods = {};
    for (const name of ['beginPath', 'closePath', 'moveTo', 'lineTo', 'bezierCurveTo', 'quadraticCurveTo',
      'rect', 'roundRect', 'fill', 'stroke', 'clip', 'fillRect', 'strokeRect', 'translate', 'rotate', 'scale', 'transform', 'setTransform',
      'resetTransform', 'fillText', 'strokeText', 'setLineDash']) methods[name] = (...args) => log(name, ...args);
    methods.getTransform=()=>Object.fromEntries(['a','b','c','d','e','f'].map((k,i)=>[k,this.values._matrix[i]]));
    methods.transform=(...m)=>{this.values._matrix=multiply(this.values._matrix,m);log('transform',...m);};
    methods.setTransform=(...m)=>{if(typeof m[0]==='object')m=['a','b','c','d','e','f'].map(k=>m[0][k]);this.values._matrix=m.slice();log('setTransform',...m);};
    methods.resetTransform=()=>{this.values._matrix=[1,0,0,1,0,0];log('resetTransform');};
    methods.translate=(x,y)=>{this.values._matrix=multiply(this.values._matrix,[1,0,0,1,x,y]);log('translate',x,y);};
    methods.scale=(x,y)=>{this.values._matrix=multiply(this.values._matrix,[x,0,0,y,0,0]);log('scale',x,y);};
    methods.rotate=a=>{this.values._matrix=multiply(this.values._matrix,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0]);log('rotate',a);};
    methods.getLineDash=()=>[];
    methods.arc = (...args) => { assert(args[2] >= 0, 'negative arc radius'); log('arc', ...args); };
    methods.ellipse = (...args) => { assert(args[2] >= 0 && args[3] >= 0, 'negative ellipse radius'); log('ellipse', ...args); };
    methods.arcTo = (...args) => { assert(args[4] >= 0, 'negative arcTo radius'); log('arcTo', ...args); };
    methods.clearRect = (...a) => {
      if (a[0] === 0 && a[1] === 0 && a[2] === this.width && a[3] === this.height) this.trace = crypto.createHash('sha256');
      log('clearRect', ...a);
    };
    methods.save = () => { this.stack.push({ ...this.values }); log('save'); };
    methods.restore = () => { assert(this.stack.length, 'unmatched restore'); this.values = this.stack.pop(); log('restore'); };
    methods.drawImage = (canvas, ...args) => {
      assert(canvas instanceof Canvas, 'drawImage source must be a canvas'); finite(args);
      assert(canvas.width > 0 && canvas.height > 0, 'empty source canvas');
      log('drawImage', { width: canvas.width, height: canvas.height, trace: canvas.hash() }, ...args);
    };
    methods.measureText = value => {
      log('measureText', value); const px = Number(this.values.font.match(/([\d.]+)px/)?.[1] || 10);
      return { width: Array.from(String(value)).length * px * 0.55, actualBoundingBoxAscent: px * 0.8, actualBoundingBoxDescent: px * 0.2 };
    };
    for (const name of ['createLinearGradient', 'createRadialGradient', 'createConicGradient']) methods[name] = (...args) => {
      finite(args); if (name === 'createRadialGradient') assert(args[2] >= 0 && args[5] >= 0, 'negative gradient radius');
      const gradient = { type: name, args, stops: [], addColorStop(at, color) {
        assert(at >= 0 && at <= 1 && typeof color === 'string', 'invalid gradient stop'); this.stops.push([at, color]);
      } }; return gradient;
    };
    this.ctx = new Proxy({}, {
      get: (_, key) => {
        if (key === 'canvas') return this;
        if (key in methods) return methods[key];
        if (key in this.values) return this.values[key];
        throw Error('Unimplemented Canvas2D member: ' + String(key));
      },
      set: (_, key, value) => {
        assert(key in this.values, 'unknown canvas property ' + String(key)); finite([value]);
        if (key === 'globalAlpha') assert(value >= 0 && value <= 1, 'alpha outside [0,1]');
        if (key === 'fillStyle' || key === 'strokeStyle') assert(value !== undefined && !String(value).includes('NaN'), 'invalid paint');
        this.values[key] = value; log('set', key, value); return true;
      }
    });
    contexts.push(this);
  }
  get width() { return this._w; }
  set width(v) { this._w = v; this.clear(); }
  get height() { return this._h; }
  set height(v) { this._h = v; this.clear(); }
  clear() { this.values = initial(); this.stack = []; this.trace = crypto.createHash('sha256'); }
  hash() { return this.trace.copy().digest('hex'); }
  getContext(kind, options) {
    assert.equal(kind, '2d');
    if(options===undefined && this.width===1 && this.height===1)this.metricsOnly=true;
    else assert.equal(options?.willReadFrequently, true, 'compositing layer must request CPU context');
    return this.ctx;
  }
}
const files = [];
vm.runInNewContext(read('explain/_manifest.js'), { document: { write: s => files.push(s.match(/src="([^"]+)"/)[1]) } });
function load(environment = { OffscreenCanvas: Canvas }) {
  const c = vm.createContext({ console, ...environment }); c.window = c;
  // Restored from deep-world/body-lab; support the current manifest's loader.
  c.document = {...(c.document || {}), write: html => {
    for (const match of html.matchAll(/src="([^"]+)"/g))
      new vm.Script(read(match[1]), {filename:match[1]}).runInContext(c);
  }};
  for (const f of files) new vm.Script(read(f), { filename: f }).runInContext(c);
  return c;
}
const c = load(), M = c.EXPLAIN.motion, F = c.FLAT;
const plain = x => JSON.parse(JSON.stringify(x));
const near = (a, b, epsilon = 1e-8) => assert(Math.abs(a - b) <= epsilon, a + ' differs from ' + b);
const canvas = () => new Canvas();
function check(name, fn) { try { fn(); checks.push({ name, passed: true }); } catch (e) { errors.push({ name, error: e.stack }); checks.push({ name, passed: false }); } }
function balanced() { assert(contexts.every(x => x.stack.length === 0), 'unbalanced save/restore on main or scratch context'); assert.equal(M.layerStats().busy, 0); }
const aShot = ctx => { ctx.fillStyle = '#123456'; ctx.fillRect(0, 0, 1280, 720); };
const bShot = ctx => { ctx.fillStyle = '#abcdef'; ctx.fillRect(0, 0, 1280, 720); };
check('Manifest placement and library count', () => {
  assert(files.indexOf('explain/film.js')<files.indexOf('explain/parts.js'));
  assert(files.indexOf('explain/parts.js')<files.indexOf('explain/motion.js'));
  assert(files.indexOf('explain/motion.js')<files.findIndex(f=>f.startsWith('explain/pieces/')));
  assert(Object.keys(c.EXPLAIN.pieces).length >= 445); // The current manifest adds packs to the historical 445.
});
check('Exact transition endpoints invoke only the selected shot and preserve caller state', () => {
  for (const kind of M.kinds) for (const p of [-1, 0, 1, 2]) {
    const cv = canvas(); cv.ctx.globalAlpha = 0.4; const before = { ...cv.values }, calls = [];
    M.transition(cv.ctx, 1280, 720, p, { kind, from(c, t) { calls.push(['from', t]); aShot(c); }, to(c, t) { calls.push(['to', t]); bShot(c); }, fromTime: 12, toTime: 25 });
    assert.deepEqual(calls, p <= 0 ? [['from', 12]] : [['to', 25]]); assert.deepEqual(cv.values, before); balanced();
  }
});
check('Every transition, direction, soft/hard wipe, focus and custom easing', () => {
  for (const kind of M.kinds) for (const direction of ['left', 'right', 'up', 'down']) for (const p of [0.001, 0.3, 0.5, 0.65, 0.999]) {
    M.transition(canvas().ctx, 1280, 720, p, { kind, direction, soft: direction === 'up' ? 0 : 75,
      focus: [110, 580], from: aShot, to: bShot, ease: x => x }); balanced();
  }
});
check('Callback exceptions release layers and restore contexts', () => {
  const cv = canvas(), before = { ...cv.values };
  assert.throws(() => M.transition(cv.ctx, 1280, 720, 0.4, { from: ctx => { ctx.translate(5, 8); throw Error('intentional callback failure'); }, to: bShot }), /intentional/);
  assert.deepEqual(cv.values, before); balanced();
  assert.throws(() => M.transition(cv.ctx, 1280, 720, 0.4, { from: ctx => {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1, 1); ctx.clip(); throw Error('unbalanced callback failure');
  }, to: bShot }), /unbalanced callback failure/);
  assert.deepEqual(cv.values, before); balanced();
  M.transition(cv.ctx, 1280, 720, 0.4, { from: aShot, to: bShot }); balanced();
});
check('Nested transitions have an explicit pool bound and recover after exhaustion', () => {
  const nest = depth => ctx => depth ? M.transition(ctx, 1280, 720, 0.5, { from: nest(depth - 1), to: bShot }) : aShot(ctx);
  assert.throws(() => nest(8)(canvas().ctx), /eight CPU layers/); balanced();
  nest(2)(canvas().ctx); balanced(); assert(M.layerStats().count <= 8);
});
check('Invalid input reports a useful error rather than NaN geometry', () => {
  assert.throws(() => M.camera([{ t: 0, s: 1 }], 0), /finite/);
  assert.throws(() => M.camera([{ t: 0, cx: 0, cy: 0, s: 1 }, { t: 0, cx: 1, cy: 1, s: 2 }], 0), /distinct/);
  assert.throws(() => M.morphPoints([[0, 0]], [[1, 1]], 0.5), /outline/);
  assert.throws(() => M.transition(canvas().ctx, 0, 720, 0.5, { from: aShot, to: bShot }), /dimensions/);
  assert.throws(() => M.transition(canvas().ctx, 1280, 720, 0.5, { kind: 'unknown' }), /unknown transition/);
  assert.throws(() => M.build(1, { in: -2 }), /duration/);
  assert.throws(() => M.morphMany([], [], 0.5), /outlines/);
  assert.throws(() => M.morph(canvas().ctx, [[0,0],[1,0],[0,1]], [[0,0],[1,0],[0,1]], 0.5, { fillA: 'rgb(1..2,0,0)' }), /unsupported morph colour/);
});
check('DOM canvas fallback requests CPU contexts; absent canvas support fails explicitly', () => {
  let created = 0;
  const fallback = load({ document: { createElement(name) { assert.equal(name, 'canvas'); created++; return new Canvas(); } } });
  fallback.EXPLAIN.motion.transition(canvas().ctx, 1280, 720, 0.5, { from: aShot, to: bShot });
  assert.equal(created, 2);
  const noCanvas = load({});
  assert.throws(() => noCanvas.EXPLAIN.motion.transition(canvas().ctx, 1280, 720, 0.5, { from: aShot, to: bShot }), /CPU Canvas2D needs/);
});
check('Camera follows FLAT zoom/pan rules, sorts without mutation, and clamps outside keys', () => {
  const A = F.view(2, 3, 1), B = F.view(10, 5, 4), keys = [{ t: 2, V: B }, { t: 0, V: A, ease: 'linear' }], before = JSON.stringify(keys);
  assert.deepEqual(plain(M.camera(keys, -10)), plain(A)); assert.deepEqual(plain(M.camera(keys, 9)), plain(B));
  assert.deepEqual(plain(M.camera(keys, 1)), plain(F.zoomView(A, B, 0.5))); near(M.camera(keys, 1).s, 2);
  assert.deepEqual(plain(M.camera(keys, 1, { mode: 'pan' })), plain(F.panView(A, B, 0.5)));
  assert.equal(JSON.stringify(keys), before);
  near(M.camera([{ t: 0, V: { ox: 100, oy: 70, s: 2 } }], 0).cx, 270);
});
check('Timeline boundaries, zero durations, finite hold, reverse build, fade/drop and overlapping beats', () => {
  const o = { at: 2, in: 1, hold: 2, out: 1, ease: 'linear' };
  assert.equal(M.build(1, o).alpha, 0); near(M.build(2.5, o).p, 0.5); assert.equal(M.build(4, o).phase, 'hold');
  near(M.build(5.5, o).p, 0.5); assert.equal(M.build(6, o).alpha, 0);
  const q = M.build(5.5, { ...o, off: 'fade-drop', drop: 50 }); near(q.y, 25); near(q.alpha, 0.5); near(q.p, 1);
  assert.equal(M.build(2, { at: 2, in: 0, hold: 0, out: 0 }).alpha, 0);
  assert.equal(M.buildOn(100).p, 1); assert.equal(M.buildOff(-1).p, 1);
  const list = M.stagger(['a', 'b', 'c'], 0.5, { in: 1, step: 1 }); assert(list[0].p > 0 && list[1].p === 0 && list[2].p === 0);
  const sheet = M.beatSheet([{ at: 1, dur: 2, what: 'a' }, { at: 2, dur: 2, what: 'b' }, { at: 2.5, dur: 0, what: 'instant' }]);
  assert.equal(sheet(2.5).filter(b => b.active).length, 3); assert.equal(sheet(4)[1].p, 1);
});
const square = [[0, 0], [100, 0], [100, 100], [0, 100]];
check('Arc-length resampling, closing duplicate, zero perimeter and winding/start minimization', () => {
  const R = M.resample(square, 40); assert.equal(R.length, 40);
  for (let i = 0; i < R.length; i++) near(Math.hypot(R[i][0] - R[(i + 1) % 40][0], R[i][1] - R[(i + 1) % 40][1]), 10);
  assert.deepEqual(plain(R), plain(M.resample([...square, square[0]], 40)));
  const B = [square[2], square[1], square[0], square[3]], before = JSON.stringify(B);
  const P = M.morphPoints(square, B, 0.5, { samples: 40 });
  R.forEach((p, i) => { near(p[0], P[i][0]); near(p[1], P[i][1]); }); assert.equal(JSON.stringify(B), before);
  const collapsed = M.resample([[1, 1], [1, 1], [1, 1]], 12); assert(collapsed.every(p => p[0] === 1 && p[1] === 1));
});
check('Shape makers are finite and closed-outline compatible', () => {
  const S = M.shapes, all = [S.circle(0, 0, 20), S.ellipse(0, 0, 20, 10), S.box(0, 0, 20, 10),
    S.roundedBox(0, 0, 20, 10, 200), S.polygon(0, 0, 20, 5), S.star(0, 0, 20), S.capsule(0, 0, 40, 30, 6), S.capsule(0, 0, 0, 0, 6)];
  for (const P of all) { assert(P.length >= 3); finite(P); assert.equal(M.morphPoints(P, square, 0.5).length, 96); }
  const cap = S.capsule(0, 0, 40, 0, 6); near(Math.min(...cap.map(p => p[0])), -6, 0.08); near(Math.max(...cap.map(p => p[0])), 46, 0.08);
});
function area(P) { return Math.abs(P.reduce((s, a, i) => { const b = P[(i + 1) % P.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2); }
check('Position pairing avoids unnecessary travel, and split partitions conserve source area', () => {
  const S = M.shapes, A = [S.box(0, 0, 30, 30), S.box(100, 0, 30, 30)];
  const P = M.morphMany(A, A.slice().reverse(), 0.5, { samples: 96 });
  assert.equal(P.length, 2); near(Math.min(...P[0].map(p => p[0])), 0); near(Math.max(...P[1].map(p => p[0])), 130);
  const target = [-100, 50, 200].map(x => S.box(x, 0, 30, 30));
  const split = M.morphMany([square], target, 0, { samples: 192 });
  assert.equal(split.length, 3); near(split.reduce((sum, p) => sum + area(p), 0), area(square), 1);
  const merged = M.morphMany(target, [square], 1, { samples: 192 }); near(merged.reduce((sum, p) => sum + area(p), 0), area(square), 1);
  for (const p of [0.1, 0.5, 0.9]) finite(M.morphMany([square], target, p));
});
check('Real-drawing morph endpoints bypass the other callback, independent of callback alpha', () => {
  for (const p of [0, 1]) {
    const cv = canvas(), calls = [];
    M.morph(cv.ctx, square, M.shapes.star(50, 50, 80), p, { drawFrom(c) { calls.push('a'); c.globalAlpha = 1; aShot(c); }, drawTo(c) { calls.push('b'); c.globalAlpha = 1; bShot(c); }, alpha: 0.3 });
    assert.deepEqual(calls, p ? ['b'] : ['a']); balanced();
  }
  M.morph(canvas().ctx, square, square, 0.5, { fillA: '#abc', fillB: 'rgba(255,0,0,0.5)', strokeB: '#ffffff80' }); balanced();
});
check('Unfold/fold and pull-out/put-back reverse exactly and preserve callback state', () => {
  const b = { x: 20, y: 30, w: 180, h: 90 }, full = { x: 50, y: 80, w: 1000, h: 520 };
  const u = { fromBox: b, toBox: full, drawFrom: aShot, drawTo: bShot };
  const p = { box: b, to: { x: 800, y: 320, scale: 2 }, drawRest: (ctx, alpha) => { ctx.globalAlpha *= alpha; aShot(ctx); }, drawPart: bShot };
  for (const q of [0, 0.25, 0.5, 0.75, 1]) {
    const a = canvas(), b = canvas(); M.unfold(a.ctx, q, u); M.fold(b.ctx, 1 - q, u); assert.equal(a.hash(), b.hash());
    const d = canvas(), e = canvas(); M.pullOut(d.ctx, q, p); M.putBack(e.ctx, 1 - q, p); assert.equal(d.hash(), e.hash()); balanced();
  }
  assert.deepEqual(plain(M.unfold(canvas().ctx, 0, u).box), b);
  assert.deepEqual(plain(M.unfold(canvas().ctx, 1, u).box), {x:0,y:0,w:1280,h:720});
  assert.deepEqual(plain(M.unfold(canvas().ctx, 1, {...u,window:true}).box), full);
  near(M.pullOut(canvas().ctx, 0, p).scale, 1); near(M.pullOut(canvas().ctx, 1, p).scale, 2);
});
check('OKLab colour reference values, transparent endpoints, and optional via',()=>{
  assert.equal(M.mixColor('#000','#fff',.5),'rgba(99,99,99,1)');
  assert.equal(M.mixColor('#f00','#00f',.5),'rgba(140,83,162,1)');
  assert.equal(M.mixColor('#15a59a','#ffa000',.5,{via:'#fff1cf'}),'rgba(255,241,207,1)');
  assert.equal(M.mixColor('transparent','#f00',.5),'rgba(255,0,0,0.5)');
  assert.equal(M.mixColor('#123456','#abcdef',0),'rgba(18,52,86,1)');
});
check('Morph details are drawn throughout the interior and follow the interpolated box',()=>{
  const A=M.shapes.box(10,20,100,50),B=M.shapes.box(400,200,200,300);
  for(const p of [.05,.25,.5,.75,.95]){
    const seen=[],cv=canvas();
    const capture=name=>ctx=>{seen.push({name,m:ctx.getTransform()});ctx.fillRect(10,20,8,8);};
    const P=M.morph(cv.ctx,A,B,p,{drawFrom:capture('from'),drawTo:capture('to')});
    assert.deepEqual(seen.map(s=>s.name),['from','to']);
    const x=Math.min(...P.map(p=>p[0])),y=Math.min(...P.map(p=>p[1]));
    near(seen[0].m.a*10+seen[0].m.e,x);near(seen[0].m.d*20+seen[0].m.f,y);balanced();
  }
});
check('Zoom redraws source geometry at the zooming view; destination stays full-frame',()=>{
  const seen=[];M.transition(canvas().ctx,1280,720,.5,{kind:'zoom-into',focus:[250,200],zoom:4,
    from(ctx,t,V){seen.push({name:'source',matrix:ctx.getTransform(),V});aShot(ctx);},
    to(ctx){seen.push({name:'destination',matrix:ctx.getTransform()});bShot(ctx);}});
  assert.equal(seen.length,2);assert(seen[0].matrix.a>1);near(seen[0].matrix.a,seen[0].V.s);
  assert.deepEqual(seen[1].matrix,{a:1,b:0,c:0,d:1,e:0,f:0});balanced();
});
const nucleus={id:'nucleus',base:{p:1,t:2,labels:false},draw:(ctx,o)=>c.EXPLAIN.cell.draw(ctx,{ox:640,oy:350,s:1.03},o)};
const plant={...nucleus,base:{...nucleus.base,variant:'plant'},draw:(ctx,o)=>c.EXPLAIN.cell.draw(ctx,{ox:800,oy:420,s:1.45},o)};
const capturePart=(d,o=d.base)=>c.EXPLAIN.parts.capture(ctx=>d.draw(ctx,o));
check('Part lenses remain valid immediately after reveal onset, including subpixel scales',()=>{
  for(const p of [.08,.08000000000000002,.0800001,.080001,.081,.08333333333333333]){
    const a=canvas(),b=canvas();
    M.zoomIntoPart(a.ctx,1280,720,p,{from:nucleus,to:bShot});
    M.zoomIntoPart(b.ctx,1280,720,p,{from:nucleus,to:bShot});
    assert.equal(a.hash(),b.hash());balanced();
  }
  M.pullOutPart(canvas().ctx,1,{from:nucleus,to:{scale:.00000001},shadow:false});balanced();
});
check('Pull-out selects real pixels with only/except; nested base transforms compose without mutation',()=>{
  const calls=[],source={...nucleus,base:{...nucleus.base,parts:{nucleus:{scale:1.2,rotate:.12,dx:17,dy:-8},nucleolus:{dx:12,dy:9,scale:.8}}},draw(ctx,o){calls.push(plain(o));nucleus.draw(ctx,o);}};
  const before=JSON.stringify(source.base),records=capturePart(source),root=records.find(p=>p.id==='nucleus'),child=records.find(p=>p.id==='nucleolus');
  calls.length=0;const r=M.pullOutPart(canvas().ctx,.5,{from:source,to:{x:920,y:360,scale:1.8},shadow:false});
  assert(calls.some(o=>o.except?.includes('nucleus')));assert(calls.some(o=>o.only?.includes('nucleus')));
  const moved=capturePart(source,r.options),ch=moved.find(p=>p.id==='nucleolus');
  for(let i=0;i<child.path.length;i++){
    near(ch.path[i][0],r.x+(child.path[i][0]-(root.box.x+root.box.w/2))*r.scale,1e-6);
    near(ch.path[i][1],r.y+(child.path[i][1]-(root.box.y+root.box.h/2))*r.scale,1e-6);
  }
  assert.equal(JSON.stringify(source.base),before);
  assert.throws(()=>M.pullOutPart(canvas().ctx,.5,{...nucleus,id:'missing'}),/unknown part id/);balanced();
});
check('Part morph pairs genuine child IDs and moves their centres together',()=>{
  const cv=canvas(),r=M.morphParts(cv.ctx,.5,{from:nucleus,to:plant});
  assert(r.pairs.some(p=>p.from==='nucleolus'&&p.to==='nucleolus'&&p.kind==='region'));
  const A=capturePart(nucleus,r.fromOptions),B=capturePart(plant,r.toOptions);
  for(const pair of r.pairs){
    const a=A.find(n=>n.id===pair.from).box,b=B.find(n=>n.id===pair.to).box;
    near(a.x+a.w/2,b.x+b.w/2,1e-6);near(a.y+a.h/2,b.y+b.h/2,1e-6);
  }
  const soma={id:'soma',base:{t:2,grow:0,next:0},draw:(ctx,o)=>c.EXPLAIN.neuron.draw(ctx,{ox:640,oy:350,s:3},o)};
  const withNucleus=M.morphParts(canvas().ctx,.5,{from:nucleus,to:soma});
  assert(withNucleus.pairs.some(p=>p.from==='nucleolus'&&p.to==='soma/nucleus/nucleolus'),'match the authored nuclear child');
  const somaParts=capturePart(soma,{});
  assert(somaParts.some(p=>p.id==='soma/nucleus'&&p.parent==='soma'));
  assert(somaParts.some(p=>p.id==='soma/nucleus/nucleolus'&&p.parent==='soma/nucleus'));balanced();
});
check('Unfold ends on the exact full-frame shot; fold starts there; all adapter reversals agree',()=>{
  const expected=canvas();expected.ctx.save();bShot(expected.ctx);expected.ctx.restore();
  const u={from:nucleus,to:bShot},actual=canvas(),fold=canvas();
  M.unfoldPart(actual.ctx,1,u);M.foldPart(fold.ctx,0,u);
  assert.equal(actual.hash(),expected.hash());assert.equal(fold.hash(),expected.hash());
  for(const p of [0,.25,.5,.75,1]){
    const a=canvas(),b=canvas();M.unfoldPart(a.ctx,p,u);M.foldPart(b.ctx,1-p,u);assert.equal(a.hash(),b.hash());
    const d=canvas(),e=canvas(),opts={from:nucleus,to:{x:900,y:350,scale:2}};
    M.pullOutPart(d.ctx,p,opts);M.putBackPart(e.ctx,1-p,opts);assert.equal(d.hash(),e.hash());
    const f=canvas(),g=canvas();M.zoomIntoPart(f.ctx,1280,720,p,u);M.zoomOutPart(g.ctx,1280,720,1-p,u);assert.equal(f.hash(),g.hash());balanced();
  }
});
check('Frontal lobe uses an authored nonrectangular outline and isolated subtree',()=>{
  const brain={id:'frontal',base:{t:2,stem:false},draw:(ctx,o)=>c.EXPLAIN.brain.draw(ctx,F.view(.5,.34,650),o)};
  const result=M.pullOutPart(canvas().ctx,.5,{from:brain,to:{x:1010,y:350,scale:1.12}});
  assert(result.part.path.length>100);assert.deepEqual(plain(result.options.only),['frontal']);balanced();
});
function scene(context, name) { new vm.Script(read('scenes/' + name + '.js'), { filename: name }).runInContext(context); return context.SCENE; }
function render(context, sc, cv, frame) {
  // This reset removes previous mock commands, not scene state or scratch canvas state.
  cv.clear(); const R = new context.EXPLAIN.Renderer({ canvas: cv, scene: sc }); R.render(frame);
  assert.equal(cv.stack.length, 0); return cv.hash();
}
const sceneResults = [];
for (const name of ['_assets-motion', '_motion-reel', '_motion-proof']) check(name + ': every frame finite, balanced, and command-identical in reverse seek order', () => {
  const sc = scene(c, name), n = Math.round(sc.duration * sc.fps), cv = canvas(), hashes = [];
  if (name === '_assets-motion') assert.deepEqual(plain(sc.info().frames), JSON.parse(read('assets/motion/showcase.json')));
  for (let frame = 0; frame < n; frame++) { hashes.push(render(c, sc, cv, frame)); balanced(); }
  for (let frame = n - 1; frame >= 0; frame--) { assert.equal(render(c, sc, cv, frame), hashes[frame], name + ' frame ' + frame); balanced(); }
  const fresh = load(), freshScene = scene(fresh, name), freshCanvas = canvas();
  const probes = name === '_assets-motion' ? [0, 3, 12, 20, 30, 45, 65, 67, 69, 73, 77, n - 1] : name === '_motion-reel' ? [0, 47, 48, 311, 552, 700, 815, 930, 959] : [0,24,119,120,216,300,419,480,528,575,648,790,863];
  for (const frame of probes) assert.equal(render(fresh, freshScene, freshCanvas, frame), hashes[frame], 'fresh context frame ' + frame);
  sceneResults.push({ name, frames: n, reverseSeekMatches: n, freshContextProbes: probes, layers: plain(c.EXPLAIN.motion.layerStats()) });
  console.log(name + ': ' + n + '/' + n + ' forward/reverse trace matches; ' + probes.length + ' fresh-context matches');
});
check('Layer resizing is deterministic without growth in canvas count', () => {
  const before = M.layerStats().count;
  for (const [W, H] of [[320, 180], [640, 360], [1280, 720], [320, 180]])
    M.transition(canvas().ctx, W, H, 0.5, { kind: 'focus-pull', from: aShot, to: bShot });
  assert.equal(M.layerStats().count, before); balanced();
});
check('Tested sources remain unchanged on disk for the complete run',()=>{
  for(const f of inputs)assert.equal(fs.readFileSync(path.join(ROOT,f),'utf8'),read(f),'Source changed during checks: '+f);
});
const receipt = {
  tag, limitations: 'Canvas2D command mocks only; no pixels, fonts, watched playback or visual approval. Mock text metrics. No browser used.',
  storage: { freeBytesBefore: freeBytes, plannedAdditionalBytes: bound, reserveBytes: reserve },
  summary: { checks: checks.length, passed: checks.filter(x => x.passed).length, failed: errors.length },
  inputs: Object.fromEntries(inputs.map(f => [f, crypto.createHash('sha256').update(read(f)).digest('hex')])),
  checks, scenes: sceneResults, errors
};
fs.writeFileSync(output, JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(receipt.summary));
if (errors.length) { for (const error of errors) console.error(error.name + '\n' + error.error); process.exitCode = 1; }
