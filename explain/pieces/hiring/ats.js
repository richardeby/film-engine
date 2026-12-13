/* EXPLAIN.hiringAts.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two filters reduce eight applicants to five; ranking leads to a top-three shortlist.
   Source: hiring fact ledger F075-F087 [HW21]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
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
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Applicant tracking system',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'requirement-filter','card',hot=>{
      K.box(ctx,{x:64,y:130,w:460,h:100,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'License required',x:84,y:173,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Removes two',x:84,y:214,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'gap-filter','card',hot=>{
      K.box(ctx,{x:64,y:250,w:460,h:140,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Work gap of more',x:84,y:293,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'than six months',x:84,y:334,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Removes one',x:84,y:375,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'not-seen','tray',hot=>{
      K.box(ctx,{x:64,y:490,w:460,h:130,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Not seen by a recruiter',x:82,y:535,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      (()=>{K.path(ctx,{points:[[84,612],[84+420,612]],stroke:C.blue,width:3,isolate:false});if((2*H.effect(o,'reject-two')+H.effect(o,'reject-one'))/3>0)K.path(ctx,{points:[[84,612],[84+420*(2*H.effect(o,'reject-two')+H.effect(o,'reject-one'))/3,612]],stroke:hot||C.blueLt,width:5,isolate:false});})();
    });
    H.part(ctx,o,'keyword-ranking','table',hot=>{
      K.text(ctx,{text:'Key-word ranking',x:580,y:160,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'scheduling, safety, inventory',x:580,y:207,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      (()=>{K.path(ctx,{points:[[645,570],[645+555,570]],stroke:C.blue,width:3,isolate:false});if(H.effect(o,'rank')>0)K.path(ctx,{points:[[645,570],[645+555*H.effect(o,'rank'),570]],stroke:hot||C.tealLt,width:5,isolate:false});})();
      {
        const words=[['scheduling','safety','inventory'],['scheduling','safety','inventory'],['scheduling','safety'],['scheduling'],[]];
        words.forEach((row,i)=>{
          K.path(ctx,{points:[[645,276+i*68],[1200,276+i*68]],stroke:hot||C.blue,width:2,isolate:false});
          row.forEach((s,j)=>K.text(ctx,{text:s,x:[650,860,1000][j],y:268+i*68,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
        });
      }
    });
    H.part(ctx,o,'shortlist','selection',hot=>{
      K.text(ctx,{text:"Recruiter's shortlist: top three",x:580,y:610,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      const u=H.effect(o,'shortlist');K.path(ctx,{points:[[568,225],[1210,225],[1210,427],[568,427],[568,225]],stroke:hot||C.blue,width:3,isolate:false});if(u>0){ctx.save();ctx.beginPath();ctx.rect(565,222,648,208*u);ctx.clip();K.path(ctx,{points:[[568,225],[1210,225],[1210,427],[568,427],[568,225]],stroke:hot||C.tealLt,width:3,isolate:false});ctx.restore();}
    });
    H.part(ctx,o,'applicants','cards',hot=>{
      K.text(ctx,{text:'eight applicants',x:84,y:450,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      for(let i=0;i<8;i++){
        const [x,y]=i<3?[112+i*130,565]:[585,236+(i-3)*68];
        K.box(ctx,{x:x,y:y,w:36,h:42,fill:C.navy,stroke:hot||(i<3?C.blueLt:C.tealLt),radius:14,width:3,isolate:false});
        K.path(ctx,{points:[[x+8,y+14],[x+28,y+14]],stroke:hot||C.text,width:2,isolate:false});
        K.path(ctx,{points:[[x+8,y+25],[x+24,y+25]],stroke:hot||C.text,width:2,isolate:false});
      }
    });
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['One job; eight invented applicants; two filters.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);
  });}
  K.register('hiringAts',{draw});
})();
