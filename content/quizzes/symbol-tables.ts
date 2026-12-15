import { LessonQuizPack } from '../../src/components/quiz';

export const SYMBOL_TABLES_QUIZ: LessonQuizPack = {
  quizId: 'symbol-tables',
  lessonId: '3-1-symbol-tables',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Hai thao tác chính trên mọi <strong>Bảng ký hiệu (Symbol Table)</strong> là gì?',
      options: [
        { id: 'a', text: '<code>put(key, val)</code> (lưu/cập nhật) và <code>get(key)</code> (tra cứu giá trị theo khóa)' },
        {
          id: 'b',
          text: '<code>push()</code> và <code>pop()</code>',
          wrongReason: 'push/pop là thao tác của Stack, không dùng khóa.',
        },
      ],
      correct: 'a',
      explanation: 'Bảng ký hiệu giống một cuốn từ điển: đưa khóa vào để tra ra đúng giá trị tương ứng (không trùng khóa).',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Hàm <code>rank(key)</code> trong <code>BinarySearchST</code> trả về ý nghĩa gì ngay cả khi <code>key</code> KHÔNG có trong bảng?',
      options: [
        { id: 'a', text: 'Số lượng khóa trong bảng NHỎ HƠN <code>key</code> (cũng chính là chỉ số cần chèn nếu muốn giữ mảng tăng dần!)' },
        {
          id: 'b',
          text: 'Luôn trả về -1',
          wrongReason: 'BinarySearch trả -1, nhưng BinarySearchST.rank() trả về vị trí `lo` để hàm put() biết đúng chỗ chèn!',
        },
      ],
      correct: 'a',
      explanation: 'Khi vòng lặp `lo <= hi` kết thúc vì không thấy, biến `lo` chính xác bằng số khóa < key.',
    },
  ],
  questions: [
    {
      id: 'st1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp của <code>get(key)</code> và <code>put(key, val)</code> trong <code>BinarySearchST</code> lần lượt là bao nhiêu?',
      options: [
        { id: 'a', text: 'get: O(log N) • put: O(N) (vì phải dời các phần tử lớn hơn sang phải)' },
        {
          id: 'b',
          text: 'Cả get và put đều O(log N)',
          wrongReason: 'Do dùng mảng liền kề, chèn khóa mới ở giữa bắt buộc dời O(N) phần tử.',
        },
      ],
      correct: 'a',
      explanation: 'Chính điểm nghẽn O(N) của put() thúc đẩy ta học BST, Red-Black BST và Bảng băm ở 3 bài kế tiếp!',
    },
    {
      id: 'st2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ quy ước chuẩn của <code>Symbol Table</code> theo tài liệu Sedgewick:',
      options: [
        { id: 'a', text: 'Không cho phép <code>key == null</code>' },
        { id: 'b', text: 'Giá trị gắn với mỗi khóa là duy nhất: nếu <code>put(key, newVal)</code> khi <code>key</code> đã có thì ghi đè giá trị mới' },
        {
          id: 'c',
          text: 'Cho phép nhiều giá trị khác nhau cùng tồn tại dưới một khóa giống hệt nhau',
          wrongReason: 'Bảng ký hiệu ánh xạ 1 khóa → 1 giá trị tại một thời điểm (nếu cần nhiều giá trị, Value có thể là một List).',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Quy ước `val == null` thậm chí được dùng như hàm xóa (lazy delete) trong nhiều cài đặt cơ bản.',
    },
    {
      id: 'st3',
      level: 'understand',
      type: 'single',
      prompt: 'So với <code>SequentialSearchST</code> (danh sách liên kết không thứ tự), <code>BinarySearchST</code> thắng vượt trội ở điểm nào?',
      options: [
        { id: 'a', text: 'Hỗ trợ tra cứu get() trong O(log N) và có đầy đủ phép toán có thứ tự (min, max, floor, ceiling, range)' },
        {
          id: 'b',
          text: 'Chèn khóa mới nhanh hơn SequentialSearchST (chỉ O(1))',
          wrongReason: 'Thực ra SequentialSearchST chèn đầu nhanh O(1) nhưng get vẫn mất O(N); BinarySearchST get O(log N) nhưng put O(N).',
        },
      ],
      correct: 'a',
      explanation: 'Trong hầu hết ứng dụng thực tế, số lượt tìm kiếm nhiều hơn chèn rất nhiều, nên BinarySearchST nhanh hơn hẳn tìm tuần tự.',
    },
    {
      id: 'st4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo với <code>put 10=A, put 30=C, put 50=E, put 25=B, get 30</code>. Sau khi chèn xong cả 4 khóa, khóa <code>30</code> nằm ở chỉ số (index) mấy trong mảng <code>keys[]</code>?',
      correct: ['2'],
      explanation: 'Mảng keys[] luôn giữ tăng dần thành [10, 25, 30, 50], nên 30 nằm ở chỉ số 2.',
      demoReplay: {
        demoId: 'symbol-table',
        input: 'put 10=A, put 30=C, put 50=E, put 25=B, get 30',
        step: 11,
      },
    },
    {
      id: 'st5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Khi lệnh <code>put 25=B</code> chèn khóa <code>25</code> vào mảng đang chứa <code>[10, 30, 50]</code>, thuật toán phải dịch chuyển sang phải bao nhiêu phần tử?',
      correct: ['2'],
      explanation: 'Khóa 25 chèn vào chỉ số 1, nên hai khóa lớn hơn là 30 và 50 phải dời sang phải → 2 lần dời.',
      demoReplay: {
        demoId: 'symbol-table',
        input: 'put 10=A, put 30=C, put 50=E, put 25=B, get 30',
        step: 10,
      },
    },
    {
      id: 'st6',
      level: 'apply',
      type: 'single',
      prompt: 'Ứng dụng kinh điển đếm tần suất từ (<code>FrequencyCounter</code>) trong Sedgewick dùng Symbol Table để làm gì?',
      options: [
        { id: 'a', text: 'Lưu cặp (từ → số lần xuất hiện) rồi tìm từ xuất hiện nhiều nhất trong cả cuốn sách' },
        {
          id: 'b',
          text: 'Mã hóa văn bản thành nhị phân',
          wrongReason: 'Symbol Table lưu ánh xạ tra cứu Từ → Tần suất đếm.',
        },
      ],
      correct: 'a',
      explanation: 'Mỗi từ chỉ cần gọi `if (!st.contains(w)) st.put(w, 1); else st.put(w, st.get(w) + 1);`.',
    },
  ],
  exercises: [
    {
      id: 'ex-st-1',
      difficulty: 'Dễ',
      title: 'Đếm tần suất số nguyên bằng Map / Symbol Table',
      prompt: 'Cho mảng số nguyên <code>a</code>. Dùng <code>HashMap&lt;Integer, Integer&gt;</code> đếm số lần xuất hiện và trả về giá trị xuất hiện nhiều nhất.',
      starterJava: `import java.util.HashMap;
import java.util.Map;

public class MostFrequent {
    public static int mostFrequent(int[] a) {
        Map<Integer, Integer> freq = new HashMap<>();
        // TODO: Cập nhật freq.put(x, freq.getOrDefault(x, 0) + 1) rồi tìm max
        return a[0];
    }
}`,
      hints: [
        'Dùng `freq.put(x, freq.getOrDefault(x, 0) + 1)` cho từng phần tử `x` trong `a`.',
        'Duyệt `Map.Entry<Integer, Integer> e : freq.entrySet()`.',
        'Giữ biến `bestKey` và `bestCount` để chọn phần tử có `e.getValue() > bestCount`.',
      ],
      solutionJava: `import java.util.HashMap;
import java.util.Map;

public class MostFrequent {
    public static int mostFrequent(int[] a) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : a) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        int bestKey = a[0], bestCount = 0;
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            if (e.getValue() > bestCount) {
                bestCount = e.getValue();
                bestKey = e.getKey();
            }
        }
        return bestKey;
    }
}`,
      solutionExplanation: 'Mẫu FrequencyCounter kinh điển chạy trong O(N) trung bình.',
    },
    {
      id: 'ex-st-2',
      difficulty: 'Trung bình',
      title: 'Tìm khóa floor(key) trên BinarySearchST',
      prompt: 'Viết hàm <code>Integer floor(int[] keys, int key)</code> trả về khóa LỚN NHẤT trong mảng đã sắp xếp mà <code>&lt;= key</code> (hoặc <code>null</code> nếu mọi khóa đều <code>&gt; key</code>).',
      starterJava: `public class OrderedFloor {
    public static Integer floor(int[] keys, int key) {
        // TODO: Dùng Binary Search hoặc gọi rank(key) để lấy kết quả
        return null;
    }
}`,
      hints: [
        'Dùng Binary Search tìm chỉ số `i = rank(key)` (số phần tử < key).',
        'Nếu `i < keys.length && keys[i] == key`, đáp án chính là `keys[i]`.',
        'Nếu `i == 0` nghĩa là không có phần tử nào `<= key` → trả về `null`; ngược lại trả về `keys[i - 1]`.',
      ],
      solutionJava: `public class OrderedFloor {
    public static Integer floor(int[] keys, int key) {
        int lo = 0, hi = keys.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (key < keys[mid]) hi = mid - 1;
            else if (key > keys[mid]) lo = mid + 1;
            else return keys[mid];
        }
        if (lo == 0) return null;
        return keys[lo - 1];
    }
}`,
      solutionExplanation: 'Dùng tính chất của `lo` (chính là `rank`) sau vòng Binary Search để trả floor trong O(log N).',
    },
  ],
};
