/* EXPLAIN.qcompHardware.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Four representative families, symbolic drawings (not layouts or scale).
   t animates an editorial control marker only; no performance comparison.
   Parts: superconducting/{circuit/junction,control},ions/{trap/ion-0..2,
   control},photonics/{rails,photon,splitter},neutral-atoms/{trap-0/atom..trap-3/atom,
   control}; cards own all labels, traps own atoms/ions. Encodings: circuit
   and ion levels, optical path modes, neutral-atom internal levels.
   One photonic encoding is illustrated; encodings/control schemes vary.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,F=window.FLAT,C=F.C,R=EX.kit;
  function draw(ctx,V,o={}){
    const s=K.begin(ctx,V,o);try{
      K.header(ctx,s,'Four ways to build qubits','Representative encodings and controls • no ranking');
      const pulse=(Math.sin(s.t*2)+1)/2;
      const rows=[['superconducting','Superconducting',56,160,'Circuit levels','Microwave control'],['ions','Trapped ions',656,160,'Ion levels','Laser / microwave'],['photonics','Photonics',56,406,'Light modes','Optical networks'],['neutral-atoms','Neutral atoms',656,406,'Atom levels','Optical tweezers']];
      rows.forEach(([id,title,x,y,a,b])=>K.part(ctx,s,id,'card',q=>{
        K.box(ctx,q,x,y,568,220,C.navy);K.content(ctx,q,'heading',title,x+24,y+48,40,C.tealLt);
        K.content(ctx,q,'encoding',a,x+221,y+122,36);K.content(ctx,q,'controls',b,x+221,y+175,36,C.textDim);
        const cx=x+105,cy=y+140;
        if(id==='superconducting'){
          K.part(ctx,q,'circuit','region',r=>{
            K.line(ctx,r,[[cx-62,cy-45],[cx+62,cy-45],[cx+62,cy+45],[cx+10,cy+45]],C.tealLt,4);
            K.line(ctx,r,[[cx-10,cy+45],[cx-62,cy+45],[cx-62,cy-45]],C.tealLt,4);
            K.line(ctx,r,[[cx-10,cy+25],[cx-10,cy+65]],C.blueLt,4);K.line(ctx,r,[[cx+10,cy+25],[cx+10,cy+65]],C.blueLt,4);
            K.part(ctx,r,'junction','node',u=>{K.box(ctx,u,cx-13,cy-58,26,26,C.blue,3);K.line(ctx,u,[[cx-9,cy-54],[cx+9,cy-36]],C.text,3);K.line(ctx,u,[[cx+9,cy-54],[cx-9,cy-36]],C.text,3);});
          });
          K.part(ctx,q,'control','mark',r=>K.dot(ctx,r,cx+62,cy,5+3*pulse,C.amber));
        }else if(id==='ions'){
          K.part(ctx,q,'trap','region',r=>{
            K.box(ctx,r,cx-78,cy-45,156,15,C.tealDk,4);K.box(ctx,r,cx-78,cy+30,156,15,C.tealDk,4);
            for(let j=0;j<3;j++)K.part(ctx,r,'ion-'+j,'node',u=>K.dot(ctx,u,cx-50+50*j,cy,12,C.blueLt));
          });
          K.part(ctx,q,'control','edge',r=>K.line(ctx,r,[[cx-60,cy-65],[cx,cy]],C.amber,3+2*pulse));
        }else if(id==='photonics'){
          K.part(ctx,q,'rails','edge',r=>{K.line(ctx,r,[[cx-78,cy-27],[cx+78,cy-27]],C.tealLt,4);K.line(ctx,r,[[cx-78,cy+27],[cx+78,cy+27]],C.tealLt,4);});
          K.part(ctx,q,'splitter','node',r=>K.line(ctx,r,[[cx-20,cy+48],[cx+20,cy-48]],C.blueLt,7));
          K.part(ctx,q,'photon','mark',r=>K.dot(ctx,r,cx-52,cy-27,9+2*pulse,C.amber));
        }else{
          for(let j=0;j<4;j++){
            const px=cx-38+(j%2)*76,py=cy-30+Math.floor(j/2)*60;
            K.part(ctx,q,'trap-'+j,'region',r=>{
              K.ring(ctx,r,px,py,23,C.teal,3);
              K.part(ctx,r,'atom','node',u=>K.dot(ctx,u,px,py,9,C.blueLt));
            });
          }
          K.part(ctx,q,'control','mark',r=>K.line(ctx,r,[[cx-82,cy-70],[cx-38,cy-30]],C.amber,3+2*pulse));
        }
      }));
      K.note(ctx,s,'Symbols, not device blueprints. Controls and encodings vary.');
    }finally{ctx.restore();}
  }
  R.register('qcompHardware',{draw});
})();
