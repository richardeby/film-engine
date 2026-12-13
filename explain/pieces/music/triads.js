/* EXPLAIN.musicTriads.draw(ctx,V,{p,t,alpha,labels,highlight,quality:'all'}).
   quality: all|major|minor|diminished|augmented. All four root-position C triads
   remain visible; quality selects emphasis. t pulses selected chord surface.
   model() returns notes, semitone offsets and consecutive thirds for each chord.
   Parts: title, major|minor|diminished|augmented with surface, quality,
   root|third|fifth/{tone,name}, lower-third, upper-third, formula; note.
   Vertical spacing is schematic; numbers give the actual semitone distances. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  const model=()=>[
    {id:'major',name:'Major',notes:['C','E','G'],offsets:[0,4,7],thirds:[4,3]},
    {id:'minor',name:'Minor',notes:['C','Eb','G'],offsets:[0,3,7],thirds:[3,4]},
    {id:'diminished',name:'Diminished',notes:['C','Eb','Gb'],offsets:[0,3,6],thirds:[3,3]},
    {id:'augmented',name:'Augmented',notes:['C','E','G#'],offsets:[0,4,8],thirds:[4,4]}
  ];
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const rows=model(),quality=o.quality===undefined?'all':o.quality;
    if(quality!=='all'&&!rows.some(r=>r.id===quality))return H.error(ctx,o,'quality: all, major, minor, diminished, or augmented.');
    H.title(ctx,o,'Four kinds of triad','Three notes in thirds • numbers count semitones.');
    rows.forEach((m,i)=>H.part(ctx,o,m.id,'card',(p,hot)=>{
      const x=50+300*i,selected=quality===m.id;
      H.part(ctx,o,'surface','region',(q,h)=>H.box(ctx,x,170,280,449,H.color(selected?F.mixHex(C.indigo,C.tealDk,.5+.1*H.pulse(o)):C.indigo,Math.max(h,hot)),q));
      H.text(ctx,o,'quality',m.name,x+140,220,{align:'center'});
      m.notes.forEach((note,j)=>H.part(ctx,o,['root','third','fifth'][j],'node',(q,h)=>{
        const y=500-j*100;H.part(ctx,o,'tone','region',(r,k)=>H.dot(ctx,x+100,y,31,H.color(j===0?C.teal:C.blue,Math.max(h,k)),r));
        H.text(ctx,o,'name',H.display(note),x+100,y+13,{align:'center',size:38});
      }));
      m.thirds.forEach((n,j)=>H.part(ctx,o,j===0?'lower-third':'upper-third','edge',(q,h)=>{
        const a=500-j*100,b=a-100;
        H.line(ctx,[[x+163,a-8],[x+183,a-8],[x+183,b+8],[x+163,b+8]],H.color(C.amber,h),3,q);
        H.text(ctx,o,'count',n,x+222,(a+b)/2+12,{align:'center',color:C.amber});
      }));
      H.text(ctx,o,'formula',m.thirds.join(' + '),x+140,582,{align:'center',size:40,color:C.amber});
    }));
    H.note(ctx,o,'C roots at the bottom • schematic spacing, not a staff.');
  });}
  K.register('musicTriads',{draw,model});
})();
