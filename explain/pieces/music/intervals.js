/* EXPLAIN.musicIntervals.draw(ctx,V,{p,t,alpha,labels,highlight,interval:'M3'}).
   Ascending simple intervals from C4. P1,m2,M2,m3,M3,P4,A4,d5,P5,m6,M6,m7,M7,P8.
   model(code) returns name, semitones, target, letterCount and letterNames.
   t pulses the target; the ladder measures semitones, not staff positions.
   Parts: title, ladder/step-0..12, root-note, target-note, distance, spelling, note. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  const data={P1:['Perfect unison',0,'C4',1],m2:['Minor second',1,'Db4',2],M2:['Major second',2,'D4',2],m3:['Minor third',3,'Eb4',3],M3:['Major third',4,'E4',3],P4:['Perfect fourth',5,'F4',4],A4:['Augmented fourth',6,'F#4',4],d5:['Diminished fifth',6,'Gb4',5],P5:['Perfect fifth',7,'G4',5],m6:['Minor sixth',8,'Ab4',6],M6:['Major sixth',9,'A4',6],m7:['Minor seventh',10,'Bb4',7],M7:['Major seventh',11,'B4',7],P8:['Perfect octave',12,'C5',8]};
  function model(code='M3'){if(!Object.hasOwn(data,code))return {error:'Choose a supported interval code, e.g. M3, d5, or P8.'};const [name,semitones,target,letterCount]=data[code];return {name,semitones,target,letterCount,letterNames:Array.from({length:letterCount},(_,i)=>'CDEFGAB'[i%7])};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const code=o.interval===undefined?'M3':o.interval,m=model(code);if(m.error)return H.error(ctx,o,m.error);
    H.title(ctx,o,m.name+' above C4','Letter count and semitone distance both matter.');
    [['root-note','C4',220,C.teal],['target-note',H.display(m.target),1060,C.blue]].forEach(([id,n,x,c])=>H.part(ctx,o,id,'node',(p,hot)=>{
      H.part(ctx,o,'surface','region',(q,h)=>H.box(ctx,x-105,200,210,100,H.color(c,Math.max(h,hot)),q));
      H.text(ctx,o,'name',n,x,267,{align:'center',size:46});
    }));
    H.part(ctx,o,'distance','edge',(p,hot)=>{
      H.arrow(ctx,[365,250],[905,250],H.color(C.amber,hot),p);
      H.text(ctx,o,'label',m.semitones+' semitone'+(m.semitones===1?'':'s'),640,215,{align:'center',color:C.amber});
    });
    H.part(ctx,o,'ladder','group',()=>{for(let i=0;i<=12;i++)H.part(ctx,o,'step-'+i,'node',(p,hot)=>{
      const x=100+90*i,selected=i===m.semitones;
      H.part(ctx,o,'tone','region',(q,h)=>H.dot(ctx,x,420,22,H.color(selected?F.mixHex(C.amber,C.amberCore,.15*H.pulse(o)):i<m.semitones?C.teal:C.dusk,Math.max(h,hot)),q));
      H.text(ctx,o,'number',i,x,483,{align:'center',color:selected?C.amber:C.textDim});
    });});
    H.part(ctx,o,'spelling','legend',()=>{
      H.text(ctx,o,'letters',m.letterNames.join('   '),640,560,{align:'center',color:C.tealLt});
      (H.annotationEnabled(o, "count-explanation") ? H.text(ctx,o,'count',m.letterCount+' letter name'+(m.letterCount===1?'':'s')+' counted inclusively',640,617,{align:'center'}) : undefined);
    });
    H.note(ctx,o,'Aug. 4th / dim. 5th: 6 semitones, different spellings.');
  });}
  K.register('musicIntervals',{draw,model,codes:Object.keys(data)});
})();
