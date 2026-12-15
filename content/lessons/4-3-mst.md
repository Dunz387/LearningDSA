---
id: 4-3-mst
title: "4.3 Cây khung nhỏ nhất (Kruskal & Prim)"
chapter: "Chương 4: Thuật toán đồ thị"
pdf: "43MinimumSpanningTrees.pdf"
order: 3
---

:::prereq Bạn cần biết trước
- **Union-Find (Bài 1.2)** để phát hiện chu trình nhanh và **Binary Heap / MinPQ (Bài 2.3)**.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu định nghĩa **[[MST|Cây khung nhỏ nhất (Minimum Spanning Tree)]]** và chứng minh dựa trên **[[cut property|Tính chất lát cắt (Cut Property)]]**.
- Nắm vững cả hai thuật toán tham lam kinh điển: **[[Kruskal]]** (ghép cạnh nhẹ nhất toàn cục với Union-Find) và **[[Prim]]** (mọc cây từ một đỉnh gốc với MinPQ).
- Phân biệt rõ khi nào chọn bài toán **MST** (tổng chi phí cả mạng nhỏ nhất) vs **Shortest Path** (độ dài đường từ 1 nguồn nhỏ nhất).
:::

## 1. Tại sao cần Cây khung nhỏ nhất?

:::why Nối thông toàn bộ mạng lưới với chi phí dây cáp rẻ nhất!
Giả sử công ty điện lực hoặc viễn thông cần kéo cáp nối `V` trạm biến áp (hoặc `V` văn phòng), biết chi phí kéo dây giữa từng cặp trạm. Làm sao nối sao cho **tất cả các trạm đều thông nhau**, **không dư thừa vòng lặp**, và **tổng tiền dây cáp nhỏ nhất có thể**? Đó chính xác là bài toán **Cây khung nhỏ nhất (MST)**!
:::

## 2. Khái niệm song ngữ & Tính chất Lát cắt

Một **[[MST|Cây khung nhỏ nhất (Minimum Spanning Tree)]]** của đồ thị vô hướng liên thông có trọng số gồm **`V - 1` cạnh** nối thông tất cả `V` đỉnh không tạo chu trình và có **tổng trọng số nhỏ nhất**.

Vì sao thuật toán tham lam lại luôn đúng cho bài toán này? Câu trả lời nằm ở **[[cut property|Tính chất Lát cắt (Cut Property)]]**:
- Chia tập đỉnh `V` thành 2 nhóm bất kỳ `A` và `B` khác rỗng (**một lát cắt — cut**).
- Trong tất cả các cạnh bắc ngang qua ranh giới nối một đỉnh ở `A` với một đỉnh ở `B`, **cạnh có trọng số NHỎ NHẤT chắc chắn nằm trong MST** (giả sử trọng số các cạnh khác nhau đôi một)!

:::figure mst-cut-property | Cut Property: mọi lát cắt chia đồ thị làm 2 phần, cạnh nhẹ nhất bắc qua lát cắt luôn là lựa chọn an toàn cho MST.
:::

## 3. Cơ chế hoạt động của Kruskal và Prim

Cả hai đều là hiện thực hóa thông minh của *Cut Property*:

**Thuật toán 1 — [[Kruskal]] (Chọn cạnh nhẹ nhất khắp nơi):**
1. Đưa tất cả `E` cạnh vào `MinPQ` (hoặc sắp xếp tăng dần theo trọng số).
2. Lần lượt lấy cạnh nhẹ nhất `e = (v, w)`:
   - Dùng **Union-Find** kiểm tra `if (uf.connected(v, w))`: nếu `v` và `w` đã thông nhau từ trước thì thêm `e` sẽ tạo chu trình → **bỏ qua**!
   - Ngược lại: `uf.union(v, w)` và thêm `e` vào MST. Dừng ngay khi đủ **`V - 1` cạnh**.

**Thuật toán 2 — [[Prim]] (Mọc cây từ 1 đỉnh gốc):**
1. Bắt đầu từ đỉnh `0`, đánh dấu `marked[0] = true` và đẩy mọi cạnh kề `0` vào `MinPQ`.
2. Rút cạnh nhẹ nhất `e = (v, w)` từ `MinPQ`:
   - Nếu cả `v` và `w` đều đã thuộc cây (`marked[v] && marked[w]`) → **bỏ qua** (cạnh nằm trọn bên trong cây!).
   - Ngược lại, thêm `e` vào MST và gọi `visit()` lên đỉnh mới để nạp thêm các cạnh đi ra từ đỉnh đó vào `MinPQ`. Dừng khi đủ `V - 1` cạnh.

## 4. Chạy tay trên giấy (Kruskal)

:::trace Tìm MST bằng Kruskal trên 6 đỉnh: 1-2:1, 0-2:2, 3-4:2, 4-5:3, 0-1:4, 1-3:5, 3-5:6, 2-3:8, 2-4:10
| Bước | Cạnh nhẹ nhất xét | Trọng số | Union-Find kiểm tra | Kết quả & Tổng trọng số |
| --- | --- | --- | --- | --- |
| 1 | `1-2` | `1` | Chưa thông → **Chọn!** | `{1-2}` (Tổng = `1`) |
| 2 | `0-2` | `2` | Chưa thông → **Chọn!** | `{1-2, 0-2}` (Tổng = `3`) |
| 3 | `3-4` | `2` | Chưa thông → **Chọn!** | `{..., 3-4}` (Tổng = `5`) |
| 4 | `4-5` | `3` | Chưa thông → **Chọn!** | `{..., 4-5}` (Tổng = `8`) |
| 5 | `0-1` | `4` | `0` và `1` đã thông qua `2` → **Từ chối (Chu trình!)** | Tổng vẫn = `8` |
| 6 | `1-3` | `5` | Nối cụm `{0,1,2}` với `{3,4,5}` → **Chọn! (Đủ 5 cạnh)** | **Tổng MST = `13`** |
:::

:::check mst:chk1
:::

## 5. Mô phỏng trực quan Kruskal & Prim

Chuyển qua lại giữa hai preset **Kruskal** và **Prim (từ đỉnh 0)**: chú ý cách Kruskal chọn rải rác nhiều cạnh ngắn rồi loại cạnh `0-1` khi phát hiện chu trình, còn Prim mọc liền mạch một cây từ đỉnh `0`!

:::demo mst | Trực quan hóa Cây khung nhỏ nhất: Kruskal vs Prim
:::

## 6. Giải thích code Java từng khối

### 6.1 Thuật toán Kruskal (`KruskalMST.java`)
:::codewalk KruskalMST.java
:::

### 6.2 Thuật toán Prim (`PrimMST.java`)
:::codewalk PrimMST.java
:::

:::check mst:chk2
:::

## 7. Phân tích độ phức tạp

| Thuật toán | Thời gian (sử dụng Binary Heap) | Bộ nhớ phụ | Ghi chú |
| --- | --- | --- | --- |
| **Kruskal** | **`O(E log E)`** | `O(E + V)` | Chậm nhất ở khâu sắp xếp / MinPQ `E` cạnh |
| **Lazy Prim** | **`O(E log E)`** | `O(E)` | MinPQ có thể chứa các cạnh lỗi thời |
| **Eager Prim (IndexMinPQ)** | **`O(E log V)`** | `O(V)` | Chỉ lưu tối đa 1 cạnh tốt nhất cho mỗi đỉnh ngoài cây! |

## 8. So sánh: Kruskal vs Prim

:::compare Nên dùng Kruskal hay Prim?
- Chọn **Kruskal** khi đồ thị thưa hoặc danh sách cạnh **đã được sắp xếp sẵn** (lúc đó Kruskal chạy gần như tuyến tính `O(E α(V))`), hoặc đồ thị có thể không liên thông (tự động ra Rừng khung nhỏ nhất).
- Chọn **Eager Prim** khi đồ thị **rất dày (dense)** (`E ≈ V²`), vì dùng `IndexMinPQ` chỉ tốn `O(V)` bộ nhớ và chạy nhanh hơn.
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 điểm dễ nhầm khi học MST
1. **Nhầm MST với Đường đi ngắn nhất (Dijkstra)**: Ví dụ một tam giác có cạnh `A-B: 5`, `A-C: 5`, `B-C: 2`. Cây đường ngắn nhất từ A là `{A-B (5), A-C (5)}` (tổng 10); còn MST là `{A-B (5), B-C (2)}` (tổng chỉ 7!).
2. **Dùng Prim trên đồ thị KHÔNG liên thông mà bắt đầu từ đỉnh 0**: Sẽ chỉ dựng được cây cho thành phần chứa `0` (cần chạy vòng ngoài nếu muốn tìm *Minimum Spanning Forest*).
3. **Quên `mst.size() < G.V() - 1` trong Kruskal**: Khi đã chọn đủ `V - 1` cạnh, có thể thoát sớm ngay không cần xét các cạnh nặng còn lại!
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz mst
:::

## 11. Tổng kết bài học

Bạn đã nắm trọn bài toán **Cây khung nhỏ nhất (MST)** qua nguyên lý **Cut Property** cùng hai thuật toán kinh điển **Kruskal** và **Prim**. Giờ hãy hoàn tất chặng cuối cùng của khóa học với **4.4 Đường đi ngắn nhất (Dijkstra & Bellman-Ford)**!
