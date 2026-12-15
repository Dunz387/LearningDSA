import { LessonQuizPack } from '../../src/components/quiz';

export const UNDIRECTED_GRAPHS_QUIZ: LessonQuizPack = {
  quizId: 'undirected-graphs',
  lessonId: '4-1-undirected-graphs',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt:
        'Một đồ thị mạng xã hội có <code>V = 100.000</code> người dùng và trung bình mỗi người có 100 bạn (<code>E = 5.000.000</code> cạnh). Vì sao <strong>Danh sách kề</strong> (Adjacency List) vượt trội hơn hẳn <strong>Ma trận kề</strong>?',
      options: [
        {
          id: 'a',
          text: 'Vì Ma trận kề tốn V² = 10 tỷ ô nhớ (~10 GB+) trong khi Danh sách kề chỉ tốn O(V + E)',
        },
        {
          id: 'b',
          text: 'Vì Ma trận kề không biểu diễn được đồ thị vô hướng',
          wrongReason: 'Ma trận kề biểu diễn được đồ thị vô hướng bình thường (bằng ma trận đối xứng), chỉ là quá tốn RAM với đồ thị thưa.',
        },
      ],
      correct: 'a',
      explanation: 'Với V lớn, hầu hết ô trong Ma trận V×V đều là số 0 lãng phí. Danh sách kề chỉ lưu đúng 2E phần tử nên rất tiết kiệm RAM và duyệt hàng xóm nhanh hơn.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt:
        'Trong vòng lặp của <strong>BFS</strong>, tại sao ta phải gán <code>marked[w] = true</code> NGAY KHI đẩy <code>w</code> vào Queue, chứ không đợi đến lúc lấy <code>w</code> ra khỏi Queue mới đánh dấu?',
      options: [
        {
          id: 'a',
          text: 'Nếu đợi lúc dequeue() mới đánh dấu, nhiều đỉnh cùng lớp có thể đẩy trùng 1 đỉnh w vào Queue nhiều lần liên tiếp',
        },
        {
          id: 'b',
          text: 'Vì Queue trong Java không cho phép chứa phần tử trùng giá trị',
          wrongReason: 'Queue bình thường vẫn chứa giá trị trùng được, chính vì vậy mới dễ bị đẩy trùng gây tốn thời gian & bộ nhớ nếu không marked sớm.',
        },
      ],
      correct: 'a',
      explanation: 'Đánh dấu ngay khi enqueue đảm bảo mỗi đỉnh chỉ được đẩy vào Queue ĐÚNG 1 lần duy nhất trong suốt quá trình chạy BFS.',
    },
  ],
  questions: [
    {
      id: 'gr1',
      level: 'remember',
      type: 'single',
      prompt: 'Cấu trúc dữ liệu nào đứng sau giúp <strong>BFS</strong> duyệt đồ thị theo từng lớp khoảng cách từ gần đến xa?',
      options: [
        {
          id: 'a',
          text: 'Hàng đợi (Queue — FIFO)',
        },
        {
          id: 'b',
          text: 'Ngăn xếp (Stack — LIFO) hoặc Đệ quy',
          wrongReason: 'Stack / Đệ quy là cơ chế của DFS (đi sâu vào một nhánh), không phải BFS.',
        },
        {
          id: 'c',
          text: 'Mảng đã sắp xếp (Sorted Array)',
          wrongReason: 'BFS cần lấy đỉnh theo thứ tự phát hiện trước (FIFO), không sắp xếp theo giá trị.',
        },
      ],
      correct: 'a',
      explanation: 'Queue giữ bất biến: mọi đỉnh ở khoảng cách k đứng trước mọi đỉnh ở khoảng cách k + 1 trong hàng đợi.',
    },
    {
      id: 'gr2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian của DFS và BFS trên đồ thị biểu diễn bằng Danh sách kề là bao nhiêu?',
      options: [
        {
          id: 'a',
          text: 'O(V + E)',
        },
        {
          id: 'b',
          text: 'O(V²)',
          wrongReason: 'O(V²) chỉ xảy ra nếu dùng Ma trận kề (phải quét cả hàng V phần tử cho mỗi đỉnh).',
        },
        {
          id: 'c',
          text: 'O(V × E)',
          wrongReason: 'Mỗi đỉnh thăm tối đa 1 lần và mỗi cạnh xét tối đa 2 lần (theo 2 đầu) nên chỉ cộng lại V + E, không nhân.',
        },
      ],
      correct: 'a',
      explanation: 'Khởi tạo mảng marked[] mất O(V); tổng số lần duyệt qua danh sách kề của các đỉnh được thăm tối đa là 2E → tổng O(V + E).',
    },
    {
      id: 'gr3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các phát biểu ĐÚNG về DFS và BFS trên đồ thị vô hướng không trọng số:',
      options: [
        {
          id: 'a',
          text: 'BFS đảm bảo tìm được đường đi có ÍT CẠNH NHẤT (shortest path) từ đỉnh nguồn s',
        },
        {
          id: 'b',
          text: 'DFS KHÔNG đảm bảo tìm đường ít cạnh nhất, nhưng code đệ quy rất gọn và hợp để tìm thành phần liên thông hoặc phát hiện chu trình',
        },
        {
          id: 'c',
          text: 'Cả DFS và BFS đều dùng mảng <code>marked[]</code> để tránh đi lặp vô tận khi đồ thị có chu trình',
        },
        {
          id: 'd',
          text: 'DFS luôn thăm được nhiều đỉnh hơn BFS',
          wrongReason: 'Xuất phát từ cùng đỉnh s, cả DFS và BFS đều thăm CHÍNH XÁC tập đỉnh thuộc cùng thành phần liên thông với s.',
        },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'Cả hai thăm đúng cùng một tập đỉnh liên thông với s, chỉ khác thứ tự duyệt nên cây edgeTo[] sinh ra khác nhau (cây BFS là đường đi ít cạnh nhất).',
    },
    {
      id: 'gr4',
      level: 'understand',
      type: 'single',
      prompt: 'Sau khi tiền xử lý bài toán Thành phần liên thông (<code>CC</code>), muốn kiểm tra <code>connected(v, w)</code> trong thời gian <code>O(1)</code> ta làm gì?',
      options: [
        {
          id: 'a',
          text: 'Kiểm tra <code>id[v] == id[w]</code>',
        },
        {
          id: 'b',
          text: 'Chạy lại một lượt BFS từ v xem có gặp w không',
          wrongReason: 'Chạy BFS mất O(V + E), không phải O(1).',
        },
        {
          id: 'c',
          text: 'Kiểm tra <code>edgeTo[v] == edgeTo[w]</code>',
          wrongReason: 'Hai đỉnh cùng thành phần có thể có cha (edgeTo) khác nhau.',
        },
      ],
      correct: 'a',
      explanation: 'CC gán chung một mã nhóm id[v] cho mọi đỉnh đi tới được trong cùng một lần DFS, nên câu hỏi v và w có nối thông nhau không chỉ mất 1 phép so sánh O(1).',
    },
    {
      id: 'gr5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy <strong>BFS</strong> từ đỉnh nguồn <code>s = 0</code> trên đồ thị mặc định (<code>0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5</code>, danh sách kề xếp tăng dần). Giá trị <code>distTo[4]</code> (số cạnh ít nhất từ 0 đến 4) bằng bao nhiêu?',
      correct: ['2'],
      explanation:
        'Lớp 1 (khoảng cách 1) từ 0 gồm: 1, 2, 5. Lớp 2 từ 2 đi tới 3 và 4. Do đó distTo[4] = 2 (đường đi 0 → 2 → 4).',
      demoReplay: {
        demoId: 'bfs-dfs',
        input: 'bfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5',
        step: 22,
      },
    },
    {
      id: 'gr6',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy <strong>DFS</strong> từ <code>s = 0</code> trên cùng đồ thị (duyệt hàng xóm theo thứ tự tăng dần: 0 đi sang 1 → 2 → 3 → 4 rồi quay lui sang 5). Hỏi giá trị <code>edgeTo[5]</code> (đỉnh cha dẫn trực tiếp tới 5 trong cây DFS) là bao nhiêu?',
      correct: ['3'],
      explanation:
        'Dù 0 nối trực tiếp với 5, DFS đi sâu 0 → 1 → 2 → 3 → 4; khi quay lui về 3, hàng xóm tiếp theo của 3 là 5 (lúc này chưa thăm) nên ghi nhận edgeTo[5] = 3!',
      demoReplay: {
        demoId: 'bfs-dfs',
        input: 'dfs | s=0 | 0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5',
        step: 19,
      },
    },
    {
      id: 'gr7',
      level: 'apply',
      type: 'single',
      prompt:
        'Bạn cần tìm đường chuyển tuyến xe buýt có <strong>ít trạm trung chuyển nhất</strong> từ bến A đến bến B trên bản đồ tuyến không tính độ dài km. Nên dùng thuật toán nào?',
      options: [
        {
          id: 'a',
          text: 'BFS (Breadth-First Search)',
        },
        {
          id: 'b',
          text: 'DFS (Depth-First Search)',
          wrongReason: 'DFS có thể trả về một đường đi vòng vèo qua rất nhiều trạm trước khi tới B.',
        },
        {
          id: 'c',
          text: 'Quicksort',
          wrongReason: 'Quicksort là thuật toán sắp xếp mảng, không dùng tìm đường trên đồ thị.',
        },
      ],
      correct: 'a',
      explanation: 'Bài toán tìm đường ít bước/ít cạnh nhất trên đồ thị không trọng số chính là ứng dụng kinh điển của BFS.',
    },
  ],
  exercises: [
    {
      id: 'ex-gr-1',
      difficulty: 'Dễ',
      title: 'Tính bậc của đỉnh & Tìm đỉnh có bậc lớn nhất',
      prompt:
        'Với đối tượng đồ thị <code>Graph G</code> (có các phương thức <code>G.V()</code> và <code>G.adj(v)</code>), hãy viết hai hàm: <code>degree(Graph G, int v)</code> trả về số hàng xóm của <code>v</code> và <code>maxDegree(Graph G)</code>.',
      starterJava: `public class GraphUtils {
    public static int degree(Graph G, int v) {
        // TODO: Đếm số phần tử trong G.adj(v)
        return 0;
    }

    public static int maxDegree(Graph G) {
        // TODO: Duyệt v từ 0 đến G.V() - 1
        return 0;
    }
}`,
      hints: [
        'Sử dụng vòng lặp for-each: `for (int w : G.adj(v))` để đếm bậc.',
        'Trong maxDegree, khởi tạo `int max = 0;` và cập nhật nếu `degree(G, v) > max`.',
        'Độ phức tạp của degree(G, v) tỉ lệ với bậc của v; maxDegree duyệt hết tất cả đỉnh và cạnh nên mất O(V + E).',
      ],
      solutionJava: `public class GraphUtils {
    public static int degree(Graph G, int v) {
        int deg = 0;
        for (int w : G.adj(v)) {
            deg++;
        }
        return deg;
    }

    public static int maxDegree(Graph G) {
        int max = 0;
        for (int v = 0; v < G.V(); v++) {
            int d = degree(G, v);
            if (d > max) max = d;
        }
        return max;
    }
}`,
      solutionExplanation:
        'Sử dụng API tách biệt Graph khỏi thuật toán đúng theo thiết kế của Sedgewick. Mỗi cạnh được đếm 2 lần khi quét toàn đồ thị → maxDegree chạy trong O(V + E).',
    },
    {
      id: 'ex-gr-2',
      difficulty: 'Trung bình',
      title: 'Đếm số thành phần liên thông (Connected Components)',
      prompt:
        'Một mạng máy tính bị đứt một số dây cáp tạo thành nhiều cụm tách rời. Hãy viết phương thức đếm tổng số thành phần liên thông của đồ thị vô hướng <code>G</code> bằng DFS.',
      starterJava: `public class Components {
    private boolean[] marked;
    private int count;

    public Components(Graph G) {
        marked = new boolean[G.V()];
        // TODO: Duyệt từng đỉnh s; nếu chưa thăm thì tăng count và chạy dfs(G, s)
    }

    public int count() {
        return count;
    }
}`,
      hints: [
        'Tạo vòng lặp `for (int s = 0; s < G.V(); s++)`.',
        'Nếu `!marked[s]`, gọi `dfs(G, s)` để đánh dấu TOÀN BỘ cụm chứa đỉnh s rồi tăng `count++`.',
        'Hàm phụ `dfs(Graph G, int v)` đánh dấu `marked[v] = true` rồi đệ quy vào từng hàng xóm `w` chưa thăm.',
      ],
      solutionJava: `public class Components {
    private boolean[] marked;
    private int count;

    public Components(Graph G) {
        marked = new boolean[G.V()];
        for (int s = 0; s < G.V(); s++) {
            if (!marked[s]) {
                dfs(G, s);
                count++;
            }
        }
    }

    private void dfs(Graph G, int v) {
        marked[v] = true;
        for (int w : G.adj(v)) {
            if (!marked[w]) {
                dfs(G, w);
            }
        }
    }

    public int count() {
        return count;
    }
}`,
      solutionExplanation:
        'Mỗi lần gặp một đỉnh chưa từng thăm, DFS sẽ quét sạch toàn bộ thành phần liên thông chứa đỉnh đó trong O(V_i + E_i). Toàn bộ thuật toán vẫn chỉ tốn đúng O(V + E).',
    },
  ],
};
