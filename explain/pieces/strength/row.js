/* EXPLAIN.row.draw(ctx,V,{p,t,phase:0..1,labels,highlight,alpha}).
   phase: arms down -> lower ribs; see compoundLift.js for shared states/limits. */
(function(){'use strict';
const E=window.EXPLAIN, K=E.kit;K.register('row',{draw:(c,v,o={})=>E.compoundLift.draw(c,v,Object.assign({},o,{lift:'row'})),pose:(p)=>E.compoundLift.pose('row',p)});})();
