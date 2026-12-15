import { LessonQuizPack } from '../../src/components/quiz';

export const ARRAY_LIST_QUIZ: LessonQuizPack = {
  quizId: 'array-linked-list',
  lessonId: '0-3-array-linked-list',
  checks: [
    {
      id: 'chk1',
      level: 'remember',
      type: 'single',
      prompt: 'Tại sao đọc phần tử <code>a[500]</code> trong mảng mất <code>O(1)</code> nhưng đọc nút thứ 500 trong Danh sách liên kết đơn mất <code>O(N)</code>?',
      options: [
        {
          id: 'a',
          text: 'Mảng nằm liền kề nên CPU tính thẳng địa chỉ RAM; Linked List rời rạc nên phải lần theo từng con trỏ next từ đầu',
        },
        {
          id: 'b',
          text: 'Vì Linked List không lưu số nguyên',
          wrongReason: 'Linked List lưu được mọi kiểu dữ liệu.',
        },
      ],
      correct: 'a',
      explanation: 'Truy cập ngẫu nhiên (random access) là ưu thế tuyệt đối của mảng nhờ vị trí ô nhớ liên tiếp.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt: 'Nếu giữ sẵn tham chiếu tới nút <code>p</code> trong Linked List, việc chèn một nút mới ngay SAU <code>p</code> tốn độ phức tạp bao nhiêu?',
      options: [
        {
          id: 'a',
          text: 'O(1) — chỉ đổi 2 tham chiếu newNode.next = p.next và p.next = newNode',
        },
        {
          id: 'b',
          text: 'O(N) vì phải dịch các nút phía sau sang phải',
          wrongReason: 'Chỉ mảng mới phải dời phần tử; Linked List không cần dịch chuyển các nút sau.',
        },
      ],
      correct: 'a',
      explanation: 'Khi đã nắm sẵn nút p, chỉ cần sửa đúng 2 liên kết next là xong trong O(1).',
    },
  ],
  questions: [
    {
      id: 'al1',
      level: 'remember',
      type: 'single',
      prompt: 'Thao tác nào sau đây Mảng làm NHANH HƠN hẳn Linked List (tính khi đã có đủ sức chứa)?',
      options: [
        {
          id: 'a',
          text: 'Đọc/ghi phần tử ở vị trí bất kỳ <code>a[i]</code> trong O(1)',
        },
        {
          id: 'b',
          text: 'Chèn phần tử vào vị trí đầu tiên (index 0)',
          wrongReason: 'Chèn vào index 0 của mảng tốn O(N) dời ô, còn Linked List chỉ mất O(1).',
        },
        {
          id: 'c',
          text: 'Mở rộng kích thước vô hạn mà không bao giờ phải cấp phát lại',
          wrongReason: 'Mảng có kích thước cố định, đầy thì phải cấp mảng mới và copy O(N).',
        },
      ],
      correct: 'a',
      explanation: 'Mảng cho phép truy cập chỉ số i tức thì O(1) và tận dụng tốt bộ nhớ đệm CPU (cache locality).',
    },
    {
      id: 'al2',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ nhược điểm của Danh sách liên kết đơn so với Mảng:',
      options: [
        {
          id: 'a',
          text: 'Tốn thêm bộ nhớ phụ cho mỗi Node để lưu tham chiếu <code>next</code> và object overhead',
        },
        {
          id: 'b',
          text: 'Không truy cập ngẫu nhiên O(1) theo chỉ số được (không dùng được Binary Search trực tiếp)',
        },
        {
          id: 'c',
          text: 'Chèn vào đầu danh sách rất chậm',
          wrongReason: 'Chèn đầu danh sách liên kết cực nhanh: O(1).',
        },
      ],
      correct: ['a', 'b'],
      explanation: 'Linked List đánh đổi thêm RAM cho con trỏ next và mất quyền truy cập ngẫu nhiên theo chỉ số.',
    },
    {
      id: 'al3',
      level: 'understand',
      type: 'single',
      prompt: 'Khi muốn xóa nút <code>first</code> khỏi đầu Danh sách liên kết đơn trong Java, ta viết dòng nào?',
      options: [
        {
          id: 'a',
          text: '<code>first = first.next;</code>',
        },
        {
          id: 'b',
          text: '<code>first.next = first;</code>',
          wrongReason: 'Viết như vậy tạo vòng lặp tự trỏ chính nó và làm mất phần đuôi danh sách!',
        },
      ],
      correct: 'a',
      explanation: 'Cho con trỏ đầu first nhảy sang nút thứ hai sẽ tách nút cũ ra khỏi chuỗi.',
    },
    {
      id: 'al4',
      level: 'apply',
      type: 'fill',
      prompt:
        'Chạy demo với <code>10, 20, 30, 40 | pos=0 | val=99</code>. Mảng phải thực hiện bao nhiêu lần dời phần tử sang phải trước khi ghi số <code>99</code> vào <code>a[0]</code>?',
      correct: ['4'],
      explanation: 'Cả 4 phần tử hiện có (40, 30, 20, 10) đều phải lùi sang phải 1 ô → 4 lần dịch chuyển.',
      demoReplay: {
        demoId: 'array-linked-list',
        input: '10, 20, 30, 40 | pos=0 | val=99',
        step: 5,
      },
    },
    {
      id: 'al5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Nếu vẫn mảng <code>10, 20, 30, 40</code> nhưng chèn vào vị trí <code>pos=2</code>, mảng phải dời bao nhiêu phần tử sang phải?',
      correct: ['2'],
      explanation: 'Chỉ hai phần tử đứng từ chỉ số 2 trở đi là 30 và 40 phải lùi sang phải → 2 lần dời.',
      demoReplay: {
        demoId: 'array-linked-list',
        input: '10, 20, 30, 40 | pos=2 | val=55',
        step: 3,
      },
    },
    {
      id: 'al6',
      level: 'apply',
      type: 'single',
      prompt: 'Bạn đang viết chương trình phát nhạc cần liên tục: (1) chèn/xóa bài hát ở giữa danh sách khi đang nắm con trỏ và (2) không cần nhảy bằng chỉ số ngẫu nhiên. Nên chọn gì?',
      options: [
        {
          id: 'a',
          text: 'Danh sách liên kết (đặc biệt Doubly Linked List)',
        },
        {
          id: 'b',
          text: 'Mảng kích thước cố định',
          wrongReason: 'Mảng cố định không mở rộng được và chèn/xóa giữa phải dời O(N).',
        },
      ],
      correct: 'a',
      explanation: 'Doubly Linked List cho phép nối/cắt nút ngay tại vị trí con trỏ trong O(1).',
    },
  ],
  exercises: [
    {
      id: 'ex-al-1',
      difficulty: 'Dễ',
      title: 'Tính tổng giá trị các nút trong Linked List',
      prompt: 'Viết hàm <code>int sumList(Node head)</code> duyệt danh sách liên kết từ <code>head</code> tới <code>null</code> và tính tổng mọi <code>item</code>.',
      starterJava: `public class ListSum {
    static class Node { int item; Node next; }

    public static int sumList(Node head) {
        // TODO: Lặp while (curr != null) và đi tới curr = curr.next
        return 0;
    }
}`,
      hints: [
        'Tạo biến `Node curr = head;` và `int sum = 0;`.',
        'Trong vòng `while (curr != null)`, cộng `sum += curr.item;`.',
        'Đừng quên tiến `curr = curr.next;` để tránh lặp vô tận!',
      ],
      solutionJava: `public class ListSum {
    static class Node { int item; Node next; }

    public static int sumList(Node head) {
        int sum = 0;
        for (Node curr = head; curr != null; curr = curr.next) {
            sum += curr.item;
        }
        return sum;
    }
}`,
      solutionExplanation: 'Duyệt qua đúng N nút một lần duy nhất → O(N) thời gian, O(1) bộ nhớ phụ.',
    },
    {
      id: 'ex-al-2',
      difficulty: 'Trung bình',
      title: 'Đảo ngược Danh sách liên kết tại chỗ (Reverse Linked List)',
      prompt: 'Viết hàm <code>Node reverse(Node head)</code> đảo ngược chiều toàn bộ các mũi tên <code>next</code> trong <code>O(N)</code> thời gian và <code>O(1)</code> bộ nhớ phụ.',
      starterJava: `public class ReverseList {
    static class Node { int item; Node next; }

    public static Node reverse(Node head) {
        Node prev = null;
        Node curr = head;
        // TODO: Dùng biến tạm next trước khi bẻ curr.next = prev
        return prev;
    }
}`,
      hints: [
        'Trước khi sửa `curr.next`, hãy lưu lại phần đuôi bằng `Node next = curr.next;`.',
        'Bẻ ngược liên kết: `curr.next = prev;`.',
        'Dịch cả hai con trỏ tiến lên: `prev = curr; curr = next;`. Khi `curr == null`, `prev` chính là head mới.',
      ],
      solutionJava: `public class ReverseList {
    static class Node { int item; Node next; }

    public static Node reverse(Node head) {
        Node prev = null;
        Node curr = head;
        while (curr != null) {
            Node next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
      solutionExplanation: 'Kỹ thuật 3 con trỏ (prev, curr, next) đảo toàn bộ danh sách chỉ với O(1) bộ nhớ phụ.',
    },
  ],
};
