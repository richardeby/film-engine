/* EXPLAIN.musicCadences.draw(ctx,V,{p,t,alpha,labels,highlight,
   kind:'authentic'|'plagal'|'half'|'deceptive',u:0..1}). All examples in C major.
   u defaults to clamp(t/2); it transfers emphasis from source to destination,
   without moving chord tones into false voice-leading paths. model(kind)
   returns the Roman numerals, chord names, notes and functional labels.
   Parts: title, source|destination/{surface,numeral,chord,tone-1..3,function},
   progression/{arrow,label}, note. No claim of perfect authentic cadence,
   prescribed voicing, actual sound, or cadence without phrase context. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  const chords={I:{roman:'I',name:'C major',notes:['C','E','G'],function:'tonic'},V:{roman:'V',name:'G major',notes:['G','B','D'],function:'dominant'},IV:{roman:'IV',name:'F major',notes:['F','A','C'],function:'subdominant'},vi:{roman:'vi',name:'A minor',notes:['A','C','E'],function:'submediant'}};
  const kinds={authentic:['Authentic','V','I'],plagal:['Plagal','IV','I'],half:['Half','I','V'],deceptive:['Deceptive','V','vi']};
  function model(kind='authentic'){if(!Object.hasOwn(kinds,kind))return {error:'kind: authentic, plagal, half, or deceptive.'};const [name,a,b]=kinds[kind];return {kind,name,source:{...chords[a],notes:[...chords[a].notes]},destination:{...chords[b],notes:[...chords[b].notes]}};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const m=model(o.kind===undefined?'authentic':o.kind);if(m.error)return H.error(ctx,o,m.error);
    const u=H.clamp(o.u,H.clamp(H.time(o)/2));
    H.title(ctx,o,m.name+' cadence: '+m.source.roman+' → '+m.destination.roman,'C major • a chord-function sketch at a phrase ending.');
    [['source',m.source,80,1-u],['destination',m.destination,750,u]].forEach(([id,ch,x,emphasis])=>H.part(ctx,o,id,'card',(p,hot)=>{
      H.part(ctx,o,'surface','region',(q,h)=>H.box(ctx,x,185,450,405,H.color(F.mixHex(C.indigo,C.tealDk,.25+.6*emphasis),Math.max(hot,h)),q));
      H.text(ctx,o,'numeral',ch.roman,x+225,270,{size:64,align:'center',color:C.amber});
      H.text(ctx,o,'chord',ch.name,x+225,333,{size:40,align:'center'});
      ch.notes.forEach((note,i)=>H.part(ctx,o,'tone-'+(i+1),'node',(q,h)=>{
        const nx=x+100+125*i;H.part(ctx,o,'surface','region',(r,k)=>H.dot(ctx,nx,418,39,H.color(C.blue,Math.max(h,k)),r));
        H.text(ctx,o,'name',note,nx,433,{align:'center',size:42});
      }));
      H.text(ctx,o,'function',ch.function,x+225,536,{align:'center',color:C.tealLt});
    }));
    H.part(ctx,o,'progression','edge',()=>{
      H.part(ctx,o,'arrow','edge',(p,hot)=>H.arrow(ctx,[560,390],[715,390],H.color(C.amber,hot),p));
      H.text(ctx,o,'label',m.source.roman+' → '+m.destination.roman,640,642,{align:'center',color:C.amber});
    });
    H.note(ctx,o,'Voicing and melody unspecified • no audio is generated.');
  });}
  K.register('musicCadences',{draw,model,kinds:Object.keys(kinds)});
})();
