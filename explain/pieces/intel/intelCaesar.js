/* EXPLAIN.intelCaesar.draw(ctx,V,{p,t,labels,highlight,shift,letter,title})
   shift: integer (default 3, normalized mod 26); letter: A-Z (default A).
   highlight: letter index 0..25. encode(text,shift) preserves non-A-Z symbols.
   Alphabet symbols remain when labels=false. A teaching wheel, not an artifact replica. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ',K=EX.kit;
  const shiftOf=n=>F.mod(Math.round(K.num(n,3)),26);
  const encode=(text,shift=3)=>String(text).toUpperCase().replace(/[A-Z]/g,c=>A[F.mod(A.indexOf(c)+shiftOf(shift),26)]);
  H.register('intelCaesar',(ctx,o)=>{
    const shift=shiftOf(o.shift), n=A.indexOf(String(o.letter||'A').toUpperCase()[0]), k=n<0?0:n;
    const time=o.clock,point=(i,r)=>{const a=i/26*F.TAU-Math.PI/2;return [310+Math.cos(a)*r,390+Math.sin(a)*r];};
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
      H.text(ctx,A[k]+'  →  '+encode(A[k],shift),680,510,o.p,{size:72,color:H.ink(C.textDim,C.text,F.seg(time,14.1,14.6))});
      H.text(ctx,'Wraps around after Z',644,600,o.p,{color:C.textDim});
    }
    H.note(ctx,o,'Teaching wheel; a Caesar substitution does not require a wheel.');
    window.EXPLAIN.parts.fragment(ctx,'wheel','region',null,()=>{
      // Enter the inner alphabet at the same letter, then add the fixed shift.
      EX.motion.mover(ctx,time,{start:1.3,end:4,path:[point(k,215),point(k-shift,156)]});
      const count=Math.max(1,shift),step=6/count;
      for(let i=0;i<count;i++){
        const from=k-shift+(shift?i:0),to=from+(shift?1:0),start=4.3+i*step;
        const route=Array.from({length:9},(_,j)=>point(from+(to-from)*j/8,156));
        EX.motion.mover(ctx,time,{start:start,end:start+step*.78,path:route});
        const [x,y]=point(to,156);EX.motion.arrival(ctx,F.seg(time,start+step*.78,(start+step*.78)+.3),[x-26,y-26,52,52]);
      }
      ctx.save();ctx.font=F.font(72);
      const resultX=680+ctx.measureText(A[k]+'  →  ').width+ctx.measureText(encode(A[k],shift)).width/2;
      ctx.restore();
      EX.motion.mover(ctx,time,{start:10.7,end:14.1,path:[point(k,156),[570,390],[610,476],[resultX,486]],label:encode(A[k],shift)});
      EX.motion.arrival(ctx,F.seg(time,14.1,(14.1)+.3),[666,447,350,78]);
    });
  },{alphabet:A,encode});
})();
