/* One camera level: a whole cell -> its DNA -> the same cell.
   A moving fork separates each parental rung and adds its partners locally.
   Teal backbones are retained; amber backbones/nucleotide rims are newly made. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,M=EX.motion,P=EX.parts,C=F.C;
  const text=(c,s,x,y,size=36,color=C.text,align='left')=>F.text(c,s,x,y,{size,color,align});
  const ground=c=>{c.fillStyle=C.ink;c.fillRect(0,0,1280,720);};
  const sequence='ATGCGTAC',partner={A:'T',T:'A',G:'C',C:'G'};
  const colours={A:C.teal,T:C.tealLt,G:C.blue,C:C.blueLt};
  const x0=170,dx=134,mid=405,centres=[284,526];

  function curve(c,points,color,width){
    c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();
    points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  }
  function source(complete){return {id:'dna',draw(ctx,o){P.run(ctx,o,c=>{
    P.part(c,'cell','region',()=>{
      c.fillStyle=C.navy;c.strokeStyle=C.teal;c.lineWidth=7;
      c.beginPath();c.ellipse(640,404,470,230,0,0,F.TAU);c.fill();c.stroke();
      c.fillStyle=C.indigo;c.strokeStyle=C.blue;c.lineWidth=5;
      c.beginPath();c.ellipse(640,404,190,157,0,0,F.TAU);c.fill();c.stroke();
      // A few large, quiet organelles locate the nucleus within the whole cell.
      for(const [x,y,a] of [[330,350,.6],[930,460,-.4],[470,560,-.2]]){
        c.save();c.translate(x,y);c.rotate(a);c.fillStyle=C.tealDk;c.beginPath();c.ellipse(0,0,55,24,0,0,F.TAU);c.fill();
        curve(c,[[-33,0],[-20,-9],[-7,9],[7,-9],[20,9],[33,0]],C.teal,4);c.restore();
      }
    });
    P.part(c,'dna','region',()=>{
      c.fillStyle=C.ink;c.beginPath();F.rrect(c,496,330,288,150,24);c.fill();
      c.save();c.translate(640,405);c.scale(.225,.225);c.translate(-640,-405);
      dnaArt(c,complete?1:0,false);c.restore();
      c.strokeStyle=C.amber;c.lineWidth=3;c.beginPath();F.rrect(c,496,330,288,150,24);c.stroke();
      P.outline(c,M.shapes.roundedBox(496,330,288,150,24));
    });
  });}};}
  const progress=p=>p*8;
  function geometry(index,side,r){
    const open=F.smooth(F.clamp((r-Math.max(0,index))/.45)),wave=Math.cos(index*Math.PI);
    const center=F.lerp(mid,centres[side],open),sign=side===0?-1:1;
    return {open,center,old:center+sign*wave*F.lerp(58,44,open),fresh:center-sign*wave*44};
  }
  function half(c,x,y1,y2,base,fresh,labels){
    const top=Math.min(y1,y2),height=Math.abs(y1-y2);
    c.fillStyle=colours[base];c.beginPath();F.rrect(c,x-19,top,38,height,5);c.fill();
    if(fresh){c.strokeStyle=C.amber;c.lineWidth=4;c.stroke();}
    if(labels)text(c,base,x,(y1+y2)/2+9,26,C.ink,'center');
  }
  function dnaArt(c,p,labels=true){
    const r=progress(p);
    // Both old strands exist continuously across the fork.
    for(let side=0;side<2;side++){
      const pts=[];for(let i=-.35;i<=7.36;i+=.025){const g=geometry(i,side,r);pts.push([x0+i*dx,g.old]);}
      curve(c,pts,C.tealLt,10);
    }
    // New backbones reach only as far as a nucleotide has actually landed.
    const last=Math.min(7,Math.floor(r-.85));
    if(last>=0)for(let side=0;side<2;side++){
      const pts=[];for(let i=-.22;i<=last+.22;i+=.025){const g=geometry(i,side,9);pts.push([x0+i*dx,g.fresh]);}
      curve(c,pts,C.amber,9);
    }
    for(let i=0;i<8;i++){
      const x=x0+i*dx,local=r-i;
      for(let side=0;side<2;side++){
        const base=side===0?sequence[i]:partner[sequence[i]],g=geometry(i,side,r);
        half(c,x,g.old,g.center,base,false,labels);
        if(local>.45){
          const snap=F.smooth(F.seg(local,.45,.85)),dy=F.lerp(side===0?-65:65,0,snap);
          half(c,x+F.lerp(-38,0,snap),g.center+dy,g.fresh+dy,partner[base],true,labels);
        }
      }
    }
    // Fork marker travels with the place where opening and copying occur.
    if(r>0&&r<8){
      const fx=x0+(r-.25)*dx;
      c.fillStyle=C.amber;c.beginPath();c.moveTo(fx-13,mid-17);c.lineTo(fx+13,mid);c.lineTo(fx-13,mid+17);c.closePath();c.fill();
    }
  }
  function inside(c,s){
    ground(c);
    // Register the close-up artwork to exactly the same part throughout camera
    // travel. This keeps both daughter helices in the shrinking return lens.
    const V=F.zoomView(F.view(640,360,1),F.view(640,405,1280/288),F.ease.inOut(s.camera));
    c.save();c.translate(V.ox+640*V.s,V.oy+405*V.s);c.scale(.225*V.s,.225*V.s);
    c.translate(-640,-405);dnaArt(c,s.p);c.restore();
  }
  function draw(ctx,t){return M.zoom(ctx,t,{from:source(t>=12),background:ground,soft:0,stops:[1.5,3.5,4,12,13,15],inside,overlay(c,s){
    c.fillStyle=C.ink;c.fillRect(0,0,1280,142);c.fillRect(0,651,1280,69);
    text(c,'How a cell copies its DNA',64,64,48);
    if(s.camera===1){
      text(c,'Old strand',64,120,32,C.tealLt);text(c,'New partner',430,120,32,C.amber);
    }
    const label=s.camera===0?(s.p===0?'DNA inside one cell':'Two DNA copies in the cell'):s.p===1?'Two copies: one old + one new strand each':s.p===0?'The DNA strands are paired':'Partners join as the fork opens';
    text(c,label,640,700,32,C.text,'center');
  }});}
  window.SCENE={explain:true,fps:24,duration:16,draw:(ctx,t)=>draw(ctx,t),info:()=>({type:'zoom',depth:1,sequence,partners:partner,rows:8,stops:[1.5,3.5,4,12,13,15],note:'Schematic replication; enzymes and strand direction omitted.'})};
})();
