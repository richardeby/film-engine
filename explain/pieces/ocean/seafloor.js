/* EXPLAIN.seafloor.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight:'shelf'|'slope'|'rise'|'plain'|'ridge'|'trench'}).
   Composite basin section: a passive continental margin at left, a spreading
   ridge, then a trench. Not a real transect or a tectonic-motion simulation.
   anchor(name,V), profile (local points) support reuse and zooms. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const profile=[[60,287],[110,309],[250,315],[315,330],[400,465],[470,505],[560,525],[720,525],[790,423],[825,389],[845,405],[865,384],[900,441],[970,523],[1030,527],[1100,629],[1150,523],[1220,470]];
  const ANCH={shelf:[235,315],slope:[370,414],rise:[480,508],plain:[650,525],ridge:[845,400],trench:[1100,629]};

  function terrainParts(ctx,o){
    P.fragment(ctx,'water','region',null,()=>H.item(ctx,o,0,1,640,440,()=>{
      H.round(ctx,60,280,1160,360,F.rgba(C.blue,0.18),18);H.path(ctx,[[60,280],[1220,280]],C.tealLt,3);
    }));
    const sections=[['shelf',60,315],['slope',315,400],['rise',400,560],['plain',560,720],['ridge',720,970],['trench',970,1220]];
    const height=x=>{for(let i=1;i<profile.length;i++)if(x<=profile[i][0]){const a=profile[i-1],b=profile[i];return F.lerp(a[1],b[1],(x-a[0])/(b[0]-a[0]));}return profile.at(-1)[1];};
    for(const [id,left,right]of sections)P.fragment(ctx,id,'region',null,()=>H.item(ctx,o,0,1,640,440,()=>{
      const top=[[left,height(left)],...profile.filter(p=>p[0]>left&&p[0]<right),[right,height(right)]],poly=top.concat([[right,650],[left,650]]);
      P.outline(ctx,poly);H.path(ctx,poly,H.color(o,id,C.tealDk),1,true,true);
      for(let k=1;k<5;k++){
        const points=[];for(let x=left;x<=right;x+=4)points.push([x,Math.min(650,height(x)+k*19)]);points.push([right,Math.min(650,height(right)+k*19)]);
        H.path(ctx,points,F.rgba(C.tealLt,0.18),3);
      }
      for(let i=0;i<42;i++){const x=80+i*27,y=600+Math.sin(i*2.1)*30;if(x>=left&&x<right&&y>=height(x)&&y<=650)H.dot(ctx,x,y,2,F.rgba(C.blueLt,0.28));}
      H.path(ctx,top,C.tealLt,5);
    }));
  }
  function draw(ctx,V,options={}) {
    const o=K.state(options,{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,'The seafloor');
    (P.enabled(ctx)?terrainParts(ctx,o):P.part(ctx,String("terrain"),'region',()=> (H.item(ctx,o,0,1,640,440,()=> {
      H.round(ctx,60,280,1160,360,F.rgba(C.blue,0.18),18);
      H.path(ctx,[[60,280],[1220,280]],C.tealLt,3);
      H.path(ctx,profile.concat([[1220,650],[60,650]]),C.tealDk,1,true,true);
      ctx.save();ctx.beginPath();F.line(ctx,profile.concat([[1220,650],[60,650]]));ctx.closePath();ctx.clip();
      for(let k=1;k<5;k++) H.path(ctx,profile.map(a=>[a[0],a[1]+k*19]),F.rgba(C.tealLt,0.18),3);
      for(let i=0;i<42;i++) H.dot(ctx,80+i*27,600+Math.sin(i*2.1)*30,2,F.rgba(C.blueLt,0.28));
      ctx.restore();H.path(ctx,profile,C.tealLt,5);
    }))));
    const defs=[['shelf',[60,170],'Continental shelf'],['slope',[350,235],'Continental slope'],['rise',[60,585],'Continental rise'],['plain',[520,625],'Abyssal plain'],['ridge',[710,160],'Mid-ocean ridge'],['trench',[1025,235],'Trench']];
    defs.forEach(([id,label,text],i)=> { return P.fragment(ctx,String(id),'group',null,()=>{
      H.item(ctx,o,i,6,...ANCH[id],()=> {
        if(H.highlight(o,id)>0) K.marker(ctx,{...H.ellipseInk,x:(ANCH[id])[0],y:(ANCH[id])[1],rx:32,ry:18,
      fill:F.rgba(C.coral,0.45)});
      });
      H.call(ctx,o,id,ANCH[id],label,text,null,'right',i,6);
    }); });
    H.note(ctx,o,'Composite transect; distances and heights not to scale.');});
  }
  K.register('seafloor',{draw,profile,anchor:(name,V)=>H.anchor(ANCH,name,V)});
})();
