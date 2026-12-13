/* EXPLAIN.musicPitch.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   A4=440 Hz standard reference and A5=880 Hz, shared 4/440-second window.
   t drives a sampling cursor at 1/440 real time; curves are pressure vs time,
   arbitrary equal amplitudes, not air-particle paths or measured instruments.
   Parts: title, a4/{axis,wave,cursor,name,frequency}, a5/{...}, time-axis, ratio, note.
   sample(seconds) returns the two unit-amplitude sine values and frequencies. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  function sample(seconds=0){const t=K.num(seconds);return {a4:Math.sin(F.TAU*440*t),a5:Math.sin(F.TAU*880*t),f4:440,f5:880};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    H.title(ctx,o,'Pitch and frequency','Standard reference: A4 = 440 Hz • A5 is one octave above.');
    const x=360,w=820,duration=4/440,u=F.mod(H.time(o),4)/4;
    [['a4',440,280,C.tealLt],['a5',880,475,C.blueLt]].forEach(([id,f,y,color])=>H.part(ctx,o,id,'group',()=>{
      H.part(ctx,o,'axis','axis',(p)=>H.line(ctx,[[x,y],[x+w,y]],F.rgba(C.textDim,.35),2,p));
      H.part(ctx,o,'wave','edge',(p,hot)=>{const pts=Array.from({length:353},(_,i)=>[x+w*i/352,y-52*Math.sin(F.TAU*f*duration*i/352)]);H.line(ctx,pts,H.color(color,hot),5,p);});
      H.part(ctx,o,'cursor','mark',(p,hot)=>{const sx=x+w*u,sy=y-52*sample(duration*u)[id];H.line(ctx,[[sx,y-65],[sx,y+65]],C.amber,2,p);H.dot(ctx,sx,sy,8,H.color(C.amber,hot),p);});
      H.text(ctx,o,'name',id.toUpperCase(),72,y-15,{size:48,color});
      H.text(ctx,o,'frequency',f+' Hz',72,y+38);
    }));
    H.part(ctx,o,'time-axis','axis',(p)=>{
      H.arrow(ctx,[360,565],[1180,565],C.textDim,p);
      H.text(ctx,o,'start','0',360,610);H.text(ctx,o,'end','9.09 ms',1180,610,{align:'right'});
      H.text(ctx,o,'label','Time',770,610,{align:'center'});
    });
    (H.annotationEnabled(o, "octave-calculation") ? H.text(ctx,o,'ratio','880 / 440 = 2',770,185,{align:'center',color:C.amber}) : undefined);
    H.note(ctx,o,'Pressure vs time • schematic sine waves • cursor slowed ×440');
  });}
  K.register('musicPitch',{draw,sample});
})();
