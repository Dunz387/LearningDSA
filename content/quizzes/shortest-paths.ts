import { LessonQuizPack } from '../../src/components/quiz';

export const SHORTEST_PATHS_QUIZ: LessonQuizPack = {
  quizId: 'shortest-paths',
  lessonId: '4-4-shortest-paths',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Điều kiện BẮT BUỘC đối với trọng số các cạnh để <strong>Thuật toán Dijkstra</strong> luôn cho kết quả đúng là gì?',
      options: [
        { id: 'a', text: 'Mọi cạnh phải có trọng số KHÔNG ÂM (<code>weight >= 0</code>)' },
        {
          id: 'b',
          text: 'Mọi cạnh phải có trọng số bằng 1',
          wrongReason: 'Nếu mọi cạnh bằng 1 thì chỉ cần BFS; Dijkstra sinh ra để xử lý trọng số thực không âm bất kỳ!',
        },
      ],
      correct: 'a',
      explanation: 'Nếu có cạnh trọng số ÂM đi về một đỉnh đã chốt, khoảng cách tới đỉnh đó có thể bị giảm tiếp sau khi đã chốt → làm Dijkstra sai!',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Phép <strong>giãn cạnh (Edge Relaxation)</strong> cho cạnh có hướng <code>v → w</code> thực hiện điều gì?',
      options: [
        { id: 'a', text: 'Kiểm tra nếu <code>distTo[v] + weight(v→w) &lt; distTo[w]</code> thì cập nhật kỷ lục ngắn nhất <code>distTo[w]</code> và <code>edgeTo[w] = v</code>' },
        {
          id: 'b',
          text: 'Xóa bỏ cạnh v → w khỏi đồ thị',
          wrongReason: 'Giãn cạnh là phép thử cải thiện đường đi ngắn nhất, không xóa cạnh.',
        },
      ],
      correct: 'a',
      explanation: 'Hãy liên tưởng như sợi dây cao su đang căng được "chùng/giãn" bớt khi tìm được đường tắt ngắn hơn!',
    },
  ],
  questions: [
    {
      id: 'sp1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian của <strong>Dijkstra</strong> khi dùng hàng đợi ưu tiên nhị phân (<code>IndexMinPQ</code>) trên đồ thị <code>V</code> đỉnh, <code>E</code> cạnh là:',
      options: [
        { id: 'a', text: 'O(E log V)' },
        {
          id: 'b',
          text: 'O(V + E)',
          wrongReason: 'O(V + E) chỉ đạt được ở BFS (trọng số = 1) hoặc trên DAG dùng thứ tự Topo!',
        },
      ],
      correct: 'a',
      explanation: 'Mỗi đỉnh vào/ra IndexMinPQ đúng 1 lần (O(V log V)) và tối đa E lần giảm khóa decreaseKey (O(E log V)).',
    },
    {
      id: 'sp2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ phát biểu ĐÚNG khi so sánh 3 thuật toán Đường đi ngắn nhất trong Sedgewick:',
      options: [
        { id: 'a', text: '<strong>Dijkstra</strong>: trọng số ≥ 0, nhanh nhất thực tế trên đồ thị tổng quát (<code>O(E log V)</code>)' },
        { id: 'b', text: '<strong>AcyclicSP (Topo + Relax)</strong>: chạy trên DAG (dùng được cả trọng số âm!) chỉ mất <code>O(V + E)</code>' },
        { id: 'c', text: '<strong>Bellman-Ford</strong>: xử lý được trọng số âm và phát hiện <strong>chu trình âm</strong> trong <code>O(V · E)</code>' },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'Đây chính là 3 thuật toán trụ cột của bài `44ShortestPaths.pdf`!',
    },
    {
      id: 'sp3',
      level: 'understand',
      type: 'single',
      prompt: 'Tại sao nếu đồ thị chứa <strong>chu trình âm (Negative Cycle)</strong> có thể đi tới từ nguồn, bài toán đường đi ngắn nhất không có nghiệm hữu hạn?',
      options: [
        { id: 'a', text: 'Vì cứ đi lặp lại vòng quanh chu trình âm đó mãi, tổng độ dài sẽ tiến tới −∞!' },
        {
          id: 'b',
          text: 'Vì không thể biểu diễn số âm bằng kiểu double',
          wrongReason: 'double biểu diễn số âm bình thường; vấn đề là bài toán tối ưu không tồn tại giá trị nhỏ nhất hữu hạn.',
        },
      ],
      correct: 'a',
      explanation: 'Bellman-Ford giúp phát hiện ra chu trình âm (ví dụ phát hiện cơ hội chênh lệch tỉ giá tiền tệ Arbitrage!).',
    },
    {
      id: 'sp4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo Dijkstra mặc định <code>s=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3</code>. Sau khi chạy xong, đường đi ngắn nhất từ <code>0</code> đến đỉnh <code>1</code> (<code>distTo[1]</code>) bằng bao nhiêu?',
      correct: ['3'],
      explanation: 'Ban đầu 0→1 cho distTo[1]=4, nhưng sau khi rút đỉnh 2 (d=2), cạnh 2→1 (w=1) giãn được 2 + 1 = 3 < 4 → distTo[1] = 3!',
      demoReplay: {
        demoId: 'shortest-paths',
        input: 's=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3',
        step: 16,
      },
    },
    {
      id: 'sp5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Trong cùng demo Dijkstra mặc định trên, khoảng cách ngắn nhất từ nguồn <code>0</code> tới đỉnh cuối <code>5</code> (<code>distTo[5]</code>) bằng bao nhiêu?',
      correct: ['13'],
      explanation: 'Đường đi ngắn nhất là 0 → 2 (2) → 1 (3) → 3 (8) → 4 (10) → 5 (13) — tổng cộng 13!',
      demoReplay: {
        demoId: 'shortest-paths',
        input: 's=0 | 0->1:4, 0->2:2, 2->1:1, 1->3:5, 2->3:8, 2->4:10, 3->4:2, 3->5:6, 4->5:3',
        step: 16,
      },
    },
    {
      id: 'sp6',
      level: 'apply',
      type: 'single',
      prompt: 'Ứng dụng Google Maps tìm lộ trình lái xe nhanh nhất (trọng số là thời gian di chuyển dương theo từng đoạn đường) dùng thuật toán nào làm nền?',
      options: [
        { id: 'a', text: 'Dijkstra (và biến thể có heuristic như A*)' },
        {
          id: 'b',
          text: 'DFS',
          wrongReason: 'DFS không xét trọng số độ dài đường đi và trả về lộ trình tùy tiện.',
        },
      ],
      correct: 'a',
      explanation: 'Dijkstra tìm đường đi có tổng thời gian/chi phí nhỏ nhất khi mọi đoạn đường không âm.',
    },
  ],
  exercises: [
    {
      id: 'ex-sp-1',
      difficulty: 'Dễ',
      title: 'Viết hàm giãn cạnh relax() và truy ngược đường đi pathTo()',
      prompt: 'Hoàn thiện phương thức <code>relax</code> và dùng vòng lặp lần ngược mảng <code>edgeTo[]</code> để in đường đi từ <code>s</code> đến <code>t</code>.',
      starterJava: `import java.util.*;

public class RelaxHelper {
    public static boolean relax(int v, int w, double weight, double[] distTo, int[] edgeTo) {
        // TODO: Nếu distTo[v] + weight < distTo[w], cập nhật và trả về true
        return false;
    }

    public static List<Integer> buildPath(int s, int t, int[] edgeTo) {
        LinkedList<Integer> path = new LinkedList<>();
        // TODO: Đi ngược từ t theo edgeTo[] về tới s (dùng addFirst)
        return path;
    }
}`,
      hints: [
        'Trong `relax`: `if (distTo[v] + weight < distTo[w]) { distTo[w] = distTo[v] + weight; edgeTo[w] = v; return true; }`.',
        'Trong `buildPath`: bắt đầu `int x = t;`, lặp `while (x != s)` thêm `path.addFirst(x)` rồi `x = edgeTo[x]`.',
        'Đừng quên `path.addFirst(s);` sau vòng lặp!',
      ],
      solutionJava: `import java.util.*;

public class RelaxHelper {
    public static boolean relax(int v, int w, double weight, double[] distTo, int[] edgeTo) {
        if (distTo[v] + weight < distTo[w]) {
            distTo[w] = distTo[v] + weight;
            edgeTo[w] = v;
            return true;
        }
        return false;
    }

    public static List<Integer> buildPath(int s, int t, int[] edgeTo) {
        LinkedList<Integer> path = new LinkedList<>();
        for (int x = t; x != s; x = edgeTo[x]) {
            path.addFirst(x);
        }
        path.addFirst(s);
        return path;
    }
}`,
      solutionExplanation: 'Thao tác cốt lõi dùng chung cho cả Dijkstra, AcyclicSP và Bellman-Ford.',
    },
    {
      id: 'ex-sp-2',
      difficulty: 'Trung bình',
      title: 'Cài đặt Bellman-Ford phát hiện đường đi khi có trọng số âm',
      prompt: 'Cho <code>n</code> đỉnh, danh sách cạnh có hướng <code>edges</code> dạng <code>{u, v, w}</code> (<code>w</code> có thể âm). Viết hàm chạy <code>n - 1</code> lượt giãn toàn bộ cạnh và kiểm tra xem ở lượt thứ <code>n</code> còn giãn được nữa không (tức có chu trình âm!).',
      starterJava: `import java.util.Arrays;

public class BellmanFord {
    public static double[] shortest(int n, int[][] edges, int s) {
        double[] dist = new double[n];
        Arrays.fill(dist, Double.POSITIVE_INFINITY);
        dist[s] = 0;
        // TODO: Lặp n - 1 vòng giãn toàn bộ cạnh; kiểm tra thêm 1 vòng phát hiện chu trình âm
        return dist;
    }
}`,
      hints: [
        'Vòng ngoài `for (int pass = 1; pass <= n - 1; pass++)` lặp qua tất cả cạnh `e : edges`.',
        'Chỉ giãn cạnh `(u, v, w)` nếu `dist[u] != Double.POSITIVE_INFINITY && dist[u] + w < dist[v]`.',
        'Sau `n - 1` vòng, chạy thêm 1 lượt: nếu vẫn còn cạnh giảm được `dist[v]` → ném `IllegalStateException("Có chu trình âm!")`.',
      ],
      solutionJava: `import java.util.Arrays;

public class BellmanFord {
    public static double[] shortest(int n, int[][] edges, int s) {
        double[] dist = new double[n];
        Arrays.fill(dist, Double.POSITIVE_INFINITY);
        dist[s] = 0;
        for (int pass = 1; pass <= n - 1; pass++) {
            boolean updated = false;
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != Double.POSITIVE_INFINITY && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    updated = true;
                }
            }
            if (!updated) break;
        }
        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != Double.POSITIVE_INFINITY && dist[u] + w < dist[v]) {
                throw new IllegalStateException("Đồ thị chứa chu trình âm!");
            }
        }
        return dist;
    }
}`,
      solutionExplanation: 'Độ phức tạp tối đa O(V · E) và dừng sớm ngay khi một vòng không còn cạnh nào giãn được.',
    },
  ],
};
