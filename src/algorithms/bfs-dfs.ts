import { GraphEdgeState, GraphNodeState, GraphVizState, Step, StepMilestone } from '../viz/types';

export interface ParsedGraphInput {
  mode: 'dfs' | 'bfs';
  source: number;
  numVertices: number;
  edges: Array<[number, number]>;
}

export function parseGraphInput(raw: string): ParsedGraphInput {
  const sections = raw.split('|').map((s) => s.trim());
  let mode: 'dfs' | 'bfs' = 'bfs';
  let source = 0;
  let edgesText = raw;

  if (sections.length >= 2) {
    for (const sec of sections) {
      const low = sec.toLowerCase();
      if (low === 'dfs' || low === 'bfs') {
        mode = low;
      } else if (low.startsWith('s=')) {
        const parsedS = Number(low.slice(2).trim());
        if (!Number.isInteger(parsedS) || parsedS < 0) {
          throw new Error('Đỉnh nguồn s phải là số nguyên không âm.');
        }
        source = parsedS;
      } else {
        edgesText = sec;
      }
    }
  }

  const edgeTokens = edgesText
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (edgeTokens.length === 0) {
    throw new Error('Hãy nhập ít nhất 1 cạnh (ví dụ: bfs | s=0 | 0-1, 0-2, 1-3).');
  }

  const edges: Array<[number, number]> = [];
  let maxV = source;

  for (const tok of edgeTokens) {
    const m = tok.match(/^(\d+)\s*[-–]\s*(\d+)$/);
    if (!m) {
      throw new Error(`Cạnh "${tok}" không đúng dạng u-v (ví dụ 0-1).`);
    }
    const u = Number(m[1]);
    const v = Number(m[2]);
    if (u === v) {
      throw new Error(`Không hỗ trợ cạnh khuyên (${u}-${v}) trong demo này.`);
    }
    maxV = Math.max(maxV, u, v);
    edges.push([u, v]);
  }

  const numVertices = maxV + 1;
  if (numVertices > 9) {
    throw new Error('Tối đa 9 đỉnh (0..8) để đồ thị hiển thị rõ ràng.');
  }

  return { mode, source, numVertices, edges };
}

function layoutNodes(n: number): Array<{ id: number; x: number; y: number }> {
  if (n === 6) {
    return [
      { id: 0, x: 195, y: 48 },
      { id: 1, x: 92, y: 120 },
      { id: 2, x: 195, y: 128 },
      { id: 3, x: 145, y: 210 },
      { id: 4, x: 255, y: 210 },
      { id: 5, x: 305, y: 120 },
    ];
  }
  const cx = 195;
  const cy = 132;
  const rx = 128;
  const ry = 92;
  return Array.from({ length: n }, (_, id) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * id) / n;
    return {
      id,
      x: Math.round(cx + rx * Math.cos(angle)),
      y: Math.round(cy + ry * Math.sin(angle)),
    };
  });
}

export function generateGraphTraversalSteps(raw: string): Step<GraphVizState>[] {
  const parsed = parseGraphInput(raw);
  const { mode, source, numVertices, edges } = parsed;

  const adj: number[][] = Array.from({ length: numVertices }, () => []);
  const edgeKeys = new Set<string>();
  const uniqueEdges: Array<[number, number]> = [];

  for (const [u, v] of edges) {
    const a = Math.min(u, v);
    const b = Math.max(u, v);
    const key = `${a}-${b}`;
    if (!edgeKeys.has(key)) {
      edgeKeys.add(key);
      uniqueEdges.push([a, b]);
      adj[u].push(v);
      adj[v].push(u);
    }
  }
  for (const list of adj) list.sort((x, y) => x - y);

  const coords = layoutNodes(numVertices);
  const marked = Array<boolean>(numVertices).fill(false);
  const edgeTo = Array<number | null>(numVertices).fill(null);
  const distTo = Array<number | null>(numVertices).fill(null);
  const treeEdgeSet = new Set<string>();

  const steps: Step<GraphVizState>[] = [];
  let checks = 0;
  let stepsDone = 0;

  const makeEdgeKey = (u: number, v: number) => `${Math.min(u, v)}-${Math.max(u, v)}`;

  const snap = (
    line: string,
    message: string,
    current: number | null,
    neighbor: number | null,
    frontier: number[],
    extra: {
      probeStatus?: GraphVizState['probeStatus'];
      backtrackFrom?: number | null;
      activeWaveDist?: number | null;
      frontierChange?: GraphVizState['frontierChange'];
      milestone?: StepMilestone;
    } = {}
  ): void => {
    const activeKey = current !== null && neighbor !== null ? makeEdgeKey(current, neighbor) : '';
    const nodeStates: GraphNodeState[] = coords.map((c) => ({
      id: c.id,
      x: c.x,
      y: c.y,
      marked: marked[c.id],
      dist: distTo[c.id],
    }));
    const edgeStates: GraphEdgeState[] = uniqueEdges.map(([u, v]) => {
      const k = makeEdgeKey(u, v);
      return {
        u,
        v,
        treeEdge: treeEdgeSet.has(k),
        active: k === activeKey,
      };
    });

    steps.push({
      line,
      message,
      vars: {
        mode: mode.toUpperCase(),
        v: current ?? '-',
        w: neighbor ?? '-',
        daTham: marked.filter(Boolean).length,
      },
      counters: { compares: checks, swaps: stepsDone },
      milestone: extra.milestone,
      state: {
        mode,
        source,
        nodes: nodeStates,
        edges: edgeStates,
        current,
        neighbor,
        frontier: [...frontier],
        frontierLabel: mode === 'bfs' ? 'Queue (Hàng đợi)' : 'Call Stack (Ngăn xếp đệ quy)',
        edgeTo: [...edgeTo],
        distTo: [...distTo],
        probeStatus: extra.probeStatus ?? null,
        backtrackFrom: extra.backtrackFrom ?? null,
        activeWaveDist: extra.activeWaveDist ?? null,
        frontierChange: extra.frontierChange ?? null,
      },
    });
  };

  if (mode === 'dfs') {
    const callStack: number[] = [];
    snap(
      'dfs_start',
      `Khởi tạo DFS từ đỉnh nguồn s = ${source}. Mọi đỉnh đều chưa được thăm (marked = false).`,
      null,
      null,
      callStack
    );

    const dfs = (v: number): void => {
      callStack.push(v);
      marked[v] = true;
      stepsDone++;
      snap('dfs_mark', `Thăm đỉnh ${v}: đặt marked[${v}] = true.`, v, null, callStack, {
        frontierChange: { type: 'push', nodeId: v },
        milestone: 'visit',
      });

      for (const w of adj[v]) {
        checks++;
        if (!marked[w]) {
          edgeTo[w] = v;
          treeEdgeSet.add(makeEdgeKey(v, w));
          snap(
            'dfs_set_edge',
            `Hàng xóm ${w} của ${v} chưa thăm → ghi nhận edgeTo[${w}] = ${v} và đi sâu vào ${w}.`,
            v,
            w,
            callStack,
            { probeStatus: 'discover', milestone: 'visit' }
          );
          dfs(w);
          snap(
            'dfs_neighbors',
            `Quay lui về đỉnh ${v} sau khi khám phá xong nhánh ${w}.`,
            v,
            null,
            callStack,
            {
              probeStatus: 'backtrack',
              backtrackFrom: w,
              frontierChange: { type: 'pop', nodeId: w },
              milestone: 'action',
            }
          );
        } else {
          snap(
            'dfs_check_unmarked',
            `Kiểm tra hàng xóm ${w} của ${v}: đã thăm rồi (marked[${w}] = true) → bỏ qua.`,
            v,
            w,
            callStack,
            { probeStatus: 'already-visited' }
          );
        }
      }

      callStack.pop();
    };

    dfs(source);
    snap(
      'dfs_start',
      `Hoàn tất DFS! Đã thăm tất cả ${marked.filter(Boolean).length} đỉnh liên thông với ${source}.`,
      null,
      null,
      [],
      { milestone: 'done' }
    );
  } else {
    const queue: number[] = [];
    snap(
      'bfs_start',
      `Khởi tạo BFS từ đỉnh nguồn s = ${source}. Đưa s vào Queue để duyệt theo từng lớp khoảng cách.`,
      null,
      null,
      queue
    );

    marked[source] = true;
    distTo[source] = 0;
    queue.push(source);
    stepsDone++;
    snap(
      'bfs_enqueue_s',
      `Đánh dấu marked[${source}] = true, distTo[${source}] = 0 và enqueue(${source}).`,
      source,
      null,
      queue,
      {
        activeWaveDist: 0,
        frontierChange: { type: 'enqueue', nodeId: source },
        milestone: 'visit',
      }
    );

    while (queue.length > 0) {
      const v = queue.shift()!;
      stepsDone++;
      snap(
        'bfs_dequeue',
        `Lấy đỉnh v = ${v} ra khỏi đầu Queue (khoảng cách ${distTo[v]} cạnh từ ${source}).`,
        v,
        null,
        queue,
        {
          activeWaveDist: distTo[v],
          frontierChange: { type: 'dequeue', nodeId: v },
          milestone: 'action',
        }
      );

      for (const w of adj[v]) {
        checks++;
        if (!marked[w]) {
          edgeTo[w] = v;
          distTo[w] = (distTo[v] ?? 0) + 1;
          marked[w] = true;
          treeEdgeSet.add(makeEdgeKey(v, w));
          queue.push(w);
          snap(
            'bfs_enqueue_w',
            `Hàng xóm ${w} chưa thăm → marked[${w}] = true, edgeTo[${w}] = ${v}, distTo[${w}] = ${distTo[w]}, enqueue(${w}).`,
            v,
            w,
            queue,
            {
              probeStatus: 'discover',
              activeWaveDist: distTo[w],
              frontierChange: { type: 'enqueue', nodeId: w },
              milestone: 'visit',
            }
          );
        } else {
          snap(
            'bfs_check_unmarked',
            `Kiểm tra hàng xóm ${w} của ${v}: đã thăm trước đó → bỏ qua để không lặp.`,
            v,
            w,
            queue,
            { probeStatus: 'already-visited', activeWaveDist: distTo[v] }
          );
        }
      }
    }

    snap(
      'bfs_loop',
      `Queue đã rỗng — hoàn tất BFS! Mọi distTo[] đều là số cạnh ít nhất từ ${source}.`,
      null,
      null,
      [],
      { milestone: 'done' }
    );
  }

  return steps;
}
