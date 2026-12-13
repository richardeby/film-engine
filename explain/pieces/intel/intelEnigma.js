/* EXPLAIN.intelEnigma.draw(ctx,V,{p,t,labels,highlight,signal,letter,positions,title})
   Frozen three-rotor signal path, not a full machine emulator. positions: [left,middle,right]
   offsets 0..25 AFTER stepping, rings AAA; rotors I/II/III, reflector B, identity plugboard.
   letter A-Z; signal 0..1 traces forward then return (defaults to t/8, clamped).
   highlight: 'plugboard'|'right'|'middle'|'left'|'reflector'|'lamp'.
   trace(letter,positions) -> {input,output,forward,backward,positions}; symbols remain with labels=false. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ',K=EX.kit;
  const rotors=['EKMFLGDQVZNTOWYHXUSPAIBRCJ','AJDKSIRUXBLHWTMCQGZNPYFVOE','BDFHJLCPRTXVZNYEIWGAKMUSQO'];
  const reflector='YRUHQSLDPXNGOKMIEBFZCWVJAT';
  function trace(letter='A',positions=[0,0,0]){
    const pos=[0,1,2].map(i=>F.mod(Math.round(K.num(Array.isArray(positions)?positions[i]:0)),26));
    let n=A.indexOf(String(letter).toUpperCase()[0]);if(n<0)n=0;
    const input=A[n],forward=[n];
    for(const i of [2,1,0]){n=F.mod(A.indexOf(rotors[i][F.mod(n+pos[i],26)])-pos[i],26);forward.push(n);}
    n=A.indexOf(reflector[n]);const backward=[n];
    for(const i of [0,1,2]){n=F.mod(rotors[i].indexOf(A[F.mod(n+pos[i],26)])-pos[i],26);backward.push(n);}
    return {input,output:A[n],forward,backward,positions:pos};
  }
  H.register('intelEnigma',(ctx,o)=>{
    const r=trace(o.letter||'A',o.positions),time=Number.isFinite(o.signal)?F.clamp(o.signal)*16:o.clock;
    const lit=F.smooth(F.seg(time,14.1,14.7));
    H.heading(ctx,o,'Enigma: out through the rotors, then back','Three-rotor model • one frozen keypress • wiring simplified');
    const xs=[300,505,710,915,1130],ids=['plugboard','right','middle','left','reflector'];
    xs.forEach((x,i)=>window.EXPLAIN.parts.part(ctx,String(ids[i]),'group',()=> (H.item(ctx,x,370,window.EXPLAIN.parts.progress(H.part(o,i,5)),()=>{
      H.box(ctx,-70,-148,140,282,C.ink,H.on(o,ids[i])?C.coral:C.tealDk);
      if(i>0&&i<4){
        for(let j=0;j<9;j++){H.circle(ctx,-53,-109+j*26,3,C.tealLt);H.circle(ctx,53,-109+j*26,3,C.tealLt);}
        H.line(ctx,[[-43,-94],[43,-40],[-43,16],[43,68]],C.dusk,2);
      }else H.icon(ctx,i===0?'process':'mail',0,0,70,C.tealLt,o.t);
      EX.motion.arrival(ctx,F.seg(time,2.5+i*1.15,(2.5+i*1.15)+.3),[-70,-148,140,282]);
      if(i<4)EX.motion.arrival(ctx,F.seg(time,9.1+(3-i)*1.15,(9.1+(3-i)*1.15)+.3),[-70,-148,140,282]);
      if(o.labels){
        H.text(ctx,['Plugboard','III','II','I','Reflector'][i],0,-177,1,{align:'center'});
        if(i>0&&i<4) H.text(ctx,'Rotor',0,176,1,{align:'center',color:C.textDim});
      }
    }))));
    window.EXPLAIN.parts.part(ctx,String("key"),'region',()=> (H.item(ctx,100,290,o.p,()=>{H.circle(ctx,0,0,39,C.tealDk);H.text(ctx,r.input,0,16,1,{size:48,align:'center'});})));
    window.EXPLAIN.parts.part(ctx,String("lamp"),'region',()=> (H.item(ctx,100,465,o.p,()=>{
      if(lit>0)window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx,0,0,64,C.amber,.35*lit)));
      H.circle(ctx,0,0,39,H.on(o,'lamp')?C.coral:H.ink(C.navy,C.amber,lit));H.text(ctx,r.output,0,16,1,{size:48,align:'center',color:H.ink(C.textDim,C.ink,lit)});
      EX.motion.arrival(ctx,F.seg(time,14.1,(14.1)+.3),[-43,-43,86,86]);
    })));
    const outgoing=[[146,290],[300,290],[505,290],[710,290],[915,290],[1130,290],[1130,447]];
    const incoming=[[1130,447],[915,447],[710,447],[505,447],[300,447],[147,465]];
    H.line(ctx,outgoing,C.blueLt,2);H.line(ctx,incoming,C.blueLt,2);
    // One signal with a short dwell at every mapping; no rotor stepping.
    const nodes=[[146,290],[300,290],[505,290],[710,290],[915,290],[1130,290],
      [1130,447],[915,447],[710,447],[505,447],[300,447],[100,465]];
    const arrivals=[1.35,2.5,3.65,4.8,5.95,7.1,7.95,9.1,10.25,11.4,12.55,14.1];
    window.EXPLAIN.parts.leaf(ctx,String('glowStroke'),'mark',()=>{
      for(let i=0;i<6;i++)EX.motion.mover(ctx,time,{start:arrivals[i]+(i? .3:0),end:arrivals[i+1],path:nodes.slice(i,i+2)});
    });
    window.EXPLAIN.parts.leaf(ctx,String('glowStroke'),'mark',()=>{
      for(let i=6;i<11;i++)EX.motion.mover(ctx,time,{start:arrivals[i]+.3,end:arrivals[i+1],path:nodes.slice(i,i+2),label:i===10?r.output:undefined});
    });
    if(o.labels){
      window.EXPLAIN.parts.fragment(ctx,String('key'),'region',null,()=> (H.text(ctx,'Key',100,222,o.p,{align:'center'})));window.EXPLAIN.parts.fragment(ctx,String('lamp'),'region',null,()=> (H.text(ctx,'Lamp',100,546,o.p,{align:'center'})));
      H.text(ctx,'Forward',396,262,o.p,{color:C.amber});H.text(ctx,'Return',396,493,o.p,{color:C.coral});
      H.text(ctx,r.input+' → '+r.output+'  •  A letter never encrypts to itself',64,607,o.p);
    }
    H.note(ctx,o,'Fixed offsets; rings AAA; no plug swaps. Stepping is not animated.');
  },{trace,rotors,reflector});
})();
