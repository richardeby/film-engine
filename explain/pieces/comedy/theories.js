/* EXPLAIN.comedyTheories.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight,
   parts,only,except}). V maps a 1280x720 artboard. highlight: any captured ID,
   e.g. incongruity, benign-violation, superiority, relief (string/array/map).
   Four theories side by side; relief explicitly historical. t moves a reading
   marker in the incongruity diagram. Symbolic diagrams are not measured models.
   All groups own their captions and movable diagram components. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    H.heading(ctx,s,'Four theories of humour','Theories overlap; none explains every laugh.');
    const cards=[
      ['incongruity','Incongruity–resolution',56,135,'Unexpected, then\nreinterpreted'],
      ['benign-violation','Benign violation',656,135,'Violation + benign\nat the same time'],
      ['superiority','Superiority',56,391,'Feeling above\nsomeone else'],
      ['relief','Relief · historical',656,391,'Tension released\n(historical view)']
    ];
    cards.forEach(([id,title,x,y,caption],i)=>H.part(ctx,{...s,p:F.stagger(s.p,i,4,.32)},id,'card',a=>{
      H.box(ctx,a,x,y,568,220,i%2?C.blue:C.teal);
      H.text(ctx,a,'name',a.labels === false && id==='relief' ? 'Relief' : title,x+24,y+48,{size:38,weight:600});
      H.text(ctx,a,'explanation',a.labels === false && id==='relief' ? caption.split('\n')[0] : caption,x+218,y+123,{size:36});
      H.part(ctx,a,'diagram','group',b=>{
        const cx=x+103,cy=y+144;
        if(id==='incongruity'){
          H.token(ctx,b,'unexpected',cx-40,cy-14,'square',25,C.blue);
          H.token(ctx,b,'new-frame',cx+65,cy-14,'circle',29,C.teal);
          H.arrow(ctx,b,'reinterpret',[[cx-7,cy+29],[cx+34,cy+29]],C.amber);
          H.marker(ctx,b,'reading-marker',[[cx-7,cy+29],[cx+34,cy+29]],F.mod(s.t*.2,1));
        }else if(id==='benign-violation'){
          for(const [key,dx,col] of [['violation',-27,C.blue],['benign',27,C.teal]])
            H.part(ctx,b,key,'region',d=>H.paint(ctx,d,()=>{
              ctx.fillStyle=F.rgba(H.color(d,col),.65);ctx.beginPath();ctx.arc(cx+dx,cy-5,54,0,F.TAU);ctx.fill();
            }));
          H.dot(ctx,b,'coexistence',cx,cy-5,13,C.amber);
        }else if(id==='superiority'){
          H.part(ctx,b,'comparison','region',d=>H.paint(ctx,d,()=>{
            ctx.fillStyle=H.color(d,C.blue);ctx.fillRect(cx-65,cy+19,45,25);ctx.fillRect(cx+25,cy-6,45,50);
          }));
          H.dot(ctx,b,'other',cx-43,cy-2,18,C.blueLt);H.dot(ctx,b,'self',cx+47,cy-27,18,C.tealLt);
        }else{
          const coil=Array.from({length:9},(_,j)=>[cx-75+j*11,cy+(j%2?-19:19)]);
          H.line(ctx,b,'tension',coil,C.blueLt,4);
          H.arrow(ctx,b,'release',[[cx+34,cy],[cx+80,cy]],C.amber);
        }
      });
    }));
  });}
  H.register('comedyTheories',draw);
})();
