---
id: 4-4-shortest-paths
title: "4.4 Đường đi ngắn nhất (Dijkstra & Bellman-Ford)"
chapter: "Chương 4: Thuật toán đồ thị"
pdf: "44ShortestPaths.pdf"
order: 4
---

:::prereq Bạn cần biết trước
- **BFS (Bài 4.1)**, **Sắp xếp Topo trên DAG (Bài 4.2)** và **Hàng đợi ưu tiên (Bài 2.3)**.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu thao tác lõi **[[edge relaxation|Giãn cạnh (Edge Relaxation)]]** và cây đường đi ngắn nhất `distTo[]`, `edgeTo[]`.
- Thành thạo **[[Dijkstra|Thuật toán Dijkstra]]** (`O(E log V)`) cho đồ thị trọng số không âm và biết tương tác truy ngược `pathTo(v)`.
- Phân biệt rõ khi nào cần **AcyclicSP** (`O(V + E)` cho DAG) và **[[Bellman-Ford]]** (`O(V · E)` cho cạnh trọng số âm & phát hiện **[[negative cycle|chu trình âm]]**).
:::

## 1. Tại sao BFS chưa đủ khi bản đồ có độ dài đường?

:::why GPS và Google Maps luôn tính theo thời gian / số km thực tế!
Ở Bài 4.1, **BFS** tìm được đường *ít ngã tư nhất*, nhưng thực tế một đường đi qua **3 ngã tư** dài tổng cộng `2 km` rõ ràng nhanh hơn đi thẳng **1 cạnh** cao tốc kẹt xe mất `15 km`! Khi mỗi cạnh có hướng đều gắn trọng số chi phí `weight`, ta cần thuật toán **Đường đi ngắn nhất (Shortest Paths)**!
:::

## 2. Khái niệm cốt lõi: Giãn cạnh (`Edge Relaxation`)

Tưởng tượng bạn đang giữ một kỷ lục đường ngắn nhất tới đỉnh `v` là `distTo[v]`. Bất chợt bạn thử đi vòng sang đỉnh `u` (có kỷ lục `distTo[u]`) rồi men theo cạnh `u → v` độ dài `w`. Nếu:
`distTo[u] + w < distTo[v]`
→ Bạn vừa tìm được đường tắt mới ngon hơn! Ta lập tức hạ `distTo[v] = distTo[u] + w` và cập nhật người dẫn đường `edgeTo[v] = u`. Thao tác đó gọi là **[[edge relaxation|giãn cạnh (Edge Relaxation)]]**.

:::figure sp-relaxation | Giãn cạnh u → v: nếu distTo[u] + weight < distTo[v] thì cập nhật ngay kỷ lục đường đi mới tới v.
:::

## 3. Cơ chế hoạt động của Dijkstra từng bước

**[[Dijkstra]]** (tương tự ý tưởng Prim, nhưng thay vì cạnh ngắn nhất nối vào cây thì chọn đỉnh có **tổng khoảng cách từ nguồn `distTo[v]` nhỏ nhất**):
1. Khởi tạo `distTo[s] = 0.0`, mọi đỉnh khác `distTo[v] = ∞`. Đưa `(s, 0.0)` vào `IndexMinPQ`.
2. Trong khi hàng đợi ưu tiên `pq` chưa rỗng:
   - Rút đỉnh `v` có **`distTo[v]` nhỏ nhất** khỏi `pq` (nhờ mọi trọng số `≥ 0`, đường tới `v` lúc này **không bao giờ có thể ngắn hơn nữa** → chốt vĩnh viễn!).
   - Gọi `relax(e)` lên **tất cả các cạnh đi ra từ `v`**: nếu giảm được `distTo[w]`, cập nhật `distTo[w]`, `edgeTo[w] = v`, và cập nhật khóa của `w` trong `pq` (`decreaseKey` hoặc `insert`).

## 4. Chạy tay trên giấy

:::trace Chạy Dijkstra từ s = 0: 0→1(4), 0→2(2), 2→1(1), 1→3(5), 2→3(8), 2→4(10), 3→4(2), 3→5(6), 4→5(3)
| Bước | Đỉnh rút từ PQ (`v`) | Các cạnh giãn và cập nhật mới | Bảng `distTo[0..5]` sau bước |
| --- | --- | --- | --- |
| 0 | (Khởi tạo `s=0`) | — | `[0, ∞, ∞, ∞, ∞, ∞]` |
| 1 | **`0`** (`d=0`) | `0→1`: `distTo[1]=4`; `0→2`: `distTo[2]=2` | `[0, 4, 2, ∞, ∞, ∞]` |
| 2 | **`2`** (`d=2`) | **`2→1`: `2+1=3 < 4` → cập nhật `distTo[1]=3`!**; `2→3`: `10`; `2→4`: `12` | `[0, 3, 2, 10, 12, ∞]` |
| 3 | **`1`** (`d=3`) | **`1→3`: `3+5=8 < 10` → cập nhật `distTo[3]=8`!** | `[0, 3, 2, 8, 12, ∞]` |
| 4 | **`3`** (`d=8`) | **`3→4`: `8+2=10 < 12` → `distTo[4]=10`!**; `3→5`: `14` | `[0, 3, 2, 8, 10, 14]` |
| 5 | **`4`** (`d=10`) | **`4→5`: `10+3=13 < 14` → `distTo[5]=13`!** | **`[0, 3, 2, 8, 10, 13]`** |
| 6 | **`5`** (`d=13`) | Không còn cạnh ra → Kết thúc! | Đường tới `5`: **`0→2→1→3→4→5` (`13`)** |
:::

:::check shortest-paths:chk1
:::

## 5. Mô phỏng trực quan Dijkstra & Tương tác `pathTo(v)`

Quan sát cách Dijkstra liên tục cải thiện (`relax`) giá trị `distTo[]` qua những đường vòng rẻ hơn (như `0→2→1` rẻ hơn `0→1`). **Mẹo:** Sau khi chạy xong, hãy **bấm trực tiếp vào bất kỳ đỉnh nào** trên hình để vẽ đường đi ngắn nhất `pathTo(v)`!

:::demo shortest-paths | Trực quan hóa Dijkstra & Kỹ thuật giãn cạnh
:::

## 6. Giải thích code Java từng khối

:::codewalk DijkstraSP.java
:::

:::check shortest-paths:chk2
:::

## 7. Khi đồ thị có Trọng số ÂM: AcyclicSP & Bellman-Ford

Dijkstra **THẤT BẠI** nếu có cạnh trọng số âm! Trong `44ShortestPaths.pdf`, Sedgewick cung cấp 2 giải pháp thay thế chuẩn xác:
1. **AcyclicSP (`O(V + E)`) — Khi đồ thị là DAG (không có chu trình)**: Chỉ cần sắp xếp các đỉnh theo **thứ tự Topo (Bài 4.2)** rồi giãn toàn bộ cạnh đi ra từ từng đỉnh đúng theo thứ tự đó! Chạy siêu nhanh `O(V + E)` và xử lý hoàn hảo **cả trọng số âm** (cũng như tìm *Đường đi dài nhất / Critical Path Method* bằng cách đảo dấu trọng số!).
2. **[[Bellman-Ford]] (`O(V · E)`) — Đồ thị tổng quát có trọng số âm**: Thực hiện `V - 1` lượt giãn TOÀN BỘ `E` cạnh (hoặc dùng phiên bản Queue tối ưu). Nếu sau `V - 1` lượt vẫn còn cạnh giãn được nữa → đồ thị chắc chắn chứa **[[negative cycle|chu trình âm]]** (ứng dụng kinh điển tìm cơ hội chênh lệch tỉ giá *Arbitrage* trên thị trường ngoại hối!).

## 8. Bảng tổng kết chọn thuật toán Đường đi ngắn nhất

:::compare Chọn đúng thuật toán Shortest Path cho từng loại đồ thị
| Loại đồ thị | Thuật toán tối ưu | Thời gian chạy | Trọng số âm? |
| --- | --- | --- | --- |
| Không trọng số (mọi cạnh = 1) | **BFS** (Bài 4.1) | `O(V + E)` | Không |
| Trọng số không âm (`w ≥ 0`) | **Dijkstra (`IndexMinPQ`)** | **`O(E log V)`** | Không |
| Đồ thị có hướng không chu trình (DAG) | **AcyclicSP (Topo + Relax)** | **`O(V + E)`** | **Có!** |
| Đồ thị tổng quát có cạnh âm | **Bellman-Ford** | `O(V · E)` | **Có + Phát hiện chu trình âm!** |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi kinh điển khi giải bài toán Đường đi ngắn nhất
1. **Chạy Dijkstra trên đồ thị có cạnh âm**: Dù code không báo lỗi, kết quả `distTo[]` có thể sai âm thầm vì Dijkstra không xét lại đỉnh đã rút ra khỏi PQ!
2. **Dùng kiểu `int` cộng khoảng cách vô cực `Integer.MAX_VALUE + weight`**: Gây **tràn số sang số âm (`-2147483...`)**, khiến điều kiện `distTo[v] + w < distTo[w]` đúng sai bậy! Luôn kiểm tra `distTo[v] != INF` trước khi cộng (hoặc dùng `Double.POSITIVE_INFINITY`).
3. **Nhầm cạnh vô hướng khi dùng Dijkstra**: Nếu đường đi 2 chiều, nhớ thêm **cả hai cạnh có hướng** `u→v` và `v→u` cùng trọng số.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz shortest-paths
:::

## 11. Tổng kết bài học & Hoàn tất toàn khóa!

Xin chúc mừng! Với **Dijkstra**, **AcyclicSP** và **Bellman-Ford**, bạn đã đi qua trọn vẹn **18 bài học xuyên suốt 5 chương** của giáo trình *Algorithms 4th Edition* bằng tiếng Việt trực quan. Hãy bấm **Đánh dấu hoàn thành** và xem lại tổng kết tại trang **Tiến độ** nhé!
