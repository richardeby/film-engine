/* A paper impression can steer an interview; all quantities are invented examples.
   Shared direct page zoom, question cards and answer readings; C001-C014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:460,y:320,w:552,h:256};
  const stages=[[0,'The file comes before the interview'],[.6,'1. The file sets an impression'],
    [2,'2. Inside the interview'],[2.7,'3. Fewer probing questions'],
    [5,'4. More time selling the job'],[6.7,'5. Warmth meets warmth'],
    [8.4,'6. A strong answer: "skill"'],[9.7,'7. A weak answer: "nerves"'],
    [11,'8. Back out'],[11.7,'9. The score matches the tag'],
    [13.2,'First impression confirmed']];
  function adult(c,x,y,candidate,hot,s=1){
    c.save();c.translate(x,y);c.scale(s,s);x=0;y=0;
    K.box(c,{x:candidate?22:-65,y:65,w:36,h:112,radius:10,
      fill:C.navy,stroke:hot||C.blue,width:5});
    K.path(c,{points:[[x-40,175],[x-40,205],[x+52,205]],stroke:hot||C.blue,width:6});
    K.marker(c,{x,y,rx:candidate?35:42,ry:candidate?47:42,
      fill:hot||(candidate?C.blueLt:C.textDim)});
    // Different head and torso silhouettes, with equally neutral faces.
    K.path(c,{points:candidate?[[x-20,y+52],[x+20,y+52],[x+49,y+128],[x-49,y+128]]:
      [[x-48,y+52],[x+48,y+52],[x+48,y+128],[x-48,y+128]],
      closed:true,fill:hot||(candidate?C.tealDk:C.indigo),stroke:C.textDim,width:2});
    K.path(c,{points:[[x-12,y+12],[x+12,y+12]],stroke:C.ink,width:3});
    K.path(c,{points:[[x-18,128],[x+34,145],[x+34,197],[x+60,197]],stroke:hot||(candidate?C.tealDk:C.indigo),width:17});
    K.path(c,{points:candidate?[[x-26,76],[x-56,109],[x-80,109]]:
      [[x+25,76],[x+56,109],[x+80,109]],stroke:hot||C.textDim,width:10});
    c.restore();
  }
  function interviewer(c,o){H.part(c,o,'interviewer','person',hot=>adult(c,545,368,false,hot));}
  function outer(c,o){
    const score=F.smooth(F.seg(o.clock,11.7,13.1));
    H.part(c,o,'file','file',hot=>K.box(c,{x:64,y:280,w:350,h:300,radius:12,
      fill:C.navy,stroke:hot||C.blue,width:3}));
    H.part(c,o,'file-words','label',hot=>{
      H.text(c,'application',88,356,{color:hot||C.text});
      H.text(c,'test score',88,430,{color:hot||C.text});
      H.text(c,'invented',88,546,{color:hot||C.textDim});
    });
    H.part(c,o,'impression-tag','tag',hot=>{
      K.box(c,{x:64,y:194,w:652,h:64,radius:12,fill:C.navy,stroke:hot||(score>0?C.textDim:C.amber),width:2});
      H.text(c,'good first impression',84,238,{color:hot||C.text});
      K.path(c,{points:[[150,258],[150,280]],stroke:hot||C.textDim,width:2});
    });
    interviewer(c,o);
    H.part(c,o,'candidate','person',hot=>adult(c,930,368,true,hot));
    H.part(c,o,'table','table',hot=>{
      K.box(c,{x:460,y:466,w:552,h:28,radius:6,fill:hot||C.blue,stroke:null});
      K.path(c,{points:[[490,494],[490,570],[982,570],[982,494]],stroke:hot||C.blue,width:9});
    });
    H.part(c,o,'notepad','paper',hot=>{
      K.box(c,{x:628,y:441,w:80,h:25,radius:3,fill:hot||C.textDim,stroke:null});
      K.path(c,{points:[[640,450],[690,450]],stroke:C.indigo,width:3});
    });
    H.part(c,o,'interviewer-name','label',hot=>H.text(c,'interviewer',545,620,{align:'center',color:hot||C.text}));
    H.part(c,o,'candidate-name','label',hot=>H.text(c,'candidate',930,620,{align:'center',color:hot||C.text}));
    H.part(c,o,'score-sheet','sheet',hot=>K.box(c,{x:1030,y:280,w:202,h:280,radius:12,
      fill:C.navy,stroke:hot||C.blue,width:3}));
    H.part(c,o,'score-name','label',hot=>H.text(c,'score',1131,336,{align:'center',color:hot||C.text}));
    H.part(c,o,'score-marks','score',hot=>{
      for(let i=0;i<5;i++){
        const x=1050+i*34;
        K.box(c,{x,y:386,w:24,h:66,radius:3,fill:C.dusk,stroke:hot||C.textDim,width:2});
        // Four retained marks fill as one sweep; no measured effect is implied.
        K.box(c,{x,y:386,w:24*F.clamp(4*score-i),h:66,radius:0,
          fill:hot||C.text,stroke:null});
      }
    });
    H.part(c,o,'score-example','label',hot=>H.text(c,'example',1131,524,{align:'center',color:hot||C.textDim}));
    H.part(c,o,'tag-score-link','link',hot=>K.path(c,{
      points:[[716,222],[1131,222],[1131,280]],stroke:hot||(score>0?C.coral:C.dusk),width:4}));
    H.part(c,o,'impression-token','token',hot=>{
      const q=M.moverPoint([[690,273],[690,304],[545,304]],F.seg(o.clock,.6,1.9),{ease:'inOut'});
      M.mover(c,o.clock,{point:q,diameter:28,echoes:0,partScope:true,
        color:hot||(o.clock<11.7?C.amber:C.textDim),outline:o.clock<11.7?C.amberCore:C.textDim});
    });
  }
  function inside(c,o){
    const t=F.clamp(o.clock,2.7,10.9);
    c.save();c.font=F.font(36,500);
    const cardW=Math.max(164,c.measureText('job info').width+24);
    const bubbleW=330,answerScale=Math.min(1,298/c.measureText('read as: nerves').width);
    const impressionScale=Math.min(1,300/c.measureText('good impression').width);
    const countX=280+c.measureText('probing questions:').width+24;
    c.restore();
    const turns=[0,1,2].map(i=>H.sub(F.seg(t,2.7,6.6),i,3));
    const count=6-turns.filter(p=>p>=.5).length;
    H.part(c,o,'count-name','label',hot=>H.text(c,'probing questions:',280,225,{color:hot||C.text}));
    H.part(c,o,'probing-count','count',hot=>{
      H.text(c,String(count),countX,232,{size:60,color:hot||(t<6.6?C.amber:C.text)});
    });
    H.part(c,o,'count-example','label',hot=>H.text(c,'example',countX+84,225,{color:hot||C.textDim}));
    let x=640-(3*62+3*cardW+5*12)/2;
    for(let i=0;i<6;i++){
      const w=i<3?62:cardW,p=i<3?0:turns[i-3],cx=x+w/2;
      H.part(c,o,'question-'+(i+1),'question',hot=>{
        c.save();c.translate(cx,304);c.scale(Math.max(.025,Math.abs(1-2*p)),1);
        K.box(c,{x:-w/2,y:-34,w,h:68,radius:8,fill:C.navy,
          stroke:hot||(p>0&&p<1?C.amber:C.blue),width:3});
        H.text(c,p>=.5?'job info':'?',0,13,{align:'center',
          color:hot||(p>0&&p<1?C.amber:C.blueLt)});
        c.restore();
      });
      x+=w+12;
    }
    H.part(c,o,'interviewer','person',hot=>adult(c,155,395,false,hot,1.13));
    H.part(c,o,'candidate','person',hot=>adult(c,1120,399,true,hot,1.06));
    H.part(c,o,'impression-token','token',hot=>{
      K.box(c,{x:260,y:350,w:324,h:48,radius:24,fill:C.navy,stroke:hot||C.amber,width:2});
      c.save();c.translate(272,385);c.scale(impressionScale,1);
      H.text(c,'good impression',0,0,{color:hot||C.amber});c.restore();
    });
    H.part(c,o,'table','table',hot=>{
      K.box(c,{x:330,y:611,w:570,h:20,radius:6,fill:hot||C.blue,stroke:null});
    });
    H.part(c,o,'notepad','paper',hot=>{
      K.box(c,{x:280,y:495,w:342,h:116,radius:6,fill:C.navy,stroke:hot||C.textDim,width:2});
    });
    const warmth=F.smooth(F.seg(t,6.7,8.3));
    H.part(c,o,'warmth-line','warmth',hot=>{
      const tone=hot||(t>=6.7&&t<8.3?C.amber:C.tealDk);
      c.save();c.beginPath();c.moveTo(260,425);c.quadraticCurveTo(335,400,410,420);
      c.strokeStyle=tone;c.lineWidth=5;c.stroke();c.restore();
      K.path(c,{points:[[397,407],[410,420],[392,424]],stroke:tone,width:5});
      H.text(c,'warmth',430,431,{color:tone});
    });
    H.part(c,o,'rapport-bar','bar',hot=>{
      K.box(c,{x:1000,y:475,w:24,h:165,radius:4,fill:C.dusk,stroke:null});
      const h=48+117*warmth;
      K.box(c,{x:1000,y:640-h,w:24,h,radius:4,
        fill:hot||(t>=6.7&&t<8.3?C.amber:C.blueLt),stroke:null});
    });
    H.part(c,o,'rapport-name','label',hot=>H.text(c,'rapport',1028,650,{color:hot||C.text}));
    [['strong','strong answer','skill',365,535,8.4,9.6],['weak','weak answer','nerves',490,590,9.7,10.9]]
      .forEach(([id,name,word,y,parkY,start,end])=>{
        const bx=650;
        H.part(c,o,id+'-bubble','speech',hot=>{
          K.box(c,{x:bx,y,w:bubbleW,h:110,radius:16,fill:C.navy,stroke:hot||C.blueLt,width:2});
          K.path(c,{points:[[980,y+26],[995,y+42],[980,y+56]],
            fill:C.navy,stroke:hot||C.blueLt,width:2});
        });
        H.part(c,o,id+'-answer','label',hot=>{
          c.save();c.translate(bx+16,y+39);c.scale(answerScale,1);
          H.text(c,name,0,0,{color:hot||C.text});c.restore();
        });
        H.part(c,o,id+'-reading','attribution',hot=>{
          const route=id==='strong'?[[300,parkY],[300,476],[bx+16,476],[bx+16,y+84]]:
            [[300,parkY],[bx+16,y+84]];
          const q=M.moverPoint(route,F.seg(t,start,end),{ease:'inOut'});
          K.box(c,{x:q[0]-8,y:q[1]-33,w:bubbleW-16,h:44,radius:6,fill:C.navy,
            stroke:hot||(t>=start&&t<end?C.amber:C.blue),width:1});
          c.save();c.translate(...q);c.scale(answerScale,1);
          H.text(c,'read as: '+word,0,0,{color:hot||(t>=start&&t<end?C.amber:C.textDim)});c.restore();
        });
      });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[2,2.6,2.7,10.9,11,11.6],
      from:{draw:c=>outer(c,o),focus:c=>{
        interviewer(c,o);
        H.part(c,o,'candidate','person',hot=>adult(c,930,368,true,hot));
        H.part(c,o,'table','table',hot=>K.box(c,{x:460,y:466,w:552,h:28,radius:6,fill:hot||C.blue,stroke:null}));
        H.part(c,o,'notepad','paper',hot=>K.box(c,{x:628,y:441,w:80,h:25,radius:3,fill:hot||C.textDim,stroke:null}));
      }},focus:FOCUS,
      frame:{x:48,y:160,w:1184,h:500},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'How a first impression steers');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        c.save();c.font=F.font(36,500);
        const note='Invented example. Studies differ on how often this happens.';
        const sx=Math.min(1,1152/c.measureText(note).width);
        c.translate(64,0);c.scale(sx,1);c.translate(-64,0);
        H.note(c,o,note);
        c.restore();
      }});
  });}
  K.register('hiringConfirmationBias',{draw},{prefix:'hiring'});
})();
