/* Hiring contact sheet: eleven fully built stills, one per piece. */
(function(){'use strict';const names=["hiringStructured","hiringQuestionTypes","hiringStar","hiringHalo","hiringSimilarToMe","hiringScorecard","hiringAts","hiringSourcing","hiringPipeline","hiringTimeToHire","hiringAdverseImpact"],times=[0,0,6,7,6,5,9,6,0,8,0];
window.SCENE={explain:true,fps:24,duration:11/24,draw(ctx,t,frame){const i=Math.max(0,Math.min(10,Math.floor(Number.isFinite(frame)?frame:0)));window.FLAT.ground(ctx,1280,720,0);window.EXPLAIN[names[i]].draw(ctx,{ox:0,oy:0,s:1},{p:1,t:times[i],labels:true});},info(){return {kind:'asset review stills',pieces:names};}};
})();
