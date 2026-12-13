/* EXPLAIN.dreamsLucidity.draw(ctx,V,{p,t,alpha,labels,highlight,animate,
   awareness=1}) — awareness 0..1 reveals recognizing the dream; 0 is an
   ordinary dream illustration. It never denotes waking or degree of control.
   Parts: dream/{island-1,island-2,moon,awareness/{bubble,label}}, sleeper,
   definition, control-note. Floating islands are invented dream imagery. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    H.part(ctx,'dream','group',o,q=>{
      H.box(ctx,205,155,900,350,H.color(o,'dream',C.indigo),q,55);
      H.oval(ctx,230,525,14,14,C.blueLt,q);H.oval(ctx,208,555,8,8,C.blueLt,q);
      [0,1].forEach(i=>H.part(ctx,'island-'+(i+1),'region',o,z=>{
        const xx=350+i*230,yy=340-i*70+Math.sin(H.time(o)*.8+i)*7;
        H.oval(ctx,xx,yy,98,23,H.color(o,'island-'+(i+1),C.teal),z);
        H.line(ctx,[[xx,yy-3],[xx,yy-65]],C.tealLt,10,z);
        H.oval(ctx,xx,yy-82,32,34,C.tealLt,z);
      }));
      H.part(ctx,'moon','mark',o,z=>H.oval(ctx,425,220,28,28,C.amber,z));
      H.part(ctx,'awareness','group',o,()=>{
        const a=K.unit(o.awareness),state=Object.assign({},o,{p:K.unit(o.p)*a});
        H.part(ctx,'bubble','region',state,z=>{
          H.box(ctx,735,215,320,165,H.color(o,'awareness',C.tealDk),z,28);
          H.line(ctx,[[760,380],[745,409],[790,380]],C.tealLt,4,z);
        });
        H.lines(ctx,'label',["I'm",'dreaming'],895,280,state,{align:'center',size:44,color:C.amberCore});
      });
    });
    H.sleeper(ctx,'sleeper',95,540,250,o);
    H.annotation(ctx,'definition',K.unit(o.awareness)>0?'Awareness while dreaming':'A dream without recognizing it',785,566,o,{align:'center',size:40});
    H.annotationLines(ctx,'control-note',['Dream control is possible,','but is not required for lucidity.'],785,628,o,{align:'center',color:C.textDim});
  });}
  K.register('dreamsLucidity',{draw});
})();
