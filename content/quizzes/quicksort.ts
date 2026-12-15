import { LessonQuizPack } from '../../src/components/quiz';

export const QUICKSORT_QUIZ: LessonQuizPack = {
  quizId: 'quicksort',
  lessonId: '2-4-quicksort',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt:
        'Ở cuối hàm <code>partition(a, lo, hi)</code> khi con trỏ <code>i</code> và <code>j</code> đã vượt nhau (<code>i >= j</code>), ta phải hoán đổi chốt <code>a[lo]</code> với <code>a[j]</code> hay <code>a[i]</code>?',
      options: [
        {
          id: 'a',
          text: 'Hoán đổi với <code>a[j]</code> vì <code>a[j]</code> chắc chắn ≤ chốt (nằm ở biên phải của vùng nhỏ hơn)',
        },
        {
          id: 'b',
          text: 'Hoán đổi với <code>a[i]</code> vì <code>i</code> nằm ở phía bên trái trước khi vượt',
          wrongReason: 'Khi dừng, i đã dừng ở một phần tử ≥ chốt; nếu đưa phần tử ≥ chốt về a[lo] (bên trái) thì tính chất phân hoạch bị phá vỡ!',
        },
      ],
      correct: 'a',
      explanation:
        'Con trỏ j luôn dừng tại một phần tử ≤ chốt, và vì j đã vượt qua i (hoặc trùng) nên bên trái j toàn phần tử ≤ chốt. Đổi a[lo] với a[j] giữ nguyên bất biến phân hoạch.',
    },
    {
      id: 'chk2',
      level: 'remember',
      type: 'single',
      prompt:
        'Ngay sau khi lệnh <code>int j = partition(a, lo, hi);</code> kết thúc, điều gì được đảm bảo chắc chắn?',
      options: [
        {
          id: 'a',
          text: 'Toàn bộ mảng <code>a[lo..hi]</code> đã được sắp xếp hoàn chỉnh',
          wrongReason: 'Hai đoạn [lo..j-1] và [j+1..hi] mới chỉ được phân nhóm nhỏ hơn / lớn hơn chốt chứ bên trong chúng chưa có thứ tự.',
        },
        {
          id: 'b',
          text: 'Riêng phần tử chốt tại <code>a[j]</code> đã nằm đúng vị trí cuối cùng của nó và không bao giờ cần di chuyển nữa',
        },
        {
          id: 'c',
          text: 'j luôn bằng đúng (lo + hi) / 2',
          wrongReason: 'Vị trí j phụ thuộc vào giá trị của chốt so với các phần tử còn lại, không nhất thiết nằm chính giữa.',
        },
      ],
      correct: 'b',
      explanation: 'Vì mọi phần tử bên trái j đều ≤ a[j] và mọi phần tử bên phải j đều ≥ a[j], nên a[j] đã đứng đúng vị trí sau cùng của mảng đã sắp xếp.',
    },
  ],
  questions: [
    {
      id: 'qs1',
      level: 'remember',
      type: 'single',
      prompt: 'Vì sao cài đặt Quicksort chuẩn của Sedgewick thực hiện <code>shuffle(a)</code> trước khi gọi <code>sort(a, 0, a.length - 1)</code>?',
      options: [
        {
          id: 'a',
          text: 'Để đảm bảo xác suất gặp trường hợp xấu nhất O(N²) (như mảng đã sắp xếp sẵn) gần như bằng 0',
        },
        {
          id: 'b',
          text: 'Vì Quicksort không thể chạy nếu mảng có số âm chưa xáo trộn',
          wrongReason: 'Quicksort hoạt động bình thường với số âm mà không cần xáo trộn.',
        },
        {
          id: 'c',
          text: 'Để biến Quicksort thành thuật toán sắp xếp ổn định (stable)',
          wrongReason: 'Quicksort không ổn định, và việc xáo trộn ngẫu nhiên càng làm mất thứ tự ban đầu.',
        },
      ],
      correct: 'a',
      explanation: 'Nếu mảng đã tăng dần hoặc giảm dần sẵn, chọn chốt a[lo] khiến mỗi lần chỉ cắt được đúng 1 phần tử → O(N²). Xáo trộn ngẫu nhiên loại bỏ rủi ro phụ thuộc dữ liệu đầu vào.',
    },
    {
      id: 'qs2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian trung bình và trường hợp xấu nhất của Quicksort lần lượt là bao nhiêu?',
      options: [
        {
          id: 'a',
          text: 'Trung bình: O(N log N) — Xấu nhất: O(N²)',
        },
        {
          id: 'b',
          text: 'Trung bình: O(N log N) — Xấu nhất: O(N log N)',
          wrongReason: 'Đó là độ phức tạp của Mergesort hoặc Heapsort, không phải Quicksort chuẩn.',
        },
        {
          id: 'c',
          text: 'Trung bình: O(N) — Xấu nhất: O(N log N)',
          wrongReason: 'Mọi thuật toán sắp xếp dựa trên so sánh đều không thể nhanh hơn Ω(N log N) trong trường hợp trung bình.',
        },
      ],
      correct: 'a',
      explanation: 'Trung bình Quicksort mất ~ 2N ln N ≈ 1.39 N lg N phép so sánh (O(N log N)), còn xấu nhất khi chia lệch cực đại liên tiếp là ~ N²/2 (O(N²)).',
    },
    {
      id: 'qs3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các tính chất ĐÚNG của Quicksort chuẩn:',
      options: [
        {
          id: 'a',
          text: 'Sắp xếp tại chỗ (in-place): chỉ tốn O(log N) bộ nhớ ngăn xếp đệ quy trung bình',
        },
        {
          id: 'b',
          text: 'KHÔNG ổn định (unstable): có thể đảo thứ tự các phần tử bằng nhau qua phép hoán đổi xa',
        },
        {
          id: 'c',
          text: 'Số phép so sánh trung bình khoảng 1.39 N lg N (nhỉnh hơn Mergesort chút ít nhưng chạy thực tế thường nhanh hơn nhờ ít di chuyển dữ liệu)',
        },
        {
          id: 'd',
          text: 'Cần tạo thêm mảng phụ kích thước N để gộp hai nửa sau phân hoạch',
          wrongReason: 'Tạo mảng phụ cỡ N là nhược điểm của Mergesort, không phải Quicksort.',
        },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'Quicksort là in-place (chỉ dùng stack đệ quy), không ổn định, và vòng lặp trong cực gọn nên rất nhanh trong thực tế.',
    },
    {
      id: 'qs4',
      level: 'understand',
      type: 'single',
      prompt: 'Khi mảng đầu vào có TẤT CẢ phần tử giống hệt nhau (ví dụ `[7, 7, 7, 7, 7, 7]`), điều gì xảy ra nếu ta sửa vòng lặp quét thành <code>a[++i] <= pivot</code> (không dừng ở khóa bằng nhau)?',
      options: [
        {
          id: 'a',
          text: 'Tốc độ tăng vọt lên O(N)',
          wrongReason: 'Thực tế hoàn toàn ngược lại!',
        },
        {
          id: 'b',
          text: 'Con trỏ i chạy tuốt sang tận cuối mảng hi, khiến phân hoạch bị lệch hoàn toàn và rơi xuống O(N²)',
        },
        {
          id: 'c',
          text: 'Thuật toán trả kết quả sai',
          wrongReason: 'Mảng vẫn đúng vì mọi phần tử đều bằng nhau, nhưng hiệu năng sụp đổ về O(N²).',
        },
      ],
      correct: 'b',
      explanation: 'Dừng lại khi gặp phần tử BẰNG chốt khiến i và j gặp nhau ngay chính giữa N/2 (mất thêm ít phép đổi chỗ nhưng giữ cân bằng O(N log N)). Ngoài ra dùng 3-way Quicksort còn đưa trường hợp nhiều khóa trùng về O(N).',
    },
    {
      id: 'qs5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Cho mảng <code>a = [5, 3, 8, 1, 9, 2, 7, 4]</code> (chọn chốt <code>a[0] = 5</code>, không xáo trộn). Sau khi kết thúc lần <code>partition(a, 0, 7)</code> ĐẦU TIÊN, phần tử chốt <code>5</code> nằm ở chỉ số (index, bắt đầu từ 0) nào?',
      correct: ['4'],
      explanation:
        'Quá trình quét đổi (8,4) → [5,3,4,1,9,2,7,8], rồi đổi (9,2) → [5,3,4,1,2,9,7,8]. Kế tiếp i=5 (9≥5), j=4 (2≤5), i≥j nên dừng và đổi a[0]=5 với a[4]=2 → chốt 5 nằm ở chỉ số 4.',
      demoReplay: {
        demoId: 'quicksort',
        input: '5, 3, 8, 1, 9, 2, 7, 4',
        step: 17,
      },
    },
    {
      id: 'qs6',
      level: 'apply',
      type: 'fill',
      prompt:
        'Tiếp tục với mảng <code>[5, 3, 8, 1, 9, 2, 7, 4]</code> ở câu trên: ngay sau khi lần <code>partition(a, 0, 7)</code> đầu tiên hoàn tất (chốt 5 về chỉ số 4), giá trị tại <code>a[0]</code> là bao nhiêu?',
      correct: ['2'],
      explanation: 'Vì bước cuối cùng của partition là exch(a, 0, 4), giá trị tại a[4] trước đó là 2 được đưa lên vị trí a[0].',
      demoReplay: {
        demoId: 'quicksort',
        input: '5, 3, 8, 1, 9, 2, 7, 4',
        step: 17,
      },
    },
    {
      id: 'qs7',
      level: 'apply',
      type: 'single',
      prompt:
        'Bài toán: tìm điểm số cao thứ 5 trong danh sách 1 triệu thí sinh mà KHÔNG cần sắp xếp toàn bộ 1 triệu người. Biến thể nào của Quicksort giải quyết tối ưu nhất?',
      options: [
        {
          id: 'a',
          text: 'Quick-select (chỉ đệ quy vào một phía chứa vị trí cần tìm) — trung bình O(N)',
        },
        {
          id: 'b',
          text: 'Chạy Quicksort đầy đủ rồi lấy phần tử thứ 5 từ cuối lên — O(N)',
          wrongReason: 'Quicksort đầy đủ tốn O(N log N), không phải O(N).',
        },
        {
          id: 'c',
          text: '3-way Quicksort — O(log N)',
          wrongReason: 'Không có thuật toán dựa trên so sánh nào đọc mảng chưa sắp xếp trong O(log N).',
        },
      ],
      correct: 'a',
      explanation: 'Sau khi partition trả về j, ta chỉ cần giữ nửa chứa k (lo = j + 1 hoặc hi = j - 1) nên tổng công việc là N + N/2 + N/4 + ... ≈ 2N = O(N) trung bình.',
    },
  ],
  exercises: [
    {
      id: 'ex-qs-1',
      difficulty: 'Dễ',
      title: 'Phân hoạch theo thứ tự giảm dần (Descending Partition)',
      prompt:
        'Sửa lại hàm <code>partition(int[] a, int lo, int hi)</code> để sau khi phân hoạch, toàn bộ phần tử <strong>≥ chốt</strong> nằm bên trái và toàn bộ phần tử <strong>≤ chốt</strong> nằm bên phải (dùng để sắp xếp giảm dần).',
      starterJava: `public class QuickDesc {
    public static int partitionDesc(int[] a, int lo, int hi) {
        int i = lo, j = hi + 1;
        int pivot = a[lo];
        // TODO: Sửa điều kiện dừng của i và j để sắp giảm dần
        return j;
    }
}`,
      hints: [
        'Muốn phần tử lớn nằm bên trái, con trỏ i chỉ nên bước qua các phần tử LỚN HƠN pivot.',
        'Tương tự, con trỏ j bước qua các phần tử NHỎ HƠN pivot từ phải sang trái.',
        'Đổi điều kiện so sánh thành `a[++i] > pivot` và `a[--j] < pivot`.',
      ],
      solutionJava: `public class QuickDesc {
    public static int partitionDesc(int[] a, int lo, int hi) {
        int i = lo, j = hi + 1;
        int pivot = a[lo];
        while (true) {
            while (a[++i] > pivot) {
                if (i == hi) break;
            }
            while (a[--j] < pivot) {
                if (j == lo) break;
            }
            if (i >= j) break;
            int tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
        int tmp = a[lo]; a[lo] = a[j]; a[j] = tmp;
        return j;
    }
}`,
      solutionExplanation:
        'Chỉ cần đảo chiều dấu so sánh trong hai vòng while quét i và j. Mọi bất biến về việc dừng ở phần tử bằng nhau và hoán đổi a[lo] với a[j] ở cuối vẫn giữ nguyên.',
    },
    {
      id: 'ex-qs-2',
      difficulty: 'Trung bình',
      title: 'Cài đặt Quick-select tìm phần tử nhỏ thứ k',
      prompt:
        'Viết hàm <code>int select(int[] a, int k)</code> trả về phần tử nhỏ thứ <code>k</code> (0-indexed, tức <code>k = 0</code> là giá trị nhỏ nhất) dùng vòng lặp <code>while (hi > lo)</code> và hàm <code>partition</code> có sẵn.',
      starterJava: `public class QuickSelect {
    public static int select(int[] a, int k) {
        int lo = 0, hi = a.length - 1;
        // TODO: Lặp thu hẹp [lo..hi] dựa trên vị trí j = partition(a, lo, hi)
        return a[k];
    }
}`,
      hints: [
        'Gọi j = partition(a, lo, hi). Nếu j == k thì a[k] chính là đáp án cần tìm!',
        'Nếu j < k, phần tử thứ k chắc chắn nằm ở nửa phải, đặt lo = j + 1.',
        'Nếu j > k, phần tử thứ k nằm ở nửa trái, đặt hi = j - 1.',
      ],
      solutionJava: `public class QuickSelect {
    public static int select(int[] a, int k) {
        // Nên shuffle(a) trước trong thực tế
        int lo = 0, hi = a.length - 1;
        while (hi > lo) {
            int j = partition(a, lo, hi);
            if (j < k) {
                lo = j + 1;
            } else if (j > k) {
                hi = j - 1;
            } else {
                return a[k];
            }
        }
        return a[k];
    }
}`,
      solutionExplanation:
        'Khác với Quicksort đệ quy cả hai phía, Quick-select chỉ đi theo một nhánh nên không cần đệ quy (dùng ngay vòng while) và chỉ tốn trung bình O(N) phép so sánh.',
    },
  ],
};
