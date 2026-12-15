export interface LessonMeta {
  id: string;
  chapterId: string;
  number: string;
  title: string;
  subtitle: string;
  pdfSource: string;
  available: boolean;
  estimatedMinutes: number;
  demos: string[];
}

export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  description: string;
  lessons: LessonMeta[];
}

export const CURRICULUM: ChapterMeta[] = [
  {
    id: 'ch0',
    number: 'Chương 0',
    title: 'Nền tảng & Đánh giá độ phức tạp',
    description: 'Tư duy thuật toán, mảng & danh sách liên kết, phân tích Big-O.',
    lessons: [
      {
        id: '0-1-intro-dsa',
        chapterId: 'ch0',
        number: '0.1',
        title: 'Nhập môn Cấu trúc dữ liệu & Thuật toán',
        subtitle: 'Tại sao lập trình viên cần DSA và cách đọc mã giả/Java trong khóa học',
        pdfSource: '14AnalysisOfAlgorithms.pdf',
        available: true,
        estimatedMinutes: 12,
        demos: ['linear-search'],
      },
      {
        id: '0-2-big-o',
        chapterId: 'ch0',
        number: '0.2',
        title: 'Phân tích thuật toán & Ký hiệu Big-O',
        subtitle: 'Đếm số phép toán, quy tắc bậc tăng trưởng và phân tích thực nghiệm',
        pdfSource: '14AnalysisOfAlgorithms.pdf',
        available: true,
        estimatedMinutes: 18,
        demos: ['big-o-steps'],
      },
      {
        id: '0-3-array-linked-list',
        chapterId: 'ch0',
        number: '0.3',
        title: 'Mảng & Danh sách liên kết',
        subtitle: 'So sánh truy cập ngẫu nhiên O(1) với chèn xóa linh hoạt bằng Node',
        pdfSource: '13StacksAndQueues.pdf',
        available: true,
        estimatedMinutes: 20,
        demos: ['array-linked-list'],
      },
    ],
  },
  {
    id: 'ch1',
    number: 'Chương 1',
    title: 'Cấu trúc dữ liệu cơ bản',
    description: 'Ngăn xếp, Hàng đợi, Tập hợp kết nối (Union-Find) và Tìm kiếm nhị phân.',
    lessons: [
      {
        id: '1-1-stack-queue',
        chapterId: 'ch1',
        number: '1.1',
        title: 'Ngăn xếp (Stack) & Hàng đợi (Queue)',
        subtitle: 'Cơ chế LIFO/FIFO, cài đặt bằng Linked List và mảng tự mở rộng',
        pdfSource: '13StacksAndQueues.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['stack-queue'],
      },
      {
        id: '1-2-union-find',
        chapterId: 'ch1',
        number: '1.2',
        title: 'Union-Find (Disjoint Set)',
        subtitle: 'Quick-Find, Quick-Union, Weighted Quick-Union và nén đường đi',
        pdfSource: '15UnionFind.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['union-find'],
      },
      {
        id: '1-3-binary-search',
        chapterId: 'ch1',
        number: '1.3',
        title: 'Tìm kiếm nhị phân (Binary Search)',
        subtitle: 'Chia đôi không gian tìm kiếm trên mảng đã sắp xếp trong O(log N)',
        pdfSource: '14AnalysisOfAlgorithms.pdf',
        available: true,
        estimatedMinutes: 15,
        demos: ['binary-search'],
      },
    ],
  },
  {
    id: 'ch2',
    number: 'Chương 2',
    title: 'Sắp xếp & Hàng đợi ưu tiên',
    description: 'Các thuật toán sắp xếp từ cơ bản đến hiệu năng cao và Binary Heap.',
    lessons: [
      {
        id: '2-1-elementary-sorts',
        chapterId: 'ch2',
        number: '2.1',
        title: 'Sắp xếp cơ bản (Selection & Insertion)',
        subtitle: 'Sắp xếp chọn, sắp xếp chèn, Shellsort và tính ổn định (stability)',
        pdfSource: '21ElementarySorts.pdf',
        available: true,
        estimatedMinutes: 20,
        demos: ['elementary-sorts'],
      },
      {
        id: '2-2-mergesort',
        chapterId: 'ch2',
        number: '2.2',
        title: 'Sắp xếp trộn (Mergesort)',
        subtitle: 'Chia để trị O(N log N) đảm bảo và tính ổn định khi gộp mảng',
        pdfSource: '22Mergesort.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['mergesort'],
      },
      {
        id: '2-3-priority-queue',
        chapterId: 'ch2',
        number: '2.3',
        title: 'Hàng đợi ưu tiên & Binary Heap',
        subtitle: 'Cấu trúc đống nhị phân (swim, sink) và Heapsort tại chỗ',
        pdfSource: '24PriorityQueues.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['binary-heap'],
      },
      {
        id: '2-4-quicksort',
        chapterId: 'ch2',
        number: '2.4',
        title: 'Sắp xếp nhanh (Quicksort)',
        subtitle: 'Kỹ thuật phân hoạch (partition), xáo trộn ngẫu nhiên, Quick-select & 3-way',
        pdfSource: '23Quicksort.pdf',
        available: true,
        estimatedMinutes: 30,
        demos: ['quicksort'],
      },
    ],
  },
  {
    id: 'ch3',
    number: 'Chương 3',
    title: 'Tìm kiếm & Cây, Bảng băm',
    description: 'Bảng ký hiệu, BST, Cây đỏ-đen cân bằng và Bảng băm.',
    lessons: [
      {
        id: '3-1-symbol-tables',
        chapterId: 'ch3',
        number: '3.1',
        title: 'Bảng ký hiệu cơ bản (Symbol Tables)',
        subtitle: 'API put/get, tìm kiếm tuần tự và tìm kiếm nhị phân trên mảng có thứ tự',
        pdfSource: '31ElementarySymbolTables.pdf',
        available: true,
        estimatedMinutes: 20,
        demos: ['symbol-table'],
      },
      {
        id: '3-2-bst',
        chapterId: 'ch3',
        number: '3.2',
        title: 'Cây tìm kiếm nhị phân (BST)',
        subtitle: 'Tìm kiếm, chèn, duyệt In-order và xóa Hibbard trên BST',
        pdfSource: '32BinarySearchTrees.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['bst'],
      },
      {
        id: '3-3-balanced-trees',
        chapterId: 'ch3',
        number: '3.3',
        title: 'Cây tìm kiếm cân bằng (2-3 Tree & Red-Black BST)',
        subtitle: 'Giữ chiều cao O(log N) bằng phép xoay trái/phải và đổi màu',
        pdfSource: '33BalancedSearchTrees.pdf',
        available: true,
        estimatedMinutes: 30,
        demos: ['red-black'],
      },
      {
        id: '3-4-hash-tables',
        chapterId: 'ch3',
        number: '3.4',
        title: 'Bảng băm (Hash Tables)',
        subtitle: 'Hàm băm, xử lý đụng độ Separate Chaining và Linear Probing',
        pdfSource: '34HashTables.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['hash-table'],
      },
    ],
  },
  {
    id: 'ch4',
    number: 'Chương 4',
    title: 'Thuật toán đồ thị',
    description: 'Đồ thị vô hướng, có hướng, cây khung nhỏ nhất và đường đi ngắn nhất.',
    lessons: [
      {
        id: '4-1-undirected-graphs',
        chapterId: 'ch4',
        number: '4.1',
        title: 'Đồ thị vô hướng: DFS & BFS',
        subtitle: 'Danh sách kề, duyệt sâu (DFS), duyệt rộng (BFS) tìm đường ít cạnh nhất',
        pdfSource: '41UndirectedGraphs.pdf',
        available: true,
        estimatedMinutes: 30,
        demos: ['bfs-dfs'],
      },
      {
        id: '4-2-directed-graphs',
        chapterId: 'ch4',
        number: '4.2',
        title: 'Đồ thị có hướng & Sắp xếp Topo',
        subtitle: 'Digraph, phát hiện chu trình, Topological Sort và SCC (Kosaraju-Sharir)',
        pdfSource: '42DirectedGraphs.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['digraph-topo'],
      },
      {
        id: '4-3-mst',
        chapterId: 'ch4',
        number: '4.3',
        title: 'Cây khung nhỏ nhất (Kruskal & Prim)',
        subtitle: 'Thuật toán tham lam nối mọi đỉnh với tổng trọng số nhỏ nhất',
        pdfSource: '43MinimumSpanningTrees.pdf',
        available: true,
        estimatedMinutes: 25,
        demos: ['mst'],
      },
      {
        id: '4-4-shortest-paths',
        chapterId: 'ch4',
        number: '4.4',
        title: 'Đường đi ngắn nhất (Dijkstra & Bellman-Ford)',
        subtitle: 'Kỹ thuật giãn cạnh (relaxation), trọng số dương và trọng số âm',
        pdfSource: '44ShortestPaths.pdf',
        available: true,
        estimatedMinutes: 30,
        demos: ['shortest-paths'],
      },
    ],
  },
];

export const ALL_LESSONS: LessonMeta[] = CURRICULUM.flatMap((c) => c.lessons);
export const AVAILABLE_LESSONS: LessonMeta[] = ALL_LESSONS.filter((l) => l.available);

export function findLesson(id: string): LessonMeta | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getPrevNextAvailable(id: string): { prev?: LessonMeta; next?: LessonMeta } {
  const idx = AVAILABLE_LESSONS.findIndex((l) => l.id === id);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? AVAILABLE_LESSONS[idx - 1] : undefined,
    next: idx < AVAILABLE_LESSONS.length - 1 ? AVAILABLE_LESSONS[idx + 1] : undefined,
  };
}
