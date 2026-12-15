//@block:node Cấu trúc nút Node của BST
//@explain: Mỗi Node lưu một cặp key-val, tham chiếu con trái left (mọi khóa nhỏ hơn), con phải right (mọi khóa lớn hơn) và biến count đếm tổng số nút trong cây con.
public class BST<Key extends Comparable<Key>, Value> {
    private Node root;

    private class Node {
        Key key;
        Value val;
        Node left, right;
        int count;
        Node(Key key, Value val) { this.key = key; this.val = val; this.count = 1; }
    }

//@block:get Tìm kiếm get(key) bằng đệ quy/vòng lặp
//@explain: Xuất phát từ root: nếu nhỏ hơn thì rẽ trái, lớn hơn thì rẽ phải, bằng thì trả về val. Chi phí tỉ lệ với chiều sâu của nút (~1.39 lg N trung bình).
    public Value get(Key key) {
        Node x = root;                     //@bst_get_start
        while (x != null) {
            int cmp = key.compareTo(x.key); //@bst_get_cmp
            if (cmp < 0) x = x.left;       //@bst_get_left
            else if (cmp > 0) x = x.right; //@bst_get_right
            else return x.val;             //@bst_get_found
        }
        return null;                       //@bst_get_null
    }

//@block:put Chèn mới hoặc cập nhật bằng đệ quy put(x, key, val)
//@explain: Khi chạm nhánh null, trả về new Node(key, val) để nút cha tự nối vào. Nếu khóa đã tồn tại thì ghi đè x.val.
    public void put(Key key, Value val) {
        root = put(root, key, val);        //@bst_put_entry
    }

    private Node put(Node x, Key key, Value val) {
        if (x == null) return new Node(key, val); //@bst_put_new
        int cmp = key.compareTo(x.key);
        if (cmp < 0) x.left = put(x.left, key, val);   //@bst_put_left
        else if (cmp > 0) x.right = put(x.right, key, val); //@bst_put_right
        else x.val = val;                              //@bst_put_update
        return x;
    }
}
