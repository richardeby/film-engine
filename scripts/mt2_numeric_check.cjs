/* Audit emitted drawing text, independently of the demo's numeric helpers. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {load}=require('./mt_render.cjs'),{Canvas,resetIds}=require('./offline-svg-canvas.cjs');
const OUT=path.resolve(__dirname,'../../kitredo/mt2');
const {c,run}=load(),original=Canvas.prototype.fillText;
let texts=[];
Canvas.prototype.fillText=function(text,x,y){texts.push({text:String(text),x,y});return original.call(this,text,x,y);};
const dollars=cents=>'$'+(cents/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const compound=[100000];for(let n=1;n<=5;n++)compound.push(Math.round(compound[n-1]*110/100));
const simple=n=>100000+10000*n;
const samples=Array.from({length:12},(_,i)=>Math.round(i*383/11));
const reports={};
function draw(scene,frame){texts=[];resetIds();const canvas=new Canvas();new c.EXPLAIN.Renderer({canvas,scene}).render(frame);return texts.map(v=>v.text);}
run('scenes/_mt-compare.js');const comparison=c.SCENE;
const frames=[];
for(let f=0;f<384;f++){
  const t=f/24,actual=draw(comparison,f);
  const ends=Array.from({length:5},(_,i)=>2+(i+.9)*2.4);
  const year=ends.filter(end=>t>=end).length;
  const flying=year<5&&t>2+(year+.25)*2.4&&t<ends[year];
  const credit=[10000,year<5?compound[year+1]-compound[year]:null];
  const expected=[dollars(100000)+' at 10% yearly',dollars(simple(year)),dollars(compound[year]),'Year '+year];
  if(flying)expected.push('+'+dollars(credit[0]),'+'+dollars(credit[1]));
  if(year===5)expected.push('Extra earned: '+dollars(compound[year]-simple(year)));
  const numeric=actual.filter(v=>/[0-9]/.test(v));
  assert.deepEqual(numeric.slice().sort(),expected.slice().sort(),'Displayed numbers at frame '+f);
  assert.equal(actual.filter(v=>v.startsWith('Year ')).length,1);
  assert.equal(actual.filter(v=>v.startsWith('Extra earned:')).length,year===5?1:0);
  frames.push({frame:f,time:t,year,simple:dollars(simple(year)),compound:dollars(compound[year]),inFlight:flying?credit.map(dollars):[],gap:year===5?dollars(compound[year]-simple(year)):null,actualNumericText:numeric,pass:true});
}
reports.compare={pass:true,checkedFrames:frames.length,method:'Actual fillText calls matched to independent integer-cent ledger and year-end landing times; every digit-bearing label checked, including principal, rate, year, balances, credits and final gap.',formulas:{simple:'100000 + 10000*n cents',compound:'round(previous cents * 110/100), repeated n times',gap:'compound[n] - simple(n)',endTimes:Array.from({length:5},(_,i)=>2+(i+.9)*2.4)},annual:compound.map((v,n)=>({year:n,simple:dollars(simple(n)),compound:dollars(v),compoundCredit:n?dollars(v-compound[n-1]):null,gap:dollars(v-simple(n))})),samples:frames.filter(v=>samples.includes(v.frame)),frames};
run('scenes/_mt-transform.js');const transform=c.SCENE;const tempFrames=[];
for(let f=0;f<384;f++){
  const t=f/24;
  const expected=t<=1?-20:t<2?-20+20*(t-1):t<7?0:t<9?50*(t-7):t<14?100:t<15?100+10*(t-14):110;
  const actual=draw(transform,f).filter(v=>/^-?\d+ °C$/.test(v));
  assert.deepEqual(actual,[Math.round(expected)+' °C'],'Thermometer at frame '+f);
  tempFrames.push({frame:f,time:t,reading:actual[0],pass:true});
}
reports.transform={pass:true,checkedFrames:384,holds:[{seconds:[2,7],temperature:0},{seconds:[9,14],temperature:100}],samples:tempFrames.filter(v=>samples.includes(v.frame))};
run('scenes/_mt-zoom.js');const zoom=c.SCENE,seq='ATGCGTAC',partner={A:'T',T:'A',G:'C',C:'G'},copyChecks=[];
for(let n=1;n<=8;n++){
  // At .875 seconds into a row its new partners have landed, but the next
  // row has not started opening. Camera is stationary for these probes.
  const frame=(4+n-1)*24+21,actual=draw(zoom,frame).filter(v=>/^[ATGC]$/.test(v)),expected=[];
  for(let i=0;i<8;i++){
    expected.push(seq[i]);if(i<n)expected.push(partner[seq[i]]);
    expected.push(partner[seq[i]]);if(i<n)expected.push(seq[i]);
  }
  assert.deepEqual(actual,expected,'DNA complements at frame '+frame);
  copyChecks.push({frame,seconds:frame/24,copiedRows:n,oldNucleotides:16,newNucleotides:n*2,pass:true});
}
reports.zoom={pass:true,sequence:seq,copyChecks,finalOldStrands:2,finalNewStrands:2,note:'Audits actual base letters at each completed copy step. Backbone colours and fork shape are additionally reviewed in the raster strips.'};
fs.writeFileSync(path.join(OUT,'mechanism-audit.json'),JSON.stringify(reports,null,2));
console.log(JSON.stringify({compareFrames:384,temperatureFrames:384,copySteps:8,samples:reports.compare.samples},null,2));
