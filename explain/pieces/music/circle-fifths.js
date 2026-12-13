/* EXPLAIN.musicCircle.draw(ctx,V,{p,t,alpha,labels,highlight,key:'D'}).
   Fifteen conventional major key signatures C,G,D,A,E,B,F#,C#,F,Bb,Eb,Ab,Db,Gb,Cb.
   model(key) returns major, relativeMinor, signed count, altered note names, slot.
   Twelve pitch-class positions; selected enharmonic spelling replaces that slot.
   Signature is a list of affected note names, not staff engraving. t pulses key.
   Parts: title, ring/link-0..11, key-C etc. (key-Fs, key-Db, key-B are fixed slots),
   signature/{surface,major,minor,count,altered-1..7}, direction, note. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  const keys={C:['A',0,0],G:['E',1,1],D:['B',2,2],A:['F#',3,3],E:['C#',4,4],B:['G#',5,5],'F#':['D#',6,6],'C#':['A#',7,7],F:['D',-1,11],Bb:['G',-2,10],Eb:['C',-3,9],Ab:['F',-4,8],Db:['Bb',-5,7],Gb:['Eb',-6,6],Cb:['Ab',-7,5]};
  const ring=['C','G','D','A','E','B','F#','Db','Ab','Eb','Bb','F'];
  function model(key='D'){if(!Object.hasOwn(keys,key))return {error:'Choose a conventional major key, Cb through C#.'};const [relativeMinor,count,slot]=keys[key],order=count>=0?['F#','C#','G#','D#','A#','E#','B#']:['Bb','Eb','Ab','Db','Gb','Cb','Fb'];return {major:key,relativeMinor,count,slot,altered:order.slice(0,Math.abs(count))};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const m=model(o.key===undefined?'D':o.key);if(m.error)return H.error(ctx,o,m.error);
    H.title(ctx,o,'Circle of fifths and key signatures','Major keys outside • selected relative minor at right.');
    const point=(i,r=215)=>[365+r*Math.cos(-Math.PI/2+i*F.TAU/12),390+r*Math.sin(-Math.PI/2+i*F.TAU/12)];
    H.part(ctx,o,'ring','group',()=>{for(let i=0;i<12;i++)H.part(ctx,o,'link-'+i,'edge',(p,hot)=>{
      const pts=Array.from({length:13},(_,j)=>point(i+.22+.56*j/12));H.line(ctx,pts,H.color(C.teal,hot),4,p);
    });});
    ring.forEach((key,i)=>H.part(ctx,o,'key-'+key.replace('#','s'),'node',(p,hot)=>{
      const [x,y]=point(i),selected=i===m.slot,name=selected?m.major:key;
      H.part(ctx,o,'surface','region',(q,h)=>H.dot(ctx,x,y,39,H.color(selected?F.mixHex(C.teal,C.amber,.7+.1*H.pulse(o)):C.tealDk,Math.max(hot,h)),q));
      H.text(ctx,o,'name',H.display(name),x,y+13,{size:38,align:'center'});
    }));
    H.part(ctx,o,'direction','edge',(p,hot)=>{
      H.arrow(ctx,[285,365],[445,365],H.color(C.amber,hot),p);
      H.annotation(ctx,o,'clockwise','Clockwise',365,415,{align:'center'});
      H.annotation(ctx,o,'fifth','up a fifth',365,463,{align:'center',color:C.amber});
    });
    H.part(ctx,o,'signature','card',()=>{
      H.part(ctx,o,'surface','region',(p,hot)=>H.box(ctx,700,180,525,432,H.color(C.indigo,hot),p));
      H.text(ctx,o,'major',H.display(m.major)+' major',742,240,{size:44,color:C.tealLt});
      H.text(ctx,o,'minor',H.display(m.relativeMinor)+' minor (relative)',742,298);
      const n=Math.abs(m.count),label=n===0?'No sharps or flats':n+' '+(m.count>0?'sharp':'flat')+(n===1?'':'s');
      H.text(ctx,o,'count',label,742,375,{color:C.amber});
      m.altered.forEach((note,i)=>H.text(ctx,o,'altered-'+(i+1),H.display(note),765+(i%4)*115,455+Math.floor(i/4)*65,{align:'center',size:42}));
      H.annotation(ctx,o,'scope','Applies in all octaves.',742,577,{size:36,color:C.textDim});
    });
    H.note(ctx,o,'Pitch classes • enharmonic respelling at the join.');
  });}
  K.register('musicCircle',{draw,model,keys:Object.keys(keys)});
})();
