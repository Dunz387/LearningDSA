---
id: 2-2-mergesort
title: "2.2 Sắp xếp trộn (Mergesort)"
chapter: "Chương 2: Sắp xếp & Hàng đợi ưu tiên"
pdf: "22Mergesort.pdf"
order: 2
---

:::prereq Bạn cần biết trước
- Khái niệm hàm đệ quy và kiến thức về độ phức tạp `O(N log N)`.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu trọn vẹn triết lý **chia để trị ([[divide and conquer]])** của **[[mergesort|Mergesort]]** và thao tác gộp tuyến tính `merge(a, aux, lo, mid, hi)`.
- Giải thích được vì sao Mergesort **luôn đảm bảo `O(N log N)`** trong mọi trường hợp và luôn **[[stable|ổn định (stable)]]** (được Java dùng cho `Arrays.sort(Object[])`).
- Nắm được chứng minh cận dưới `Ω(N log N)` và bài toán ứng dụng đếm cặp nghịch thế.
:::

## 1. Tại sao cần Mergesort?

:::why Sắp xếp 1 triệu phần tử chỉ trong ~0,1 giây bất chấp đầu vào xấu nhất!
Các thuật toán ở Bài 2.1 chạy `O(N²)` sẽ mất hàng chục phút cho `N = 10^6`. **Mergesort** (do John von Neumann phát minh năm 1945) cam kết **không bao giờ vượt quá `O(N log N)`** dù mảng đầu vào có đảo ngược hay lộn xộn đến đâu, đồng thời bảo toàn tuyệt đối **tính ổn định**!
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy tưởng tượng bạn và người bạn thân cần xếp thứ tự một chồng **1.000 bài thi** theo điểm từ thấp tới cao:
1. Bạn **chia đôi** chồng bài: bạn tự xếp 500 bài bên trái, người bạn xếp 500 bài bên phải (mỗi người lại chia đôi tiếp cho tới khi chỉ còn 1 bài thì mặc nhiên đã xếp!).
2. Khi cả hai đều đưa lại cho bạn 2 xấp 500 bài **đã xếp sẵn tăng dần**, việc **trộn (merge)** cực dễ: bạn chỉ cần nhìn **tờ trên cùng của hai xấp**, tờ nào điểm nhỏ hơn thì nhấc ra đặt xuống trước! Không bao giờ cần nhìn xuống bên dưới hai xấp!

:::figure mergesort-tree | Cây chia để trị Mergesort: có log₂ N tầng, mỗi tầng thao tác gộp tốn tổng cộng tuyến tính N → N lg N.
:::

## 3. Cơ chế hoạt động từng bước

1. Cấp phát mảng phụ `aux[]` kích thước `N` **một lần duy nhất** ở hàm ngoài `sort(a)`.
2. Hàm đệ quy `sort(a, aux, lo, hi)`:
   - Nếu `hi <= lo` (đoạn còn `≤ 1` phần tử): thoát.
   - Tính điểm giữa `mid = lo + (hi - lo) / 2`.
   - Đệ quy xếp nửa trái `[lo..mid]` và nửa phải `[mid+1..hi]`.
   - Gọi `merge(a, aux, lo, mid, hi)`: chép đoạn `[lo..hi]` sang `aux[]`, dùng 2 con trỏ `i = lo` và `j = mid + 1` so sánh lần lượt rồi ghi phần tử nhỏ hơn vào `a[k]`.

## 4. Chạy tay thao tác `merge`

:::trace Trộn 2 nửa đã xếp [3, 8] và [1, 7] trong mảng [lo=0 .. mid=1 .. hi=3]
Chép sang `aux = [3, 8, 1, 7]`. Đặt `i = 0` (chỉ `3`) và `j = 2` (chỉ `1`):

| `k` | So sánh `aux[j]` vs `aux[i]` | Giá trị chọn ghi vào `a[k]` | Con trỏ tăng |
| --- | --- | --- | --- |
| `0` | `1 < 3` | **`1`** (`a[0] = 1`) | `j → 3` (`7`) |
| `1` | `7 < 3` (Sai) | **`3`** (`a[1] = 3`) | `i → 1` (`8`) |
| `2` | `7 < 8` | **`7`** (`a[2] = 7`) | `j → 4` (hết phải!) |
| `3` | Bên phải đã hết (`j > hi`) | **`8`** (`a[3] = 8`) | `i → 2` (Xong!) |

Kết quả: **`[1, 3, 7, 8]`**.
:::

:::check mergesort:chk1
:::

## 5. Mô phỏng trực quan Mergesort

Theo dõi khung đoạn `[lo..hi]`, thanh **Call Stack** đệ quy bên dưới và từng phần tử được chọn đặt vào vị trí sau khi trộn:

:::demo mergesort | Trực quan hóa chia để trị Mergesort (Merge.java)
:::

## 6. Giải thích code Java từng khối

:::codewalk Merge.java
:::

:::check mergesort:chk2
:::

## 7. Phân tích độ phức tạp & Tối ưu thực tế

Gọi `C(N)` là số phép so sánh để xếp mảng cỡ `N`. Ta có công thức truy hồi:
`C(N) ≤ C(⌈N/2⌉) + C(⌊N/2⌋) + N`, với `C(1) = 0`.
Giải ra (khi `N = 2^n`): **`C(N) ≤ N log₂ N`** (`O(N log N)` trong cả 3 trường hợp!).
- **Bộ nhớ phụ ([[space complexity]])**: tốn **`O(N)`** cho mảng `aux[]` (+ `O(log N)` cho call stack).
- **3 mẹo tối ưu từ `22Mergesort.pdf`**:
  1. Dùng **Insertion Sort** cho đoạn con nhỏ (`hi - lo <= 7`).
  2. Kiểm tra trước `if (a[mid] <= a[mid + 1]) return;` — nếu hai nửa đã nối tiếp sẵn thì bỏ qua `merge` luôn!
  3. Loại bỏ bước copy sang `aux[]` bằng cách đổi vai trò `a` và `aux` qua từng tầng đệ quy.

## 8. So sánh: Mergesort vs Quicksort

:::compare Chọn Mergesort hay Quicksort?
| Tiêu chí | **Mergesort** | **Quicksort** |
| --- | --- | --- |
| Độ phức tạp xấu nhất | **`O(N log N)` đảm bảo 100%** | `O(N²)` (hiếm nếu đã shuffle) |
| Bộ nhớ phụ | `O(N)` (tốn mảng `aux[]`) | **`O(log N)` (in-place)** |
| **[[stable|Ổn định (Stable)]]**? | **Có (rất quan trọng với Object)** | Không |
| Ứng dụng trong Java | `Arrays.sort(Object[])` (Timsort) | `Arrays.sort(int[])` (Dual-Pivot) |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi dễ sai khi cài Mergesort
1. **Khai báo `new int[hi - lo + 1]` bên trong `merge()`**: Gây cấp phát hàng triệu mảng rác! Luôn tạo `aux[]` 1 lần ở ngoài cùng.
2. **Quên kiểm tra `i > mid` hoặc `j > hi` trước khi đọc `aux[i]` / `aux[j]`**: Dễ đọc lấn sang nửa còn lại hoặc gây lỗi vượt biên mảng `hi + 1`.
3. **Viết `aux[j] <= aux[i]` thay vì `<`**: Khi hai phần tử bằng nhau mà lại lấy bên phải trước sẽ làm **mất tính ổn định** của Mergesort!
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz mergesort
:::

## 11. Tổng kết bài học

Bạn đã nắm vững **Mergesort** — thuật toán chia để trị **ổn định**, **đảm bảo `O(N log N)` mọi lúc**, và biết cách biến tấu để đếm cặp nghịch thế. Tiếp theo ở **2.3 Hàng đợi ưu tiên & Binary Heap**, ta sẽ học cách luôn lấy được phần tử lớn nhất chỉ trong `O(log N)`!
