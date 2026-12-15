---
id: 4-2-directed-graphs
title: "4.2 Đồ thị có hướng & Sắp xếp Topo"
chapter: "Chương 4: Thuật toán đồ thị"
pdf: "42DirectedGraphs.pdf"
order: 2
---

:::prereq Bạn cần biết trước
- **DFS trên đồ thị vô hướng (Bài 4.1)** và cách hoạt động của **Stack (Bài 1.1)**.
:::

:::goals Sau bài này bạn sẽ...
- Biểu diễn được **đồ thị có hướng ([[digraph|Digraph]])** và hiểu sự khác nhau về chiều cạnh so với đồ thị vô hướng.
- Phát hiện **chu trình có hướng (Directed Cycle)** bằng mảng `onStack[]` trong `O(V + E)`.
- Thực hiện **[[topological sort|Sắp xếp Tô-pô (Topological Sort)]]** trên **[[DAG]]** bằng Reverse DFS Postorder và hiểu ý tưởng thuật toán Kosaraju-Sharir tìm **[[SCC|Thành phần liên thông mạnh]]**.
:::

## 1. Tại sao cần Đồ thị có hướng (Digraph)?

:::why Mối quan hệ một chiều và thứ tự phụ thuộc ở khắp mọi nơi!
Khác với tình bạn hai chiều, rất nhiều mạng lưới chỉ đi **một chiều**: trang web A dẫn link sang trang web B (nhưng B chưa chắc trỏ lại A), hay để học môn *Giải thuật* bạn phải học xong *Lập trình Java* trước! Mô hình hóa bằng **Đồ thị có hướng** giúp xếp lịch trình hợp lệ và phát hiện vòng lặp phụ thuộc (như circular dependency khi build code).
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

- **[[digraph|Đồ thị có hướng (Digraph)]]**: Mỗi cạnh `v → w` là một đường **một chiều** chỉ cho đi từ `v` sang `w` (`adj[v].add(w)`, KHÔNG thêm vào `adj[w]`).
- **[[DAG|Đồ thị có hướng không chu trình (DAG)]]**: Đồ thị một chiều không có bất kỳ vòng luẩn quẩn nào (`A → B → C → A`).
- **[[topological sort|Sắp xếp Tô-pô (Topological Sort)]]**: Sắp tất cả đỉnh thành một hàng ngang từ trái sang phải sao cho **mọi mũi tên `v → w` đều hướng sang phải** (tức công việc tiên quyết `v` luôn đứng trước `w`). Chỉ **DAG** mới sắp xếp Topo được!

:::figure digraph-topological | Thứ tự Topo xếp các đỉnh thành hàng ngang sao cho mọi mũi tên phụ thuộc đều đi từ trái sang phải.
:::

## 3. Cơ chế hoạt động từng bước

1. **Phát hiện chu trình (`onStack[]`)**:
   - Khi bắt đầu vào `dfs(v)`, đặt `marked[v] = true` và `onStack[v] = true`.
   - Với mỗi hàng xóm `w` của `v`: nếu chưa thăm thì gọi `dfs(w)`; nếu đã thăm MÀ **`onStack[w] == true`** (tức `w` vẫn đang nằm trên nhánh đệ quy hiện tại) → tìm thấy **chu trình có hướng**!
   - Khi rời khỏi `v` (xét hết hàng xóm), đặt `onStack[v] = false`.
2. **Sắp xếp Topo (Reverse DFS Postorder)**:
   - Ngay lúc vừa rời khỏi `dfs(v)` (đặt `onStack[v] = false`), đẩy `v` vào ngăn xếp `reversePost.push(v)`.
   - Bởi vì `v` chỉ xong **SAU KHI** mọi đỉnh phụ thuộc phía sau `v` đã được đẩy vào ngăn xếp trước, nên khi đọc từ đỉnh Stack ra, `v` tự nhiên đứng **trước** toàn bộ các đỉnh đó!

## 4. Chạy tay trên giấy

:::trace Tìm thứ tự Topo của DAG: 0→1, 0→2, 1→3, 2→3, 2→4, 3→5, 4→5
1. Bắt đầu từ `0`: đi sâu `0 → 1 → 3 → 5`.
2. Đỉnh `5` hết đường ra → rời `5`, đẩy vào Stack: `[5]`.
3. Quay lại `3` (hết cạnh) → đẩy `3`: `[5, 3]`. Quay lại `1` → đẩy `1`: `[5, 3, 1]`.
4. Quay lại `0`, rẽ sang cạnh thứ hai `0 → 2`: nhánh `3` đã thăm, đi tiếp `2 → 4`: nhánh `5` đã thăm!
5. Rời `4` → đẩy `4`: `[5, 3, 1, 4]`. Rời `2` → đẩy `2`: `[5, 3, 1, 4, 2]`. Cuối cùng rời `0` → đẩy `0`: `[5, 3, 1, 4, 2, 0]`.
6. Đọc từ đỉnh Stack ra (Reverse Postorder): **`0 → 2 → 4 → 1 → 3 → 5`**! Kiểm tra: mọi mũi tên đề bài đều đi từ trái sang phải!
:::

:::check directed-graphs:chk1
:::

## 5. Mô phỏng trực quan Digraph & Sắp xếp Topo

Thử cả hai preset **DAG chuẩn** (quan sát danh sách thứ tự Topo hình thành dần bên dưới) và **Có chu trình** (xem `onStack` bắt quả tang cạnh tạo vòng lặp ngay lập tức):

:::demo digraph-topo | Trực quan hóa Topological Sort & Phát hiện chu trình trên Digraph
:::

## 6. Giải thích code Java từng khối

:::codewalk Topological.java
:::

:::check directed-graphs:chk2
:::

## 7. Phân tích độ phức tạp & Thành phần liên thông mạnh (SCC)

- **Phát hiện chu trình & Topological Sort**: Chỉ là thuật toán DFS mở rộng thêm mảng `onStack[]` và ngăn xếp `reversePost`, nên thời gian chạy vẫn là **`O(V + E)`** và bộ nhớ phụ **`O(V)`**.
- **[[SCC|Thành phần liên thông mạnh (Kosaraju-Sharir)]]**: Hai đỉnh `v` và `w` gọi là *liên thông mạnh* nếu vừa có đường `v ↝ w` VÀ vừa có đường `w ↝ v`. Thuật toán Kosaraju-Sharir tìm toàn bộ cụm SCC chỉ bằng **2 lượt DFS (`O(V + E)`)**:
  1. Chạy `Topological` lấy *Reverse Postorder* trên **đồ thị đảo ngược chiều cạnh `G^R`**.
  2. Chạy DFS đánh dấu cụm trên đồ thị gốc `G` theo đúng thứ tự đỉnh vừa tìm được ở bước 1!

## 8. So sánh đồ thị Vô hướng vs Có hướng

:::compare Đồ thị vô hướng (Bài 4.1) vs Đồ thị có hướng (Bài 4.2)
| Tiêu chí | **Đồ thị vô hướng** | **Đồ thị có hướng (Digraph)** |
| --- | --- | --- |
| Lưu cạnh `v, w` | Thêm cả 2 chiều (`adj[v]` & `adj[w]`) | Chỉ thêm 1 chiều (`adj[v].add(w)`) |
| Phát hiện chu trình | Chỉ cần biết đỉnh khác cha trực tiếp | Bắt buộc dùng mảng **`onStack[]`** |
| Tính liên thông | Thành phần liên thông (`CC`) | Thành phần liên thông **mạnh** (`SCC`) |
| Thứ tự phụ thuộc | Không phân biệt trước–sau | **Topological Sort** trên DAG (`O(V + E)`) |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi kinh điển khi xử lý Đồ thị có hướng
1. **Dùng `marked[w]` thay cho `onStack[w]` để kết luận có chu trình**: Trong đồ thị có hướng, gặp đỉnh `w` đã thăm từ một nhánh hoàn toàn khác (ví dụ hình thoi `0→1→3` và `0→2→3`) là bình thường ở DAG, KHÔNG phải chu trình!
2. **Quên đặt `onStack[v] = false` khi thoát hàm `dfs(v)`**: Sẽ báo oan có chu trình ở mọi nhánh về sau!
3. **Lấy Preorder thay vì Reverse Postorder làm thứ tự Topo**: Nếu `0→2` và `1→2`, Preorder xuất phát từ 0 sẽ ghi `0, 2, 1` — sai vì `1` đứng sau `2`! Chỉ có **Reverse Postorder** mới đảm bảo đúng 100%!
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz directed-graphs
:::

## 11. Tổng kết bài học

Bạn đã nắm trọn thuật toán **phát hiện chu trình có hướng**, **Topological Sort (`O(V + E)`)** và hiểu bức tranh tổng quan của **Kosaraju-Sharir SCC**. Hãy sang **4.3 Cây khung nhỏ nhất (Kruskal & Prim)** để làm việc với đồ thị có trọng số!
