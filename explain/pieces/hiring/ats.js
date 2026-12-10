/* EXPLAIN.hiringAts.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two filters reduce eight applicants to five; ranking leads to a top-three shortlist.
   Source: hiring fact ledger F075-F087 [HW21]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=Math.max(0,o.t);
    H.title(ctx,o,'Applicant tracking system');
    H.part(ctx,o,'requirement-filter','card',hot=>{
      H.box(ctx,64,130,460,100,hot||C.blueLt);
      H.text(ctx,'License required',84,173,hot||C.text);
      H.text(ctx,'Removes two',84,214,hot||C.textDim);
    });
    H.part(ctx,o,'gap-filter','card',hot=>{
      H.box(ctx,64,250,460,140,hot||C.blueLt);
      H.text(ctx,'Work gap of more',84,293,hot||C.text);
      H.text(ctx,'than six months',84,334,hot||C.text);
      H.text(ctx,'Removes one',84,375,hot||C.textDim);
    });
    H.part(ctx,o,'not-seen','tray',hot=>{
      H.box(ctx,64,490,460,130,hot||C.blueLt);
      H.text(ctx,'Not seen by a recruiter',82,535,hot||C.text);
    });
    H.part(ctx,o,'keyword-ranking','table',hot=>{
      H.text(ctx,'Key-word ranking',580,160,hot||C.tealLt,40);
      H.text(ctx,'scheduling, safety, inventory',580,207,hot||C.textDim);
      {
        const words=[['scheduling','safety','inventory'],['scheduling','safety','inventory'],['scheduling','safety'],['scheduling'],[]];
        words.forEach((row,i)=>{
          H.line(ctx,[[645,276+i*68],[1200,276+i*68]],hot||C.blue,2);
          if(t>=(i+3)*.8+1.3)row.forEach((s,j)=>H.text(ctx,s,[650,860,1000][j],268+i*68,hot||C.text));
        });
      }
    });
    H.part(ctx,o,'shortlist','selection',hot=>{
      H.text(ctx,"Recruiter's shortlist: top three",580,610,hot||C.tealLt);
      if(t>=8){H.line(ctx,[[568,225],[1210,225],[1210,427],[568,427],[568,225]],hot||C.tealLt,3);}
      else H.line(ctx,[[580,625],[1195,625]],hot||C.tealLt);
    });
    H.part(ctx,o,'applicants','cards',hot=>{
      const travel=(points,v)=>{
        const lengths=points.slice(1).map((q,j)=>Math.hypot(q[0]-points[j][0],q[1]-points[j][1]));
        let d=v*lengths.reduce((a,b)=>a+b,0);
        for(let j=0;j<lengths.length;j++){
          if(d<=lengths[j]||j===lengths.length-1){const a=points[j],b=points[j+1],u=lengths[j]?d/lengths[j]:1;return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];}
          d-=lengths[j];
        }
      };
      for(let i=0;i<8;i++){
        const start=[82+i*55,428],license=[470,158],gap=[470,295];
        const end=i<3?[112+i*130,565]:[585,236+(i-3)*68];
        const local=Math.max(0,t-i*.8),u=(a,b)=>F.clamp((local-a)/(b-a));
        let points=[start,[540,start[1]],[540,license[1]],license],v=u(0,.4);
        if(local>=.4){points=i<2?[license,[540,license[1]],[540,end[1]],end]:[license,[540,license[1]],[540,gap[1]],gap];v=u(.4,.8);}
        if(local>=.8){points=i<2?[end,end]:[gap,[540,gap[1]],[540,end[1]],end];v=i<2?1:u(.8,1.3);}
        const [x,y]=travel(points,v);
        H.box(ctx,x,y,36,42,hot||(i<3&&local>=1.3?C.blueLt:C.tealLt));
        H.line(ctx,[[x+8,y+14],[x+28,y+14]],hot||C.text,2);
        H.line(ctx,[[x+8,y+25],[x+24,y+25]],hot||C.text,2);
      }
    });
    H.note(ctx,o,['One job; eight invented applicants; two filters.']);
  });}
  H.register('hiringAts',{draw});
})();
