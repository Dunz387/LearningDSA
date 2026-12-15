import { Step, TreeEdgeViz, TreeNodeViz, TreeVizState } from '../viz/types';

export type HeapCmd = { type: 'insert'; value: number } | { type: 'delMax' };

export function parseHeapInput(raw: string): HeapCmd[] {
  const tokens = raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập lệnh heap (ví dụ: 40, 20, 75, 50, 90, delMax, 85).');
  }
  if (tokens.length > 14) {
    throw new Error('Tối đa 14 lệnh để cây heap hiển thị rõ ràng.');
  }

  const cmds: HeapCmd[] = [];
  for (const tok of tokens) {
    const low = tok.toLowerCase();
    if (low === 'delmax' || low === 'del' || low === 'pop') {
      cmds.push({ type: 'delMax' });
    } else {
      const m = tok.match(/^(?:insert\s+|ins\s+|add\s+)?(-?\d+)$/i);
      if (!m) throw new Error(`Lệnh "${tok}" không hợp lệ (nhập số hoặc delMax).`);
      cmds.push({ type: 'insert', value: Number(m[1]) });
    }
  }
  return cmds;
}

function buildHeapLayout(heap: Array<{ id: number; value: number }>): {
  nodes: TreeNodeViz[];
  edges: TreeEdgeViz[];
} {
  // 1-based heap stored at indices 0..heap.length-1 (index 0 corresponds to heap position k=1)
  const nodes: TreeNodeViz[] = [];
  const edges: TreeEdgeViz[] = [];

  for (let idx = 0; idx < heap.length; idx++) {
    const k = idx + 1; // 1-indexed heap pos
    const level = Math.floor(Math.log2(k));
    const levelStart = 1 << level;
    const posInLevel = k - levelStart;
    const slotsInLevel = 1 << level;
    const width = 560;
    const startX = 40;
    const slotW = width / slotsInLevel;
    const x = Math.round(startX + (posInLevel + 0.5) * slotW);
    const y = 56 + level * 58;

    nodes.push({
      id: heap[idx].id,
      label: String(heap[idx].value),
      sublabel: `[${k}]`,
      x,
      y,
    });

    if (k > 1) {
      const parentIdx = Math.floor(k / 2) - 1;
      edges.push({ from: heap[parentIdx].id, to: heap[idx].id });
    }
  }

  return { nodes, edges };
}

export function generateHeapSteps(raw: string): Step<TreeVizState>[] {
  const cmds = parseHeapInput(raw);
  const heap: Array<{ id: number; value: number }> = [];
  let nextId = 1;
  let compares = 0;
  let swaps = 0;
  const steps: Step<TreeVizState>[] = [];

  const snap = (
    line: string,
    message: string,
    extra: {
      activeNodeId?: number | null;
      foundNodeId?: number | null;
      swappedIds?: [number, number];
      compareBadge?: TreeVizState['compareBadge'];
      banner?: string;
      milestone?: Step<TreeVizState>['milestone'];
    } = {}
  ) => {
    const { nodes, edges } = buildHeapLayout(heap);
    steps.push({
      line,
      message,
      vars: {
        size: heap.length,
        max: heap.length > 0 ? heap[0].value : '-',
      },
      counters: { compares, swaps },
      milestone: extra.milestone,
      state: {
        mode: 'heap',
        nodes,
        edges,
        activeNodeId: extra.activeNodeId,
        foundNodeId: extra.foundNodeId,
        swappedIds: extra.swappedIds,
        compareBadge: extra.compareBadge,
        heapArray: heap.map((h) => ({ ...h })),
        banner: extra.banner ?? `Max-Heap hiện có ${heap.length} phần tử`,
      },
    });
  };

  snap('pq_init', 'Khởi tạo MaxPQ rỗng (n = 0).');

  for (const cmd of cmds) {
    if (cmd.type === 'insert') {
      if (heap.length >= 11) continue;
      const item = { id: nextId++, value: cmd.value };
      heap.push(item);
      snap('pq_insert_end', `insert(${cmd.value}): Đưa ${cmd.value} vào cuối mảng tại vị trí pq[${heap.length}].`, {
        activeNodeId: item.id,
        compareBadge: { nodeId: item.id, text: `Thêm cuối @${heap.length}`, tone: 'pass' },
        milestone: 'action',
      });

      let k = heap.length;
      while (k > 1) {
        compares++;
        const parIdx = Math.floor(k / 2) - 1;
        const curIdx = k - 1;
        if (heap[parIdx].value < heap[curIdx].value) {
          const parNode = heap[parIdx];
          const curNode = heap[curIdx];
          heap[parIdx] = curNode;
          heap[curIdx] = parNode;
          swaps++;
          snap(
            'pq_swim_swap',
            `swim(${k}): Con (${curNode.value}) > cha (${parNode.value}) → nổi lên vị trí ${Math.floor(k / 2)}!`,
            {
              activeNodeId: curNode.id,
              swappedIds: [parNode.id, curNode.id],
              compareBadge: { nodeId: curNode.id, text: `${curNode.value} > ${parNode.value} ↑`, tone: 'swap' },
              milestone: 'swap',
            }
          );
          k = Math.floor(k / 2);
        } else {
          snap(
            'pq_swim_cmp',
            `swim(${k}): Cha (${heap[parIdx].value}) ≥ con (${heap[curIdx].value}) → bất biến Max-Heap đã đạt!`,
            {
              foundNodeId: heap[curIdx].id,
              compareBadge: { nodeId: heap[curIdx].id, text: `Đúng chỗ ✓`, tone: 'done' },
            }
          );
          break;
        }
      }
    } else {
      if (heap.length === 0) continue;
      const maxItem = heap[0];
      const lastItem = heap[heap.length - 1];
      snap('pq_del_read', `delMax(): Phần tử lớn nhất ở gốc pq[1] = ${maxItem.value}.`, {
        foundNodeId: maxItem.id,
        compareBadge: { nodeId: maxItem.id, text: `Max = ${maxItem.value}`, tone: 'done' },
      });

      if (heap.length === 1) {
        heap.pop();
        snap('pq_del_return', `Lấy ${maxItem.value} ra, heap trở về rỗng.`, { milestone: 'action' });
        continue;
      }

      heap[0] = lastItem;
      heap.pop();
      swaps++;
      snap(
        'pq_del_swap',
        `Xóa max = ${maxItem.value}, đưa phần tử cuối ${lastItem.value} lên tạm ở gốc pq[1] rồi gọi sink(1).`,
        {
          activeNodeId: lastItem.id,
          compareBadge: { nodeId: lastItem.id, text: `Đưa lên gốc`, tone: 'swap' },
          milestone: 'action',
        }
      );

      let k = 1;
      const n = heap.length;
      while (2 * k <= n) {
        let j = 2 * k;
        if (j < n && heap[j - 1].value < heap[j].value) {
          j++;
        }
        compares++;
        if (heap[k - 1].value >= heap[j - 1].value) {
          snap(
            'pq_sink_ok',
            `sink(${k}): Cha (${heap[k - 1].value}) ≥ con lớn hơn (${heap[j - 1].value}) → dừng chìm!`,
            {
              foundNodeId: heap[k - 1].id,
              compareBadge: { nodeId: heap[k - 1].id, text: `Ổn định ✓`, tone: 'done' },
            }
          );
          break;
        }
        const curNode = heap[k - 1];
        const childNode = heap[j - 1];
        heap[k - 1] = childNode;
        heap[j - 1] = curNode;
        swaps++;
        snap(
          'pq_sink_swap',
          `sink(${k}): Cha (${curNode.value}) < con lớn hơn (${childNode.value}) → chìm xuống vị trí ${j}!`,
          {
            activeNodeId: curNode.id,
            swappedIds: [curNode.id, childNode.id],
            compareBadge: { nodeId: curNode.id, text: `${curNode.value} < ${childNode.value} ↓`, tone: 'swap' },
            milestone: 'swap',
          }
        );
        k = j;
      }
    }
  }

  return steps;
}
