---
id: 4-1-undirected-graphs
title: "4.1 Đồ thị vô hướng: DFS & BFS"
chapter: "Chương 4: Thuật toán đồ thị"
pdf: "41UndirectedGraphs.pdf"
order: 3
---

:::prereq Bạn cần biết trước
- Hiểu cách dùng **[[stack|Stack]]** (hoặc đệ quy) và **[[queue|Queue]]** từ Bài 1.1.
- Biết làm việc với mảng 1 chiều (`boolean[]`, `int[]`) và vòng lặp `for-each` trong Java.
:::

:::goals Sau bài này bạn sẽ...
- Biểu diễn được **đồ thị vô hướng ([[graph]])** bằng **danh sách kề ([[adjacency list]])** trong `O(V + E)` bộ nhớ và hiểu vì sao nó thắng áp đảo ma trận kề trên đồ thị thực tế.
- Phân biệt rành mạch hai thuật toán duyệt kinh điển: **tìm kiếm theo chiều sâu ([[DFS]])** và **tìm kiếm theo chiều rộng ([[BFS]])**.
- Biết khi nào phải chọn **BFS** để tìm **đường đi ngắn nhất ([[shortest path]])** ít cạnh nhất và cách dùng DFS đếm **thành phần liên thông ([[connected component]])**.
:::

## 1. Tại sao cần Đồ thị?

:::why Mọi mạng lưới xung quanh ta đều là Đồ thị
Bản đồ giao thông thành phố, mạng lưới đường dây điện, liên kết bạn bè trên mạng xã hội, sơ đồ mạch điện tử hay thậm chí các trang web nối nhau bằng siêu liên kết — tất cả đều quy về **đồ thị ([[graph]])**. Nhờ mô hình hóa bằng đồ thị, ta trả lời được ngay câu hỏi: *"Từ ngã tư A có đi được tới B không?"* và *"Đường nào ít trạm trung chuyển nhất?"*.
:::

## 2. Hình dung đời thực & Thuật ngữ song ngữ

Hãy hình dung hai cách khác nhau để bạn tìm đường ra khỏi một **khu hẻm chằng chịt** hoặc tìm quán ăn quanh mình:
- **[[DFS]] (Tìm kiếm theo chiều sâu)**: Bạn đi bộ vào một con hẻm, cứ thấy ngã rẽ chưa đi là **rẽ vào đi sâu hết mức có thể**; khi đụng ngõ cụt mới **quay lui (backtrack)** về ngã tư gần nhất để thử lối khác. Đây chính là cách dùng cuộn chỉ đánh dấu trong mê cung (chiến lược Trémaux).
- **[[BFS]] (Tìm kiếm theo chiều rộng)**: Giống như **gợn sóng lan trên mặt hồ** hay tìm tuyến xe buýt ít trạm nhất — từ điểm xuất phát `s`, bạn kiểm tra hết tất cả những nơi cách **1 bước**, rồi mới tỏa ra những nơi cách **2 bước**, rồi **3 bước**...

Các khái niệm cơ bản cần nhớ song ngữ:
- **[[vertex|Đỉnh (Vertex)]]**: Đối tượng/điểm nút, trong tài liệu Sedgewick đánh số từ `0` đến `V - 1`.
- **[[edge|Cạnh (Edge)]]**: Đường nối hai chiều `v - w` giữa hai đỉnh.
- **[[degree|Bậc của đỉnh (Degree)]]**: Số cạnh chạm vào đỉnh đó.
- **[[path|Đường đi (Path)]] & [[cycle|Chu trình (Cycle)]]**: Chuỗi các đỉnh nối tiếp nhau; nếu quay về đúng đỉnh đầu thì tạo thành chu trình.
- **[[connected component|Thành phần liên thông (Connected Component)]]**: Một cụm các đỉnh có thể đi qua lại lẫn nhau.

## 3. Biểu diễn đồ thị: Danh sách kề vs Ma trận kề

Để lưu một đồ thị có `V` đỉnh và `E` cạnh vào bộ nhớ máy tính, có hai cách phổ biến:
1. **Ma trận kề (`boolean[V][V]`)**: Tốn `O(V²)` bộ nhớ. Nếu mạng xã hội có 1 triệu người (`V = 10^6`), ma trận cần tới `10^12` ô nhớ — bất khả thi!
2. **[[adjacency list|Danh sách kề (Adjacency List)]]**: Tạo mảng `V` danh sách `adj[0..V-1]`. Với mỗi cạnh `v - w`, ta thêm `w` vào `adj[v]` và thêm `v` vào `adj[w]`.

:::figure graph-adjlist | Đồ thị 6 đỉnh và cách lưu bằng Danh sách kề: tổng số phần tử lưu trong tất cả danh sách đúng bằng 2E.
:::

## 4. Cơ chế hoạt động của DFS và BFS

:::figure dfs-vs-bfs | DFS đi sâu hết một nhánh nhờ Stack/đệ quy; BFS quét đều từng lớp khoảng cách nhờ Queue.
:::

Cả hai thuật toán đều dùng:
- `marked[v]`: Đánh dấu đỉnh `v` đã thăm chưa để **không đi vòng lặp vô tận** khi gặp chu trình.
- `edgeTo[w]`: Lưu "người dẫn đường" (đỉnh ngay trước `w`) để sau khi chạy xong, ta lần ngược từ đích `v` về nguồn `s` dựng lại đường đi qua `pathTo(v)`.

Điểm khác biệt duy nhất nằm ở **cấu trúc điều khiển thứ tự thăm**:
- **DFS** dùng **Đệ quy** (tức Ngăn xếp lời gọi hàm — LIFO): gặp hàng xóm `w` chưa thăm là lập tức nhảy sâu vào `dfs(G, w)`.
- **BFS** dùng **Hàng đợi (`Queue` — FIFO)** và mảng **`distTo[v]`**: mỗi khi lấy `v` ra ở đầu hàng, kiểm tra mọi hàng xóm `w`; nếu `!marked[w]` thì đặt **`marked[w] = true` ngay lập tức**, ghi `edgeTo[w] = v`, `distTo[w] = distTo[v] + 1` rồi cho `w` vào cuối hàng đợi.

## 5. Chạy tay trên giấy trước khi xem code

:::trace Chạy tay BFS vs DFS từ nguồn s = 0 trên đồ thị mặc định (0-1, 0-2, 0-5, 1-2, 2-3, 2-4, 3-4, 3-5)
Quy ước các hàng xóm trong `adj[v]` được duyệt theo thứ tự tăng dần:

**Khi chạy BFS (dùng Queue FIFO):**
| Bước | Đỉnh vừa lấy ra (`v`) | Hàng xóm mới phát hiện | `distTo` cập nhật | Trạng thái `Queue` sau bước |
| --- | --- | --- | --- | --- |
| 0 | (khởi tạo `s=0`) | `0` | `distTo[0] = 0` | `[0]` |
| 1 | `0` | `1, 2, 5` | `distTo[1]=1, distTo[2]=1, distTo[5]=1` | `[1, 2, 5]` |
| 2 | `1` | (0, 2 đã thăm) | — | `[2, 5]` |
| 3 | `2` | `3, 4` | `distTo[3]=2, distTo[4]=2` | `[5, 3, 4]` |
| 4 | `5, 3, 4` | (đều đã thăm) | — | `[]` (Xong!) |

**Khi chạy DFS (đệ quy đi sâu):** `0 → 1 → 2 → 3 → 4`, quay lui về `3` rồi rẽ sang `5`! Do đó với DFS, **`edgeTo[5] = 3`** (đường `0-1-2-3-5` dài 4 cạnh), dù `0` nối trực tiếp với `5`!
:::

:::check undirected-graphs:chk1
:::

## 6. Mô phỏng trực quan DFS & BFS

Hãy chuyển qua lại giữa hai preset **BFS từ s=0** và **DFS từ s=0** để tận mắt quan sát sự khác nhau của Queue vs Call Stack cũng như bảng `marked[]`, `edgeTo[]`, `distTo[]` cập nhật trực tiếp!

:::demo bfs-dfs | Trực quan hóa duyệt đồ thị DFS (DepthFirstPaths) và BFS (BreadthFirstPaths)
:::

## 7. Giải thích code Java từng khối

### 7.1 Duyệt theo chiều sâu (`DepthFirstPaths.java`)

:::codewalk DepthFirstPaths.java
:::

### 7.2 Duyệt theo chiều rộng (`BreadthFirstPaths.java`)

:::codewalk BreadthFirstPaths.java
:::

:::check undirected-graphs:chk2
:::

## 8. Phân tích độ phức tạp & Ứng dụng mở rộng

Hãy đếm số thao tác trong cả DFS lẫn BFS:
1. Khởi tạo mảng `marked[]`, `edgeTo[]` kích thước `V`: tốn **`O(V)`**.
2. Mỗi đỉnh liên thông với `s` chỉ được thăm tối đa **1 lần** (`marked[v]` ngăn thăm lại). Khi thăm `v`, vòng lặp `for (int w : G.adj(v))` duyệt đúng `degree(v)` cạnh kề.
3. Theo định lý bắt tay trên đồ thị vô hướng, tổng bậc của mọi đỉnh bằng **`2E`**.

Tổng thời gian chạy tồi tệ nhất của cả DFS và BFS với Danh sách kề là: **`O(V + E)`**! Bộ nhớ phụ cho các mảng trạng thái và Queue/Stack là **`O(V)`**.

### Bài toán Thành phần liên thông (`CC`) & Các bài toán đồ thị hay gặp
- **[[connected component|Connected Components]] (`CC`)**: Chạy vòng lặp `s = 0..V-1`; nếu `!marked[s]`, gọi DFS để gán chung `id[v] = count` cho toàn bộ cụm nối thông với `s`, sau đó tăng `count++`. Nhờ tiền xử lý `O(V + E)`, câu hỏi *"hai đỉnh `v` và `w` có đường đi tới nhau không?"* trả lời ngay trong **`O(1)`** bằng `id[v] == id[w]`!
- **Phát hiện chu trình (Cycle detection) & Kiểm tra [[bipartite|đồ thị hai phía]]**: Cả hai đều giải đẹp mắt trong `O(V + E)` chỉ bằng vài dòng sửa đổi ngay trên khung DFS.

## 9. So sánh: DFS vs BFS

:::compare Nên chọn DFS hay BFS?
| Tiêu chí | **DFS (Chiều sâu)** | **BFS (Chiều rộng)** |
| --- | --- | --- |
| Cấu trúc dữ liệu | Đệ quy / **[[stack|Stack]]** | **[[queue|Queue]]** |
| Tìm đường **ít cạnh nhất**? | Không đảm bảo | **Có (luôn tối ưu trên đồ thị không trọng số)** |
| Thời gian & Bộ nhớ phụ | `O(V + E)` & `O(V)` | `O(V + E)` & `O(V)` |
| Phù hợp cho bài toán | Đếm thành phần liên thông, tìm chu trình, mê cung, Topo Sort | Đường ít bước/trạm nhất, mạng xã hội bậc `k`, lan truyền |
:::

## 10. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi hay gặp khi viết thuật toán Đồ thị
1. **Đánh dấu `marked[w]` quá muộn trong BFS**: Nếu chỉ gán `marked[v] = true` lúc `dequeue()`, cùng một đỉnh `w` có thể bị nhiều hàng xóm đẩy lặp vào Queue hàng chục lần, làm nổ bộ nhớ và chạy chậm. Luôn đặt `marked[w] = true` **ngay trước hoặc ngay sau `enqueue(w)`**!
2. **Quên chiều ngược khi xây đồ thị vô hướng**: Trong `addEdge(v, w)`, phải thêm `w` vào `adj[v]` **VÀ** thêm `v` vào `adj[w]`.
3. **Nhầm đường ngắn nhất theo số cạnh với đường có tổng trọng số nhỏ nhất**: BFS chỉ tối ưu **số lượng cạnh** (khi mọi cạnh có trọng số bằng 1). Khi đường đi có độ dài `km` khác nhau, bạn cần thuật toán **Dijkstra** (Chương 4, Bài 4.4).
:::

## 11. Kiểm tra & Bài tập áp dụng

Thử sức với 7 câu trắc nghiệm (kèm câu dự đoán giá trị `distTo[4]` và `edgeTo[5]` nối thẳng tới mô phỏng) và 2 bài tập Java chuẩn API Sedgewick:

:::quiz undirected-graphs
:::

## 12. Tổng kết bài học

Bạn đã nắm vững cách biểu diễn đồ thị bằng **Danh sách kề (`O(V + E)`)**, phân biệt rõ **DFS (đi sâu bằng đệ quy/Stack)** và **BFS (tỏa lớp bằng Queue để tìm đường ít cạnh nhất)**, đồng thời hiểu bài toán **Thành phần liên thông (`CC`)**. Hãy nhấn **Đánh dấu hoàn thành** để ghi nhận kết quả Giai đoạn 1!
