import { LessonQuizPack } from '../../src/components/quiz';

export const MST_QUIZ: LessonQuizPack = {
  quizId: 'mst',
  lessonId: '4-3-mst',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Một <strong>Cây khung nhỏ nhất (MST)</strong> của đồ thị vô hướng liên thông có <code>V</code> đỉnh luôn chứa chính xác bao nhiêu cạnh?',
      options: [
        { id: 'a', text: '<code>V - 1</code> cạnh (không có chu trình và nối thông mọi đỉnh)' },
        {
          id: 'b',
          text: '<code>V</code> cạnh',
          wrongReason: 'Thêm tới V cạnh trên V đỉnh chắc chắn tạo ít nhất một chu trình — không còn là cây nữa!',
        },
      ],
      correct: 'a',
      explanation: 'Mọi cây có V đỉnh đều có đúng V - 1 cạnh.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Cơ sở toán học chứng minh cả Kruskal và Prim đều cho kết quả tối ưu tuyệt đối là định lý nào?',
      options: [
        { id: 'a', text: 'Tính chất Lát cắt (Cut Property): cạnh nhẹ nhất bắc qua bất kỳ lát cắt nào cũng thuộc MST' },
        {
          id: 'b',
          text: 'Nguyên lý Dijkstra giãn cạnh theo khoảng cách nguồn',
          wrongReason: 'Giãn cạnh từ nguồn là của bài toán Đường đi ngắn nhất, không phải MST!',
        },
      ],
      correct: 'a',
      explanation: 'Cả Kruskal và Prim đều là trường hợp riêng của thuật toán tham lam dựa trên Cut Property!',
    },
  ],
  questions: [
    {
      id: 'mst1',
      level: 'remember',
      type: 'single',
      prompt: 'Thuật toán <strong>Kruskal</strong> dùng cấu trúc dữ liệu nào để kiểm tra trong gần như <code>O(1)</code> xem cạnh chuẩn bị thêm có tạo chu trình không?',
      options: [
        { id: 'a', text: 'Union-Find (Weighted Quick-Union)' },
        {
          id: 'b',
          text: 'Binary Search',
          wrongReason: 'Binary Search không kiểm tra được tính liên thông giữa hai đỉnh đang nối dần.',
        },
      ],
      correct: 'a',
      explanation: 'Chỉ cần `if (!uf.connected(v, w))` là biết ngay cạnh đó an toàn không tạo chu trình!',
    },
    {
      id: 'mst2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian của Kruskal và Lazy Prim (dùng Binary Heap `MinPQ`) trên đồ thị <code>V</code> đỉnh, <code>E</code> cạnh là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(E log E) (với E ≤ V², tức tương đương O(E log V))' },
        {
          id: 'b',
          text: 'O(V + E)',
          wrongReason: 'Do phải sắp xếp/duy trì các cạnh trong hàng đợi ưu tiên MinPQ theo trọng số nên tốn thêm hệ số log E.',
        },
      ],
      correct: 'a',
      explanation: 'Cả hai thuật toán đều thực hiện các thao tác trên MinPQ cỡ O(E) nên tổng chi phí là O(E log E).',
    },
    {
      id: 'mst3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ điểm khác biệt đúng giữa <strong>Kruskal</strong> và <strong>Prim</strong>:',
      options: [
        { id: 'a', text: 'Kruskal gom các cạnh ngắn nhất ở khắp nơi trước rồi ghép các cụm nhỏ lại dần (dùng Union-Find)' },
        { id: 'b', text: 'Prim mọc dần ra từ MỘT gốc duy nhất bằng cách luôn kéo đỉnh gần cây nhất vào' },
        {
          id: 'c',
          text: 'Tổng trọng số MST của Kruskal luôn nhỏ hơn tổng trọng số của Prim',
          wrongReason: 'Cả hai đều tìm đúng tổng trọng số NHỎ NHẤT có thể (bằng nhau hoàn toàn!).',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Nếu mọi cạnh có trọng số đôi một khác nhau, thậm chí cây MST của Kruskal và Prim giống hệt nhau!',
    },
    {
      id: 'mst4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo MST mặc định <code>0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3</code> (6 đỉnh). Cây khung nhỏ nhất thu được có <strong>tổng trọng số</strong> bằng bao nhiêu?',
      correct: ['13'],
      explanation: 'Các cạnh được chọn gồm: (1-2:1), (0-2:2), (3-4:2), (4-5:3), (1-3:5). Tổng = 1 + 2 + 2 + 3 + 5 = 13.',
      demoReplay: {
        demoId: 'mst',
        input: 'kruskal | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3',
        step: 7,
      },
    },
    {
      id: 'mst5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Trong demo <strong>Kruskal</strong> trên, sau khi đã chọn 3 cạnh <code>1-2 (1)</code>, <code>0-2 (2)</code>, <code>3-4 (2)</code> và <code>4-5 (3)</code>, tới cạnh tiếp theo trọng số <code>4</code> (cạnh <code>0-1</code>), vì sao cạnh <code>0-1</code> bị từ chối? Nó nối hai đỉnh có trọng số mấy (nhập trọng số cạnh bị từ chối đầu tiên)?',
      correct: ['4'],
      explanation: '0 và 1 đã thông qua 0-2 và 1-2, nên cạnh 0-1 trọng số 4 tạo chu trình 0-2-1 và bị Kruskal loại!',
      demoReplay: {
        demoId: 'mst',
        input: 'kruskal | 0-1:4, 0-2:2, 1-2:1, 1-3:5, 2-3:8, 2-4:10, 3-4:2, 3-5:6, 4-5:3',
        step: 5,
      },
    },
    {
      id: 'mst6',
      level: 'apply',
      type: 'single',
      prompt: 'Một công ty viễn thông muốn kéo cáp nối 500 tòa nhà với tổng độ dài dây cáp tiết kiệm nhất (không cần quan tâm điểm gốc). Họ cần thuật toán nào?',
      options: [
        { id: 'a', text: 'Cây khung nhỏ nhất (Kruskal hoặc Prim)' },
        {
          id: 'b',
          text: 'Dijkstra từ một tòa nhà',
          wrongReason: 'Dijkstra tối ưu đường đi từ 1 điểm đến từng điểm (SPT), có thể tốn nhiều dây cáp hơn hẳn MST!',
        },
      ],
      correct: 'a',
      explanation: 'SPT tối ưu khoảng cách từng đỉnh về gốc; còn MST tối ưu TỔNG chiều dài toàn bộ mạng lưới!',
    },
  ],
  exercises: [
    {
      id: 'ex-mst-1',
      difficulty: 'Dễ',
      title: 'Cài đặt lớp Edge hỗ trợ so sánh trọng số trong Java',
      prompt: 'Viết lớp <code>Edge implements Comparable&lt;Edge&gt;</code> cho đồ thị vô hướng có trọng số để dùng được trong <code>MinPQ</code> / <code>Arrays.sort</code>.',
      starterJava: `public class Edge implements Comparable<Edge> {
    private final int v, w;
    private final double weight;

    public Edge(int v, int w, double weight) {
        this.v = v; this.w = w; this.weight = weight;
    }

    public int either() { return v; }
    public int other(int vertex) { return vertex == v ? w : v; }

    @Override
    public int compareTo(Edge that) {
        // TODO: So sánh this.weight và that.weight bằng Double.compare
        return 0;
    }
}`,
      hints: [
        'Dùng `Double.compare(this.weight, that.weight)` thay vì trừ trực tiếp (tránh sai số làm tròn sang `int`!).',
        'Nếu lấy `(int)(this.weight - that.weight)` với trọng số 0.2 và 0.5 thì hiệu bị cắt về 0 (sai!).',
        'Trả về `Double.compare(this.weight, that.weight);`.',
      ],
      solutionJava: `public class Edge implements Comparable<Edge> {
    private final int v, w;
    private final double weight;

    public Edge(int v, int w, double weight) {
        this.v = v; this.w = w; this.weight = weight;
    }

    public int either() { return v; }
    public int other(int vertex) { return vertex == v ? w : v; }

    @Override
    public int compareTo(Edge that) {
        return Double.compare(this.weight, that.weight);
    }
}`,
      solutionExplanation: 'Dùng `Double.compare` an toàn tuyệt đối cho mọi giá trị thực `weight`.',
    },
    {
      id: 'ex-mst-2',
      difficulty: 'Trung bình',
      title: 'Tính tổng chi phí nối N thành phố (Kruskal đầy đủ)',
      prompt: 'Cho <code>n</code> đỉnh và danh sách cạnh <code>int[][] edges</code> dạng <code>{u, v, weight}</code>. Dùng thuật toán Kruskal tính tổng trọng số MST, hoặc trả về <code>-1</code> nếu đồ thị không liên thông.',
      starterJava: `import java.util.Arrays;

public class MinCostConnect {
    public static int minCost(int n, int[][] edges) {
        Arrays.sort(edges, (a, b) -> Integer.compare(a[2], b[2]));
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);
        // TODO: Chọn từng cạnh nhẹ nhất chưa nối, dừng khi đủ n - 1 cạnh
        return -1;
    }
}`,
      hints: [
        'Khởi tạo `int total = 0, used = 0;`.',
        'Duyệt `for (int[] e : edges)`: nếu `!uf.connected(e[0], e[1])`, gọi `uf.union(e[0], e[1])`, cộng `total += e[2]`, tăng `used++`.',
        'Nếu `used == n - 1` trả về `total`; ngược lại sau vòng lặp trả về `-1`.',
      ],
      solutionJava: `import java.util.Arrays;

public class MinCostConnect {
    public static int minCost(int n, int[][] edges) {
        Arrays.sort(edges, (a, b) -> Integer.compare(a[2], b[2]));
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);
        int total = 0, used = 0;
        for (int[] e : edges) {
            if (!uf.connected(e[0], e[1])) {
                uf.union(e[0], e[1]);
                total += e[2];
                used++;
                if (used == n - 1) return total;
            }
        }
        return used == n - 1 ? total : -1;
    }
}`,
      solutionExplanation: 'Kruskal gọn gàng chưa tới 15 dòng Java, chạy trong O(E log E).',
    },
  ],
};
