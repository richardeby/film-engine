/* EXPLAIN.hiringAts.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two filters reduce eight applicants to five; ranking leads to a top-three shortlist.
   Source: hiring fact ledger F075-F087 [HW21]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'license',owner:'applicants',target:'requirement-filter',start:1.3,arrive:2.8,end:3.3,path:[[294,430],[540,430],[540,180],[504,180]],box:[64,130,460,100]},
      {key:'reject-two',owner:'applicants',target:'not-seen',start:3.3,arrive:4.8,end:5.6,path:[[504,180],[540,180],[540,465],[294,465],[294,565]],label:'two',box:[90,550,205,60]},
      {key:'gap',owner:'applicants',target:'gap-filter',start:5.6,arrive:7,end:7.5,path:[[504,180],[540,180],[540,320],[504,320]],box:[64,250,460,140]},
      {key:'reject-one',owner:'applicants',target:'not-seen',start:7.5,arrive:8.8,end:9.6,path:[[504,320],[540,320],[540,465],[390,465],[390,565]],label:'one',box:[350,550,70,60]},
      {key:'rank',owner:'applicants',target:'keyword-ranking',start:9.6,arrive:11.4,end:12.3,path:[[504,320],[550,320],[550,236],[603,236]],label:'5',box:[568,225,640,338]},
      {key:'shortlist',owner:'applicants',target:'shortlist',start:12.3,arrive:13.8,end:14.8,path:[[603,236],[550,236],[550,590],[603,590]],label:'3',box:[568,225,642,202]}
    ]);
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
      H.meter(ctx,84,612,420,(2*H.effect(o,'reject-two')+H.effect(o,'reject-one'))/3,hot||C.blueLt);
    });
    H.part(ctx,o,'keyword-ranking','table',hot=>{
      H.text(ctx,'Key-word ranking',580,160,hot||C.tealLt,40);
      H.text(ctx,'scheduling, safety, inventory',580,207,hot||C.textDim);
      H.meter(ctx,645,570,555,H.effect(o,'rank'),hot||C.tealLt);
      {
        const words=[['scheduling','safety','inventory'],['scheduling','safety','inventory'],['scheduling','safety'],['scheduling'],[]];
        words.forEach((row,i)=>{
          H.line(ctx,[[645,276+i*68],[1200,276+i*68]],hot||C.blue,2);
          row.forEach((s,j)=>H.text(ctx,s,[650,860,1000][j],268+i*68,hot||C.text));
        });
      }
    });
    H.part(ctx,o,'shortlist','selection',hot=>{
      H.text(ctx,"Recruiter's shortlist: top three",580,610,hot||C.tealLt);
      const u=H.effect(o,'shortlist');H.line(ctx,[[568,225],[1210,225],[1210,427],[568,427],[568,225]],hot||C.blue,3);if(u>0){ctx.save();ctx.beginPath();ctx.rect(565,222,648,208*u);ctx.clip();H.line(ctx,[[568,225],[1210,225],[1210,427],[568,427],[568,225]],hot||C.tealLt,3);ctx.restore();}
    });
    H.part(ctx,o,'applicants','cards',hot=>{
      H.text(ctx,'eight applicants',84,450,hot||C.textDim);
      for(let i=0;i<8;i++){
        const [x,y]=i<3?[112+i*130,565]:[585,236+(i-3)*68];
        H.box(ctx,x,y,36,42,hot||(i<3?C.blueLt:C.tealLt));
        H.line(ctx,[[x+8,y+14],[x+28,y+14]],hot||C.text,2);
        H.line(ctx,[[x+8,y+25],[x+24,y+25]],hot||C.text,2);
      }
    });
    H.note(ctx,o,['One job; eight invented applicants; two filters.']);
  });}
  H.register('hiringAts',{draw});
})();
