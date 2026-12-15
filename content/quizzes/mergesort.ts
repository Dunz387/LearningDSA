import { LessonQuizPack } from '../../src/components/quiz';

export const MERGESORT_QUIZ: LessonQuizPack = {
  quizId: 'mergesort',
  lessonId: '2-2-mergesort',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt: 'Tại sao trong hàm <code>merge(a, aux, lo, mid, hi)</code> khi <code>aux[i] == aux[j]</code> ta ưu tiên lấy <code>aux[i++]</code> (nửa trái) trước?',
      options: [
        {
          id: 'a',
          text: 'Để bảo toàn tính ỔN ĐỊNH (stability) — phần tử đứng trước ban đầu ở nửa trái vẫn đứng trước',
        },
        {
          id: 'b',
          text: 'Vì nếu lấy nửa phải trước thì mảng sẽ bị sắp sai thứ tự',
          wrongReason: 'Vì hai giá trị bằng nhau nên mảng vẫn xếp tăng dần đúng, chỉ bị mất tính ổn định.',
        },
      ],
      correct: 'a',
      explanation: 'Quy tắc `else if (less(aux[j], aux[i])) take j; else take i;` là chìa khóa giúp Mergesort ổn định.',
    },
    {
      id: 'chk2',
      level: 'remember',
      type: 'single',
      prompt: 'Tại sao Sedgewick lưu ý KHÔNG được khai báo <code>int[] aux = new int[a.length];</code> bên trong hàm đệ quy <code>merge(...)</code>?',
      options: [
        {
          id: 'a',
          text: 'Vì cấp phát mảng mới ở mọi lời gọi đệ quy sẽ gây tốn rất nhiều thời gian tạo rác bộ nhớ',
        },
        {
          id: 'b',
          text: 'Vì Java cấm khai báo mảng trong hàm private',
          wrongReason: 'Java cho phép khai báo bình thường, vấn đề chỉ là hiệu năng.',
        },
      ],
      correct: 'a',
      explanation: 'Tạo aux[] đúng 1 lần duy nhất ở hàm ngoài giúp tránh O(N log N) cấp phát dư thừa.',
    },
  ],
  questions: [
    {
      id: 'mg1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian của Mergesort trong CẢ Ba trường hợp (tốt nhất, trung bình, xấu nhất) là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(N log N)' },
        {
          id: 'b',
          text: 'Xấu nhất O(N²)',
          wrongReason: 'O(N²) là trường hợp xấu nhất của Quicksort hoặc Selection/Insertion Sort, KHÔNG phải Mergesort.',
        },
      ],
      correct: 'a',
      explanation: 'Mergesort luôn chia đôi đều ⌊log₂ N⌋ tầng, bảo đảm tối đa N lg N phép so sánh mọi lúc.',
    },
    {
      id: 'mg2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp không gian (bộ nhớ phụ) của Mergesort chuẩn trên mảng là bao nhiêu?',
      options: [
        { id: 'a', text: 'O(N) — cần mảng phụ aux[] có cùng kích thước N' },
        {
          id: 'b',
          text: 'O(1) (tại chỗ hoàn toàn)',
          wrongReason: 'Mergesort chuẩn không phải thuật toán tại chỗ (in-place) vì cần mảng aux[].',
        },
      ],
      correct: 'a',
      explanation: 'Đây chính là đánh đổi lớn nhất của Mergesort: ổn định & chắc chắn O(N log N), đổi lại tốn thêm N ô nhớ.',
    },
    {
      id: 'mg3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các tối ưu kinh điển trong Mergesort của Sedgewick:',
      options: [
        { id: 'a', text: 'Chuyển sang Insertion Sort cho đoạn con nhỏ (~7 phần tử)' },
        { id: 'b', text: 'Bỏ qua hàm merge nếu <code>a[mid] <= a[mid + 1]</code> (hai nửa đã nối tiếp sẵn)' },
        {
          id: 'c',
          text: 'Xáo trộn ngẫu nhiên mảng trước khi sort',
          wrongReason: 'Xáo trộn là để bảo vệ Quicksort, hoàn toàn không cần thiết với Mergesort và còn làm hỏng tính ổn định!',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Nếu mảng đã sắp xếp sẵn, kiểm tra `a[mid] <= a[mid+1]` giúp Mergesort chạy gần như tuyến tính O(N).',
    },
    {
      id: 'mg4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo Mergesort trên <code>[8, 3, 7, 1, 6, 2, 5, 4]</code>. Ở lần gộp lớn đầu tiên trên nửa trái <code>[lo=0..hi=3]</code> (từ <code>[3, 8]</code> và <code>[1, 7]</code>), phần tử đầu tiên được ghi vào <code>a[0]</code> là số mấy?',
      correct: ['1'],
      explanation: 'So sánh aux[i=0]=3 với aux[j=2]=1 → 1 nhỏ hơn nên được ghi vào a[0].',
      demoReplay: {
        demoId: 'mergesort',
        input: '8, 3, 7, 1, 6, 2, 5, 4',
        step: 15,
      },
    },
    {
      id: 'mg5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Với mảng <code>N = 8</code> phần tử <code>[8, 3, 7, 1, 6, 2, 5, 4]</code>, hàm <code>merge(...)</code> được gọi tổng cộng bao nhiêu lần trong suốt quá trình chạy?',
      correct: ['7'],
      explanation: 'Cây nhị phân 8 lá có đúng N - 1 = 7 nút trong, mỗi nút trong ứng với 1 lần gọi merge() (4 cặp 2, 2 cặp 4, 1 cặp 8).',
      demoReplay: {
        demoId: 'mergesort',
        input: '8, 3, 7, 1, 6, 2, 5, 4',
        step: 0,
      },
    },
    {
      id: 'mg6',
      level: 'understand',
      type: 'single',
      prompt: 'Chứng minh cận dưới (Lower Bound) của Sedgewick chỉ ra điều gì với MỌI thuật toán sắp xếp dựa trên so sánh?',
      options: [
        { id: 'a', text: 'Trong trường hợp xấu nhất, bất kỳ thuật toán dựa trên so sánh nào cũng cần ít nhất Ω(N log N) phép so sánh' },
        {
          id: 'b',
          text: 'Có thể viết thuật toán sắp xếp so sánh chạy trong O(N)',
          wrongReason: 'Cây quyết định có N! lá nên chiều cao tối thiểu phải ≥ log₂(N!) ~ N lg N.',
        },
      ],
      correct: 'a',
      explanation: 'Mergesort đạt đúng cận dưới N lg N nên được gọi là tối ưu tiệm cận (asymptotically optimal) về số phép so sánh!',
    },
  ],
  exercises: [
    {
      id: 'ex-mg-1',
      difficulty: 'Dễ',
      title: 'Gộp hai mảng đã sắp xếp thành một mảng mới',
      prompt: 'Cho 2 mảng đã sắp xếp tăng dần <code>a</code> và <code>b</code>. Viết hàm <code>int[] mergeTwo(int[] a, int[] b)</code> gộp lại thành mảng tăng dần trong <code>O(a.length + b.length)</code>.',
      starterJava: `public class MergeTwoArrays {
    public static int[] mergeTwo(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        // TODO: Dùng 2 con trỏ i cho a, j cho b
        return res;
    }
}`,
      hints: [
        'Khởi tạo `int i = 0, j = 0, k = 0;`.',
        'Trong khi `i < a.length && j < b.length`, chọn phần tử nhỏ hơn đặt vào `res[k++]`.',
        'Chép nốt phần còn thừa của `a` hoặc `b` vào `res`.',
      ],
      solutionJava: `public class MergeTwoArrays {
    public static int[] mergeTwo(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) res[k++] = a[i++];
            else res[k++] = b[j++];
        }
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }
}`,
      solutionExplanation: 'Đây chính là thao tác lõi `merge` của Mergesort với độ phức tạp tuyến tính O(N + M).',
    },
    {
      id: 'ex-mg-2',
      difficulty: 'Trung bình',
      title: 'Đếm số cặp nghịch thế (Inversions) bằng Mergesort',
      prompt: 'Một cặp <code>(i, j)</code> là nghịch thế nếu <code>i &lt; j</code> nhưng <code>a[i] &gt; a[j]</code>. Dùng Mergesort đếm số cặp nghịch thế trong <code>O(N log N)</code>.',
      starterJava: `public class CountInversions {
    public static long count(int[] a) {
        int[] aux = new int[a.length];
        return sortAndCount(a, aux, 0, a.length - 1);
    }

    private static long mergeAndCount(int[] a, int[] aux, int lo, int mid, int hi) {
        // TODO: Khi chọn aux[j] < aux[i], mọi phần tử từ i..mid đều > aux[j] → cộng (mid - i + 1)!
        return 0;
    }
}`,
      hints: [
        'Tách đệ quy tổng = trái + phải + `mergeAndCount(lo, mid, hi)`.',
        'Khi trộn hai đoạn con đã xếp, nếu `aux[j] < aux[i]` thì `aux[j]` nhỏ hơn TẤT CẢ các phần tử còn lại từ `i` đến `mid`.',
        'Cộng thêm `(mid - i + 1)` vào biến đếm nghịch thế!',
      ],
      solutionJava: `public class CountInversions {
    public static long count(int[] a) {
        int[] aux = new int[a.length];
        return sortAndCount(a, aux, 0, a.length - 1);
    }

    private static long sortAndCount(int[] a, int[] aux, int lo, int hi) {
        if (hi <= lo) return 0;
        int mid = lo + (hi - lo) / 2;
        long inv = 0;
        inv += sortAndCount(a, aux, lo, mid);
        inv += sortAndCount(a, aux, mid + 1, hi);
        inv += mergeAndCount(a, aux, lo, mid, hi);
        return inv;
    }

    private static long mergeAndCount(int[] a, int[] aux, int lo, int mid, int hi) {
        for (int k = lo; k <= hi; k++) aux[k] = a[k];
        int i = lo, j = mid + 1;
        long inv = 0;
        for (int k = lo; k <= hi; k++) {
            if (i > mid) a[k] = aux[j++];
            else if (j > hi) a[k] = aux[i++];
            else if (aux[j] < aux[i]) {
                a[k] = aux[j++];
                inv += (mid - i + 1);
            } else {
                a[k] = aux[i++];
            }
        }
        return inv;
    }
}`,
      solutionExplanation: 'Ứng dụng kinh điển của Mergesort trong đo mức độ tương đồng giữa 2 bảng xếp hạng.',
    },
  ],
};
