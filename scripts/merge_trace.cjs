/* Compare Canvas2D command streams with each original lab, without rendering.
   Mock text metrics are deliberate: this proves command parity under the mock,
   not pixel parity or font appearance. Run: node scripts/merge_trace.cjs <tag>
   No browser, network, installs, copies of frames, or external writes. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const crypto = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const read = (root, f) => fs.readFileSync(path.join(root, f), 'utf8');
function manifest(root) {
  const files = [];
  vm.runInNewContext(read(root, 'explain/_manifest.js'), {document:{write:s=>files.push(s.match(/src="([^"]+)"/)[1])}});
  return files;
}
const files = manifest(ROOT);
// [action-potential-lab copy, Claude, 2026-12-05] packs live under explain/pieces/ only (FIGURE's lists are not packs)
const packs = [...new Set(files.filter(f => f.startsWith('explain/pieces/') && f.split('/').length === 4).map(f => f.split('/')[2]))];
function freeze(value, seen = new Set(), mutable = new Set()) {
  if (!value || !['object','function'].includes(typeof value) || seen.has(value) || mutable.has(value)) return;
  seen.add(value);
  for (const key of Object.keys(value)) freeze(value[key], seen, mutable);
  Object.freeze(value);
}
function load(root, list = manifest(root), locked = false, overrides = {}) {
  const context = vm.createContext({console,TextEncoder});
  context.window = context;
  /* [action-potential-lab copy, Claude, 2026-12-05] run the movers loader's document.write scripts in place */
  context.document = { write: tag => { const m = /src="([^"]+)"/.exec(tag);
    if (m) new vm.Script(read(root, m[1]), {filename: m[1]}).runInContext(context); } };
  for (const f of list) new vm.Script(overrides[f] ?? read(root,f),{filename:f}).runInContext(context);
  // Scenes may register film data (camera-showcase does); piece APIs stay frozen.
  if (locked) { freeze(context.FLAT); freeze(context.EXPLAIN,new Set(),new Set([context.EXPLAIN.data])); }
  return context;
}
function canvas() {
  let hash = crypto.createHash('sha256'), count = 0, gid = 0, stack = [];
  let state = { globalAlpha:1, globalCompositeOperation:'source-over', font:'10px sans-serif',
    fillStyle:'#000000',strokeStyle:'#000000',lineWidth:1,lineCap:'butt',lineJoin:'miter',
    miterLimit:10,shadowBlur:0,shadowColor:'rgba(0,0,0,0)',shadowOffsetX:0,shadowOffsetY:0,
    textAlign:'start',textBaseline:'alphabetic',direction:'inherit',filter:'none',lineDashOffset:0 };
  const encode = (_,v) => typeof v === 'number' && !Number.isFinite(v) ? String(v) : v;
  const log = (...args) => {hash.update(JSON.stringify(args,encode)+'\n'); count++;};
  const methods = {};
  for (const name of ['beginPath','closePath','moveTo','lineTo','bezierCurveTo','quadraticCurveTo',
    'arc','arcTo','ellipse','rect','roundRect','fill','stroke','clip','fillRect','strokeRect','clearRect',
    'translate','rotate','scale','transform','setTransform','resetTransform','fillText','strokeText','setLineDash'])
    methods[name] = (...args) => log(name,...args);
  methods.save = () => {log('save'); stack.push({...state});};
  methods.restore = () => {log('restore'); if (stack.length) state = stack.pop();};
  methods.measureText = value => {
    log('measureText',value);
    const px = Number(state.font.match(/([\d.]+)px/)?.[1] || 10);
    return {width:Array.from(String(value)).length*px*0.55,
      actualBoundingBoxAscent:px*0.8,actualBoundingBoxDescent:px*0.2};
  };
  for (const type of ['createLinearGradient','createRadialGradient','createConicGradient'])
    methods[type] = (...args) => {
      const id = ++gid; log(type,id,...args);
      return {gradient:id,addColorStop:(...a)=>log('addColorStop',id,...a)};
    };
  const ctx = new Proxy({}, {
    get(_, key) {
      if (key === 'canvas') return {width:1280,height:720};
      if (key in methods) return methods[key];
      if (key in state) return state[key];
      throw Error(`Unimplemented mock Canvas2D member: ${String(key)}`);
    },
    set(_, key, value) {log('set',key,value);state[key]=value;return true;}
  });
  return {ctx, finish:()=>({sha256:hash.digest('hex'),commands:count,saveDepth:stack.length})};
}
function scene(context, root, pack) {
  const f = `scenes/_assets-${pack}.js`;
  new vm.Script(read(root,f),{filename:f}).runInContext(context);
  return context.SCENE;
}
function trace(context, sc, frame) {
  const c = canvas();
  const renderer = new context.EXPLAIN.Renderer({canvas:{width:1280,height:720,getContext:()=>c.ctx},scene:sc});
  try {renderer.render(frame); return c.finish();}
  catch(e) {return {...c.finish(),error:e.stack};}
}
function main() {
  const tag = process.argv[2];
  if (!tag || !/^[a-z0-9-]+$/.test(tag)) throw Error('Supply a unique receipt tag');
  const output = path.join(ROOT,`review/merge-trace-${tag}.json`);
  if (fs.existsSync(output)) throw Error('Preserve existing receipt: '+output);
  // All 64 packs, captured before the highlight change. Older original-lab
  // receipts and their approved differences remain retained separately.
  // An explicit task baseline compares the current library under a saved motion
  // implementation. It does not replace the historical highlight baseline.
  const motionBaseline=process.argv[3]==='--before-motion'?process.argv[4]:null;
  if(process.argv[3]&&!motionBaseline)throw Error('Expected --before-motion <saved motion.js>');
  const originalFile=motionBaseline?path.resolve(motionBaseline):'review/highlight-baseline.json';
  const originalBytes=fs.readFileSync(path.resolve(ROOT,originalFile));
  const retained=motionBaseline?null:JSON.parse(originalBytes);
  const oldTraces=new Map(retained?retained.defaults.flatMap(r=>r.frames.map(f=>[r.pack+':'+f.frame,f.before])):[]);
  const taskBefore=motionBaseline?load(ROOT,files,false,{'explain/motion.js':originalBytes.toString('utf8')}):null;
  const expectedChanges={}; // This close-out permits no default-path changes.
  const baseline = new Map(), results = [], errors = [];
  const context = load(ROOT, files, tag !== 'before');
  for (const pack of packs) {
    const newScene = scene(context,ROOT,pack);
    const taskOldScene=taskBefore?scene(taskBefore,ROOT,pack):null;
    const showcase = JSON.parse(read(ROOT,`assets/${pack}/showcase.json`));
    const rows = Array.isArray(showcase) ? showcase : showcase.frames;
    if (!Array.isArray(rows)) throw Error('Unknown showcase format: '+pack);
    const frames = [];
    for (const row of rows) {
      const frame = typeof row === 'number' ? row : row.frame;
      const old = taskBefore?trace(taskBefore,taskOldScene,frame):oldTraces.get(pack+':'+frame), merged = trace(context,newScene,frame);
      if(!old)throw Error('Missing retained baseline '+pack+':'+frame);
      const equal = !old.error && !merged.error && old.sha256 === merged.sha256;
      frames.push({frame,equal,expectedChange:!!expectedChanges[pack]?.frames.includes(frame),original:old,merged});
      baseline.set(`${pack}:${frame}`, merged);
    }
    results.push({pack,frames});
    console.log(`${pack}: ${frames.filter(f=>f.equal).length}/${frames.length} command-identical`+
      (frames.some(f=>!f.equal)?' differences/errors at '+frames.filter(f=>!f.equal).map(f=>f.frame).join(','):''));
  }
  // Packs may move as units; each pack's dependency order remains intact.
  const orders = tag === 'before' ? [] : [packs.slice().reverse(), packs.slice(13).concat(packs.slice(0,13))];
  const orderChecks = [];
  for (const proposed of orders) {
    // These later packs declare cross-pack dependencies (reactions captures
    // moversHelpers at load time). Keep that dependency chain in authored order.
    const dependent=['movers','objects','places','camera','reactions'].filter(p=>packs.includes(p));
    const order=dependent.concat(proposed.filter(p=>!dependent.includes(p)));
    // Only reorder actual packs; four-segment FIGURE dependency paths are not packs.
    const reordered = files.filter(f=>!/^explain\/pieces\/[^/]+\//.test(f)).concat(order.flatMap(p=>files.filter(f=>f.startsWith(`explain/pieces/${p}/`))));
    const ctx = load(ROOT,reordered,true);
    let count = 0;
    for (const pack of packs) {
      const sc = scene(ctx,ROOT,pack);
      for (const entry of results.find(r=>r.pack===pack).frames.slice().reverse()) {
        const actual = trace(ctx,sc,entry.frame), expected = baseline.get(`${pack}:${entry.frame}`);
        if (actual.error || actual.sha256 !== expected.sha256) errors.push({order:order[0],pack,frame:entry.frame,actual});
        count++;
      }
    }
    orderChecks.push({firstPack:order[0],frames:count});
  }
  const all = results.flatMap(r=>r.frames);
  const summary = {frames:all.length,equal:all.filter(f=>f.equal).length,
    expectedChanges:all.filter(f=>!f.equal&&f.expectedChange).length,unexpectedDifferences:all.filter(f=>!f.equal&&!f.expectedChange).length,
    originalErrors:all.filter(f=>f.original.error).length,mergedErrors:all.filter(f=>f.merged.error).length,
    orderChecks,orderErrors:errors.length};
  fs.writeFileSync(output,JSON.stringify({tag,limitations:motionBaseline?'Command trace only; mocked text metrics. Current library compared using the explicit saved motion.js versus current motion.js. Historical highlight comparison not asserted.':'Command trace only; mocked text metrics; no pixels rendered. All supplied packs compared against the pre-highlight baseline.',
    baselineReceipts:[{file:originalFile,sha256:crypto.createHash('sha256').update(originalBytes).digest('hex')}],
    summary,results,errors},null,2)+'\n');
  console.log(JSON.stringify(summary));
  if (summary.unexpectedDifferences || summary.originalErrors || summary.mergedErrors || errors.length) process.exitCode = 1;
}
if (require.main === module) main();
module.exports = {canvas,trace,load,scene,freeze,files,packs};
