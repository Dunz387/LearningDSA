//@block:arrayInsert Chèn phần tử vào đầu/giữa Mảng: O(N)
//@explain: Vì các ô nhớ của mảng nằm liền kề nhau, muốn chèn giá trị mới vào vị trí pos, ta phải dịch lần lượt tất cả các phần tử từ cuối về pos sang phải 1 ô trước khi ghi đè a[pos].
public class ArrayVsList {
    public static void insertAt(int[] a, int size, int pos, int val) {
        for (int i = size; i > pos; i--) { //@al_arr_shift
            a[i] = a[i - 1];
        }
        a[pos] = val;                      //@al_arr_write
    }

//@block:listInsert Chèn đầu / sau một nút trên Linked List: O(1)
//@explain: Danh sách liên kết không cần dời bất kỳ phần tử nào trong RAM. Chỉ cần tạo Node mới, trỏ newNode.next vào nút đứng sau rồi cập nhật liên kết trước đó — tốn đúng 2 phép gán O(1).
    private static class Node {
        int item;
        Node next;
        Node(int item, Node next) { this.item = item; this.next = next; }
    }

    public static Node insertFront(Node first, int val) {
        Node oldFirst = first;                //@al_list_save
        first = new Node(val, oldFirst);      //@al_list_link
        return first;                         //@al_list_done
    }
}
