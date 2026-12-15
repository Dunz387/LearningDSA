import { LessonQuizPack } from '../../src/components/quiz';

export const BIG_O_QUIZ: LessonQuizPack = {
  quizId: 'big-o',
  lessonId: '0-2-big-o',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt:
        'Nếu một hàm thực hiện đúng <code>3N² + 50N + 120</code> phép toán với đầu vào cỡ <code>N</code>, ký hiệu Big-O đúng nhất là gì?',
      options: [
        {
          id: 'a',
          text: 'O(N²)',
        },
        {
          id: 'b',
          text: 'O(3N² + 50N)',
          wrongReason: 'Big-O bỏ hằng số nhân (3) và bỏ các số hạng bậc thấp hơn (50N, 120).',
        },
        {
          id: 'c',
          text: 'O(N³)',
          wrongReason: 'Số hạng bậc cao nhất chỉ là N², không phải N³.',
        },
      ],
      correct: 'a',
      explanation: 'Khi N đủ lớn, N² áp đảo hoàn toàn 50N và 120, đồng thời Big-O lược bỏ hệ số hằng 3 → O(N²).',
    },
    {
      id: 'chk2',
      level: 'apply',
      type: 'single',
      prompt:
        'Thuật toán có độ phức tạp <code>O(N²)</code> chạy mất <code>2 giây</code> với <code>N = 10.000</code>. Nếu tăng <code>N</code> lên gấp đôi thành <code>20.000</code>, thời gian chạy xấp xỉ bao nhiêu?',
      options: [
        {
          id: 'a',
          text: '4 giây',
          wrongReason: 'Gấp đôi thời gian là tính chất của thuật toán O(N), không phải O(N²).',
        },
        {
          id: 'b',
          text: '8 giây (gấp 4 lần vì 2² = 4)',
        },
      ],
      correct: 'b',
      explanation: 'Quy tắc nhân đôi của Sedgewick: với T(N) ~ cN², khi N tăng gấp đôi thì T(2N) / T(N) ≈ 4.',
    },
  ],
  questions: [
    {
      id: 'bo1',
      level: 'remember',
      type: 'single',
      prompt: 'Thứ tự nào sau đây xếp các lớp độ phức tạp từ NHANH NHẤT đến CHẬM NHẤT khi N rất lớn?',
      options: [
        {
          id: 'a',
          text: 'O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N)',
        },
        {
          id: 'b',
          text: 'O(1) < O(N) < O(log N) < O(N²) < O(N log N)',
          wrongReason: 'log N tăng chậm hơn nhiều so với N, và N log N nhỏ hơn N².',
        },
        {
          id: 'c',
          text: 'O(log N) < O(1) < O(N) < O(N²)',
          wrongReason: 'O(1) (hằng số) không phụ thuộc N nên luôn nhỏ hơn O(log N) khi N lớn.',
        },
      ],
      correct: 'a',
      explanation: 'Ghi nhớ thang bậc chuẩn: Hằng số < Logarit < Tuyến tính < Tuyến-log < Bình phương < Hàm mũ.',
    },
    {
      id: 'bo2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp của hai vòng lặp <code>for</code> chạy NỐI TIẾP NHAU (mỗi vòng lặp N lần) là bao nhiêu?',
      options: [
        {
          id: 'a',
          text: 'O(N) (vì N + N = 2N → bỏ hằng số còn O(N))',
        },
        {
          id: 'b',
          text: 'O(N²)',
          wrongReason: 'O(N²) chỉ xảy ra khi hai vòng lặp LỒNG NHAU (cái này nằm bên trong cái kia).',
        },
      ],
      correct: 'a',
      explanation: 'Hai bước nối tiếp nhau cộng chi phí: O(N) + O(N) = O(N). Hai vòng lồng nhau mới nhân chi phí thành O(N²).',
    },
    {
      id: 'bo3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các đoạn mã có độ phức tạp thời gian là <code>O(log N)</code>:',
      options: [
        {
          id: 'a',
          text: 'Vòng lặp <code>for (int i = 1; i < n; i *= 2)</code>',
        },
        {
          id: 'b',
          text: 'Vòng lặp <code>while (n > 0) { n /= 2; }</code>',
        },
        {
          id: 'c',
          text: 'Vòng lặp <code>for (int i = 0; i < n; i += 2)</code>',
          wrongReason: 'Tăng thêm hằng số +2 mỗi bước vẫn cần N/2 bước = O(N), không phải O(log N).',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Chỉ khi kích thước hoặc chỉ số nhân đôi/chia đôi mỗi bước mới tạo ra log₂ N lần lặp.',
    },
    {
      id: 'bo4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy thuật toán đếm cặp (<code>quad</code>) trong demo với <code>N = 6</code> phần tử (<code>4, 2, 4, 7, 2, 4</code>). Tổng số phép so sánh cặp <code>N(N-1)/2</code> là bao nhiêu?',
      correct: ['15'],
      explanation: 'Với N = 6, vòng lồng nhau duyệt 6 × 5 / 2 = 15 cặp (i, j).',
      demoReplay: {
        demoId: 'big-o-steps',
        input: 'quad | 4, 2, 4, 7, 2, 4',
        step: 16,
      },
    },
    {
      id: 'bo5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Vẫn mảng <code>4, 2, 4, 7, 2, 4</code>, nếu dùng hàm <code>maxElement</code> (<code>linear</code>) thì mất bao nhiêu phép so sánh trong vòng lặp?',
      correct: ['5'],
      explanation: 'maxElement khởi tạo max = a[0], vòng lặp chạy i = 1..5 gồm đúng N - 1 = 5 phép so sánh.',
      demoReplay: {
        demoId: 'big-o-steps',
        input: 'linear | 4, 9, 2, 11, 6, 8',
        step: 6,
      },
    },
    {
      id: 'bo6',
      level: 'understand',
      type: 'single',
      prompt: 'Bài toán 3-SUM cổ điển của Sedgewick (đếm bộ ba tổng bằng 0) từ <code>O(N³)</code> có thể tối ưu xuống mức nào bằng sắp xếp + tìm kiếm nhị phân?',
      options: [
        {
          id: 'a',
          text: 'O(N² log N)',
        },
        {
          id: 'b',
          text: 'O(log N)',
          wrongReason: 'Không thể duyệt hết các cặp i, j chỉ trong O(log N).',
        },
        {
          id: 'c',
          text: 'O(N³ log N)',
          wrongReason: 'Sắp xếp O(N log N) giúp loại bỏ vòng lặp thứ 3, làm nhanh hơn chứ không chậm đi.',
        },
      ],
      correct: 'a',
      explanation: 'Sắp xếp mảng O(N log N), sau đó với mỗi cặp (i, j) dùng Binary Search O(log N) tìm -(a[i]+a[j]) → tổng O(N² log N) (thậm chí O(N²) nếu dùng 2 con trỏ).',
    },
  ],
  exercises: [
    {
      id: 'ex-bo-1',
      difficulty: 'Dễ',
      title: 'Tối ưu đếm số cặp bằng nhau từ O(N²) xuống O(N log N)',
      prompt:
        'Hàm <code>countEqualPairs</code> ở trên dùng 2 vòng lặp lồng nhau mất <code>O(N²)</code>. Hãy cải tiến dùng sắp xếp mảng trước rồi đếm cụm phần tử giống nhau liên tiếp.',
      starterJava: `import java.util.Arrays;

public class FastEqualPairs {
    public static long countPairs(int[] a) {
        Arrays.sort(a); // O(N log N)
        // TODO: Đếm số lần lặp k của mỗi giá trị liên tiếp, cộng k*(k-1)/2
        return 0;
    }
}`,
      hints: [
        'Sau khi `Arrays.sort(a)`, các phần tử bằng nhau luôn đứng cạnh nhau.',
        'Đếm độ dài `run` của mỗi đoạn giá trị giống nhau.',
        'Một đoạn dài `run` tạo ra `run * (run - 1L) / 2` cặp bằng nhau.',
      ],
      solutionJava: `import java.util.Arrays;

public class FastEqualPairs {
    public static long countPairs(int[] a) {
        Arrays.sort(a);
        long total = 0;
        int i = 0;
        while (i < a.length) {
            int j = i;
            while (j < a.length && a[j] == a[i]) j++;
            long run = j - i;
            total += run * (run - 1) / 2;
            i = j;
        }
        return total;
    }
}`,
      solutionExplanation: 'Nhờ sắp xếp O(N log N) + 1 lần quét O(N), tổng độ phức tạp giảm mạnh từ O(N²) xuống O(N log N).',
    },
    {
      id: 'ex-bo-2',
      difficulty: 'Trung bình',
      title: '2-SUM nhanh bằng hai con trỏ sau khi sắp xếp',
      prompt:
        'Cho mảng đã sắp xếp tăng dần <code>a</code> và tổng <code>target</code>. Viết hàm trả về <code>true</code> nếu tồn tại hai chỉ số <code>i &lt; j</code> sao cho <code>a[i] + a[j] == target</code> chỉ trong <code>O(N)</code> (không dùng vòng lặp lồng nhau).',
      starterJava: `public class TwoSumSorted {
    public static boolean hasPair(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        // TODO: Dịch lo sang phải nếu tổng < target, dịch hi sang trái nếu tổng > target
        return false;
    }
}`,
      hints: [
        'Khởi tạo `lo = 0`, `hi = a.length - 1` và lặp khi `lo < hi`.',
        'Tính `sum = a[lo] + a[hi]`. Nếu `sum == target` trả về `true`.',
        'Nếu `sum < target`, tăng `lo++` để tăng tổng; ngược lại giảm `hi--`.',
      ],
      solutionJava: `public class TwoSumSorted {
    public static boolean hasPair(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo < hi) {
            int sum = a[lo] + a[hi];
            if (sum == target) return true;
            if (sum < target) lo++;
            else hi--;
        }
        return false;
    }
}`,
      solutionExplanation: 'Mỗi bước `lo` tăng 1 hoặc `hi` giảm 1 nên tổng số bước tối đa là N − 1 → O(N)!',
    },
  ],
};
