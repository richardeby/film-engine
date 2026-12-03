/* EXPLAIN.pullUp.draw(ctx,V,{p,t,phase:0..1,labels,highlight,alpha}).
   phase: straight-elbow dead hang -> chin over bar; side view. See compoundLift.js. */
(function(){'use strict';const E=window.EXPLAIN;E.strengthHelpers.register('pullUp',{draw:(c,v,o={})=>E.compoundLift.draw(c,v,Object.assign({},o,{lift:'pullUp'})),pose:(p)=>E.compoundLift.pose('pullUp',p)});})();
