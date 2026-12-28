/* Reading face of two complete words. The finger, camera and pointer
   share a clock. Only the word and place determine the relief. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const WORDS=['bag','lag'],RAISED={b:[1,2],l:[1,2,3],a:[1],g:[1,2,4,5]};
  const STAGES=[[0,'1. A finger reads left to right'],[4,'2. Six places, two raised'],
    [8,'3. Second word: this one is raised'],[11.2,'4. One dot tells bag from lag']];
  const FRAME={x:60,y:148,w:1160,h:506},PAPER=H.mix(C.indigo,C.blue,.28);
  const bottom=FRAME.y+FRAME.h;
  const gap=262,pitch=68,radius=21,scale=2.44,dimPrint=H.mix(C.blueLt,C.blue,.24);
  const left=256,top=202,advance=310,printOffset=134,baseline=98,type=84;
  const focus=row=>({x:67,y:top+pitch+row*gap-FRAME.h/(2*scale),w:FRAME.w/scale,h:FRAME.h/scale});
  const place=(n,x,y,d)=>[x+(n>3?d:0),y+((n-1)%3)*d];

  function cell(c,o,id,letter,x,y,s,inside){
    H.part(c,o,id,'cell',hot=>{
      for(let n=1;n<=6;n++){
        const [px,py]=place(n,x,y,pitch*s);
        if(RAISED[letter].includes(n)){
          if(!inside||py-(radius-6)*s<bottom)K.marker(c,{x:px+3*s,y:py+6*s,rx:radius*s,fill:C.ink});
          if(!inside||py-(radius+(hot?1.5:0))*s<bottom)K.marker(c,{x:px,y:py,rx:radius*s,fill:C.text,stroke:hot,width:3*s});
        }else if(inside&&py-radius*s-1.5<bottom){
          K.marker(c,{x:px,y:py,rx:radius*s,fill:null,stroke:C.textDim,width:3,alpha:.58});
        }
      }
    });
  }
  function print(c,ch,x,y,size,color,hot){
    H.text(c,ch,x,y,{size,align:'center',weight:600,color});
    if(hot)K.path(c,{points:[[x-size*.3,y+size*.12],[x+size*.3,y+size*.12]],stroke:hot,width:5});
  }
  function fingertip(c,x,hot){
    const edge=hot||C.textDim;
    const soften=(color,a)=>{
      const g=c.createLinearGradient(0,344,0,392);
      g.addColorStop(0,F.rgba(color,a));g.addColorStop(1,F.rgba(color,0));
      return g;
    };
    c.save();c.translate(x,0);
    c.beginPath();c.moveTo(-73,392);
    c.bezierCurveTo(-68,330,-75,282,-74,228);
    c.bezierCurveTo(-73,182,-46,158,-2,158);
    c.bezierCurveTo(43,158,73,186,73,230);
    c.bezierCurveTo(73,285,66,332,75,392);
    c.closePath();c.fillStyle=soften(C.text,.23);c.fill();
    c.strokeStyle=soften(edge,1);c.lineWidth=hot?8:5;c.stroke();
    K.path(c,{points:[[-48,213],[-41,192],[-2,181],[38,191],[48,214],[44,251],[26,267],
      [-3,271],[-33,264],[-46,249]],smooth:true,closed:true,fill:F.rgba(C.text,.11),
      stroke:edge,width:hot?6:4});
    K.path(c,{points:[[-38,326],[-2,321],[37,325]],smooth:true,stroke:edge,width:4,cap:'round',alpha:.75});
    c.restore();
  }
  function outside(c,o){
    const t=o.clock,[finger]=M.moverPoint([[148,0],[1132,0]],F.seg(t,.6,4));
    const link=F.seg(t,11.8,13.6);
    WORDS.forEach((word,row)=>{
      const y=top+row*gap;
      H.part(c,o,word+'-paper','row',hot=>K.box(c,{x:60,y:y-54,w:1160,h:244,
        radius:18,fill:PAPER,stroke:hot||C.blue,width:hot?6:2}));
      if(!row)H.part(c,o,'finger','mark',hot=>fingertip(c,finger,hot));
      [...word].forEach((ch,i)=>{
        const x=left+advance*i,id=word+'-'+ch;
        cell(c,o,id,ch,x,y,1,false);
        H.part(c,o,id+'-print','label',hot=>{
          const read=!row&&finger>=x;
          const color=!i&&link>0?C.coral:i&&t>=11.2?C.textDim:!read?dimPrint:finger<x+110?C.amber:C.text;
          const px=x+printOffset;
          // Keep the moving nail and outline behind a clear field for the glyph.
          if(!row)K.box(c,{x:px-36,y:y+24,w:72,h:96,radius:27,fill:PAPER});
          print(c,ch,px,y+baseline,type,hot||color,hot);
        });
      });
    });
    if(link>0)H.part(c,o,'comparison','mark',hot=>{
      // Approach both sites from the margin, clear of the two shared dots.
      const y=top+2*pitch,r=30,edge=left-r,stroke=hot||C.coral;
      c.save();c.setLineDash([10,F.TAU*r/10-10]);
      K.marker(c,{x:left,y,rx:r,fill:null,stroke,width:hot?6:3.5});
      c.restore();
      const path=[[edge,y],[left-82,y],[left-82,y+gap],[edge,y+gap]];
      K.path(c,{points:path,p:F.seg(link,0,.76),trim:true,stroke,width:hot?12:7});
      if(link>.76){
        c.beginPath();c.arc(left,y+gap,r,Math.PI,Math.PI+F.TAU*F.seg(link,.76,1));
        c.strokeStyle=stroke;c.lineWidth=hot?11:6;c.stroke();
      }
    });
  }

  function inside(c,o){
    const t=F.clamp(o.clock,4.6,11.2),scan=F.seg(t,4.6,8);
    const x=FRAME.x+(left-focus(0).x)*scale,y=FRAME.y+(top-focus(0).y)*scale;
    const step=FRAME.h+16;
    const [,offset]=M.moverPoint([[0,0],[0,-step]],F.seg(t,8,10.8),{ease:F.smooth});
    c.save();c.beginPath();c.rect(FRAME.x,FRAME.y,FRAME.w,FRAME.h);c.clip();
    WORDS.forEach((word,row)=>{
      const dy=offset+row*step;
      if(Math.abs(dy)>=FRAME.h)return;
      H.part(c,o,'inside-'+word+'-paper','row',hot=>K.box(c,{...FRAME,y:FRAME.y+dy,
        fill:PAPER,stroke:hot||C.blue,radius:16,width:hot?8:4}));
      cell(c,o,'inside-'+word,word[0],x,y+dy,scale,true);
      H.part(c,o,'inside-'+word+'-print','label',hot=>{
        const base=y+baseline*scale+dy,px=x+printOffset*scale,small=108;
        // Cull incoming ink below the aperture before the parts recorder
        // combines its bounds with the visible portion of the same word.
        if(base-type*scale*.8<bottom)print(c,word[0],px,base,type*scale,hot||C.text,hot);
        if(base-small*.8<bottom){
          // Leave the same minimum gap even with a wide substitute font.
          c.font=F.font(type*scale,600);
          const offset=Math.max(row?56:88,c.measureText(word[0]).width/2+8);
          H.text(c,word.slice(1),px+offset,base,{size:small,weight:600,color:hot||C.textDim});
        }
      });
    });
    c.restore();
    const route=[1,2,3,4,5,6,3].map(n=>place(n,x,y,pitch*scale));
    const leg=Math.min(5,Math.floor(scan*6));
    const [cx,cy]=M.moverPoint(route.slice(leg,leg+2),H.sub(scan,leg,6));
    const landed=t>=10.8;
    H.part(c,o,'comparison','mark',hot=>K.marker(c,{x:cx,y:cy,rx:68,fill:null,
      stroke:hot||(landed?C.coral:C.amber),width:(landed?14:9)+(hot?6:0)}));
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const box=focus(o.clock>=11.2?1:0),alpha=ctx.globalAlpha;
    // Both camera callbacks paint the entire card at the caller's opacity.
    let painted=false;
    const card=c=>{painted=true;c.globalAlpha=alpha;inside(c,o);};
    const inset=(c,g)=>{
      c.save();
      c.translate(F.lerp(box.x,FRAME.x,g),F.lerp(box.y,FRAME.y,g));
      const k=F.lerp(1/scale,1,g);
      c.scale(k,k);c.translate(-FRAME.x,-FRAME.y);
      card(c);c.restore();
    };
    M.zoom(ctx,o.clock,{direct:true,dim:0,stops:[4,4.6,4.6001,11.1999,11.2,11.8],
      from:{draw:c=>{if(o.clock<4.6||o.clock>11.2)outside(c,o);},focus:c=>inset(c,0)},
      focus:box,frame:FRAME,ground:PAPER,border:C.ink,lit:C.ink,inside:card,
      overlay:(c,s)=>{
        // At the exact 60% handoff both camera layers can have zero opacity.
        if(s.camera>0&&!painted)inset(c,.6);
        H.title(c,o,'How braille works');
        H.stage(c,o,STAGES.filter(([at])=>o.clock>=at).at(-1)[1]);
        H.note(c,o,'Uncontracted English braille, enlarged.');
      }});
  });}
  K.register('lingoBraille',{draw},{prefix:'lingo'});
})();
