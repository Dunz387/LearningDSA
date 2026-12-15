---
id: 2-3-priority-queue
title: "2.3 Hàng đợi ưu tiên & Binary Heap"
chapter: "Chương 2: Sắp xếp & Hàng đợi ưu tiên"
pdf: "24PriorityQueues.pdf"
order: 3
---

:::prereq Bạn cần biết trước
- Cách đánh chỉ số mảng trong Java và khái niệm cây nhị phân cơ bản.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu vai trò của **hàng đợi ưu tiên ([[priority queue|Priority Queue]])** và cấu trúc **đống nhị phân ([[binary heap|Binary Heap]])** lưu trên mảng `pq[1..N]`.
- Tự viết được hai thao tác lõi **`[[swim]]` (nổi lên)** khi `insert` và **`[[sink]]` (chìm xuống)** khi `delMax` đều trong **`O(log N)`**.
- Nắm vững thuật toán **[[heapsort|Heapsort]]** tại chỗ `O(N log N)` và mẹo dùng Min-Heap tìm Top-M phần tử lớn nhất trên luồng dữ liệu khổng lồ.
:::

## 1. Tại sao cần Hàng đợi ưu tiên?

:::why Phục vụ người có mức ưu tiên cao nhất, không phải người đến trước!
Khác với Queue thường (FIFO — ai tới trước phục vụ trước), phòng cấp cứu bệnh viện hay bộ lập lịch hệ điều hành luôn phải chọn **ca nặng nhất / tiến trình ưu tiên cao nhất** ra xử lý trước! Với dữ liệu liên tục đổ về mới, dùng mảng thường mất `O(N)` cho `insert` hoặc `delMax`; chỉ có **Binary Heap** xử lý **cả hai** trong **`O(log N)`**!
:::

## 2. Hình dung cây ánh xạ vào mảng `pq[1..N]`

Một **Max [[binary heap|Binary Heap]]** là một cây nhị phân hoàn chỉnh (lấp đầy từ trái sang phải ở mọi tầng) thỏa mãn một quy tắc đơn giản: **Giá trị ở mọi nút cha luôn `>=` hai nút con của nó**. Nhờ vậy, giá trị **lớn nhất** luôn nằm ngay trên đỉnh gốc `pq[1]`!

Điều kỳ diệu là ta **không cần dùng con trỏ `Node`**, chỉ cần đặt vào mảng 1 chiều `pq[1..N]` (bỏ trống ô `pq[0]`):
- Cha của nút `k` nằm tại **`k / 2`**.
- Hai con của nút `k` nằm tại **`2 * k`** và **`2 * k + 1`**.

:::figure binary-heap-mapping | Cây nhị phân hoàn chỉnh ánh xạ khít 100% sang mảng 1-indexed pq[1..N] không cần con trỏ.
:::

## 3. Cơ chế `swim` và `sink` từng bước

**Khi chèn phần tử mới `insert(x)`:**
1. Gắn `x` vào cuối mảng: `pq[++n] = x`.
2. Nếu `x` lớn hơn cha nó (`pq[k/2] < pq[k]`), ta gọi **`[[swim]](n)`**: đổi chỗ dần lên trên với cha cho tới khi gặp cha lớn hơn hoặc lên tới gốc `k == 1`.

**Khi lấy phần tử lớn nhất `delMax()`:**
1. Đọc kết quả ở gốc `max = pq[1]`.
2. Đưa phần tử cuối cùng `pq[n--]` lên đặt tạm vào gốc `pq[1]` (để giữ nguyên dáng cây hoàn chỉnh).
3. Gọi **`[[sink]](1)`**: so sánh nút cha với **con LỚN HƠN** trong hai con (`2k` hoặc `2k+1`); nếu cha nhỏ hơn thì đổi chỗ xuống dưới rồi lặp lại cho tới khi chạm đáy hoặc cha `>=` cả hai con.

## 4. Chạy tay trên giấy

:::trace Chèn dần 40, 20, 75, 50, 90 vào Max-Heap rỗng rồi gọi delMax()
| Thao tác | Biến đổi bên trong Heap | Mảng `pq[1..N]` sau thao tác | Đỉnh Max |
| --- | --- | --- | --- |
| `insert(40)` | Đặt vào `pq[1]` | `[40]` | `40` |
| `insert(20)` | Đặt vào `pq[2]`, `20 ≤ 40` (dừng) | `[40, 20]` | `40` |
| `insert(75)` | Đặt `pq[3]`, `75 > 40` → `swim(3)` đổi với `40` | `[75, 20, 40]` | `75` |
| `insert(50)` | Đặt `pq[4]`, `50 > 20` → `swim(4)` đổi với `20` | `[75, 50, 40, 20]` | `75` |
| `insert(90)` | Đặt `pq[5]`, `swim`: đổi với `50`, rồi đổi với `75` | **`[90, 75, 40, 20, 50]`** | **`90`** |
| `delMax()` | Lấy `90`, đưa `50` lên `pq[1]`, `sink(1)` đổi với `75` | **`[75, 50, 40, 20]`** | **`75`** |
:::

:::check priority-queue:chk1
:::

## 5. Mô phỏng trực quan Binary Heap (Cây ↔ Mảng)

Hãy quan sát cả cây nhị phân phía trên VÀ mảng `pq[1..N]` phía dưới tự động đồng bộ chuyển động mỗi khi phần tử **nổi lên (`swim`)** hoặc **chìm xuống (`sink`)**:

:::demo binary-heap | Trực quan hóa Max Binary Heap: swim & sink
:::

## 6. Giải thích code Java từng khối

:::codewalk MaxPQ.java
:::

:::check priority-queue:chk2
:::

## 7. Phân tích độ phức tạp & Thuật toán Heapsort

- **Chi phí mỗi thao tác Heap**: Chiều cao cây hoàn chỉnh cỡ `N` đúng bằng `⌊log₂ N⌋`.
  - `insert(x)`: tối đa **`1 + log₂ N`** phép so sánh → **`O(log N)`**.
  - `delMax()`: tối đa **`2 log₂ N`** phép so sánh (tìm con lớn hơn + so với cha ở mỗi tầng) → **`O(log N)`**.
- **[[heapsort|Heapsort]] (Sắp xếp ngay trên mảng `O(N log N)` tại chỗ)**:
  1. **Pha 1 (Dựng Heap từ dưới lên — `O(N)`)**: chạy `sink(k)` từ `k = N/2` lùi về `1` (chỉ mất tuyến tính `≤ 2N` so sánh!).
  2. **Pha 2 (Rút dần Max về cuối — `O(N log N)`)**: lặp đổi chỗ `pq[1]` với `pq[n--]` rồi `sink(1)`.
  - Kết quả: thuật toán duy nhất kết hợp được **xấu nhất `O(N log N)`** và **bộ nhớ phụ `O(1)`**, chỉ hơi kém Quicksort ở tính cục bộ bộ nhớ đệm (cache) và không ổn định.

## 8. So sánh các cách cài đặt Hàng đợi ưu tiên

:::compare Unordered Array vs Ordered Array vs Binary Heap
| Cách cài đặt | `insert` | `delMax` | `max` (xem đỉnh) |
| --- | --- | --- | --- |
| Mảng không thứ tự | `O(1)` | `O(N)` | `O(N)` |
| Mảng luôn sắp xếp | `O(N)` | `O(1)` | `O(1)` |
| **Binary Heap** | **`O(log N)`** | **`O(log N)`** | **`O(1)`** |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi phổ biến khi viết Binary Heap
1. **Dùng nhầm mảng 0-indexed mà giữ nguyên công thức `2k` và `k/2`**: Với `k = 0`, `2 * 0 = 0` gây lặp vô tận! Nếu dùng chỉ số từ `0`, con là `2k+1, 2k+2` và cha là `(k-1)/2`; tốt nhất dùng 1-indexed `pq[1..N]` theo chuẩn Sedgewick.
2. **Trong `sink(k)`, quên kiểm tra `j < n` trước khi truy cập `pq[j + 1]`**: Nếu nút `k` chỉ có 1 con trái (`2k == n`), đọc `pq[j + 1]` sẽ so sánh nhầm vào phần tử rác ngoài vùng heap (hoặc tràn mảng)!
3. **Chọn nhầm Max-Heap khi muốn lọc Top-M LỚN NHẤT**: Hãy luôn dùng **Min-Heap cỡ `M + 1`** để loại bỏ phần tử nhỏ nhất ngay khi vượt quá `M`!
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz priority-queue
:::

## 11. Tổng kết bài học

Bạn đã hoàn tất toàn bộ **Chương 2 (Các thuật toán Sắp xếp & Binary Heap)**! Từ đây, bạn đã sẵn sàng bước sang **Chương 3 (Tìm kiếm, Cây & Bảng băm)** để lưu trữ và tra cứu dữ liệu tức thì.
