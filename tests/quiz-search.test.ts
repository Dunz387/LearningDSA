import { describe, expect, it } from 'vitest';
import { QUIZ_PACKS } from '../content/quizzes';
import { generateGraphTraversalSteps } from '../src/algorithms/bfs-dfs';
import { generateHeapSteps } from '../src/algorithms/binary-heap';
import { generateBinarySearchSteps } from '../src/algorithms/binary-search';
import { generateDigraphTopoSteps } from '../src/algorithms/digraph-topo';
import { generateElementarySortSteps } from '../src/algorithms/elementary-sorts';
import { generateHashTableSteps } from '../src/algorithms/hash-table';
import { generateMstSteps } from '../src/algorithms/mst';
import { generateQuicksortSteps } from '../src/algorithms/quicksort';
import { generateDijkstraSteps } from '../src/algorithms/shortest-paths';
import { generateStackQueueSteps } from '../src/algorithms/stack-queue';
import { generateUnionFindSteps } from '../src/algorithms/union-find';
import { checkQuestionAnswer, normalizeAnswer } from '../src/components/quiz';
import { foldVietnamese, searchSite } from '../src/services/search';

describe('Quiz grading, state predictions, and Vietnamese search', () => {
  it('normalizes whitespace, casing, and brackets for fill-in answers', () => {
    expect(normalizeAnswer('  [2, 3, 4] ')).toBe('2,3,4');
    expect(normalizeAnswer(' B ')).toBe('b');
    expect(normalizeAnswer('  40  ')).toBe('40');
  });

  it('all 18 quiz packs contain 6–8 questions covering 3 levels, wrongReasons, and 2 Java exercises', () => {
    expect(Object.keys(QUIZ_PACKS).length).toBe(18);
    for (const pack of Object.values(QUIZ_PACKS)) {
      expect(pack.questions.length).toBeGreaterThanOrEqual(6);
      expect(pack.questions.length).toBeLessThanOrEqual(8);

      const levels = new Set(pack.questions.map((q) => q.level));
      expect(levels.has('remember')).toBe(true);
      expect(levels.has('understand')).toBe(true);
      expect(levels.has('apply')).toBe(true);

      for (const q of [...pack.checks, ...pack.questions]) {
        if (q.options) {
          const correctSet = new Set(Array.isArray(q.correct) ? q.correct : [q.correct]);
          for (const opt of q.options) {
            if (!correctSet.has(opt.id)) {
              expect(opt.wrongReason, `Option ${opt.id} in ${q.id} needs wrongReason`).toBeTruthy();
            }
          }
        }
      }

      expect(pack.exercises.length).toBe(2);
      expect(pack.exercises[0].difficulty).toBe('Dễ');
      expect(pack.exercises[1].difficulty).toBe('Trung bình');
    }
  });

  it('verifies state-prediction quiz answers directly against TypeScript algorithm simulators', () => {
    // sq5: push 10, push 25, push 40, pop -> popped 40
    const sq5Steps = generateStackQueueSteps('push 10, push 25, push 40, pop');
    const sq5Out = sq5Steps[sq5Steps.length - 1].state.lastOutput;
    expect(sq5Out).toBe('40');
    const qSq5 = QUIZ_PACKS['stack-queue'].questions.find((q) => q.id === 'sq5')!;
    expect(checkQuestionAnswer(qSq5, sq5Out!)).toBe(true);

    // sq6: enqueue A, enqueue B, enqueue C, dequeue, enqueue D -> front is B
    const sq6Steps = generateStackQueueSteps('enqueue A, enqueue B, enqueue C, dequeue, enqueue D');
    const sq6Front = sq6Steps[sq6Steps.length - 1].state.queue[0];
    expect(sq6Front).toBe('B');
    const qSq6 = QUIZ_PACKS['stack-queue'].questions.find((q) => q.id === 'sq6')!;
    expect(checkQuestionAnswer(qSq6, sq6Front)).toBe(true);

    // qs5 & qs6: first partition of [5, 3, 8, 1, 9, 2, 7, 4] -> pivot 5 lands at index 4, a[0] becomes 2
    const qsSteps = generateQuicksortSteps([5, 3, 8, 1, 9, 2, 7, 4]);
    const firstPivotPlaced = qsSteps.find((s) => s.line === 'qs_swap_pivot')!;
    expect(firstPivotPlaced.state.pivotIndex).toBe(4);
    expect(firstPivotPlaced.state.values[4]).toBe(5);
    expect(firstPivotPlaced.state.values[0]).toBe(2);
    expect(checkQuestionAnswer(QUIZ_PACKS.quicksort.questions.find((q) => q.id === 'qs5')!, '4')).toBe(true);
    expect(checkQuestionAnswer(QUIZ_PACKS.quicksort.questions.find((q) => q.id === 'qs6')!, '2')).toBe(true);

    // gr5: BFS distTo[4] on 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5 -> 2
    const bfsSteps = generateGraphTraversalSteps('bfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5');
    const bfsFinal = bfsSteps[bfsSteps.length - 1].state;
    expect(bfsFinal.distTo[4]).toBe(2);
    expect(
      checkQuestionAnswer(
        QUIZ_PACKS['undirected-graphs'].questions.find((q) => q.id === 'gr5')!,
        String(bfsFinal.distTo[4])
      )
    ).toBe(true);

    // gr6: DFS edgeTo[5] on same graph -> 3
    const dfsSteps = generateGraphTraversalSteps('dfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5');
    const dfsFinal = dfsSteps[dfsSteps.length - 1].state;
    expect(dfsFinal.edgeTo[5]).toBe(3);
    expect(
      checkQuestionAnswer(
        QUIZ_PACKS['undirected-graphs'].questions.find((q) => q.id === 'gr6')!,
        String(dfsFinal.edgeTo[5])
      )
    ).toBe(true);

    // Additional Ch.0–4 state-prediction verifications
    const ufSteps = generateUnionFindSteps('n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)');
    expect(checkQuestionAnswer(QUIZ_PACKS['union-find'].questions.find((q) => q.id === 'uf5')!, String(ufSteps[ufSteps.length - 1].vars.count))).toBe(true);

    const bsSteps = generateBinarySearchSteps('2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23');
    expect(checkQuestionAnswer(QUIZ_PACKS['binary-search'].questions.find((q) => q.id === 'bs4')!, String(bsSteps[bsSteps.length - 1].vars.ketQua))).toBe(true);

    const selSteps = generateElementarySortSteps('selection | 7, 3, 9, 1, 5, 2');
    expect(checkQuestionAnswer(QUIZ_PACKS['elementary-sorts'].questions.find((q) => q.id === 'es4')!, String(selSteps[selSteps.length - 1].counters?.compares))).toBe(true);
    const insSteps = generateElementarySortSteps('insertion | 1, 2, 4, 3, 5, 6');
    expect(checkQuestionAnswer(QUIZ_PACKS['elementary-sorts'].questions.find((q) => q.id === 'es5')!, String(insSteps[insSteps.length - 1].counters?.swaps))).toBe(true);

    const pqSteps = generateHeapSteps('40, 20, 75, 50, 90, delMax, 85');
    const pqReadStep = pqSteps.find((s) => s.line === 'pq_del_read')!;
    expect(checkQuestionAnswer(QUIZ_PACKS['priority-queue'].questions.find((q) => q.id === 'pq4')!, String(pqReadStep.vars.max))).toBe(true);
    const pqAfterDel = pqSteps.find((s) => s.line === 'pq_sink_swap' || s.line === 'pq_sink_ok')!;
    expect(checkQuestionAnswer(QUIZ_PACKS['priority-queue'].questions.find((q) => q.id === 'pq5')!, String(pqAfterDel.vars.max))).toBe(true);

    const htSteps = generateHashTableSteps('probing | m=7 | put 10=A, put 17=B, put 24=C, put 3=D, get 24');
    expect(checkQuestionAnswer(QUIZ_PACKS['hash-tables'].questions.find((q) => q.id === 'ht4')!, String(htSteps[htSteps.length - 1].state.foundAt))).toBe(true);

    const dgSteps = generateDigraphTopoSteps('0->1, 0->2, 1->3, 2->3, 2->4, 3->5, 4->5');
    expect(checkQuestionAnswer(QUIZ_PACKS['directed-graphs'].questions.find((q) => q.id === 'dg4')!, dgSteps[dgSteps.length - 1].state.bottomItems!.join(', '))).toBe(true);

    const mstSteps = generateMstSteps('kruskal | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3');
    expect(checkQuestionAnswer(QUIZ_PACKS.mst.questions.find((q) => q.id === 'mst4')!, String(mstSteps[mstSteps.length - 1].state.totalWeight))).toBe(true);

    const spSteps = generateDijkstraSteps('s=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3');
    const spFinal = spSteps[spSteps.length - 1].state;
    expect(checkQuestionAnswer(QUIZ_PACKS['shortest-paths'].questions.find((q) => q.id === 'sp4')!, String(spFinal.distTo?.[1]))).toBe(true);
    expect(checkQuestionAnswer(QUIZ_PACKS['shortest-paths'].questions.find((q) => q.id === 'sp5')!, String(spFinal.distTo?.[5]))).toBe(true);
  });

  it('supports diacritic-insensitive Vietnamese search', () => {
    expect(foldVietnamese('Ngăn xếp & Đồ thị')).toBe('ngan xep & do thi');
    const stackRes = searchSite('ngan xep');
    expect(stackRes.some((r) => r.route.includes('1-1-stack-queue'))).toBe(true);

    const graphRes = searchSite('do thi');
    expect(graphRes.some((r) => r.route.includes('4-1-undirected-graphs'))).toBe(true);
  });
});
