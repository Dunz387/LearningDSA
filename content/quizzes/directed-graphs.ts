import { LessonQuizPack } from '../../src/components/quiz';

export const DIRECTED_GRAPHS_QUIZ: LessonQuizPack = {
  quizId: 'directed-graphs',
  lessonId: '4-2-directed-graphs',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Điều kiện cần và đủ để một đồ thị có hướng có thể sắp xếp <strong>Topo (Topological Sort)</strong> là gì?',
      options: [
        { id: 'a', text: 'Đồ thị không được chứa bất kỳ chu trình có hướng nào (phải là một DAG — Directed Acyclic Graph)' },
        {
          id: 'b',
          text: 'Mọi đỉnh đều phải nối trực tiếp với đỉnh 0',
          wrongReason: 'DAG có thể gồm nhiều nhánh rời nhau miễn là không có vòng lặp có hướng.',
        },
      ],
      correct: 'a',
      explanation: 'Nếu A phụ thuộc B và B lại phụ thuộc ngược về A (chu trình), không thể xếp anh nào đứng trước anh nào!',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Trong thuật toán phát hiện chu trình có hướng, tại sao ta cần thêm mảng <code>onStack[]</code> thay vì chỉ dùng <code>marked[]</code> như đồ thị vô hướng?',
      options: [
        {
          id: 'a',
          text: 'Vì gặp một đỉnh marked[w] == true chưa chắc là chu trình (chỉ khi w còn đang nằm trên nhánh đệ quy hiện tại onStack[w] == true mới tạo thành vòng lặp có hướng!)',
        },
        {
          id: 'b',
          text: 'Vì đồ thị có hướng không dùng được mảng marked[]',
          wrongReason: 'Vẫn phải dùng marked[] để không duyệt lại các đỉnh đã khám phá xong.',
        },
      ],
      correct: 'a',
      explanation: 'Ví dụ hai đường 0→1→2 và 0→2 hội tụ ở 2 là DAG hợp lệ chứ KHÔNG phải chu trình! Nhờ `onStack[2] == false` khi xong nhánh đầu, nhánh sau biết không phải chu trình.',
    },
  ],
  questions: [
    {
      id: 'dg1',
      level: 'remember',
      type: 'single',
      prompt: 'Thứ tự Topo được tạo bằng cách lấy đảo ngược (Reverse) của thứ tự duyệt DFS nào?',
      options: [
        { id: 'a', text: 'Reverse DFS Postorder (đẩy đỉnh vào Stack khi vừa rời khỏi đệ quy DFS của nó)' },
        {
          id: 'b',
          text: 'DFS Preorder',
          wrongReason: 'Preorder thăm cha trước, nhưng nếu một đỉnh con lại có một cha khác chưa thăm ở nhánh khác, Preorder sẽ đặt sai thứ tự!',
        },
      ],
      correct: 'a',
      explanation: 'Mọi đỉnh v chỉ được đẩy vào Stack sau khi TOÀN BỘ đỉnh sau v đã nằm sâu trong Stack → đọc từ đỉnh Stack luôn xếp v trước mọi đích đi tới được từ v.',
    },
    {
      id: 'dg2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ ứng dụng thực tế tiêu biểu của Đồ thị có hướng (Digraph) và Topological Sort:',
      options: [
        { id: 'a', text: 'Xếp lịch học các môn đại học có môn tiên quyết' },
        { id: 'b', text: 'Trình biên dịch (Maven/Gradle/Make) biên dịch các file phụ thuộc lẫn nhau' },
        { id: 'c', text: 'Thuật toán PageRank và trình thu gom rác (Mark-and-Sweep GC)' },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'Cả 3 đều là ứng dụng cốt lõi được Sedgewick nhấn mạnh trong `42DirectedGraphs.pdf`!',
    },
    {
      id: 'dg3',
      level: 'understand',
      type: 'single',
      prompt: 'Thuật toán <strong>Kosaraju-Sharir</strong> dùng để tìm <strong>Thành phần liên thông mạnh (SCC)</strong> thực hiện đúng 2 bước nào trong thời gian <code>O(V + E)</code>?',
      options: [
        { id: 'a', text: 'Chạy DFS lấy Reverse Postorder trên đồ thị đảo ngược G^R, rồi chạy DFS trên G theo thứ tự vừa tìm được' },
        {
          id: 'b',
          text: 'Chạy Kruskal nối mọi cạnh ngược chiều',
          wrongReason: 'Kruskal tìm Cây khung nhỏ nhất trên đồ thị vô hướng có trọng số, không tìm SCC.',
        },
      ],
      correct: 'a',
      explanation: 'Kosaraju-Sharir ngắn gọn đến kinh ngạc: chỉ gồm 2 lượt DFS trên G^R và G!',
    },
    {
      id: 'dg4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo mặc định <code>0->1, 0->2, 1->3, 2->3, 2->4, 3->5, 4->5</code>. Kết quả thứ tự Topo (Reverse Postorder) cuối cùng gồm 6 đỉnh xếp từ trái sang phải là gì (ví dụ <code>0, 2, ...</code>)?',
      correct: ['0, 2, 4, 1, 3, 5', '0,2,4,1,3,5', '0 -> 2 -> 4 -> 1 -> 3 -> 5'],
      explanation: 'DFS đi 0→1→3→5 (đẩy 5,3,1), rồi 0→2→4 (5 đã thăm, đẩy 4,2), cuối cùng đẩy 0. Đảo ngược Stack [5,3,1,4,2,0] thành [0, 2, 4, 1, 3, 5].',
      demoReplay: {
        demoId: 'digraph-topo',
        input: '0->1, 0->2, 1->3, 2->3, 2->4, 3->5, 4->5',
        step: 20,
      },
    },
    {
      id: 'dg5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy preset <code>0->1, 1->2, 2->0, 2->3</code>. Khi đang thăm tới đỉnh <code>2</code> và kiểm tra cạnh <code>2 -> 0</code>, giá trị <code>hasCycle</code> chuyển thành <code>CÓ</code> vì đỉnh nào đang nằm trên Call Stack (<code>onStack</code>)?',
      correct: ['0'],
      explanation: 'Nhánh đệ quy đi từ 0 → 1 → 2 nên cả 0, 1, 2 đều đang onStack=true. Cạnh 2→0 đâm thẳng về 0 tạo thành chu trình!',
      demoReplay: {
        demoId: 'digraph-topo',
        input: '0->1, 1->2, 2->0, 2->3',
        step: 6,
      },
    },
    {
      id: 'dg6',
      level: 'apply',
      type: 'single',
      prompt: 'Độ phức tạp thời gian của Topological Sort và thuật toán tìm chu trình có hướng bằng DFS là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(V + E)' },
        {
          id: 'b',
          text: 'O(V · E)',
          wrongReason: 'Mỗi đỉnh thăm tối đa 1 lần và mỗi cạnh có hướng xét 1 lần → cộng V + E chứ không nhân.',
        },
      ],
      correct: 'a',
      explanation: 'Cả xây đồ thị, phát hiện chu trình và Topological Sort đều chạy tuyến tính O(V + E).',
    },
  ],
  exercises: [
    {
      id: 'ex-dg-1',
      difficulty: 'Dễ',
      title: 'Đảo ngược toàn bộ cạnh của Digraph (reverse)',
      prompt: 'Viết hàm tạo đồ thị đảo ngược <code>G^R</code> (mỗi cạnh <code>v -> w</code> thành <code>w -> v</code>) — bước 1 của thuật toán Kosaraju-Sharir.',
      starterJava: `import java.util.*;

public class DigraphReverse {
    public static List<List<Integer>> reverse(int V, List<List<Integer>> adj) {
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < V; i++) rev.add(new ArrayList<>());
        // TODO: Với mỗi cạnh v -> w trong adj, thêm cạnh w -> v vào rev
        return rev;
    }
}`,
      hints: [
        'Lặp `v` từ `0` đến `V - 1`.',
        'Với từng `int w : adj.get(v)`...',
        '...thêm `v` vào danh sách kề của `w`: `rev.get(w).add(v);`.',
      ],
      solutionJava: `import java.util.*;

public class DigraphReverse {
    public static List<List<Integer>> reverse(int V, List<List<Integer>> adj) {
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < V; i++) rev.add(new ArrayList<>());
        for (int v = 0; v < V; v++) {
            for (int w : adj.get(v)) {
                rev.get(w).add(v);
            }
        }
        return rev;
    }
}`,
      solutionExplanation: 'Mất đúng O(V + E) thời gian và bộ nhớ.',
    },
    {
      id: 'ex-dg-2',
      difficulty: 'Trung bình',
      title: 'Kiểm tra lịch học môn tiên quyết có hợp lệ không (Course Schedule)',
      prompt: 'Có <code>n</code> môn học <code>0..n-1</code> và danh sách điều kiện <code>[a, b]</code> (phải học <code>b</code> trước <code>a</code>). Trả về <code>true</code> nếu có thể hoàn thành tất cả các môn (tức đồ thị KHÔNG có chu trình).',
      starterJava: `import java.util.*;

public class CourseSchedule {
    public static boolean canFinish(int n, int[][] prerequisites) {
        // TODO: Dùng mảng state[n] (0: chưa thăm, 1: đang onStack, 2: đã xong)
        return true;
    }
}`,
      hints: [
        'Xây danh sách kề `adj` với cạnh có hướng `b -> a`.',
        'Dùng DFS kiểm tra chu trình với 3 trạng thái: `0` (chưa thăm), `1` (đang trên stack), `2` (hoàn tất an toàn).',
        'Nếu gặp đỉnh `w` có `state[w] == 1` thì trả về `false` (có chu trình)!',
      ],
      solutionJava: `import java.util.*;

public class CourseSchedule {
    public static boolean canFinish(int n, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] p : prerequisites) adj.get(p[1]).add(p[0]);

        int[] state = new int[n];
        for (int v = 0; v < n; v++) {
            if (state[v] == 0 && hasCycle(adj, v, state)) return false;
        }
        return true;
    }

    private static boolean hasCycle(List<List<Integer>> adj, int v, int[] state) {
        state[v] = 1;
        for (int w : adj.get(v)) {
            if (state[w] == 1) return true;
            if (state[w] == 0 && hasCycle(adj, w, state)) return true;
        }
        state[v] = 2;
        return false;
    }
}`,
      solutionExplanation: 'Bài toán phỏng vấn kinh điển — thực chất chính là thuật toán `DirectedCycle` / `Topological` của Sedgewick.',
    },
  ],
};
