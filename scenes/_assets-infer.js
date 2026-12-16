/* Running AI models: finished, calm opening and middle of one mechanism. */
(function(){'use strict';const names=['inferPromptCache'],n=names.length,ps=[1,0,.5];
window.SCENE={explain:true,fps:24,duration:3*n/24,draw(ctx,t,frame){const f=Math.max(0,Math.min(3*n-1,Math.floor(Number.isFinite(frame)?frame:0)));window.FLAT.ground(ctx,1280,720,0);window.EXPLAIN[names[f%n]].draw(ctx,{ox:0,oy:0,s:1},{p:ps[Math.floor(f/n)],t:0,labels:true});},info(){return {kind:'asset stills',pieces:names};}};
})();
