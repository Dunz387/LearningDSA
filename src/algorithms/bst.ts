import { Step, TreeEdgeViz, TreeNodeViz, TreeVizState } from '../viz/types';

export type BstCmd =
  | { type: 'put'; key: number }
  | { type: 'get'; key: number }
  | { type: 'inorder' };

export function parseBstInput(raw: string): BstCmd[] {
  const tokens = raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập lệnh BST (ví dụ: 50, 30, 70, 20, 40, 60, 80, get 40).');
  }
  if (tokens.length > 14) {
    throw new Error('Tối đa 14 lệnh để cây BST hiển thị thoáng.');
  }

  const cmds: BstCmd[] = [];
  for (const tok of tokens) {
    const low = tok.toLowerCase();
    if (low === 'inorder') {
      cmds.push({ type: 'inorder' });
    } else {
      const getMatch = tok.match(/^get\s+(-?\d+)$/i);
      const putMatch = tok.match(/^(?:put\s+)?(-?\d+)$/i);
      if (getMatch) cmds.push({ type: 'get', key: Number(getMatch[1]) });
      else if (putMatch) cmds.push({ type: 'put', key: Number(putMatch[1]) });
      else throw new Error(`Lệnh "${tok}" không hợp lệ (nhập số, "get X", hoặc "inorder").`);
    }
  }
  return cmds;
}

interface InternalBstNode {
  id: number;
  key: number;
  left: InternalBstNode | null;
  right: InternalBstNode | null;
}

function layoutBst(root: InternalBstNode | null): {
  nodes: TreeNodeViz[];
  edges: TreeEdgeViz[];
} {
  const nodes: TreeNodeViz[] = [];
  const edges: TreeEdgeViz[] = [];
  if (!root) return { nodes, edges };

  // Assign in-order x ranks, and depth y
  const order: Array<{ node: InternalBstNode; depth: number }> = [];
  const traverse = (n: InternalBstNode | null, depth: number) => {
    if (!n) return;
    traverse(n.left, depth + 1);
    order.push({ node: n, depth });
    traverse(n.right, depth + 1);
  };
  traverse(root, 0);

  const count = order.length;
  const xById = new Map<number, number>();
  const yById = new Map<number, number>();

  order.forEach((item, idx) => {
    const x = count === 1 ? 320 : Math.round(64 + (idx * 512) / (count - 1));
    const y = 56 + item.depth * 50;
    xById.set(item.node.id, x);
    yById.set(item.node.id, y);
  });

  const collect = (n: InternalBstNode | null) => {
    if (!n) return;
    nodes.push({
      id: n.id,
      label: String(n.key),
      x: xById.get(n.id)!,
      y: yById.get(n.id)!,
    });
    if (n.left) {
      edges.push({ from: n.id, to: n.left.id });
      collect(n.left);
    }
    if (n.right) {
      edges.push({ from: n.id, to: n.right.id });
      collect(n.right);
    }
  };
  collect(root);

  return { nodes, edges };
}

export function generateBstSteps(raw: string): Step<TreeVizState>[] {
  const cmds = parseBstInput(raw);
  let root: InternalBstNode | null = null;
  let nextId = 1;
  let compares = 0;
  let nodeCount = 0;
  const steps: Step<TreeVizState>[] = [];

  const snap = (
    line: string,
    message: string,
    extra: {
      activeNodeId?: number | null;
      foundNodeId?: number | null;
      probePath?: number[];
      compareBadge?: TreeVizState['compareBadge'];
      banner?: string;
      milestone?: Step<TreeVizState>['milestone'];
    } = {}
  ) => {
    const { nodes, edges } = layoutBst(root);
    steps.push({
      line,
      message,
      vars: { nodes: nodeCount, compares },
      counters: { compares, swaps: nodeCount },
      milestone: extra.milestone,
      state: {
        mode: 'bst',
        nodes,
        edges,
        activeNodeId: extra.activeNodeId,
        foundNodeId: extra.foundNodeId,
        probePath: extra.probePath,
        compareBadge: extra.compareBadge,
        banner: extra.banner ?? `BST hiện có ${nodeCount} nút`,
      },
    });
  };

  snap('bst_put_entry', 'Khởi tạo Cây tìm kiếm nhị phân (BST) rỗng.');

  for (const cmd of cmds) {
    if (cmd.type === 'put') {
      if (nodeCount >= 12) continue;
      if (!root) {
        root = { id: nextId++, key: cmd.key, left: null, right: null };
        nodeCount++;
        snap('bst_put_new', `put(${cmd.key}): Cây đang rỗng → tạo nút gốc ${cmd.key}.`, {
          foundNodeId: root.id,
          milestone: 'action',
        });
        continue;
      }

      let curr: InternalBstNode | null = root;
      const path: number[] = [];
      let inserted = false;
      while (curr) {
        path.push(curr.id);
        compares++;
        if (cmd.key < curr.key) {
          snap('bst_put_left', `put(${cmd.key}): ${cmd.key} < ${curr.key} → rẽ sang nhánh TRÁI.`, {
            activeNodeId: curr.id,
            probePath: [...path],
            compareBadge: { nodeId: curr.id, text: `${cmd.key} < ${curr.key} ↙`, tone: 'pass' },
          });
          if (!curr.left) {
            curr.left = { id: nextId++, key: cmd.key, left: null, right: null };
            nodeCount++;
            path.push(curr.left.id);
            snap('bst_put_new', `Gặp nhánh null → gắn nút mới ${cmd.key} làm con trái của ${curr.key}!`, {
              foundNodeId: curr.left.id,
              probePath: [...path],
              milestone: 'action',
            });
            inserted = true;
            break;
          }
          curr = curr.left;
        } else if (cmd.key > curr.key) {
          snap('bst_put_right', `put(${cmd.key}): ${cmd.key} > ${curr.key} → rẽ sang nhánh PHẢI.`, {
            activeNodeId: curr.id,
            probePath: [...path],
            compareBadge: { nodeId: curr.id, text: `${cmd.key} > ${curr.key} ↘`, tone: 'pass' },
          });
          if (!curr.right) {
            curr.right = { id: nextId++, key: cmd.key, left: null, right: null };
            nodeCount++;
            path.push(curr.right.id);
            snap('bst_put_new', `Gặp nhánh null → gắn nút mới ${cmd.key} làm con phải của ${curr.key}!`, {
              foundNodeId: curr.right.id,
              probePath: [...path],
              milestone: 'action',
            });
            inserted = true;
            break;
          }
          curr = curr.right;
        } else {
          snap('bst_put_update', `Khóa ${cmd.key} đã tồn tại → cập nhật giá trị tại nút này.`, {
            foundNodeId: curr.id,
            probePath: [...path],
            milestone: 'action',
          });
          inserted = true;
          break;
        }
      }
      if (!inserted) break;
    } else if (cmd.type === 'get') {
      let curr = root;
      const path: number[] = [];
      let found: InternalBstNode | null = null;
      while (curr) {
        path.push(curr.id);
        compares++;
        if (cmd.key < curr.key) {
          snap('bst_get_left', `get(${cmd.key}): ${cmd.key} < ${curr.key} → đi xuống bên trái.`, {
            activeNodeId: curr.id,
            probePath: [...path],
            compareBadge: { nodeId: curr.id, text: `${cmd.key} < ${curr.key} ↙`, tone: 'pass' },
          });
          curr = curr.left;
        } else if (cmd.key > curr.key) {
          snap('bst_get_right', `get(${cmd.key}): ${cmd.key} > ${curr.key} → đi xuống bên phải.`, {
            activeNodeId: curr.id,
            probePath: [...path],
            compareBadge: { nodeId: curr.id, text: `${cmd.key} > ${curr.key} ↘`, tone: 'pass' },
          });
          curr = curr.right;
        } else {
          found = curr;
          break;
        }
      }

      if (found) {
        snap('bst_get_found', `Tìm thấy khóa ${cmd.key} trên BST sau ${path.length} bước dọc từ gốc!`, {
          foundNodeId: found.id,
          probePath: [...path],
          compareBadge: { nodeId: found.id, text: `Thấy ${cmd.key} ✓`, tone: 'done' },
          milestone: 'done',
        });
      } else {
        snap('bst_get_null', `get(${cmd.key}): Chạm nhánh null → khóa ${cmd.key} KHÔNG có trong cây.`, {
          probePath: [...path],
          milestone: 'error',
        });
      }
    } else {
      const seq: number[] = [];
      const walk = (n: InternalBstNode | null) => {
        if (!n) return;
        walk(n.left);
        seq.push(n.key);
        walk(n.right);
      };
      walk(root);
      snap('bst_put_entry', `Duyệt In-order (Trái → Gốc → Phải): [${seq.join(' → ')}] (luôn tăng dần!).`, {
        banner: `In-order: ${seq.join(' → ')}`,
        milestone: 'visit',
      });
    }
  }

  return steps;
}
