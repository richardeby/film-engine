/* Gravity along the route to Nîmes. Schematic cutaway, ledger Q001-Q010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[[0,'1. Water starts at a high spring'],[3.8,'2. Arches hold the channel up'],
    [8.8,'3. Then through a tunnel'],[12.2,'4. A lower basin splits it up']];
  const left=294,right=798,inlet=1052,level=207;
  const cut=847,mouth=1004,radius=31,finish=13.7;
  const waterY=x=>F.lerp(level,300,(x-50)/(inlet-50));
  const course=x=>[x,waterY(x)+14];
  const pipe=i=>[[1116+i*32,334],[1116+i*41,395],[1116+i*104,551]];
  const stone=H.mix(C.blueLt,C.tealDk,.43),shade=H.mix(C.blue,C.tealDk,.58);
  const water=H.mix(C.blue,C.tealLt,.68),earth=H.mix(C.tealDk,C.navy,.46);
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const line=(points,stroke,width,extra={})=>K.path(ctx,{points,stroke,width,...extra});
    const face=(points,fill,stroke=null,width=2)=>line(points,stroke,width,{fill,closed:true});
    const label=(id,text,x,y,tone=C.text)=>part(id,'label',hot=>{
      ctx.font=F.font(36,500);
      const w=ctx.measureText(text).width+20;
      K.box(ctx,{x:x-w/2,y:y-31,w,h:39,radius:8,fill:C.navy});
      H.text(ctx,text,x,y,{align:'center',color:hot||tone});
      if(hot&&tone===C.coral)line([[x-w/2+9,y+6],[x+w/2-9,y+6]],hot,4);
    });
    H.title(ctx,o,'How a Roman aqueduct worked');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);

    // The centre follows the same falling bed across the hills and the bridge.
    const onBed=(a,b,start,end)=>M.moverPoint([course(a),course(b)],F.seg(t,start,end));
    const head=t<3.8?onBed(101,left,.6,3.8):t<8.8?onBed(left,right,3.8,8.8):
      t<12.2?onBed(right,mouth,8.8,12.2):
      M.moverPoint([course(mouth),course(1096),[1116,334]],F.seg(t,12.2,12.9));
    const split=F.seg(t,12.9,finish),open=H.sub(F.seg(t,12.2,finish),0,1);

    part('terrain','land',hot=>{
      const ridge=[[40,208],[60,191],[96,197],[152,191],[197,182],[252,194],[291,231],
        [304,331],[323,425],[358,489],[373,555],[424,600],[682,600],[725,564],
        [747,469],[778,392],[797,282],[818,213],[862,168],[904,146],[949,151],
        [992,179],[1028,233],[1043,295],[1068,363],[1166,385],[1238,405]];
      face([...ridge,[1238,646],[40,646]],earth,hot||C.tealDk,3);
      line(ridge,hot||C.teal,7);
      // Exposed strata follow each bank and stop at the valley floor.
      for(const edge of [
        [[42,335],[127,322],[197,338],[263,387],[302,480],[319,566],[368,642]],
        [[42,447],[126,429],[187,446],[235,505],[270,601],[304,643]],
        [[42,554],[103,541],[176,565],[222,644]],
        [[855,347],[924,353],[985,359],[1035,373]],
        [[735,643],[774,550],[809,470],[864,422],[950,409],[1010,423],[1093,470],[1236,500]],
        [[810,643],[853,550],[918,503],[990,502],[1107,550],[1236,582]],
        [[884,644],[944,584],[1001,582],[1175,644]]
      ])line(edge,hot||C.tealDk,4,{smooth:true});
      for(const seam of [
        [[842,204],[885,178],[934,174],[979,191],[1013,220]],
        [[829,235],[880,224],[935,225],[974,231],[1027,251]]
      ])line(seam,hot||H.mix(C.tealDk,C.teal,.45),5,{smooth:true});
    });
    part('river','river',hot=>{
      const river=H.mix(C.blue,C.navy,.4);
      face([[522,531],[569,531],[588,553],[591,578],[614,603],[650,646],
        [439,646],[478,602],[501,567],[505,538]],river,hot||C.blue,4);
      for(const [x,y,w] of [[545,542,14],[547,557,21],[543,575,31],[546,594,40]])
        line([[x-w,y],[x,y+5],[x+w,y]],hot||H.mix(C.blue,C.blueLt,.28),4);
    });
    // Each bay is solid masonry around an open semicircular crown.
    function row(id,count,top,base,r,depth){
      part(id,'arches',hot=>{
        const pitch=(right-left)/count,small=count===9;
        for(let i=0;i<count;i++){
          const a=left+i*pitch,b=a+pitch,x=(a+b)/2;
          const cy=top(x)+depth+r;
          const arc=Array.from({length:25},(_,j)=>{
            const angle=Math.PI*j/24;
            return [x+r*Math.cos(angle),cy-r*Math.sin(angle)];
          });
          const lit=small?F.seg(head[0],a,b):0;
          face([[a,top(a)],[b,top(b)],[b,base],[x+r,base],...arc,[x-r,base],[a,base]],
            H.mix(stone,C.amber,lit*.4));
          line([[x+r,base],...arc,[x-r,base]],hot||shade,small?4:8);
          line(arc,hot||H.mix(C.blueLt,C.amber,lit),small?3:5);
          if(!small){
            for(const side of [-1,1]){
              const edge=x+side*r,outer=x+side*pitch/2;
              line([[edge,cy],[outer,cy]],hot||C.blueLt,5);
              line([[edge,base-10],[outer,base-10]],hot||shade,4);
            }
            face([[x-9,top(x)+4],[x+9,top(x)+4],[x+6,cy-r+6],[x-6,cy-r+6]],hot||C.blueLt);
          }
        }
        line([[left,top(left)],[right,top(right)]],hot||shade,7);
        line([[left,top(left)+4],[right,top(right)+4]],hot||C.blueLt,3);
      });
    }
    row('bottom-arches',3,()=>477,600,62,24);
    row('middle-arches',3,()=>364,477,65,21);
    row('top-arches',9,x=>waterY(x)+37,364,19,16);
    part('spring','pool',hot=>{
      face([[49,level],[155,level],[161,239],[146,269],[118,282],[86,278],[63,256]],water,hot||C.tealLt,4);
      line([[76,252],[101,257],[136,254]],hot||C.blueLt,4);
      line([[94,268],[115,269]],hot||C.tealLt,4);
    });
    for(const i of [-1,0,1])part('pipe-'+(i+2),'pipe',hot=>{
      const points=pipe(i);
      for(const [color,width] of [[C.ink,46],[hot||stone,41],[water,29]])
        line(points,color,width,{cap:'butt'});
      const [x,y]=points[2];
      line([[x-20,y+8*i],[x+20,y-8*i]],hot||C.blueLt,6);
    });
    part('basin','basin',hot=>{
      K.box(ctx,{x:1038,y:320,w:156,h:95,radius:40,fill:stone,stroke:hot||shade,width:5});
      K.box(ctx,{x:1050,y:321,w:132,h:80,radius:30,fill:water});
      for(const i of [-1,0,1]){
        const x=1116+i*41;
        K.box(ctx,{x:x-17,y:371,w:34,h:47,radius:14,fill:water,stroke:hot||shade,width:4});
        line([[x,394],[x+6*i,410]],water,27);
      }
      K.marker(ctx,{x:1116,y:327,rx:78,ry:33,fill:water,stroke:hot||stone,width:10});
      K.marker(ctx,{x:1116,y:327,rx:74,ry:28,fill:null,stroke:hot||C.tealLt,width:3});
    });
    part('channel','trough',hot=>{
      const bed=offset=>[50,inlet].map(x=>[x,waterY(x)+offset]);
      line(bed(16),hot||stone,41,{cap:'butt'});
      line(bed(14),water,28,{cap:'butt'});
      line(bed(0),hot||C.tealLt,3,{cap:'butt'});
      line(bed(31),hot||shade,4,{cap:'butt'});
      // The exposed stone rim ends at the cut. Water lies in shadow up to the exit.
      const bank=(x,dy)=>[x,waterY(x)+dy];
      face([bank(cut,0),bank(mouth+radius,0),bank(mouth-radius,28),bank(cut,28)],H.mix(water,C.blue,.53));
      line([bank(cut,0),bank(mouth+radius,0)],hot||C.blueLt,3,{cap:'butt'});
      line([bank(cut,33),bank(mouth-radius,33)],hot||C.tealDk,8,{cap:'butt'});
    });
    part('break','distance',hot=>{
      for(const x of [821,cut]){
        const zigzag=[[x+5,230],[x-6,267],[x+6,272],[x-6,308],[x+6,313],[x-6,357]];
        line(zigzag,C.ink,13);
        line(zigzag,hot||C.textDim,4);
      }
    });
    part('level','guide',hot=>line([[46,level],[1234,level]],hot||C.textDim,4,{dash:[1,13]}));
    part('difference','bracket',hot=>{
      const y=F.lerp(level+4,300,open),tone=hot||(t>=12.2?C.coral:C.textDim);
      line([[1080,level],[1060,level],[1060,y],[1080,y]],tone,hot?10:6);
    });
    label('spring-name','spring',134,181);
    label('level-name','spring level',628,181,C.textDim);
    label('river-name','river: other water',546,644);
    label('tunnel-name','tunnel',936,398);
    label('basin-name','basin',1168,284);
    label('difference-name','lower',1168,243,t>=12.2?C.coral:C.textDim);

    // A single warm edge encloses the bright water until it divides at the basin.
    function trace(point,angle,width,height){
      ctx.save();
      ctx.translate(...point);ctx.rotate(angle);
      M.mover(ctx,t,{echoes:0,color:C.amber,outline:C.amber,
        sample:()=>({point:[0,0],width,height})});
      M.mover(ctx,t,{echoes:0,color:C.amberCore,outline:C.amber,
        sample:()=>({point:[0,0],width:width-6,height:height-6})});
      ctx.restore();
    }
    if(t<12.9){
      trace(head,Math.atan2(waterY(inlet)-level,inlet-50)*(1-F.seg(head[0],1096,1116)),94,26);
    }else{
      for(const i of [-1,0,1]){
        const point=M.moverPoint(pipe(i),split*.85);
        const turn=F.seg(point[1],375,415);
        trace(point,-Math.atan2(i*63,156)*turn,30-6*F.seg(point[1],334,370),24+22*turn);
      }
    }
    // The near edge of the opening masks a narrow slice of the passing water.
    part('tunnel','tunnel',hot=>{
      const roof=x=>[x,waterY(x)-40];
      const wall=x=>[x,waterY(x)-2];
      const rim=Array.from({length:25},(_,i)=>{
        const a=Math.PI*i/24,x=mouth-radius*Math.cos(a);
        return [x,waterY(x)-2-44*Math.sin(a)];
      });
      // Follow the right edge of the zigzag without covering its pale stroke.
      face([wall(cut+7),[cut+10,270],[cut-1,265],roof(cut+6),roof(mouth),wall(mouth)],C.ink);
      line([roof(cut+6),roof(mouth)],hot||C.teal,6,{cap:'butt'});
      face(rim,C.navy);
      const lip=[[mouth-radius,waterY(mouth-radius)+36],...rim];
      line(lip,hot||C.teal,12,{cap:'butt'});
      line(lip,hot||C.tealLt,4,{cap:'butt'});
    });
    const note='Cut open. Distance shortened, slope exaggerated.';
    ctx.save();ctx.font=F.font(36,500);
    const sx=Math.min(1,1152/ctx.measureText(note).width);
    ctx.translate(64*(1-sx),0);ctx.scale(sx,1);
    H.note(ctx,o,note);
    ctx.restore();
  });}
  K.register('histkitAqueduct',{draw},{prefix:'histkit'});
})();
