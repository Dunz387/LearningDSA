import { Step, TreeEdgeViz, TreeNodeViz, TreeVizState } from '../viz/types';

export function parseRedBlackInput(raw: string): number[] {
  const nums = raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (nums.length === 0 || nums.some((n) => !Number.isInteger(n))) {
    throw new Error('Hãy nhập dãy khóa số nguyên để chèn vào cây Đỏ-Đen (ví dụ: 10, 20, 30, 40, 50, 25, 15).');
  }
  if (nums.length > 11) {
    throw new Error('Tối đa 11 khóa để thấy rõ từng phép xoay & đổi màu.');
  }
  return nums;
}

interface RbNode {
  id: number;
  key: number;
  left: RbNode | null;
  right: RbNode | null;
  red: boolean;
}

function layoutRb(root: RbNode | null): {
  nodes: TreeNodeViz[];
  edges: TreeEdgeViz[];
} {
  const nodes: TreeNodeViz[] = [];
  const edges: TreeEdgeViz[] = [];
  if (!root) return { nodes, edges };

  const order: Array<{ node: RbNode; depth: number }> = [];
  const traverse = (n: RbNode | null, depth: number) => {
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
    const y = 56 + item.depth * 52;
    xById.set(item.node.id, x);
    yById.set(item.node.id, y);
  });

  const collect = (n: RbNode | null) => {
    if (!n) return;
    nodes.push({
      id: n.id,
      label: String(n.key),
      x: xById.get(n.id)!,
      y: yById.get(n.id)!,
      red: n.red,
    });
    if (n.left) {
      edges.push({ from: n.id, to: n.left.id, red: n.left.red });
      collect(n.left);
    }
    if (n.right) {
      edges.push({ from: n.id, to: n.right.id, red: n.right.red });
      collect(n.right);
    }
  };
  collect(root);

  return { nodes, edges };
}

export function generateRedBlackSteps(raw: string): Step<TreeVizState>[] {
  const keys = parseRedBlackInput(raw);
  let root: RbNode | null = null;
  let nextId = 1;
  let rotations = 0;
  let flips = 0;
  const steps: Step<TreeVizState>[] = [];

  const isRed = (x: RbNode | null) => x !== null && x.red;

  const snap = (
    line: string,
    message: string,
    extra: {
      activeNodeId?: number | null;
      foundNodeId?: number | null;
      compareBadge?: TreeVizState['compareBadge'];
      banner?: string;
      milestone?: Step<TreeVizState>['milestone'];
    } = {}
  ) => {
    const { nodes, edges } = layoutRb(root);
    steps.push({
      line,
      message,
      vars: { xoay: rotations, doiMau: flips, soNut: nodes.length },
      counters: { compares: rotations, swaps: flips },
      milestone: extra.milestone,
      state: {
        mode: 'rbtree',
        nodes,
        edges,
        activeNodeId: extra.activeNodeId,
        foundNodeId: extra.foundNodeId,
        compareBadge: extra.compareBadge,
        banner: extra.banner ?? 'Đỏ-Đen nghiêng trái (LLRB): cạnh đỏ là liên kết với nút anh em 3-node',
      },
    });
  };

  const rotateLeft = (h: RbNode): RbNode => {
    const x = h.right!;
    h.right = x.left;
    x.left = h;
    x.red = h.red;
    h.red = true;
    rotations++;
    return x;
  };

  const rotateRight = (h: RbNode): RbNode => {
    const x = h.left!;
    h.left = x.right;
    x.right = h;
    x.red = h.red;
    h.red = true;
    rotations++;
    return x;
  };

  const flipColors = (h: RbNode): void => {
    h.red = true;
    if (h.left) h.left.red = false;
    if (h.right) h.right.red = false;
    flips++;
  };

  const putRec = (h: RbNode | null, key: number): RbNode => {
    if (h === null) {
      return { id: nextId++, key, left: null, right: null, red: true };
    }
    if (key < h.key) h.left = putRec(h.left, key);
    else if (key > h.key) h.right = putRec(h.right, key);

    if (isRed(h.right) && !isRed(h.left)) {
      const rotated = rotateLeft(h);
      snap('rb_fix_left', `Phát hiện cạnh đỏ lệch phải tại ${h.key} → gọi rotateLeft(${h.key})!`, {
        activeNodeId: rotated.id,
        compareBadge: { nodeId: rotated.id, text: `rotateLeft ↺`, tone: 'swap' },
        milestone: 'swap',
      });
      h = rotated;
    }
    if (isRed(h.left) && isRed(h.left?.left ?? null)) {
      const rotated = rotateRight(h);
      snap('rb_fix_right', `Hai cạnh đỏ liên tiếp bên trái tại ${h.key} → gọi rotateRight(${h.key})!`, {
        activeNodeId: rotated.id,
        compareBadge: { nodeId: rotated.id, text: `rotateRight ↻`, tone: 'swap' },
        milestone: 'swap',
      });
      h = rotated;
    }
    if (isRed(h.left) && isRed(h.right)) {
      flipColors(h);
      snap('rb_fix_flip', `Cả hai con của ${h.key} đều ĐỎ → flipColors(${h.key}) tách nút đẩy đỏ lên cha!`, {
        activeNodeId: h.id,
        compareBadge: { nodeId: h.id, text: `flipColors ↑`, tone: 'done' },
        milestone: 'action',
      });
    }
    return h;
  };

  snap('rb_put_entry', 'Khởi tạo Cây Đỏ–Đen nghiêng trái (LLRB) rỗng.');

  for (const key of keys) {
    root = putRec(root, key);
    root.red = false;
    snap('rb_done', `Sau khi chèn ${key} (và ép root màu ĐEN), toàn cây cân bằng hoàn hảo!`, {
      foundNodeId: root.id,
      milestone: 'visit',
    });
  }

  return steps;
}
