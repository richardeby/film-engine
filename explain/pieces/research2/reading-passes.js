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
    const pass=H.int(S.pass,2,1,3),focus=mapping[pass];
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
  },{sections:sections.slice(),sectionMap:()=>JSON.parse(JSON.stringify(mapping)),relatedPiece:'paperAnatomy'});
})();
