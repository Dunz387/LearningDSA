import { Step, StepMilestone, WeightedEdgeViz, WeightedGraphVizState, WeightedNodeViz } from '../viz/types';

interface DirectedWeightedEdge {
  u: number;
  v: number;
  w: number;
}

export function parseShortestPathsInput(raw: string): {
  source: number;
  numVertices: number;
  edges: DirectedWeightedEdge[];
} {
  const sections = raw.split('|').map((s) => s.trim());
  let source = 0;
  let edgesText = raw;

  for (const sec of sections) {
    const sm = sec.match(/^s\s*=\s*(\d+)$/i);
    if (sm) source = Number(sm[1]);
    else if (sec) edgesText = sec;
  }

  const tokens = edgesText
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập cạnh có trọng số không âm (ví dụ: s=0 | 0->1:4, 0->2:2, 2->1:1).');
  }

  const edges: DirectedWeightedEdge[] = [];
  let maxV = source;

  for (const tok of tokens) {
    const m = tok.match(/^(\d+)\s*(?:->|→|-)\s*(\d+)\s*[:=]\s*(\d+(?:\.\d+)?)$/);
    if (!m) throw new Error(`Cạnh "${tok}" không đúng dạng u->v:w (ví dụ 0->1:4).`);
    const u = Number(m[1]);
    const v = Number(m[2]);
    const w = Number(m[3]);
    if (w < 0) throw new Error('Dijkstra yêu cầu trọng số KHÔNG ÂM (w >= 0).');
    if (u === v) throw new Error(`Không hỗ trợ cạnh khuyên (${u}->${v}).`);
    maxV = Math.max(maxV, u, v);
    edges.push({ u, v, w });
  }

  const numVertices = maxV + 1;
  if (numVertices > 8) throw new Error('Tối đa 8 đỉnh (0..7) để hiển thị rõ ràng.');
  return { source, numVertices, edges };
}

function layoutSpNodes(n: number): Array<{ id: number; x: number; y: number }> {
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

export function generateDijkstraSteps(raw: string): Step<WeightedGraphVizState>[] {
  const { source, numVertices, edges } = parseShortestPathsInput(raw);
  const adj: DirectedWeightedEdge[][] = Array.from({ length: numVertices }, () => []);
  const edgeMap = new Map<string, DirectedWeightedEdge>();

  for (const e of edges) {
    const k = `${e.u}->${e.v}`;
    if (!edgeMap.has(k) || e.w < edgeMap.get(k)!.w) {
      edgeMap.set(k, e);
    }
  }
  const uniqueEdges = Array.from(edgeMap.values());
  for (const e of uniqueEdges) adj[e.u].push(e);

  const coords = layoutSpNodes(numVertices);
  const distTo = Array<number>(numVertices).fill(Infinity);
  const edgeTo = Array<number | null>(numVertices).fill(null);
  const settled = Array<boolean>(numVertices).fill(false);
  const inPq = Array<boolean>(numVertices).fill(false);
  let relaxes = 0;
  let updates = 0;

  const steps: Step<WeightedGraphVizState>[] = [];

  const getTreeEdgeKeys = () => {
    const s = new Set<string>();
    for (let v = 0; v < numVertices; v++) {
      if (edgeTo[v] !== null) s.add(`${edgeTo[v]}->${v}`);
    }
    return s;
  };

  const snap = (
    line: string,
    message: string,
    extra: {
      current?: number | null;
      activeEdge?: DirectedWeightedEdge;
      probeNote?: string;
      milestone?: StepMilestone;
    } = {}
  ) => {
    const treeKeys = getTreeEdgeKeys();
    const activeKey = extra.activeEdge ? `${extra.activeEdge.u}->${extra.activeEdge.v}` : '';

    const nodes: WeightedNodeViz[] = coords.map((c) => {
      let highlight: WeightedNodeViz['highlight'] = null;
      if (extra.current === c.id) highlight = 'current';
      else if (settled[c.id]) highlight = 'tree';
      else if (c.id === source) highlight = 'source';

      const d = distTo[c.id];
      return {
        id: c.id,
        x: c.x,
        y: c.y,
        highlight,
        badge: Number.isFinite(d) ? `d=${d}` : 'd=∞',
      };
    });

    const vizEdges: WeightedEdgeViz[] = uniqueEdges.map((e) => {
      const k = `${e.u}->${e.v}`;
      let status: WeightedEdgeViz['status'] = 'default';
      if (k === activeKey) status = 'probing';
      else if (treeKeys.has(k)) status = 'tree';
      return { u: e.u, v: e.v, weight: e.w, directed: true, status };
    });

    const pqList: string[] = [];
    for (let v = 0; v < numVertices; v++) {
      if (inPq[v]) pqList.push(`${v}(d=${distTo[v]})`);
    }

    steps.push({
      line,
      message,
      vars: {
        nguon: source,
        v: extra.current ?? '-',
        capNhat: updates,
      },
      counters: { compares: relaxes, swaps: updates },
      milestone: extra.milestone,
      state: {
        mode: 'sp',
        source,
        nodes,
        edges: vizEdges,
        edgeTo: [...edgeTo],
        distTo: distTo.map((d) => (Number.isFinite(d) ? d : null)),
        activeFrom: extra.activeEdge?.u,
        activeTo: extra.activeEdge?.v,
        probeNote: extra.probeNote,
        bottomLabel: 'IndexMinPQ:',
        bottomItems: pqList,
      },
    });
  };

  distTo[source] = 0;
  inPq[source] = true;
  snap('dk_init', `Dijkstra: Đặt distTo[${source}] = 0, mọi đỉnh khác = ∞, nạp ${source} vào IndexMinPQ.`, {
    current: source,
    milestone: 'action',
  });

  while (true) {
    // Pick unsettled vertex in PQ with minimum distTo
    let v = -1;
    for (let u = 0; u < numVertices; u++) {
      if (inPq[u] && (v === -1 || distTo[u] < distTo[v])) {
        v = u;
      }
    }
    if (v === -1) break;

    inPq[v] = false;
    settled[v] = true;
    snap(
      'dk_delmin',
      `Rút đỉnh v = ${v} có khoảng cách nhỏ nhất (distTo[${v}] = ${distTo[v]}) khỏi PQ — chốt tối ưu!`,
      { current: v, milestone: 'visit' }
    );

    for (const e of adj[v]) {
      relaxes++;
      const candidate = distTo[v] + e.w;
      const oldD = distTo[e.v];
      if (candidate < oldD) {
        distTo[e.v] = candidate;
        edgeTo[e.v] = v;
        inPq[e.v] = true;
        updates++;
        const oldStr = Number.isFinite(oldD) ? String(oldD) : '∞';
        snap(
          'dk_relax_ok',
          `Giãn cạnh ${v}→${e.v} (w=${e.w}): ${distTo[v]} + ${e.w} = ${candidate} < ${oldStr} → cập nhật distTo[${e.v}] = ${candidate}!`,
          {
            current: v,
            activeEdge: e,
            probeNote: `${candidate} < ${oldStr} ✓`,
            milestone: 'swap',
          }
        );
      } else {
        snap(
          'dk_relax_skip',
          `Giãn cạnh ${v}→${e.v} (w=${e.w}): ${distTo[v]} + ${e.w} = ${candidate} ≥ ${oldD} → giữ đường cũ (bỏ qua).`,
          {
            current: v,
            activeEdge: e,
            probeNote: `${candidate} ≥ ${oldD} (bỏ qua)`,
          }
        );
      }
    }
  }

  snap(
    'dk_init',
    `Hoàn tất Dijkstra! Mọi distTo[] đều là đường đi ngắn nhất từ nguồn s = ${source}.`,
    { milestone: 'done' }
  );

  return steps;
}
