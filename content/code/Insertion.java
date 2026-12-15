//@block:outer Duyệt từng phần tử mới a[i]
//@explain: Giả sử đoạn [0..i-1] bên trái đã có thứ tự tương đối. Ta lấy a[i] để tìm chỗ đứng thích hợp bên trái.
public class Insertion {
    public static void sort(int[] a) {
        int n = a.length;
        for (int i = 1; i < n; i++) {             //@ins_outer

//@block:shift Chèn lùi a[j] sang trái cho tới đúng chỗ
//@explain: So sánh a[j] với phần tử ngay trước nó a[j - 1]: nếu a[j] < a[j - 1] thì hoán đổi và giảm j. Ngay khi gặp phần tử ≤ a[j] thì dừng sớm — nhờ vậy mảng gần xếp sẵn chạy chỉ O(N)!
            for (int j = i; j > 0 && a[j] < a[j - 1]; j--) { //@ins_compare
                int tmp = a[j];           //@ins_swap
                a[j] = a[j - 1];
                a[j - 1] = tmp;
            }
        }
    }
}
