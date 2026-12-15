---
id: 3-4-hash-tables
title: "3.4 Bảng băm (Hash Tables)"
chapter: "Chương 3: Tìm kiếm & Cây, Bảng băm"
pdf: "34HashTables.pdf"
order: 4
---

:::prereq Bạn cần biết trước
- Mảng 1 chiều (`O(1)` truy cập theo chỉ số), Danh sách liên kết và khái niệm Symbol Table (Bài 3.1).
:::

:::goals Sau bài này bạn sẽ...
- Hiểu cách **hàm băm ([[hash function|Hash Function]])** biến một khóa bất kỳ thành chỉ số mảng `[0..M-1]` để đạt tra cứu **`O(1)` trung bình**.
- Nắm vững hai chiến lược xử lý **đụng độ ([[collision|Collision]])**: **nối dây chuyền ([[separate chaining|Separate Chaining]])** và **dò tuyến tính ([[linear probing|Linear Probing]])**.
- Biết quy tắc cài đặt `hashCode()` + `equals()` chuẩn Java và khi nào nên chọn `HashMap` vs `TreeMap`.
:::

## 1. Tại sao cần Bảng băm?

:::why Tra cứu dữ liệu chỉ trong 1 bước — O(1)!
Cây Đỏ–Đen đạt `O(log N)` đã rất nhanh, nhưng nếu dữ liệu không cần xếp theo thứ tự (`min`/`max`/dải `[a..b]`) mà chỉ cần hỏi chính xác *"Khóa X có tồn tại không và giá trị là gì?"*, **[[hash table|Bảng băm (Hash Table)]]** trả lời gần như **tức thì `O(1)`** — bất kể bảng có 100 hay 100 triệu phần tử!
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy hình dung **tủ gửi đồ tự động 100 ngăn** ở siêu thị đánh số `0..99`. Thay vì đi dò từng ngăn hay mở ngăn giữa tìm kiếm nhị phân, bạn dùng một công thức toán học — gọi là **[[hash function|hàm băm (Hash Function)]]** — tính thẳng từ tên/mã số của khách ra **đúng số ngăn tủ** (ví dụ `h("An") = 42`) và bước thẳng tới mở ngăn `42` trong `O(1)`!

Vì số lượng khóa có thể vô hạn mà số ngăn `M` hữu hạn, chắc chắn sẽ có lúc **hai khóa khác nhau lại tính ra cùng một số ngăn** — gọi là **[[collision|đụng độ băm (Collision)]]**. Có 2 cách xử lý kinh điển:
1. **[[separate chaining|Nối dây chuyền (Separate Chaining)]]**: Biến mỗi ngăn `st[i]` thành một cái móc treo một **danh sách liên kết** nhỏ chứa các khóa bị đụng nhau tại `i`.
2. **[[linear probing|Dò tuyến tính (Linear Probing)]]**: Không dùng danh sách liên kết! Nếu ngăn `i` đã có người ngồi, ta bước sang **`i + 1`**, **`i + 2`** (vòng lại `% M`) cho tới khi gặp ngăn trống đầu tiên!

:::figure hash-collisions | So sánh 2 cách xử lý đụng độ: Separate Chaining nối dài chuỗi ở cùng ngăn; Linear Probing dò sang ô trống kế bên.
:::

## 3. Cơ chế hoạt động & Hàm băm trong Java

Trong Java, mọi đối tượng đều có phương thức `hashCode()`. Sedgewick chỉ rõ công thức chuẩn chuyển thành chỉ số mảng `[0..M-1]`:
```java
int hash(Key key) {
    return (key.hashCode() & 0x7fffffff) % M;
}
```
*(Phép `& 0x7fffffff` xóa bit dấu âm để không bao giờ bị lỗi chỉ số mảng âm — ngay cả khi `hashCode() == Integer.MIN_VALUE`, nơi `Math.abs()` vẫn bị âm!)*

## 4. Chạy tay trên giấy

:::trace Mô phỏng Linear Probing với bảng M = 7 (hash(k) = k % 7): put 10, 17, 24, 3
- `put(10)`: `10 % 7 = 3`. Ô `[3]` trống → đặt `10` vào `[3]`.
- `put(17)`: `17 % 7 = 3`. Ô `[3]` đang có `10` (**đụng độ!**) → dò sang `[4]` trống → đặt `17` vào `[4]`.
- `put(24)`: `24 % 7 = 3`. Đụng `[3]`, đụng `[4]` → dò tới `[5]` trống → đặt `24` vào **`[5]`**.
- `put(3)`: `3 % 7 = 3`. Đụng `[3], [4], [5]` → dò tới `[6]` trống → đặt `3` vào `[6]`.
- `get(24)`: Băm ra `[3]` → kiểm tra `[3]` (10≠24) → `[4]` (17≠24) → **`[5]` (24==24) → Trả về kết quả!**
:::

:::check hash-tables:chk1
:::

## 5. Mô phỏng trực quan Bảng băm (Chaining & Probing)

Hãy chuyển qua lại giữa hai preset **Separate Chaining (M=5)** và **Linear Probing (M=7)** để xem công thức băm chạy trực tiếp, chuỗi nối tại ngăn `[2]`, và các bước nhảy dò tuyến tính khi đụng độ!

:::demo hash-table | Trực quan hóa Separate Chaining và Linear Probing
:::

## 6. Giải thích code Java từng khối

:::codewalk HashTable.java
:::

:::check hash-tables:chk2
:::

## 7. Phân tích độ phức tạp & Hệ số tải (Load Factor)

- **Separate Chaining**: Với `N` khóa phân bố đều vào `M` ngăn, độ dài trung bình mỗi danh sách là `α = N / M`. Chọn `M ≈ N / 5` (tức trung bình chỉ ~5 phần tử/ngăn) giúp `get()` và `put()` chạy trong **`O(1)` trung bình**! (Trong Java 8 `HashMap`, nếu một ngăn quá dài > 8 nút do đụng độ xấu, nó tự chuyển ngăn đó sang Red-Black Tree để chặn xấu nhất còn `O(log N)`!).
- **Linear Probing**: Luôn giữ mảng rỗng tối thiểu một nửa (**hệ số tải `N / M ≤ 1/2`** bằng cách nhân đôi mảng khi đầy 50% và băm lại). Khi đó chi phí tìm thấy trung bình chỉ **`~ 1.5`** lần thăm ô và tìm không thấy chỉ **`~ 2.5`** lần thăm ô!

## 8. So sánh tổng hợp Chương 3: Nên chọn Symbol Table nào?

:::compare Chọn BinarySearchST, BST, Red-Black hay Hash Table?
| Cấu trúc | Tìm / Chèn (Trung bình) | Tìm / Chèn (Xấu nhất) | Có thứ tự (`min`, `range`)? | Chọn khi nào? |
| --- | --- | --- | --- | --- |
| **Red-Black BST (`TreeMap`)** | `O(log N)` | **`O(log N)`** | **Có** | Cần min/max, duyệt tăng dần, dải `[a..b]`, hoặc chống tấn công xấu nhất |
| **Hash Table (`HashMap`)** | **`O(1)`** | `O(N)` (hiếm) | **Không** | Cần tốc độ tra cứu/đếm tần suất nhanh nhất, không cần thứ tự |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 sai lầm kinh điển khi dùng Bảng băm
1. **Xóa phần tử trong Linear Probing bằng cách gán thẳng `keys[i] = null`**: Sẽ cắt đứt đường dò của các khóa phía sau! Phải băm lại (`put` lại) toàn bộ các phần tử liền kề sau ô vừa xóa.
2. **Ghi đè `equals()` mà quên ghi đè `hashCode()` trong Java**: Vi phạm quy tắc bắt buộc (*"hai đối tượng bằng nhau `equals()` PHẢI có cùng `hashCode()`"*), khiến `HashMap.get()` tìm không ra khóa dù khóa rõ ràng nằm trong map!
3. **Dùng khóa có thể thay đổi giá trị (mutable key) sau khi đưa vào HashMap**: Nếu sửa trường bên trong khóa khiến `hashCode()` đổi, khóa đó sẽ "mất tích" mãi mãi trong ngăn cũ!
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz hash-tables
:::

## 11. Tổng kết bài học

Chúc mừng bạn đã hoàn thành trọn vẹn **Chương 3**! Từ mảng có thứ tự, BST, Cây Đỏ–Đen đến **Bảng băm (`O(1)`)**, bạn đã nắm toàn bộ vũ khí tra cứu dữ liệu cốt lõi. Giờ hãy tiến vào phần cuối cùng đầy thú vị: **Chương 4 — Thuật toán Đồ thị**!
