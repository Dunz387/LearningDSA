import { Step, TreeEdgeViz, TreeNodeViz, TreeVizState } from '../viz/types';

export interface UfCommand {
  type: 'union' | 'connected';
  p: number;
  q: number;
}

export function parseUnionFindInput(raw: string): { n: number; commands: UfCommand[] } {
  const sections = raw.split('|').map((s) => s.trim());
  let n = 8;
  let cmdText = raw;

  for (const sec of sections) {
    const m = sec.match(/^n\s*=\s*(\d+)$/i);
    if (m) n = Number(m[1]);
    else if (sec) cmdText = sec;
  }

  if (n < 3 || n > 9) {
    throw new Error('Số lượng phần tử n phải nằm trong [3..9].');
  }

  const tokens = cmdText
    .split(/,(?![^()]*\))|[;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập lệnh nối (ví dụ: n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)).');
  }

  const commands: UfCommand[] = [];
  for (const tok of tokens) {
    const connMatch = tok.match(/^c\s*\(\s*(\d+)\s*[,–-]\s*(\d+)\s*\)$/i);
    const unionMatch = tok.match(/^(\d+)\s*[-–]\s*(\d+)$/);
    if (connMatch) {
      const p = Number(connMatch[1]);
      const q = Number(connMatch[2]);
      if (p >= n || q >= n) throw new Error(`Đỉnh vượt quá n-1 (${n - 1}).`);
      commands.push({ type: 'connected', p, q });
    } else if (unionMatch) {
      const p = Number(unionMatch[1]);
      const q = Number(unionMatch[2]);
      if (p >= n || q >= n) throw new Error(`Đỉnh vượt quá n-1 (${n - 1}).`);
      commands.push({ type: 'union', p, q });
    } else {
      throw new Error(`Lệnh "${tok}" không hợp lệ (dùng p-q hoặc c(p,q)).`);
    }
  }

  return { n, commands };
}

function buildForestLayout(parent: number[], sz: number[]): {
  nodes: TreeNodeViz[];
  edges: TreeEdgeViz[];
} {
  const n = parent.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  const roots: number[] = [];

  for (let i = 0; i < n; i++) {
    if (parent[i] === i) roots.push(i);
    else children[parent[i]].push(i);
  }

  const subtreeWidth = new Array<number>(n).fill(1);
  const calcWidth = (u: number): number => {
    if (children[u].length === 0) {
      subtreeWidth[u] = 1;
      return 1;
    }
    let w = 0;
    for (const c of children[u]) w += calcWidth(c);
    subtreeWidth[u] = Math.max(1, w);
    return subtreeWidth[u];
  };
  for (const r of roots) calcWidth(r);

  const totalUnits = roots.reduce((acc, r) => acc + subtreeWidth[r], 0);
  const availW = 370;
  const startX = 24;
  const unitW = availW / Math.max(totalUnits, 1);

  const nodes: TreeNodeViz[] = [];
  const edges: TreeEdgeViz[] = [];

  const place = (u: number, leftUnit: number, depth: number) => {
    const w = subtreeWidth[u];
    const x = Math.round(startX + (leftUnit + w / 2) * unitW);
    const y = 62 + depth * 56;
    nodes.push({
      id: u,
      label: String(u),
      sublabel: parent[u] === u ? `sz=${sz[u]}` : undefined,
      x,
      y,
    });
    let cur = leftUnit;
    for (const c of children[u]) {
      edges.push({ from: u, to: c });
      place(c, cur, depth + 1);
      cur += subtreeWidth[c];
    }
  };

  let offset = 0;
  for (const r of roots) {
    place(r, offset, 0);
    offset += subtreeWidth[r];
  }

  return { nodes, edges };
}

export function generateUnionFindSteps(raw: string): Step<TreeVizState>[] {
  const { n, commands } = parseUnionFindInput(raw);
  const parent = Array.from({ length: n }, (_, i) => i);
  const sz = Array<number>(n).fill(1);
  let count = n;
  let ops = 0;
  const steps: Step<TreeVizState>[] = [];

  const snap = (
    line: string,
    message: string,
    extra: {
      activeNodeId?: number | null;
      foundNodeId?: number | null;
      probePath?: number[];
      compareBadge?: TreeVizState['compareBadge'];
      highlightRows?: number[];
      banner?: string;
      milestone?: Step<TreeVizState>['milestone'];
    } = {}
  ) => {
    const { nodes, edges } = buildForestLayout(parent, sz);
    const hlSet = new Set(extra.highlightRows ?? []);
    steps.push({
      line,
      message,
      vars: { count, ops },
      counters: { compares: ops, swaps: n - count },
      milestone: extra.milestone,
      state: {
        mode: 'forest',
        nodes,
        edges,
        activeNodeId: extra.activeNodeId,
        foundNodeId: extra.foundNodeId,
        probePath: extra.probePath,
        compareBadge: extra.compareBadge,
        tableHeader: 'i | parent[i] | sz[i]',
        tableRows: parent.map((par, i) => ({
          id: i,
          cols: [String(i), String(par).padEnd(6, ' '), String(sz[i])],
          highlight: hlSet.has(i),
        })),
        banner: extra.banner ?? `Còn ${count} thành phần liên thông`,
      },
    });
  };

  const findWithTrace = (start: number): { root: number; path: number[] } => {
    let p = start;
    const path = [p];
    while (p !== parent[p]) {
      if (parent[parent[p]] !== parent[p]) {
        parent[p] = parent[parent[p]];
      }
      p = parent[p];
      path.push(p);
    }
    return { root: p, path };
  };

  snap('uf_init', `Khởi tạo ${n} phần tử rời nhau (parent[i] = i, sz[i] = 1).`, {
    banner: `Khởi tạo: ${count} thành phần rời nhau`,
  });

  for (const cmd of commands) {
    ops++;
    if (cmd.type === 'connected') {
      const a = findWithTrace(cmd.p);
      const b = findWithTrace(cmd.q);
      const isConn = a.root === b.root;
      snap(
        'uf_connected',
        isConn
          ? `connected(${cmd.p}, ${cmd.q}) = true: cùng có gốc đại diện là ${a.root}!`
          : `connected(${cmd.p}, ${cmd.q}) = false: khác gốc (${a.root} ≠ ${b.root}).`,
        {
          activeNodeId: cmd.p,
          foundNodeId: isConn ? a.root : cmd.q,
          probePath: [...a.path, ...b.path],
          highlightRows: [cmd.p, cmd.q],
          compareBadge: {
            nodeId: a.root,
            text: isConn ? `Cùng gốc ${a.root} ✓` : `Khác gốc (${a.root}≠${b.root})`,
            tone: isConn ? 'done' : 'stop',
          },
          milestone: 'visit',
        }
      );
    } else {
      const a = findWithTrace(cmd.p);
      const b = findWithTrace(cmd.q);
      if (a.root === b.root) {
        snap(
          'uf_already_conn',
          `union(${cmd.p}, ${cmd.q}): Cả hai đã chung gốc ${a.root} → không cần nối thêm.`,
          {
            activeNodeId: a.root,
            probePath: [...a.path, ...b.path],
            highlightRows: [a.root],
            compareBadge: { nodeId: a.root, text: `Đã chung gốc!`, tone: 'pass' },
          }
        );
        continue;
      }

      const pSmaller = sz[a.root] < sz[b.root];
      const smallRoot = pSmaller ? a.root : b.root;
      const bigRoot = pSmaller ? b.root : a.root;

      snap(
        'uf_compare_sz',
        `union(${cmd.p}, ${cmd.q}): gốc ${smallRoot} (sz=${sz[smallRoot]}) nhỏ hơn gốc ${bigRoot} (sz=${sz[bigRoot]}) → gắn ${smallRoot} vào ${bigRoot}.`,
        {
          activeNodeId: smallRoot,
          foundNodeId: bigRoot,
          highlightRows: [smallRoot, bigRoot],
          compareBadge: {
            nodeId: smallRoot,
            text: `sz=${sz[smallRoot]} → ${bigRoot}`,
            tone: 'swap',
          },
        }
      );

      parent[smallRoot] = bigRoot;
      sz[bigRoot] += sz[smallRoot];
      count--;

      snap(
        pSmaller ? 'uf_attach_pq' : 'uf_attach_qp',
        `Đã nối parent[${smallRoot}] = ${bigRoot}, sz[${bigRoot}] = ${sz[bigRoot]}. Còn ${count} nhóm!`,
        {
          foundNodeId: bigRoot,
          probePath: [bigRoot, smallRoot],
          highlightRows: [smallRoot, bigRoot],
          milestone: 'action',
        }
      );
    }
  }

  return steps;
}
