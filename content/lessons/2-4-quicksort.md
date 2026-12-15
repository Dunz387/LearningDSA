---
id: 2-4-quicksort
title: "2.4 Sắp xếp nhanh (Quicksort)"
chapter: "Chương 2: Sắp xếp & Hàng đợi ưu tiên"
pdf: "23Quicksort.pdf"
order: 2
---

:::prereq Bạn cần biết trước
- Khái niệm đệ quy (hàm tự gọi lại chính nó trên một đoạn con nhỏ hơn của mảng).
- Cách hoán đổi hai phần tử `exch(a, i, j)` trong mảng Java.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu rõ cơ chế **chia để trị ([[divide and conquer]])** và bước **phân hoạch ([[partition]])** kiểu Hoare trong **[[quicksort|Quicksort]]**.
- Tự đọc và viết được hàm `partition(a, lo, hi)` chuẩn Sedgewick, giải thích được vì sao phải dừng khi gặp khóa bằng **phần tử chốt ([[pivot]])**.
- Phân tích được vì sao Quicksort đạt `~ 2N ln N` trung bình, cần bước **xáo trộn ngẫu nhiên ([[shuffle]])** để tránh `O(N²)`, và biết hai biến thể cực mạnh: **[[quick-select|Quick-select]]** và **[[3-way quicksort|3-way Quicksort]]**.
:::

## 1. Tại sao cần Quicksort?

:::why Thuật toán sắp xếp phổ biến nhất trong thực tế
Nếu bạn gọi `Arrays.sort(int[])` trong Java hay `qsort` trong C, bên dưới đều là biến thể của **Quicksort**! Dù **Mergesort** cũng đạt `O(N log N)` nhưng Mergesort phải cấp phát thêm mảng phụ kích thước `N`. Quicksort sắp xếp **tại chỗ ([[in-place]])**, vòng lặp bên trong cực ngắn nên trong thực tế thường chạy nhanh hơn cả Mergesort và Heapsort.
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy tưởng tượng cô giáo cần xếp hàng `N` học sinh theo chiều cao, nhưng thay vì so sánh từng cặp từ đầu đến cuối, cô gọi một bạn **làm mốc — gọi là [[pivot]] (phần tử chốt)** đứng ra giữa sân:
1. Tất cả những bạn **thấp hơn hoặc bằng** bạn mốc đứng dạt sang **bên trái**.
2. Tất cả những bạn **cao hơn hoặc bằng** bạn mốc đứng dạt sang **bên phải**.
3. Sau bước này — gọi là **phân hoạch ([[partition]])** — riêng bạn mốc đã đứng **chính xác 100% vị trí cuối cùng** của mình! Cô chỉ việc lặp lại y hệt quy trình cho nhóm bên trái và nhóm bên phải (**[[divide and conquer|chia để trị]]**).

Điểm khác biệt thú vị giữa Mergesort và Quicksort:
- **Mergesort**: Chia đôi mù quáng trước, làm việc nặng ở bước gộp (`merge`) *sau* khi đệ quy.
- **Quicksort**: Làm việc nặng ở bước phân hoạch (`partition`) *trước*, rồi đệ quy nhẹ nhàng lên hai nửa độc lập.

:::figure quicksort-partition | Bất biến phân hoạch Hoare: i đi tìm số lớn hơn chốt để đẩy sang phải, j đi tìm số nhỏ hơn chốt để kéo sang trái.
:::

## 3. Cơ chế hoạt động từng bước

Hàm `Quick.sort(a)` gồm 3 bước rõ ràng:
1. **Xáo trộn ngẫu nhiên ([[shuffle]])**: Hoán vị ngẫu nhiên toàn bộ mảng đầu vào. Điều này đảm bảo ta không bị "sập bẫy" rơi vào trường hợp xấu nhất `O(N²)` nếu dữ liệu vốn đã sắp xếp sẵn.
2. **Phân hoạch `j = partition(a, lo, hi)`**:
   - Chọn chốt `pivot = a[lo]`. Đặt con trỏ `i = lo` (sẽ tăng trước `++i`) và `j = hi + 1` (sẽ giảm trước `--j`).
   - Lặp vô hạn:
     - Cho `i` chạy sang phải khi `a[++i] < pivot` (dừng nếu chạm `hi` hoặc gặp phần tử `>= pivot`).
     - Cho `j` chạy sang trái khi `pivot < a[--j]` (dừng nếu chạm `lo` hoặc gặp phần tử `<= pivot`).
     - Nếu `i >= j` thì thoát vòng lặp! Ngược lại đổi chỗ `a[i]` và `a[j]` rồi tiếp tục quét.
   - Cuối cùng, đổi chỗ `a[lo]` với `a[j]` để chốt nằm yên tại vị trí `j`, rồi trả về `j`.
3. **Đệ quy hai nửa**: Gọi `sort(a, lo, j - 1)` và `sort(a, j + 1, hi)` (điều kiện dừng: `if (hi <= lo) return;`).

## 4. Chạy tay trên giấy trước khi xem code

:::trace Chạy tay lần partition(a, 0, 7) đầu tiên trên mảng [5, 3, 8, 1, 9, 2, 7, 4]
Với chốt `pivot = a[0] = 5`, hãy theo dõi hai con trỏ `i` và `j`:

| Lượt | Hành động của `i` (sang phải) | Hành động của `j` (sang trái) | Mảng sau khi đổi chỗ | Ghi chú |
| --- | --- | --- | --- | --- |
| Khởi tạo | `i = 0` | `j = 8` | `[5, 3, 8, 1, 9, 2, 7, 4]` | `pivot = 5` |
| Vòng 1 | `3 < 5` (qua) → dừng tại `i = 2` (`8 ≥ 5`) | Dừng ngay tại `j = 7` (`4 ≤ 5`) | `[5, 3, 4, 1, 9, 2, 7, 8]` | `i < j` → đổi `a[2]` và `a[7]` |
| Vòng 2 | `1 < 5` (qua) → dừng tại `i = 4` (`9 ≥ 5`) | `7 > 5` (qua) → dừng tại `j = 5` (`2 ≤ 5`) | `[5, 3, 4, 1, 2, 9, 7, 8]` | `i < j` → đổi `a[4]` và `a[5]` |
| Vòng 3 | Dừng ngay tại `i = 5` (`9 ≥ 5`) | Dừng ngay tại `j = 4` (`2 ≤ 5`) | `[5, 3, 4, 1, 2, 9, 7, 8]` | **`i = 5 ≥ j = 4`** → thoát! |
| Kết thúc | — | `j = 4` | **`[2, 3, 4, 1, 5, 9, 7, 8]`** | Đổi `a[0]` và `a[4]` → `5` chốt tại **chỉ số 4** |
:::

:::check quicksort:chk1
:::

## 5. Mô phỏng trực quan Quicksort

Nhấn **Chạy** để xem mảng `[5, 3, 8, 1, 9, 2, 7, 4]` tự phân hoạch, các cột xanh lá đánh dấu vị trí đã cố định sau mỗi lần gọi `partition`, kèm bộ đếm số phép so sánh và đổi chỗ thực tế!

:::demo quicksort | Trực quan hóa từng bước Hoare Partition & đệ quy Quicksort
:::

## 6. Giải thích code Java từng khối

:::codewalk Quick.java
:::

:::check quicksort:chk2
:::

## 7. Phân tích độ phức tạp từng bước

Hãy đếm số phép so sánh trong một lần gọi `partition(a, lo, hi)` trên đoạn độ dài `m = hi - lo + 1`:
- Con trỏ `i` chỉ tiến sang phải, con trỏ `j` chỉ lùi sang trái cho đến khi gặp nhau → tổng quãng đường hai con trỏ đi qua đúng cỡ `m`, tức mỗi phần tử bị so sánh khoảng **1 lần** (`~ m` phép so sánh).

Khi dữ liệu đã được **[[shuffle]]** ngẫu nhiên, cây đệ quy chia mảng tương đối cân bằng qua nhiều tầng:

:::figure quicksort-tree | Cây đệ quy Quicksort: mỗi tầng tốn ~ N phép so sánh, sâu trung bình ~ 1.39 log₂ N tầng.
:::

Từ công thức truy hồi cho số phép so sánh trung bình `C_N = (N + 1) + (1/N) * Σ (C_k + C_{N-1-k})`:
- **Trung bình**: **`C_N ~ 2N ln N ≈ 1.39 N lg N`** phép so sánh và **`~ 1/3 N ln N`** phép đổi chỗ (`O(N log N)`). Tuy nhiều hơn Mergesort (~`N lg N`) khoảng 39% số phép so sánh, Quicksort ít phải di chuyển dữ liệu hơn nên chạy nhanh hơn!
- **Trường hợp tốt nhất**: Mọi chốt luôn rơi đúng giữa `N/2` → **`~ N lg N`**.
- **Trường hợp xấu nhất**: Chốt luôn là phần tử nhỏ nhất hoặc lớn nhất (ví dụ mảng đã sắp xếp sẵn mà quên `shuffle`), cây đệ quy bị lệch thành chuỗi `N, N-1, N-2, ..., 1` → **`N + (N-1) + ... + 1 ≈ N²/2` = `O(N²)`**.
- **Bộ nhớ phụ ([[space complexity]])**: Sắp xếp **[[in-place]]** trên chính mảng `a[]`, chỉ tốn **`O(log N)`** ngăn xếp lời gọi đệ quy trung bình (và xấu nhất `O(N)` nếu không giới hạn chiều sâu).

### Hai biến thể cực hay từ Sedgewick
1. **[[quick-select|Quick-select]] (Tìm phần tử nhỏ thứ `k` trong `O(N)` trung bình)**: Sau khi gọi `j = partition(a, lo, hi)`, nếu `j == k` thì trả về `a[k]`; nếu `j < k` chỉ tìm tiếp bên phải (`lo = j + 1`); ngược lại chỉ tìm bên trái (`hi = j - 1`). Tổng công việc `N + N/2 + N/4 + ... ≈ 2N = O(N)`!
2. **[[3-way quicksort|3-way Quicksort]] (Phân hoạch 3 đường của Dijkstra)**: Dùng 3 con trỏ `lt, i, gt` chia mảng thành 3 vùng: `< pivot` | `= pivot` | `> pivot`. Khi mảng có nhiều giá trị trùng lặp (ví dụ lọc theo tuổi, giới tính, trạng thái), độ phức tạp rút thẳng từ `O(N log N)` xuống **`O(N)`**.

## 8. So sánh Quicksort với Mergesort & Insertion Sort

:::compare Khi nào chọn thuật toán sắp xếp nào?
| Tiêu chí | **Quicksort (chuẩn)** | **Mergesort** | **3-way Quicksort** |
| --- | --- | --- | --- |
| Tốc độ trung bình | **`O(N log N)`** (nhanh nhất thực tế) | `O(N log N)` | `O(N log N)`, tới **`O(N)`** nếu nhiều trùng |
| Tốc độ xấu nhất | `O(N²)` (cực hiếm nếu đã shuffle) | **`O(N log N)` đảm bảo** | `O(N²)` (cực hiếm) |
| Bộ nhớ phụ | **`O(log N)` (in-place)** | `O(N)` (cần mảng phụ) | `O(log N)` |
| **[[stable|Ổn định (Stable)]]**? | **Không** | **Có** | **Không** |
:::

> **Mẹo thực tế (Java `Arrays.sort`)**: Java dùng **Dual-Pivot Quicksort** cho các kiểu nguyên thủy (`int[]`, `double[]`) vì không cần tính ổn định, nhưng dùng **Timsort** (lai Mergesort + Insertion Sort) cho mảng đối tượng (`Object[]`) để bảo toàn tính ổn định!

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 sai lầm làm Quicksort chạy chậm hoặc sai kết quả
1. **Không dừng khi gặp phần tử bằng chốt (`a[++i] <= pivot`)**: Nếu mảng có toàn số giống nhau `[7, 7, 7, ..., 7]`, con trỏ `i` sẽ lao thẳng tới cuối mảng khiến Quicksort tụt về **`O(N²)`**. Luôn viết dấu `<` ngặt để dừng lại ở khóa bằng nhau!
2. **Quên điều kiện biên `if (i == hi) break;` hoặc `if (j == lo) break;`**: Có thể gây lỗi vượt biên `ArrayIndexOutOfBoundsException` (lưu ý `if (j == lo) break` thực chất thừa nếu `a[lo] == pivot`, nhưng giữ lại giúp code đối xứng và dễ đọc).
3. **Tin vào mảng "gần như đã sắp xếp" mà bỏ qua `shuffle`**: Dữ liệu thực tế rất hay có sẵn thứ tự tăng/giảm. Không xáo trộn (hoặc không chọn chốt Median-of-3) rất dễ làm server bị treo vì `O(N²)`.
:::

## 10. Kiểm tra & Bài tập áp dụng

Hãy thử dự đoán vị trí chốt ngay trên mảng `[5, 3, 8, 1, 9, 2, 7, 4]` (bạn có thể bấm **Xem lại trong demo** để đối chiếu) và luyện tập hai bài code Java:

:::quiz quicksort
:::

## 11. Tổng kết bài học

Quicksort chinh phục hiệu năng thực tế nhờ phân hoạch **tại chỗ** bằng hai con trỏ `i, j`, bảo vệ hiệu năng `O(N log N)` bằng bước **xáo trộn ngẫu nhiên**, và mở rộng mạnh mẽ sang **Quick-select (`O(N)`)** cũng như **3-way Quicksort**. Nhấn **Đánh dấu hoàn thành** rồi tiếp tục sang **4.1 Đồ thị vô hướng: DFS & BFS** nhé!
