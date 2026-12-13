/* Regenerate LIBRARY.md from actual registrations, header comments and public
   method signatures. Run: node --expose-internals scripts/build_library.cjs */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const acorn = require('internal/deps/acorn/acorn/dist/acorn');
const {ROOT,files,packs,parse,load} = require('./merge_audit.cjs');
const {sandbox, registrations, errors, overwrites} = load();
/* [action-potential-lab copy, Claude, 2026-12-05] a pack may refill its own internal tables across its files (the
   objects pack's objectKit.core.PROPS); only collisions between different packs (or base) block the index */
const packOf = f => (f && f.startsWith('explain/pieces/') && f.split('/').length === 4) ? f.split('/')[2] : 'base:' + f;
const crossPack = overwrites.filter(o => packOf(o.previous) !== packOf(o.file));
if (errors.length || crossPack.length) throw Error('Resolve load errors/collisions before generating the index');
const EX = sandbox.EXPLAIN;
// An explicitly supplied, source-pinned before-state may retain an existing
// capture warning while indexing. New/different diagnostics still fail closed.
const baselineArg=process.argv.indexOf('--capture-baseline');
const captureBaseline=baselineArg<0?null:JSON.parse(fs.readFileSync(process.argv[baselineArg+1],'utf8'));
if(captureBaseline)for(const [file,digest] of Object.entries(captureBaseline.sources))
  if(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT,file))).digest('hex')!==digest)
    throw Error('Capture baseline source changed: '+file);
const captureWarnings=[];
const captured=require('./library_parts.cjs').collect();
if(captured.missing.some(n=>n!=='mapProject'))throw Error('Missing showcase captures: '+captured.missing.join(','));
const partStates=new Map(captured.captured.map(item=>{
 const byId=new Map(item.parts.map(p=>[p.id,p]));
 const top=item.parts.filter(p=>p.parent===null).map(p=>({id:p.id,kind:p.kind,
   children:item.parts.filter(c=>c.parent===p.id).length,
   descendants:item.parts.filter(c=>{for(let n=byId.get(c.parent);n;n=byId.get(n.parent))if(n.id===p.id)return true;return false;}).length}));
 if(item.diagnostics.openParts||item.diagnostics.unownedPaints||item.diagnostics.unresolvedParents.length){
   const warning={name:item.name,scene:item.scene,frame:item.frame,diagnostics:item.diagnostics};
   if(!captureBaseline?.bad.some(old=>JSON.stringify(old)===JSON.stringify(warning)))throw Error('Invalid capture '+item.name);
   captureWarnings.push(warning);console.warn('Retained pre-existing capture diagnostic: '+JSON.stringify(warning));
 }
 return [item.name,{scene:item.scene,frame:item.frame,method:item.method,total:item.parts.length,top}];
}));
partStates.set('mapProject',{utility:true,total:0,top:[],note:'Projection/data utility; no paint or showcase drawing call.'});
const entries = registrations.filter(r=>r.file.startsWith('explain/pieces/'));
for(const scale of ['110m','50m'])entries.push({name:'mapsKit.data["'+scale+'"]',file:'explain/pieces/maps/_data-'+scale+'.js',data:EX.mapsKit.data[scale]});
entries.push({name:'mapsKit.cities',file:'explain/pieces/maps/_cities.js',data:EX.mapsKit.cities});
const pieceCount = Object.keys(EX.pieces).length;
const helperCount = entries.length - pieceCount;
const showcaseFrames=packs.reduce((n,pack)=>{const data=JSON.parse(fs.readFileSync(path.join(ROOT,`assets/${pack}/showcase.json`)));return n+(Array.isArray(data)?data:data.frames).length;},0);
const header = new Map(files.map(file=>{
  const {tree,comments} = parse(file);
  const value = comments.filter(c=>c.end<=tree.body[0].start).map(c=>c.value)
    .join('\n').split(/\r?\n/).filter(line=>!/^\s*[=\-]{3,}\s*$/.test(line))
    .map(line=>line.trim().replace(/^\*\s?/, '')).join(' ').replace(/\s+/g,' ').trim();
  return [file,value];
}));
const cell = text => String(text).replace(/\|/g,'\\|').replace(/\r?\n/g,' ');
const code = text => '`'+cell(text).replace(/`/g,"'")+'`';
function signature(fn) {
  fn = EX.parts ? EX.parts.original(fn) : fn;
  const source = Function.prototype.toString.call(fn);
  for (const [pre,post] of [['(',')'],['({','})']]) {
    try {
      const s=pre+source+post;
      let node=acorn.parse(s,{ecmaVersion:'latest'}).body[0].expression;
      if(node.type==='ObjectExpression')node=node.properties[0].value;
      if(node.params)return node.params.map(p=>s.slice(p.start,p.end).replace(/\s+/g,' ')).join(', ');
    } catch (_) { /* Method syntax needs the object wrapper. */ }
  }
  throw Error('Cannot extract signature: '+source.slice(0,120));
}
function calls(name, value, isPiece) {
  if(Array.isArray(value))return code(`EXPLAIN.${name}`)+' (data array; no draw call)';
  let methods=Object.entries(value).filter(([,v])=>typeof v==='function');
  if(!isPiece && name!=='langStructures' && name!=='langSorting')
    return 'Pack helper methods: '+methods.map(([k])=>code(k)).join(', ')+'.';
  return methods.map(([key,fn])=>code(`EXPLAIN.${name}.${key}(${signature(fn)})`)).join('<br>');
}
let lines = [
  '# Explainer library', '',
  '`labels: true` (the default) preserves the original drawing. '+
  '`labels: false` keeps depicted content, symbols and values, all table/grid/checklist cells, names and card/node/tile bodies, axes/ticks and real colour keys; callout-style names stay as plain text. '+
  'It hides titles, subtitles, footnotes, qualifications, detail/explanation callouts and their decoration, detached captions/readouts/commentary, and annotation-only boxes; see [Labels in PARTS.md](PARTS.md#labels) for the full contract, bare review scenes and the two-pass recall recipe.', '',
  'Generated from the loaded source header comments, checked registrations, and actual public method signatures. '+
  `The library has **${pieceCount} registered pieces** (6 base + ${pieceCount-6} pack pieces), **${helperCount} pack helper/data entries**, `+
  `and **${packs.length} packs**. The manifest contains ${files.length} scripts: ${files.filter(f=>!(f.startsWith('explain/pieces/')&&f.split('/').length===4)).length} base entries and ${files.filter(f=>f.startsWith('explain/pieces/')&&f.split('/').length===4).length} pack entries. `+
  `All ${new Set(entries.map(r=>r.file)).size} manifest files under explain/pieces/ are included.`, '',
  'Load [explain/_manifest.js](explain/_manifest.js) once before your scene. '+
  'A piece is available as both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. '+
  'The call column gives the callable JavaScript signature; the options column preserves the header’s options, '+
  'states, coordinate conventions and limits. Defaults in headers sometimes use documentation shorthand '+
  'such as `p=1`; use `p: 1` in JavaScript object literals. '+
  'Many pieces accept `p`, `t`, `alpha`, `labels` and `highlight`; the per-piece contract takes precedence. '+
  'Views generally use `{ox, oy, s}`; molecular and base pieces can use different local units.', '',
  'Shared kit and renderer: [EXPLAIN.md](EXPLAIN.md), [flat.js](explain/flat.js), '+
  '[film.js](explain/film.js), [parts.js](explain/parts.js), and the [parts API and retrofit survey](PARTS.md). '+
  'Collision migrations and verification limits: [MERGE-NOTES.md](MERGE-NOTES.md). '+
  `The index captures ${showcaseFrames} pack showcase frames using Node command mocks. `+
  'Mocked text metrics do not establish rendered pixels, watched playback or artistic acceptance.', '',
  'Parts column: top-level IDs and kinds from the first call in each piece’s own pack showcase, followed by direct child / total descendant counts. Base pieces use their parts-review showcase. IDs depend on the shown data/state; omitted optional parts require a fresh capture.', '',
  '## Shared helper kit', '', 'Use [KIT.md](KIT.md) for the frozen 14-function `EXPLAIN.kit` API in [kit.js](explain/kit.js): shared setup, ownership, text and primitives. It loads after motion and before packs; it is infrastructure, not a drawable piece.', '',
  ...(captureWarnings.length?['Capture warnings retained from the explicitly supplied, source-pinned before-state: '+captureWarnings.map(w=>`\`${w.name}\` (${w.scene}, frame ${w.frame}): ${w.diagnostics.unownedPaints} unowned paint(s), ${w.diagnostics.openParts} open part(s), ${w.diagnostics.unresolvedParents.length} unresolved parent(s).`).join(' ')+' These are not passing capture proofs. See the [job111 report](tools/motion/reviews/job111/REPORT.md).','']:[]),
  '## Parts kit', '', `Use [PARTS.md](PARTS.md) for capture, only/except, independent build, transforms, hierarchy, diagnostics and the ${pieceCount}-entry survey.`, '',
  '## Motion kit', '', 'Use [MOTION.md](MOTION.md) for transitions, morphs, unfold/fold, pull-out/put-back and native part adapters. [Review stills](scenes/_assets-motion.js), [reel](scenes/_motion-reel.js), [proof](scenes/_motion-proof.js).', '',
  'Shared mechanism mover: `EXPLAIN.motion.mover(ctx,time,options)` draws a token/result pill with seekable echoes; `moverPoint(points,p,options)` samples an eased route; `arrival(ctx,p,target,options)` emphasizes a receiving rect/circle. [Contract, options and limits](MOTION.md#mechanism-mover). Included in the motion stills, reel and proof above.', '',
  'Regenerate with `node --expose-internals scripts/build_library.cjs` (uses the parser bundled with Node; no installs).', '',
  'Jump to: '+['base',...packs].map(p=>`[${p}](#${p})`).join(' · '), ''
];
const coverage=[];
for(const pack of ['base',...packs]) {
  const rows=entries.filter(r=>pack==='base'?r.file.split('/').length===3:r.file.split('/')[2]===pack);
  const pieceRows=rows.filter(r=>Object.hasOwn(EX.pieces,r.name));
  lines.push(`## ${pack}`, '', `${pieceRows.length} pieces${rows.length>pieceRows.length?`, ${rows.length-pieceRows.length} helper/data exports`:''}.`, '');
  if(pack!=='base') {
    const docFiles=fs.readdirSync(path.join(ROOT,'docs',pack)).filter(f=>/^ASSETS-.*\.md$/.test(f));
    lines.push(`[Showcase scene](scenes/_assets-${pack}.js) · [Frame list](assets/${pack}/showcase.json)`+
      docFiles.map(f=>` · [Pack guide](docs/${pack}/${f})`).join(''), '');
  }
  lines.push('| EXPLAIN name / kind | File | Calls | Main options, states and scope (source header) | Parts at first showcase state (direct / total children) |',
    '| --- | --- | --- | --- | --- |');
  for(const {name,file,data} of rows) {
    const isPiece=Object.hasOwn(EX.pieces,name), value=data||EX[name];
    let note=header.get(file);
    if(!note)throw Error('Missing header: '+file);
    if(name==='brain') note+=' Additional options from EXPLAIN.md: t, alpha, pop (frontal/parietal/temporal/occipital), '+
      'light (pfc/ofc/occipital), xray, deep (hippocampus/amygdala), visual, visualAlpha, sparks, stem:false. '+
      'drawHead: t, alpha, eyeGlow, foreheadGlow.';
    if(name==='zoom') note+=' Header discrepancy: levelChip is mentioned in the original comment but is NOT exported; portal is the supported call.';
    if(name==='langStructures')note+=' Shared implementation for the lang structure pieces; use the langArray through langGraph rows for kind-specific calls.';
    if(name==='langSorting')note+=' Shared implementation for the lang sorting pieces; use the sort-specific rows for documented options and states.';
    const dataKeys=isPiece?Object.keys(value).filter(k=>typeof value[k]!=='function'):[];
    if(dataKeys.length)note+=' Exported data: '+dataKeys.map(code).join(', ')+'.';
    const state=isPiece?partStates.get(name):null;
    if(isPiece&&!state)throw Error('Missing part state: '+name);
    const partText=!state?'—':state.utility?state.note:
      '['+state.scene.split('/').pop()+' frame '+state.frame+']('+state.scene+')<br>'+state.top.map(p=>code(p.id)+' ('+p.kind+'; '+p.children+' / '+p.descendants+')').join('<br>');
    lines.push(`| ${code('EXPLAIN.'+name)}${isPiece?'':'<br>helper/data'} | [${path.basename(file)}](${file}) | ${data?code("EXPLAIN."+name)+" (data; no draw call)":calls(name,value,isPiece)} | ${cell(note)} | ${partText} |`);
    coverage.push({pack,name,file,kind:isPiece?'piece':'helper/data',...(state?{parts:state}:{})});
  }
  lines.push('');
}
if(coverage.filter(r=>r.kind==='piece').length!==Object.keys(EX.pieces).length)throw Error('Incomplete piece coverage');
{const have=new Set(coverage.map(r=>r.file)),want=files.filter(f=>f.startsWith('explain/pieces/'));/* [action-potential-lab copy, Claude, 2026-12-05] pack infrastructure files (_load.js, _painters.js: any _*.js except
   _helpers.js) register nothing, so they need no row */
const infra=f=>{const b=f.split('/').pop();return b.startsWith('_')&&b!=='_helpers.js';};
const miss=want.filter(f=>!have.has(f)&&!infra(f));if(miss.length){console.error('NO COVERAGE ROW:',miss.join(', '));throw Error('Incomplete source coverage');}}
// With an explicit baseline, preserve generated inputs beside that evidence;
// ordinary regenerations retain the existing closeout preservation behavior.
const closeout=require('./closeout_utils.cjs');closeout.guard();
for(const file of ['LIBRARY.md','review/library-index.json']){
  if(!captureBaseline){closeout.preserve(file);continue;}
  const dest=path.join(path.dirname(path.resolve(process.argv[baselineArg+1])),'source-before',file);
  if(!fs.existsSync(dest)){fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(ROOT,file),dest);}
}
fs.writeFileSync(path.join(ROOT,'LIBRARY.md'),lines.join('\n'));
fs.writeFileSync(path.join(ROOT,'review/library-index.json'),JSON.stringify({pieces:pieceCount,helpers:helperCount,captureWarnings,rows:coverage},null,2)+'\n');
console.log(JSON.stringify({rows:coverage.length,pieces:coverage.filter(r=>r.kind==='piece').length,
  files:new Set(coverage.map(r=>r.file)).size,bytes:fs.statSync(path.join(ROOT,'LIBRARY.md')).size}));
