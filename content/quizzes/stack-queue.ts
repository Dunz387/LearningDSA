import { LessonQuizPack } from '../../src/components/quiz';

export const STACK_QUEUE_QUIZ: LessonQuizPack = {
  quizId: 'stack-queue',
  lessonId: '1-1-stack-queue',
  checks: [
    {
      id: 'chk1',
      level: 'understand',
      type: 'single',
      prompt:
        'Trên một Ngăn xếp (Stack) ban đầu rỗng, sau chuỗi lệnh <code>push(10)</code>, <code>push(20)</code>, <code>pop()</code>, <code>push(30)</code>, phần tử nào đang nằm ở đỉnh (<code>first</code>)?',
      options: [
        {
          id: 'a',
          text: '10',
          wrongReason: '10 được đưa vào đầu tiên nên nằm dưới đáy ngăn xếp, không phải trên đỉnh.',
        },
        {
          id: 'b',
          text: '20',
          wrongReason: '20 đã bị lấy ra bởi lệnh pop() ngay sau khi push(20).',
        },
        {
          id: 'c',
          text: '30',
        },
      ],
      correct: 'c',
      explanation:
        'Sau push(10) → [10], push(20) → [10, 20], pop() lấy 20 → còn [10], push(30) → [10, 30]. Đỉnh ngăn xếp hiện tại là 30.',
    },
    {
      id: 'chk2',
      level: 'understand',
      type: 'single',
      prompt:
        'Trong <code>ResizingArrayStack</code>, vì sao chỉ nên thu hẹp mảng xuống một nửa khi số phần tử <code>N == s.length / 4</code> (25%) thay vì <code>N == s.length / 2</code> (50%)?',
      options: [
        {
          id: 'a',
          text: 'Vì Java không cho phép cấp phát mảng mới có kích thước chia hết cho 2',
          wrongReason: 'Java hoàn toàn cho phép tạo mảng với mọi kích thước nguyên dương.',
        },
        {
          id: 'b',
          text: 'Để tránh hiện tượng dao động (thrashing) tốn O(N) mỗi lần push-pop liên tiếp quanh ngưỡng 50%',
        },
        {
          id: 'c',
          text: 'Vì thu hẹp ở 25% giúp tiết kiệm nhiều RAM hơn so với thu hẹp ở 50%',
          wrongReason: 'Thực tế thu hẹp ở 25% giữ mảng hơi rộng hơn (tối đa gấp 4 lần N), đổi lấy việc đảm bảo O(1) khấu hao.',
        },
      ],
      correct: 'b',
      explanation:
        'Nếu vừa nhân đôi ở 100% mà thu đôi ngay ở 50%, chuỗi thao tác push-pop xen kẽ ngay tại ngưỡng sẽ bắt chép toàn bộ mảng ở MỌI thao tác (O(N²)). Ngưỡng 25% tạo vùng đệm để mỗi lần resize cách nhau ít nhất N/2 bước.',
    },
  ],
  questions: [
    {
      id: 'sq1',
      level: 'remember',
      type: 'single',
      prompt: 'Quy tắc hoạt động cốt lõi của Ngăn xếp (Stack) và Hàng đợi (Queue) lần lượt là gì?',
      options: [
        {
          id: 'a',
          text: 'Stack: LIFO (Vào sau ra trước); Queue: FIFO (Vào trước ra trước)',
        },
        {
          id: 'b',
          text: 'Stack: FIFO (Vào trước ra trước); Queue: LIFO (Vào sau ra trước)',
          wrongReason: 'Bạn bị đảo ngược hai khái niệm: xếp hàng mua trà sữa là Queue (FIFO), chồng đĩa là Stack (LIFO).',
        },
        {
          id: 'c',
          text: 'Cả hai đều là LIFO, chỉ khác cách đặt tên hàm',
          wrongReason: 'Queue luôn phục vụ người đến trước (first) thay vì người đến sau cùng.',
        },
      ],
      correct: 'a',
      explanation: 'Stack tuân theo LIFO (Last-In First-Out), còn Queue tuân theo FIFO (First-In First-Out).',
    },
    {
      id: 'sq2',
      level: 'remember',
      type: 'single',
      prompt: 'Độ phức tạp thời gian trường hợp xấu nhất (worst-case) của <code>push()</code> và <code>pop()</code> trên Stack cài bằng Danh sách liên kết (Linked List) là bao nhiêu?',
      options: [
        {
          id: 'a',
          text: 'O(1) cho cả hai thao tác',
        },
        {
          id: 'b',
          text: 'O(1) khấu hao, nhưng xấu nhất là O(N)',
          wrongReason: 'Đây là độ phức tạp của Resizing Array Stack (khi phải nhân đôi mảng), không phải Linked List Stack.',
        },
        {
          id: 'c',
          text: 'O(N) vì phải duyệt từ đầu tới cuối danh sách',
          wrongReason: 'Stack chỉ thêm và xóa ngay tại đầu danh sách qua con trỏ first nên không cần duyệt.',
        },
      ],
      correct: 'a',
      explanation: 'Linked-list Stack chỉ gán lại vài tham chiếu tại con trỏ first nên mọi thao tác push/pop đều luôn mất O(1) ở mọi trường hợp.',
    },
    {
      id: 'sq3',
      level: 'understand',
      type: 'multi',
      prompt: 'Chọn TẤT CẢ các phát biểu ĐÚNG về <code>Queue</code> cài bằng Danh sách liên kết:',
      options: [
        {
          id: 'a',
          text: 'Cần duy trì hai con trỏ <code>first</code> (đầu hàng) và <code>last</code> (cuối hàng)',
        },
        {
          id: 'b',
          text: 'Khi <code>dequeue()</code> lấy ra phần tử cuối cùng làm hàng đợi rỗng, phải gán <code>last = null</code>',
        },
        {
          id: 'c',
          text: 'Thao tác <code>enqueue()</code> mất O(N) nếu không dùng mảng',
          wrongReason: 'Nhờ có con trỏ last giữ sẵn địa chỉ nút cuối, enqueue() chỉ việc nối oldlast.next = last trong O(1).',
        },
        {
          id: 'd',
          text: 'Cả <code>enqueue()</code> và <code>dequeue()</code> đều chạy trong O(1)',
        },
      ],
      correct: ['a', 'b', 'd'],
      explanation: 'Queue cần hai đầu first và last để vừa thêm cuối vừa lấy đầu trong O(1), đồng thời lưu ý gán last = null khi hàng về rỗng.',
    },
    {
      id: 'sq4',
      level: 'understand',
      type: 'single',
      prompt: 'Trong cài đặt Stack bằng mảng, nếu hàm <code>pop()</code> chỉ viết <code>return s[--N];</code> mà quên gán <code>s[N] = null;</code>, vấn đề gì sẽ xảy ra?',
      options: [
        {
          id: 'a',
          text: 'Code không biên dịch được trong Java',
          wrongReason: 'Code vẫn biên dịch và trả về đúng giá trị bình thường.',
        },
        {
          id: 'b',
          text: 'Lỗi Loitering: mảng vẫn giữ tham chiếu tới đối tượng đã pop khiến Garbage Collector không thể thu hồi RAM',
        },
        {
          id: 'c',
          text: 'Lần push() tiếp theo sẽ ghi sai vị trí trong mảng',
          wrongReason: 'N đã giảm đi 1 nên push() vẫn ghi đè đúng vào s[N], vấn đề chỉ nằm ở phần bộ nhớ chưa bị ghi đè.',
        },
      ],
      correct: 'b',
      explanation: 'Mảng s[] vẫn chứa địa chỉ của đối tượng cũ ở ô N, khiến Java tưởng đối tượng đó còn đang được dùng (loitering) và giữ lại trong RAM.',
    },
    {
      id: 'sq5',
      level: 'apply',
      type: 'fill',
      prompt:
        'Thực hiện chuỗi thao tác trong mô phỏng: <code>push 10, push 25, push 40, pop</code>. Giá trị nào được lệnh <code>pop</code> trả về?',
      correct: ['40'],
      explanation: 'Theo nguyên tắc LIFO, 40 được đưa vào sau cùng nên sẽ là phần tử đầu tiên bị pop() lấy ra.',
      demoReplay: {
        demoId: 'stack-queue',
        input: 'push 10, push 25, push 40, pop, enqueue 10, enqueue 25, dequeue',
        step: 11,
      },
    },
    {
      id: 'sq6',
      level: 'apply',
      type: 'fill',
      prompt:
        'Thực hiện chuỗi thao tác trên Hàng đợi (Queue): <code>enqueue A, enqueue B, enqueue C, dequeue, enqueue D</code>. Chữ cái nào đang đứng ở ĐẦU hàng đợi (<code>first</code>)?',
      correct: ['B', 'b'],
      explanation:
        'Sau 3 lần enqueue có [A, B, C]. Lệnh dequeue() lấy A ra ở đầu hàng, còn [B, C]. Thêm D vào cuối được [B, C, D], nên phần tử đầu hàng là B.',
      demoReplay: {
        demoId: 'stack-queue',
        input: 'enqueue A, enqueue B, enqueue C, dequeue, enqueue D',
        step: 15,
      },
    },
    {
      id: 'sq7',
      level: 'apply',
      type: 'single',
      prompt:
        'Áp dụng thuật toán hai ngăn xếp của Dijkstra để tính biểu thức <code>( 1 + ( ( 2 + 3 ) * ( 4 * 5 ) ) )</code>. Khi gặp dấu <code>)</code> đầu tiên (ngay sau số <code>3</code>), chương trình sẽ pop gì để tính?',
      options: [
        {
          id: 'a',
          text: 'Pop toán tử <code>+</code> và hai giá trị <code>3, 2</code> → tính <code>2 + 3 = 5</code> rồi đẩy <code>5</code> vào Stack giá trị',
        },
        {
          id: 'b',
          text: 'Pop toán tử <code>*</code> và giá trị <code>3, 4</code>',
          wrongReason: 'Lúc gặp dấu ngoặc đóng đầu tiên, biểu thức mới quét đến số 3, chưa hề đọc tới dấu * hay số 4.',
        },
        {
          id: 'c',
          text: 'Pop toán tử <code>+</code> và giá trị <code>1, 2</code>',
          wrongReason: '1 đã vào Stack từ sớm nhưng nằm bên dưới 2 và 3; quy tắc LIFO lấy hai số gần nhất là 3 và 2.',
        },
      ],
      correct: 'a',
      explanation: 'Mỗi khi gặp dấu ")", Dijkstra lấy 1 toán tử trên đỉnh ops và 2 toán hạng trên đỉnh vals để thực hiện phép tính rồi đẩy kết quả lại vào vals.',
    },
  ],
  exercises: [
    {
      id: 'ex-sq-1',
      difficulty: 'Dễ',
      title: 'Kiểm tra dấu ngoặc hợp lệ (Balanced Parentheses)',
      prompt:
        'Viết hàm <code>boolean isBalanced(String s)</code> nhận vào chuỗi chỉ gồm các ký tự <code>( ) [ ] { }</code> và trả về <code>true</code> nếu các cặp ngoặc đóng mở đúng thứ tự (ví dụ <code>{[()]}</code> là <code>true</code>, còn <code>([)]</code> là <code>false</code>).',
      starterJava: `import java.util.ArrayDeque;
import java.util.Deque;

public class Brackets {
    public static boolean isBalanced(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        // TODO: Duyệt từng ký tự c trong s.toCharArray()
        return false;
    }
}`,
      hints: [
        'Khi gặp ngoặc mở "(", "[", "{", hãy đẩy (push) ký tự đó vào stack.',
        'Khi gặp ngoặc đóng, trước tiên kiểm tra xem stack có rỗng không — nếu rỗng thì chắc chắn sai (false).',
        'Pop ngoặc mở trên đỉnh stack ra và kiểm tra xem có khớp cặp với ngoặc đóng hiện tại không. Kết thúc vòng lặp, chuỗi hợp lệ khi stack.isEmpty().',
      ],
      solutionJava: `import java.util.ArrayDeque;
import java.util.Deque;

public class Brackets {
    public static boolean isBalanced(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if ((c == ')' && open != '(') ||
                    (c == ']' && open != '[') ||
                    (c == '}' && open != '{')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }
}`,
      solutionExplanation:
        'Mỗi ngoặc mở gần nhất phải được đóng đầu tiên — đó chính xác là quy tắc LIFO của Stack. Độ phức tạp thời gian O(N), không gian O(N).',
    },
    {
      id: 'ex-sq-2',
      difficulty: 'Trung bình',
      title: 'Cài đặt Queue bằng hai Stack',
      prompt:
        'Hãy cài đặt lớp <code>QueueWithTwoStacks&lt;Item&gt;</code> chỉ dùng bên trong 2 ngăn xếp (<code>inbox</code> và <code>outbox</code>) sao cho <code>enqueue</code> và <code>dequeue</code> đều đạt độ phức tạp trung bình (khấu hao) <code>O(1)</code>.',
      starterJava: `public class QueueWithTwoStacks<Item> {
    private Stack<Item> inbox = new Stack<>();
    private Stack<Item> outbox = new Stack<>();

    public void enqueue(Item item) {
        // TODO
    }

    public Item dequeue() {
        // TODO
        return null;
    }
}`,
      hints: [
        'Khi enqueue(item), chỉ cần đẩy thẳng vào inbox.',
        'Nếu outbox rỗng khi gọi dequeue(), hãy pop toàn bộ phần tử từ inbox đẩy sang outbox — thứ tự sẽ bị đảo ngược thành FIFO!',
        'Chỉ chuyển từ inbox sang outbox khi outbox đã RỖNG hoàn toàn. Mỗi phần tử chỉ bị di chuyển tối đa 1 lần nên chi phí khấu hao là O(1).',
      ],
      solutionJava: `public class QueueWithTwoStacks<Item> {
    private Stack<Item> inbox = new Stack<>();
    private Stack<Item> outbox = new Stack<>();

    public boolean isEmpty() {
        return inbox.isEmpty() && outbox.isEmpty();
    }

    public void enqueue(Item item) {
        inbox.push(item);
    }

    public Item dequeue() {
        if (isEmpty()) {
            throw new IllegalStateException("Hàng đợi rỗng!");
        }
        if (outbox.isEmpty()) {
            while (!inbox.isEmpty()) {
                outbox.push(inbox.pop());
            }
        }
        return outbox.pop();
    }
}`,
      solutionExplanation:
        'Đảo ngược một Stack bằng cách đổ sang Stack thứ hai sẽ biến phần tử nằm sâu nhất (vào đầu tiên) lên trên đỉnh outbox. Mỗi phần tử được push vào inbox (1 lần), chuyển sang outbox (tối đa 1 lần) và pop ra (1 lần) → tối đa 3 thao tác/phần tử, tức O(1) khấu hao.',
    },
  ],
};
