//@block:rotations Hai phép xoay cục bộ rotateLeft và rotateRight
//@explain: Cây Đỏ-Đen nghiêng trái (LLRB) dùng 2 phép xoay O(1) giữ nguyên thứ tự BST để chỉnh lại liên kết đỏ luôn nghiêng về bên trái và không có 2 liên kết đỏ nối tiếp nhau.
public class RedBlackBST<Key extends Comparable<Key>, Value> {
    private static final boolean RED = true;
    private static final boolean BLACK = false;
    private Node root;

    private class Node {
        Key key; Value val;
        Node left, right;
        boolean color; // màu cạnh từ cha trỏ xuống nút này
        Node(Key key, Value val, boolean color) {
            this.key = key; this.val = val; this.color = color;
        }
    }

    private boolean isRed(Node x) { return x != null && x.color == RED; }

    private Node rotateLeft(Node h) {      //@rb_rotate_left
        Node x = h.right;
        h.right = x.left;
        x.left = h;
        x.color = h.color;
        h.color = RED;
        return x;
    }

    private Node rotateRight(Node h) {     //@rb_rotate_right
        Node x = h.left;
        h.left = x.right;
        x.right = h;
        x.color = h.color;
        h.color = RED;
        return x;
    }

    private void flipColors(Node h) {      //@rb_flip_colors
        h.color = RED;
        h.left.color = BLACK;
        h.right.color = BLACK;
    }

//@block:put Chèn nút đỏ mới và tự cân bằng từ dưới lên
//@explain: Mọi nút mới luôn được gắn bằng cạnh ĐỎ. Trên đường đệ quy quay về: (1) phải đỏ & trái đen → rotateLeft; (2) trái đỏ & trái.trái đỏ → rotateRight; (3) cả trái & phải đều đỏ → flipColors. Cuối cùng ép root luôn màu ĐEN!
    public void put(Key key, Value val) {
        root = put(root, key, val);        //@rb_put_entry
        root.color = BLACK;
    }

    private Node put(Node h, Key key, Value val) {
        if (h == null) return new Node(key, val, RED); //@rb_put_new
        int cmp = key.compareTo(h.key);
        if (cmp < 0) h.left = put(h.left, key, val);   //@rb_put_go
        else if (cmp > 0) h.right = put(h.right, key, val);
        else h.val = val;

        if (isRed(h.right) && !isRed(h.left)) h = rotateLeft(h);     //@rb_fix_left
        if (isRed(h.left) && isRed(h.left.left)) h = rotateRight(h); //@rb_fix_right
        if (isRed(h.left) && isRed(h.right)) flipColors(h);          //@rb_fix_flip
        return h;                                                    //@rb_done
    }
}
