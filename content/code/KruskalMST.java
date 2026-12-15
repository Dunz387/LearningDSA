//@block:sort Sắp xếp tất cả cạnh tăng dần theo trọng số
//@explain: Kruskal đưa toàn bộ cạnh vào hàng đợi ưu tiên nhỏ nhất MinPQ (hoặc sắp tăng dần) rồi xét từng cạnh nhẹ nhất trước.
public class KruskalMST {
    private Queue<Edge> mst = new Queue<>();

    public KruskalMST(EdgeWeightedGraph G) {
        MinPQ<Edge> pq = new MinPQ<>();    //@kr_init
        for (Edge e : G.edges()) pq.insert(e);
        WeightedQuickUnionUF uf = new WeightedQuickUnionUF(G.V());

//@block:greedy Chọn cạnh không tạo chu trình nhờ Union-Find
//@explain: Lấy cạnh nhẹ nhất e = (v, w): nếu uf.connected(v, w) đã là true thì thêm cạnh này sẽ tạo chu trình → bỏ qua! Ngược lại gộp uf.union(v, w) và thêm cạnh vào MST cho tới khi đủ V - 1 cạnh.
        while (!pq.isEmpty() && mst.size() < G.V() - 1) {
            Edge e = pq.delMin();          //@kr_pick
            int v = e.either(), w = e.other(v);
            if (uf.connected(v, w)) {      //@kr_reject_cycle
                continue;
            }
            uf.union(v, w);                //@kr_accept
            mst.enqueue(e);
        }
    }
}
