//@block:fields Mảng 1-indexed lưu Binary Heap
//@explain: Dùng mảng pq[1..capacity] (bỏ trống ô 0) để công thức tìm cha là k/2 và hai con là 2*k, 2*k+1 trở nên cực kỳ gọn nhẹ.
public class MaxPQ {
    private int[] pq; // pq[1..n]
    private int n;

    public MaxPQ(int capacity) {
        pq = new int[capacity + 1]; //@pq_init
    }

//@block:insert Thêm khóa mới và nổi lên (swim)
//@explain: Đặt phần tử mới vào cuối mảng pq[++n], rồi gọi swim(n) để đẩy dần nó lên trên chừng nào nó còn lớn hơn nút cha k/2.
    public void insert(int x) {
        pq[++n] = x;                //@pq_insert_end
        swim(n);                    //@pq_call_swim
    }

    private void swim(int k) {
        while (k > 1 && pq[k / 2] < pq[k]) { //@pq_swim_cmp
            exch(k / 2, k);         //@pq_swim_swap
            k = k / 2;
        }
    }

//@block:delMax Lấy phần tử lớn nhất và chìm xuống (sink)
//@explain: Giá trị lớn nhất luôn ở gốc pq[1]. Đưa nút cuối pq[n--] lên tạm ở gốc pq[1] rồi gọi sink(1) để đẩy nó chìm xuống đổi chỗ với con lớn hơn cho tới khi khôi phục lại bất biến heap.
    public int delMax() {
        int max = pq[1];            //@pq_del_read
        exch(1, n--);               //@pq_del_swap
        sink(1);                    //@pq_call_sink
        return max;                 //@pq_del_return
    }

    private void sink(int k) {
        while (2 * k <= n) {        //@pq_sink_loop
            int j = 2 * k;
            if (j < n && pq[j] < pq[j + 1]) j++;
            if (pq[k] >= pq[j]) break; //@pq_sink_ok
            exch(k, j);             //@pq_sink_swap
            k = j;
        }
    }

    private void exch(int i, int j) {
        int tmp = pq[i]; pq[i] = pq[j]; pq[j] = tmp;
    }
}
