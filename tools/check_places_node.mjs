/* Unified places contract, consolidated from all seven batch proofs.
   Enumerates registrations and requires complete manifest/showcase coverage.
   Exact command/paint checks and conservative opaque-polygon coverage; no browser. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const require=createRequire(import.meta.url),T=require('../scripts/merge_trace.cjs');
const I={ox:0,oy:0,s:1},times=['day','dusk','night'];
const tag=process.argv[2]||new Date().toISOString().replace(/[:.]/g,'-');
assert.match(tag,/^[\w-]+$/);
const out=path.join(ROOT,'docs/places/evidence/integration','places-'+tag+'.json');
assert.ok(!fs.existsSync(out),'Preserve existing receipt: '+out);
const report={status:'RUNNING',tag,limits:'Canvas command and analytic geometry proof, not browser pixels, watched playback or artistic acceptance.',sources:{},checks:{},places:[],lines:[]};
const line=s=>{console.log(s);report.lines.push(s);};
const plain=x=>JSON.parse(JSON.stringify(x));
const eq=(a,b,m)=>assert.deepEqual(plain(a),plain(b),m);
const near=(a,b,e=1e-7)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
for(const file of ['tools/check_places_node.mjs','scripts/merge_trace.cjs'])report.sources[file]=hash(fs.readFileSync(path.join(ROOT,file)));
function runtime(omitPlaces=false){
  const c=vm.createContext({console,TextEncoder});c.window=c;
  vm.runInContext('Math.random = () => { throw new Error("Unseeded randomness"); };',c);
  const run=f=>{const bytes=fs.readFileSync(path.join(ROOT,f));report.sources[f]=hash(bytes);vm.runInContext(bytes.toString(),c,{filename:f});};
  c.document={write:s=>{const m=/src="([^"]+)"/.exec(s);if(m&&!(omitPlaces&&/^explain\/pieces\/places\/(?!_helpers\.js)/.test(m[1])))run(m[1]);}};
  run('explain/_manifest.js');return {c,run};
}
function snapshot(object,seen=new Set(),out=[]){
  if(!object||!['object','function'].includes(typeof object)||seen.has(object))return out;
  seen.add(object);out.push({object,keys:Reflect.ownKeys(object),descriptors:Object.getOwnPropertyDescriptors(object)});
  for(const d of Object.values(Object.getOwnPropertyDescriptors(object)))if('value' in d)snapshot(d.value,seen,out);
  return out;
}
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
// Capture actual filled polygons in device coordinates, not bounding boxes.
// Curve fills are recorded for parity, but are conservatively excluded from
// coverage certification; the shared floor and backdrop are straight polygons.
function canvas(geometry=false){
  const raw=T.canvas(),gradients=new WeakMap(),paints=[],stack=[];
  let matrix=[1,0,0,1,0,0],clips=[],subpaths=[],current=null,curved=false,texts=0;
  const point=(x,y)=>[matrix[0]*x+matrix[2]*y+matrix[4],matrix[1]*x+matrix[3]*y+matrix[5]];
  const add=(x,y)=>{if(!current){current=[];subpaths.push(current);}current.push(point(x,y));};
  const style=s=>typeof s==='object'?gradients.get(s):s;
  const paint=(kind)=>{if(geometry)paints.push({kind,path:plain(subpaths),curved,clips:plain(clips),style:plain(style(raw.ctx[kind==='fill'?'fillStyle':'strokeStyle'])),alpha:raw.ctx.globalAlpha,
    width:kind==='stroke'?raw.ctx.lineWidth:0,matrix:matrix.slice(),filter:raw.ctx.filter,composite:raw.ctx.globalCompositeOperation});};
  const ctx=new Proxy(raw.ctx,{
    get(o,k){const f=o[k];if(typeof f!=='function')return f;
      return (...a)=>{
        for(const n of a.flat())if(typeof n==='number')assert.ok(Number.isFinite(n),'nonfinite canvas '+String(k));
        if(k==='fillText'||k==='strokeText'){texts++;throw new Error('Text paint forbidden');}
        if(k==='save')stack.push({matrix:matrix.slice(),clips:plain(clips)});
        if(k==='restore'){assert.ok(stack.length,'restore underflow');({matrix,clips}=stack.pop());}
        if(k==='translate')matrix=mul(matrix,[1,0,0,1,a[0],a[1]]);
        if(k==='scale')matrix=mul(matrix,[a[0],0,0,a[1],0,0]);
        if(k==='rotate')matrix=mul(matrix,[Math.cos(a[0]),Math.sin(a[0]),-Math.sin(a[0]),Math.cos(a[0]),0,0]);
        if(k==='transform')matrix=mul(matrix,a);
        if(k==='setTransform')matrix=a.slice();
        if(k==='resetTransform')matrix=[1,0,0,1,0,0];
        if(geometry){
          if(k==='beginPath'){subpaths=[];current=null;curved=false;}
          if(k==='moveTo'){current=[];subpaths.push(current);add(...a);}
          if(k==='lineTo')add(...a);
          if(k==='rect'){const [x,y,w,h]=a;current=[];subpaths.push(current);for(const p of [[x,y],[x+w,y],[x+w,y+h],[x,y+h]])add(...p);}
          if(k==='arcTo'){if(a[4]!==0)curved=true;add(a[0],a[1]);}
          if(['ellipse','arc','bezierCurveTo','quadraticCurveTo','roundRect'].includes(k)){
            curved=true; // Preserve every argument and transform for exact paint parity.
            const args=k==='ellipse'?[...a.slice(0,7),!!a[7]]:k==='arc'?[...a.slice(0,5),!!a[5]]:a;
            if(!current){current=[];subpaths.push(current);}current.push([String(k),...args,...matrix]);
          }
          if(k==='fill'||k==='stroke')paint(k);
          if(k==='clip')clips.push({path:plain(subpaths),curved});
          if(k==='fillRect'||k==='strokeRect'){
            const old=[subpaths,current,curved],[x,y,w,h]=a;subpaths=[[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(p=>point(...p))];curved=false;paint(k==='fillRect'?'fill':'stroke');[subpaths,current,curved]=old;
          }
        }
        const result=f(...a);
        if(String(k).startsWith('create')&&String(k).endsWith('Gradient')){
          const d={kind:k,args:a,matrix:matrix.slice(),stops:[]},stop=result.addColorStop;
          gradients.set(result,d);result.addColorStop=(n,color)=>{assert.ok(Number.isFinite(n));d.stops.push([n,color]);stop(n,color);};
        }
        return result;
      };
    },
    set(o,k,v){if(typeof v==='number')assert.ok(Number.isFinite(v),'nonfinite canvas state '+String(k));o[k]=v;return true;}
  });
  return {ctx,finish(){assert.equal(stack.length,0,'unbalanced saves');near(raw.ctx.globalAlpha,1);eq(matrix,[1,0,0,1,0,0],'leaked transform');return {...raw.finish(),paints,texts};}};
}
function inside(poly,x,y){
  let odd=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[j],b=poly[i];
    const cross=(x-a[0])*(b[1]-a[1])-(y-a[1])*(b[0]-a[0]);
    if(Math.abs(cross)<1e-6&&x>=Math.min(a[0],b[0])-1e-7&&x<=Math.max(a[0],b[0])+1e-7&&y>=Math.min(a[1],b[1])-1e-7&&y<=Math.max(a[1],b[1])+1e-7)return true;
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])odd=!odd;
  }return odd;
}
const opaque=s=>typeof s==='string'?/^#[0-9a-f]{6}$/i.test(s):s?.stops.length>0&&s.stops.every(p=>opaque(p[1]));
function covers(p,x,y){return p.kind==='fill'&&p.alpha===1&&!p.curved&&opaque(p.style)&&p.composite==='source-over'&&p.path.some(q=>inside(q,x,y))&&p.clips.every(c=>!c.curved&&c.path.some(q=>inside(q,x,y)));}
function edges(v){assert.ok(v.ox<=1e-7&&v.oy<=1e-7&&v.ox+1280*v.s>=1280-1e-7&&v.oy+720*v.s>=720-1e-7,'camera shows an edge');}
const draw=(piece,o={},V=I,geometry=false)=>{const c=canvas(geometry);piece.draw(c.ctx,V,{p:1,labels:false,...o});return c.finish();};
try{
  const {c,run}=runtime(),EX=c.EXPLAIN;
  const names=Object.keys(EX.pieces).filter(n=>/^place[A-Z]/.test(n));
  const placeFiles=fs.readdirSync(path.join(ROOT,'explain/pieces/places')).filter(f=>f.endsWith('.js')&&!f.startsWith('_')).map(f=>'explain/pieces/places/'+f);
  const manifestPlaces=T.files.filter(f=>/^explain\/pieces\/places\/(?!_)/.test(f));
  eq([...manifestPlaces].sort(),[...placeFiles].sort(),'every place file must be in the manifest');
  assert.equal(names.length,placeFiles.length,'one registered place per file');
  report.registeredPlaces=names;report.failures=[];
  const originals=new Set(['placeScrapyard','placeStreet','placeKitchen','placeClassroom','placeGym','placeStage','placeOffice','placeLab','placeLivingroom','placeWarehouse']);
  const isolated=runtime(true),saved=snapshot(isolated.c),ex=isolated.c.EXPLAIN;
  const exKeys=Reflect.ownKeys(ex),pieceKeys=Reflect.ownKeys(ex.pieces);
  for(const file of manifestPlaces)isolated.run(file);
  for(const {object,keys,descriptors} of saved){
    for(const k of keys)assert.deepEqual(Object.getOwnPropertyDescriptor(object,k),descriptors[k],'registration changed existing '+String(k));
    eq(Reflect.ownKeys(object),object===ex?[...exKeys,...names]:object===ex.pieces?[...pieceKeys,...names]:keys,'registration added unexpected property');
  }
  for(const name of names){assert.equal(ex[name],ex.pieces[name]);eq(ex[name].meta,EX[name].meta);}
  line('PASS isolation: all place files add only their registrations; existing globals and property descriptors unchanged');
  const entries=names.map(name=>[name,null,[]]);
  const checks=report.checks;
  Object.assign(checks,{draws:0,repeatTraces:0,layerPairs:0,coveragePoints:0,markVariants:0,movers:0,cameras:0,parts:0,sceneFrames:0,textPaints:0});
  let state=581;
  const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  const ts=[-10,-2,0,.2,1.25,3,8,19,...Array.from({length:5},()=>random()*50-25)];
  for(const [name,,own] of entries){
    try {
    const piece=EX[name];assert.equal(piece,EX.pieces[name]);
    eq(piece.meta.floor,{x:0,y:430,w:1280,h:290});eq(piece.meta.design,{width:1280,height:720});
    for(const part of ['far','wall','floor','air'])assert.ok(piece.meta.parts.includes(part));
    assert.ok(piece.meta.front.length>0);
    const row={name,parts:plain(piece.meta.parts),front:plain(piece.meta.front),marks:plain(piece.marks(I)),paints:{}};
    report.places.push(row);
    // Cartesian coverage of build, mood and layer. Query in forward then reverse
    // order; seeded random time samples are part of each sequence.
    for(const p of [0,.25,.5,.75,1])for(const time of times)for(const layer of ['back','front','all']){
      const expected=ts.map(t=>{checks.draws++;return draw(piece,{p,time,layer,t}).sha256;});
      for(let i=ts.length-1;i>=0;i--){assert.equal(draw(piece,{p,time,layer,t:ts[i]}).sha256,expected[i],name+' deterministic time');checks.repeatTraces++;}
      for(const i of ts.map((_,i)=>i).sort((a,b)=>(a*7%17)-(b*7%17))){assert.equal(draw(piece,{p,time,layer,t:ts[i]}).sha256,expected[i],name+' shuffled time');checks.repeatTraces++;}
    }
    for(const V of [I,{ox:35,oy:-24,s:.63},{ox:-80,oy:14,s:1.8}])for(const time of times)for(const p of [0,.5,1]){
      const o={p,time,t:-2.13,seed:17},all=draw(piece,{...o,layer:'all'},V,true),split=canvas(true);
      piece.draw(split.ctx,V,{...o,layer:'back'});piece.draw(split.ctx,V,{...o,layer:'front'});
      eq(all.paints,split.finish().paints,name+' all = back + front');checks.layerPairs++;
    }
    for(const time of times){
      const back=draw(piece,{time,layer:'back'},I,true),front=draw(piece,{time,layer:'front'},I,true);
      assert.ok(front.paints.some(p=>p.alpha>0),'empty foreground');row.paints[time]={back:back.paints.length,front:front.paints.length};
      for(let y=0;y<=720;y+=12)for(let x=0;x<=1280;x+=16){assert.ok(back.paints.some(p=>covers(p,x,y)),`${name} ${time} coverage ${x},${y}`);checks.coveragePoints++;}
    }
    assert.notEqual(draw(piece,{t:0}).sha256,draw(piece,{t:2.7}).sha256,'ambient must move');
    assert.equal(draw(piece,{labels:false}).sha256,draw(piece,{labels:true}).sha256,'labels must paint no text');
    const marks=piece.marks(I),standard={center:[640,610],left:[300,590],right:[980,590],back:[640,475]};
    eq(Object.keys(marks),piece.meta.marks);
    for(const key of [...Object.keys(standard),...own,'entrance'])assert.ok(marks[key],name+' mark '+key);
    for(const [key,xy] of Object.entries(standard))eq([marks[key].x,marks[key].y],xy);
    for(const V of [I,{ox:32,oy:57,s:.63},{ox:-11,oy:9,s:1.8}]){
      const baseline=piece.marks(V),floor=piece.floor(V);
      for(const t of ts)for(const time of times)for(const seed of [-17,42,711]){
        eq(piece.marks(V,{t,time,seed,p:random(),layout:{floor:false,wall:false,[piece.meta.parts[3]]:false}}),baseline,'marks moved');checks.markVariants++;
      }
      for(const [key,m] of Object.entries(baseline)){
        const x=(m.x-V.ox)/V.s,y=(m.y-V.oy)/V.s;
        assert.ok(x>=0&&x<=1280&&y>=430&&y<=720);near(m.height,(180+.38*(y-430))*V.s);near(m.depth,(720-y)*V.s);
        const point=[m.x,m.y],metric=floor.toFloor(point);eq(floor.fromFloor(metric).map(n=>Math.round(n*1e6)),point.map(n=>Math.round(n*1e6)));near(floor.height(metric[1]),m.height);
        const cv=canvas(),a=EX.mover.draw(cv.ctx,V,{place:{piece:name},at:{mark:key},move:'idle',view:'front',cast:'student',t:0,seed:42,labels:false});cv.finish();
        near(a.floor.point[0],m.x);near(a.floor.point[1],m.y);near(a.floor.height,m.height);
        // The mark is the standing origin, not both separate foot positions.
        // Check both actual soles against their projected ground plane and the
        // ground origin against the mark; ankles alone are not a contact proof.
        const origin=a.project([a.rig.pose.root.x,0,a.rig.pose.root.z]);near(origin[0],m.x);near(origin[1],m.y);
        for(const side of ['L','R']){
          const leg=a.rig['leg'+side];near(leg.ball[1],0,1e-5);near(leg.heel[1],0,1e-5);
          const ground=a.project([leg.ball[0],0,leg.ball[2]]);near(a.feet[side][0],ground[0],.01);near(a.feet[side][1],ground[1],.01);
        }
        checks.movers++;
      }
    }
    for(const key of Object.keys(marks))for(const time of times){
      const camera=EX.camera.make({place:{piece:name,o:{time}},shots:[{at:0,frame:{mark:key,zoom:2,pad:0}}]});
      for(const layer of ['back','action','front']){const v=camera.view(I,1,layer);near(v.s,2);edges(v);const m=piece.marks(v)[key];assert.ok(m.x>=0&&m.x<=1280&&m.y>=0&&m.y<=720,'mark outside camera frame');checks.cameras++;}
    }
    const list=EX.parts.list(name,I,{p:1}),ids=list.map(r=>r.id);row.nestedParts=ids;
    for(const id of piece.meta.parts){
      assert.ok(ids.includes(id));
      const solo=draw(piece,{only:[id]},I,true);assert.ok(solo.paints.some(p=>p.alpha>0));
      eq(draw(piece,{layout:{[id]:false}},I,true).paints,draw(piece,{except:[id]},I,true).paints,'layout/except paint parity');
      draw(piece,{colors:{[id]:'#c389d9'},parts:{[id]:{dx:7,dy:-3,scale:.9,rotate:.04}}});
      checks.parts++;
    }
    for(const time of times){assert.ok(draw(piece,{p:0,time},I,true).paints.every(p=>p.alpha===0),'visible at zero build');assert.ok(draw(piece,{alpha:0,time},I,true).paints.every(p=>p.alpha===0),'visible at zero alpha');}
    let diagnostics;EX.parts.capture(ctx=>{piece.draw(ctx,I,{p:1});diagnostics=EX.parts.diagnostics(ctx);});eq(diagnostics,{unownedPaints:0,openParts:0,unresolvedParents:[]},'parts ownership');
    assert.equal(new Set(ids).size,ids.length,'duplicate part IDs');
    for(const id of piece.meta.parts){for(const control of [{layout:{[id]:false}},{parts:{[id]:{hide:true}}},{except:[id]}])assert.ok(draw(piece,{only:[id],...control},I,true).paints.every(p=>p.alpha===0),'hidden part paints');draw(piece,{p:0,only:[id],parts:{[id]:{p:1,dx:7,dy:4,scale:.95,rotate:.01}}});}
    line(`PASS ${name}: ${piece.meta.parts.length} top-level parts; ${Object.keys(marks).length} floor marks; ${row.paints.day.back} back / ${row.paints.day.front} front paints`);
    }catch(error){report.failures.push({name,original:originals.has(name),error:error.stack});line(`FAIL ${name}${originals.has(name)?' (original, unchanged)':''}: ${error.message}`);}
  }

  const catalogue=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/places/showcase.json'),'utf8'));
  eq([...new Set(catalogue.map(r=>r.piece))].sort(),names.slice().sort(),'showcase must cover all registrations');
  run('scenes/_assets-places.js');const scene=c.SCENE;
  assert.equal(scene.fps,24);assert.equal(scene.duration,catalogue.length/24);
  for(const [i,row] of catalogue.entries()){
    assert.equal(row.frame,i);assert.equal(row.time,i%2?'night':'day');
    const cv=canvas();scene.draw(cv.ctx,i/24,i);cv.finish();checks.sceneFrames++;
  }
  for(const name of names)eq(catalogue.filter(r=>r.piece===name).map(r=>r.time),['day','night']);
  line('PASS showcase: '+checks.sceneFrames+' frames; every registered place has day/night pairs; no text');
  for(const [file,sha] of Object.entries(report.sources))assert.equal(hash(fs.readFileSync(path.join(ROOT,file))),sha,'source changed during check: '+file);
  line('PASS totals: '+JSON.stringify(checks));
  report.status=report.failures.length?'FAIL':'PASS';
  line(report.status+': '+names.length+' registered places; '+report.failures.length+' failures; '+report.failures.filter(f=>f.original).length+' original-place failures');
  if(report.failures.length)process.exitCode=1;else line('ALL PLACES CHECKS PASS');
}catch(error){report.status='FAIL';report.error=error.stack;console.error(error.stack);process.exitCode=1;}
finally{fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n',{flag:'wx'});console.log('receipt: '+path.relative(ROOT,out).replaceAll('\\','/'));}
