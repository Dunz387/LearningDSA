---
id: 1-1-stack-queue
title: "1.1 Ngăn xếp (Stack) & Hàng đợi (Queue)"
chapter: "Chương 1: Cấu trúc dữ liệu cơ bản"
pdf: "13StacksAndQueues.pdf"
order: 1
---

:::prereq Bạn cần biết trước
- Cách khai báo biến, lớp (`class`), vòng lặp và mảng cơ bản trong Java.
- Khái niệm con trỏ / tham chiếu đối tượng (`Node` trỏ tới `Node` kế tiếp).
:::

:::goals Sau bài này bạn sẽ...
- Phân biệt rành mạch nguyên tắc **[[LIFO]]** của **ngăn xếp ([[stack]])** và **[[FIFO]]** của **hàng đợi ([[queue]])**.
- Tự cài đặt được `Stack<Item>` và `Queue<Item>` bằng **danh sách liên kết ([[linked list]])** đạt `O(1)` chuẩn xác từng dòng code Java.
- Hiểu cách **mảng tự thay đổi kích thước ([[resizing array]])** nhân đôi / chia tư dung lượng để đạt `O(1)` **khấu hao ([[amortized]])** và tránh lỗi giữ tham chiếu thừa ([[loitering]]).
:::

## 1. Tại sao cần Stack và Queue?

:::why Bài toán thực tế cần hai cấu trúc này
Khi bạn nhấn nút **Back (Quay lại)** trên trình duyệt web hay **Ctrl+Z (Undo)** trong Word, máy tính phải nhớ đúng thao tác **gần nhất** vừa làm để hoàn tác trước — đó chính là **Stack**. Ngược lại, khi hàng trăm yêu cầu đặt vé gửi tới server hoặc máy in nhận tài liệu, hệ thống phải phục vụ đúng người **gửi trước** — đó là **Queue**.
:::

Trong các bài toán lớn hơn như duyệt đồ thị (**DFS** dùng Stack ngầm qua đệ quy, **BFS** dùng Queue) hay đánh giá biểu thức toán học `( 1 + ( ( 2 + 3 ) * ( 4 * 5 ) ) )` bằng thuật toán hai ngăn xếp của Dijkstra, Stack và Queue đóng vai trò bộ đệm không thể thiếu.

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy tưởng tượng hai khung cảnh quen thuộc:

- **Chồng bát / chồng sách trên bàn**: Khi rửa xong cái bát mới, bạn đặt lên **trên cùng**. Lúc cần lấy bát ăn cơm, bạn cũng nhấc cái **trên cùng** ra trước — tức cái vào **sau cùng** lại ra **đầu tiên** (**[[LIFO]]** — *Last-In First-Out*). Đó là **ngăn xếp ([[stack]])**.
- **Xếp hàng mua trà sữa**: Người đến trước đứng ở **đầu hàng** sẽ nhận ly nước và rời hàng trước; người mới tới phải đi vòng ra **cuối hàng** đứng chờ (**[[FIFO]]** — *First-In First-Out*). Đó là **hàng đợi ([[queue]])**.

| Cấu trúc | Quy tắc lấy ra | Thao tác thêm phần tử | Thao tác lấy phần tử |
| --- | --- | --- | --- |
| **[[stack|Stack]]** (Ngăn xếp) | Vào sau ra trước (**[[LIFO]]**) | `[[push]]` (đẩy lên đỉnh) | `[[pop]]` (lấy ở đỉnh) |
| **[[queue|Queue]]** (Hàng đợi) | Vào trước ra trước (**[[FIFO]]**) | `[[enqueue]]` (vào cuối hàng) | `[[dequeue]]` (ra ở đầu hàng) |

:::figure stack-lifo | Ngăn xếp (Stack): thao tác push và pop chỉ diễn ra ở một đầu duy nhất (first).
:::

:::figure queue-fifo | Hàng đợi (Queue): thêm vào đuôi (last) và lấy ra từ đầu (first).
:::

## 3. Cơ chế hoạt động từng bước

Với cách cài đặt bằng **danh sách liên kết ([[linked list]])**, mỗi phần tử được bọc trong một **nút ([[node]])** gồm hai trường: `item` (dữ liệu) và `next` (tham chiếu tới nút kế tiếp).

**Cách Stack hoạt động:**
1. Duy trì đúng một con trỏ `first` trỏ tới nút trên đỉnh (mặc định là `null`).
2. Khi **`push(x)`**: cất lại `oldfirst = first`, tạo `Node` mới làm `first`, gán dữ liệu `x` rồi nối `first.next = oldfirst`.
3. Khi **`pop()`**: đọc `item = first.item`, dời `first = first.next` xuống nút bên dưới và trả về `item`.

**Cách Queue hoạt động:**
1. Duy trì hai con trỏ: `first` (đầu hàng) và `last` (cuối hàng).
2. Khi **`enqueue(x)`**: lưu `oldlast = last`, tạo nút `last` mới. Nếu hàng đang rỗng thì gán `first = last`; ngược lại nối `oldlast.next = last`.
3. Khi **`dequeue()`**: đọc `item = first.item`, tiến `first = first.next`. Nếu sau khi lấy xong hàng hóa rỗng (`isEmpty()`), phải đặt `last = null` để giải phóng nút cuối.

## 4. Chạy tay trên giấy trước khi xem code

:::trace Theo dõi trạng thái Stack và Queue với chuỗi dữ liệu 10, 25, 40
Giả sử cùng lúc ta đưa lần lượt `10`, `25`, `40` vào cả Stack và Queue rỗng, sau đó gọi lấy ra 1 phần tử ở mỗi bên:

| Bước | Lệnh thực hiện | Trạng thái Stack (đáy → đỉnh `first`) | Trạng thái Queue (`first` → `last`) | Giá trị lấy ra |
| --- | --- | --- | --- | --- |
| 1 | Thêm `10` | `[10]` | `[10]` | — |
| 2 | Thêm `25` | `[10, 25]` | `[10, 25]` | — |
| 3 | Thêm `40` | `[10, 25, 40]` | `[10, 25, 40]` | — |
| 4 | Lấy ra (`pop` / `dequeue`) | `[10, 25]` | `[25, 40]` | Stack trả **`40`** / Queue trả **`10`** |
| 5 | Thêm `99` | `[10, 25, 99]` | `[25, 40, 99]` | — |
:::

:::check stack-queue:chk1
:::

## 5. Mô phỏng trực quan Stack & Queue

Hãy nhấn **Chạy** hoặc **Tiến** để quan sát đồng thời cách con trỏ `first`/`last` thay đổi và dòng code Java tương ứng sáng lên. Bạn có thể chọn preset **Chỉ Stack**, **Chỉ Queue** hoặc nhập lệnh tùy ý!

:::demo stack-queue | Trực quan hóa push/pop (Stack) và enqueue/dequeue (Queue)
:::

## 6. Giải thích code Java từng khối

### 6.1 Ngăn xếp bằng Danh sách liên kết (`Stack.java`)

Ngoài cấu trúc nút chuẩn bên dưới, tài liệu Sedgewick sử dụng **kiểu tổng quát ([[generics]])** `Stack<Item>` để lớp dùng được cho mọi kiểu đối tượng (`String`, `Integer`...) và hỗ trợ **bộ lặp ([[iterator]])** (`Iterable<Item>`) cho vòng lặp `for-each`.

:::codewalk Stack.java
:::

### 6.2 Hàng đợi bằng Danh sách liên kết (`Queue.java`)

Điểm dễ sai nhất của `Queue.java` nằm ở hai trường hợp biên: khi hàng đang **rỗng** mà ta gọi `enqueue`, và khi ta `dequeue` phần tử **cuối cùng** khiến hàng trở về rỗng. Hãy đọc kỹ khối `enqueue` và `dequeue` dưới đây:

:::codewalk Queue.java
:::

### 6.3 Cách cài đặt thứ hai: Mảng tự thay đổi kích thước (Resizing Array)

Nếu không muốn tạo từng đối tượng `Node` tốn bộ nhớ cho con trỏ `next`, ta có thể dùng mảng `Item[] s` tự co giãn:
- **Khi mảng đầy (`N == s.length`)**: tạo mảng mới kích thước **`2 * s.length`** và chép sang.
- **Khi mảng vơi nhiều (`N > 0 && N == s.length / 4`)**: thu gọn xuống **`s.length / 2`**.
- **Chống giữ tham chiếu thừa ([[loitering]])**: ngay khi `pop()`, bắt buộc gán `s[N] = null;` để Garbage Collector dọn được bộ nhớ của đối tượng vừa lấy ra.

:::figure resizing-array | Chiến lược nhân đôi ở 100% và chia đôi ở 25% giúp Resizing Array đạt O(1) khấu hao.
:::

:::check stack-queue:chk2
:::

## 7. Phân tích độ phức tạp từng bước

Hãy đếm trực tiếp số phép gán tham chiếu trên một lần `push()` hoặc `pop()` của **Linked List**:
- `Node oldfirst = first;` → 1 phép đọc/gán.
- `first = new Node(); first.item = item; first.next = oldfirst; n++;` → 4 phép gán cố định.
- Không hề có vòng lặp! Vậy chi phí luôn là hằng số **`O(1)`** trong **mọi** trường hợp.

Còn với **Resizing Array**, để chèn `N` phần tử (giả sử từ sức chứa 1 nhân đôi dần lên 2, 4, 8, ..., `N`), tổng số lần truy cập mảng để chép dữ liệu khi mở rộng là:
`1 + 2 + 4 + ... + N ≈ 2N` lần cho việc resize, cộng thêm `N` lần ghi trực tiếp = `~ 3N` lần cho `N` thao tác → trung bình chỉ mất ~3 thao tác mỗi lần `push`, tức **`O(1)` khấu hao ([[amortized]])**!

| Phương pháp cài đặt | Thời gian (Xấu nhất) | Thời gian (Khấu hao) | Bộ nhớ cho `N` phần tử |
| --- | --- | --- | --- |
| **Linked-list Stack / Queue** | **`O(1)`** ổn định tuyệt đối | `O(1)` | `~ 40N` bytes (mỗi `Node` có thêm overhead + `next`) |
| **Resizing-array Stack** | `O(N)` (khi đúng bước phải resize) | **`O(1)`** | `~ 8N` đến `~ 32N` bytes (ít tốn RAM hơn nhưng lúc tăng kích thước cần gấp đôi tạm thời) |

## 8. So sánh: Linked List vs Resizing Array

:::compare Chọn Linked List hay Resizing Array?
- Chọn **Linked List** khi bài toán thời gian thực (như bộ định tuyến mạng, xử lý tín hiệu) không chấp nhận một bước bỗng dưng bị khựng `O(N)` để copy mảng.
- Chọn **Resizing Array** khi muốn tổng thời gian chạy trung bình nhanh hơn, bộ nhớ gọn hơn và dữ liệu nằm liền kề trong cache CPU.
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 4 cái bẫy kinh điển khi viết Stack & Queue trong Java
1. **Quên cập nhật `last = null` khi `dequeue` phần tử cuối**: khiến `first == null` nhưng `last` vẫn giữ Node cũ (rò rỉ bộ nhớ và sai trạng thái rỗng).
2. **Thu hẹp mảng ở 50% thay vì 25%**: gây thảm họa hiệu năng `O(N)` mỗi bước nếu người dùng gọi `push`/`pop` xen kẽ đúng ngay ranh giới.
3. **Quên gán `s[N] = null` khi pop mảng**: gây lỗi **loitering** âm thầm ngốn RAM.
4. **Dùng nhầm `java.util.Stack` của Java cũ**: trong Java thực tế, lớp `java.util.Stack` kế thừa từ `Vector` cũ kỹ và đồng bộ hóa thừa thãi; nên dùng **`ArrayDeque<T>`** (hoặc tự viết theo chuẩn bài học này).
:::

## 10. Kiểm tra & Bài tập áp dụng

Hoàn thành 7 câu trắc nghiệm (từ nhớ khái niệm đến dự đoán trạng thái) và thử sức với 2 bài lập trình Java bên dưới:

:::quiz stack-queue
:::

## 11. Tổng kết bài học

Bạn đã nắm trọn hai cấu trúc dữ liệu nền tảng nhất của DSA: **Ngăn xếp (`LIFO`)** và **Hàng đợi (`FIFO`)**, biết cả hai cách cài đặt bằng **Linked List (`O(1)` xấu nhất)** và **Resizing Array (`O(1)` khấu hao)**. Hãy nhấn **Đánh dấu hoàn thành** bên dưới trước khi sang **2.4 Sắp xếp nhanh (Quicksort)**!
