/* EXPLAIN.govElections.draw(ctx,V,{p,t,labels,highlight,
   method:'compare'|'fptp'|'pr'|'irv',ballots,candidates,seats=10,
   round=0,transfer=1}). Highlights: fptp|pr|irv or a candidate id.
   .count(ballots,candidates,seats) is the pure counting API (2..12 candidates).
   Display supports three short candidate IDs, <=4 ranked ballot groups and
   <=20 PR seats. Invalid display data produces an explanatory panel.
   FPTP / list PR use each ranking's FIRST choice; IRV uses the whole ranking.
   List PR = Hare quota / largest remainder; equal remainders use input order.
   IRV ties are reported unresolved. No invented tie-breaking transfers.
   transfer animates one elimination, conserving integer ballot counts. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P,motion:M}=window.EXPLAIN,F=window.FLAT,C=F.C;
  const candidates=['A','B','C'];
  const ballots=[{n:42,rank:['A','B','C']},{n:33,rank:['B','C','A']},{n:25,rank:['C','B','A']}];
  const sum=a=>a.reduce((v,n)=>v+n,0);
  function count(profile=ballots,ids=candidates,seats=10) {
    if(!Array.isArray(ids)||ids.length<2||ids.length>12||new Set(ids).size!==ids.length||ids.some(id=>typeof id!=='string'||!id.length||id==='__exhausted')) throw new TypeError('Use 2 to 12 unique, non-reserved candidate IDs.');
    if(!Number.isInteger(seats)||seats<1||seats>1000) throw new TypeError('Seat count must be 1 to 1000.');
    if(!Array.isArray(profile)||profile.length>10000) throw new TypeError('Use at most 10000 weighted ballot groups.');
    const clean=profile.map(b=>{
      if(!b||!Number.isSafeInteger(b.n)||b.n<1||!Array.isArray(b.rank)||!b.rank.length||new Set(b.rank).size!==b.rank.length||b.rank.some(id=>!ids.includes(id))) throw new TypeError('Each ballot needs a positive integer weight and unique known ranks.');
      return {n:b.n,rank:b.rank.slice()};
    });
    const total=sum(clean.map(b=>b.n)); if(total>1e9) throw new RangeError('At most one billion ballots.');
    const zero=()=>Object.fromEntries(ids.map(id=>[id,0])),first=zero();
    clean.forEach(b=>{first[b.rank[0]]+=b.n;});
    const highest=Math.max(...Object.values(first));
    const winners=total?ids.filter(id=>first[id]===highest):[];
    const allocated=zero(),remainders=zero();
    if(total) {
      ids.forEach(id=>{allocated[id]=Math.floor(first[id]*seats/total);remainders[id]=(first[id]*seats)%total;});
      const order=ids.slice().sort((a,b)=>remainders[b]-remainders[a]||ids.indexOf(a)-ids.indexOf(b));
      const left=seats-sum(Object.values(allocated)); for(let i=0;i<left;i++) allocated[order[i]]++;
    }
    const rounds=[],remaining=ids.slice(); let winner=null,status=total?'counting':'empty';
    while(total&&remaining.length) {
      const votes=zero();let exhausted=0;
      clean.forEach(b=>{const id=b.rank.find(x=>remaining.includes(x));if(id===undefined)exhausted+=b.n;else votes[id]+=b.n;});
      const active=total-exhausted, r={votes,active,exhausted,remaining:remaining.slice(),eliminated:null,transfers:Object.create(null)};
      rounds.push(r);
      if(!active){status='exhausted';break;}
      winner=remaining.find(id=>votes[id]>active/2)||null;
      if(winner){status='winner';break;}
      const low=Math.min(...remaining.map(id=>votes[id])),last=remaining.filter(id=>votes[id]===low);
      if(last.length>1){r.tied=last;status='tie';break;}
      r.eliminated=last[0]; const next=remaining.filter(id=>id!==r.eliminated);
      clean.forEach(b=>{
        if(b.rank.find(id=>remaining.includes(id))!==r.eliminated)return;
        const dest=b.rank.find(id=>next.includes(id));const key=dest===undefined?'__exhausted':dest;
        r.transfers[key]=(r.transfers[key]||0)+b.n;
      });
      remaining.splice(remaining.indexOf(r.eliminated),1);
    }
    return {total,first,fptp:{winners,votes:highest},pr:{seats:allocated,quota:total/seats,remainders,tieOrder:ids.slice()},irv:{rounds,winner,status}};
  }
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}),ids=o.candidates||candidates,profile=o.ballots||ballots,nSeats=o.seats===undefined?10:o.seats;
    // The site supplies build progress. Keep its clock, but draw the whole plate.
    const clock=s.p*16;
    s.p=1;s.t=0;
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    let result,error='';
    try {
      result=count(profile,ids,nSeats);
      if(ids.length!==3||ids.some(id=>id.length>3)||profile.length>4||nSeats>20) error='Display: 3 short IDs, up to 4 groups and 20 seats.';
      if(!result.total)error='Add at least one ballot to display a result.';
    } catch(e) {error=e.message;}
    if(error) {P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['Election data needs attention',62,44,C.text],
      [error,112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });return {error};}
    const method=['fptp','pr','irv'].includes(o.method)?o.method:'compare',col=[C.teal,C.blue,C.blueLt];
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['One ballot set, three counting rules',62,44,C.text],
      ['Toy election: '+ids.join(', ')+' denote candidates or their parties.',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:1,n:8}),anchor:[228,386],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][0],x:-180,y:-239,w:360,h:478})));
     if (s.labels) P.leaf(ctx,"label-text",'label',() => K.scope(ctx,{...H.row,label:result.total+' ballots'},()=>
        K.text(ctx,{text:result.total+' ballots',x:76,y:196,p:K.progress(s.p,{i:1,n:8}),size:40})));
    profile.forEach((b,i)=>{ return P.part(ctx,'ballot-profile-' + i,'card',() => {
      const p=K.progress(s.p,{i:i+2,n:8}),y=223+i*95;
      K.paint(ctx,{p,anchor:[228,y+42.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][0],x:-162,y:-42.5,w:324,h:85}));
      {[
        ["label-text",b.n+' voters',85,y+34,p,{}],
        ["label-text",b.rank.join(' > '),85,y+73,p,{...H.dim}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
    }); });
    if(method==='compare'||method==='fptp') {
      const p=K.progress(s.p,{i:3,n:8});
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p,anchor:[836,273],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][(K.hot(s.highlight,{id:'fptp'}))?1:0],x:-396,y:-126,w:792,h:252})));
      P.leaf(ctx,"label-first-past-the-post-1-seat",'label',() => K.scope(ctx,{...H.row,label:'First-past-the-post · 1 seat'},()=>
        K.text(ctx,{text:'First-past-the-post · 1 seat',x:468,y:195,p:P.progress(p)})));
      ids.forEach((id,i)=>{ return P.part(ctx,'vote-'+id,'group',() => {
        const y=246+i*56,q=K.progress(s.p,{i:i+3,n:8}),w=300*result.first[id]/result.total, counted=F.smooth(F.seg(clock,2.5+i*3.6,2.9+i*3.6));
        K.box(ctx,{x:534,y:y-24,w:w*counted,h:24,radius:10,fill:col[i],isolate:false});
        {[
        ["label-text",id,474,y,q,{}],
        ["label-text",String(Math.round(result.first[id]*counted)),850,y,q,{align:'right'}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
      }); });
      const winner=result.fptp.winners.length===1?result.fptp.winners[0]+' wins':'Tied';
      P.leaf(ctx,"label-callout",'label',() => K.callout(ctx,{x:863,y:246,lx:938,ly:273,text:winner,sub:result.fptp.votes+' votes',p:K.progress(s.p,{i:6,n:8}),t:s.t,labels:s.labels}));
    }
    if(method==='compare'||method==='pr') {
      const p=K.progress(s.p,{i:4,n:8}),y=method==='pr'?164:423;
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p,anchor:[836,y+101],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(K.hot(s.highlight,{id:'pr'}))?1:0],x:-396,y:-101,w:792,h:202})));
      P.leaf(ctx,"label-text",'label',() => K.scope(ctx,{...H.row,label:'List PR · '+nSeats+' seats'},()=>
        K.text(ctx,{text:'List PR · '+nSeats+' seats',x:468,y:y+45,p:P.progress(p)})));
      const quotaCounts=ids.map(id=>Math.floor(result.first[id]*nSeats/result.total));
      let seat=0;ids.forEach((id,i)=>{ return P.part(ctx,'seats-'+id,'group',() => {for(let j=0;j<result.pr.seats[id];j++){ K.scope(ctx,{id:'seat-' + j},()=>{
        const q=P.progress(F.stagger(K.progress(s.p,{i:5,n:8}),seat,nSeats,0.35));
        const base=j<quotaCounts[i],at=base?4.1+i*3.6+j*.18:13.8;
        const fill=F.smooth(F.seg(clock,at,at+(base?.18:.6)));
        const x=482+seat*700/Math.max(1,nSeats-1),radius=Math.min(15,280/nSeats);
        // All seat sockets are present. Only this party's allocation fills
        // after its first-choice count arrives; the remainder seat comes last.
        if(fill<1) K.marker(ctx,{x,y:y+100,rx:radius,fill:C.dusk,stroke:col[i],width:1});
        if(fill>0) K.marker(ctx,{x,y:y+100,rx:radius*fill,fill:col[i],isolate:false});
        seat++;
      }); }}); });
      if (s.labels) {[
        ["label-text",ids.map((id,i)=>id+' '+Math.round(quotaCounts[i]*F.smooth(F.seg(clock,4.1+i*3.6,4.82+i*3.6))+(result.pr.seats[id]-quotaCounts[i])*F.smooth(F.seg(clock,13.8,14.4)))).join('   ·   '),468,y+162,K.progress(s.p,{i:6,n:8}),{}],
        ["label-hare-quota",'Hare quota',1204,y+162,K.progress(s.p,{i:6,n:8}),{align:'right',...H.dim}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
    }
    if(method==='compare'||method==='pr') {
      const y=method==='pr'?164:423;
      for(let i=0;i<3;i++){
        const start=1.4+i*3.6,first=2.5+i*3.6,allocated=4.1+i*3.6;
        M.mover(ctx,clock,{start,end:first,path:[[390,265+i*95],[425,265+i*95],[425,246+i*56],[534,246+i*56]],label:String(result.first[ids[i]])});
        M.arrival(ctx,F.seg(clock,first,first+.3),[462,215+i*56,410,49]);
        M.mover(ctx,clock,{start:first+.5,end:first+1,path:[[850,246+i*56],[1040,246+i*56],[1040,y+73]],label:String(result.first[ids[i]])});
        const firstSeat=ids.slice(0,i).reduce((n,id)=>n+result.pr.seats[id],0);
        M.mover(ctx,clock,{start:first+1.1,end:allocated,path:[[1040,y+73],[482+firstSeat*700/Math.max(1,nSeats-1),y+100]],label:String(Math.floor(result.first[ids[i]]/result.pr.quota))});
        M.arrival(ctx,F.seg(clock,allocated,allocated+.3),[453,y+76,758,49]);
      }
      // The largest unused first-choice remainder earns the final seat.
      const winner=ids.slice().sort((a,b)=>result.pr.remainders[b]-result.pr.remainders[a]||ids.indexOf(a)-ids.indexOf(b))[0];
      const wi=ids.indexOf(winner),seatIndex=ids.slice(0,wi+1).reduce((n,id)=>n+result.pr.seats[id],0)-1;
      M.mover(ctx,clock,{start:12.6,end:13.8,path:[[110+wi*100,590],[425,590],[425,y+73],[482+seatIndex*700/Math.max(1,nSeats-1),y+73],[482+seatIndex*700/Math.max(1,nSeats-1),y+100]],label:String(result.pr.remainders[winner]/nSeats)});
      M.arrival(ctx,F.seg(clock,13.8,14.2),{x:482+seatIndex*700/Math.max(1,nSeats-1),y:y+100,r:25});
      if(s.labels) {
        P.fragment(ctx,'box','card',null,()=>{
          K.text(ctx,{text:'Unused votes',x:76,y:547,size:36,color:C.textDim});
          ids.forEach((id,i)=>K.text(ctx,{text:id+' '+K.format(result.pr.remainders[id]/nSeats*F.smooth(F.seg(clock,4.1+i*3.6,4.82+i*3.6)),{digits:0}),x:76+i*100,y:590,size:36,color:C.textDim}));
        });
        P.fragment(ctx,method==='compare'?'box~3':'box~2','card',null,()=>K.text(ctx,{
          text:result.total+' / '+nSeats+' = '+result.pr.quota,x:880,y:y+45,size:36,color:C.textDim}));
      }
    }
    if(method==='irv') {
      const rounds=result.irv.rounds,ri=F.clamp(Math.floor(K.number(o.round,{fallback:0})),0,rounds.length-1),a=rounds[ri],b=rounds[ri+1]||a;
      const u=F.ease.inOut(F.clamp(K.number(o.transfer,{fallback:1}))),moving={...a.votes};let exhausted=a.exhausted,moved=0;
      if(a.eliminated&&a!==b) Object.entries(a.transfers).forEach(([id,n])=>{
        const k=Math.floor(n*u);moved+=k;if(id==='__exhausted')exhausted+=k;else moving[id]+=k;
      });
      if(a.eliminated&&a!==b)moving[a.eliminated]-=moved;
      const p=K.progress(s.p,{i:3,n:8});P.leaf(ctx,"box",'card',() => K.paint(ctx,{p,anchor:[836,386],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][(K.hot(s.highlight,{id:'irv'}))?1:0],x:-396,y:-239,w:792,h:478})));
      {[
        ["label-instant-runoff-irv-1-seat",'Instant runoff (IRV) · 1 seat',468,196,p,{}],
        ["label-text",'Round '+(ri+1),494,254,p,{}],
        ["label-text",u<1?'Transfer':'Round '+(a===b?ri+1:ri+2),929,254,p,{}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
      ids.forEach((id,i)=>{ return P.part(ctx,'vote-'+id,'group',() => {
        const y=315+i*57,q=K.progress(s.p,{i:i+3,n:8});
        if(q>0){ctx.save();ctx.globalAlpha*=F.ease.out(q);K.marker(ctx,{x:480,y:y-13,rx:7*F.ease.back(q),fill:col[i],isolate:false});K.marker(ctx,{x:916,y:y-13,rx:7*F.ease.back(q),fill:col[i],isolate:false});ctx.restore();}
        {[
        ["label-text",id+'  '+a.votes[id],501,y,q,{}],
        ["label-text",id+'  '+moving[id],938,y,q,{}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
      }); });
      const destinations=Object.keys(a.transfers).filter(id=>id!=='__exhausted');
      if(a.eliminated&&destinations.length===1){
        const from=ids.indexOf(a.eliminated),to=ids.indexOf(destinations[0]);
        const pts=[[685,302+from*57],[785,302+from*57],[785,302+to*57],[889,302+to*57]];
        P.leaf(ctx,"line",'edge',() => H.edge(ctx,pts,K.progress(s.p,{i:6,n:8}),s.t,K.hot(s.highlight,{id:a.eliminated})));
        if(u>0&&u<1) {const q=F.at(F.poly(pts),u);P.leaf(ctx,"detail",'mark',() => F.glow(ctx,q[0],q[1],24,C.amber,0.7));P.leaf(ctx,"dot",'mark',() => K.marker(ctx,{x:q[0],y:q[1],rx:6,fill:C.amberCore,isolate:false}));}
      }
      {
        const transfer=a.eliminated?'Eliminate '+a.eliminated+'; reassign next choices.':'No elimination needed in this round.';
        if(s.labels) P.leaf(ctx,"label-text",'label',() => K.scope(ctx,{...H.row,label:transfer},()=>
        K.text(ctx,{text:transfer,x:468,y:491,p:K.progress(s.p,{i:6,n:8})})));
        const final=u===1&&b===rounds[rounds.length-1];
        const message=final&&result.irv.winner?result.irv.winner+' wins: '+b.votes[result.irv.winner]+' of '+b.active+' active votes':final&&result.irv.status==='tie'?'Elimination tie: rule needed':final&&result.irv.status==='exhausted'?'All remaining ballots exhausted':'Transfers completed: '+moved;
        if (s.labels) P.leaf(ctx,"label-text",'label',() => K.scope(ctx,{...H.row,label:message},()=>
        K.text(ctx,{text:message,x:468,y:545,p:K.progress(s.p,{i:7,n:8}),color:C.amber})));
        if (s.labels) P.leaf(ctx,"label-text",'label',() => { const text='Exhausted ballots: '+exhausted; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:468,y:596,p:K.progress(s.p,{i:7,n:8}),...H.dim})); });
      }
    }
    if(s.labels) P.leaf(ctx,"label",'label',() => (['FPTP / list PR use first choices; IRV uses the full rankings.',
      'Simplified: 1 seat for FPTP / IRV; multiple seats for list PR.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:656+i*42,p:K.progress(s.p,{i:7,n:8}),...H.dim}))));
    return result;
    });
  }
  K.register('govElections',{draw,count,ballots,candidates});
})();
