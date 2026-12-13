/* EXPLAIN.qcompShor.draw(ctx,V,{p,t,alpha,labels,highlight,mode:'period'|'rsa',
     step:0..3}). Default mode period; step defaults to floor(t/2), holds at 3.
   model() returns two FIXED exact teaching examples: order of 2 mod 15 = 4,
   factors gcd(4-1,15)=3 and gcd(4+1,15)=5; RSA n=3233,e=17,d=2753.
   Step is an editorial emphasis, not simulated execution or wall-clock speed.
   Parts period: cycle/{power-0..4},order,factors/{minus,plus}; RSA:
   public,factors,private,links,algorithm. All own captions; title,note separate.
   Concept only: no QFT circuit, modular-exponentiation implementation, random
   retries, RSA padding, key-size/resource prediction, or real cryptanalysis.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,C=window.FLAT.C,R=EX.kit;
  function model(){return {N:15,a:2,period:4,residues:[1,2,4,8,1],factors:[3,5],rsa:{p:61,q:53,n:3233,phi:3120,e:17,d:2753}};}
  function draw(ctx,V,o={}){
    o=o||{};const s=K.begin(ctx,V,o);try{const m=model(),step=K.stage(o,4);
      if(o.mode==='rsa'){
        K.header(ctx,s,'Why factoring matters for RSA','Knowing the prime factors lets us recover a private key');
        const cards=[['public','Public key',['n = 3233','e = 17']],['factors','Factor n',['61 × 53','φ(n) = 3120']],['private','Private exponent',['d = 2753','e·d ≡ 1 mod φ(n)']]];
        cards.forEach((row,i)=>K.part(ctx,s,row[0],'card',q=>{
          const x=56+i*410;K.box(ctx,q,x,196,348,260,C.navy);
          K.content(ctx,q,'heading',row[1],x+174,249,36,C.tealLt,'center');
          row[2].forEach((line,j)=>K.content(ctx,q,'line-'+j,line,x+174,330+j*63,36,C.text,'center'));
        }));
        K.part(ctx,s,'links','edge',q=>{K.arrow(ctx,q,[[412,326],[455,326]]);K.arrow(ctx,q,[[822,326],[865,326]]);});
        K.part(ctx,s,'algorithm','group',q=>{
          K.text(ctx,q,'heading','Shor: quantum order finding + classical arithmetic',56,531,40,C.amberCore);
          K.text(ctx,q,'complexity','Polynomial in log N in the ideal quantum model.',56,583);
          K.text(ctx,q,'scale','RSA scale requires large fault-tolerant machines.',56,631,36,C.textDim);
        });
        K.note(ctx,s,'Tiny textbook RSA; no practical attack or runtime shown.');
      }else{
        K.header(ctx,s,'Shor connects periods to factors','Worked toy: N = 15, a = 2, with gcd(a, N) = 1');
        K.part(ctx,s,'cycle','group',q=>{
          K.text(ctx,q,'heading','Find the period of aˣ mod N',56,186,40,C.tealLt);
          m.residues.forEach((v,i)=>K.part(ctx,q,'power-'+i,'cell',r=>{
            const x=56+i*240;K.box(ctx,r,x,217,208,160,C.navy);
            K.content(ctx,r,'power','x = '+i,x+104,264,36,C.textDim,'center');
            K.content(ctx,r,'residue',v,x+104,342,60,i===4?C.amberCore:C.text,'center');
          }));
        });
        K.part(ctx,s,'order','row',q=>{
          K.content(ctx,q,'equation','2⁴ mod 15 = 1 → period r = 4',56,439,44,C.amberCore);
          K.text(ctx,q,'half','r is even; 2^(r/2) = 4 is not ±1 mod 15.',56,494);
        });
        K.part(ctx,s,'factors','group',q=>{
          [['minus','gcd(4 − 1, 15) = 3'],['plus','gcd(4 + 1, 15) = 5']].forEach((row,i)=>K.part(ctx,q,row[0],'card',r=>{
            const x=56+i*600;K.box(ctx,r,x,537,568,86,C.tealDk);K.content(ctx,r,'value',row[1],x+284,594,40,C.text,'center');
          }));
        });
        K.note(ctx,s,'A favorable toy choice; other bases may require retries.');
      }
      // A small owned marker selects conceptual beats; no implied quantum speed.
      K.part(ctx,s,'beat','mark',q=>{for(let i=0;i<4;i++)K.dot(ctx,q,1155+i*20,136,4,i===step?C.amber:C.blue);});
      return m;
    }finally{ctx.restore();}
  }
  R.register('qcompShor',{draw,model});
})();
