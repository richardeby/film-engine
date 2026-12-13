/* EXPLAIN.research2LiteratureSearch.draw(ctx,V,{p,t,labels,highlight,alpha,
   step:3,parts,only,except}). step integer 0..3: first term, synonyms (OR),
   second concept (AND), search log. p independently builds the selected state.
   Generic Boolean example, no live search/counts or vendor-specific syntax.
   Parts: database-*, query/{concept-sleep,operator-and,concept-memory}, log. */
(function(){
  'use strict';
const H=EXPLAIN.research2Kit,F=FLAT,C=F.C, K=EXPLAIN.kit;
  K.register('research2LiteratureSearch',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    S=H.mechanism(S);
    const step=Math.round(K.number(S.step,{fallback:3,min:0,max:3}));
    const time=S.clock, query='(sleep OR insomnia) AND (memory OR recall)';
    const sleep=F.smooth(F.seg(time,1.2,3)),and=F.smooth(F.seg(time,3.4,4.2)),memory=F.smooth(F.seg(time,4.6,6.6));
    // All destinations and the complete Boolean expression are present at rest.
    // A single 28px carrier joins them; the joined expression then travels as
    // the amber "exact query" pill. Each visit writes one complete log entry.
    const term=(id,value,x,w,u,color=C.text)=>{
      H.text(ctx,S,id,value,x,313,{key:id,color:C.textDim});
      H.paint(ctx,S,id+'-join','mark',(q,hot)=>{
        H.line(ctx,[[x,337],[x+w,337]],C.textDim,2);
        if(u>0){
          H.line(ctx,[[x,337],[x+w*u,337]],hot?H.accent(S,hot):C.amber,5);
          ctx.save();ctx.beginPath();ctx.rect(x,268,w*u,56);ctx.clip();
          F.label(ctx,value,x,313,1,{size:36,color:hot?H.accent(S,hot):color,shadow:false});ctx.restore();
        }
      },0,1,id);
    };
    // Pauses stay at the destination, retaining the same token. Five faint
    // echoes sample its actual route over 250ms, including the stationary hold.
    const carrier=(id,start,arrive,end,points,label)=>H.paint(ctx,S,id,'mark',(q,hot)=>{
      EXPLAIN.motion.mover(ctx,time,{start,end,
        position:t=>EXPLAIN.motion.moverPoint(points,F.smooth(F.seg(t,start,arrive))),
        label:label||undefined,color:hot?H.accent(S,hot,C.amber):C.amber,
        alpha:F.smooth(F.seg(time,start,start+.15))*(1-F.smooth(F.seg(time,end-.15,end)))
      });
    });
    H.title(ctx,S,'Build a literature search','Choose databases for the question; keep a search log');
    ['PubMed','PsycINFO','Crossref'].forEach((v,i)=>H.card(ctx,S,'database-'+v.toLowerCase(),52+i*402,155,372,78,v,{i,n:7,fill:C.indigo}));
    K.scope(ctx,{id:'query',kind:'group'},()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>K.box(ctx,{x:52,y:245,w:1176,h:124,fill:C.ink,stroke:hot?H.accent(S,hot):undefined,radius:18,width:3,isolate:false}),2,7,'query');
      term('concept-sleep',step<1?'sleep':'(sleep OR insomnia)',90,455,sleep);
      term('operator-and',step>=2?'AND':'',590,100,step>=2?and:0,C.amber);
      term('concept-memory',step>=2?'(memory OR recall)':'',720,455,step>=2?memory:0);
      H.annotation(ctx,S,'meaning',step<1?'Start with a concept':step<2?'OR includes either term':'OR includes either; AND requires both groups',90,382,{color:C.tealLt,i:4,n:7});
    });
    if(S.labels)K.scope(ctx,{id:'log',kind:'card'},()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>K.box(ctx,{x:52,y:403,w:1176,h:240,fill:C.indigo,stroke:hot?H.accent(S,hot):undefined,radius:18,width:3,isolate:false}),0,1,'log');
      H.text(ctx,S,'caption',step>=3?'Log: database + date + exact query + filters':'Next: record the query and filters',640,438,{align:'center',key:'log'});
      if(step>=3)['PubMed','PsycINFO'].forEach((database,i)=>{
        const y=451+i*92,rowHeight=88,at=i?12.1:8.6,u=F.smooth(F.seg(time,at+.3,at+1.1));
        H.paint(ctx,S,'entry-'+database.toLowerCase(),'row',(q,hot)=>{
          // Quiet ruled slots exist from the first frame. The whole entry
          // grows left to right after its database receives the query.
          H.line(ctx,[[72,y+rowHeight],[1208,y+rowHeight]],C.textDim,1);
          if(u<=0)return;
          ctx.save();ctx.beginPath();ctx.rect(72,y,1136*u,rowHeight);ctx.clip();
          ctx.fillStyle=F.mixHex(C.indigo,C.tealDk,.7);ctx.fillRect(72,y,1136,rowHeight);
          F.label(ctx,database+' + date + filters',90,y+34,1,{size:36,color:hot?H.accent(S,hot):C.amberCore,shadow:false});
          F.label(ctx,query,90,y+74,1,{size:36,color:hot?H.accent(S,hot):C.text,shadow:false});
          ctx.restore();
        },0,1,'log');
        EXPLAIN.motion.arrival(ctx,FLAT.seg(time,at,(at)+.3),[72,y,1136,rowHeight]);
      });
    });
    ctx.save();ctx.translate(0,38);
    H.note(ctx,S,'Illustrative query; each database has its own syntax.\nDatabase coverage differs; no single source is complete.');
    ctx.restore();
    carrier('concept-carrier',1.2,3,3.4,[[90,337],[545,337]]);
    if(step>=2){
      carrier('boolean-carrier',3.4,4.2,4.6,[[545,337],[690,337]]);
      carrier('concept-carrier',4.6,6.6,7,[[690,337],[1175,337]]);
      carrier('query-carrier',7,8.6,9.8,[[1100,337],[1100,258],[238,258],[238,233]],'exact query');
      carrier('log-carrier',9.8,12.1,13.5,[[238,233],[238,258],[640,258],[640,233]],'exact query');
    }
    H.paint(ctx,S,'query-arrivals','mark',()=>{
      EXPLAIN.motion.arrival(ctx,FLAT.seg(time,3,(3)+.3),[80,269,475,80]);
      if(step>=2){
        EXPLAIN.motion.arrival(ctx,FLAT.seg(time,4.2,(4.2)+.3),[575,269,125,80]);
        EXPLAIN.motion.arrival(ctx,FLAT.seg(time,6.6,(6.6)+.3),[710,269,480,80]);
        EXPLAIN.motion.arrival(ctx,FLAT.seg(time,8.6,(8.6)+.3),[52,155,372,78]);
        EXPLAIN.motion.arrival(ctx,FLAT.seg(time,12.1,(12.1)+.3),[454,155,372,78]);
      }
    });
  })});
})();
