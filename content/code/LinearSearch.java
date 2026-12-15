//@block:search Tìm kiếm tuyến tính (Linear Search) trên mảng
//@explain: Duyệt tuần tự từng chỉ số i từ 0 đến a.length - 1. Nếu phần tử a[i] trùng với giá trị cần tìm target thì lập tức trả về chỉ số i; nếu đi hết mảng vẫn không thấy thì trả về -1.
public class LinearSearch {
    public static int indexOf(int[] a, int target) {
        for (int i = 0; i < a.length; i++) { //@ls_loop
            if (a[i] == target) {           //@ls_check
                return i;                   //@ls_found
            }
        }
        return -1;                          //@ls_not_found
    }
}
