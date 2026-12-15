//@block:bs Khởi tạo biên tìm kiếm [lo..hi]
//@explain: Bắt đầu tìm trên toàn bộ mảng đã sắp xếp từ lo = 0 đến hi = a.length - 1. Biến mid luôn đứng ở điểm giữa để chia đôi không gian tìm kiếm.
public class BinarySearch {
    public static int indexOf(int[] a, int key) {
        int lo = 0;                          //@bs_init
        int hi = a.length - 1;

//@block:loop Vòng lặp chia đôi loại trừ một nửa mảng
//@explain: Khi lo <= hi: tính mid = lo + (hi - lo) / 2 (viết kiểu này tránh tràn số nguyên). Nếu key < a[mid], loại bỏ toàn bộ nửa phải bằng hi = mid - 1; nếu key > a[mid], loại bỏ nửa trái bằng lo = mid + 1; nếu bằng thì trả về mid.
        while (lo <= hi) {                   //@bs_loop
            int mid = lo + (hi - lo) / 2;    //@bs_mid
            if (key < a[mid]) {
                hi = mid - 1;                //@bs_go_left
            } else if (key > a[mid]) {
                lo = mid + 1;                //@bs_go_right
            } else {
                return mid;                  //@bs_found
            }
        }
        return -1;                           //@bs_not_found
    }
}
