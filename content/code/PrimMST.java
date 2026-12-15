//@block:visit Đánh dấu đỉnh v thuộc cây MST và nạp các cạnh kề vào MinPQ
//@explain: Thuật toán Prim (phiên bản Lazy) mở rộng một cây duy nhất từ đỉnh 0. Mỗi khi thêm đỉnh v vào cây, ta đẩy mọi cạnh nối v tới các đỉnh chưa thuộc cây vào MinPQ.
public class PrimMST {
    private boolean[] marked;
    private Queue<Edge> mst = new Queue<>();
    private MinPQ<Edge> pq = new MinPQ<>();

    public PrimMST(EdgeWeightedGraph G) {
        marked = new boolean[G.V()];
        visit(G, 0);                       //@pr_start

//@block:loop Chọn cạnh nhẹ nhất vượt lát cắt sang đỉnh mới
//@explain: Lấy cạnh nhẹ nhất (v, w) từ MinPQ: nếu CẢ hai đầu đều đã thuộc cây (marked[v] && marked[w]) thì cạnh đó lỗi thời → bỏ qua. Ngược lại thêm cạnh vào MST rồi gọi visit lên đầu mút còn chưa thăm!
        while (!pq.isEmpty() && mst.size() < G.V() - 1) {
            Edge e = pq.delMin();          //@pr_pick
            int v = e.either(), w = e.other(v);
            if (marked[v] && marked[w]) {  //@pr_skip
                continue;
            }
            mst.enqueue(e);                //@pr_accept
            if (!marked[v]) visit(G, v);
            if (!marked[w]) visit(G, w);
        }
    }

    private void visit(EdgeWeightedGraph G, int v) {
        marked[v] = true;                  //@pr_visit
        for (Edge e : G.adj(v)) {
            if (!marked[e.other(v)]) pq.insert(e);
        }
    }
}
