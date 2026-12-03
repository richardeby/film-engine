/* EXPLAIN.overheadPress.draw(ctx,V,{p,t,phase:0..1,labels,highlight,alpha}).
   phase: shoulder rack -> overhead; see compoundLift.js for shared states/limits. */
(function(){'use strict';const E=window.EXPLAIN;E.strengthHelpers.register('overheadPress',{draw:(c,v,o={})=>E.compoundLift.draw(c,v,Object.assign({},o,{lift:'overheadPress'})),pose:(p)=>E.compoundLift.pose('overheadPress',p)});})();
