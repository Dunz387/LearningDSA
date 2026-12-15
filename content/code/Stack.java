//@block:fields Khai báo lớp Node và con trỏ đỉnh Stack
//@explain: Mỗi phần tử trong Ngăn xếp được bọc trong một Node gồm dữ liệu (item) và con trỏ next trỏ xuống phần tử bên dưới. Biến first luôn giữ địa chỉ của phần tử trên đỉnh (top), còn n đếm số phần tử hiện có.
public class Stack<Item> {
    private Node first; // Đỉnh của ngăn xếp (phần tử vào sau cùng) //@stack_init
    private int n;      // Số lượng phần tử hiện tại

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

//@block:push Thao tác đẩy phần tử vào đỉnh (push)
//@explain: Để đẩy item mới lên đỉnh: (1) lưu lại đỉnh cũ oldfirst, (2) tạo Node mới làm first, (3) gán dữ liệu và nối first.next về oldfirst, (4) tăng n lên 1. Tất cả mất đúng O(1) phép gán, không cần dịch chuyển mảng.
    public void push(Item item) {
        Node oldfirst = first; //@stack_push_save
        first = new Node();    //@stack_push_new
        first.item = item;
        first.next = oldfirst; //@stack_push_link
        n++;                   //@stack_push_done
    }

//@block:pop Thao tác lấy phần tử khỏi đỉnh (pop)
//@explain: Trước tiên kiểm tra rỗng để tránh lỗi. Sau đó lấy giá trị ở đỉnh first.item, di chuyển first xuống Node tiếp theo (first = first.next), giảm n rồi trả về giá trị. Node cũ không còn tham chiếu sẽ được Java tự dọn (GC).
    public Item pop() {
        if (isEmpty()) { //@stack_pop_check
            throw new IllegalStateException("Ngăn xếp đang rỗng!"); //@stack_pop_error
        }
        Item item = first.item; //@stack_pop_save
        first = first.next;     //@stack_pop_move
        n--;
        return item;            //@stack_pop_return
    }
}
