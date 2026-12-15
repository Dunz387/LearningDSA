import { LessonQuizPack } from '../../src/components/quiz';

export const INTRO_DSA_QUIZ: LessonQuizPack = {
  quizId: 'intro-dsa',
  lessonId: '0-1-intro-dsa',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Yêu cầu nào sau đây là BẮT BUỘC đối với một <strong>thuật toán (Algorithm)</strong>?',
      options: [
        {
          id: 'a',
          text: 'Phải có hữu hạn bước rõ ràng, không mơ hồ và chắc chắn dừng lại để cho kết quả',
        },
        {
          id: 'b',
          text: 'Phải chạy được trong thời gian O(1)',
          wrongReason: 'Rất nhiều thuật toán quan trọng tốn O(log N), O(N) hoặc O(N log N).',
        },
      ],
      correct: 'a',
      explanation: 'Một thuật toán đúng phải hữu hạn, xác định (deterministic ở mỗi bước) và cho đầu ra đúng với mọi đầu vào hợp lệ.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt:
        'Trên mảng <code>[14, 7, 23, 5, 19, 31]</code>, hàm <code>LinearSearch.indexOf</code> phải kiểm tra tối đa bao nhiêu phần tử nếu tìm số <code>99</code> (không có trong mảng)?',
      options: [
        {
          id: 'a',
          text: '1 lần kiểm tra',
          wrongReason: 'Chỉ xem 1 ô không thể chắc số 99 không nằm ở các ô còn lại khi mảng chưa sắp xếp.',
        },
        {
          id: 'b',
          text: 'Tất cả 6 phần tử rồi trả về -1',
        },
      ],
      correct: 'b',
      explanation: 'Khi dữ liệu chưa có trật tự đặc biệt, tìm kiếm tuyến tính phải đi hết N phần tử trước khi kết luận -1.',
    },
  ],
  questions: [
    {
      id: 'in1',
      level: 'remember',
      type: 'single',
      prompt: 'Cấu trúc dữ liệu (Data Structure) là gì?',
      options: [
        {
          id: 'a',
          text: 'Cách tổ chức, sắp đặt dữ liệu trong bộ nhớ giúp thao tác truy xuất, chèn, xóa hiệu quả',
        },
        {
          id: 'b',
          text: 'Ngôn ngữ lập trình như Java hay Python',
          wrongReason: 'Java/Python là ngôn ngữ lập trình dùng để cài đặt cấu trúc dữ liệu.',
        },
        {
          id: 'c',
          text: 'Một tệp văn bản lưu mã nguồn chương trình',
          wrongReason: 'Mã nguồn chỉ là nơi diễn đạt cấu trúc dữ liệu bằng cú pháp.',
        },
      ],
      correct: 'a',
      explanation: 'Như Niklaus Wirth đúc kết: "Thuật toán + Cấu trúc dữ liệu = Chương trình". Chọn đúng cách lưu trữ sẽ quyết định tốc độ xử lý.',
    },
    {
      id: 'in2',
      level: 'remember',
      type: 'single',
      prompt: 'Hai tiêu chí quan trọng nhất dùng để đo lường hiệu quả của một thuật toán là gì?',
      options: [
        {
          id: 'a',
          text: 'Độ phức tạp thời gian (Time) và Độ phức tạp không gian/bộ nhớ (Space)',
        },
        {
          id: 'b',
          text: 'Số dòng code và tên biến dài hay ngắn',
          wrongReason: 'Code ngắn chưa chắc chạy nhanh (ví dụ đệ quy Fibonacci ngây thơ chỉ 4 dòng nhưng chạy O(2^N)).',
        },
        {
          id: 'c',
          text: 'Dung lượng file .java trên ổ cứng',
          wrongReason: 'Kích thước file nguồn không phản ánh mức độ tốn RAM hay CPU khi chạy với N lớn.',
        },
      ],
      correct: 'a',
      explanation: 'Ta luôn cân đối giữa thời gian xử lý (Time Complexity) và bộ nhớ phụ cần cấp phát (Space Complexity).',
    },
    {
      id: 'in3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ những trường hợp mà bài toán vẫn đúng nhưng thuật toán KÉM hiệu quả có thể làm chương trình treo:',
      options: [
        {
          id: 'a',
          text: 'Tìm kiếm tuyến tính O(N) lặp đi lặp lại hàng triệu lần trên danh sách chưa sắp xếp',
        },
        {
          id: 'b',
          text: 'Thuật toán O(N²) chạy với N = 1.000.000 phần tử (tốn ~10^12 bước)',
        },
        {
          id: 'c',
          text: 'Thuật toán O(log N) chạy với N = 1.000.000 phần tử',
          wrongReason: 'log2(1.000.000) chỉ khoảng 20 bước — chạy tức thì!',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Với N lớn, thuật toán bậc cao O(N²) hay quét tuần tự lặp lại sẽ tạo nút thắt cổ chai nghiêm trọng.',
    },
    {
      id: 'in4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy tìm kiếm tuyến tính trên mảng <code>[14, 7, 23, 5, 19, 31]</code> với <code>target = 23</code>. Hàm trả về chỉ số mấy?',
      correct: ['2'],
      explanation: 'Kiểm tra a[0]=14, a[1]=7, a[2]=23 khớp target → trả về chỉ số 2.',
      demoReplay: {
        demoId: 'linear-search',
        input: '14, 7, 23, 5, 19, 31 | target=23',
        step: 4,
      },
    },
    {
      id: 'in5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Vẫn mảng <code>[14, 7, 23, 5, 19, 31]</code>, nếu tìm <code>target = 19</code> thì thuật toán cần bao nhiêu phép so sánh?',
      correct: ['5'],
      explanation: 'Kiểm tra lần lượt chỉ số 0, 1, 2, 3, 4 mới gặp 19 → tổng 5 phép so sánh.',
      demoReplay: {
        demoId: 'linear-search',
        input: '14, 7, 23, 5, 19, 31 | target=19',
        step: 6,
      },
    },
    {
      id: 'in6',
      level: 'understand',
      type: 'single',
      prompt: 'Tại sao bài học đầu tiên luôn khuyên phân tích thuật toán trên giấy trước khi code?',
      options: [
        {
          id: 'a',
          text: 'Để kiểm chứng hướng đi, phát hiện trường hợp biên (mảng rỗng, 1 phần tử) và ước lượng chi phí trước khi sa vào sửa bug',
        },
        {
          id: 'b',
          text: 'Vì máy tính không chạy được code nếu chưa viết lên giấy',
          wrongReason: 'Máy tính vẫn biên dịch được, nhưng tư duy rõ trên giấy giúp tránh sai thuật toán ngay từ gốc.',
        },
      ],
      correct: 'a',
      explanation: 'Hiểu rõ mô hình dữ liệu và trường hợp biên giúp code ngắn gọn và đúng ngay từ đầu.',
    },
  ],
  exercises: [
    {
      id: 'ex-in-1',
      difficulty: 'Dễ',
      title: 'Tìm kiếm có đếm số lần xuất hiện',
      prompt:
        'Viết hàm <code>int countTarget(int[] a, int target)</code> đếm xem giá trị <code>target</code> xuất hiện bao nhiêu lần trong mảng.',
      starterJava: `public class CountTarget {
    public static int countTarget(int[] a, int target) {
        // TODO: Duyệt hết mảng và tăng biến đếm mỗi khi a[i] == target
        return 0;
    }
}`,
      hints: [
        'Khởi tạo `int count = 0;`.',
        'Dùng vòng lặp `for (int x : a)` hoặc `for (int i = 0; i < a.length; i++)`.',
        'Nếu `x == target` thì `count++`, cuối cùng `return count;`.',
      ],
      solutionJava: `public class CountTarget {
    public static int countTarget(int[] a, int target) {
        int count = 0;
        for (int x : a) {
            if (x == target) count++;
        }
        return count;
    }
}`,
      solutionExplanation: 'Không thể dừng sớm như indexOf vì target có thể xuất hiện ở cuối mảng; ta bắt buộc duyệt hết N phần tử → O(N).',
    },
    {
      id: 'ex-in-2',
      difficulty: 'Trung bình',
      title: 'Tìm phần tử lớn thứ hai trong 1 lượt duyệt',
      prompt:
        'Viết hàm <code>int secondMax(int[] a)</code> tìm giá trị lớn thứ nhì (nhỏ hơn nghiêm ngặt so với max) trong mảng chỉ bằng MỘT vòng lặp <code>O(N)</code> (giả sử mảng có ít nhất 2 giá trị khác nhau).',
      starterJava: `public class SecondMax {
    public static int secondMax(int[] a) {
        int max1 = Integer.MIN_VALUE;
        int max2 = Integer.MIN_VALUE;
        // TODO: Cập nhật max1 và max2 trong 1 vòng lặp
        return max2;
    }
}`,
      hints: [
        'Nếu `x > max1`, giá trị `max1` cũ chính là ứng cử viên mới cho `max2` (`max2 = max1; max1 = x;`).',
        'Nếu `x < max1 && x > max2`, chỉ cập nhật `max2 = x`.',
        'Lưu ý dùng `x != max1` hoặc `x < max1` để không chọn nhầm giá trị trùng với max1.',
      ],
      solutionJava: `public class SecondMax {
    public static int secondMax(int[] a) {
        int max1 = Integer.MIN_VALUE;
        int max2 = Integer.MIN_VALUE;
        for (int x : a) {
            if (x > max1) {
                max2 = max1;
                max1 = x;
            } else if (x < max1 && x > max2) {
                max2 = x;
            }
        }
        return max2;
    }
}`,
      solutionExplanation: 'Duy trì đồng thời hai kỷ lục max1 và max2 giúp giải quyết chỉ trong 1 lượt duyệt O(N) và O(1) bộ nhớ phụ.',
    },
  ],
};
