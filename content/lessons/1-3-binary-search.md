---
id: 1-3-binary-search
title: "1.3 Tìm kiếm nhị phân (Binary Search)"
chapter: "Chương 1: Cấu trúc dữ liệu cơ bản"
pdf: "14AnalysisOfAlgorithms.pdf"
order: 3
---

:::prereq Bạn cần biết trước
- Cách đọc phần tử mảng theo chỉ số `a[i]` và khái niệm `O(log N)` từ Chương 0.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu rõ cơ chế chia đôi không gian tìm kiếm của **[[binary search|Tìm kiếm nhị phân]]** trong **`O(log N)`**.
- Viết chuẩn xác hàm `BinarySearch.indexOf(a, key)` không bị lỗi tràn số `(lo + hi) / 2` hay lặp vô tận.
- Biết cách mở rộng Binary Search sang tìm biên trái/phải cho phần tử trùng lặp và tìm kiếm trên không gian đáp án.
:::

## 1. Tại sao cần Tìm kiếm nhị phân?

:::why Tìm kiếm giữa hàng tỷ phần tử chỉ trong 30 bước!
Ở Bài 0.1, tìm kiếm tuyến tính cần tối đa `1.000.000.000` phép so sánh nếu có 1 tỷ phần tử. Nhưng nếu danh sách **đã được sắp xếp**, **Tìm kiếm nhị phân** chỉ cần tối đa **`30` bước** (`log₂(10^9) ≈ 29.9`)! Đó là một trong những bước nhảy vọt hiệu năng ngoạn mục nhất trong tin học.
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy nhớ lại cách bạn tra một từ trong **cuốn từ điển giấy dày 1.000 trang**:
1. Bạn không bao giờ lật từ trang 1, trang 2, trang 3...
2. Bạn mở thẳng **giữa cuốn sách (trang 500)**. Nếu từ cần tìm đứng sau vần đó theo bảng chữ cái, bạn **vứt bỏ luôn nửa đầu** (trang 1–500) không thèm nhìn tới nữa!
3. Bạn tiếp tục mở đôi phần còn lại (trang 750), cứ chia đôi như vậy cho tới khi gặp đúng trang cần tìm.

:::figure binary-search-halving | Sau mỗi bước kiểm tra a[mid], một nửa mảng lập tức bị loại bỏ khỏi phạm vi [lo..hi].
:::

## 3. Cơ chế hoạt động từng bước

Giả sử mảng `a[]` **đã sắp xếp tăng dần** và ta cần tìm `key`:
1. Đặt hai biên `lo = 0` và `hi = a.length - 1`.
2. Khi `lo <= hi`:
   - Tính vị trí chính giữa: `mid = lo + (hi - lo) / 2` (viết thế này để tránh tràn `int` nếu `lo + hi > Integer.MAX_VALUE`).
   - Nếu `key < a[mid]`: đáp án (nếu có) chỉ có thể nằm bên trái → đặt `hi = mid - 1`.
   - Ngược lại nếu `key > a[mid]`: đáp án chỉ có thể nằm bên phải → đặt `lo = mid + 1`.
   - Ngược lại (`key == a[mid]`): tìm thấy! Trả về ngay `mid`.
3. Nếu thoát khỏi vòng lặp (`lo > hi`): không tồn tại `key` → trả về `-1`.

## 4. Chạy tay trên giấy

:::trace Tìm key = 23 trên mảng đã sắp xếp [2, 5, 8, 12, 16, 23, 38, 56, 72] (9 phần tử, index 0..8)
| Bước | `lo` | `hi` | `mid` | `a[mid]` | So sánh với `23` | Hành động tiếp theo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `0` | `8` | `4` | `16` | `23 > 16` | Bỏ nửa trái → đặt `lo = 5` |
| 2 | `5` | `8` | `6` | `38` | `23 < 38` | Bỏ nửa phải → đặt `hi = 5` |
| 3 | `5` | `5` | `5` | `23` | **`23 == 23`** | **Trả về `5` (chỉ mất 3 bước!)** |
:::

:::check binary-search:chk1
:::

## 5. Mô phỏng trực quan Binary Search

Quan sát các ô bị loại bỏ tự động mờ đi, hai con trỏ `lo`, `hi` thu hẹp lại và con trỏ `mid` nhảy tới giữa ở mỗi bước:

:::demo binary-search | Trực quan hóa Tìm kiếm nhị phân (O(log N))
:::

## 6. Giải thích code Java từng khối

:::codewalk BinarySearch.java
:::

:::check binary-search:chk2
:::

## 7. Phân tích độ phức tạp từng bước

- Sau bước 1, đoạn cần tìm còn tối đa `N / 2` phần tử.
- Sau bước 2, còn tối đa `N / 4`.
- Sau `k` bước, còn tối đa `N / 2^k` phần tử.
- Vòng lặp dừng chậm nhất khi `N / 2^k < 1` ⇔ `k > log₂ N`. Vậy số lần lặp tối đa là **`⌊log₂ N⌋ + 1`** → **`O(log N)`**.
- Bộ nhớ phụ (phiên bản vòng lặp): chỉ 3 biến nguyên `lo, hi, mid` → **`O(1)`**.

## 8. So sánh: Tìm kiếm nhị phân vs Tìm kiếm tuyến tính

:::compare Khi nào dùng Binary Search?
- Dùng **Binary Search (`O(log N)`)** khi dữ liệu nằm trên cấu trúc cho đọc ngẫu nhiên `O(1)` (mảng) và **đã sắp xếp** (hoặc cần tìm nhiều lần nên đáng bỏ công sắp xếp một lần `O(N log N)` rồi tìm kiếm hàng nghìn lần `O(log N)`).
- Nếu mảng **chưa sắp xếp** và bạn chỉ tìm **đúng 1 lần rồi bỏ**, hãy dùng **Tìm kiếm tuyến tính (`O(N)`)** vì sắp xếp trước tốn `O(N log N)` còn chậm hơn!
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 4 lỗi dễ mắc khi cài Binary Search
1. **Chạy trên mảng chưa sắp xếp**: Kết quả sai ngẫu nhiên mà không hề báo lỗi!
2. **Viết `mid = (lo + hi) / 2`**: Gây tràn số `int` nếu mảng có hơn 1 tỷ phần tử. Luôn viết `lo + (hi - lo) / 2`.
3. **Viết nhầm `while (lo < hi)` hoặc quên `- 1` / `+ 1`**: Dễ rơi vào lặp vô tận hoặc bỏ sót trường hợp mảng còn 1 phần tử (`lo == hi`).
4. **Dùng cho Linked List**: Dù Linked List có sắp xếp sẵn, nhảy tới nút `mid` vẫn tốn `O(N)` nên không đạt `O(log N)`.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz binary-search
:::

## 11. Tổng kết bài học

Bạn đã làm chủ thuật toán **Tìm kiếm nhị phân `O(log N)`**, nền tảng trực tiếp để xây dựng `BinarySearchST` (Chương 3) và giải các bài toán chia đôi không gian đáp án (`mySqrt`, `lower_bound`). Hãy đánh dấu hoàn thành để bước vào **Chương 2: Các thuật toán Sắp xếp**!
