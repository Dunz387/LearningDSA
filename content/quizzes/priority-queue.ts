import { LessonQuizPack } from '../../src/components/quiz';

export const PRIORITY_QUEUE_QUIZ: LessonQuizPack = {
  quizId: 'priority-queue',
  lessonId: '2-3-priority-queue',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Trong <strong>Binary Heap</strong> lưu trên mảng 1-indexed <code>pq[1..N]</code>, hai con của nút tại chỉ số <code>k = 5</code> nằm ở đâu?',
      options: [
        { id: 'a', text: '<code>pq[10]</code> và <code>pq[11]</code> (tức 2k và 2k + 1)' },
        {
          id: 'b',
          text: '<code>pq[6]</code> và <code>pq[7]</code>',
          wrongReason: 'Phải nhân đôi chỉ số theo từng tầng cây nhị phân, không phải +1.',
        },
      ],
      correct: 'a',
      explanation: 'Ánh xạ tầng cây nhị phân hoàn chỉnh: cha ở k/2, con ở 2k và 2k + 1.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Khi gọi <code>sink(k)</code> để sửa nút cha đang bị nhỏ hơn con, tại sao phải chọn đổi chỗ với <strong>con LỚN HƠN</strong> trong hai con?',
      options: [
        {
          id: 'a',
          text: 'Để sau khi đẩy lên làm cha mới, nút đó vẫn ≥ cả nút con còn lại — bảo toàn tính chất Max-Heap',
        },
        {
          id: 'b',
          text: 'Để mảng phụ nhỏ hơn',
          wrongReason: 'Heap chạy tại chỗ không cần mảng phụ; chọn con lớn hơn là để giữ bất biến cha ≥ con.',
        },
      ],
      correct: 'a',
      explanation: 'Nếu bạn đổi với con nhỏ hơn, con lớn hơn vẫn nằm dưới mà lại lớn hơn cha mới → vi phạm ngay Max-Heap!',
    },
  ],
  questions: [
    {
      id: 'pq1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian của thao tác <code>insert()</code> và <code>delMax()</code> trên Binary Heap cỡ N là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(log N) cho cả hai (chiều cao cây nhị phân hoàn chỉnh là ⌊log₂ N⌋)' },
        {
          id: 'b',
          text: 'O(1) cho cả hai',
          wrongReason: 'Cần tối đa log₂ N lần swim/sink dọc theo chiều cao cây (chỉ `max()` đọc gốc không xóa mới là O(1)).',
        },
        {
          id: 'c',
          text: 'O(N)',
          wrongReason: 'O(N) là nhược điểm của mảng không thứ tự hoặc mảng sắp xếp, không phải Binary Heap.',
        },
      ],
      correct: 'a',
      explanation: 'Binary Heap dung hòa hoàn hảo giữa chèn và lấy cực đại đều trong O(log N).',
    },
    {
      id: 'pq2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ tính chất ĐÚNG của thuật toán <strong>Heapsort</strong>:',
      options: [
        { id: 'a', text: 'Đảm bảo thời gian O(N log N) trong mọi trường hợp (tốt nhất, trung bình, xấu nhất)' },
        { id: 'b', text: 'Sắp xếp tại chỗ (in-place): chỉ tốn O(1) bộ nhớ phụ' },
        {
          id: 'c',
          text: 'Là thuật toán sắp xếp ổn định (stable)',
          wrongReason: 'Các phép hoán đổi xa (swim/sink) làm Heapsort KHÔNG ổn định.',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Heapsort là thuật toán duy nhất vừa đảm bảo O(N log N) xấu nhất vừa in-place O(1), chỉ tiếc không ổn định và kém thân thiện cache CPU hơn Quicksort.',
    },
    {
      id: 'pq3',
      level: 'understand',
      type: 'single',
      prompt: 'Pha 1 của Heapsort dựng Max-Heap từ mảng có sẵn bằng cách chạy <code>sink(k)</code> từ <code>k = N/2</code> về <code>1</code> tốn tổng thời gian bao nhiêu?',
      options: [
        { id: 'a', text: 'O(N) — tuyến tính (ít hơn O(N log N) rất nhiều!)' },
        {
          id: 'b',
          text: 'O(N²)',
          wrongReason: 'Phần lớn các nút nằm ở tầng dưới chỉ chìm tối đa 1-2 bước nên tổng công việc hội tụ về ≤ 2N = O(N).',
        },
      ],
      correct: 'a',
      explanation: 'Dựng heap theo bottom-up sink chỉ tốn ≤ 2N phép so sánh và ≤ N phép đổi chỗ.',
    },
    {
      id: 'pq4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo với chuỗi <code>40, 20, 75, 50, 90, delMax, 85</code>. Trước khi gọi <code>delMax</code> (ngay sau khi chèn xong 5 số đầu tiên), giá trị ở gốc <code>pq[1]</code> là bao nhiêu?',
      correct: ['90'],
      explanation: '90 lớn nhất sau khi chèn đã swim lên tận gốc pq[1].',
      demoReplay: {
        demoId: 'binary-heap',
        input: '40, 20, 75, 50, 90, delMax, 85',
        step: 10,
      },
    },
    {
      id: 'pq5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Ngay sau khi lệnh <code>delMax</code> lấy <code>90</code> ra và <code>sink(1)</code> chạy xong, giá trị mới đứng ở gốc <code>pq[1]</code> là bao nhiêu?',
      correct: ['75'],
      explanation: 'Sau khi 90 rời đi, 50 lên tạm gốc rồi chìm xuống đổi chỗ với con lớn hơn là 75 → pq[1] = 75.',
      demoReplay: {
        demoId: 'binary-heap',
        input: '40, 20, 75, 50, 90, delMax, 85',
        step: 14,
      },
    },
    {
      id: 'pq6',
      level: 'apply',
      type: 'single',
      prompt: 'Bạn có luồng 1 tỷ giao dịch ngân hàng và chỉ muốn giữ lại <strong>Top 100 giao dịch lớn nhất</strong> với ít RAM nhất. Dùng cấu trúc nào?',
      options: [
        { id: 'a', text: 'Min-Heap kích thước 101: hễ size > 100 thì gọi delMin() bỏ phần tử nhỏ nhất!' },
        {
          id: 'b',
          text: 'Max-Heap chứa toàn bộ 1 tỷ giao dịch',
          wrongReason: 'Lưu 1 tỷ phần tử sẽ tràn RAM ngay lập tức; giữ Min-Heap cỡ 100 mới dùng đúng O(M) RAM!',
        },
      ],
      correct: 'a',
      explanation: 'Mẹo kinh điển của Sedgewick: tìm Top M LỚN NHẤT thì dùng Min-Heap cỡ M (loại kẻ yếu nhất ở đỉnh!).',
    },
  ],
  exercises: [
    {
      id: 'ex-pq-1',
      difficulty: 'Dễ',
      title: 'Lấy k phần tử lớn nhất từ mảng dùng Java PriorityQueue',
      prompt: 'Dùng lớp <code>java.util.PriorityQueue</code> (mặc định là Min-Heap trong Java) để trả về mảng chứa <code>k</code> phần tử lớn nhất trong <code>O(N log k)</code>.',
      starterJava: `import java.util.PriorityQueue;

public class TopKLargest {
    public static int[] topK(int[] a, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        // TODO: Thêm x vào minHeap; nếu minHeap.size() > k thì minHeap.poll()
        int[] res = new int[k];
        return res;
    }
}`,
      hints: [
        'Mặc định `new PriorityQueue<>()` ở Java giữ phần tử NHỎ nhất ở đỉnh.',
        'Duyệt `for (int x : a)`: gọi `minHeap.add(x);`, sau đó `if (minHeap.size() > k) minHeap.poll();`.',
        'Khi hết mảng, rút dần từ `minHeap.poll()` ra mảng kết quả.',
      ],
      solutionJava: `import java.util.PriorityQueue;

public class TopKLargest {
    public static int[] topK(int[] a, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : a) {
            minHeap.add(x);
            if (minHeap.size() > k) {
                minHeap.poll();
            }
        }
        int[] res = new int[minHeap.size()];
        for (int i = 0; i < res.length; i++) {
            res[i] = minHeap.poll();
        }
        return res;
    }
}`,
      solutionExplanation: 'Luôn giữ kích thước heap ≤ k giúp giải quyết cả luồng dữ liệu khổng lồ với bộ nhớ O(k) và thời gian O(N log k).',
    },
    {
      id: 'ex-pq-2',
      difficulty: 'Trung bình',
      title: 'Kiểm tra mảng 1-indexed có thỏa mãn tính chất Max-Heap không',
      prompt: 'Cho mảng <code>pq</code> kích thước <code>n + 1</code> (phần tử hợp lệ ở chỉ số <code>1..n</code>). Viết hàm kiểm tra xem mọi nút cha đều <code>>=</code> các con của nó hay không.',
      starterJava: `public class VerifyHeap {
    public static boolean isMaxHeap(int[] pq, int n) {
        // TODO: Chỉ cần kiểm tra các nút cha k từ 1 tới n / 2
        return true;
    }
}`,
      hints: [
        'Các nút lá (từ `n/2 + 1` trở đi) không có con nên tự động thỏa.',
        'Với mỗi `k` từ `1` đến `n / 2`, kiểm tra con trái `2 * k <= n && pq[k] < pq[2 * k]`.',
        'Kiểm tra tương tự con phải `2 * k + 1 <= n && pq[k] < pq[2 * k + 1]`.',
      ],
      solutionJava: `public class VerifyHeap {
    public static boolean isMaxHeap(int[] pq, int n) {
        for (int k = 1; k <= n / 2; k++) {
            if (2 * k <= n && pq[k] < pq[2 * k]) return false;
            if (2 * k + 1 <= n && pq[k] < pq[2 * k + 1]) return false;
        }
        return true;
    }
}`,
      solutionExplanation: 'Kiểm tra trực tiếp bất biến Heap tại mọi nút trong chỉ tốn đúng O(N).',
    },
  ],
};
