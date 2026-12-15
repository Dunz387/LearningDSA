//@block:entry Tạo mảng phụ aux[] một lần duy nhất
//@explain: Không cấp phát mảng phụ aux[] bên trong đệ quy vì sẽ tốn thêm rất nhiều bộ nhớ và thời gian cấp phát rác; chỉ tạo một lần ngoài sort(int[] a).
public class Merge {
    public static void sort(int[] a) {
        int[] aux = new int[a.length];     //@mg_alloc
        sort(a, aux, 0, a.length - 1);     //@mg_entry
    }

//@block:divide Chia đôi đệ quy [lo..mid] và [mid+1..hi]
//@explain: Chia đoạn [lo..hi] làm hai nửa, đệ quy sắp xếp từng nửa. Mẹo tối ưu của Sedgewick: nếu a[mid] <= a[mid + 1] thì hai nửa đã nối tiếp tự nhiên, có thể bỏ qua bước merge!
    private static void sort(int[] a, int[] aux, int lo, int hi) {
        if (hi <= lo) return;              //@mg_base
        int mid = lo + (hi - lo) / 2;      //@mg_mid
        sort(a, aux, lo, mid);             //@mg_left
        sort(a, aux, mid + 1, hi);         //@mg_right
        merge(a, aux, lo, mid, hi);        //@mg_call_merge
    }

//@block:merge Trộn hai nửa đã sắp xếp vào lại a[lo..hi]
//@explain: Chép a[lo..hi] sang aux[lo..hi]. Dùng 2 con trỏ i (ở nửa trái [lo..mid]) và j (ở nửa phải [mid+1..hi]): ở mỗi vị trí k, chọn phần tử nhỏ hơn giữa aux[i] và aux[j] ghi lại vào a[k].
    private static void merge(int[] a, int[] aux, int lo, int mid, int hi) {
        for (int k = lo; k <= hi; k++) {   //@mg_copy
            aux[k] = a[k];
        }
        int i = lo, j = mid + 1;           //@mg_ptrs
        for (int k = lo; k <= hi; k++) {
            if (i > mid) {
                a[k] = aux[j++];           //@mg_take_right
            } else if (j > hi) {
                a[k] = aux[i++];           //@mg_take_left
            } else if (aux[j] < aux[i]) {
                a[k] = aux[j++];           //@mg_pick_right
            } else {
                a[k] = aux[i++];           //@mg_pick_left
            }
        }
    }
}
