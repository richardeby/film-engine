/* EXPLAIN.intelCaesar.draw(ctx,V,{p,t,labels,highlight,shift,letter,title})
   shift: integer (default 3, normalized mod 26); letter: A-Z (default A).
   highlight: letter index 0..25. encode(text,shift) preserves non-A-Z symbols.
   Alphabet symbols remain when labels=false. A teaching wheel, not an artifact replica. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const shiftOf=n=>F.mod(Math.round(H.num(n,3)),26);
  const encode=(text,shift=3)=>String(text).toUpperCase().replace(/[A-Z]/g,c=>A[F.mod(A.indexOf(c)+shiftOf(shift),26)]);
  H.register('intelCaesar',(ctx,o)=>{
    const shift=shiftOf(o.shift), n=A.indexOf(String(o.letter||'A').toUpperCase()[0]), k=n<0?0:n;
    H.heading(ctx,o,'Caesar shift wheel','A fixed substitution over the 26-letter Latin alphabet');
    window.EXPLAIN.parts.part(ctx,String("wheel"),'region',()=> (H.item(ctx,310,390,o.p,()=>{
      H.circle(ctx,0,0,239,C.ink);H.circle(ctx,0,0,183,C.tealDk);H.circle(ctx,0,0,125,C.navy);
      for(let i=0;i<26;i++){ const _part993=window.EXPLAIN.parts.begin(ctx,String('letter-'+A[i]),'cell');try{
        const a=i/26*F.TAU-Math.PI/2, q=window.EXPLAIN.parts.progress(H.part(o,i,26)), active=i===k||H.on(o,i);
        if(q<=0)continue;
        const x=Math.cos(a),y=Math.sin(a);
        if(active){H.circle(ctx,x*215,y*215,24,C.coral);H.circle(ctx,x*156,y*156,24,C.teal);}
        H.text(ctx,A[i],x*215,y*215+12,q,{align:'center',size:36});
        H.text(ctx,A[F.mod(i+shift,26)],x*156,y*156+12,q,{align:'center',size:36,color:active?C.text:C.tealLt});
        H.line(ctx,[[x*187,y*187],[x*194,y*194]],C.dusk,2);
      }finally{window.EXPLAIN.parts.end(_part993);}}
      H.icon(ctx,'process',0,0,75,C.tealLt,o.t);
    })));
    H.call(ctx,o,'Plaintext ring',485,265,644,218,o.p,'right',C.blueLt);
    H.call(ctx,o,'Ciphertext ring',458,362,644,314,o.p,'right',C.tealLt);
    if(o.labels){
      H.text(ctx,'Shift +'+shift,680,413,o.p,{size:44,color:C.amber});
      H.text(ctx,A[k]+'  →  '+encode(A[k],shift),680,510,o.p,{size:72});
      H.text(ctx,'Wraps around after Z',644,600,o.p,{color:C.textDim});
    }
    H.note(ctx,o,'Teaching wheel; a Caesar substitution does not require a wheel.');
  },{alphabet:A,encode});
})();
