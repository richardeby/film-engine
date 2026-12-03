/* EXPLAIN.intelACH.draw(ctx,V,{p,t,labels,highlight,hypotheses,evidence,matrix,title})
   Up to 3 hypotheses (strings or line arrays), 4 evidence rows, matrix[row][col]
   in C/I/N/?; invalid or missing cells show ?. highlight 'row:col' or arrays of those.
   No automated score or winning hypothesis. Symbols remain when labels=false. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  const hypotheses=[['Planned','repair'],['Severe','weather'],['No','staff']];
  const evidence=[['Repair notice'],['Clear weather'],['Staff present'],['Locked doors']];
  const matrix=[['C','N','N'],['N','I','N'],['N','N','I'],['C','C','C']];
  H.register('intelACH',(ctx,o)=>{
    const hs=Array.isArray(o.hypotheses)&&o.hypotheses.length?o.hypotheses.slice(0,3):hypotheses;
    const es=Array.isArray(o.evidence)&&o.evidence.length?o.evidence.slice(0,4):evidence;
    const m=Array.isArray(o.matrix)?o.matrix:matrix;
    H.heading(ctx,o,'Analysis of Competing Hypotheses','Fictional question: why is the museum closed today?');
    {
      H.text(ctx,'Evidence',70,226,o.p,{color:C.tealLt});
      hs.forEach((s,i)=>window.EXPLAIN.parts.part(ctx,String('hypothesis-'+(typeof col==='number'?col+1:i+1)),'group',()=> (H.lines(ctx,s,555+i*270,183,o.p,{align:'center',color:C.tealLt}))));
    }
    es.forEach((e,r)=>window.EXPLAIN.parts.part(ctx,String('evidence-'+(r+1)),'group',()=> (H.item(ctx,640,290+r*78,window.EXPLAIN.parts.progress(H.part(o,r,es.length)),()=>{
      H.box(ctx,-592,-34,1184,70,C.ink);
      H.lines(ctx,e,-570,13,1);
      hs.forEach((_,col)=>{ return window.EXPLAIN.parts.part(ctx,String('hypothesis-'+(typeof col==='number'?col+1:i+1)),'group',()=>{
        const value=Array.isArray(m[r])&&['C','I','N','?'].includes(m[r][col])?m[r][col]:'?';
        const x=-85+col*270,active=H.on(o,r+':'+col);
        H.box(ctx,x-60,-29,120,58,active?C.tealDk:C.navy,value==='I'?C.coral:undefined);
        H.text(ctx,value,x,14,1,{align:'center',size:42,color:value==='I'?C.coral:C.text});
      }); });
    }))));
    if(o.labels)H.text(ctx,'C consistent • I inconsistent • N not diagnostic • ? unknown',62,611,o.p,{color:C.textDim});
    H.note(ctx,o,'Seek disconfirming evidence; consistency alone is not proof.');
  },{hypotheses,evidence,matrix});
})();
