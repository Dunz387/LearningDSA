//@block:entry Hàm khởi động và xáo trộn ngẫu nhiên
//@explain: Bước sống còn của Quicksort chuẩn Sedgewick là xáo trộn ngẫu nhiên mảng trước khi chia để trị. Việc này đảm bảo xác suất gặp mảng đã sắp xếp (trường hợp xấu nhất O(N^2)) gần như bằng 0.
public class Quick {
    public static void sort(int[] a) {
        // Xáo trộn ngẫu nhiên (Knuth shuffle) để tránh O(N^2) //@qs_shuffle
        sort(a, 0, a.length - 1); //@qs_entry
    }

//@block:recursive Hàm đệ quy chia để trị sort(a, lo, hi)
//@explain: Nếu đoạn đang xét chỉ còn 0 hoặc 1 phần tử (hi <= lo) thì mặc nhiên đã có thứ tự, dừng đệ quy. Ngược lại, gọi partition để đưa chốt về đúng vị trí j, rồi đệ quy nửa trái [lo..j-1] và nửa phải [j+1..hi].
    private static void sort(int[] a, int lo, int hi) {
        if (hi <= lo) return;          //@qs_base
        int j = partition(a, lo, hi);  //@qs_call_partition
        sort(a, lo, j - 1);            //@qs_recurse_left
        sort(a, j + 1, hi);            //@qs_recurse_right
    }

//@block:partition Hàm phân hoạch Hoare partition(a, lo, hi)
//@explain: Chọn a[lo] làm chốt (pivot). Con trỏ i quét từ trái sang tìm phần tử >= chốt; con trỏ j quét từ phải về tìm phần tử <= chốt. Khi cả hai dừng mà i < j thì hoán đổi a[i] và a[j]. Khi i >= j, thoát vòng lặp và đổi chỗ chốt a[lo] với a[j] để đưa chốt về đúng vị trí cuối cùng j.
    private static int partition(int[] a, int lo, int hi) {
        int i = lo, j = hi + 1;        //@qs_part_init
        int pivot = a[lo];             //@qs_pivot
        while (true) {
            while (a[++i] < pivot) {   //@qs_scan_i
                if (i == hi) break;
            }
            while (pivot < a[--j]) {   //@qs_scan_j
                if (j == lo) break;
            }
            if (i >= j) break;         //@qs_cross_check
            exch(a, i, j);             //@qs_swap_ij
        }
        exch(a, lo, j);                //@qs_swap_pivot
        return j;                      //@qs_part_return
    }

    private static void exch(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
