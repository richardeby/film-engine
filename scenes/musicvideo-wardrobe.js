/* FIGURE wardrobe review, 60 seconds, 24 fps. No dependency on the finished AP video.
   index.html?scene=musicvideo-wardrobe[&rim=outer][&lite=1][&project=1][&angle=front]
   Labels are review UI only; no figure or garment carries text. */
(function () {
  'use strict';
  const q=new URLSearchParams(location.search),FPS=24;
  const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.body.appendChild(s);});
  const segments=[['idle',0,8],['walk',8,16],['bounce',16,24],['crowd',24,36],['sit',36,42],['frontkick',42,48],['wavehello',48,54],['plank',54,60]];
  const focus=['scientist','student','builder','dancer','cook','hiker'];
  let names=[],people=[];
  function label(ctx,text,x,y,size=16){ctx.fillStyle='#f3eaff';ctx.font=`${size}px sans-serif`;ctx.textAlign='center';ctx.fillText(text,x,y);}
  function drawOne(ctx,F,name,move,t,x,y,h,angle,i){
    const style={...F.CAST[name],rimMode:q.get('rim')==='outer'?'outer':'inner',rim:'#e3ebff',shade:'#190d32'};
    const phase=t*2/(F.moves[move].beats||2),pose=F.pose(move,phase,{seed:i,inPlace:true});
    const view={x,y,h,angle:q.get('angle')||angle,tilt:.15,follow:true};
    if(q.get('project')==='1'){
      const v=F.view(view),scale=h*style.size;
      view.project=p=>{const a=p[0]*v.cy-p[2]*v.sy,n=-p[0]*v.sy-p[2]*v.cy,d=4+n;return [x+scale*4*a/d,y-scale*4*(p[1]*v.ct+n*v.st)/d,d];};
    }
    F[q.get('lite')==='1'?'drawLite':'draw'](ctx,pose,style,view);
    label(ctx,name,x,y+20,14);
  }
  window.SCENE={explain:true,fps:FPS,duration:60,
    async prepare(){
      await load('scenes/musicvideo/figure.js');await load('scenes/musicvideo/pair.js');await load('scenes/musicvideo/crowd.js');await window.FIGURE.load();
      const F=window.FIGURE;names=Object.keys(F.CAST);
      people=F.crowd(33,72,{wardrobe:true,cols:12,w:11,d:4,jitter:.12});
      F.crowdMoves(people,'bounce',{seed:33});
      for(const [move] of segments)if(move!=='crowd'&&!F.moves[move])throw Error('Missing review move '+move);
    },
    draw(ctx,t){
      const F=window.FIGURE,seg=segments.find(s=>t<s[2])||segments.at(-1),[move,start]=seg,rel=t-start;
      ctx.fillStyle='#201236';ctx.fillRect(0,0,1280,720);
      ctx.fillStyle='#302045';ctx.fillRect(0,650,1280,70);
      label(ctx,'FIGURE wardrobe / '+move+' / '+(q.get('rim')||'inner')+' rim',640,28,20);
      if(move==='crowd'){
        const cam=F.stageCam({x:640,y:650,h:140,angle:.12*Math.sin(rel*.25),tilt:.32,dist:12});
        F.drawCrowd(ctx,people,{t:rel,bpm:120,t0:0},cam,{lod:q.get('lite')==='1'?1e6:120,cull:false,look:{rimMode:q.get('rim')==='outer'?'outer':'inner',rim:'#e3ebff',shade:'#190d32'}});
        label(ctx,'72 seeded outfits / near full, far simplified',640,698);
      }else if(start<24){
        names.forEach((name,i)=>drawOne(ctx,F,name,move,rel,110+(i%6)*212,184+Math.floor(i/6)*163,136,Math.PI/2-rel/8*Math.PI*2,i));
      }else{
        focus.forEach((name,i)=>drawOne(ctx,F,name,move,rel,205+(i%3)*430,335+Math.floor(i/3)*320,move==='plank'?200:235,rel<3?'3q':'back-3q',i));
      }
    },
    info(){return {source:'scenes/musicvideo-wardrobe.js',total:60,test:{from:0},cast:names,segments:segments.map(([name,from,to])=>({name,from,to}))};},
  };
})();
