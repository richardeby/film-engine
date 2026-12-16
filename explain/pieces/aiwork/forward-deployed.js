/* EXPLAIN.aiwForwardDeployed.draw(ctx,V,{p,phase,t,alpha,labels,highlight,parts,only,except})
   A customer's example billing step becomes a production AI system; tests
   precede shipping, then the working pattern fills the employer's reusable
   slot. Shared transformation, four retained states, sixteen seconds.
   Schematic workflow and tests; duties vary. Basis: aiwork ledger W021-W032. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[
    {label:"1. Embed: learn the customer's real work",transition:'2. Build it on their real systems'},
    {label:'2. Build it on their real systems',transition:'3. Test it, then ship it'},
    {label:'3. Test it, then ship it',transition:'4. Make it reusable; report the gaps'},
    {label:'4. Make it reusable; report the gaps'}
  ];
  // Map the authored reading beats to the shared component's equal holds.
  const beats=[0,3,6,6.5,10,10.5,13.5,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function person(c,x,y,color,scale=1){
    K.marker(c,{x,y,rx:16*scale,fill:color,isolate:true});
    K.path(c,{points:[[x,y+27*scale],[x,y+68*scale]],stroke:color,width:20*scale,isolate:true});
    for(const d of [-1,1])K.path(c,{points:[[x+d*8*scale,y+31*scale],[x+d*22*scale,y+60*scale],[x+d*22*scale,y+70*scale]],stroke:color,width:8*scale,isolate:true});
    for(const d of [-1,1])K.path(c,{points:[[x,y+58*scale],[x+d*18*scale,y+93*scale]],stroke:color,width:8*scale,isolate:true});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'What a forward-deployed engineer does');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      H.stage(c,o,o.clock>=13.5?'Embed, build, test, ship, reuse':s.label);
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const build=progress(0),test=progress(1),reuse=progress(2);
      const reshape=H.sub(build,0,3),left=H.sub(build,1,3),right=H.sub(build,2,3);
      const shrink=F.smooth(F.seg(reshape,0,.5)),chips=F.smooth(F.seg(reshape,.5,1));
      const signal=F.smooth(F.seg(reuse,0,7/30));
      const filled=F.smooth(F.seg(reuse,7/30,.85)),gaps=F.smooth(F.seg(reuse,.85,1));
      H.part(c,o,'customer','region',hot=>{
        c.save();c.setLineDash([12,10]);
        K.box(c,{x:64,y:188,w:798,h:432,radius:22,fill:null,stroke:hot||C.blueLt,width:2,isolate:true});c.restore();
      });
      H.part(c,o,'customer-name','label',hot=>H.text(c,"Customer's team",88,236,{color:hot||C.text}));
      H.part(c,o,'example','label',hot=>H.text(c,'example',88,282,{color:hot||C.textDim}));
      H.part(c,o,'requests','card',hot=>K.box(c,{x:76,y:330,w:240,h:146,radius:16,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true}));
      H.part(c,o,'requests-name','label',hot=>H.text(c,'Requests',196,416,{align:'center',color:hot||C.text}));
      H.part(c,o,'done','card',hot=>K.box(c,{x:626,y:330,w:124,h:146,radius:16,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true}));
      H.part(c,o,'done-name','label',hot=>H.text(c,'Done',688,416,{align:'center',color:hot||C.text}));
      // Grey workflow arrows persist while each real-system connection grows.
      for(const [id,a,b,q] of [['input-link',318,328,left],['output-link',612,620,right]])H.part(c,o,id,'link',hot=>{
        K.path(c,{points:[[a,405],[b,405]],stroke:hot||C.textDim,width:2,isolate:true});
        K.path(c,{points:[[b-9,397],[b,405],[b-9,413]],stroke:hot||C.textDim,width:2,isolate:true});
        K.path(c,{points:[[a,405],[F.lerp(a,b,q),405]],stroke:hot||C.amber,width:6,isolate:true});
      });
      H.part(c,o,'system','card',hot=>{
        K.box(c,{x:330,y:292,w:280,h:208,radius:16,
          fill:H.mix(C.navy,C.tealDk,reshape),stroke:hot||H.mix(C.amber,C.tealLt,reshape),width:3,isolate:true});
        // The retained system's contents unfold after the desk has contracted.
        // Clip full-size type inside the growing chips; never shrink the type.
        for(const [word,y] of [['model',350],['tools',424]]){
          const w=180*chips;
          K.box(c,{x:348,y,w,h:58*chips,radius:12*chips,fill:hot||C.navy,stroke:null,isolate:true});
          c.save();c.beginPath();c.rect(348,y,w,58*chips);c.clip();
          H.text(c,word,438,y+41,{align:'center',color:hot||C.text});c.restore();
        }
      });
      H.part(c,o,'system-name','label',hot=>{
        H.text(c,shrink<1?'Copy into':'AI system',470,328,{align:'center',color:hot||C.text});
        if(shrink<1)H.text(c,'billing',470,366,{align:'center',color:hot||C.text});
      });
      H.part(c,o,'human-check','figure',hot=>{
        const x=F.lerp(470,566,shrink),y=F.lerp(399,410,shrink),z=F.lerp(1,.34,shrink);
        K.marker(c,{x,y,rx:14*z,fill:hot||C.textDim,isolate:true});
        K.box(c,{x:x-17*z,y:y+23*z,w:34*z,h:34*z,radius:10*z,fill:hot||C.textDim,stroke:null,isolate:true});
        K.path(c,{points:[[x+10*z,y+31*z],[x+29*z,y+43*z],[x+39*z,y+43*z]],stroke:hot||C.textDim,width:7*z,isolate:true});
        K.path(c,{points:[[x,y+51*z],[x+11*z,y+70*z],[x+11*z,y+91*z],[x+28*z,y+91*z]],stroke:hot||C.textDim,width:8*z,isolate:true});
        // The desk folds into a small check mark beside the retained person.
        const a=[[423,445],[515,445],[515,490]],b=[[541,459],[553,471],[581,439]];
        K.path(c,{points:a.map((p,i)=>p.map((v,j)=>F.lerp(v,b[i][j],shrink))),stroke:hot||H.mix(C.textDim,C.tealLt,shrink),width:4,isolate:true});
      });
      H.part(c,o,'status','tag',hot=>{
        K.box(c,{x:286,y:506,w:394,h:44,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:2,isolate:true});
        H.text(c,test>=1?'in production':'prototype',483,540,{align:'center',color:hot||C.text});
      });
      for(let i=0;i<5;i++)H.part(c,o,'test-'+(i+1),'mark',hot=>{
        const lit=F.smooth(F.seg(test,i*.17,(i+1)*.17));
        K.marker(c,{x:395+44*i,y:562,rx:8,fill:hot||H.mix(C.textDim,C.amber,lit),isolate:true});
      });
      H.part(c,o,'tests-name','label',hot=>H.text(c,'tests (example)',483,604,{align:'center',color:hot||C.textDim}));
      H.part(c,o,'fde','figure',hot=>{
        person(c,812,314,hot||C.textDim,1.85);
        K.path(c,{points:[[799,364],[812,382],[825,364]],stroke:hot||C.blueLt,width:3,isolate:true});
        K.box(c,{x:780,y:378,w:64,h:60,radius:4,fill:hot||C.blue,stroke:hot||C.blueLt,width:2,isolate:true});
        H.text(c,'AI',812,422,{align:'center',color:C.text});
      });
      H.part(c,o,'fde-name','label',hot=>{
        H.text(c,'FDE',700,300,{align:'center',color:hot||C.text});
        H.text(c,'employed by',884,160,{color:hot||C.text});
      });
      H.part(c,o,'company','card',hot=>{
        // Employment line: from the FDE's head up and over to the company card it belongs to.
        K.path(c,{points:[[812,283],[812,172],[1055,172],[1055,188]],stroke:hot||C.blueLt,width:2,isolate:true});
        K.box(c,{x:894,y:188,w:322,h:424,radius:22,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true});
      });
      H.part(c,o,'company-name','label',hot=>H.text(c,'AI company',1055,236,{align:'center',color:hot||C.blueLt}));
      H.part(c,o,'product-team','label',hot=>H.text(c,['Product','team'],1055,282,{align:'center',color:hot||C.text,leading:42}));
      H.part(c,o,'reusable','slot',hot=>{
        c.save();c.setLineDash([8,7]);
        K.path(c,{points:[[610,484],[720,484],[720,514],[906,514],[906,397],[920,397]],stroke:hot||H.mix(C.textDim,C.amber,signal),width:3,isolate:true});
        K.path(c,{points:[[910,389],[920,397],[910,405]],stroke:hot||H.mix(C.textDim,C.amber,signal),width:3,isolate:true});c.restore();
        c.save();c.setLineDash(filled>=1?[]:[10,9]);
        K.box(c,{x:920,y:340,w:270,h:138,radius:16,fill:C.navy,stroke:hot||H.mix(C.blueLt,C.tealLt,filled),width:3,isolate:true});c.restore();
        // A zero-width fill belongs to the already visible empty slot.
        K.box(c,{x:923,y:343,w:264*filled,h:132,radius:14*filled,fill:hot||C.tealDk,stroke:null,isolate:true});
      });
      H.part(c,o,'reusable-name','label',hot=>H.text(c,['reusable','piece'],1055,379,{align:'center',color:hot||C.text,leading:42}));
      H.part(c,o,'gaps','label',hot=>{
        H.text(c,['gaps →','product','team'],1055,516,{align:'center',leading:42,color:hot||H.mix(C.textDim,C.amber,gaps)});
      });
    }});
    H.note(ctx,o,'Schematic; the workflow is an example.',652);
    if(o.labels)H.part(ctx,o,'limits','label',hot=>H.text(ctx,'Duties vary by employer.',64,694,{color:hot||C.textDim}));
  });}
  K.register('aiwForwardDeployed',{draw});
})();
