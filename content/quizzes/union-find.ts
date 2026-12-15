import { LessonQuizPack } from '../../src/components/quiz';

export const UNION_FIND_QUIZ: LessonQuizPack = {
  quizId: 'union-find',
  lessonId: '1-2-union-find',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt:
        'Vì sao <strong>Quick-Find</strong> (lưu cùng một <code>id[i]</code> cho mỗi nhóm) không dùng được cho bài toán có hàng triệu đỉnh và hàng triệu lệnh nối?',
      options: [
        {
          id: 'a',
          text: 'Vì mỗi lệnh union() phải quét cả mảng N phần tử nên tổng chi phí là O(N²)',
        },
        {
          id: 'b',
          text: 'Vì Quick-Find trả sai kết quả connected()',
          wrongReason: 'Quick-Find luôn trả đúng kết quả, vấn đề nằm ở tốc độ O(N) cho mỗi phép union.',
        },
      ],
      correct: 'a',
      explanation: 'Với 10^6 lệnh union trên 10^6 phần tử, Quick-Find tốn 10^12 bước (mất hàng giờ đồng hồ!).',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Trong <strong>Weighted Quick-Union</strong>, khi nối hai cây khác gốc <code>rootP</code> và <code>rootQ</code>, quy tắc gắn gốc nào là đúng?',
      options: [
        {
          id: 'a',
          text: 'Luôn gắn gốc của cây có kích thước (sz) NHỎ hơn làm con của gốc cây LỚN hơn',
        },
        {
          id: 'b',
          text: 'Luôn gắn rootP vào rootQ bất chấp kích thước',
          wrongReason: 'Gắn tùy tiện sẽ làm cây bị lệch dài tới N tầng giống Quick-Union thường.',
        },
      ],
      correct: 'a',
      explanation: 'Khi gắn cây nhỏ vào cây lớn, độ sâu của cây nhỏ chỉ tăng 1 khi tổng kích thước ít nhất tăng gấp đôi → chiều cao tối đa ≤ log₂ N!',
    },
  ],
  questions: [
    {
      id: 'uf1',
      level: 'remember',
      type: 'single',
      prompt: 'Trong biểu diễn rừng cây bằng mảng <code>parent[]</code>, dấu hiệu nhận biết nút <code>r</code> đang là <strong>gốc (root)</strong> của nhóm là gì?',
      options: [
        {
          id: 'a',
          text: '<code>parent[r] == r</code>',
        },
        {
          id: 'b',
          text: '<code>parent[r] == -1</code>',
          wrongReason: 'Trong code chuẩn Sedgewick `WeightedQuickUnionUF`, mỗi gốc tự trỏ về chính nó `parent[i] = i`.',
        },
      ],
      correct: 'a',
      explanation: 'Khởi tạo ban đầu `parent[i] = i`, nghĩa là mọi nút đều tự làm gốc của cây cỡ 1.',
    },
    {
      id: 'uf2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ sâu tối đa của bất kỳ nút nào trong <strong>Weighted Quick-Union</strong> (chưa cần nén đường đi) với N phần tử là bao nhiêu?',
      options: [
        {
          id: 'a',
          text: 'Tối đa <code>⌊log₂ N⌋</code>',
        },
        {
          id: 'b',
          text: 'Tối đa <code>N</code>',
          wrongReason: 'Chiều cao N chỉ xảy ra ở Quick-Union thường khi không xét trọng số sz[].',
        },
      ],
      correct: 'a',
      explanation: 'Vì kích thước cây chứa nút x ít nhất nhân đôi mỗi khi độ sâu của x tăng 1, nên từ 1 nhân đôi tối đa log₂ N lần là chạm N.',
    },
    {
      id: 'uf3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ lợi ích của việc kết hợp <strong>Weighted Quick-Union + Path Compression</strong>:',
      options: [
        {
          id: 'a',
          text: 'Mỗi lần find() sẽ làm phẳng cây bằng cách cho nút con trỏ thẳng lên nút ông/gốc',
        },
        {
          id: 'b',
          text: 'Chi phí khấu hao mỗi thao tác gần như hằng số <code>O(α(N))</code> (≤ 5 bước ngay cả với N = 10^9)',
        },
        {
          id: 'c',
          text: 'Cho phép xóa cạnh vừa nối trong O(1)',
          wrongReason: 'Union-Find chuẩn chỉ hỗ trợ thêm nối (union) và hỏi thông (connected), không hỗ trợ tách/xóa cạnh dễ dàng.',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Đây là một trong những cấu trúc nhanh nhất khoa học máy tính: M thao tác mất gần như tuyến tính ~ O(N + M α(N)).',
    },
    {
      id: 'uf4',
      level: 'understand',
      type: 'single',
      prompt: 'Bài toán <strong>Percolation (Sự thẩm thấu)</strong> trong tài liệu Sedgewick dùng Union-Find để làm gì?',
      options: [
        {
          id: 'a',
          text: 'Kiểm tra xem chất lỏng hoặc dòng điện có chảy thông từ cạnh trên xuống cạnh dưới của lưới ô vuông không',
        },
        {
          id: 'b',
          text: 'Sắp xếp một mảng các số thực',
          wrongReason: 'Union-Find giải bài toán liên thông, không dùng để sắp xếp.',
        },
      ],
      correct: 'a',
      explanation: 'Bằng cách gắn thêm 2 nút ảo (virtual top và virtual bottom), kiểm tra thẩm thấu chỉ mất đúng 1 lệnh `connected(top, bottom)`.',
    },
    {
      id: 'uf5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo mặc định <code>n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)</code>. Sau khi gộp xong hết các cạnh, cả đồ thị còn lại bao nhiêu thành phần liên thông (<code>count</code>)?',
      correct: ['1'],
      explanation: 'Ban đầu có 8 thành phần; qua 7 lần union hợp nhất các cặp chưa nối ({4,3,7}, {6,5,0}, {2,1} rồi nối chung) nên còn đúng 1 thành phần duy nhất.',
      demoReplay: {
        demoId: 'union-find',
        input: 'n=8 | 4-3, 3-7, 6-5, 2-1, 5-0, 7-2, 6-1, c(0,7)',
        step: 15,
      },
    },
    {
      id: 'uf6',
      level: 'apply',
      type: 'fill',
      prompt:
        'Với cấu hình <code>n=6 | 0-1, 2-3, 0-2</code>: khi chạy <code>0-1</code> thì 0 làm gốc (sz[0]=2); khi chạy <code>2-3</code> thì 2 làm gốc (sz[2]=2). Hỏi sau lệnh <code>0-2</code>, kích thước của cây gốc <code>0</code> (<code>sz[0]</code>) bằng bao nhiêu?',
      correct: ['4'],
      explanation: 'Hai cây cỡ 2 gộp lại thành cây cỡ 4 tại gốc 0 (`sz[0] = 4`).',
      demoReplay: {
        demoId: 'union-find',
        input: 'n=6 | 0-1, 2-3, 0-2, 4-5, 1-4, c(3,5)',
        step: 6,
      },
    },
  ],
  exercises: [
    {
      id: 'ex-uf-1',
      difficulty: 'Dễ',
      title: 'Đếm số cụm bạn bè (Friend Circles)',
      prompt: 'Cho ma trận kề <code>isFriend[n][n]</code> (<code>1</code> là bạn, <code>0</code> không phải bạn). Dùng <code>WeightedQuickUnionUF</code> để trả về tổng số nhóm bạn tách rời.',
      starterJava: `public class FriendCircles {
    public static int countCircles(int[][] isFriend) {
        int n = isFriend.length;
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);
        // TODO: Duyệt nửa trên ma trận (i < j), nếu isFriend[i][j] == 1 thì uf.union(i, j)
        return n;
    }
}`,
      hints: [
        'Khởi tạo `WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);`.',
        'Dùng 2 vòng lặp `for (int i = 0; i < n; i++)` và `for (int j = i + 1; j < n; j++)`.',
        'Mỗi khi `isFriend[i][j] == 1`, gọi `uf.union(i, j);`. Cuối cùng trả về `uf.count()`.',
      ],
      solutionJava: `public class FriendCircles {
    public static int countCircles(int[][] isFriend) {
        int n = isFriend.length;
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (isFriend[i][j] == 1) {
                    uf.union(i, j);
                }
            }
        }
        return uf.count();
    }
}`,
      solutionExplanation: 'Mỗi cặp bạn hợp nhất 2 nhóm; số thành phần còn lại chính là số cụm bạn bè.',
    },
    {
      id: 'ex-uf-2',
      difficulty: 'Trung bình',
      title: 'Tìm cạnh dư thừa tạo thành chu trình (Redundant Connection)',
      prompt: 'Cho danh sách các cạnh nối các đỉnh <code>0..n-1</code>. Hãy tìm cạnh ĐẦU TIÊN nếu thêm vào sẽ tạo ra chu trình (tức hai đầu mút vốn đã thông nhau từ trước).',
      starterJava: `public class CycleEdge {
    public static int[] findCycleEdge(int n, int[][] edges) {
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);
        // TODO: Với mỗi cạnh [u, v], kiểm tra connected(u, v) trước khi union(u, v)
        return new int[0];
    }
}`,
      hints: [
        'Duyệt từng cạnh `int[] e : edges` với `u = e[0]`, `v = e[1]`.',
        'Nếu `uf.connected(u, v)` đã là `true`, thêm cạnh `u-v` chắc chắn tạo chu trình → trả về ngay `e`!',
        'Ngược lại gọi `uf.union(u, v)`.',
      ],
      solutionJava: `public class CycleEdge {
    public static int[] findCycleEdge(int n, int[][] edges) {
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(n);
        for (int[] e : edges) {
            if (uf.connected(e[0], e[1])) {
                return e;
            }
            uf.union(e[0], e[1]);
        }
        return new int[0];
    }
}`,
      solutionExplanation: 'Đây cũng chính là cốt lõi phát hiện chu trình của thuật toán Kruskal tìm Cây khung nhỏ nhất (Chương 4)!',
    },
  ],
};
