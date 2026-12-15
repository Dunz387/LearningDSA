import { LessonQuizPack } from '../../src/components/quiz';

export const ELEMENTARY_SORTS_QUIZ: LessonQuizPack = {
  quizId: 'elementary-sorts',
  lessonId: '2-1-elementary-sorts',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt: 'Nếu mảng đầu vào <strong>đã sắp xếp sẵn</strong>, thuật toán nào chạy nhanh hơn áp đảo: Selection Sort hay Insertion Sort?',
      options: [
        {
          id: 'a',
          text: 'Insertion Sort — chạy tuyến tính O(N) vì vòng lặp trong dừng ngay sau 1 so sánh',
        },
        {
          id: 'b',
          text: 'Selection Sort — chạy O(N)',
          wrongReason: 'Selection Sort vẫn mù quáng quét hết mảng tìm min nên luôn tốn ~N²/2 phép so sánh.',
        },
      ],
      correct: 'a',
      explanation: 'Với mảng đã có thứ tự, Insertion Sort chỉ mất N - 1 phép so sánh và 0 phép đổi chỗ!',
    },
    {
      id: 'chk2',
      level: 'remember',
      type: 'single',
      prompt: '<strong>Tính ổn định (Stability)</strong> của thuật toán sắp xếp nghĩa là gì?',
      options: [
        {
          id: 'a',
          text: 'Giữ nguyên thứ tự tương đối ban đầu của các phần tử có khóa bằng nhau',
        },
        {
          id: 'b',
          text: 'Thời gian chạy tốt nhất và xấu nhất luôn bằng nhau',
          wrongReason: 'Đó là độ phức tạp đồng đều, không phải định nghĩa của "stable sort".',
        },
      ],
      correct: 'a',
      explanation: 'Ví dụ khi xếp sinh viên theo điểm sau khi đã xếp theo tên, thuật toán ổn định giữ nguyên thứ tự tên cho những bạn đồng điểm.',
    },
  ],
  questions: [
    {
      id: 'es1',
      level: 'remember',
      type: 'single',
      prompt: 'Đặc điểm nổi bật của <strong>Selection Sort</strong> về số phép đổi chỗ (swaps/exchanges) là gì?',
      options: [
        { id: 'a', text: 'Chỉ tốn tối đa N lần đổi chỗ (tuyến tính O(N))' },
        {
          id: 'b',
          text: 'Tốn ~N²/2 lần đổi chỗ',
          wrongReason: 'Selection Sort so sánh ~N²/2 lần nhưng mỗi lượt vòng ngoài chỉ đổi chỗ ĐÚNG 1 lần.',
        },
      ],
      correct: 'a',
      explanation: 'Vì ít đổi chỗ nhất, Selection Sort hữu ích khi chi phí ghi/di chuyển dữ liệu cực kỳ đắt đỏ.',
    },
    {
      id: 'es2',
      level: 'understand',
      type: 'single',
      prompt: 'Trong 3 thuật toán sơ cấp: <strong>Selection Sort, Insertion Sort, Shellsort</strong>, những thuật toán nào <strong>ỔN ĐỊNH (Stable)</strong>?',
      options: [
        { id: 'a', text: 'Chỉ có Insertion Sort ổn định; Selection Sort và Shellsort KHÔNG ổn định' },
        {
          id: 'b',
          text: 'Cả 3 đều ổn định',
          wrongReason: 'Selection Sort và Shellsort đều có bước đổi chỗ nhảy xa qua các phần tử bằng nhau nên làm mất tính ổn định.',
        },
      ],
      correct: 'a',
      explanation: 'Insertion Sort chỉ hoán đổi hai phần tử liền kề khi a[j] < a[j-1] (dấu < ngặt) nên không bao giờ nhảy qua khóa bằng nhau.',
    },
    {
      id: 'es3',
      level: 'understand',
      type: 'single',
      prompt: '<strong>Shellsort</strong> cải tiến Insertion Sort bằng cách nào để phá vỡ rào cản O(N²)?',
      options: [
        {
          id: 'a',
          text: 'Chèn theo bước nhảy h giảm dần (h-sort, ví dụ chuỗi Knuth 3x+1: ..., 40, 13, 4, 1) trước khi h=1',
        },
        {
          id: 'b',
          text: 'Chia đôi mảng và dùng đệ quy như Mergesort',
          wrongReason: 'Shellsort hoàn toàn lặp tại chỗ bằng bước nhảy h, không dùng đệ quy.',
        },
      ],
      correct: 'a',
      explanation: 'Khi chạy với h=1 ở bước cuối, mảng đã được sắp xếp sơ bộ nên Insertion Sort chạy cực nhanh!',
    },
    {
      id: 'es4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo <strong>Selection Sort</strong> trên mảng 6 phần tử <code>7, 3, 9, 1, 5, 2</code>. Thuật toán thực hiện đúng bao nhiêu phép so sánh <code>N(N-1)/2</code>?',
      correct: ['15'],
      explanation: 'Selection Sort luôn kiểm tra 5 + 4 + 3 + 2 + 1 = 15 lần bất kể giá trị trong mảng.',
      demoReplay: {
        demoId: 'elementary-sorts',
        input: 'selection | 7, 3, 9, 1, 5, 2',
        step: 28,
      },
    },
    {
      id: 'es5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo <strong>Insertion Sort</strong> trên mảng gần sắp xếp <code>1, 2, 4, 3, 5, 6</code>. Tổng cộng có bao nhiêu phép đổi chỗ (swaps)?',
      correct: ['1'],
      explanation: 'Chỉ có duy nhất 1 cặp nghịch thế là (4, 3), nên Insertion Sort chỉ đổi chỗ đúng 1 lần!',
      demoReplay: {
        demoId: 'elementary-sorts',
        input: 'insertion | 1, 2, 4, 3, 5, 6',
        step: 13,
      },
    },
    {
      id: 'es6',
      level: 'apply',
      type: 'single',
      prompt: 'Mảng kích thước nhỏ (~10 phần tử, ví dụ đoạn con cuối trong Quicksort/Mergesort) nên dùng thuật toán nào làm cutoff?',
      options: [
        { id: 'a', text: 'Insertion Sort (vì chi phí hằng số cực nhỏ và không tốn đệ quy)' },
        {
          id: 'b',
          text: 'Mergesort',
          wrongReason: 'Với mảng rất nhỏ (~10 phần tử), chi phí gọi đệ quy và mảng phụ của Mergesort chậm hơn Insertion Sort.',
        },
      ],
      correct: 'a',
      explanation: 'Sedgewick khuyên cắt sang Insertion Sort khi đoạn con chỉ còn ≤ 7..15 phần tử.',
    },
  ],
  exercises: [
    {
      id: 'ex-es-1',
      difficulty: 'Dễ',
      title: 'Kiểm tra mảng đã sắp xếp tăng dần chưa',
      prompt: 'Viết hàm <code>boolean isSorted(int[] a)</code> trả về <code>true</code> nếu mảng đã tăng dần không giảm.',
      starterJava: `public class SortCheck {
    public static boolean isSorted(int[] a) {
        // TODO: Kiểm tra mọi cặp liền kề a[i] < a[i - 1]
        return true;
    }
}`,
      hints: [
        'Duyệt `i` từ `1` tới `a.length - 1`.',
        'Nếu gặp một cặp `a[i] < a[i - 1]`, trả về ngay `false`.',
        'Hết vòng lặp không vi phạm thì trả về `true`.',
      ],
      solutionJava: `public class SortCheck {
    public static boolean isSorted(int[] a) {
        for (int i = 1; i < a.length; i++) {
            if (a[i] < a[i - 1]) return false;
        }
        return true;
    }
}`,
      solutionExplanation: 'Mất đúng O(N) thời gian; thường dùng để test các thuật toán sắp xếp.',
    },
    {
      id: 'ex-es-2',
      difficulty: 'Trung bình',
      title: 'Cài đặt Shellsort với chuỗi bước nhảy Knuth 3x + 1',
      prompt: 'Hoàn thiện hàm <code>Shell.sort(int[] a)</code> tạo bước nhảy <code>h = 1, 4, 13, 40, ...</code> rồi giảm dần <code>h /= 3</code>.',
      starterJava: `public class Shell {
    public static void sort(int[] a) {
        int n = a.length;
        int h = 1;
        while (h < n / 3) h = 3 * h + 1;
        while (h >= 1) {
            // TODO: h-sort bằng Insertion Sort bước nhảy h
            h = h / 3;
        }
    }
}`,
      hints: [
        'Ở mỗi giá trị `h`, cho `i` chạy từ `h` tới `n - 1`.',
        'Cho `j` chạy lùi `for (int j = i; j >= h && a[j] < a[j - h]; j -= h)`.',
        'Hoán đổi `a[j]` và `a[j - h]`.',
      ],
      solutionJava: `public class Shell {
    public static void sort(int[] a) {
        int n = a.length;
        int h = 1;
        while (h < n / 3) h = 3 * h + 1;
        while (h >= 1) {
            for (int i = h; i < n; i++) {
                for (int j = i; j >= h && a[j] < a[j - h]; j -= h) {
                    int tmp = a[j]; a[j] = a[j - h]; a[j - h] = tmp;
                }
            }
            h = h / 3;
        }
    }
}`,
      solutionExplanation: 'Chỉ thay đổi bước nhảy từ 1 sang h mà tốc độ thực tế tăng vượt bậc so với Insertion Sort.',
    },
  ],
};
