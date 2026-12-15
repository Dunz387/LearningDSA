//@block:linear Ví dụ O(N): một vòng lặp đơn
//@explain: Vòng lặp chạy i từ 0 tới n - 1 thực hiện đúng n phép kiểm tra. Khi n tăng gấp đôi, số bước tăng đúng gấp đôi — đây là tốc độ tuyến tính O(N).
public class BigOExamples {
    public static int maxElement(int[] a) {
        int max = a[0];                    //@bo_linear_init
        for (int i = 1; i < a.length; i++) { //@bo_linear_loop
            if (a[i] > max) {              //@bo_linear_update
                max = a[i];
            }
        }
        return max;                        //@bo_linear_done
    }

//@block:quadratic Ví dụ O(N^2): hai vòng lặp lồng nhau (đếm cặp)
//@explain: Với mỗi i, biến j lại chạy từ i + 1 tới n - 1. Tổng số cặp kiểm tra là N*(N - 1)/2 ≈ N^2 / 2. Khi N tăng 10 lần, thời gian tăng tới 100 lần!
    public static int countEqualPairs(int[] a) {
        int count = 0;                          //@bo_quad_init
        for (int i = 0; i < a.length; i++) {    //@bo_quad_outer
            for (int j = i + 1; j < a.length; j++) { //@bo_quad_inner
                if (a[i] == a[j]) {             //@bo_quad_match
                    count++;
                }
            }
        }
        return count;                           //@bo_quad_done
    }
}
