---
id: 3-1-symbol-tables
title: "3.1 Bảng ký hiệu cơ bản (Symbol Tables)"
chapter: "Chương 3: Tìm kiếm & Cây, Bảng băm"
pdf: "31ElementarySymbolTables.pdf"
order: 1
---

:::prereq Bạn cần biết trước
- **Tìm kiếm nhị phân (Bài 1.3)** và kỹ năng dịch chuyển phần tử trên **Mảng (Bài 0.3)**.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu định nghĩa **[[symbol table|Bảng ký hiệu (Symbol Table)]]** và **[[ordered symbol table|Bảng ký hiệu có thứ tự]]** (`put`, `get`, `rank`, `floor`, `ceiling`).
- Nắm vững cách cài đặt `BinarySearchST` dùng hai mảng song song `keys[]`, `vals[]` với `get()` nhanh `O(log N)`.
- Hiểu hạn chế `put()` tốn `O(N)` của mảng có thứ tự — lý do dẫn ta đến Cây BST ở Bài 3.2.
:::

## 1. Tại sao cần Bảng ký hiệu?

:::why Từ điển ánh xạ Khóa → Giá trị có mặt ở mọi ứng dụng
Khi bạn gõ tên miền `google.com`, máy tính tra cứu ra địa chỉ IP; khi đăng nhập, hệ thống tra cứu từ `username` ra hồ sơ cá nhân; hay trong trình biên dịch, biến `total` được tra ra địa chỉ bộ nhớ — tất cả đều là bài toán **Bảng ký hiệu (Symbol Table)**!
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

**[[symbol table|Bảng ký hiệu (Symbol Table)]]** hoạt động y hệt một **cuốn từ điển Anh–Việt** hoặc **danh bạ điện thoại**:
- Mỗi mục là một cặp **`(Key, Value)`** — ví dụ Khóa là `"tên bạn bè"` và Giá trị là `"số điện thoại"`.
- Mỗi khóa là **duy nhất**: nếu bạn gọi `put("An", "0912...")` rồi sau đó gọi lại `put("An", "0988...")`, số cũ bị ghi đè bởi số mới. Không cho phép `key == null`.

:::figure symbol-table-compare | Hai mảng song song trong BinarySearchST: keys[] luôn giữ tăng dần để tìm kiếm nhị phân, vals[] lưu giá trị tương ứng.
:::

## 3. Cơ chế hoạt động từng bước của `BinarySearchST`

Trong `31ElementarySymbolTables.pdf`, Sedgewick xét 2 cài đặt sơ cấp:
1. `SequentialSearchST`: Dùng Linked List chưa sắp xếp → chèn đầu `O(1)` nhưng tìm `get()` mất `O(N)` (quá chậm nếu tra cứu nhiều).
2. **`BinarySearchST`**: Lưu hai mảng song song `keys[]` (luôn sắp tăng dần) và `vals[]`:
   - Hàm lõi **`rank(key)`** dùng Tìm kiếm nhị phân trả về **số khóa nhỏ hơn `key`** trong `O(log N)`.
   - **`get(key)`**: Gọi `i = rank(key)`. Nếu `i < n && keys[i] == key` thì trả `vals[i]`, ngược lại trả `null`.
   - **`put(key, val)`**: Gọi `i = rank(key)`. Nếu khóa đã có → ghi đè `vals[i] = val`; nếu chưa có → **dời toàn bộ cặp từ `n-1` về `i` sang phải 1 ô (`O(N)`)** rồi ghi vào vị trí `i`!

## 4. Chạy tay trên giấy

:::trace Thực hiện put 10=A, put 30=C, put 50=E, put 25=B rồi get 30
| Lệnh | `rank(key)` | Biến đổi mảng `keys[]` / `vals[]` | Số ô phải dời |
| --- | --- | --- | --- |
| `put(10, "A")` | `0` | `keys=[10]`, `vals=[A]` | `0` |
| `put(30, "C")` | `1` | `keys=[10, 30]`, `vals=[A, C]` | `0` |
| `put(50, "E")` | `2` | `keys=[10, 30, 50]`, `vals=[A, C, E]` | `0` |
| `put(25, "B")` | `1` | Dời `50` và `30` sang phải → `keys=[10, 25, 30, 50]` | **`2` ô** |
| `get(30)` | `2` | Khớp `keys[2] == 30` → trả về **`"C"`** | `0` |
:::

:::check symbol-tables:chk1
:::

## 5. Mô phỏng trực quan `BinarySearchST`

Quan sát hàng `keys[]` phía trên, hàng `vals[]` phía dưới, con trỏ `lo/mid/hi` khi chạy `rank()` và bước dịch mảng khi chèn khóa `25`:

:::demo symbol-table | Trực quan hóa rank(), get() và put() trên BinarySearchST
:::

## 6. Giải thích code Java từng khối

:::codewalk BinarySearchST.java
:::

:::check symbol-tables:chk2
:::

## 7. Phân tích độ phức tạp từng bước

| Cài đặt | `get(key)` xấu nhất | `put(key, val)` xấu nhất | Trung bình cho `N` khóa | Hỗ trợ có thứ tự (`min`, `floor`, `range`)? |
| --- | --- | --- | --- | --- |
| `SequentialSearchST` (Linked List) | `O(N)` | `O(N)` (phải kiểm tra trùng trước!) | `~ N/2` | Không |
| **`BinarySearchST` (Mảng sắp xếp)** | **`O(log N)`** | `O(N)` (dời mảng) | `get: O(log N)`, `put: ~ N/2` | **Có (rất đầy đủ)** |

## 8. So sánh & Động lực cho bài tiếp theo

:::compare Điểm nghẽn lớn nhất của BinarySearchST
Nếu có `100.000` từ vựng mới cần nạp vào từ điển động, `BinarySearchST` mất `O(N²)` (~5 tỷ phép dời mảng!). Ta cần một cấu trúc hỗ trợ **CẢ `get()` VÀ `put()` đều nhanh `O(log N)`** (hay thậm chí `O(1)`): đó chính là **Cây tìm kiếm nhị phân (BST)**, **Cây Đỏ–Đen**, và **Bảng băm**!
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi thường gặp khi dùng Bảng ký hiệu
1. **Nhầm `rank(key)` trả `-1` khi không thấy**: `rank(key)` luôn trả về chỉ số `lo` trong `[0..N]` — số phần tử nhỏ hơn `key` — giúp cả `put()`, `floor()`, `ceiling()` dùng chung cực gọn!
2. **Dùng khóa kiểu tự tạo mà quên cài `Comparable` (hoặc `equals`/`hashCode`)**: Khi viết bảng có thứ tự (`BinarySearchST`, `BST`), khóa `Key` bắt buộc phải so sánh được (`compareTo`).
3. **Truyền `key == null`**: Vi phạm chuẩn hợp đồng Symbol Table của Sedgewick.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz symbol-tables
:::

## 11. Tổng kết bài học

Bạn đã nắm vững hợp đồng **Bảng ký hiệu**, ứng dụng `FrequencyCounter` và cách cài đặt `BinarySearchST` với `get()` đạt `O(log N)`. Hãy chuyển sang **3.2 Cây tìm kiếm nhị phân (BST)** để đưa cả thao tác chèn `put()` xuống `O(log N)`!
