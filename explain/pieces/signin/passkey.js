/* EXPLAIN.signinPasskey.draw(ctx,V,{p,t,phase,alpha,labels,highlight})
   A fresh challenge reaches a phone; a local unlock enables a signature,
   which returns to the real site's public key. A lookalike request stops
   at the browser's address check. Shared Flow movers and arrivals; the
   private key stays in its compartment. Schematic example sites and
   challenge, not a protocol trace. Source: signin ledger K001-K019.
   Design frame 1280 x 720; shared page kit and 16-second clock. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const REAL=[[1048,344],[600,344],[600,450],[330,450]];
  const FAKE=[[1048,496],[618,496]];
  const stages=[
    [0,'The site keeps only your public key'],
    [1.6,'1. The site sends a fresh random challenge'],
    [3.9,'2. You unlock: face, fingerprint or PIN\nstay on the phone'],
    [5.8,'3. The private key signs the challenge'],
    [8,'4. The site checks it with the public key'],
    [9.8,'5. A lookalike site asks too'],
    [12,'6. Wrong address: no passkey for this site'],
    [13.6,'A signature for the real site;\nnothing for a lookalike']
  ];
  function key(c,x,y,color){
    K.marker(c,{x,y,rx:15,fill:null,stroke:color,width:5});
    K.path(c,{points:[[x+15,y],[x+64,y],[x+64,y+15],[x+49,y+15],[x+49,y]],stroke:color,width:5,cap:'round'});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,signed=t>=8,blocked=t>=12;
    H.title(ctx,o,'How a passkey signs you in');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    H.part(ctx,o,'routes','route',hot=>{
      K.path(ctx,{points:REAL,stroke:hot||C.tealDk,width:4});
      K.path(ctx,{points:FAKE,stroke:hot||C.tealDk,width:4});
    });
    H.part(ctx,o,'phone','device',hot=>{
      K.box(ctx,{x:64,y:252,w:266,h:368,radius:28,fill:C.navy,stroke:hot||C.blueLt,width:3});
      K.path(ctx,{points:[[164,266],[230,266]],stroke:hot||C.blueLt,width:4,cap:'round'});
    });
    H.part(ctx,o,'phone-name','label',hot=>H.text(ctx,'Your phone',64,224,{color:hot||C.text}));
    H.part(ctx,o,'private-key','key',hot=>{
      K.box(ctx,{x:82,y:286,w:230,h:124,radius:14,fill:C.indigo,stroke:hot||C.blue,width:3});
      key(ctx,126,326,hot||C.blueLt);
      // A closed padlock is part of the compartment, not a travelling key.
      K.path(ctx,{points:[[258,326],[258,312],[278,312],[278,326]],stroke:hot||C.blueLt,width:4});
      K.box(ctx,{x:250,y:326,w:36,h:28,radius:5,fill:hot||C.blueLt});
    });
    H.part(ctx,o,'private-key-name','label',hot=>H.text(ctx,'private key',197,392,{align:'center',color:hot||C.text}));
    // Only the local verification ring changes during this interval.
    M.transformation(ctx,t-3.8,{duration:1.8,hold:.1,
      stages:[{label:'Locked',transition:'Local unlock'},{label:'Unlocked'}],
      draw(c,s){H.part(c,o,'unlock','control',hot=>{
        const q=s.from===1?1:s.p,active=t>=3.9&&t<5.6;
        K.marker(c,{x:144,y:544,rx:39,fill:hot||H.mix(C.navy,active?C.amber:C.blueLt,q),stroke:hot||C.blueLt,width:3});
        K.marker(c,{x:144,y:544,rx:23,fill:C.navy,stroke:hot||C.blueLt,width:2});
        for(const x of [136,152])K.marker(c,{x,y:539,rx:2.5,fill:hot||C.text});
        K.path(c,{points:[[134,551],[144,556],[154,551]],stroke:hot||C.text,width:3});
      });}
    });
    H.part(ctx,o,'unlock-name','label',hot=>H.text(ctx,'unlock',202,556,{color:hot||C.text}));
    H.part(ctx,o,'browser','browser',hot=>{
      K.box(ctx,{x:414,y:252,w:414,h:368,radius:18,fill:C.navy,stroke:hot||C.blue,width:3});
      K.path(ctx,{points:[[414,316],[828,316]],stroke:hot||C.blue,width:2});
    });
    H.part(ctx,o,'browser-name','label',hot=>H.text(ctx,'Browser',618,224,{align:'center',color:hot||C.text}));
    H.part(ctx,o,'address-name','label',hot=>H.text(ctx,'Address check',618,296,{align:'center',color:hot||C.text}));
    H.part(ctx,o,'address-request','label',hot=>H.text(ctx,blocked?'bank-examp1e.com':'bank.example',618,550,{align:'center',color:hot||(blocked?C.coral:C.textDim)}));
    H.part(ctx,o,'address-match','label',hot=>H.text(ctx,blocked?'is not bank.example':'passkey address',618,594,{align:'center',color:hot||(blocked?C.coral:C.textDim)}));
    H.part(ctx,o,'real-site','server',hot=>{
      K.box(ctx,{x:888,y:244,w:328,h:184,radius:18,fill:C.navy,stroke:hot||C.blue,width:3});
    });
    H.part(ctx,o,'real-name','label',hot=>H.text(ctx,'bank.example',1216,224,{align:'right',color:hot||C.text}));
    H.part(ctx,o,'public-key','key',hot=>{
      K.box(ctx,{x:906,y:260,w:292,h:60,radius:10,fill:C.indigo,stroke:hot||C.blue,width:2});
      key(ctx,928,289,hot||C.blueLt);
    });
    H.part(ctx,o,'public-key-name','label',hot=>H.text(ctx,'public key',1190,301,{align:'right',color:hot||C.text}));
    H.part(ctx,o,'signed-in','result',hot=>{
      K.box(ctx,{x:906,y:370,w:292,h:48,radius:12,fill:C.navy,stroke:hot||(signed?C.tealLt:C.blue),width:3});
      // Empty slot and neutral dash become the checked result in place.
      K.path(ctx,{points:signed?[[923,392],[934,403],[951,382]]:[[923,394],[934,394],[951,394]],stroke:hot||(signed?C.tealLt:C.tealDk),width:5,cap:'round'});
    });
    H.part(ctx,o,'signed-in-name','label',hot=>H.text(ctx,signed?'signed in':'\u2014',1080,406,{align:'center',color:hot||(signed?C.tealLt:C.textDim)}));
    H.part(ctx,o,'lookalike-site','server',hot=>{
      K.box(ctx,{x:888,y:480,w:328,h:174,radius:18,fill:C.navy,stroke:hot||C.blue,width:3});
    });
    H.part(ctx,o,'lookalike-name','label',hot=>H.text(ctx,'bank-examp1e.com',1216,460,{align:'right',color:hot||C.text}));
    H.part(ctx,o,'lookalike-kind','label',hot=>H.text(ctx,'lookalike site',1052,552,{align:'center',color:hot||C.textDim}));
    H.part(ctx,o,'nothing-to-use','result',hot=>{
      K.box(ctx,{x:906,y:566,w:292,h:78,radius:12,fill:C.navy,stroke:hot||(blocked?C.coral:C.blue),width:3});
    });
    H.part(ctx,o,'nothing-name','label',hot=>H.text(ctx,blocked?'nothing\nto use':'\u2014',1052,596,{leading:36,align:'center',color:hot||(blocked?C.coral:C.textDim)}));
    // Shared labelled movers expand to fit 36 px text; all travel lanes are clear.
    M.mover(ctx,t,{start:1.6,end:3.6,path:REAL,label:'challenge'});
    M.arrival(ctx,F.seg(t,3.6,3.9),{x:302,y:426,w:38,h:48});
    M.mover(ctx,t,{start:5.8,end:7.8,path:REAL.slice().reverse(),label:'signature'});
    M.arrival(ctx,F.seg(t,8,9.4),{x:906,y:370,w:292,h:48});
    M.mover(ctx,t,{start:9.8,end:11.8,path:FAKE,label:'challenge'});
    M.arrival(ctx,F.seg(t,11.8,12),{x:592,y:472,w:52,h:50});
    M.arrival(ctx,F.seg(t,12,12.3),{x:906,y:566,w:292,h:78},{color:C.coral});
    H.note(ctx,o,'Schematic; example sites.',650);
    if(o.labels)H.part(ctx,o,'sync-note','label',hot=>H.text(ctx,'Synced passkeys are encrypted copies of the key.',64,694,{color:hot||C.textDim}));
  });}
  K.register('signinPasskey',{draw});
})();
