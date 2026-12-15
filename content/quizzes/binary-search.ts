import { LessonQuizPack } from '../../src/components/quiz';

export const BINARY_SEARCH_QUIZ: LessonQuizPack = {
  quizId: 'binary-search',
  lessonId: '1-3-binary-search',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Điều kiện TIÊN QUYẾT bắt buộc để chạy được <strong>Tìm kiếm nhị phân (Binary Search)</strong> trên một mảng là gì?',
      options: [
        {
          id: 'a',
          text: 'Mảng phải được sắp xếp sẵn theo thứ tự (tăng dần hoặc giảm dần)',
        },
        {
          id: 'b',
          text: 'Mảng không được chứa số âm',
          wrongReason: 'Binary Search làm việc bình thường với số âm miễn mảng đã sắp xếp.',
        },
      ],
      correct: 'a',
      explanation: 'Nếu mảng chưa sắp xếp, việc so sánh với a[mid] không thể biết key nằm ở nửa trái hay nửa phải.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Vì sao trong Java nên viết <code>int mid = lo + (hi - lo) / 2;</code> thay vì <code>(lo + hi) / 2</code>?',
      options: [
        {
          id: 'a',
          text: 'Để tránh lỗi tràn số nguyên (integer overflow) nếu lo + hi vượt quá 2^31 - 1',
        },
        {
          id: 'b',
          text: 'Vì (lo + hi) / 2 tính ra kết quả sai với số lẻ',
          wrongReason: 'Hai công thức cho cùng kết quả khi không bị tràn số; điểm khác duy nhất là an toàn tràn số.',
        },
      ],
      correct: 'a',
      explanation: 'Đây là lỗi kinh điển từng tồn tại nhiều năm trong thư viện chuẩn JDK trước khi được Joshua Bloch chỉ ra.',
    },
  ],
  questions: [
    {
      id: 'bs1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian trường hợp xấu nhất của Binary Search trên mảng cỡ N là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(log N)' },
        {
          id: 'b',
          text: 'O(N)',
          wrongReason: 'O(N) là của Tìm kiếm tuyến tính (Linear Search).',
        },
        {
          id: 'c',
          text: 'O(1)',
          wrongReason: 'O(1) chỉ xảy ra ở trường hợp tốt nhất (gặp ngay phần tử giữa ở bước đầu).',
        },
      ],
      correct: 'a',
      explanation: 'Mỗi bước giảm một nửa không gian tìm kiếm → tối đa ⌊log₂ N⌋ + 1 lần so sánh.',
    },
    {
      id: 'bs2',
      level: 'understand',
      type: 'single',
      prompt: 'Tại sao điều kiện dừng của vòng lặp phải là <code>while (lo <= hi)</code> chứ không phải <code>lo < hi</code>?',
      options: [
        {
          id: 'a',
          text: 'Vì khi đoạn thu hẹp còn đúng 1 phần tử (lo == hi), ta vẫn cần kiểm tra nốt phần tử đó trước khi kết luận -1',
        },
        {
          id: 'b',
          text: 'Để chạy thêm một vòng kiểm tra lặp lại vị trí cuối',
          wrongReason: 'Nếu viết lo < hi thì trường hợp mảng 1 phần tử sẽ không kiểm tra gì cả!',
        },
      ],
      correct: 'a',
      explanation: 'Khi lo == hi, không gian tìm kiếm [lo..hi] vẫn còn 1 phần tử chưa được đối chiếu.',
    },
    {
      id: 'bs3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ nhận định ĐÚNG về Binary Search:',
      options: [
        { id: 'a', text: 'Dùng được ngay cho mảng đã sắp xếp, chỉ tốn O(1) bộ nhớ phụ khi viết bằng vòng lặp' },
        { id: 'b', text: 'Không dùng trực tiếp cho Danh sách liên kết (Linked List) trong O(log N) vì không nhảy tới a[mid] trong O(1) được' },
        {
          id: 'c',
          text: 'Nếu mảng đã sắp xếp chỉ tìm 1 lần rồi bỏ, tốt hơn là luôn dùng Linear Search',
          wrongReason: 'Nếu mảng ĐÃ sắp xếp sẵn thì Binary Search O(log N) vẫn nhanh hơn Linear Search O(N) rất nhiều ngay cả khi tìm 1 lần; chỉ khi mảng CHƯA sắp xếp và chỉ tìm 1 lần thì mới không cần sort trước.',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Binary Search yêu cầu cấu trúc hỗ trợ truy cập ngẫu nhiên O(1) (mảng) và đã có thứ tự.',
    },
    {
      id: 'bs4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo Binary Search trên <code>[2, 5, 8, 12, 16, 23, 38, 56, 72]</code> tìm <code>key = 23</code>. Thuật toán dừng lại khi tìm thấy ở chỉ số <code>mid</code> bằng bao nhiêu?',
      correct: ['5'],
      explanation: 'Bước 1: mid=4 (16 < 23 → lo=5); Bước 2: mid=6 (38 > 23 → hi=5); Bước 3: mid=5 (23 == 23) → trả về 5.',
      demoReplay: {
        demoId: 'binary-search',
        input: '2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23',
        step: 6,
      },
    },
    {
      id: 'bs5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Vẫn mảng <code>[2, 5, 8, 12, 16, 23, 38, 56, 72]</code> với <code>key = 23</code>, hàm thực hiện tổng cộng bao nhiêu lần so sánh (tính các giá trị <code>mid</code>)?',
      correct: ['3'],
      explanation: 'Chỉ cần đúng 3 lần kiểm tra tại mid = 4, mid = 6, và mid = 5.',
      demoReplay: {
        demoId: 'binary-search',
        input: '2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23',
        step: 6,
      },
    },
    {
      id: 'bs6',
      level: 'apply',
      type: 'single',
      prompt: 'Một danh bạ điện thoại đã sắp xếp có <code>1.000.000</code> tên. Tìm kiếm nhị phân tốn tối đa khoảng bao nhiêu bước so sánh?',
      options: [
        { id: 'a', text: 'Khoảng 20 bước (vì 2^20 = 1.048.576)' },
        {
          id: 'b',
          text: 'Khoảng 500.000 bước',
          wrongReason: '500.000 là trung bình của tìm kiếm tuyến tính, không phải nhị phân.',
        },
      ],
      correct: 'a',
      explanation: 'Sức mạnh của hàm logarit: 1 triệu phần tử chỉ cần 20 lần chia đôi!',
    },
  ],
  exercises: [
    {
      id: 'ex-bs-1',
      difficulty: 'Dễ',
      title: 'Tìm vị trí đầu tiên của phần tử trùng lặp (Lower Bound)',
      prompt: 'Cho mảng đã sắp xếp có thể chứa các số giống nhau (ví dụ <code>[1, 2, 2, 2, 5]</code>). Viết hàm <code>firstIndex(int[] a, int key)</code> trả về chỉ số ĐẦU TIÊN xuất hiện <code>key</code> (hoặc <code>-1</code>).',
      starterJava: `public class FirstOccurrence {
    public static int firstIndex(int[] a, int key) {
        int lo = 0, hi = a.length - 1, ans = -1;
        // TODO: Khi a[mid] == key, lưu ans = mid rồi vẫn tiếp tục tìm bên trái (hi = mid - 1)
        return ans;
    }
}`,
      hints: [
        'Tạo biến `int ans = -1;` để lưu kết quả tốt nhất đã gặp.',
        'Nếu `a[mid] == key`, gán `ans = mid;` nhưng ĐỪNG return vội — đặt `hi = mid - 1` xem còn bản sao nào đứng trước không.',
        'Các nhánh `key < a[mid]` và `key > a[mid]` giữ nguyên như Binary Search chuẩn.',
      ],
      solutionJava: `public class FirstOccurrence {
    public static int firstIndex(int[] a, int key) {
        int lo = 0, hi = a.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (key == a[mid]) {
                ans = mid;
                hi = mid - 1;
            } else if (key < a[mid]) {
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }
}`,
      solutionExplanation: 'Thu hẹp tiếp về nửa trái mỗi khi bắt gặp key giữ độ phức tạp vẫn chuẩn O(log N).',
    },
    {
      id: 'ex-bs-2',
      difficulty: 'Trung bình',
      title: 'Tính phần nguyên căn bậc hai bằng Binary Search',
      prompt: 'Không dùng <code>Math.sqrt</code>, viết hàm <code>int mySqrt(int x)</code> trả về phần nguyên căn bậc hai của số nguyên không âm <code>x</code> trong <code>O(log x)</code>.',
      starterJava: `public class IntSqrt {
    public static int mySqrt(int x) {
        if (x < 2) return x;
        int lo = 1, hi = x / 2, ans = 1;
        // TODO: Dùng (long) mid * mid <= x để tránh tràn số
        return ans;
    }
}`,
      hints: [
        'Không gian tìm kiếm đáp án là `[1..x/2]` (với `x >= 2`).',
        'Ép kiểu `(long) mid * mid` trước khi so sánh với `x`.',
        'Nếu `sq <= x`, lưu `ans = mid` và thử tăng `lo = mid + 1`; ngược lại giảm `hi = mid - 1`.',
      ],
      solutionJava: `public class IntSqrt {
    public static int mySqrt(int x) {
        if (x < 2) return x;
        int lo = 1, hi = x / 2, ans = 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            long sq = (long) mid * mid;
            if (sq == x) return mid;
            if (sq < x) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
      solutionExplanation: 'Ví dụ kinh điển của Binary Search trên không gian đáp án (Binary Search on Answer).',
    },
  ],
};
