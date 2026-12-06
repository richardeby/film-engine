/* Camera retake of the public-library classroom proof. 1280x720, 30 fps, 20 s.
   See docs/movers/PROOF.md for browser-free contact and floor checks.
   No FIGURE access, custom poses, body transforms, or private helper calls. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, M = EX.motion;
  const V = {ox:0, oy:0, s:1};
  const film = 'camera-proof';
  EX.data[film] = {
    script: {sentences: [
      {id:'s01', text:'Today we explore an animal cell.'},
      {id:'s02', text:'The nucleus contains genetic information.'},
      {id:'s03', text:"The membrane forms the cell's boundary."}
    ]},
    // Deliberately fake sentence timing, not recorded speech. Word weights put
    // nucleus at 6.5 s and membrane at 12.5 s, both on the four-frame sample grid.
    timing: {total:18, sentences:[
      {id:'s01', start:0, end:5.5},
      {id:'s02', start:6, end:11.75},
      {id:'s03', start:12, end:17.375}
    ]}
  };
  const TL = EX.timeline(film, {tail:2});
  const moments = {nucleus:TL.at('s02','nucleus'), membrane:TL.at('s03','membrane')};
  const cue = EX.cues(TL);
  cue(moments.nucleus,'pop','s02'); cue(moments.membrane,'pop','s03');
  const place = EX.placeClassroom;
  const marks = place.marks(V, {time:'day'});
  const room = EX.parts.capture(c => place.draw(c,V,{p:1,time:'day',labels:false}));
  const board = room.find(p => p.id === 'board/surface');
  if (!board) throw new Error('mover proof needs classroom board/surface');
  const entrance = marks.entrance;
  const placeRef = {piece:'placeClassroom',V,o:{time:'day'}};
  const cellV = {ox:board.anchor[0], oy:board.anchor[1]+4, s:.40};
  const cell = {name:'cell', V:cellV, o:{p:1,t:0,labels:false,variant:'animal'}};
  const teacherTrack = [
    {move:'walk', to:{mark:'board'}, beats:8},
    {hold:1}, {turnTo:Math.PI/2}, {hold:40}
  ];
  const teacherCues = [
    {beat:0,at:0}, {beat:8,at:4}, {beat:9,at:4.5}, {beat:11,at:5.5},
    {beat:13,at:moments.nucleus}, {beat:25,at:moments.membrane}, {beat:36,at:18}
  ];
  const teacherMotion = {
    track:teacherTrack,cues:teacherCues,bpm:120,cast:'teacher',seed:45,
    place:placeRef,at:{mark:'entrance'},view:'side',facing:-1,labels:false
  };
  const shotTimes = {wide:0,follow:.5,push:4.5,land:moments.nucleus,cut:10};
  const safe = {top:96};
  const cam = EX.camera.make({place:placeRef,safe,shots:[
    {at:shotTimes.wide,frame:'wide',safe:{top:0}},
    {at:shotTimes.follow,frame:{mover:teacherMotion,zoom:1.4,pad:65},move:{kind:'follow',dur:1.5}},
    {at:shotTimes.push,frame:{part:['cell','nucleus'],V:cellV,o:cell.o,pad:48,zoom:3},
      move:{kind:'push',arrive:shotTimes.land}},
    {at:shotTimes.cut,frame:'wide',safe:{top:0},move:{kind:'cut'}}
  ]});
  const compose=(A,B)=>({ox:A.ox+B.ox*A.s,oy:A.oy+B.oy*A.s,s:A.s*B.s});
  const events = [
    {id:'nucleus',at:moments.nucleus,lx:480,ly:190,side:'right'},
    {id:'membrane',at:moments.membrane,lx:940,ly:315,side:'left'}
  ];
  function emphasis(t,event) {
    return M.build(t,{at:event.at-.45,in:.45,hold:event.id==='nucleus'?3.1:Infinity,out:.65,off:'fade-drop'});
  }
  window.SCENE = {
    explain:true, fps:30, duration:TL.total, width:1280, height:720,
    camera:cam, teacherMotion, cell, shotTimes, safe, beats:moments, cues:()=>cue.list(),
    draw(ctx,time) {
      // Freeze ALL clocks for the final two seconds, including fans and callouts.
      const t = Math.max(0,Math.min(18,time));
      const roomOptions = {p:1,t,time:'day',seed:45,labels:false};
      const A=cam.view(V,t), B=cam.view(V,t,'back'), G=cam.view(V,t,'front');
      const placedCell=compose(A,cellV);
      const shotRef=id=>({piece:{...cell,V:placedCell},id,...(id==='membrane'?{at:'edge'}:{})});
      place.draw(ctx,B,{...roomOptions,layer:'back'});
      const partOptions = {};
      for (const event of events) {
        const q = emphasis(t,event);
        partOptions[event.id] = {highlight:q.p*q.alpha};
      }
      EX.cell.draw(ctx,placedCell,{...cell.o,p:M.buildOn(t,1.4,2.2).p,parts:partOptions});
      const active = t>=moments.membrane-.45 ? 'membrane'
        : t>=moments.nucleus-.45 && t<moments.nucleus+3.7 ? 'nucleus' : null;
      const event = events.find(e=>e.id===active);
      const teacherOptions = {
        ...teacherMotion,t,place:{...placeRef,V:A},
        aimEase:.8,aimBody:0,
        ...(active ? {look:shotRef(active),point:{side:'R',target:shotRef(active),reach:'touch',with:'held'},
          aimFrom:EX.mover.beat({t:event.at-.45,cues:teacherCues}),
          aimTo:active==='nucleus'?EX.mover.beat({t:event.at+3.7,cues:teacherCues}):40} : {}),
        hold:{R:{piece:'objPointer',grip:'main',o:{p:1,labels:false,palette:'flat'}},
          L:{piece:'objClipboard',grip:'main',o:{p:1,labels:false,palette:'flat',ink:0,progress:0}}}
      };
      EX.mover.draw(ctx,A,teacherOptions);
      const students = [
        {mark:marks.studentRight,markName:'studentRight',cast:'scientist',seed:17,facing:-1},
        {mark:marks.studentLeft,markName:'studentLeft',cast:'student',seed:28,facing:1}
      ].sort((a,b)=>b.mark.depth-a.mark.depth);
      for (const student of students) {
        const m = student.mark;
        EX.mover.draw(ctx,A,{
          move:'sit',beat:1.5,t,cast:student.cast,seed:student.seed,props:'held',
          place:{...placeRef,V:A},at:{mark:student.markName},view:'3q',facing:student.facing,
          look:{piece:{name:'placeClassroom',V:A,o:roomOptions},id:'board/surface'},aimBody:0,labels:false
        });
      }
      place.draw(ctx,G,{...roomOptions,layer:'front'});
      for (const event of events) {
        const q = emphasis(t,event);
        if (!q.active) continue;
        const a = EX.mover.resolve(shotRef(event.id),A,teacherOptions);
        F.callout(ctx,{x:a[0],y:a[1],lx:A.ox+event.lx*A.s,ly:A.oy+event.ly*A.s,side:event.side,
          text:event.id,p:q.p,out:1-q.alpha,t,size:28*A.s,color:F.C.amberCore});
      }
      const id = TL.sentenceAt(t);
      F.label(ctx,TL.text(id),40,46,1,{size:30,color:F.C.ink});
    },
    info:()=>({
      kind:'silent camera classroom proof',film,fps:30,duration:TL.total,frames:600,shotTimes,
      size:[1280,720],timing:'fake sentence data; no audio',moments,
      sentences:TL.order.map(id=>({id,text:TL.text(id),...TL.span(id)})),
      teacherCues,teacherTrack,cell,
      staging:{entrance,board:marks.board,students:[marks.studentRight,marks.studentLeft],
        entranceSource:'placeClassroom.marks().entrance'},
      heldFrom:18,visualReview:'pending',
      limits:['Node command/geometry proof only; appearance and watched playback pending.']
    })
  };
})();
