import { LessonQuizPack } from '../../src/components/quiz';

export const BALANCED_TREES_QUIZ: LessonQuizPack = {
  quizId: 'balanced-trees',
  lessonId: '3-3-balanced-trees',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Trong <strong>Red-Black BST nghiêng trái (LLRB)</strong> của Sedgewick, liên kết màu ĐỎ dùng để làm gì?',
      options: [
        { id: 'a', text: 'Gói hai nút 2-node thành một nút 3-node của Cây 2-3, và liên kết đỏ chỉ được phép nghiêng sang TRÁI' },
        {
          id: 'b',
          text: 'Đánh dấu các nút chuẩn bị bị xóa khỏi cây',
          wrongReason: 'Cạnh đỏ mô phỏng mối nối nội bộ bên trong một 3-node của Cây 2-3.',
        },
      ],
      correct: 'a',
      explanation: 'Mỗi cây LLRB tương ứng 1-1 với một cây 2-3 cân bằng hoàn hảo!',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Khi chèn nút mới vào <code>RedBlackBST</code>, cạnh nối từ cha xuống nút mới ban đầu luôn mang màu gì?',
      options: [
        { id: 'a', text: 'Màu ĐỎ (tức ghép vào nút 2-node/3-node hiện có để giữ nguyên số cạnh đen tới mọi lá)' },
        {
          id: 'b',
          text: 'Màu ĐEN',
          wrongReason: 'Nếu thêm cạnh ĐEN mới vào một nhánh, độ sâu đen hoàn hảo bị phá vỡ ngay lập tức!',
        },
      ],
      correct: 'a',
      explanation: 'Chèn bằng cạnh ĐỎ giữ nguyên Perfect Black Balance, sau đó dùng xoay/đổi màu sửa lại quy tắc cục bộ.',
    },
  ],
  questions: [
    {
      id: 'rb1',
      level: 'remember',
      type: 'single',
      prompt: 'Chiều cao tối đa của một <strong>Red-Black BST</strong> chứa <code>N</code> nút là bao nhiêu?',
      options: [
        { id: 'a', text: '≤ 2 log₂ N (đảm bảo mọi thao tác tìm/chèn đều O(log N) xấu nhất!)' },
        {
          id: 'b',
          text: 'Có thể tới N nếu chèn tăng dần',
          wrongReason: 'Cây Đỏ–Đen chống lại hoàn toàn hiện tượng bị lệch ngay cả khi bạn chèn 1, 2, 3, ..., N!',
        },
      ],
      correct: 'a',
      explanation: 'Vì mọi đường từ gốc tới lá có cùng số cạnh đen và không có 2 cạnh đỏ liên tiếp, đường dài nhất tối đa gấp đôi đường ngắn nhất.',
    },
    {
      id: 'rb2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ 3 phép sửa sai cục bộ xuất hiện ở cuối hàm <code>put</code> của LLRB theo đúng thứ tự:',
      options: [
        { id: 'a', text: '1. Nếu con phải ĐỎ và con trái ĐEN → gọi <code>rotateLeft(h)</code>' },
        { id: 'b', text: '2. Nếu con trái ĐỎ và cháu trái-trái ĐỎ → gọi <code>rotateRight(h)</code>' },
        { id: 'c', text: '3. Nếu CẢ hai con trái và phải đều ĐỎ → gọi <code>flipColors(h)</code>' },
      ],
      correct: ['a', 'b', 'c'],
      explanation: 'Chỉ đúng 3 câu lệnh `if` nối tiếp này biến một BST thường thành cấu trúc cân bằng hoàn hảo — được dùng trong Java `TreeMap` / `TreeSet`!',
    },
    {
      id: 'rb3',
      level: 'understand',
      type: 'single',
      prompt: 'Tại sao kết thúc hàm <code>put(key, val)</code>, ta luôn ép <code>root.color = BLACK;</code>?',
      options: [
        { id: 'a', text: 'Khi flipColors đẩy màu đỏ lên tới root, root đổi thành đen tương đương cây tăng chiều cao đen thêm 1 tầng' },
        {
          id: 'b',
          text: 'Chỉ để trang trí màu cho dễ nhìn',
          wrongReason: 'Ép root màu đen đánh dấu việc tách nút gốc 4-node thành hai 2-node con và một gốc mới — làm chiều cao đen của cây tăng đồng đều +1.',
        },
      ],
      correct: 'a',
      explanation: 'Đó là cách duy nhất làm cây LLRB mọc cao thêm 1 tầng đen từ phía gốc lên!',
    },
    {
      id: 'rb4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo với chuỗi tăng dần <code>10, 20, 30, 40, 50, 25, 15</code>. Khi chèn khóa <code>20</code> vào cây chỉ có gốc <code>10</code> (tạo cạnh đỏ lệch phải), thuật toán dùng phép xoay nào để đưa <code>20</code> lên làm gốc (viết <code>rotateLeft</code> hoặc <code>rotateRight</code>)?',
      correct: ['rotateLeft', 'rotateleft'],
      explanation: '20 > 10 nằm ở con phải màu đỏ và con trái null (đen) → bắt buộc gọi rotateLeft(10)!',
      demoReplay: {
        demoId: 'red-black',
        input: '10, 20, 30, 40, 50, 25, 15',
        step: 2,
      },
    },
    {
      id: 'rb5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Trong demo <code>10, 20, 30, 40, 50, 25, 15</code>, ngay sau khi chèn xong <code>30</code> và tách nút cân bằng, khóa nào nằm ở nút GỐC (root) của cây?',
      correct: ['20'],
      explanation: 'Sau khi 30 nối phải đỏ của 10 → rotateLeft(10) thành 20-10-30? Khoan: 10 chèn vào 20(root) bên trái đỏ, 30 bên phải đỏ → flipColors(20) → gốc là 20!',
      demoReplay: {
        demoId: 'red-black',
        input: '10, 20, 30, 40, 50, 25, 15',
        step: 5,
      },
    },
    {
      id: 'rb6',
      level: 'apply',
      type: 'single',
      prompt: 'Trong thư viện chuẩn Java, lớp nào được cài đặt bằng Cây Đỏ–Đen (Red-Black Tree)?',
      options: [
        { id: 'a', text: '<code>java.util.TreeMap</code> và <code>java.util.TreeSet</code>' },
        {
          id: 'b',
          text: '<code>java.util.HashMap</code>',
          wrongReason: 'HashMap dùng Bảng băm (chỉ chuyển từng ngăn quá đông sang Red-Black Tree từ Java 8 để chống đụng độ xấu nhất).',
        },
      ],
      correct: 'a',
      explanation: 'TreeMap giữ khóa có thứ tự và đảm bảo O(log N) xấu nhất nhờ Red-Black Tree.',
    },
  ],
  exercises: [
    {
      id: 'ex-rb-1',
      difficulty: 'Dễ',
      title: 'Viết phép xoay trái rotateLeft(Node h)',
      prompt: 'Hoàn thiện hàm <code>rotateLeft(Node h)</code> xoay con phải màu đỏ <code>x = h.right</code> lên thay thế vị trí của <code>h</code>.',
      starterJava: `public class RbRotate {
    static final boolean RED = true;
    static class Node { int key; Node left, right; boolean color; }

    public static Node rotateLeft(Node h) {
        Node x = h.right;
        // TODO: Chuyển x.left sang làm h.right, đặt h thành x.left và cập nhật màu
        return x;
    }
}`,
      hints: [
        'Đưa cây con giữa `x.left` sang `h.right = x.left;`.',
        'Đặt `x.left = h;` để đưa `x` lên trên.',
        'Chuyển màu cũ của `h` cho `x`: `x.color = h.color; h.color = RED;`.',
      ],
      solutionJava: `public class RbRotate {
    static final boolean RED = true;
    static class Node { int key; Node left, right; boolean color; }

    public static Node rotateLeft(Node h) {
        Node x = h.right;
        h.right = x.left;
        x.left = h;
        x.color = h.color;
        h.color = RED;
        return x;
    }
}`,
      solutionExplanation: 'Mất đúng O(1) phép gán con trỏ và giữ nguyên thứ tự BST `h.left < h < x.left < x < x.right`.',
    },
    {
      id: 'ex-rb-2',
      difficulty: 'Trung bình',
      title: 'Kiểm tra độ cao đen đồng nhất (Black-Height Check)',
      prompt: 'Viết hàm đệ quy trả về số cạnh đen từ <code>x</code> xuống mọi nút lá; nếu phát hiện hai nhánh có số cạnh đen khác nhau thì trả về <code>-1</code>.',
      starterJava: `public class BlackHeight {
    static class Node { Node left, right; boolean red; }

    public static int blackHeight(Node x) {
        if (x == null) return 0;
        // TODO: Đệ quy 2 nhánh; nếu bằng -1 hoặc lệch nhau trả về -1
        return 0;
    }
}`,
      hints: [
        'Tính `int lh = blackHeight(x.left);` và `int rh = blackHeight(x.right);`.',
        'Nếu `lh == -1 || rh == -1 || lh != rh` → `return -1;`.',
        'Trả về `lh + (x.red ? 0 : 1)` (chỉ nút ĐEN mới cộng 1 vào chiều cao đen).',
      ],
      solutionJava: `public class BlackHeight {
    static class Node { Node left, right; boolean red; }

    public static int blackHeight(Node x) {
        if (x == null) return 0;
        int lh = blackHeight(x.left);
        int rh = blackHeight(x.right);
        if (lh == -1 || rh == -1 || lh != rh) return -1;
        return lh + (x.red ? 0 : 1);
    }
}`,
      solutionExplanation: 'Kiểm tra trực tiếp bất biến Perfect Black Balance của Cây Đỏ–Đen trong O(N).',
    },
  ],
};
