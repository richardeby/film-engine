/* Bare review C: same frame list as assets/coin/showcase.json. All piece calls force labels:false. */
/* [coin-lab] Sixteen review stills, two per asset. NOT a film.
   Frames use held local times/options so each still shows a meaningful state.
   Matching labels: assets/coin/showcase.json. No narration, audio or requests. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, V = F.view(640, 360, 1);
  const shots = [
    { piece: 'blockchain', label: 'Blockchain: intact hash pointers', o: { t: 2, highlight: 2 } },
    { piece: 'blockchain', label: 'Blockchain: edit breaks the next pointer; descendants depend on it', o: { t: 2, editIndex: 1, rewrite: 0, highlight: 1 } },
    { piece: 'proofWork', label: 'Proof of work: toy target 64, nonce 1 succeeds', o: { t: 2, target: 64, trial: 1, highlight: 'nonce' } },
    { piece: 'proofWork', label: 'Proof of work: lower toy target 16, nonce 10 succeeds', o: { t: 2, target: 16, trial: 10, highlight: 'target' } },
    { piece: 'proofStake', label: 'Proof of stake: weighted selection chooses B', o: { t: 2, pick: 0.24, phase: 'propose', highlight: 1 } },
    { piece: 'proofStake', label: 'Proof of stake: another selection chooses D; other validators check', o: { t: 2, pick: 0.79, phase: 'check', highlight: 3 } },
    { piece: 'wallet', label: 'Wallet: private key, public key, chain-specific address', o: { t: 2, mode: 'derive', progress: 1, highlight: 'private' } },
    { piece: 'wallet', label: 'Wallet: sign locally; verify with public key and signature', o: { t: 2, mode: 'sign', progress: 1, highlight: 'public' } },
    { piece: 'transactions', label: 'Bitcoin UTXOs: 10000 sat in, 6000 payment, 3000 change, 1000 fee', o: { t: 2, mode: 'utxo', settled: true, highlight: 'output' } },
    { piece: 'transactions', label: 'Ethereum accounts: 3 ETH transfer plus 0.001 ETH fee; nonce increments', o: { t: 2, mode: 'account', settled: true, highlight: 'sender' } },
    { piece: 'consensus', label: 'Double-spend: two transactions spend the same UTXO', o: { t: 2, mode: 'conflict', highlight: 'A' } },
    { piece: 'consensus', label: 'Fork: most accumulated valid work selects A; B is stale', o: { t: 2, mode: 'fork', resolved: 1, highlight: 'tip' } },
    { piece: 'coinSupply', label: 'Bitcoin subsidy: five eras from 50 to 3.125 BTC', o: { t: 2, mode: 'subsidy', highlight: 4 } },
    { piece: 'coinSupply', label: 'Bitcoin issuance: scheduled supply approaches the cap near 21 million', o: { t: 2, mode: 'cumulative', highlight: 8 } },
    { piece: 'smartContract', label: 'Contract: invoked code updates state; 50000 gas at 20 gwei', o: { t: 2, authorized: true, progress: 1, highlight: 'code' } },
    { piece: 'smartContract', label: 'Contract: revert leaves app state unchanged; 30000 gas still charged', o: { t: 2, authorized: false, progress: 1, gasUsed: 30000, highlight: 'gas' } },
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: shots.length / 24, shots,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(shots.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0))), shot = shots[index];
      F.ground(ctx, 1280, 720, shot.o.t, {});
      EX[shot.piece].draw(ctx, V, Object.assign({}, { p: 1, labels:false, ...shot.o }, {labels:false}));
      F.vignette(ctx, 1280, 720, 0.35);
    },
  };
})();
