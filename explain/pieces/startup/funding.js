/* EXPLAIN.startupFunding.draw(ctx,V,{p,t,alpha,labels,highlight,stage:2,
   parts,only,except}); model({stage:0|1|2}) returns shares and ownership.
   Fixed illustrative priced-equity cap table: founders 800,000 shares;
   seed issues 200,000 at $5 ($1m on $4m pre-money); Series A issues 250,000
   at $8 ($2m on $8m pre-money). No options, SAFEs, debt, preferences or advice.
   Stage changes are discrete; no intermediate legal ownership is implied.
   Parts: stage-0/1/2, ownership with founder/seed/series-a, table with owner
   rows, round-terms, title,note. Funding stage names are not a universal path. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit, K=E.kit;
  function model(o={}){const stage=H.value(o,'stage',2);
    if(!Number.isInteger(stage)||stage<0||stage>2)return H.bad('Stage must be 0, 1 or 2.');
    const shares=[800000,stage>=1?200000:0,stage>=2?250000:0],total=shares.reduce((a,b)=>a+b,0);
    return {ok:true,stage,shares,total,fractions:shares.map(s=>s/total),newShares:stage===0?0:stage===1?200000:250000,preMoney:stage===0?null:stage===1?4000000:8000000,investment:stage===0?0:stage===1?1000000:2000000};
  }
  function draw(ctx,V,o={}){const m=model(o);H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'Funding stages and dilution','Illustrative equity path; venture capital is optional.');
    if(!m.ok)return H.error(ctx,S,m.error);
    ['Founder-funded','Seed','Series A'].forEach((name,i)=>H.part(ctx,S,'stage-'+i,'card',(q,h)=>{
      H.panel(ctx,56+i*402,165,364,78,i<=m.stage?C.teal:C.blue,q,Math.max(h,i===m.stage?1:0),S.t);
      H.text(ctx,S,'name',name,238+i*402,217,q,{align:'center',size:38});
    }));
    const ids=['founder','seed','series-a'],names=['Founders','Seed investors','Series A investors'],colors=[C.teal,C.blue,C.amber];
    H.part(ctx,S,'ownership','group',()=>{
      let left=56;
      m.fractions.forEach((v,i)=>{const x=left,width=1168*v;left+=width;
        H.part(ctx,S,ids[i],'bar',(q,h)=>{
          H.rect(ctx,x,270,width,60,H.ink(colors[i],h),q);
          if(v>0)H.text(ctx,S,'percent',K.format(v*100,H.fmt1)+'%',x+width/2,312,q,{align:'center',color:C.ink,size:38});
        });
      });
    });
    H.part(ctx,S,'table','group',q=>{
      H.text(ctx,S,'owner-heading','Owner',56,385,q,H.dim);
      H.text(ctx,S,'shares-heading','Shares',740,385,q,{align:'right',color:C.textDim});
      H.text(ctx,S,'percent-heading','Ownership',1200,385,q,{align:'right',color:C.textDim});
      names.forEach((name,i)=>H.part(ctx,S,ids[i],'row',(r,h)=>{
        const y=440+i*53;H.dot(ctx,69,y-12,7,H.ink(colors[i],h),r);
        H.text(ctx,S,'name',name,94,y,r);H.text(ctx,S,'shares',K.format(m.shares[i],H.fmt),740,y,r,{align:'right'});
        H.text(ctx,S,'fraction',K.format(m.fractions[i]*100,H.fmt1)+'%',1200,y,r,{align:'right'});
      }));
    });
    H.part(ctx,S,'round-terms','label',q=>H.annotation(ctx,S,'terms',m.stage===0?'800,000 founder shares; no outside investors yet.':K.format(m.investment,H.money)+' invested at '+K.format(m.preMoney,H.money)+' pre-money.',56,600,q,H.amber));
    H.note(ctx,S,[m.stage===0?'Start: founders own 100% of the issued shares.':'New shares enlarge the total; existing shares are unchanged.','Simplified common equity only; no financial or legal advice.']);
  });}K.register('startupFunding',{draw,model});
})();
