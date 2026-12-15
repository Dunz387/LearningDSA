import { LessonQuizPack } from '../../src/components/quiz';

export const BST_QUIZ: LessonQuizPack = {
  quizId: 'bst',
  lessonId: '3-2-bst',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Khi duyệt một cây <strong>BST</strong> theo thứ tự nào thì ta thu được dãy tất cả các khóa xếp <strong>tăng dần</strong>?',
      options: [
        { id: 'a', text: 'Duyệt In-order (Con trái → Gốc → Con phải)' },
        {
          id: 'b',
          text: 'Duyệt Pre-order (Gốc → Trái → Phải)',
          wrongReason: 'Pre-order in gốc trước khi in các khóa nhỏ hơn bên trái nên không tăng dần.',
        },
      ],
      correct: 'a',
      explanation: 'Vì mọi khóa bên trái < gốc < mọi khóa bên phải, thăm Trái trước rồi Gốc rồi Phải luôn ra thứ tự tăng dần.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Chuyện gì xảy ra nếu bạn chèn dãy số ĐÃ TĂNG DẦN <code>10, 20, 30, 40, 50</code> vào một BST thường (không tự cân bằng)?',
      options: [
        { id: 'a', text: 'Cây bị lệch hẳn sang nhánh phải như một Linked List dài N → tìm kiếm tụt về O(N)!' },
        {
          id: 'b',
          text: 'BST tự động xoay lại cho cân bằng như Red-Black BST',
          wrongReason: 'BST thường KHÔNG có phép xoay tự cân bằng; hình dáng cây phụ thuộc hoàn toàn vào thứ tự chèn!',
        },
      ],
      correct: 'a',
      explanation: 'Đây chính là điểm yếu chí mạng của BST thường: xấu nhất bị thoái hóa thành O(N).',
    },
  ],
  questions: [
    {
      id: 'bst1',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp trung bình (khi chèn khóa theo thứ tự ngẫu nhiên) và xấu nhất của <code>get</code> / <code>put</code> trên BST thường lần lượt là:',
      options: [
        { id: 'a', text: 'Trung bình: O(log N) (~1.39 lg N) • Xấu nhất: O(N)' },
        {
          id: 'b',
          text: 'Trung bình: O(1) • Xấu nhất: O(log N)',
          wrongReason: 'O(1) là Bảng băm, còn O(log N) xấu nhất là cây cân bằng (Red-Black BST), không phải BST thường.',
        },
      ],
      correct: 'a',
      explanation: 'Chèn ngẫu nhiên lên BST tương đương phép phân hoạch của Quicksort nên chiều cao trung bình là ~1.39 log₂ N.',
    },
    {
      id: 'bst2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các phát biểu ĐÚNG về <strong>BST</strong>:',
      options: [
        { id: 'a', text: 'Mỗi nút có khóa LỚN HƠN mọi nút ở cây con trái và NHỎ HƠN mọi nút ở cây con phải' },
        { id: 'b', text: 'Phần tử nhỏ nhất (<code>min()</code>) nằm ở nút tận cùng bên TRÁI của cây' },
        {
          id: 'c',
          text: 'Xóa Hibbard (<code>delete</code>) trên BST sau hàng triệu lần chèn/xóa ngẫu nhiên vẫn giữ nguyên chiều cao O(log N)',
          wrongReason: 'Sedgewick chỉ ra một sự thật nổi tiếng: xóa Hibbard làm cây mất đối xứng và thoái hóa dần về O(√N)!',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'BST hỗ trợ tự nhiên min/max/floor/ceiling/inorder rất tốt, chỉ thiếu đảm bảo cân bằng ở trường hợp xấu nhất và sau nhiều lần xóa.',
    },
    {
      id: 'bst3',
      level: 'understand',
      type: 'single',
      prompt: 'Trong <strong>Phép xóa Hibbard (Hibbard Deletion)</strong> khi nút cần xóa <code>x</code> có ĐỦ cả 2 con, ta lấy nút nào lên thay thế vị trí của <code>x</code>?',
      options: [
        { id: 'a', text: 'Nút nhỏ nhất bên cây con PHẢI (successor: <code>min(x.right)</code>)' },
        {
          id: 'b',
          text: 'Bất kỳ nút lá nào ở xa nhất',
          wrongReason: 'Chọn nút tùy ý sẽ phá vỡ bất biến Trái < Nút < Phải của BST!',
        },
      ],
      correct: 'a',
      explanation: 'min(x.right) lớn hơn toàn bộ cây con trái của x và nhỏ hơn toàn bộ phần còn lại của cây con phải.',
    },
    {
      id: 'bst4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo BST mặc định <code>50, 30, 70, 20, 40, 60, 80, get 40, inorder</code>. Khi tìm <code>get 40</code> xuất phát từ gốc <code>50</code>, đường đi qua những nút nào (ngăn cách bởi dấu phẩy, ví dụ <code>50, 30, 40</code>)?',
      correct: ['50, 30, 40', '50,30,40'],
      explanation: 'Từ 50 (40 < 50 → trái) tới 30 (40 > 30 → phải) tới đúng 40!',
      demoReplay: {
        demoId: 'bst',
        input: '50, 30, 70, 20, 40, 60, 80, get 40, inorder',
        step: 17,
      },
    },
    {
      id: 'bst5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Vẫn cây BST <code>[50, 30, 70, 20, 40, 60, 80]</code>, giá trị nhỏ nhất (<code>min</code>) nằm ở nút nào?',
      correct: ['20'],
      explanation: 'Đi hết nhánh trái từ 50 → 30 → 20, gặp null nên 20 là nhỏ nhất.',
      demoReplay: {
        demoId: 'bst',
        input: '50, 30, 70, 20, 40, 60, 80, get 40, inorder',
        step: 18,
      },
    },
    {
      id: 'bst6',
      level: 'apply',
      type: 'single',
      prompt: 'Chèn dãy nào sau đây vào BST rỗng sẽ cho cây cân đối cao đúng 3 tầng (tốt nhất) thay vì bị lệch 7 tầng?',
      options: [
        { id: 'a', text: '<code>40, 20, 60, 10, 30, 50, 70</code>' },
        {
          id: 'b',
          text: '<code>10, 20, 30, 40, 50, 60, 70</code>',
          wrongReason: 'Chèn tăng dần sẽ tạo ra dây chuyền lệch sang phải dài 7 nút!',
        },
      ],
      correct: 'a',
      explanation: 'Đưa phần tử trung vị (40) làm gốc trước rồi lần lượt chia đôi giúp cây mọc cân đối hai bên.',
    },
  ],
  exercises: [
    {
      id: 'ex-bst-1',
      difficulty: 'Dễ',
      title: 'Tìm phần tử nhỏ nhất min(Node x) trên BST',
      prompt: 'Viết hàm đệ quy hoặc vòng lặp trả về giá trị khóa nhỏ nhất trong cây BST khác rỗng.',
      starterJava: `public class BstMin {
    static class Node { int key; Node left, right; }

    public static int min(Node root) {
        // TODO: Đi sang left cho tới khi left == null
        return root.key;
    }
}`,
      hints: [
        'Bắt đầu từ `Node curr = root;`.',
        'Trong khi `curr.left != null`, cập nhật `curr = curr.left;`.',
        'Trả về `curr.key`.',
      ],
      solutionJava: `public class BstMin {
    static class Node { int key; Node left, right; }

    public static int min(Node root) {
        Node curr = root;
        while (curr.left != null) {
            curr = curr.left;
        }
        return curr.key;
    }
}`,
      solutionExplanation: 'Mọi phần tử nhỏ hơn luôn nằm ở nhánh trái, nên đi kịch sang trái luôn gặp min trong O(chiều cao cây).',
    },
    {
      id: 'ex-bst-2',
      difficulty: 'Trung bình',
      title: 'Kiểm tra cây nhị phân có phải BST hợp lệ không (Validate BST)',
      prompt: 'Viết hàm kiểm tra một cây nhị phân bất kỳ có thỏa mãn bất biến BST ở MỌI nút hay không (chú ý cả ràng buộc truyền xuống từ ông cha, không chỉ so với cha trực tiếp!).',
      starterJava: `public class ValidateBST {
    static class Node { int key; Node left, right; }

    public static boolean isBST(Node root) {
        return isBST(root, null, null);
    }

    private static boolean isBST(Node x, Integer min, Integer max) {
        // TODO: Kiểm tra x.key > min và x.key < max rồi đệ quy 2 nhánh
        return true;
    }
}`,
      hints: [
        'Nếu `x == null`, trả về `true`.',
        'Nếu `(min != null && x.key <= min)` hoặc `(max != null && x.key >= max)` → `false`.',
        'Đệ quy nhánh trái với `(x.left, min, x.key)` và nhánh phải với `(x.right, x.key, max)`.',
      ],
      solutionJava: `public class ValidateBST {
    static class Node { int key; Node left, right; }

    public static boolean isBST(Node root) {
        return isBST(root, null, null);
    }

    private static boolean isBST(Node x, Integer min, Integer max) {
        if (x == null) return true;
        if (min != null && x.key <= min) return false;
        if (max != null && x.key >= max) return false;
        return isBST(x.left, min, x.key) && isBST(x.right, x.key, max);
    }
}`,
      solutionExplanation: 'Truyền cặp chặn dưới/trên (min, max) theo đường đệ quy giúp bắt cả những nút vi phạm sâu dưới nhánh.',
    },
  ],
};
