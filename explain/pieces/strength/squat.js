/* EXPLAIN.squat.draw(ctx,V,{p,t,phase:0..1,labels,highlight,alpha}).
   phase: bottom -> standing; see compoundLift.js for shared states/limits. */
(function(){'use strict';const E=window.EXPLAIN;E.strengthHelpers.register('squat',{draw:(c,v,o={})=>E.compoundLift.draw(c,v,Object.assign({},o,{lift:'squat'})),pose:(p)=>E.compoundLift.pose('squat',p)});})();
