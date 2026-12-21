/* Cipher asset review: 20 stills, not a film. See assets/cipher/showcase.json.
   Each frame freezes a useful state with independent local animation time.
   All data, operations and labels live in the reusable pieces. No narration. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN;
  const frames=[
    {piece:'substitution',label:'Caesar substitution: ATTACK to DWWDFN',o:{highlight:1}},
    {piece:'transposition',label:'Transposition: SECRET to CSEETR',o:{highlight:0,move:1}},
    {piece:'vigenere',label:'Vigenere: full tabula recta and L + A = L',o:{highlight:0}},
    {piece:'vigenere',label:'Vigenere: E + T = X; repeating key LEMON',o:{highlight:1}},
    {piece:'playfair',label:'Playfair: MONARCHY rectangle HI to BF',o:{pair:'HI',highlight:0}},
    {piece:'playfair',label:'Playfair: same-row wrap RM to MO',o:{pair:'RM',highlight:0}},
    {piece:'frequency',label:'English reference letter frequencies; E about 12.7 percent',o:{highlight:4}},
    {piece:'kasiski',label:'Kasiski: positions 1, 13, 31; gaps 12 and 18; factors 2, 3, 6',o:{highlight:1}},
    {piece:'aesRound',label:'AES ordinary round: exact intermediate bytes; ShiftRows highlighted',o:{step:1,highlight:1}},
    {piece:'aesRound',label:'AES ordinary round: AddRoundKey highlighted',o:{step:3,highlight:5}},
    {piece:'blockModes',label:'ECB repeated blocks versus CBC chaining with a toy permutation',o:{highlight:1}},
    {piece:'hash',label:'SHA-256 avalanche: cat versus bat; full digests and changed bits',o:{highlight:7}},
    {piece:'hash',label:'SHA-256 one-way property; guesses remain testable',o:{mode:'oneWay'}},
    {piece:'diffieHellman',label:'Diffie-Hellman paint analogy and p=23 arithmetic; public exchange',o:{highlight:1}},
    {piece:'diffieHellman',label:'Diffie-Hellman: both parties compute shared value 2',o:{highlight:2}},
    {piece:'rsa',label:'RSA encryption: 65^17 mod 3233 = 2790',o:{mode:'encrypt',highlight:2}},
    {piece:'rsa',label:'RSA decryption: 2790^2753 mod 3233 = 65',o:{mode:'decrypt',highlight:2}},
    {piece:'signature',label:'Digital signature: unchanged message passes verification (schematic)',o:{highlight:1}},
    {piece:'signature',label:'Digital signature: altered PAY 90 message fails verification (schematic)',o:{received:'PAY 90',highlight:1}},
    {piece:'steganography',label:'ASCII A hidden in eight pixel red-channel least significant bits',o:{embed:1,highlight:7}}
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    info(){return {kind:'asset review stills',frames:frames.map((f,i)=>({frame:i,label:f.label}))};},
    draw(ctx,t,frame){
      const f=frames[Math.max(0,Math.min(frames.length-1,Math.floor(frame)))];
      F.ground(ctx,1280,720,2.5,{motes:{n:38,seed:71}});
      EX[f.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2.5,labels:true},f.o));
    }
  };
})();


/* Three additional states of the password salt comparison. */
(function(){
  'use strict';
  const previous=window.SCENE;
  window.SCENE={...previous,duration:23/24,
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(22,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<20)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.cipherPasswordSalt.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-20],t:0,labels:true});
    },
    info(){const info=previous.info();return {...info,pieces:[...(info.pieces||[]),'cipherPasswordSalt'],
      frames:[...info.frames,
        {frame:20,label:'Password salt: two matches versus zero'},
        {frame:21,label:'Password salt: two bands before hashing'},
        {frame:22,label:'Password salt: one advance list travels'}]};}
  };
})();
