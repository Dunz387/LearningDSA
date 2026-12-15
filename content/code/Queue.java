//@block:fields Khai báo đầu (first) và cuối (last) Hàng đợi
//@explain: Khác với Stack chỉ cần 1 con trỏ đỉnh, Hàng đợi cần 2 con trỏ: first ở đầu hàng để lấy ra (dequeue) và last ở cuối hàng để thêm người mới vào (enqueue).
public class Queue<Item> {
    private Node first; // Đầu hàng đợi (lấy ra tại đây) //@queue_init
    private Node last;  // Cuối hàng đợi (thêm mới vào đây)
    private int n;

    private class Node {
        Item item;
        Node next;
    }

    public boolean isEmpty() {
        return first == null;
    }

    public int size() {
        return n;
    }

//@block:enqueue Thêm phần tử vào cuối hàng (enqueue)
//@explain: Lưu lại nút cuối cũ (oldlast) rồi tạo nút last mới. Trường hợp đặc biệt: nếu hàng đợi đang rỗng, phần tử mới vừa là đầu vừa là cuối (first = last); ngược lại nối oldlast.next = last.
    public void enqueue(Item item) {
        Node oldlast = last;     //@queue_enq_save
        last = new Node();       //@queue_enq_new
        last.item = item;
        last.next = null;
        if (isEmpty()) {         //@queue_enq_empty_check
            first = last;        //@queue_enq_first
        } else {
            oldlast.next = last; //@queue_enq_link
        }
        n++;                     //@queue_enq_done
    }

//@block:dequeue Lấy phần tử ở đầu hàng (dequeue)
//@explain: Lấy giá trị từ first.item rồi cho first tiến sang first.next. Lưu ý trường hợp đặc biệt: nếu sau khi tiến lên mà hàng đợi rỗng (isEmpty()), phải gán last = null để tránh giữ tham chiếu thừa (loitering).
    public Item dequeue() {
        if (isEmpty()) { //@queue_deq_check
            throw new IllegalStateException("Hàng đợi đang rỗng!"); //@queue_deq_error
        }
        Item item = first.item; //@queue_deq_save
        first = first.next;     //@queue_deq_move
        n--;
        if (isEmpty()) {        //@queue_deq_empty_check
            last = null;        //@queue_deq_clear_last
        }
        return item;            //@queue_deq_return
    }
}
