//@block:rank Hàm rank(key) đếm số khóa nhỏ hơn key bằng Binary Search
//@explain: Nhờ giữ mảng keys[] luôn sắp xếp tăng dần, hàm rank(key) tìm vị trí chuẩn của key trong O(log N). Nếu key có mặt, rank(key) là chỉ số của nó; nếu chưa có, rank(key) chính là nơi cần chèn nó vào.
public class BinarySearchST<Key extends Comparable<Key>, Value> {
    private Key[] keys;
    private Value[] vals;
    private int n;

    public int rank(Key key) {
        int lo = 0, hi = n - 1;          //@st_rank_init
        while (lo <= hi) {               //@st_rank_loop
            int mid = lo + (hi - lo) / 2;
            int cmp = key.compareTo(keys[mid]); //@st_rank_cmp
            if (cmp < 0) hi = mid - 1;   //@st_rank_left
            else if (cmp > 0) lo = mid + 1; //@st_rank_right
            else return mid;             //@st_rank_hit
        }
        return lo;                       //@st_rank_miss
    }

//@block:get_put Tra cứu O(log N) nhưng Chèn phải dời mảng O(N)
//@explain: get(key) chỉ việc gọi rank(key) và kiểm tra xem keys[i] có khớp không → nhanh O(log N). Nhưng khi put(key, val) một khóa mới, ta phải dời các phần tử từ cuối về i sang phải 1 ô → chậm O(N).
    public Value get(Key key) {
        int i = rank(key);               //@st_get_rank
        if (i < n && keys[i].compareTo(key) == 0) return vals[i]; //@st_get_hit
        return null;                     //@st_get_miss
    }

    public void put(Key key, Value val) {
        int i = rank(key);               //@st_put_rank
        if (i < n && keys[i].compareTo(key) == 0) {
            vals[i] = val;               //@st_put_update
            return;
        }
        for (int j = n; j > i; j--) {    //@st_put_shift
            keys[j] = keys[j - 1];
            vals[j] = vals[j - 1];
        }
        keys[i] = key;                   //@st_put_insert
        vals[i] = val;
        n++;
    }
}
