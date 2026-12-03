/* Bare review C: same frame list as assets/lang/showcase.json. All piece calls force labels:false. */
/* lang-lab review atlas: one deliberate still per frame. NOT a film.
   Frame labels: assets/lang/showcase.json. Each frame is independently seekable.
   No narration, audio, browser dependencies or JSON fetches. */
(function () {
  'use strict';
  const frames = [
  {
    "asset": "langCodeRuns",
    "label": "Source, tokens, syntax tree and toy bytecode through a VM to the CPU",
    "options": {
      "mode": "pipeline",
      "highlight": 3
    }
  },
  {
    "asset": "langCodeRuns",
    "label": "Compiled, interpreted and JIT implementation strategies",
    "options": {
      "mode": "routes",
      "highlight": "jit"
    }
  },
  {
    "asset": "langTree",
    "label": "Early languages: selective influences and qualified historical milestones",
    "options": {
      "page": 0,
      "highlight": "algol"
    }
  },
  {
    "asset": "langTree",
    "label": "Modern languages: selected influences and public release dates",
    "options": {
      "page": 1,
      "highlight": "cpp"
    }
  },
  {
    "asset": "langParadigms",
    "label": "The same sum in three styles, after one input",
    "options": {
      "step": 1,
      "highlight": "imperative"
    }
  },
  {
    "asset": "langParadigms",
    "label": "The same sum in three styles, all produce ten",
    "options": {
      "step": 3,
      "highlight": "functional"
    }
  },
  {
    "asset": "langArray",
    "label": "Array: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langArray",
    "label": "Array: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langLinkedList",
    "label": "Linked list: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langLinkedList",
    "label": "Linked list: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langStack",
    "label": "Stack: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langStack",
    "label": "Stack: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langQueue",
    "label": "Queue: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langQueue",
    "label": "Queue: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langHashMap",
    "label": "Hash map: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langHashMap",
    "label": "Hash map: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langBinaryTree",
    "label": "Binary search tree: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langBinaryTree",
    "label": "Binary search tree: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langGraph",
    "label": "Undirected graph: insertion nearly complete",
    "options": {
      "op": "insert",
      "u": 0.85
    }
  },
  {
    "asset": "langGraph",
    "label": "Undirected graph: completed lookup (peek for stack and queue)",
    "options": {
      "op": "lookup",
      "u": 1
    }
  },
  {
    "asset": "langSortCompare",
    "label": "Bubble, merge and quicksort on identical bars at trace index five",
    "options": {
      "step": 5
    }
  },
  {
    "asset": "langBubbleSort",
    "label": "Bubble sort: a key comparison or move",
    "options": {
      "step": 2
    }
  },
  {
    "asset": "langBubbleSort",
    "label": "Bubble sort: sorted result",
    "options": {
      "step": 9999
    }
  },
  {
    "asset": "langMergeSort",
    "label": "Merge sort: completed output buffer before commit",
    "options": {
      "step": 14
    }
  },
  {
    "asset": "langMergeSort",
    "label": "Merge sort: sorted result",
    "options": {
      "step": 9999
    }
  },
  {
    "asset": "langQuicksort",
    "label": "Quicksort: a key comparison or move",
    "options": {
      "step": 6
    }
  },
  {
    "asset": "langQuicksort",
    "label": "Quicksort: sorted result",
    "options": {
      "step": 9999
    }
  },
  {
    "asset": "langBinarySearch",
    "label": "Binary search: half discarded, next middle compared",
    "options": {
      "step": 1
    }
  },
  {
    "asset": "langBinarySearch",
    "label": "Binary search: target found at zero-based index four",
    "options": {
      "step": 99
    }
  },
  {
    "asset": "langBigO",
    "label": "Six growth functions on shared linear axes",
    "options": {
      "scale": "linear"
    }
  },
  {
    "asset": "langBigO",
    "label": "Six growth functions on shared logarithmic vertical axes",
    "options": {
      "scale": "log"
    }
  },
  {
    "asset": "langMemory",
    "label": "Stack frames root two cycles of heap objects",
    "options": {
      "phase": "live"
    }
  },
  {
    "asset": "langMemory",
    "label": "After return and tracing, the unreachable cycle has been reclaimed",
    "options": {
      "phase": "sweep"
    }
  },
  {
    "asset": "langThreads",
    "label": "Race: two reads of zero and two writes of one",
    "options": {
      "mode": "race",
      "step": 99
    }
  },
  {
    "asset": "langThreads",
    "label": "Lock: protected increments produce two",
    "options": {
      "mode": "lock",
      "step": 99
    }
  },
  {
    "asset": "langEventLoop",
    "label": "I/O callback queued while the current task is still on the stack",
    "options": {
      "step": 2
    }
  },
  {
    "asset": "langEventLoop",
    "label": "The event loop dispatches the callback after the stack empties",
    "options": {
      "step": 4
    }
  }
];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    reviews: frames,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(frames.length - 1, Math.floor(frame)));
      const entry = frames[i], fixedTime = 2.75;
      FLAT.ground(ctx, 1280, 720, fixedTime, { motes: { n: 32, seed: 81 } });
      EXPLAIN[entry.asset].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({}, Object.assign({ p: 1, t: fixedTime, labels:false }, entry.options), {labels:false}));
    },
  };
})();
