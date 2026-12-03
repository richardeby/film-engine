/* EXPLAIN.intelEnigma.draw(ctx,V,{p,t,labels,highlight,signal,letter,positions,title})
   Frozen three-rotor signal path, not a full machine emulator. positions: [left,middle,right]
   offsets 0..25 AFTER stepping, rings AAA; rotors I/II/III, reflector B, identity plugboard.
   letter A-Z; signal 0..1 traces forward then return (defaults to t/8, clamped).
   highlight: 'plugboard'|'right'|'middle'|'left'|'reflector'|'lamp'.
   trace(letter,positions) -> {input,output,forward,backward,positions}; symbols remain with labels=false. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const rotors=['EKMFLGDQVZNTOWYHXUSPAIBRCJ','AJDKSIRUXBLHWTMCQGZNPYFVOE','BDFHJLCPRTXVZNYEIWGAKMUSQO'];
  const reflector='YRUHQSLDPXNGOKMIEBFZCWVJAT';
  function trace(letter='A',positions=[0,0,0]){
    const pos=[0,1,2].map(i=>F.mod(Math.round(H.num(Array.isArray(positions)?positions[i]:0,0)),26));
    let n=A.indexOf(String(letter).toUpperCase()[0]);if(n<0)n=0;
    const input=A[n],forward=[n];
    for(const i of [2,1,0]){n=F.mod(A.indexOf(rotors[i][F.mod(n+pos[i],26)])-pos[i],26);forward.push(n);}
    n=A.indexOf(reflector[n]);const backward=[n];
    for(const i of [0,1,2]){n=F.mod(rotors[i].indexOf(A[F.mod(n+pos[i],26)])-pos[i],26);backward.push(n);}
    return {input,output:A[n],forward,backward,positions:pos};
  }
  H.register('intelEnigma',(ctx,o)=>{
    const r=trace(o.letter||'A',o.positions),u=F.clamp(H.num(o.signal,o.t/8));
    H.heading(ctx,o,'Enigma: out through the rotors, then back','Three-rotor model • one frozen keypress • wiring simplified');
    const xs=[300,505,710,915,1130],ids=['plugboard','right','middle','left','reflector'];
    xs.forEach((x,i)=>window.EXPLAIN.parts.part(ctx,String(ids[i]),'group',()=> (H.item(ctx,x,370,window.EXPLAIN.parts.progress(H.part(o,i,5)),()=>{
      H.box(ctx,-70,-148,140,282,C.ink,H.on(o,ids[i])?C.coral:C.tealDk);
      if(i>0&&i<4){
        for(let j=0;j<9;j++){H.circle(ctx,-53,-109+j*26,3,C.tealLt);H.circle(ctx,53,-109+j*26,3,C.tealLt);}
        H.line(ctx,[[-43,-94],[43,-40],[-43,16],[43,68]],C.dusk,2);
      }else H.icon(ctx,i===0?'process':'mail',0,0,70,C.tealLt,o.t);
      if(o.labels){
        H.text(ctx,['Plugboard','III','II','I','Reflector'][i],0,-177,1,{align:'center'});
        if(i>0&&i<4) H.text(ctx,'Rotor',0,176,1,{align:'center',color:C.textDim});
      }
    }))));
    window.EXPLAIN.parts.part(ctx,String("key"),'region',()=> (H.item(ctx,100,290,o.p,()=>{H.circle(ctx,0,0,39,C.tealDk);H.text(ctx,r.input,0,16,1,{size:48,align:'center'});})));
    window.EXPLAIN.parts.part(ctx,String("lamp"),'region',()=> (H.item(ctx,100,465,o.p,()=>{
      if(u>=1)window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx,0,0,64,C.amber,0.35+0.08*Math.sin(o.t*3))));
      H.circle(ctx,0,0,39,H.on(o,'lamp')?C.coral:u>=1?C.amber:C.navy);H.text(ctx,r.output,0,16,1,{size:48,align:'center',color:u>=1?C.ink:C.textDim});
    })));
    const outgoing=[[146,290],[300,290],[505,290],[710,290],[915,290],[1130,290],[1130,447]];
    const incoming=[[1130,447],[915,447],[710,447],[505,447],[300,447],[147,465]];
    H.flow(ctx,outgoing,o.p,o.t,false);H.flow(ctx,incoming,o.p,o.t,false);
    if(o.p>0.99){
      window.EXPLAIN.parts.leaf(ctx,String("glowStroke"),'mark',()=> (F.glowStroke(ctx,F.sub(F.poly(outgoing),0,Math.min(1,u*2)),C.amber,4,0.85)));
      if(u>0.5)window.EXPLAIN.parts.leaf(ctx,String("glowStroke"),'mark',()=> (F.glowStroke(ctx,F.sub(F.poly(incoming),0,(u-0.5)*2),C.coral,4,0.8)));
    }
    if(o.labels){
      window.EXPLAIN.parts.fragment(ctx,String('key'),'region',null,()=> (H.text(ctx,'Key',100,222,o.p,{align:'center'})));window.EXPLAIN.parts.fragment(ctx,String('lamp'),'region',null,()=> (H.text(ctx,'Lamp',100,546,o.p,{align:'center'})));
      H.text(ctx,'Forward',396,262,o.p,{color:C.amber});H.text(ctx,'Return',396,493,o.p,{color:C.coral});
      H.text(ctx,r.input+' → '+r.output+'  •  A letter never encrypts to itself',64,607,o.p);
    }
    H.note(ctx,o,'Fixed offsets; rings AAA; no plug swaps. Stepping is not animated.');
  },{trace,rotors,reflector});
})();
