/* EXPLAIN.research2ReadingPasses.draw(ctx,V,{p,t,labels,highlight,alpha,
   pass:2,parts,only,except}). pass: 1 orient, 2 inspect, 3 interrogate.
   Links to EXPLAIN.paperAnatomy through matching section IDs/exported mapping;
   draws its own readable section map, does not call or alter that older piece.
   Parts: pass-1..3, paper/{abstract,introduction,methods,results,discussion,
   references}, reading-question. Equal rows are a schematic, not word counts. */
(function(){
  'use strict';const H=EXPLAIN.research2Kit,C=FLAT.C;
  const sections=['abstract','introduction','methods','results','discussion','references'];
  const mapping={1:['abstract','introduction','discussion'],2:['methods','results'],3:sections.slice()};
  H.register('research2ReadingPasses',(ctx,S)=>{
    S=H.mechanism(S);
    const pass=H.int(S.pass,2,1,3),focus=mapping[pass];
    // Run the authored pass through its section map. Each visited section
    // becomes evidence for the question; the other passes remain visible.
    const visits=focus.map((id,i)=>({id,y:197+sections.indexOf(id)*65,
      start:1.4+i*9/focus.length,end:1.4+(i+1)*9/focus.length-1}));
    S.arrivals=Object.fromEntries(visits.map(v=>[v.id,v.end]));
    S.ink={'reading-question':13.7};
    H.title(ctx,S,'Read a paper in passes','A flexible reading strategy; revisit earlier sections');
    [['1  Orient','Question + main claim'],['2  Inspect','Methods + evidence'],['3  Interrogate','Assumptions + limits']].forEach((v,i)=>
      H.card(ctx,S,'pass-'+(i+1),52,164+i*128,500,108,v.join('\n'),{fill:pass===i+1?C.tealDk:C.indigo,i,n:5,stroke:pass===i+1?C.amber:undefined}));
    H.group(ctx,'paper','group',()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>H.box(ctx,622,152,606,422,C.ink,hot?H.accent(S,hot):undefined),0,5,'paper');
      sections.forEach((id,i)=>H.card(ctx,S,id,650,170+i*65,550,54,id[0].toUpperCase()+id.slice(1),{
        i:1,n:5,fill:focus.includes(id)?C.tealDk:C.indigo,stroke:focus.includes(id)?C.amber:undefined}));
    });
    H.annotation(ctx,S,'reading-question',pass===1?'What is being claimed?':pass===2?'Does the evidence support the claim?':'What would change your conclusion?',52,613,{color:C.tealLt,i:4,n:5});
    H.note(ctx,S,'Linked to the paper-anatomy section map.\nSimplified IMRaD layout; reading order and formats vary.');
    visits.forEach((v,i)=>{
      const previous=visits[i-1];
      (S.clock>=(v.start)&&S.clock<(v.end)&&H.paint(ctx,S,'section-carrier-'+i,'mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:v.start,end:v.end,path:previous?[[650,previous.y],[600,previous.y],[600,v.y],[650,v.y]]:
          [[552,218+(pass-1)*128],[600,218+(pass-1)*128],[600,v.y],[650,v.y]]})));
    });
    const last=visits[visits.length-1];
    if(S.labels)(S.clock>=(10.7)&&S.clock<(13.7)&&H.paint(ctx,S,'question-carrier','mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:10.7,end:13.7,path:[[650,last.y],[600,last.y],[600,584],[420,584]]})));
    if(S.labels)H.paint(ctx,S,'question-arrival','mark',()=>EXPLAIN.motion.arrival(ctx,FLAT.seg(S.clock,13.7,(13.7)+.3),[52,578,820,49]));
  },{sections:sections.slice(),sectionMap:()=>JSON.parse(JSON.stringify(mapping)),relatedPiece:'paperAnatomy'});
})();
