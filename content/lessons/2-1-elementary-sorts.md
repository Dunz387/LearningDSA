---
id: 2-1-elementary-sorts
title: "2.1 Sắp xếp cơ bản (Selection & Insertion)"
chapter: "Chương 2: Sắp xếp & Hàng đợi ưu tiên"
pdf: "21ElementarySorts.pdf"
order: 1
---

:::prereq Bạn cần biết trước
- Vòng lặp `for` lồng nhau và thao tác hoán đổi hai phần tử mảng trong Java.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu rõ cách hoạt động và sự khác biệt giữa **[[selection sort|Selection Sort]]**, **[[insertion sort|Insertion Sort]]** và **[[shellsort|Shellsort]]**.
- Hiểu khái niệm **sắp xếp ổn định ([[stable|Stability]])** và biết vì sao Insertion Sort ổn định còn Selection Sort thì không.
- Biết khi nào thuật toán cơ bản `O(N²)` lại nhanh hơn cả `O(N log N)` (mảng nhỏ, mảng gần có thứ tự).
:::

## 1. Tại sao phải học các thuật toán sắp xếp O(N²) trước?

:::why Mảnh ghép không thể thiếu ngay cả trong các thuật toán nhanh nhất!
Nghe có vẻ nghịch lý, nhưng cả **Mergesort**, **Quicksort** và hàm `Arrays.sort()` thực tế của Java đều gọi **Insertion Sort** ở bên dưới khi chia nhỏ xuống các đoạn `≤ 7–15` phần tử! Hiểu thấu đáo Selection & Insertion Sort là nền tảng để bạn hiểu tại sao **tính ổn định** và **số lần nghịch thế** lại quan trọng đến vậy.
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

- **[[selection sort|Sắp xếp chọn (Selection Sort)]]**: Mỗi lượt `i`, bạn đi nhìn hết tất cả quân bài còn lại trên bàn để **chọn ra quân nhỏ nhất**, rồi **đổi chỗ** đưa nó về vị trí `i`. Dù bộ bài đã xếp sẵn hay chưa, bạn vẫn phải nhìn đủ từ đầu tới cuối mới dám kết luận ai nhỏ nhất!
- **[[insertion sort|Sắp xếp chèn (Insertion Sort)]]**: Giống cách bạn **bốc từng quân bài mới trên tay** và **nhét lùi sang trái** vào đúng vị trí trong xấp bài đã có thứ tự trên tay trái. Nếu quân mới bốc đã lớn hơn quân ngoài cùng tay trái, bạn **dừng ngay lập tức** không cần nhích đi đâu nữa!
- **[[shellsort|Shellsort]]**: Cải tiến Insertion Sort bằng cách không chỉ đổi chỗ từng bước `1` ô mà chèn theo bước nhảy **`h` giảm dần** (như `13 → 4 → 1` theo chuỗi `3x + 1` của Knuth), giúp các phần tử nhỏ bị kẹt ở cuối bay nhanh về đầu mảng!

:::figure elementary-sorts-diagram | Selection Sort quét cố định tìm min; Insertion Sort chèn lùi sang trái và dừng sớm ngay khi gặp phần tử nhỏ hơn.
:::

## 3. Cơ chế hoạt động từng bước

**Selection Sort:**
1. Lặp `i` từ `0` đến `N - 1`.
2. Đặt `min = i`. Quét `j` từ `i + 1` đến `N - 1`: nếu `a[j] < a[min]` thì gán `min = j`.
3. Đổi chỗ `a[i]` và `a[min]`.

**Insertion Sort:**
1. Lặp `i` từ `1` đến `N - 1`.
2. Cho `j = i` chạy lùi xuống trong khi `j > 0 && a[j] < a[j - 1]`: đổi chỗ `a[j]` với `a[j - 1]`.

## 4. Chạy tay trên giấy

:::trace Chạy tay Selection Sort vs Insertion Sort trên mảng gần xếp [1, 2, 4, 3, 5, 6]
- **Selection Sort** vẫn phải thực hiện đủ `5 + 4 + 3 + 2 + 1 = 15` phép so sánh (không có cơ chế dừng sớm!).
- **Insertion Sort**:
  - `i = 1` (`2 ≥ 1`), `i = 2` (`4 ≥ 2`) → dừng ngay sau 1 so sánh mỗi lượt.
  - `i = 3` (`3 < 4`): đổi `3` và `4` → `[1, 2, 3, 4, 5, 6]`, gặp `3 ≥ 2` → dừng sớm!
  - `i = 4, 5` → dừng ngay!
  - Tổng cộng Insertion Sort chỉ mất **6 phép so sánh** và **1 phép đổi chỗ**!
:::

:::check elementary-sorts:chk1
:::

## 5. Mô phỏng trực quan Selection Sort & Insertion Sort

Hãy đổi qua lại giữa 3 preset (**Selection Sort**, **Insertion Sort**, và **Insertion trên mảng gần xếp sẵn**) để tận mắt thấy số phép so sánh và đổi chỗ thay đổi ngoạn mục thế nào:

:::demo elementary-sorts | Trực quan hóa Selection Sort & Insertion Sort
:::

## 6. Giải thích code Java từng khối

### 6.1 Selection Sort (`Selection.java`)
:::codewalk Selection.java
:::

### 6.2 Insertion Sort (`Insertion.java`)
:::codewalk Insertion.java
:::

:::check elementary-sorts:chk2
:::

## 7. Phân tích độ phức tạp từng bước

| Thuật toán | Tốt nhất | Trung bình | Xấu nhất | Bộ nhớ phụ | **[[stable|Ổn định (Stable)]]**? |
| --- | --- | --- | --- | --- | --- |
| **Selection Sort** | `~ N²/2` (`O(N²)`) | `~ N²/2` (`O(N²)`) | `~ N²/2` (`O(N²)`) | `O(1)` | **Không** |
| **Insertion Sort** | **`O(N)`** (`N - 1` so sánh, `0` đổi) | `~ N²/4` (`O(N²)`) | `~ N²/2` (`O(N²)`) | `O(1)` | **Có** |
| **Shellsort (`3x+1`)** | `O(N log N)` | `~ O(N^(5/4))` | `O(N^(3/2))` | `O(1)` | **Không** |

*(Số bước của Insertion Sort bằng đúng **số cặp nghịch thế + N - 1**, nên cực nhanh trên mảng gần sắp xếp!)*

## 8. So sánh nhanh: Khi nào chọn thuật toán nào?

:::compare Selection vs Insertion vs Shellsort
- Chọn **Insertion Sort** cho mảng nhỏ (`N ≤ 15`), mảng gần như đã sắp xếp, hoặc khi bắt buộc giữ **tính ổn định (stable)**.
- Chọn **Selection Sort** chỉ khi chi phí **ghi/hoán đổi dữ liệu** cực đắt (ví dụ ghi vào bộ nhớ Flash/EEPROM), vì nó luôn chỉ đổi chỗ tối đa `N` lần.
- Chọn **Shellsort** cho hệ thống nhúng thiếu RAM không gọi đệ quy được: code chỉ ~15 dòng, không tốn stack/mảng phụ mà chạy nhanh gấp hàng chục lần `O(N²)`.
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 2 lỗi hay gặp với Insertion Sort & Tính ổn định
1. **Viết nhầm `a[j] <= a[j - 1]` thay vì `a[j] < a[j - 1]`**: Nếu dùng dấu `<=`, khi hai phần tử bằng nhau đứng cạnh nhau, bạn lại đổi chỗ chúng → làm **hỏng mất tính ổn định** của Insertion Sort!
2. **Dùng Selection Sort làm cutoff cho Quicksort/Mergesort**: Luôn dùng **Insertion Sort** vì đoạn con sắp xếp gần đúng chạy `O(N)` và ổn định.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz elementary-sorts
:::

## 11. Tổng kết bài học

Bạn đã nắm vững bộ ba thuật toán sắp xếp sơ cấp và hiểu ý nghĩa thực tế của **tính ổn định** cùng **tính thích nghi với dữ liệu gần xếp sẵn**. Tiếp theo ở **2.2 Sắp xếp trộn (Mergesort)**, chúng ta sẽ bứt phá rào cản `O(N²)` xuống **`O(N log N)`**!
