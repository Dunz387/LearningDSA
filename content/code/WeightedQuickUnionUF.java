//@block:init Khởi tạo N thành phần rời nhau
//@explain: Ban đầu mỗi phần tử i là một cây riêng có kích thước 1: parent[i] = i (tự làm gốc chính mình) và sz[i] = 1.
public class WeightedQuickUnionUF {
    private int[] parent; // parent[i] = cha của nút i
    private int[] sz;     // sz[i] = số phần tử trong cây gốc i
    private int count;    // Số thành phần liên thông còn lại

    public WeightedQuickUnionUF(int n) {
        count = n;
        parent = new int[n];
        sz = new int[n];
        for (int i = 0; i < n; i++) { //@uf_init
            parent[i] = i;
            sz[i] = 1;
        }
    }

//@block:find Tìm gốc đại diện kèm Nén đường đi (Path Compression)
//@explain: Lần theo mảng parent[] cho tới khi gặp nút gốc (p == parent[p]). Dòng parent[p] = parent[parent[p]] làm phẳng cây ngay trên đường đi (halving), giúp những lần tìm sau gần như O(1).
    public int find(int p) {
        while (p != parent[p]) {             //@uf_find_loop
            parent[p] = parent[parent[p]];   //@uf_compress
            p = parent[p];
        }
        return p;                            //@uf_find_root
    }

    public boolean connected(int p, int q) {
        return find(p) == find(q);           //@uf_connected
    }

//@block:union Gộp hai nhóm theo trọng số (Weighted Union)
//@explain: Tìm hai gốc rootP và rootQ. Nếu trùng nhau tức đã nối thông rồi. Ngược lại, luôn gắn gốc của cây có ít nút hơn vào gốc của cây lớn hơn để chiều cao cây không bao giờ vượt quá log2(N).
    public void union(int p, int q) {
        int rootP = find(p);                 //@uf_union_roots
        int rootQ = find(q);
        if (rootP == rootQ) return;          //@uf_already_conn

        if (sz[rootP] < sz[rootQ]) {         //@uf_compare_sz
            parent[rootP] = rootQ;           //@uf_attach_pq
            sz[rootQ] += sz[rootP];
        } else {
            parent[rootQ] = rootP;           //@uf_attach_qp
            sz[rootP] += sz[rootQ];
        }
        count--;                             //@uf_union_done
    }
}
