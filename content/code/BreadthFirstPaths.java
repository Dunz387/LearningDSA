//@block:fields Mảng trạng thái và khoảng cách cho BFS
//@explain: Ngoài marked[] và edgeTo[] giống DFS, BFS có thêm mảng distTo[v] lưu số cạnh ngắn nhất từ đỉnh nguồn s đến v, giúp trả lời ngay khoảng cách ít bước nhất.
public class BreadthFirstPaths {
    private boolean[] marked;
    private int[] edgeTo;
    private int[] distTo;
    private final int s;

    public BreadthFirstPaths(Graph G, int s) {
        marked = new boolean[G.V()];
        edgeTo = new int[G.V()];
        distTo = new int[G.V()];
        for (int v = 0; v < G.V(); v++) {
            distTo[v] = Integer.MAX_VALUE;
        }
        this.s = s;
        bfs(G, s); //@bfs_start
    }

//@block:bfs Vòng lặp duyệt theo từng lớp bằng Queue
//@explain: Đưa đỉnh s vào hàng đợi Queue trước (distTo[s] = 0). Ở mỗi bước, lấy đỉnh v ở đầu hàng đợi ra, kiểm tra mọi hàng xóm w: nếu w chưa thăm thì đánh dấu NGAY LẬP TỨC, lưu edgeTo[w] = v, distTo[w] = distTo[v] + 1 rồi cho w vào cuối hàng đợi.
    private void bfs(Graph G, int s) {
        Queue<Integer> q = new Queue<>();
        marked[s] = true;                  //@bfs_init_s
        distTo[s] = 0;
        q.enqueue(s);                      //@bfs_enqueue_s

        while (!q.isEmpty()) {             //@bfs_loop
            int v = q.dequeue();           //@bfs_dequeue
            for (int w : G.adj(v)) {       //@bfs_neighbors
                if (!marked[w]) {          //@bfs_check_unmarked
                    edgeTo[w] = v;         //@bfs_record
                    distTo[w] = distTo[v] + 1;
                    marked[w] = true;      //@bfs_mark_w
                    q.enqueue(w);          //@bfs_enqueue_w
                }
            }
        }
    }

//@block:query Truy vấn đường đi ngắn nhất từ s đến v
//@explain: Nhờ cơ chế Queue duyệt hết khoảng cách k trước khi sang k + 1, đường đi tìm được luôn có ít cạnh nhất có thể.
    public boolean hasPathTo(int v) {
        return marked[v];
    }

    public int distTo(int v) {
        return distTo[v];
    }
}
