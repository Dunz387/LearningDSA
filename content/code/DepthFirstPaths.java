//@block:fields Mảng đánh dấu và truy vết đường đi cho DFS
//@explain: DFS dùng hai mảng cỡ V: marked[v] ghi nhận đỉnh v đã được thăm chưa (tránh đi vòng vô tận), và edgeTo[w] lưu đỉnh cha đã dẫn tới w để sau này truy ngược lại đường đi tới đỉnh xuất phát s.
public class DepthFirstPaths {
    private boolean[] marked; // marked[v] = đã đi tới v từ s chưa?
    private int[] edgeTo;     // edgeTo[v] = đỉnh ngay trước v trên đường từ s
    private final int s;      // Đỉnh xuất phát

    public DepthFirstPaths(Graph G, int s) {
        marked = new boolean[G.V()];
        edgeTo = new int[G.V()];
        this.s = s;
        dfs(G, s); //@dfs_start
    }

//@block:dfs Thủ tục đệ quy tìm kiếm theo chiều sâu (DFS)
//@explain: Khi tới đỉnh v: (1) đánh dấu marked[v] = true, (2) duyệt từng hàng xóm w trong danh sách kề G.adj(v), (3) nếu w chưa thăm thì ghi nhận cha edgeTo[w] = v rồi lập tức đệ quy đi sâu vào w.
    private void dfs(Graph G, int v) {
        marked[v] = true;            //@dfs_mark
        for (int w : G.adj(v)) {     //@dfs_neighbors
            if (!marked[w]) {        //@dfs_check_unmarked
                edgeTo[w] = v;       //@dfs_set_edge
                dfs(G, w);           //@dfs_recurse
            }
        }
    }

//@block:pathto Truy vết đường đi từ s tới v bằng Stack
//@explain: Nếu v chưa được đánh dấu thì không có đường đi. Ngược lại, đi ngược từ v theo edgeTo[x] về tới s rồi đẩy vào Stack để đảo ngược thứ tự cho đúng chiều s -> v.
    public boolean hasPathTo(int v) {
        return marked[v];
    }

    public Iterable<Integer> pathTo(int v) {
        if (!hasPathTo(v)) return null;
        Stack<Integer> path = new Stack<>();
        for (int x = v; x != s; x = edgeTo[x]) {
            path.push(x);
        }
        path.push(s);
        return path;
    }
}
