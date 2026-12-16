# PQC: reusable post-quantum encryption drawing

One 16-second Comparison, registered as `EXPLAIN.pqcHandshake`, with `EXPLAIN.pqcKit` providing only state, parts, text and the call to the shared comparison. The single-page brief fixes the motion type; a multi-page type distribution does not apply.

## Loading and API

The manifest loads the pack helper before the handshake piece. Call `EXPLAIN.pqcHandshake.draw(ctx, {ox:0,oy:0,s:1}, options)`.

| Option | Meaning |
| --- | --- |
| p | Progress from 0 to 1; default 1. Clock is 16*p seconds. |
| phase | Optional progress alias, clamped to 0 through 1. |
| t | Accepted; progress owns the clock. |
| alpha | Overall opacity, default 1. |
| labels | False hides title, current stage and schematic note. Depicted words and numbers remain. |
| highlight | Named part or intensity map; standard parts transforms and selections apply. |

No background, assets, random state or private motion component. Night lab palette, 1280 x 720 design frame, 44 px title and at least 36 px text. The showcase contains the same piece at p=1, p=0 and p=0.5.

## Mechanism and timing

`EXPLAIN.motion.comparison` runs four shared steps in its default 2-to-14-second window (each step holds, changes
from 25% to 90% of its 3 seconds, then holds). Both rows are drawn by one `drawCopy` callback with the setting "Key
exchange": classic (an X25519 lock) and hybrid (the same X25519 lock plus an ML-KEM lock). The shared future quantum
computer sits on the left of both rows. Only the paired rows move together; inside a row one thing moves at a time.

1. 0-2 seconds: the complete calm picture: the computer (dim), both rows, both recordings empty.
2. Step 1 (2-5 s): a recorder head crosses each recording and writes the same example ciphertext, 7X#9 Q@2!K.
3. Step 2 (5-8 s): years pass; the computer's 16 qubits light row by row as it is built (no date is predicted).
4. Step 3 (8-11 s): a signal from the computer (Shor's algorithm) reaches each row's X25519 lock, which opens.
5. Step 4 (11-14 s): the signal goes on. Classic: it reaches the recording, which becomes readable (MEET AT 9,
   amber). Hybrid: the ML-KEM lock stops it, and the recording stays sealed.
6. 14-16 seconds: the gap, "Classic: readable. Hybrid: still sealed.", and the key sizes in the note.

## Named parts

Shared: title, stage, computer, computer-label, computer-status, gap, note.

Each row (classic, hybrid): name, x25519-lock, recording; the hybrid row adds mlkem-lock. The recorder head and the
attack signals are transient (`EXPLAIN.motion.mover` and `arrival`) and are not advertised as parts.

## Limits

Locks and recordings are schematic. The same example message is used for both rows, not identical real ciphertext. Both secrets are combined in a hybrid handshake; the icons do not mean the payload is encrypted twice. Shor attacks the public-key protection, not AES. Component key sizes are not full handshake sizes. The hypothetical outcome is an all-or-nothing illustration, not a measured success rate or a proof that ML-KEM is unbreakable. Fact rows Q001-Q015 distinguish the assumptions, dates and populations.
