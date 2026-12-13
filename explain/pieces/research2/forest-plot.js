/* EXPLAIN.research2ForestPlot.draw(ctx,V,{p,t,labels,highlight,alpha,studies,
   parts,only,except}). Default four invented independent normal estimates on a
   difference scale, null=0. studies: 2..5 {id,label,effect,se}, unique short IDs;
   finite effect [-100,100], SE [0.001,100]. No silent filtering or truncation.
   .summarize(studies) -> {ok,rows,pooled,...}; .example() returns a fresh list.
   Common-effect inverse-variance pooling; 95% normal CIs. Square AREA encodes
   weight, diamond ends pooled CI. Not random effects or a clinical conclusion.
   Parts: study-<id>/{label,interval,estimate,weight}, pooled/{diamond,label},
   axis/tick-*, null-line, headings, legend, note. Counts/CI positions never wobble. */
(function(){
  'use strict';const H=EXPLAIN.research2Kit,C=FLAT.C,Z=1.959963984540054;
  const example=()=>[
    {id:'a',label:'Study A',effect:.2,se:.15},{id:'b',label:'Study B',effect:.5,se:.2},
    {id:'c',label:'Study C',effect:-.1,se:.25},{id:'d',label:'Study D',effect:.35,se:.1}
  ];
  function summarize(input){
    const rows=input===undefined?example():input;
    if(!Array.isArray(rows)||rows.length<2||rows.length>5)return {ok:false,error:'Supply 2 to 5 independent estimates.'};
    const ids=new Set();
    for(const r of rows){
      if(!r||typeof r.id!=='string'||!/^[-a-z0-9]+$/i.test(r.id)||ids.has(r.id)||typeof r.label!=='string'||!r.label.length||r.label.length>14||!Number.isFinite(r.effect)||Math.abs(r.effect)>100||!Number.isFinite(r.se)||r.se<.001||r.se>100)return {ok:false,error:'Check IDs, labels, effects and SEs.'};
      ids.add(r.id);
    }
    const total=rows.reduce((s,r)=>s+1/(r.se*r.se),0),mean=rows.reduce((s,r)=>s+r.effect/(r.se*r.se),0)/total,se=1/Math.sqrt(total);
    const out=rows.map(r=>({...r,weight:1/(r.se*r.se)/total,lo:r.effect-Z*r.se,hi:r.effect+Z*r.se}));
    const pooled={effect:mean,se,lo:mean-Z*se,hi:mean+Z*se};
    // Symmetric domain includes all CIs and null, with a readable rounded limit.
    const extent=Math.max(.01,...out.flatMap(r=>[Math.abs(r.lo),Math.abs(r.hi)]),Math.abs(pooled.lo),Math.abs(pooled.hi))*1.08;
    const power=10**Math.floor(Math.log10(extent)),limit=Math.ceil(extent/power*2)/2*power;
    return {ok:true,rows:out,pooled,totalWeight:total,limit};
  }
  H.register('research2ForestPlot',(ctx,S)=>{
    S=H.mechanism(S);
    const m=summarize(S.studies);
    H.title(ctx,S,'A meta-analysis forest plot','Invented data; common-effect, inverse-variance model');
    if(!m.ok){(S.labels !== false && H.card(ctx,S,'invalid-data',52,245,1176,170,'Check study data\n'+m.error,{fill:C.indigo}));H.note(ctx,S,'No estimates are drawn for invalid input.');return;}
    const x=v=>780+v/m.limit*275,maxWeight=Math.max(...m.rows.map(r=>r.weight)),fmt=v=>String(+v.toFixed(3));
    // The complete plot is the quiet reference. Feed its studies into the
    // pooled calculation one at a time; only arrival can change that result.
    const beats=m.rows.map((r,i)=>({start:1.2+i*12.4/m.rows.length,
      end:1.2+(i+1)*12.4/m.rows.length-1}));
    const partial=n=>{
      if(!n)return m.pooled;
      const rows=m.rows.slice(0,n),total=rows.reduce((v,r)=>v+1/r.se**2,0);
      const effect=rows.reduce((v,r)=>v+r.effect/r.se**2,0)/total,se=1/Math.sqrt(total);
      return {effect,lo:effect-Z*se,hi:effect+Z*se};
    };
    let pooled=m.pooled,weight=0;
    beats.forEach((b,i)=>{
      const u=FLAT.smooth(FLAT.seg(S.clock,b.end+.3,b.end+1));
      if(S.clock>=b.end){const a=partial(i),z=partial(i+1);
        pooled=Object.fromEntries(['effect','lo','hi'].map(k=>[k,FLAT.lerp(a[k],z[k],u)]));}
      weight+=m.rows[i].weight*u;
    });
    const finished=S.clock>=beats[beats.length-1].end+1;
    if(finished){pooled=m.pooled;weight=1;}
    const resultColor=S.clock>=beats[0].end+1?C.tealLt:FLAT.mixHex(C.ink,C.tealLt,
      .3+.7*FLAT.smooth(FLAT.seg(S.clock,beats[0].end+.3,beats[0].end+1)));
    H.group(ctx,'headings','group',()=>{
      H.text(ctx,S,'study','Study',52,169);H.text(ctx,S,'estimate','Effect and 95% CI',780,169,{align:'center'});H.text(ctx,S,'weight','Weight',1228,169,{align:'right'});
    });
    H.paint(ctx,S,'null-line','axis',(q,hot)=>H.line(ctx,[[x(0),187],[x(0),512]],hot?H.accent(S,hot,C.amber):C.amber,2.5,[7,7]),0,7,'null-line');
    m.rows.forEach((r,i)=>H.group(ctx,'study-'+r.id,'row',()=>{
      const y=221+i*(221/Math.max(3,m.rows.length-1)),size=30*Math.sqrt(r.weight/maxWeight);
      H.text(ctx,S,'label',r.label,52,y+12,{i:i+1,n:7,key:'study-'+r.id});
      H.paint(ctx,S,'interval','mark',(q,hot)=>{
        const color=hot?H.accent(S,hot):C.blueLt;H.line(ctx,[[x(r.lo),y],[x(r.hi),y]],color,3);
        for(const end of [r.lo,r.hi])H.line(ctx,[[x(end),y-8],[x(end),y+8]],color,3);
      },i+1,7,'study-'+r.id);
      H.paint(ctx,S,'estimate','mark',(q,hot)=>{ctx.fillStyle=hot?H.accent(S,hot,C.tealLt):C.tealLt;ctx.fillRect(x(r.effect)-size/2,y-size/2,size,size);},i+1,7,'study-'+r.id);
      H.text(ctx,S,'weight',(r.weight*100).toFixed(1)+'%',1228,y+12,{align:'right',i:i+1,n:7,key:'study-'+r.id});
    }));
    H.group(ctx,'pooled','row',()=>{
      H.text(ctx,S,'label','Pooled',52,509,{i:6,n:7,key:'pooled'});
      H.paint(ctx,S,'diamond','mark',(q,hot)=>{
        const pts=[[x(pooled.lo),497],[x(pooled.effect),482],[x(pooled.hi),497],[x(pooled.effect),512]];
        EXPLAIN.parts.outline(ctx,pts);ctx.beginPath();FLAT.line(ctx,pts);ctx.closePath();ctx.fillStyle=hot?H.accent(S,hot,C.tealLt):resultColor;ctx.fill();
      },6,7,'pooled');
      H.text(ctx,S,'weight',Math.round(weight*100)+'%',1228,509,{align:'right',i:6,n:7,key:'pooled'});
    });
    H.group(ctx,'axis','axis',()=>{
      H.paint(ctx,S,'baseline','axis',(q,hot)=>H.line(ctx,[[505,545],[1055,545]],hot?H.accent(S,hot):C.blueLt,2));
      [-1,0,1].forEach((v,i)=>H.group(ctx,'tick-'+i,'axis',()=>{
        H.paint(ctx,S,'mark','mark',(q,hot)=>H.line(ctx,[[x(v*m.limit),540],[x(v*m.limit),552]],hot?H.accent(S,hot):C.blueLt,2));
        H.text(ctx,S,'value',fmt(v*m.limit),x(v*m.limit),590,{align:'center'});
      }));
    });
    H.text(ctx,S,'legend','Difference scale\n0 = no difference',52,564,{color:C.textDim});
    H.note(ctx,S,'Square area = weight; diamond width = pooled 95% CI.\nAssumes a common effect; pooling does not remove bias.');
    m.rows.forEach((r,i)=>{
      const y=221+i*(221/Math.max(3,m.rows.length-1)),b=beats[i];
      (S.clock>=(b.start)&&S.clock<(b.end)&&H.paint(ctx,S,'weight-carrier-'+r.id,'mark',()=>EXPLAIN.motion.mover(ctx,S.clock,{start:b.start,end:b.end,path:[[x(r.effect),y],[470,y],[470,497],[x(partial(i).effect),497]],label:(r.weight*100).toFixed(1)+'%'})));
      H.paint(ctx,S,'pooled-arrival-'+r.id,'mark',()=>EXPLAIN.motion.arrival(ctx,FLAT.seg(S.clock,b.end,(b.end)+.3),[490,474,570,46]));
    });
  },{example,summarize,critical:Z});
})();
