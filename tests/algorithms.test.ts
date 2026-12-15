import { describe, expect, it } from 'vitest';
import { generateArrayListSteps } from '../src/algorithms/array-linked-list';
import { generateGraphTraversalSteps } from '../src/algorithms/bfs-dfs';
import { generateBigOSteps } from '../src/algorithms/big-o-steps';
import { generateHeapSteps } from '../src/algorithms/binary-heap';
import { generateBinarySearchSteps } from '../src/algorithms/binary-search';
import { generateBstSteps } from '../src/algorithms/bst';
import { generateDigraphTopoSteps } from '../src/algorithms/digraph-topo';
import { generateElementarySortSteps } from '../src/algorithms/elementary-sorts';
import { generateHashTableSteps } from '../src/algorithms/hash-table';
import { generateLinearSearchSteps } from '../src/algorithms/linear-search';
import { generateMergesortSteps } from '../src/algorithms/mergesort';
import { generateMstSteps } from '../src/algorithms/mst';
import { generateQuicksortSteps } from '../src/algorithms/quicksort';
import { generateRedBlackSteps } from '../src/algorithms/red-black';
import { generateDijkstraSteps } from '../src/algorithms/shortest-paths';
import { generateStackQueueSteps } from '../src/algorithms/stack-queue';
import { generateSymbolTableSteps } from '../src/algorithms/symbol-table';
import { generateUnionFindSteps } from '../src/algorithms/union-find';

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('Algorithm step generators', () => {
  it('quicksort sorts 100 random arrays correctly (including duplicates and edge cases)', () => {
    const rand = mulberry32(42);
    const edgeCases = [
      [5, 3, 8, 1, 9, 2, 7, 4],
      [1],
      [2, 1],
      [7, 7, 7, 7, 7],
      [9, 8, 7, 6, 5, 4, 3, 2, 1],
      [-5, 0, -10, 3, 3, -5, 12],
    ];

    for (let i = 0; i < 100; i++) {
      const arr =
        i < edgeCases.length
          ? [...edgeCases[i]]
          : Array.from({ length: Math.floor(rand() * 12) + 2 }, () => Math.floor(rand() * 40) - 10);
      const expected = [...arr].sort((a, b) => a - b);
      const steps = generateQuicksortSteps(arr);
      expect(steps.length).toBeGreaterThan(0);
      const finalVals = steps[steps.length - 1].state.values;
      expect(finalVals).toEqual(expected);
    }
  });

  it('stack-queue simulator matches reference stack & queue across 100 random sequences', () => {
    const rand = mulberry32(1337);
    for (let trial = 0; trial < 100; trial++) {
      const refStack: string[] = [];
      const refQueue: string[] = [];
      const cmds: string[] = [];
      const len = Math.floor(rand() * 14) + 2;

      for (let k = 0; k < len; k++) {
        const pick = rand();
        const val = String(Math.floor(rand() * 100));
        if (pick < 0.35) {
          cmds.push(`push ${val}`);
          refStack.push(val);
        } else if (pick < 0.5) {
          cmds.push('pop');
          if (refStack.length > 0) refStack.pop();
        } else if (pick < 0.85) {
          cmds.push(`enqueue ${val}`);
          refQueue.push(val);
        } else {
          cmds.push('dequeue');
          if (refQueue.length > 0) refQueue.shift();
        }
      }

      const steps = generateStackQueueSteps(cmds.join(', '));
      const lastState = steps[steps.length - 1].state;
      expect(lastState.stack).toEqual(refStack);
      expect(lastState.queue).toEqual(refQueue);
    }
  });

  it('DFS and BFS visit exact same connected component across 100 random undirected graphs and BFS distances are valid', () => {
    const rand = mulberry32(999);
    for (let trial = 0; trial < 100; trial++) {
      const n = Math.floor(rand() * 5) + 4; // 4..8 vertices
      const edgeList: string[] = [];
      for (let u = 0; u < n; u++) {
        for (let v = u + 1; v < n; v++) {
          if (rand() < 0.4) edgeList.push(`${u}-${v}`);
        }
      }
      if (edgeList.length === 0) edgeList.push('0-1');

      const source = Math.floor(rand() * n);
      const bfsSteps = generateGraphTraversalSteps(`bfs | s=${source} | ${edgeList.join(', ')}`);
      const dfsSteps = generateGraphTraversalSteps(`dfs | s=${source} | ${edgeList.join(', ')}`);

      const bfsLast = bfsSteps[bfsSteps.length - 1].state;
      const dfsLast = dfsSteps[dfsSteps.length - 1].state;

      const bfsMarked = bfsLast.nodes.map((nd) => nd.marked);
      const dfsMarked = dfsLast.nodes.map((nd) => nd.marked);
      expect(bfsMarked).toEqual(dfsMarked);
      expect(bfsLast.distTo[source]).toBe(0);

      // Every tree edge in BFS increments distance by 1
      for (let v = 0; v < bfsLast.nodes.length; v++) {
        const parent = bfsLast.edgeTo[v];
        if (parent !== null) {
          expect(bfsLast.distTo[v]).toBe((bfsLast.distTo[parent] ?? 0) + 1);
        }
      }
    }
  });

  it('emits persistent keyed IDs and rich animation metadata across all generators', () => {
    // Quicksort persistent IDs & callStack
    const initArr = [5, 3, 8, 1, 9, 2, 7, 4];
    const qsSteps = generateQuicksortSteps(initArr);
    for (const s of qsSteps) {
      expect(s.state.ids.length).toBe(initArr.length);
      expect([...s.state.ids].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
      s.state.ids.forEach((origIdx, curIdx) => {
        expect(s.state.values[curIdx]).toBe(initArr[origIdx]);
      });
    }
    expect(qsSteps[qsSteps.length - 1].state.callStack).toEqual([]);

    // Stack & Queue persistent node IDs
    const sqSteps = generateStackQueueSteps('push 10, push 25, pop, enqueue A, enqueue B, dequeue');
    for (const s of sqSteps) {
      expect(s.state.stackNodes.map((n) => n.value)).toEqual(s.state.stack);
      expect(s.state.queueNodes.map((n) => n.value)).toEqual(s.state.queue);
      const ids = [...s.state.stackNodes, ...s.state.queueNodes].map((n) => n.id);
      expect(new Set(ids).size).toBe(ids.length);
    }

    // DFS backtrack & BFS activeWaveDist
    const dfsSteps = generateGraphTraversalSteps('dfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5');
    expect(dfsSteps.some((s) => s.state.probeStatus === 'backtrack' && s.state.backtrackFrom !== null)).toBe(true);

    const bfsSteps = generateGraphTraversalSteps('bfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5');
    expect(bfsSteps.some((s) => s.state.activeWaveDist === 1)).toBe(true);
  });

  it('verifies Chapters 0–4 new algorithm generators produce exact expected outputs', () => {
    // 0.1 Linear Search
    const lsHit = generateLinearSearchSteps('14, 7, 23, 5 | target=23');
    expect(lsHit[lsHit.length - 1].vars.ketQua).toBe(2);
    const lsMiss = generateLinearSearchSteps('14, 7, 23, 5 | target=99');
    expect(lsMiss[lsMiss.length - 1].vars.ketQua).toBe(-1);

    // 0.2 Big-O
    const boLin = generateBigOSteps('linear | 4, 9, 2, 11, 6, 8');
    expect(boLin[boLin.length - 1].vars.max).toBe(11);
    const boQuad = generateBigOSteps('quad | 4, 2, 4, 7, 2, 4');
    expect(boQuad[boQuad.length - 1].counters?.compares).toBe(15);

    // 0.3 Array vs Linked List
    const alSteps = generateArrayListSteps('10, 20, 30, 40 | pos=0 | val=99');
    expect(alSteps[alSteps.length - 1].state.values).toEqual([99, 10, 20, 30, 40]);
    expect(alSteps[alSteps.length - 1].state.linkedView?.items.map((x) => x.value)).toEqual([
      '99',
      '10',
      '20',
      '30',
      '40',
    ]);

    // 1.2 Union-Find
    const ufSteps = generateUnionFindSteps('n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)');
    expect(ufSteps[ufSteps.length - 1].vars.count).toBe(1);

    // 1.3 Binary Search
    const bsSteps = generateBinarySearchSteps('2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23');
    expect(bsSteps[bsSteps.length - 1].vars.ketQua).toBe(5);

    // 2.1 Elementary Sorts & 2.2 Mergesort
    const selSteps = generateElementarySortSteps('selection | 7, 3, 9, 1, 5, 2');
    expect(selSteps[selSteps.length - 1].state.values).toEqual([1, 2, 3, 5, 7, 9]);
    const insSteps = generateElementarySortSteps('insertion | 1, 2, 4, 3, 5, 6');
    expect(insSteps[insSteps.length - 1].state.values).toEqual([1, 2, 3, 4, 5, 6]);
    expect(insSteps[insSteps.length - 1].counters?.swaps).toBe(1);
    const mgSteps = generateMergesortSteps([8, 3, 7, 1, 6, 2, 5, 4]);
    expect(mgSteps[mgSteps.length - 1].state.values).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);

    // 2.3 Binary Heap
    const heapSteps = generateHeapSteps('40, 20, 75, 50, 90, delMax, 85');
    expect(heapSteps[heapSteps.length - 1].vars.max).toBe(85);

    // 3.1 Symbol Table, 3.2 BST, 3.3 Red-Black, 3.4 Hash Table
    const stSteps = generateSymbolTableSteps('put 10=A, put 30=C, put 50=E, put 25=B, get 30');
    expect(stSteps[stSteps.length - 1].state.values).toEqual([10, 25, 30, 50]);
    const bstSteps = generateBstSteps('50, 30, 70, 20, 40, 60, 80, inorder');
    expect(bstSteps[bstSteps.length - 1].state.banner).toContain('20 → 30 → 40 → 50 → 60 → 70 → 80');
    const rbSteps = generateRedBlackSteps('10, 20, 30, 40, 50, 25, 15');
    expect(rbSteps[rbSteps.length - 1].state.nodes.length).toBe(7);
    expect(rbSteps[rbSteps.length - 1].state.nodes.find((n) => !n.red)).toBeDefined();
    const hashSteps = generateHashTableSteps('probing | m=7 | put 10=A, put 17=B, put 24=C, get 24');
    expect(hashSteps[hashSteps.length - 1].state.foundAt).toBe(5);

    // 4.2 Digraph Topo, 4.3 MST, 4.4 Shortest Paths
    const topoOk = generateDigraphTopoSteps('0->1, 0->2, 1->3, 2->3, 2->4, 3->5, 4->5');
    expect(topoOk[topoOk.length - 1].state.bottomItems).toEqual(['0', '2', '4', '1', '3', '5']);
    const topoCycle = generateDigraphTopoSteps('0->1, 1->2, 2->0, 2->3');
    expect(topoCycle[topoCycle.length - 1].vars.hasCycle).toBe('CÓ');

    const kruskalSteps = generateMstSteps('kruskal | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3');
    const primSteps = generateMstSteps('prim | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3');
    expect(kruskalSteps[kruskalSteps.length - 1].state.totalWeight).toBe(13);
    expect(primSteps[primSteps.length - 1].state.totalWeight).toBe(13);

    const spSteps = generateDijkstraSteps('s=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3');
    const spFinal = spSteps[spSteps.length - 1].state;
    expect(spFinal.distTo?.[1]).toBe(3);
    expect(spFinal.distTo?.[5]).toBe(13);
  });
});
