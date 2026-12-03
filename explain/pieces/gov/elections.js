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
  const EX=window.EXPLAIN,K=EX.govKit,F=window.FLAT,C=F.C;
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
    const s=K.begin(ctx,V,o),ids=o.candidates||candidates,profile=o.ballots||ballots,nSeats=o.seats===undefined?10:o.seats;
    let result,error='';
    try {
      result=count(profile,ids,nSeats);
      if(ids.length!==3||ids.some(id=>id.length>3)||profile.length>4||nSeats>20) error='Display: 3 short IDs, up to 4 groups and 20 seats.';
      if(!result.total)error='Add at least one ballot to display a result.';
    } catch(e) {error=e.message;}
    if(error) {window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'Election data needs attention',error)));K.end(ctx);return {error};}
    const method=['fptp','pr','irv'].includes(o.method)?o.method:'compare',col=[C.teal,C.blue,C.blueLt];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'One ballot set, three counting rules','Toy election: '+ids.join(', ')+' denote candidates or their parties.')));
    window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,48,147,360,478,window.EXPLAIN.parts.progress(K.part(s,1)),C.blue)));
     if (s.labels) window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,result.total+' ballots',76,196,window.EXPLAIN.parts.progress(K.part(s,1)),{size:40})));
    profile.forEach((b,i)=>{ return window.EXPLAIN.parts.part(ctx, String('ballot-profile-' + i), 'card', () => {
      const p=window.EXPLAIN.parts.progress(K.part(s,i+2)),y=223+i*95;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,66,y,324,85,p,C.teal)));
      {window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,b.n+' voters',85,y+34,p)));window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,b.rank.join(' > '),85,y+73,p,{color:C.textDim})));}
    }); });
    if(method==='compare'||method==='fptp') {
      const p=window.EXPLAIN.parts.progress(K.part(s,3));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,440,147,792,252,p,C.blue,K.hot(s,'fptp'))));
      window.EXPLAIN.parts.leaf(ctx, "label-first-past-the-post-1-seat", 'label', () => (K.text(ctx,'First-past-the-post · 1 seat',468,195,p)));
      ids.forEach((id,i)=>{ return window.EXPLAIN.parts.part(ctx, 'vote-'+id, 'group', () => {
        const y=246+i*56,q=window.EXPLAIN.parts.progress(K.part(s,i+3)),w=300*result.first[id]/result.total;
        window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.rect(ctx,534,y-24,w*F.ease.out(q),24,10,col[i])));
        {window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,id,474,y,q)));window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,String(result.first[id]),850,y,q,{align:'right'})));}
      }); });
      const winner=result.fptp.winners.length===1?result.fptp.winners[0]+' wins':'Tied';
      window.EXPLAIN.parts.leaf(ctx, "label-callout", 'label', () => (K.call(ctx,s,863,246,938,273,winner,result.fptp.votes+' votes',window.EXPLAIN.parts.progress(K.part(s,6)))));
    }
    if(method==='compare'||method==='pr') {
      const p=window.EXPLAIN.parts.progress(K.part(s,4)),y=method==='pr'?164:423;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,440,y,792,202,p,C.teal,K.hot(s,'pr'))));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,'List PR · '+nSeats+' seats',468,y+45,p)));
      let seat=0;ids.forEach((id,i)=>{ return window.EXPLAIN.parts.part(ctx, 'seats-'+id, 'group', () => {for(let j=0;j<result.pr.seats[id];j++){ const _partToken19 = window.EXPLAIN.parts.begin(ctx, 'seat-' + j, 'group'); try {
        const q=window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(K.part(s,5)),seat,nSeats,0.35));
        if(q>0){ctx.save();ctx.globalAlpha*=F.ease.out(q);window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (K.dot(ctx,482+seat*700/Math.max(1,nSeats-1),y+100,Math.min(15,280/nSeats)*(0.9+0.1*F.ease.back(q)),col[i])));ctx.restore();}seat++;
      } finally { window.EXPLAIN.parts.end(_partToken19); } }}); });
      if (s.labels) {window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,ids.map(id=>id+' '+result.pr.seats[id]).join('   ·   '),468,y+162,window.EXPLAIN.parts.progress(K.part(s,6)))));window.EXPLAIN.parts.leaf(ctx, "label-hare-quota", 'label', () => (K.text(ctx,'Hare quota',1204,y+162,window.EXPLAIN.parts.progress(K.part(s,6)),{align:'right',color:C.textDim})));}
    }
    if(method==='irv') {
      const rounds=result.irv.rounds,ri=F.clamp(Math.floor(K.num(o.round,0)),0,rounds.length-1),a=rounds[ri],b=rounds[ri+1]||a;
      const u=F.ease.inOut(F.clamp(K.num(o.transfer,1))),moving={...a.votes};let exhausted=a.exhausted,moved=0;
      if(a.eliminated&&a!==b) Object.entries(a.transfers).forEach(([id,n])=>{
        const k=Math.floor(n*u);moved+=k;if(id==='__exhausted')exhausted+=k;else moving[id]+=k;
      });
      if(a.eliminated&&a!==b)moving[a.eliminated]-=moved;
      const p=window.EXPLAIN.parts.progress(K.part(s,3));window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,440,147,792,478,p,C.blue,K.hot(s,'irv'))));
      {window.EXPLAIN.parts.leaf(ctx, "label-instant-runoff-irv-1-seat", 'label', () => (K.text(ctx,'Instant runoff (IRV) · 1 seat',468,196,p)));window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,'Round '+(ri+1),494,254,p)));window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,u<1?'Transfer':'Round '+(a===b?ri+1:ri+2),929,254,p)));}
      ids.forEach((id,i)=>{ return window.EXPLAIN.parts.part(ctx, 'vote-'+id, 'group', () => {
        const y=315+i*57,q=window.EXPLAIN.parts.progress(K.part(s,i+3));
        if(q>0){ctx.save();ctx.globalAlpha*=F.ease.out(q);window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (K.dot(ctx,480,y-13,7*F.ease.back(q),col[i])));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (K.dot(ctx,916,y-13,7*F.ease.back(q),col[i])));ctx.restore();}
        {window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,id+'  '+a.votes[id],501,y,q)));window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,id+'  '+moving[id],938,y,q)));}
      }); });
      const destinations=Object.keys(a.transfers).filter(id=>id!=='__exhausted');
      if(a.eliminated&&destinations.length===1){
        const from=ids.indexOf(a.eliminated),to=ids.indexOf(destinations[0]);
        const pts=[[685,302+from*57],[785,302+from*57],[785,302+to*57],[889,302+to*57]];
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,pts,window.EXPLAIN.parts.progress(K.part(s,6)),s.t,K.hot(s,a.eliminated))));
        if(u>0&&u<1) {const q=F.at(F.poly(pts),u);window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glow(ctx,q[0],q[1],24,C.amber,0.7)));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (K.dot(ctx,q[0],q[1],6,C.amberCore)));}
      }
      {
        const transfer=a.eliminated?'Eliminate '+a.eliminated+'; reassign next choices.':'No elimination needed in this round.';
        if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,transfer,468,491,window.EXPLAIN.parts.progress(K.part(s,6)))));
        const final=u===1&&b===rounds[rounds.length-1];
        const message=final&&result.irv.winner?result.irv.winner+' wins: '+b.votes[result.irv.winner]+' of '+b.active+' active votes':final&&result.irv.status==='tie'?'Elimination tie: rule needed':final&&result.irv.status==='exhausted'?'All remaining ballots exhausted':'Transfers completed: '+moved;
        if (s.labels) window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,message,468,545,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.amber})));
        if (s.labels) window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,'Exhausted ballots: '+exhausted,468,596,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.textDim})));
      }
    }
    if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['FPTP / list PR use first choices; IRV uses the full rankings.',
      'Simplified: 1 seat for FPTP / IRV; multiple seats for list PR.'],48,656,window.EXPLAIN.parts.progress(K.part(s,7)),{leading:42,color:C.textDim})));
    K.end(ctx);return result;
  }
  K.register('govElections',{draw,count,ballots,candidates});
})();
