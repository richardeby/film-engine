/* EXPLAIN.worldsPolitics.draw(ctx,V,{dispute=false,p,t,alpha,labels,
   highlight,parts,only,except}). Fictional institutional power network.
   Directed arrows label authority/resources; the dashed line is a negotiated
   toll bargain, or its dispute. Equal card size is NOT a power score.
   Parts: council, guild, watch, appoints, funds, bargain; cards own labels.
   t animates symbolic directed resource/influence cues, not measured flows. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,C=window.FLAT.C;
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{
    H.heading(ctx,s,'Who holds which kind of power?','Fictional relationships · card size is not a power score');
    H.edge(ctx,s,'bargain',[[390,268],[880,268]],{arrow:false,dash:[9,9],motion:false,color:s.dispute?C.coral:C.blueLt,label:s.dispute?'Toll dispute':'Toll bargain',x:635,y:225,width:450});
    H.edge(ctx,s,'appoints',[[235,410],[235,526],[467,526]],{label:'appoints',x:340,y:479,width:300});
    H.edge(ctx,s,'funds',[[1040,410],[1040,526],[813,526]],{label:'funds',x:940,y:479,width:280,color:C.tealLt,phase:.4});
    H.card(ctx,s,'council',70,250,315,160,'Council','Makes law',C.teal);
    H.card(ctx,s,'guild',895,250,315,160,'Pass guild','Holds credit',C.blue);
    H.card(ctx,s,'watch',480,457,320,172,'Pass watch','Guards gate',C.teal);
  });}
  H.register('worldsPolitics',{draw});
})();
