//@block:dfs Duyệt DFS có hướng kèm phát hiện chu trình
//@explain: Duyệt các cạnh có hướng v -> w bằng DFS. Dùng thêm mảng onStack[] để đánh dấu các đỉnh đang nằm trên nhánh đệ quy hiện tại: nếu đụng lại đỉnh đang onStack[w] == true thì đồ thị CÓ CHU TRÌNH!
public class Topological {
    private boolean[] marked;
    private boolean[] onStack;
    private boolean hasCycle;
    private Stack<Integer> reversePost; // Đảo ngược postorder = Thứ tự Topo

    public Topological(Digraph G) {
        marked = new boolean[G.V()];
        onStack = new boolean[G.V()];
        reversePost = new Stack<>();
        for (int v = 0; v < G.V(); v++) { //@tp_outer
            if (!marked[v] && !hasCycle) {
                dfs(G, v);
            }
        }
    }

//@block:postorder Ghi nhận đỉnh vào Stack khi rời khỏi nhánh DFS (Reverse Postorder)
//@explain: Đỉnh v chỉ được đẩy vào reversePost SAU KHI toàn bộ các đỉnh phụ thuộc đi từ v đã hoàn tất. Nhờ đẩy vào Stack nên khi đọc từ đỉnh Stack ra, v luôn đứng trước các đỉnh sau nó!
    private void dfs(Digraph G, int v) {
        onStack[v] = true;                 //@tp_enter
        marked[v] = true;
        for (int w : G.adj(v)) {
            if (hasCycle) return;
            if (!marked[w]) {              //@tp_go
                dfs(G, w);
            } else if (onStack[w]) {
                hasCycle = true;           //@tp_cycle
                return;
            }
        }
        onStack[v] = false;                //@tp_leave
        reversePost.push(v);               //@tp_push_post
    }
}
