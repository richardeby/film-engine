/* EXPLAIN.craftIambic.draw(ctx,V,{p,t,alpha,labels,highlight})
   Iambic pentameter as a transformation: ten plain syllables of one line group
   into five two-syllable feet, then the second syllable of each foot rises,
   one foot at a time (da-DUM x 5). Line: Shakespeare, Sonnet 12, line 1.
   Bar height is a schematic stress mark, not measured loudness.
   Source: craft fact ledger C001-C009. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const words=['When','I','do','count','the','clock','that','tells','the','time'];
  const stages=[{label:'Ten plain syllables',transition:'Grouping into pairs'},
    {label:'Five pairs: five feet',transition:'The second beat of each foot rises'},
    {label:'Five da-DUM feet: iambic pentameter'}];
  const BASE=540,PLAIN=150,LOW=70,HIGH=330,BAR=64;
  // Equal spacing first; then each pair closes up and the feet separate.
  const even=i=>90+i*122.2;
  const paired=i=>{const k=Math.floor(i/2);return 90+k*253+(i%2)*88;};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Iambic pentameter');
    M.transformation(ctx,o.clock,{stages,hold:2,draw(c,s){
      const group=s.from===0?s.p:1, rise=k=>s.from===2?1:s.from===1?H.sub(s.p,k,5):0;
      H.stage(c,o,s.label);
      if(o.labels)H.part(c,o,'source','label',hot=>H.text(c,'Shakespeare, Sonnet 12, line 1',1216,124,{color:hot||C.textDim,align:'right'}));
      const x=i=>F.lerp(even(i),paired(i),group);
      // The foot brackets start as one unbroken rule and split in place.
      H.part(c,o,'feet','bracket',hot=>{for(let k=0;k<5;k++){
        const a=F.lerp(even(2*k)-55,paired(2*k)-44,group), b=F.lerp(k<4?even(2*k+2)-55:even(9)+55,paired(2*k+1)+44,group);
        K.path(c,{points:[[a,632],[b,632]],stroke:hot||C.blueLt,width:5,cap:'round',isolate:true});
      }});
      H.part(c,o,'baseline','axis',hot=>K.path(c,{points:[[52,BASE],[1228,BASE]],stroke:hot||C.tealDk,width:3,isolate:true}));
      words.forEach((word,i)=>{
        const k=Math.floor(i/2),strong=i%2===1,r=rise(k);
        const h=strong?F.lerp(PLAIN,HIGH,r):F.lerp(PLAIN,LOW,r);
        H.part(c,o,'syllable-'+(i+1),'bar',hot=>{
          K.box(c,{x:x(i)-BAR/2,y:BASE-h,w:BAR,h,radius:10,fill:hot||(strong?H.mix(C.teal,C.amber,r):H.mix(C.teal,C.tealDk,r)),stroke:null,isolate:true});
          H.text(c,word,x(i),596,{align:'center',color:hot||(strong?H.mix(C.text,C.amber,r):C.text),weight:strong&&r>.5?700:500});
        },i);
      });
    }});
    H.note(ctx,o,'Bar height marks stress (schematic, not loudness).');
  });}
  K.register('craftIambic',{draw});
})();
