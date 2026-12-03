/* EXPLAIN.deadlift.draw(ctx,V,{p,t,phase:0..1,labels,highlight,alpha}).
   phase: floor -> standing; see compoundLift.js for shared states/limits. */
(function(){'use strict';const E=window.EXPLAIN;E.strengthHelpers.register('deadlift',{draw:(c,v,o={})=>E.compoundLift.draw(c,v,Object.assign({},o,{lift:'deadlift'})),pose:(p)=>E.compoundLift.pose('deadlift',p)});})();
