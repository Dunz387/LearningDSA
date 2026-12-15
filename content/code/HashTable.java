//@block:hash Hàm băm chuẩn chuyển khóa bất kỳ về chỉ số [0..M-1]
//@explain: Xóa bit dấu bằng (& 0x7fffffff) để tránh hash âm rồi chia lấy dư cho kích thước bảng M.
public class HashTable<Key, Value> {
    private int m = 7;

    private int hash(Key key) {
        return (key.hashCode() & 0x7fffffff) % m; //@ht_hash
    }

//@block:chaining Phương pháp 1 — Nối dây chuyền (Separate Chaining)
//@explain: Mỗi ô st[i] giữ một danh sách liên kết. Khi đụng độ (cùng hash), ta duyệt dọc danh sách tại st[i] để cập nhật hoặc chèn thêm nút mới vào đầu.
    public void putChaining(Key key, Value val) {
        int i = hash(key);                        //@ht_chain_hash
        // Tìm trong chuỗi st[i]: nếu thấy key thì cập nhật val //@ht_chain_scan
        // Nếu chưa thấy, thêm nút (key, val) mới vào đầu st[i] //@ht_chain_insert
    }

//@block:probing Phương pháp 2 — Dò tuyến tính (Linear Probing)
//@explain: Lưu trực tiếp vào mảng keys[] và vals[] cỡ M > N. Khi ô i đã bị khóa khác chiếm (đụng độ), tăng i = (i + 1) % m cho tới khi gặp đúng key hoặc ô null trống!
    private Key[] keys;
    private Value[] vals;

    public void putProbing(Key key, Value val) {
        int i;
        for (i = hash(key); keys[i] != null; i = (i + 1) % m) { //@ht_probe_loop
            if (keys[i].equals(key)) {            //@ht_probe_hit
                vals[i] = val;
                return;
            }
        }
        keys[i] = key;                            //@ht_probe_place
        vals[i] = val;
    }
}
