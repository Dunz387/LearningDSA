//@block:outer Vòng lặp ngoài chọn vị trí i
//@explain: Ở mỗi lượt i, đoạn [0..i-1] đã cố định đúng thứ tự. Ta mặc định min = i rồi quét đoạn [i+1..N-1] để tìm phần tử nhỏ nhất thực sự.
public class Selection {
    public static void sort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n; i++) {       //@sel_outer
            int min = i;                    //@sel_init_min

//@block:scan Tìm phần tử nhỏ nhất và đổi về a[i]
//@explain: Duyệt j từ i + 1 tới cuối mảng: nếu a[j] < a[min] thì cập nhật min = j. Sau vòng trong, đổi chỗ a[i] và a[min] đưa phần tử nhỏ nhất về đúng vị trí i.
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[min]) {        //@sel_compare
                    min = j;                //@sel_update_min
                }
            }
            int tmp = a[i];                 //@sel_swap
            a[i] = a[min];
            a[min] = tmp;
        }
    }
}
