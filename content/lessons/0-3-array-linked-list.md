---
id: 0-3-array-linked-list
title: "0.3 Mảng & Danh sách liên kết"
chapter: "Chương 0: Nền tảng & Đánh giá độ phức tạp"
pdf: "13StacksAndQueues.pdf"
order: 3
---

:::prereq Bạn cần biết trước
- Biết cách khai báo mảng `int[] a = new int[N]` và định nghĩa một lớp `class Node` cơ bản trong Java.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu cách **[[array|Mảng (Array)]]** và **[[linked list|Danh sách liên kết (Linked List)]]** tổ chức ô nhớ trong RAM.
- Giải thích được sự đánh đổi vàng trong DSA: đọc ngẫu nhiên `O(1)` của Mảng so với chèn/xóa tại chỗ `O(1)` của Danh sách liên kết.
- Tự viết được thao tác chèn, xóa, duyệt và đảo ngược một Danh sách liên kết bằng Java.
:::

## 1. Hai viên gạch nền tảng tạo nên mọi cấu trúc dữ liệu

:::why Hầu hết mọi cấu trúc phức tạp đều xây từ Mảng hoặc Linked List
Dù sau này bạn học Ngăn xếp (Stack), Hàng đợi (Queue), Bảng băm (Hash Table) hay Đồ thị (Graph), bên dưới cùng chúng đều quy về một trong hai lựa chọn lưu trữ: **đặt liền kề thành dãy (Mảng)** hoặc **nối mắt xích rời nhau (Danh sách liên kết)**!
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

- **[[array|Mảng (Array)]] giống một dãy ghế rạp chiếu phim đánh số `0, 1, 2, ...`**: Các ghế bắt buộc gắn liền sát nhau. Muốn tìm người ngồi ghế số `42`, bạn bước thẳng tới ghế `42` trong **`O(1)`**. Nhưng nếu một người mới muốn chen vào ngồi **ghế số `0`**, tất cả những người đang ngồi ghế `0..N-1` đều phải đứng dậy nhích sang phải 1 ghế (**`O(N)`**)!
- **[[linked list|Danh sách liên kết (Linked List)]] giống trò chơi truy tìm kho báu**: Mỗi mảnh giấy (gọi là **[[node|Nút / Node]]**) nằm rải rác ở bất kỳ đâu trong phòng, bên trong ghi 2 thứ: **giá trị (`item`)** và **mật thư chỉ vị trí mảnh tiếp theo (`next`)**. Muốn thêm một trạm mới vào ngay sau bạn, chỉ cần viết lại 2 tờ giấy chỉ đường (**`O(1)`**), không ai phải đổi chỗ ngồi! Đổi lại, muốn tìm bạn thứ `42` thì phải đi lần lượt từ đầu danh sách (**`O(N)`**).

:::figure array-vs-list | Khác biệt cốt lõi trong bộ nhớ: ô liền kề của Mảng vs chuỗi Node nối bằng tham chiếu next.
:::

## 3. Cơ chế chèn và xóa từng bước

**Khi chèn phần tử vào vị trí `pos` trên Mảng kích thước `N`:**
1. Kiểm tra mảng còn ô trống cuối không.
2. Cho `i` chạy ngược từ `N` về `pos + 1`, lần lượt chép `a[i] = a[i - 1]` (dời từng phần tử sang phải 1 bước).
3. Ghi `a[pos] = val`. Chi phí tỉ lệ thuận với số phần tử đứng sau `pos` → xấu nhất **`O(N)`**.

**Khi chèn đầu / xóa đầu trên Linked List (`first`):**
1. Tạo `Node` mới chứa `val`.
2. Cho `newNode.next = first` (nối về đầu cũ).
3. Cập nhật `first = newNode`. Toàn bộ danh sách phía sau giữ nguyên vị trí trong RAM → chỉ **`O(1)`**!

## 4. Chạy tay so sánh

:::trace Chèn giá trị 99 vào vị trí pos = 0 của dãy [10, 20, 30, 40]
| Bước | Trên Mảng (`Array`) | Trên Linked List (`first`) |
| --- | --- | --- |
| Ban đầu | `[10, 20, 30, 40, _]` | `10 → 20 → 30 → 40 → null` |
| Dời phần tử | Dời `40`→[4], `30`→[3], `20`→[2], `10`→[1] (**4 bước**) | **0 bước dời**! |
| Ghi mới | Gán `a[0] = 99` | Tạo `Node(99)`, nối `99.next = 10`, `first = 99` |
| Kết quả | `[99, 10, 20, 30, 40]` (**Tổng 5 bước**) | `99 → 10 → 20 → 30 → 40` (**Chỉ 2 phép gán O(1)**) |
:::

:::check array-linked-list:chk1
:::

## 5. Mô phỏng trực quan Mảng vs Linked List

Quan sát song song hai cấu trúc khi cùng thực hiện lệnh chèn: bên trên mảng phải dịch chuyển hàng loạt ô sang phải, còn bên dưới Linked List chỉ cần tạo một nút mới nối con trỏ!

:::demo array-linked-list | So sánh chèn vào Mảng (O(N)) và Linked List (O(1))
:::

## 6. Giải thích code Java từng khối

:::codewalk ArrayVsList.java
:::

:::check array-linked-list:chk2
:::

## 7. Phân tích độ phức tạp & Bộ nhớ trong Java

Trong Java (máy ảo 64-bit theo phân tích của Sedgewick):
- Một mảng `int[N]` tốn khoảng `4N + 24` bytes — cực kỳ gọn gàng và các phần tử nằm sát nhau giúp **CPU Cache** đọc siêu nhanh.
- Một danh sách liên kết `N` nút kiểu `Node<Integer>` tốn khoảng **`40N` bytes** (mỗi đối tượng `Node` tốn `16` bytes header + `8` bytes tham chiếu `item` + `8` bytes tham chiếu `next` + `8` bytes tham chiếu lớp lồng ngoài).

## 8. Bảng so sánh toàn diện

:::compare Mảng (Array) vs Danh sách liên kết (Linked List)
| Tiêu chí | **Mảng (Array)** | **Linked List** |
| --- | --- | --- |
| Đọc/ghi theo chỉ số `i` | **`O(1)`** | `O(N)` (phải duyệt từ đầu) |
| Chèn / Xóa ở **đầu** (`pos = 0`) | `O(N)` | **`O(1)`** |
| Chèn / Xóa ở **cuối** | `O(1)` (nếu còn chỗ) | `O(1)` (nếu có con trỏ `last`) |
| Chèn / Xóa tại nút `p` đã biết | `O(N)` | **`O(1)`** |
| Tìm kiếm nhị phân | **Được (`O(log N)` nếu đã xếp)** | Không trực tiếp |
| Chi phí RAM trên mỗi phần tử | Rất nhỏ (`4–8 bytes`) | Lớn hơn (`~ 32–40 bytes/Node`) |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lỗi phổ biến khi viết Linked List bằng Java
1. **Đứt dây (mất phần đuôi danh sách)**: Nếu viết `p.next = newNode;` TRƯỚC KHI lưu `newNode.next = p.next;`, toàn bộ phần sau của danh sách sẽ bị mất dấu vĩnh viễn!
2. **Lỗi `NullPointerException`**: Quên kiểm tra `if (head == null)` hoặc `while (curr != null)` trước khi truy cập `curr.next`.
3. **Dời mảng theo chiều xuôi khi chèn**: Trong `ArrayVsList.insertAt`, phải cho `i` chạy lùi từ `size` xuống `pos + 1`. Nếu chạy xuôi từ `pos`, bạn sẽ ghi đè bản sao của `a[pos]` lên toàn bộ phần sau của mảng!
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz array-linked-list
:::

## 11. Tổng kết bài học

Bạn đã nắm vững hai cấu trúc sơ khai nhất của Khoa học máy tính: **Mảng (`O(1)` đọc ngẫu nhiên)** và **Linked List (`O(1)` chèn xóa đầu/nút)**. Ở ngay **Chương 1 (Bài 1.1 Ngăn xếp & Hàng đợi)**, bạn sẽ thấy chính hai cấu trúc này đứng sau xây dựng nên `Stack` và `Queue`!
