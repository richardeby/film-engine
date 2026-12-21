/* One retained ox-head sign changes shape and sound value.
   Shared Transformation and contour morphs; schematic letter forms.
   Lingo ledger A001-A012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  // Three retained strokes: the head's sides and the line across its face.
  // These are schematic forms, not facsimiles of individual inscriptions.
  const egypt=[[[ -145,-140],[-120,-54],[-78,-72],[-72,42],[0,140]],
    [[145,-140],[120,-54],[78,-72],[72,42],[0,140]],[[-78,-72],[78,-72]]];
  const early=[[[-138,-136],[-90,-45],[-78,30],[0,140]],
    [[138,-136],[90,-45],[78,30],[0,140]],[[-90,-45],[90,-45]]];
  const phoenician=[[[-125,0],[88,-118]],[[-125,0],[95,118]],[[0,-145],[-12,145]]];
  const greek=[[[16,-145],[130,145]],[[-125,145],[16,-145]],[[-70,42],[83,16]]];
  const etruscan=[[[-8,-145],[130,145]],[[-132,145],[-8,-145]],[[-73,50],[70,15]]];
  const latin=[[[0,-145],[132,145]],[[-132,145],[0,-145]],[[-84,40],[84,40]]];
  const turn=(shape,a)=>{
    const rotated=shape.map(stroke=>stroke.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]));
    return rotated;
  };
  const earlyTurn=turn(early,Math.PI/2),greekBack=turn(greek,-Math.PI/2);
  // Thick stroke outlines are artwork; interpolation belongs to M.morph.
  function ribbon(points,r=8){
    const side=sign=>points.map(([x,y],i)=>{
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
      return [x-sign*r*(b[1]-a[1])/d,y+sign*r*(b[0]-a[0])/d];
    });
    return side(1).concat(side(-1).reverse());
  }
  // Eyes and nostrils simplify with the face, then merge into aleph's strokes.
  const dot=(x,y,r)=>Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]);
  const egyptFace=[[-38,-10,8],[38,-10,8],[-16,76,6],[16,76,6]].map(v=>dot(...v));
  const earlyFace=[[-36,-2,6],[36,-2,6],[-14,76,5],[14,76,5]].map(v=>dot(...v));
  const contours=[egypt,early,earlyTurn,phoenician,greekBack,greek,etruscan,latin].map((s,i)=>
    s.map(p=>ribbon(p)).concat(i===0?egyptFace:i===1?earlyFace:i===2?turn(earlyFace,Math.PI/2):
      [0,1,2,3].map(j=>dot(F.lerp(s[0][0][0],s[0].at(-1)[0],.4+j*.06),F.lerp(s[0][0][1],s[0].at(-1)[1],.4+j*.06),2))));
  // The shared component has four envelope states. Its last change contains
  // the Greek reuse followed by the Etruscan and Latin retained poses.
  const stages=[{label:'Egyptian-style sign'},{label:'First consonant'},{label:'Phoenician aleph'},{label:'Greek to Latin'}];
  const beats=[0,2.6,5.6,5.6,8.2,8.2,13.2,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  const slots=[['egypt','Egypt',120,egypt],['early','Early alphabet',400,early],
    ['phoenician','Phoenician',760,phoenician],['greek','Greek',1030,greek],['latin','Latin',1190,latin]];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,index=t<2.6?0:t<5.6?1:t<8.2?2:t<10.8?3:4;
    const job=index===3,tone=job?C.coral:C.amber;
    H.title(ctx,o,'Where the alphabet came from');
    const labels=['1. Egyptian-style ox head','2. The sign keeps a first sound',
      '3. Phoenician aleph: 1 of 22 letters','4. Greek alpha: reused as a vowel','5. Via the Etruscans to Latin A'];
    if(o.labels)H.part(ctx,o,'stage','label',hot=>H.text(ctx,labels[index],64,124,{color:hot||tone}));
    M.transformation(ctx,beatTime(t),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const a=progress(0),b=progress(1),d=progress(2);
      let from=0,to=0,p=0,rotation=0;
      if(index===1){from=0;to=1;p=F.smooth(F.seg(a,0,1.3/3));}
      if(index===2){
        if(b<.5){from=to=1;rotation=F.smooth(F.seg(b,0,.5))*Math.PI/2;}
        else{from=2;to=3;p=F.smooth(F.seg(b,.5,1));}
      }
      if(index===3){
        if(d<.26){from=3;to=4;p=F.smooth(F.seg(d,0,.26));rotation=p*Math.PI/2;}
        else{from=to=5;}
      }
      if(index===4){from=d<.76?5:6;to=d<.76?6:7;p=F.smooth(F.seg(d,d<.76?.52:.76,d<.76?.76:1));}
      H.part(c,o,'glyph','glyph',hot=>{
        const points=contours[from].flatMap((shape,j)=>M.morphPoints(shape,contours[to][j],p,{samples:48,ease:'linear'}));
        const extent=Math.max(...points.flatMap(([x,y])=>[Math.abs(x*Math.cos(rotation)-y*Math.sin(rotation)),Math.abs(x*Math.sin(rotation)+y*Math.cos(rotation))]));
        const fit=Math.min(1,151/extent);
        c.save();c.translate(330,295);c.scale(fit,fit);c.rotate(rotation);
        for(let j=0;j<contours[from].length;j++)M.morph(c,contours[from][j],contours[to][j],p,
          {fillA:hot||C.blueLt,fillB:hot||C.blueLt,samples:48,ease:'linear'});
        // Retrace already visible horns and face; no entrance or new sign.
        if(index===0)for(let j=0;j<3;j++)K.path(c,{points:egypt[j],stroke:hot||C.amber,width:9,
          trim:true,p:F.seg(t,j===0?.6:j===1?1.6:1.6,j===0?1.6:2.6)});
        c.restore();
      });
      const split=index===1?F.smooth(F.seg(a,1.3/3,2.6/3)):index===3?F.smooth(F.seg(d,.26,.52)):0;
      const first=['ʔ','ʔ','a','a','A'][index],rest=['alp = ox','alp = ox','leph','lpha',''][index];
      c.save();c.font=F.font(44,500);const firstWidth=c.measureText(first).width,restWidth=c.measureText(rest).width;c.restore();
      H.part(c,o,'sign-name','label',hot=>{
        H.text(c,first,660,225,{size:44,color:hot||(index===0?C.text:tone)});
        if(rest)H.text(c,rest,660+firstWidth,225,{size:44,color:hot||(index===0?C.text:C.textDim)});
        // The full-size first sound is selected as soon as its stage is named.
        // Retained underline motion continues the original extraction beat.
        K.box(c,{x:654,y:182,w:(index===0?firstWidth+restWidth:firstWidth)+12,h:55,
          radius:5,fill:null,stroke:hot||(index===0?C.blueLt:tone),width:index===0?2:4});
        K.path(c,{points:[[660,246],[660+(index===0?firstWidth+restWidth:firstWidth),246]],
          stroke:hot||(index===0?C.blueLt:tone),width:index===0?3:8});
        if(index===1||index===3)K.path(c,{points:[[660+firstWidth,246],[660+firstWidth+restWidth*(1-split),246]],
          stroke:hot||C.textDim,width:3});
      });
      const sound=index===0?'ox':index<3?'ʔ':'a';
      c.save();c.font=F.font(64,650);const soundWidth=c.measureText(sound).width;c.restore();
      H.part(c,o,'sound','symbol',hot=>H.text(c,sound,660,330,
        {size:64,weight:650,color:hot||(index===0?C.text:tone)}));
      H.part(c,o,'sound-kind','label',hot=>H.text(c,index===0?'picture':index<3?'consonant':'vowel',660+soundWidth+20,330,{color:hot||C.text}));
      H.part(c,o,'sound-explanation','label',hot=>H.text(c,index===0?'Egyptian-style sign':index<3?'a catch in the throat':index===3?'letter reused':'via the Etruscans',660,387,{color:hot||C.textDim}));
      H.part(c,o,'stage-line','line',hot=>K.path(c,{points:[[64,507],[1216,507]],stroke:hot||C.blue,width:2}));
      c.save();c.font=F.font(36,500);const wideDates=c.measureText('about 1900-1800 BC').width>370;c.restore();
      slots.forEach(([id,name,x,shape],i)=>{
        const lit=i===index,edge=hot=>hot||(lit?tone:C.blueLt);
        H.part(c,o,'shape-'+id,'glyph',hot=>{
          for(const points of shape)K.path(c,{points:points.map(([px,py])=>[x+px*.18,475+py*.18]),stroke:edge(hot),width:lit?5:3});
          if(i<2)for(const [px,py] of [[-36,-2],[36,-2],[-14,76],[14,76]])
            K.marker(c,{x:x+px*.18,y:475+py*.18,rx:i===0?1.6:1.3,fill:edge(hot)});
        });
        H.part(c,o,'name-'+id,'label',hot=>H.text(c,name,x,550,{align:'center',color:hot||C.text}));
        if(i===1||i===2||i===3)H.part(c,o,'date-'+id,'label',hot=>{
          const full=i===1?'about 1900-1800 BC':i===2?'about 1050-1000 BC':'700s BC';
          H.text(c,wideDates?(i===1?'c.1900-1800 BC':i===2?'c.1050-1000 BC':full):full,
            wideDates?[0,340,790,1130][i]:x,598,{align:'center',color:hot||C.text});
        });
      });
      H.part(c,o,'late-date','label',hot=>{
        H.text(c,'or after 1500 BC',wideDates?340:400,646,{align:'center',color:hot||C.textDim});
      });
    }});
    H.note(ctx,o,'Schematic shapes; earliest dates debated.');
  });}
  K.register('lingoAlphabetOrigin',{draw});
})();
