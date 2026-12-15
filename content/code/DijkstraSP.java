//@block:init Khởi tạo khoảng cách distTo[] = vô cực và nạp đỉnh nguồn s
//@explain: Đặt distTo[s] = 0.0 và mọi đỉnh khác = POSITIVE_INFINITY. Đưa cặp (s, 0.0) vào hàng đợi ưu tiên chỉ số IndexMinPQ.
public class DijkstraSP {
    private DirectedEdge[] edgeTo;
    private double[] distTo;
    private IndexMinPQ<Double> pq;

    public DijkstraSP(EdgeWeightedDigraph G, int s) {
        edgeTo = new DirectedEdge[G.V()];
        distTo = new double[G.V()];
        pq = new IndexMinPQ<>(G.V());
        for (int v = 0; v < G.V(); v++) distTo[v] = Double.POSITIVE_INFINITY;
        distTo[s] = 0.0;                   //@dk_init
        pq.insert(s, 0.0);

//@block:loop Rút đỉnh gần nguồn nhất và giãn mọi cạnh đi ra
//@explain: Mỗi bước rút đỉnh v có distTo[v] nhỏ nhất khỏi pq (khoảng cách tới v lúc này đã tối ưu vĩnh viễn!), rồi gọi relax(e) lên tất cả cạnh e đi ra từ v.
        while (!pq.isEmpty()) {
            int v = pq.delMin();           //@dk_delmin
            for (DirectedEdge e : G.adj(v)) {
                relax(e);
            }
        }
    }

//@block:relax Kỹ thuật giãn cạnh (Edge Relaxation)
//@explain: Kiểm tra nếu đi qua v tới w (distTo[v] + e.weight()) ngắn hơn kỷ lục cũ distTo[w] thì cập nhật distTo[w], ghi edgeTo[w] = e và cập nhật lại hàng đợi ưu tiên pq.
    private void relax(DirectedEdge e) {
        int v = e.from(), w = e.to();
        if (distTo[v] + e.weight() < distTo[w]) { //@dk_relax_ok
            distTo[w] = distTo[v] + e.weight();
            edgeTo[w] = e;
            if (pq.contains(w)) pq.decreaseKey(w, distTo[w]);
            else pq.insert(w, distTo[w]);
        } else {
            // Không cải thiện được distTo[w] → giữ đường cũ //@dk_relax_skip
        }
    }
}
