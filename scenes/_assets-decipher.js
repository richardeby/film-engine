/* Lost writing contact sheet: six fully built stills, one per piece. */
(function(){'use strict';const names=['decLinearA','decLinearB','decRosetta','decAi','decVoynich','decConlang'];
window.SCENE={explain:true,fps:24,duration:6/24,draw(ctx,t,frame){const i=Math.max(0,Math.min(5,Math.floor(Number.isFinite(frame)?frame:0)));window.FLAT.ground(ctx,1280,720,0);window.EXPLAIN[names[i]].draw(ctx,{ox:0,oy:0,s:1},{p:1,t:0,labels:true});},info(){return {kind:'asset stills',pieces:names};}};
})();
