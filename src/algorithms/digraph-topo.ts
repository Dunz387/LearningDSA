import { Step, StepMilestone, WeightedEdgeViz, WeightedGraphVizState, WeightedNodeViz } from '../viz/types';

export function parseDigraphInput(raw: string): {
  numVertices: number;
  edges: Array<[number, number]>;
} {
  const tokens = raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập cạnh có hướng (ví dụ: 0->1, 0->2, 1->3, 2->3).');
  }

  const edges: Array<[number, number]> = [];
  let maxV = 0;

  for (const tok of tokens) {
    const m = tok.match(/^(\d+)\s*(?:->|→|-)\s*(\d+)$/);
    if (!m) throw new Error(`Cạnh "${tok}" không đúng dạng u->v.`);
    const u = Number(m[1]);
    const v = Number(m[2]);
    if (u === v) throw new Error(`Không hỗ trợ cạnh tự lặp (${u}->${v}).`);
    maxV = Math.max(maxV, u, v);
    edges.push([u, v]);
  }

  const numVertices = maxV + 1;
  if (numVertices > 8) throw new Error('Tối đa 8 đỉnh (0..7) để hiển thị rõ ràng.');
  return { numVertices, edges };
}

function layoutWeightedNodes(n: number): Array<{ id: number; x: number; y: number }> {
  if (n === 6) {
    return [
      { id: 0, x: 70, y: 128 },
      { id: 1, x: 165, y: 56 },
      { id: 2, x: 165, y: 196 },
      { id: 3, x: 265, y: 56 },
      { id: 4, x: 265, y: 196 },
      { id: 5, x: 356, y: 128 },
    ];
  }
  const cx = 195;
  const cy = 132;
  const rx = 128;
  const ry = 88;
  return Array.from({ length: n }, (_, id) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * id) / n;
    return {
      id,
      x: Math.round(cx + rx * Math.cos(angle)),
      y: Math.round(cy + ry * Math.sin(angle)),
    };
  });
}

export function generateDigraphTopoSteps(raw: string): Step<WeightedGraphVizState>[] {
  const { numVertices, edges } = parseDigraphInput(raw);
  const adj: number[][] = Array.from({ length: numVertices }, () => []);
  const edgeKeys = new Set<string>();
  const uniqueEdges: Array<[number, number]> = [];

  for (const [u, v] of edges) {
    const k = `${u}->${v}`;
    if (!edgeKeys.has(k)) {
      edgeKeys.add(k);
      uniqueEdges.push([u, v]);
      adj[u].push(v);
    }
  }
  for (const list of adj) list.sort((a, b) => a - b);

  const coords = layoutWeightedNodes(numVertices);
  const marked = Array<boolean>(numVertices).fill(false);
  const onStack = Array<boolean>(numVertices).fill(false);
  const edgeTo = Array<number | null>(numVertices).fill(null);
  const treeSet = new Set<string>();
  const postOrder: number[] = [];
  let hasCycle = false;
  let visitedCount = 0;

  const steps: Step<WeightedGraphVizState>[] = [];

  const snap = (
    line: string,
    message: string,
    extra: {
      current?: number | null;
      activeFrom?: number | null;
      activeTo?: number | null;
      probeNote?: string;
      cycleEdge?: string;
      milestone?: StepMilestone;
    } = {}
  ) => {
    const nodes: WeightedNodeViz[] = coords.map((c) => {
      let highlight: WeightedNodeViz['highlight'] = null;
      if (extra.current === c.id) highlight = 'current';
      else if (marked[c.id]) highlight = 'visited';
      return { id: c.id, x: c.x, y: c.y, highlight };
    });

    const vizEdges: WeightedEdgeViz[] = uniqueEdges.map(([u, v]) => {
      const k = `${u}->${v}`;
      let status: WeightedEdgeViz['status'] = 'default';
      if (k === extra.cycleEdge) status = 'cycle';
      else if (extra.activeFrom === u && extra.activeTo === v) status = 'probing';
      else if (treeSet.has(k)) status = 'tree';
      return { u, v, directed: true, status };
    });

    const topoOrder = [...postOrder].reverse();

    steps.push({
      line,
      message,
      vars: {
        daTham: visitedCount,
        hasCycle: hasCycle ? 'CÓ' : 'Không',
        topoLen: topoOrder.length,
      },
      counters: { compares: visitedCount, swaps: topoOrder.length },
      milestone: extra.milestone,
      state: {
        mode: 'digraph',
        source: 0,
        nodes,
        edges: vizEdges,
        edgeTo: [...edgeTo],
        activeFrom: extra.activeFrom,
        activeTo: extra.activeTo,
        probeNote: extra.probeNote,
        bottomLabel: hasCycle ? 'Cảnh báo:' : 'Thứ tự Topo (Reverse Post):',
        bottomItems: hasCycle
          ? ['Phát hiện CHU TRÌNH → không thể sắp Topo!']
          : topoOrder.map(String),
      },
    });
  };

  snap('tp_outer', `Khởi tạo tìm thứ tự Topo trên Digraph ${numVertices} đỉnh.`);

  const dfs = (v: number) => {
    onStack[v] = true;
    marked[v] = true;
    visitedCount++;
    snap('tp_enter', `Thăm đỉnh ${v}: đặt marked[${v}] = true, onStack[${v}] = true.`, {
      current: v,
      milestone: 'visit',
    });

    for (const w of adj[v]) {
      if (hasCycle) return;
      if (!marked[w]) {
        edgeTo[w] = v;
        treeSet.add(`${v}->${w}`);
        snap('tp_go', `Đi theo cạnh có hướng ${v} → ${w}.`, {
          current: v,
          activeFrom: v,
          activeTo: w,
          probeNote: `${v} → ${w}`,
        });
        dfs(w);
      } else if (onStack[w]) {
        hasCycle = true;
        snap(
          'tp_cycle',
          `Phát hiện chu trình có hướng qua cạnh ${v} → ${w} vì đỉnh ${w} vẫn đang nằm trên Call Stack!`,
          {
            current: v,
            activeFrom: v,
            activeTo: w,
            probeNote: 'Chu trình!',
            cycleEdge: `${v}->${w}`,
            milestone: 'error',
          }
        );
        return;
      } else {
        snap('tp_go', `Cạnh ${v} → ${w}: đỉnh ${w} đã xong trước đó → bỏ qua.`, {
          current: v,
          activeFrom: v,
          activeTo: w,
          probeNote: 'đã thăm (bỏ qua)',
        });
      }
    }

    if (hasCycle) return;
    onStack[v] = false;
    postOrder.push(v);
    snap(
      'tp_push_post',
      `Rời khỏi nhánh ${v}: đẩy ${v} vào Stack (thứ tự Topo hiện tại: [${[...postOrder].reverse().join(' → ')}]).`,
      { current: v, milestone: 'action' }
    );
  };

  for (let v = 0; v < numVertices; v++) {
    if (!marked[v] && !hasCycle) {
      dfs(v);
    }
  }

  if (!hasCycle) {
    snap(
      'tp_outer',
      `Hoàn tất! Thứ tự Topo hợp lệ: [${[...postOrder].reverse().join(' → ')}] (mọi mũi tên đều đi từ trái sang phải).`,
      { milestone: 'done' }
    );
  }

  return steps;
}
