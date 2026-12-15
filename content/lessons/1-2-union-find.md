---
id: 1-2-union-find
title: "1.2 Union-Find (Disjoint Set)"
chapter: "Chương 1: Cấu trúc dữ liệu cơ bản"
pdf: "15UnionFind.pdf"
order: 2
---

:::prereq Bạn cần biết trước
- Hiểu cách dùng mảng `int[]` lưu chỉ số và khái niệm đồ thị/kết nối cơ bản.
:::

:::goals Sau bài này bạn sẽ...
- Giải được bài toán **tính liên thông động ([[connected|Dynamic Connectivity]])** bằng cấu trúc **[[union-find|Union-Find]]**.
- Hiểu quá trình tiến hóa từ **Quick-Find** (`O(N²)`), **Quick-Union** tới **Weighted Quick-Union + [[path compression|Nén đường đi]]** đạt gần như **`O(1)`** mỗi thao tác!
- Ứng dụng Union-Find vào kiểm tra chu trình, bài toán mạng lưới máy tính và thuật toán Kruskal sau này.
:::

## 1. Tại sao cần Union-Find?

:::why Kiểm tra hai điểm có thông nhau không giữa hàng triệu kết nối liên tục
Hãy nghĩ tới mạng lưới bạn bè trên Facebook, mạng cáp quang toàn cầu, hay xử lý ảnh: cứ mỗi giây có hàng nghìn cạnh nối mới `union(p, q)` được thêm vào, đồng thời hệ thống cần trả lời tức thì `connected(p, q)`: *"Máy p và máy q có truyền tin tới nhau được chưa?"*. Nếu chạy lại DFS/BFS mỗi lần hỏi thì quá chậm; **Union-Find** giải quyết việc gộp nhóm và hỏi nhóm trong chưa tới 5 bước!
:::

## 2. Tiến hóa 4 thế hệ thuật toán Union-Find

Trong `15UnionFind.pdf`, Sedgewick dẫn dắt qua 4 phiên bản từ chậm đến siêu nhanh:
1. **Quick-Find (Dùng mảng `id[]`)**: Gán cùng một giá trị `id[p] == id[q]` cho các phần tử cùng nhóm. `connected()` chỉ mất `O(1)`, nhưng `union(p, q)` phải duyệt cả mảng đổi tất cả phần tử có `id == id[p]` thành `id[q]` → **`O(N)` mỗi union** (`O(N²)` cho `N` lệnh → quá chậm!).
2. **Quick-Union (Rừng cây `parent[]`)**: Coi mỗi nhóm là một cây, `parent[i]` chỉ tới cha của `i` (nút gốc tự trỏ chính mình: `parent[r] == r`). Khi `union(p, q)`, chỉ việc cho gốc của `p` trỏ vào gốc của `q`! Tuy nhiên, nếu nối lệch mãi thành một sợi dây dài, cây có thể cao tới `N`, làm `find()` vẫn chậm `O(N)`.
3. **Weighted Quick-Union (Gắn theo kích thước `sz[]`)**: Lưu thêm mảng `sz[root]` đếm số nút trong mỗi cây. Khi gộp 2 cây khác gốc, **luôn gắn cây NHỎ hơn làm con của cây LỚN hơn**. Nhờ vậy, chiều cao cây **không bao giờ vượt quá `log₂ N`**!
4. **Weighted Quick-Union + [[path compression|Path Compression]]**: Trong lúc đi tìm gốc `find(p)`, tiện tay bẻ con trỏ `parent[p] = parent[parent[p]]` (halving) để san phẳng cây ngay lập tức!

:::figure union-find-trees | Weighted Quick-Union giữ cây nông (≤ log₂ N), còn Path Compression san phẳng gần như 1 tầng.
:::

## 3. Cơ chế hoạt động từng bước

1. **Khởi tạo `N` nhóm rời nhau**: `parent[i] = i`, `sz[i] = 1`, `count = N`.
2. **Tìm gốc `find(p)`**: Lặp `while (p != parent[p])`, bẻ ngắn đường đi `parent[p] = parent[parent[p]]` rồi leo lên `p = parent[p]`.
3. **Kiểm tra thông nhau `connected(p, q)`**: Kiểm tra `find(p) == find(q)`.
4. **Gộp nhóm `union(p, q)`**:
   - Tìm `rootP = find(p)` và `rootQ = find(q)`. Nếu bằng nhau → đã thông sẵn, thoát!
   - So sánh `sz[rootP]` và `sz[rootQ]`: gắn gốc nhỏ vào gốc lớn, cộng dồn `sz` cho gốc lớn và giảm `count--`.

## 4. Chạy tay trên giấy

:::trace Thực hiện chuỗi union trên N = 6 đỉnh (0..5): 0-1, 2-3, 0-2, 4-5, 1-4
| Lệnh | `rootP`, `rootQ` | Gốc mới sau gộp | `sz` gốc mới | `count` còn lại |
| --- | --- | --- | --- | --- |
| Ban đầu | — | Mỗi đỉnh tự làm gốc | `sz = [1,1,1,1,1,1]` | `6` |
| `union(0, 1)` | `0 (sz=1)`, `1 (sz=1)` | `0` (`parent[1]=0`) | `sz[0] = 2` | `5` |
| `union(2, 3)` | `2 (sz=1)`, `3 (sz=1)` | `2` (`parent[3]=2`) | `sz[2] = 2` | `4` |
| `union(0, 2)` | `0 (sz=2)`, `2 (sz=2)` | `0` (`parent[2]=0`) | `sz[0] = 4` | `3` |
| `union(4, 5)` | `4 (sz=1)`, `5 (sz=1)` | `4` (`parent[5]=4`) | `sz[4] = 2` | `2` |
| `union(1, 4)` | `find(1)=0 (sz=4)`, `find(4)=4 (sz=2)` | **`0`** (vì cây 4 nhỏ hơn!) | `sz[0] = 6` | **`1`** |
:::

:::check union-find:chk1
:::

## 5. Mô phỏng trực quan Weighted Quick-Union

Quan sát cách các cây nhỏ tự động gắn vào gốc cây lớn hơn và bảng `parent[i] | sz[i]` bên phải nháy cập nhật từng bước:

:::demo union-find | Trực quan hóa Weighted Quick-Union & Path Compression
:::

## 6. Giải thích code Java từng khối

:::codewalk WeightedQuickUnionUF.java
:::

:::check union-find:chk2
:::

## 7. Phân tích độ phức tạp

| Thuật toán | Khởi tạo | `union` | `find` / `connected` | Chi phí `M` lệnh trên `N` đỉnh |
| --- | --- | --- | --- | --- |
| Quick-Find | `O(N)` | `O(N)` | `O(1)` | `O(M · N)` (quá chậm!) |
| Quick-Union | `O(N)` | `O(N)` xấu nhất | `O(N)` xấu nhất | `O(M · N)` |
| Weighted Quick-Union | `O(N)` | `O(log N)` | `O(log N)` | `O(N + M log N)` |
| **Weighted + Path Compression** | `O(N)` | **`O(α(N))` (~ hằng số)** | **`O(α(N))` (~ hằng số)** | **`O(N + M α(N))`** |

*(Hàm Ackermann nghịch đảo `α(N)` tăng chậm đến mức với mọi `N ≤ 10^80` số nguyên tử trong vũ trụ, `α(N) ≤ 5`!)*

## 8. So sánh: Khi nào dùng Union-Find vs DFS/BFS?

:::compare Union-Find vs DFS/BFS
- Dùng **Union-Find** khi các cạnh mới được **thêm dần liên tục** và bạn chỉ cần trả lời nhanh 2 câu hỏi: *"2 đỉnh có cùng nhóm không?"* hoặc *"còn bao nhiêu thành phần?"* (như trong thuật toán Kruskal tìm Cây khung nhỏ nhất).
- Dùng **DFS/BFS** khi đồ thị đã dựng xong hoặc bạn cần biết **đường đi cụ thể gồm những đỉnh nào** đi qua để tới đích (Union-Find không lưu đường đi nguyên bản do cây đã bị gắn lại & nén).
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi kinh điển khi code Union-Find
1. **Nối thẳng `parent[p] = q` thay vì nối hai GỐC `parent[rootP] = rootQ`**: Làm đứt liên kết giữa `p` với nhóm cũ của nó! Luôn phải tìm `rootP = find(p)` và `rootQ = find(q)` rồi mới nối.
2. **Quên kiểm tra `if (rootP == rootQ) return;`**: Nếu không kiểm tra, bạn sẽ cộng nhầm `sz[rootP] += sz[rootP]` (gấp đôi kích thước giả) và giảm nhầm biến `count--`!
3. **So sánh độ sâu/kích thước ngược chiều**: Hãy nhớ *"gắn cây bé bám vào cây lớn"* — `if (sz[rootP] < sz[rootQ]) { parent[rootP] = rootQ; sz[rootQ] += sz[rootP]; }`.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz union-find
:::

## 11. Tổng kết bài học

Bạn đã nắm trọn cấu trúc **Union-Find** từ phiên bản ngây thơ đến **Weighted Quick-Union + Path Compression (`O(α(N))`)**. Đây cũng chính là công cụ giúp thuật toán Kruskal (Bài 4.3) phát hiện chu trình trong tích tắc!
