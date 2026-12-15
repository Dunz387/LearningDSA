import { LessonQuizPack } from '../../src/components/quiz';

export const HASH_TABLES_QUIZ: LessonQuizPack = {
  quizId: 'hash-tables',
  lessonId: '3-4-hash-tables',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt: 'Vì sao trong Java khi tính chỉ số bảng băm, Sedgewick viết <code>(key.hashCode() & 0x7fffffff) % M</code> thay vì <code>Math.abs(key.hashCode()) % M</code>?',
      options: [
        { id: 'a', text: 'Vì nếu hashCode() bằng đúng Integer.MIN_VALUE (-2^31), Math.abs vẫn trả về số âm!' },
        {
          id: 'b',
          text: 'Vì phép % trong Java chỉ hoạt động với số lẻ',
          wrongReason: 'Phép % hoạt động với mọi số nguyên, vấn đề là tràn dấu âm khi hashCode() == Integer.MIN_VALUE.',
        },
      ],
      correct: 'a',
      explanation: 'Xóa bit dấu bằng `& 0x7fffffff` luôn cho số nguyên không âm an toàn 100%!',
    },
    {
      id: 'chk2',
      level: 'remember',
      type: 'single',
      prompt: 'Đụng độ băm (<strong>Hash Collision</strong>) xảy ra khi nào?',
      options: [
        { id: 'a', text: 'Hai khóa khác nhau lại cho cùng một chỉ số ngăn bảng băm sau khi chia lấy dư cho M' },
        {
          id: 'b',
          text: 'Bảng băm không đủ bộ nhớ cấp phát mảng',
          wrongReason: 'Đó là tràn bộ nhớ, còn đụng độ xảy ra tự nhiên theo nguyên lý Chuồng bồ câu khi ánh xạ tập khóa lớn vào M ngăn.',
        },
      ],
      correct: 'a',
      explanation: 'Ngay cả hàm băm tốt cũng có đụng độ (nghịch lý ngày sinh), nên ta cần Separate Chaining hoặc Linear Probing để xử lý.',
    },
  ],
  questions: [
    {
      id: 'ht1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp trung bình của <code>put</code> và <code>get</code> trên Bảng băm với hàm băm phân bố đều là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(1) — hằng số trung bình (xấu nhất vẫn là O(N) nếu tất cả khóa rơi vào 1 chỗ)' },
        {
          id: 'b',
          text: 'Luôn luôn O(log N)',
          wrongReason: 'O(log N) là của Red-Black BST; Bảng băm đạt O(1) trung bình nhưng không giữ thứ tự khóa.',
        },
      ],
      correct: 'a',
      explanation: 'Mục tiêu của Bảng băm là đánh đổi thứ tự khóa để lấy tốc độ tra cứu trung bình O(1)!',
    },
    {
      id: 'ht2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các điều cần ghi nhớ khi so sánh <strong>Separate Chaining</strong> và <strong>Linear Probing</strong>:',
      options: [
        { id: 'a', text: 'Separate Chaining vẫn chạy được khi số phần tử N > số ngăn M (chuỗi trung bình dài N/M)' },
        { id: 'b', text: 'Linear Probing bắt buộc M > N (thường giữ hệ số tải N/M ≤ 1/2) để tránh kết cụm kéo dài' },
        {
          id: 'c',
          text: 'Bảng băm hỗ trợ rất tốt các phép toán có thứ tự như min(), max(), floor(), range()',
          wrongReason: 'Hàm băm làm xáo trộn ngẫu nhiên vị trí các khóa nên Bảng băm KHÔNG hỗ trợ tốt các truy vấn theo thứ tự!',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Linear Probing dùng ít RAM cho Node hơn và tốt cho cache, nhưng phải giữ bảng rỗng tối thiểu một nửa.',
    },
    {
      id: 'ht3',
      level: 'understand',
      type: 'single',
      prompt: 'Trong <strong>Linear Probing</strong>, tại sao ta KHÔNG được gán thẳng <code>keys[i] = null</code> khi muốn xóa một khóa?',
      options: [
        { id: 'a', text: 'Vì ô trống null mới tạo ra sẽ cắt đứt đường dò của các khóa đứng sau vốn từng đụng độ ở trước đó!' },
        {
          id: 'b',
          text: 'Vì Java cấm gán null cho phần tử mảng',
          wrongReason: 'Gán null hoàn toàn hợp lệ, nhưng sẽ làm hàm get() dừng sớm sai cho những khóa đứng phía sau ô bị xóa.',
        },
      ],
      correct: 'a',
      explanation: 'Khi xóa trong Linear Probing, ta phải băm lại (rehash) toàn bộ cụm các khóa nằm ngay phía sau ô vừa xóa.',
    },
    {
      id: 'ht4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo <strong>Linear Probing</strong> với <code>probing | m=7 | put 10=A, put 17=B, put 24=C, put 3=D, get 24</code>. Biết <code>10 % 7 = 3</code>, <code>17 % 7 = 3</code>, <code>24 % 7 = 3</code>. Hỏi khóa <code>24</code> cuối cùng được đặt ở ô chỉ số mấy?',
      correct: ['5'],
      explanation: '10 vào ô [3]; 17 băm ra 3 đụng nên vào [4]; 24 băm ra 3 đụng [3], [4] → đặt vào ô [5]!',
      demoReplay: {
        demoId: 'hash-table',
        input: 'probing | m=7 | put 10=A, put 17=B, put 24=C, put 3=D, get 24',
        step: 7,
      },
    },
    {
      id: 'ht5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo <strong>Separate Chaining</strong> với <code>chaining | m=5 | put 12=A, put 7=B, put 22=C, put 9=D, get 7</code>. Ngăn (bucket) số mấy chứa chuỗi có tới 3 phần tử?',
      correct: ['2'],
      explanation: 'Cả 12, 7 và 22 đều chia 5 dư 2 → đều rơi vào ngăn [2]!',
      demoReplay: {
        demoId: 'hash-table',
        input: 'chaining | m=5 | put 12=A, put 7=B, put 22=C, put 9=D, get 7',
        step: 6,
      },
    },
    {
      id: 'ht6',
      level: 'apply',
      type: 'single',
      prompt: 'Bài toán chỉ cần kiểm tra nhanh xem một email hoặc IP đã xuất hiện chưa (không cần min/max/sắp xếp). Cấu trúc nào tối ưu nhất?',
      options: [
        { id: 'a', text: 'Hash Table / HashSet (O(1) trung bình)' },
        {
          id: 'b',
          text: 'Linked List không sắp xếp',
          wrongReason: 'Tìm trên Linked List mất tới O(N).',
        },
      ],
      correct: 'a',
      explanation: 'Với khóa kiểu String/Integer và chỉ cần tra cứu chính xác (exact match), Hash Table nhanh nhất thực tế.',
    },
  ],
  exercises: [
    {
      id: 'ex-ht-1',
      difficulty: 'Dễ',
      title: 'Tìm hai số có tổng bằng target trong O(N) (Two-Sum bằng HashMap)',
      prompt: 'Cho mảng <code>nums</code> chưa sắp xếp và số <code>target</code>. Dùng <code>HashMap</code> tìm 2 chỉ số <code>i, j</code> sao cho <code>nums[i] + nums[j] == target</code> trong <code>O(N)</code> trung bình.',
      starterJava: `import java.util.HashMap;
import java.util.Map;

public class TwoSumHash {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        // TODO: Với mỗi i, kiểm tra target - nums[i] đã có trong seen chưa
        return new int[0];
    }
}`,
      hints: [
        'Tạo `Map<Integer, Integer> seen` lưu `(giá_trị → chỉ_số)`.',
        'Tại vị trí `i`, tính `need = target - nums[i]`.',
        'Nếu `seen.containsKey(need)` thì trả về `new int[]{seen.get(need), i}`; ngược lại `seen.put(nums[i], i)`.',
      ],
      solutionJava: `import java.util.HashMap;
import java.util.Map;

public class TwoSumHash {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                return new int[] { seen.get(need), i };
            }
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}`,
      solutionExplanation: 'Từ O(N²) vét cạn, HashMap đưa bài toán Two-Sum xuống đúng O(N) trung bình!',
    },
    {
      id: 'ex-ht-2',
      difficulty: 'Trung bình',
      title: 'Viết hàm hashCode tự nhiên và chuẩn hóa chỉ số mảng',
      prompt: 'Hoàn thiện lớp khóa <code>Point2D</code> cài đặt đúng <code>hashCode()</code> và <code>equals()</code> trong Java để dùng làm khóa cho <code>HashMap</code>.',
      starterJava: `public final class Point2D {
    private final int x;
    private final int y;

    public Point2D(int x, int y) { this.x = x; this.y = y; }

    @Override
    public int hashCode() {
        // TODO: Kết hợp hash theo công thức Sedgewick: 31 * x + y
        return 0;
    }

    @Override
    public boolean equals(Object other) {
        // TODO: Kiểm tra tham chiếu, kiểu và hai trường x, y
        return false;
    }
}`,
      hints: [
        'Hợp nhất nhiều trường bằng công thức nhân 31: `int hash = 17; hash = 31 * hash + x; hash = 31 * hash + y;`.',
        'Trong `equals`, kiểm tra `if (other == this) return true;` và `if (other == null || other.getClass() != this.getClass()) return false;`.',
        'Nhớ quy tắc bất biến Java: hai đối tượng `equals() == true` BẮT BUỘC phải có cùng `hashCode()`.',
      ],
      solutionJava: `public final class Point2D {
    private final int x;
    private final int y;

    public Point2D(int x, int y) { this.x = x; this.y = y; }

    @Override
    public int hashCode() {
        int hash = 17;
        hash = 31 * hash + x;
        hash = 31 * hash + y;
        return hash;
    }

    @Override
    public boolean equals(Object other) {
        if (other == this) return true;
        if (other == null || other.getClass() != this.getClass()) return false;
        Point2D that = (Point2D) other;
        return this.x == that.x && this.y == that.y;
    }
}`,
      solutionExplanation: 'Công thức đa thức cơ số 31 (Horner) giúp phân bố đều các cặp (x, y) tránh đụng độ giả.',
    },
  ],
};
