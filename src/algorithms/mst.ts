import { Step, StepMilestone, WeightedEdgeViz, WeightedGraphVizState, WeightedNodeViz } from '../viz/types';

interface WeightedEdge {
  u: number;
  v: number;
  w: number;
}

export function parseMstInput(raw: string): {
  mode: 'kruskal' | 'prim';
  numVertices: number;
  edges: WeightedEdge[];
} {
  const sections = raw.split('|').map((s) => s.trim());
  let mode: 'kruskal' | 'prim' = 'kruskal';
  let edgesText = raw;

  for (const sec of sections) {
    const low = sec.toLowerCase();
    if (low === 'kruskal' || low === 'prim') mode = low;
    else if (sec) edgesText = sec;
  }

  const tokens = edgesText
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập danh sách cạnh có trọng số (ví dụ: kruskal | 0-1:4, 0-2:2, 1-2:1).');
  }

  const edges: WeightedEdge[] = [];
  let maxV = 0;

  for (const tok of tokens) {
    const m = tok.match(/^(\d+)\s*[-–]\s*(\d+)\s*[:=]\s*(\d+(?:\.\d+)?)$/);
    if (!m) throw new Error(`Cạnh "${tok}" không đúng dạng u-v:w (ví dụ 0-1:4).`);
    const u = Number(m[1]);
    const v = Number(m[2]);
    const w = Number(m[3]);
    if (u === v) throw new Error(`Không hỗ trợ cạnh khuyên (${u}-${v}).`);
    maxV = Math.max(maxV, u, v);
    edges.push({ u: Math.min(u, v), v: Math.max(u, v), w });
  }

  const numVertices = maxV + 1;
  if (numVertices > 8) throw new Error('Tối đa 8 đỉnh (0..7) để hiển thị rõ ràng.');
  return { mode, numVertices, edges };
}

function layoutMstNodes(n: number): Array<{ id: number; x: number; y: number }> {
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

export function generateMstSteps(raw: string): Step<WeightedGraphVizState>[] {
  const { mode, numVertices, edges } = parseMstInput(raw);
  const edgeMap = new Map<string, WeightedEdge>();
  for (const e of edges) {
    const k = `${e.u}-${e.v}`;
    if (!edgeMap.has(k) || e.w < edgeMap.get(k)!.w) edgeMap.set(k, e);
  }
  const uniqueEdges = Array.from(edgeMap.values());
  const coords = layoutMstNodes(numVertices);

  const treeSet = new Set<string>();
  const rejectedSet = new Set<string>();
  const parent = Array.from({ length: numVertices }, (_, i) => i);
  const marked = Array<boolean>(numVertices).fill(false);
  const edgeTo = Array<number | null>(numVertices).fill(null);
  let totalWeight = 0;
  let checks = 0;
  const steps: Step<WeightedGraphVizState>[] = [];

  const find = (x: number): number => {
    while (x !== parent[x]) x = parent[x];
    return x;
  };

  const snap = (
    line: string,
    message: string,
    extra: {
      activeEdge?: WeightedEdge;
      probeNote?: string;
      bottomItems?: string[];
      milestone?: StepMilestone;
    } = {}
  ) => {
    const activeKey = extra.activeEdge ? `${extra.activeEdge.u}-${extra.activeEdge.v}` : '';
    const nodes: WeightedNodeViz[] = coords.map((c) => {
      let highlight: WeightedNodeViz['highlight'] = null;
      if (extra.activeEdge && (extra.activeEdge.u === c.id || extra.activeEdge.v === c.id)) {
        highlight = 'current';
      } else if (marked[c.id]) {
        highlight = 'tree';
      }
      return { id: c.id, x: c.x, y: c.y, highlight };
    });

    const vizEdges: WeightedEdgeViz[] = uniqueEdges.map((e) => {
      const k = `${e.u}-${e.v}`;
      let status: WeightedEdgeViz['status'] = 'default';
      if (k === activeKey && rejectedSet.has(k)) status = 'cycle';
      else if (k === activeKey) status = 'probing';
      else if (treeSet.has(k)) status = 'tree';
      else if (rejectedSet.has(k)) status = 'rejected';
      return { u: e.u, v: e.v, weight: e.w, directed: false, status };
    });

    steps.push({
      line,
      message,
      vars: {
        thuatToan: mode === 'kruskal' ? 'Kruskal' : 'Prim',
        soCanhMST: treeSet.size,
        tongTrongSo: totalWeight,
      },
      counters: { compares: checks, swaps: treeSet.size },
      milestone: extra.milestone,
      state: {
        mode: 'mst',
        source: 0,
        nodes,
        edges: vizEdges,
        edgeTo: [...edgeTo],
        activeFrom: extra.activeEdge?.u,
        activeTo: extra.activeEdge?.v,
        probeNote: extra.probeNote,
        totalWeight,
        bottomLabel: 'Các cạnh trong MST:',
        bottomItems: extra.bottomItems ?? Array.from(treeSet),
      },
    });
  };

  if (mode === 'kruskal') {
    const sorted = [...uniqueEdges].sort((a, b) => a.w - b.w || a.u - b.u || a.v - b.v);
    snap('kr_init', `Kruskal: Đưa ${sorted.length} cạnh vào MinPQ xếp tăng dần theo trọng số.`);

    for (const e of sorted) {
      if (treeSet.size >= numVertices - 1) break;
      checks++;
      const key = `${e.u}-${e.v}`;
      const ru = find(e.u);
      const rv = find(e.v);
      if (ru === rv) {
        rejectedSet.add(key);
        snap(
          'kr_reject_cycle',
          `Xét cạnh (${e.u}-${e.v}, w=${e.w}): ${e.u} và ${e.v} đã nối thông trong Union-Find → tạo chu trình, bỏ qua!`,
          { activeEdge: e, probeNote: 'tạo chu trình (bỏ qua)', milestone: 'error' }
        );
      } else {
        parent[ru] = rv;
        marked[e.u] = true;
        marked[e.v] = true;
        treeSet.add(key);
        edgeTo[e.v] = e.u;
        totalWeight += e.w;
        snap(
          'kr_accept',
          `Chọn cạnh (${e.u}-${e.v}, w=${e.w}): không tạo chu trình → thêm vào MST (tổng = ${totalWeight}).`,
          { activeEdge: e, probeNote: `+ w=${e.w} ✓`, milestone: 'visit' }
        );
      }
    }

    snap('kr_pick', `Hoàn tất Kruskal! Đã chọn đủ ${treeSet.size} cạnh với tổng trọng số nhỏ nhất = ${totalWeight}.`, {
      milestone: 'done',
    });
  } else {
    // Prim's Lazy MST from vertex 0
    const adj: WeightedEdge[][] = Array.from({ length: numVertices }, () => []);
    for (const e of uniqueEdges) {
      adj[e.u].push(e);
      adj[e.v].push(e);
    }

    const pq: WeightedEdge[] = [];
    const visit = (v: number) => {
      marked[v] = true;
      for (const e of adj[v]) {
        const other = e.u === v ? e.v : e.u;
        if (!marked[other]) pq.push(e);
      }
      pq.sort((a, b) => a.w - b.w || a.u - b.u || a.v - b.v);
    };

    visit(0);
    snap('pr_start', 'Prim: Bắt đầu từ đỉnh 0, nạp các cạnh nối ra ngoài cây vào MinPQ.', {
      milestone: 'action',
    });

    while (pq.length > 0 && treeSet.size < numVertices - 1) {
      const e = pq.shift()!;
      checks++;
      const key = `${e.u}-${e.v}`;
      if (marked[e.u] && marked[e.v]) {
        rejectedSet.add(key);
        snap(
          'pr_skip',
          `Lấy cạnh (${e.u}-${e.v}, w=${e.w}) khỏi MinPQ: cả 2 đỉnh đều đã thuộc cây MST → lỗi thời, bỏ qua!`,
          { activeEdge: e, probeNote: '2 đầu đã thăm (bỏ qua)', milestone: 'error' }
        );
        continue;
      }

      const newV = marked[e.u] ? e.v : e.u;
      const oldV = marked[e.u] ? e.u : e.v;
      treeSet.add(key);
      edgeTo[newV] = oldV;
      totalWeight += e.w;
      visit(newV);

      snap(
        'pr_accept',
        `Chọn cạnh (${e.u}-${e.v}, w=${e.w}) bắc qua lát cắt tới đỉnh mới ${newV} → tổng MST = ${totalWeight}.`,
        { activeEdge: e, probeNote: `nối ${newV} ✓`, milestone: 'visit' }
      );
    }

    snap('pr_pick', `Hoàn tất Prim! Đã kết nối cây khung gồm ${treeSet.size} cạnh với tổng trọng số = ${totalWeight}.`, {
      milestone: 'done',
    });
  }

  return steps;
}
