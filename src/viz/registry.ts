import { generateArrayListSteps } from '../algorithms/array-linked-list';
import { generateGraphTraversalSteps } from '../algorithms/bfs-dfs';
import { generateBigOSteps } from '../algorithms/big-o-steps';
import { generateHeapSteps } from '../algorithms/binary-heap';
import { generateBinarySearchSteps } from '../algorithms/binary-search';
import { generateBstSteps } from '../algorithms/bst';
import { generateDigraphTopoSteps } from '../algorithms/digraph-topo';
import { generateElementarySortSteps } from '../algorithms/elementary-sorts';
import { generateHashTableSteps } from '../algorithms/hash-table';
import { generateLinearSearchSteps } from '../algorithms/linear-search';
import { generateMergesortSteps, parseMergesortInput } from '../algorithms/mergesort';
import { generateMstSteps } from '../algorithms/mst';
import { generateQuicksortSteps, parseQuicksortInput } from '../algorithms/quicksort';
import { generateRedBlackSteps } from '../algorithms/red-black';
import { generateDijkstraSteps } from '../algorithms/shortest-paths';
import { generateStackQueueSteps } from '../algorithms/stack-queue';
import { generateSymbolTableSteps } from '../algorithms/symbol-table';
import { generateUnionFindSteps } from '../algorithms/union-find';
import { renderArrayBarsSvg } from './renderers/array-bars';
import { renderArrayCellsSvg } from './renderers/array-cells';
import { renderGraphSvg } from './renderers/graph';
import { renderHashTableSvg } from './renderers/hash-table';
import { renderStackQueueSvg } from './renderers/stack-queue';
import { renderTreeSvg } from './renderers/tree';
import { renderWeightedGraphSvg } from './renderers/weighted-graph';
import { RendererFn, Step } from './types';

export interface DemoPreset {
  label: string;
  input: string;
}

export interface LegendItem {
  label: string;
  colorVar: string;
}

export interface ViewModeOption {
  id: string;
  label: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface DemoConfig<S = any> {
  id: string;
  title: string;
  inputLabel: string;
  defaultInput: string;
  javaFiles: string[];
  getJavaFile: (step: Step<S>) => string;
  generate: (input: string) => Step<S>[];
  render: RendererFn<S>;
  randomInput: () => string;
  presets: DemoPreset[];
  legend: LegendItem[];
  counterLabels: { compares: string; swaps: string };
  viewModes?: ViewModeOption[];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const DEMO_REGISTRY: Record<string, DemoConfig> = {
  'stack-queue': {
    id: 'stack-queue',
    title: 'Mô phỏng trực quan: Stack (LIFO) & Queue (FIFO)',
    inputLabel: 'Chuỗi lệnh (push/pop, enqueue/dequeue):',
    defaultInput: 'push 10, push 25, push 40, pop, enqueue 10, enqueue 25, dequeue',
    javaFiles: ['Stack.java', 'Queue.java'],
    getJavaFile: (step) => (step.line.startsWith('queue_') ? 'Queue.java' : 'Stack.java'),
    generate: (input) => generateStackQueueSteps(input),
    render: renderStackQueueSvg,
    randomInput: () => {
      const a = randomInt(10, 99);
      const b = randomInt(10, 99);
      const c = randomInt(10, 99);
      return `push ${a}, push ${b}, push ${c}, pop, enqueue ${a}, enqueue ${b}, dequeue`;
    },
    presets: [
      { label: 'So sánh cả 2', input: 'push 10, push 25, push 40, pop, enqueue 10, enqueue 25, dequeue' },
      { label: 'Chỉ Stack (LIFO)', input: 'push A, push B, push C, pop, push D, pop' },
      { label: 'Chỉ Queue (FIFO)', input: 'enqueue A, enqueue B, enqueue C, dequeue, enqueue D, dequeue' },
    ],
    legend: [
      { label: 'Đang thao tác', colorVar: 'var(--viz-active)' },
      { label: 'Đỉnh Stack / Đầu Queue', colorVar: 'var(--viz-done)' },
      { label: 'Phần tử khác', colorVar: 'var(--viz-default)' },
    ],
    counterLabels: { compares: 'So sánh', swaps: 'Thao tác' },
    viewModes: [
      { id: 'visual', label: 'Khối / Ống' },
      { id: 'linked', label: 'Node (Linked List)' },
    ],
  },

  quicksort: {
    id: 'quicksort',
    title: 'Mô phỏng trực quan: Quicksort (Hoare Partition)',
    inputLabel: 'Mảng số nguyên:',
    defaultInput: '5, 3, 8, 1, 9, 2, 7, 4',
    javaFiles: ['Quick.java'],
    getJavaFile: () => 'Quick.java',
    generate: (input) => generateQuicksortSteps(parseQuicksortInput(input)),
    render: renderArrayBarsSvg,
    randomInput: () => {
      const len = randomInt(7, 9);
      const vals = Array.from({ length: len }, () => randomInt(1, 25));
      return vals.join(', ');
    },
    presets: [
      { label: 'Mặc định (8 số)', input: '5, 3, 8, 1, 9, 2, 7, 4' },
      { label: 'Đảo ngược (O(N²) nếu ko shuffle)', input: '9, 7, 5, 4, 2, 1' },
      { label: 'Nhiều số bằng nhau', input: '4, 2, 4, 1, 4, 3, 4' },
    ],
    legend: [
      { label: 'Chốt (pivot)', colorVar: 'var(--viz-pivot)' },
      { label: 'Con trỏ i / j', colorVar: 'var(--viz-compare)' },
      { label: 'Vừa đổi chỗ', colorVar: 'var(--viz-swap)' },
      { label: 'Đã đúng vị trí', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Phép so sánh', swaps: 'Phép đổi chỗ' },
  },

  'bfs-dfs': {
    id: 'bfs-dfs',
    title: 'Mô phỏng trực quan: Duyệt đồ thị DFS & BFS',
    inputLabel: 'Cấu hình (dfs|bfs | s=đỉnh | danh sách cạnh):',
    defaultInput: 'bfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5',
    javaFiles: ['BreadthFirstPaths.java', 'DepthFirstPaths.java'],
    getJavaFile: (step) => (step.line.startsWith('dfs_') ? 'DepthFirstPaths.java' : 'BreadthFirstPaths.java'),
    generate: (input) => generateGraphTraversalSteps(input),
    render: renderGraphSvg,
    randomInput: () => {
      const mode = Math.random() > 0.5 ? 'bfs' : 'dfs';
      const n = 6;
      const edges = new Set<string>(['0-1', '1-2', '2-3', '3-4', '4-5']);
      for (let k = 0; k < 4; k++) {
        const u = randomInt(0, n - 1);
        const v = randomInt(0, n - 1);
        if (u !== v) {
          edges.add(`${Math.min(u, v)}-${Math.max(u, v)}`);
        }
      }
      return `${mode} | s=0 | ${Array.from(edges).join(', ')}`;
    },
    presets: [
      { label: 'BFS từ s=0', input: 'bfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5' },
      { label: 'DFS từ s=0', input: 'dfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5' },
      { label: 'Đồ thị dạng cây (BFS)', input: 'bfs | s=0 | 0-1, 0-2, 1-3, 1-4, 2-5' },
    ],
    legend: [
      { label: 'Đang xét (v)', colorVar: 'var(--viz-active)' },
      { label: 'Hàng xóm (w)', colorVar: 'var(--viz-compare)' },
      { label: 'Đã thăm / Cây duyệt', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Lượt xét cạnh', swaps: 'Đỉnh đã thăm' },
  },

  'linear-search': {
    id: 'linear-search',
    title: 'Mô phỏng trực quan: Tìm kiếm tuyến tính (Linear Search)',
    inputLabel: 'Mảng | target=giá trị:',
    defaultInput: '14, 7, 23, 5, 19, 31 | target=23',
    javaFiles: ['LinearSearch.java'],
    getJavaFile: () => 'LinearSearch.java',
    generate: (input) => generateLinearSearchSteps(input),
    render: renderArrayCellsSvg,
    randomInput: () => {
      const arr = Array.from({ length: 7 }, () => randomInt(3, 45));
      const t = Math.random() > 0.3 ? arr[randomInt(0, arr.length - 1)] : 99;
      return `${arr.join(', ')} | target=${t}`;
    },
    presets: [
      { label: 'Tìm thấy (23)', input: '14, 7, 23, 5, 19, 31 | target=23' },
      { label: 'Không thấy (99)', input: '14, 7, 23, 5, 19, 31 | target=99' },
    ],
    legend: [
      { label: 'Đang kiểm tra i', colorVar: 'var(--viz-compare)' },
      { label: 'Tìm thấy', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Số lần kiểm tra', swaps: 'Đổi chỗ' },
  },

  'big-o-steps': {
    id: 'big-o-steps',
    title: 'Mô phỏng trực quan: So sánh O(N) và O(N²)',
    inputLabel: 'Chế độ (linear|quad) | dãy số:',
    defaultInput: 'linear | 4, 9, 2, 11, 6, 8',
    javaFiles: ['BigOExamples.java'],
    getJavaFile: () => 'BigOExamples.java',
    generate: (input) => generateBigOSteps(input),
    render: renderArrayBarsSvg,
    randomInput: () => {
      const mode = Math.random() > 0.5 ? 'quad' : 'linear';
      const arr = Array.from({ length: 6 }, () => randomInt(1, 15));
      return `${mode} | ${arr.join(', ')}`;
    },
    presets: [
      { label: 'O(N) Tìm Max', input: 'linear | 4, 9, 2, 11, 6, 8' },
      { label: 'O(N²) Đếm cặp bằng nhau', input: 'quad | 4, 2, 4, 7, 2, 4' },
    ],
    legend: [
      { label: 'Con trỏ i / j', colorVar: 'var(--viz-compare)' },
      { label: 'Kết quả / Khớp', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Số phép so sánh', swaps: 'Số cặp khớp' },
  },

  'array-linked-list': {
    id: 'array-linked-list',
    title: 'Mô phỏng trực quan: Chèn vào Mảng vs Linked List',
    inputLabel: 'Dãy số | pos=vị trí | val=giá trị:',
    defaultInput: '10, 20, 30, 40 | pos=0 | val=99',
    javaFiles: ['ArrayVsList.java'],
    getJavaFile: (step) => (step.line.startsWith('al_list') ? 'ArrayVsList.java' : 'ArrayVsList.java'),
    generate: (input) => generateArrayListSteps(input),
    render: renderArrayCellsSvg,
    randomInput: () => {
      const arr = [10, 20, 30, 40, 50];
      return `${arr.join(', ')} | pos=${randomInt(0, 3)} | val=${randomInt(60, 99)}`;
    },
    presets: [
      { label: 'Chèn đầu (pos=0)', input: '10, 20, 30, 40 | pos=0 | val=99' },
      { label: 'Chèn giữa (pos=2)', input: '10, 20, 30, 40 | pos=2 | val=55' },
    ],
    legend: [
      { label: 'Đang dịch chuyển', colorVar: 'var(--viz-swap)' },
      { label: 'Ô mới chèn', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'So sánh', swaps: 'Số lần dời ô mảng' },
  },

  'union-find': {
    id: 'union-find',
    title: 'Mô phỏng trực quan: Weighted Quick-Union (Union-Find)',
    inputLabel: 'n=số đỉnh | các lệnh p-q hoặc c(p,q):',
    defaultInput: 'n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)',
    javaFiles: ['WeightedQuickUnionUF.java'],
    getJavaFile: () => 'WeightedQuickUnionUF.java',
    generate: (input) => generateUnionFindSteps(input),
    render: renderTreeSvg,
    randomInput: () => {
      const pairs = Array.from({ length: 5 }, () => {
        const a = randomInt(0, 7);
        const b = randomInt(0, 7);
        return `${a}-${b}`;
      });
      return `n=8 | ${pairs.join(', ')}, c(0,5)`;
    },
    presets: [
      { label: 'Mặc định (8 đỉnh)', input: 'n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)' },
      { label: 'Gộp 2 cây cân bằng', input: 'n=6 | 0-1, 2-3, 0-2, 4-5, 1-4, c(3,5)' },
    ],
    legend: [
      { label: 'Nhánh nhỏ đang gắn', colorVar: 'var(--viz-active)' },
      { label: 'Gốc lớn tiếp nhận', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Số lệnh', swaps: 'Số lần gộp' },
  },

  'binary-search': {
    id: 'binary-search',
    title: 'Mô phỏng trực quan: Tìm kiếm nhị phân (Binary Search)',
    inputLabel: 'Mảng TĂNG DẦN | key=giá trị:',
    defaultInput: '2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23',
    javaFiles: ['BinarySearch.java'],
    getJavaFile: () => 'BinarySearch.java',
    generate: (input) => generateBinarySearchSteps(input),
    render: renderArrayCellsSvg,
    randomInput: () => {
      const arr = [3, 7, 11, 15, 19, 24, 30, 37, 45];
      const k = Math.random() > 0.25 ? arr[randomInt(0, arr.length - 1)] : 20;
      return `${arr.join(', ')} | key=${k}`;
    },
    presets: [
      { label: 'Tìm 23 (Thấy)', input: '2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23' },
      { label: 'Tìm 5 (Nửa trái)', input: '2, 5, 8, 12, 16, 23, 38, 56, 72 | key=5' },
      { label: 'Tìm 20 (Không thấy)', input: '2, 5, 8, 12, 16, 23, 38, 56, 72 | key=20' },
    ],
    legend: [
      { label: 'Biên lo / hi', colorVar: 'var(--primary)' },
      { label: 'Điểm giữa mid', colorVar: 'var(--viz-compare)' },
      { label: 'Tìm thấy', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Số bước chia đôi', swaps: 'Đổi chỗ' },
  },

  'elementary-sorts': {
    id: 'elementary-sorts',
    title: 'Mô phỏng trực quan: Selection Sort & Insertion Sort',
    inputLabel: 'Thuật toán (selection|insertion) | mảng số:',
    defaultInput: 'selection | 7, 3, 9, 1, 5, 2',
    javaFiles: ['Selection.java', 'Insertion.java'],
    getJavaFile: (step) => (step.line.startsWith('ins_') ? 'Insertion.java' : 'Selection.java'),
    generate: (input) => generateElementarySortSteps(input),
    render: renderArrayBarsSvg,
    randomInput: () => {
      const mode = Math.random() > 0.5 ? 'insertion' : 'selection';
      const arr = Array.from({ length: 7 }, () => randomInt(1, 20));
      return `${mode} | ${arr.join(', ')}`;
    },
    presets: [
      { label: 'Selection Sort', input: 'selection | 7, 3, 9, 1, 5, 2' },
      { label: 'Insertion Sort', input: 'insertion | 7, 3, 9, 1, 5, 2' },
      { label: 'Insertion (Gần xếp sẵn)', input: 'insertion | 1, 2, 4, 3, 5, 6' },
    ],
    legend: [
      { label: 'Min / So sánh', colorVar: 'var(--viz-compare)' },
      { label: 'Đổi chỗ / Chèn lùi', colorVar: 'var(--viz-swap)' },
      { label: 'Đã cố định', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Phép so sánh', swaps: 'Phép đổi chỗ' },
  },

  mergesort: {
    id: 'mergesort',
    title: 'Mô phỏng trực quan: Sắp xếp trộn (Mergesort)',
    inputLabel: 'Mảng số nguyên:',
    defaultInput: '8, 3, 7, 1, 6, 2, 5, 4',
    javaFiles: ['Merge.java'],
    getJavaFile: () => 'Merge.java',
    generate: (input) => generateMergesortSteps(parseMergesortInput(input)),
    render: renderArrayBarsSvg,
    randomInput: () => {
      const arr = Array.from({ length: 8 }, () => randomInt(1, 25));
      return arr.join(', ');
    },
    presets: [
      { label: 'Mặc định (8 số)', input: '8, 3, 7, 1, 6, 2, 5, 4' },
      { label: 'Đảo ngược', input: '9, 7, 5, 3, 2, 1' },
    ],
    legend: [
      { label: 'Con trỏ i / j', colorVar: 'var(--viz-compare)' },
      { label: 'Đã trộn xong đoạn cuối', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Phép so sánh', swaps: 'Lượt ghi vào a[]' },
  },

  'binary-heap': {
    id: 'binary-heap',
    title: 'Mô phỏng trực quan: Max Binary Heap (swim & sink)',
    inputLabel: 'Chuỗi thao tác (số để insert, hoặc delMax):',
    defaultInput: '40, 20, 75, 50, 90, delMax, 85',
    javaFiles: ['MaxPQ.java'],
    getJavaFile: () => 'MaxPQ.java',
    generate: (input) => generateHeapSteps(input),
    render: renderTreeSvg,
    randomInput: () => {
      const vals = Array.from({ length: 5 }, () => randomInt(10, 95));
      return `${vals.join(', ')}, delMax, ${randomInt(30, 99)}`;
    },
    presets: [
      { label: 'Chèn & delMax chuẩn', input: '40, 20, 75, 50, 90, delMax, 85' },
      { label: 'Tăng dần (swim liên tục)', input: '10, 20, 30, 40, 50, 60' },
    ],
    legend: [
      { label: 'Đang swim / sink', colorVar: 'var(--viz-swap)' },
      { label: 'Đạt chuẩn Max-Heap', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Phép so sánh', swaps: 'Phép đổi chỗ' },
  },

  'symbol-table': {
    id: 'symbol-table',
    title: 'Mô phỏng trực quan: Bảng ký hiệu BinarySearchST',
    inputLabel: 'Chuỗi lệnh (put key=val, get key):',
    defaultInput: 'put 10=A, put 30=C, put 50=E, put 25=B, get 30',
    javaFiles: ['BinarySearchST.java'],
    getJavaFile: () => 'BinarySearchST.java',
    generate: (input) => generateSymbolTableSteps(input),
    render: renderArrayCellsSvg,
    randomInput: () => {
      const k1 = randomInt(10, 20);
      const k2 = randomInt(30, 50);
      const k3 = randomInt(21, 29);
      return `put ${k1}=A, put ${k2}=C, put ${k3}=B, get ${k2}`;
    },
    presets: [
      { label: 'Mặc định (Chèn & Get)', input: 'put 10=A, put 30=C, put 50=E, put 25=B, get 30' },
      { label: 'Cập nhật giá trị trùng', input: 'put 10=A, put 20=B, put 10=Z, get 10' },
    ],
    legend: [
      { label: 'Tìm kiếm nhị phân mid', colorVar: 'var(--viz-compare)' },
      { label: 'Đã chèn / Khớp', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Phép so sánh', swaps: 'Số ô phải dời' },
  },

  bst: {
    id: 'bst',
    title: 'Mô phỏng trực quan: Cây tìm kiếm nhị phân (BST)',
    inputLabel: 'Lệnh BST (số để chèn, "get X", hoặc "inorder"):',
    defaultInput: '50, 30, 70, 20, 40, 60, 80, get 40, inorder',
    javaFiles: ['BST.java'],
    getJavaFile: () => 'BST.java',
    generate: (input) => generateBstSteps(input),
    render: renderTreeSvg,
    randomInput: () => {
      const vals = [50, randomInt(20, 45), randomInt(55, 85), randomInt(10, 25), randomInt(35, 48)];
      return `${vals.join(', ')}, get ${vals[1]}, inorder`;
    },
    presets: [
      { label: 'Cây cân đối', input: '50, 30, 70, 20, 40, 60, 80, get 40, inorder' },
      { label: 'Chèn tăng dần (Lệch O(N)!)', input: '10, 20, 30, 40, 50, get 50' },
    ],
    legend: [
      { label: 'Đang rẽ nhánh', colorVar: 'var(--viz-compare)' },
      { label: 'Nút mới / Tìm thấy', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Phép so sánh', swaps: 'Số nút' },
  },

  'red-black': {
    id: 'red-black',
    title: 'Mô phỏng trực quan: Cây Đỏ–Đen (Red-Black BST)',
    inputLabel: 'Dãy khóa chèn tuần tự:',
    defaultInput: '10, 20, 30, 40, 50, 25, 15',
    javaFiles: ['RedBlackBST.java'],
    getJavaFile: () => 'RedBlackBST.java',
    generate: (input) => generateRedBlackSteps(input),
    render: renderTreeSvg,
    randomInput: () => {
      const vals = Array.from({ length: 7 }, (_, i) => (i + 1) * 10 + randomInt(-4, 4));
      return vals.join(', ');
    },
    presets: [
      { label: 'Chèn tăng dần (Không bị lệch!)', input: '10, 20, 30, 40, 50, 25, 15' },
      { label: 'Chuỗi chữ S-E-A-R-C-H (số)', input: '19, 5, 1, 18, 3, 8, 24' },
    ],
    legend: [
      { label: 'Liên kết ĐỎ (3-node)', colorVar: '#ef4444' },
      { label: 'Đang xoay', colorVar: 'var(--viz-swap)' },
      { label: 'Root ĐEN', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Số lần xoay', swaps: 'Số lần flipColors' },
  },

  'hash-table': {
    id: 'hash-table',
    title: 'Mô phỏng trực quan: Bảng băm (Hash Table)',
    inputLabel: 'Chế độ (chaining|probing) | m=cỡ | lệnh:',
    defaultInput: 'chaining | m=5 | put 12=A, put 7=B, put 22=C, put 9=D, get 7',
    javaFiles: ['HashTable.java'],
    getJavaFile: () => 'HashTable.java',
    generate: (input) => generateHashTableSteps(input),
    render: renderHashTableSvg,
    randomInput: () => {
      const mode = Math.random() > 0.5 ? 'chaining' : 'probing';
      const k1 = randomInt(5, 25);
      const k2 = k1 + 7;
      return `${mode} | m=7 | put ${k1}=A, put ${k2}=B, put ${randomInt(1, 30)}=C, get ${k2}`;
    },
    presets: [
      { label: 'Separate Chaining (M=5)', input: 'chaining | m=5 | put 12=A, put 7=B, put 22=C, put 9=D, get 7' },
      { label: 'Linear Probing (M=7)', input: 'probing | m=7 | put 10=A, put 17=B, put 24=C, put 3=D, get 24' },
    ],
    legend: [
      { label: 'Đụng độ', colorVar: 'var(--viz-swap)' },
      { label: 'Đường dò', colorVar: 'var(--viz-compare)' },
      { label: 'Đặt / Tìm thấy', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Số thao tác', swaps: 'Số lần đụng độ' },
  },

  'digraph-topo': {
    id: 'digraph-topo',
    title: 'Mô phỏng trực quan: Đồ thị có hướng & Sắp xếp Topo',
    inputLabel: 'Danh sách cạnh có hướng (u->v):',
    defaultInput: '0->1, 0->2, 1->3, 2->3, 2->4, 3->5, 4->5',
    javaFiles: ['Topological.java'],
    getJavaFile: () => 'Topological.java',
    generate: (input) => generateDigraphTopoSteps(input),
    render: renderWeightedGraphSvg,
    randomInput: () => '0->2, 0->3, 1->3, 2->4, 3->4, 3->5, 4->5',
    presets: [
      { label: 'DAG chuẩn (Có Topo)', input: '0->1, 0->2, 1->3, 2->3, 2->4, 3->5, 4->5' },
      { label: 'Có chu trình (Báo lỗi)', input: '0->1, 1->2, 2->0, 2->3' },
    ],
    legend: [
      { label: 'Đang thăm', colorVar: 'var(--viz-active)' },
      { label: 'Cạnh cây DFS', colorVar: 'var(--viz-done)' },
      { label: 'Chu trình', colorVar: 'var(--viz-swap)' },
    ],
    counterLabels: { compares: 'Đỉnh đã thăm', swaps: 'Đã xếp Topo' },
  },

  mst: {
    id: 'mst',
    title: 'Mô phỏng trực quan: Cây khung nhỏ nhất (Kruskal & Prim)',
    inputLabel: 'Thuật toán (kruskal|prim) | cạnh u-v:trọng_số:',
    defaultInput: 'kruskal | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3',
    javaFiles: ['KruskalMST.java', 'PrimMST.java'],
    getJavaFile: (step) => (step.line.startsWith('pr_') ? 'PrimMST.java' : 'KruskalMST.java'),
    generate: (input) => generateMstSteps(input),
    render: renderWeightedGraphSvg,
    randomInput: () => {
      const mode = Math.random() > 0.5 ? 'kruskal' : 'prim';
      return `${mode} | 0-1:${randomInt(1, 8)}, 0-2:${randomInt(1, 8)}, 1-2:${randomInt(1, 8)}, 1-3:${randomInt(1, 8)}, 2-4:${randomInt(1, 8)}, 3-4:${randomInt(1, 8)}, 3-5:${randomInt(1, 8)}, 4-5:${randomInt(1, 8)}`;
    },
    presets: [
      { label: 'Kruskal', input: 'kruskal | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3' },
      { label: 'Prim (từ đỉnh 0)', input: 'prim | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3' },
    ],
    legend: [
      { label: 'Đang xét', colorVar: 'var(--viz-compare)' },
      { label: 'Thuộc MST', colorVar: 'var(--viz-done)' },
      { label: 'Bỏ qua (chu trình)', colorVar: 'var(--viz-swap)' },
    ],
    counterLabels: { compares: 'Cạnh đã xét', swaps: 'Số cạnh MST' },
  },

  'shortest-paths': {
    id: 'shortest-paths',
    title: 'Mô phỏng trực quan: Đường đi ngắn nhất (Dijkstra)',
    inputLabel: 's=nguồn | cạnh có hướng u->v:trọng_số:',
    defaultInput: 's=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3',
    javaFiles: ['DijkstraSP.java'],
    getJavaFile: () => 'DijkstraSP.java',
    generate: (input) => generateDijkstraSteps(input),
    render: renderWeightedGraphSvg,
    randomInput: () =>
      `s=0 | 0->1:${randomInt(2, 7)}, 0->2:${randomInt(1, 5)}, 2->1:1, 1->3:${randomInt(2, 6)}, 2->4:${randomInt(4, 9)}, 3->4:2, 3->5:5, 4->5:2`,
    presets: [
      { label: 'Mặc định (Giãn 2->1)', input: 's=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3' },
      { label: 'Đường vòng rẻ hơn', input: 's=0 | 0->1:10, 0->2:2, 2->3:2, 3->1:2, 1->4:1' },
    ],
    legend: [
      { label: 'Đang rút & giãn', colorVar: 'var(--viz-active)' },
      { label: 'Cạnh đang kiểm tra', colorVar: 'var(--viz-compare)' },
      { label: 'Cây đường ngắn nhất', colorVar: 'var(--viz-done)' },
    ],
    counterLabels: { compares: 'Lần giãn cạnh', swaps: 'Lần cập nhật' },
  },
};

export function getDemoConfig(demoId: string): DemoConfig | undefined {
  return DEMO_REGISTRY[demoId];
}
