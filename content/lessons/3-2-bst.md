---
id: 3-2-bst
title: "3.2 Cây tìm kiếm nhị phân (BST)"
chapter: "Chương 3: Tìm kiếm & Cây, Bảng băm"
pdf: "32BinarySearchTrees.pdf"
order: 2
---

:::prereq Bạn cần biết trước
- Ý tưởng Bảng ký hiệu (`put`/`get`) từ Bài 3.1 và khái niệm đệ quy trên cấu trúc `Node`.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu tính chất bất biến đối xứng của **[[BST|Cây tìm kiếm nhị phân (Binary Search Tree)]]**.
- Tự viết được `get(key)`, `put(key, val)`, `min()`, và duyệt **[[in-order|In-order Traversal]]** trên BST bằng Java.
- Giải thích được sự tương đương giữa BST với Quicksort (`~ 1.39 lg N` trung bình), **[[hibbard deletion|Phép xóa Hibbard]]** và vì sao BST thường vẫn có thể bị lệch `O(N)`.
:::

## 1. Tại sao cần BST?

:::why Tìm và chèn ĐỀU nhanh trong O(log N) mà vẫn giữ thứ tự!
`BinarySearchST` ở bài trước tìm rất nhanh (`O(log N)`) nhưng chèn phải dời mảng `O(N)`. **Cây tìm kiếm nhị phân (BST)** kết hợp ưu điểm của Binary Search (rẽ đôi không gian tìm kiếm) với sự linh hoạt của **con trỏ nút** như Linked List — giúp cả tìm lẫn chèn đều tránh phải dời mảng!
:::

## 2. Hình dung & Khái niệm song ngữ

Một **[[BST]]** là cây nhị phân mà ở **mỗi nút `x`**:
- **MỌI** khóa nằm ở **cây con bên TRÁI (`x.left`)** đều **nhỏ hơn `x.key`**.
- **MỌI** khóa nằm ở **cây con bên PHẢI (`x.right`)** đều **lớn hơn `x.key`**.

Mỗi bước đi xuống trái hoặc phải tương đương loại bỏ cả một nửa cây không chứa đáp án! Và nếu bạn đi theo quy tắc **[[in-order|In-order]] (Thăm Trái → Thăm Gốc → Thăm Phải)**, mọi khóa tự động hiện ra theo **đúng thứ tự tăng dần**!

:::figure bst-structure | Mọi khóa bên trái luôn nhỏ hơn gốc S, mọi khóa bên phải luôn lớn hơn gốc S.
:::

## 3. Cơ chế hoạt động từng bước

1. **Tìm kiếm `get(key)`**:
   - Bắt đầu từ `root`. Nếu `x == null` → không thấy (`null`).
   - So sánh `key` với `x.key`: nhỏ hơn thì đi `x = x.left`, lớn hơn thì đi `x = x.right`, bằng nhau thì trả về `x.val`!
2. **Chèn mới `put(x, key, val)`**:
   - Đi theo đúng đường tìm kiếm như trên. Khi đụng chỗ trống `x == null`, tạo `new Node(key, val)` trả về để nút cha tự gắn vào con trái hoặc phải!
3. **Các phép toán có thứ tự**:
   - `min()`: cứ rẽ trái mãi cho tới khi `x.left == null`.
   - `max()`: cứ rẽ phải mãi cho tới khi `x.right == null`.
   - **[[hibbard deletion|Xóa Hibbard]]**: Nếu nút xóa không có con hoặc có 1 con → nối tắt thay thế ngay; nếu có đủ 2 con → tìm nút kế nhiệm `t = min(x.right)` thế lên thay `x` rồi xóa `t` khỏi nhánh phải!

## 4. Chạy tay trên giấy

:::trace Chèn lần lượt 50, 30, 70, 20, 40, 60, 80 vào BST rỗng rồi gọi get(40)
- `put(50)`: Cây rỗng → `50` làm gốc (`root`).
- `put(30)`: `30 < 50` → gắn con trái của `50`.
- `put(70)`: `70 > 50` → gắn con phải của `50`.
- `put(20)`: `20 < 50` (trái) → `20 < 30` (trái) → con trái của `30`.
- `put(40)`: `40 < 50` (trái) → `40 > 30` (phải) → con phải của `30`.
- `get(40)`: Đi đúng `50 → 30 → 40` (**3 bước!**). Duyệt `In-order` ra `[20, 30, 40, 50, 60, 70, 80]`.
:::

:::check bst:chk1
:::

## 5. Mô phỏng trực quan BST

Thử cả preset **Cây cân đối** và **Chèn tăng dần (`10, 20, 30, 40, 50`)** để tận mắt chứng kiến BST biến thành một đường thẳng lệch hẳn sang phải khi dữ liệu vào theo thứ tự!

:::demo bst | Trực quan hóa put(), get() và In-order trên BST
:::

## 6. Giải thích code Java từng khối

:::codewalk BST.java
:::

:::check bst:chk2
:::

## 7. Phân tích độ phức tạp từng bước

Mọi thao tác `get`, `put`, `floor`, `delete` đều đi từ gốc xuống tối đa một nhánh, nên chi phí đúng bằng **độ sâu nút (`1 + depth`)**:
- **Trường hợp trung bình** (dữ liệu chèn theo thứ tự ngẫu nhiên): Chiều cao trung bình cây tương đương cây đệ quy Quicksort → **`~ 1.39 log₂ N`** phép so sánh (**`O(log N)`**).
- **Trường hợp xấu nhất** (chèn theo thứ tự tăng dần hoặc giảm dần): Cây bị lệch hoàn toàn thành danh sách liên kết cao `N` → **`O(N)`**!
- **Bộ nhớ phụ**: Mỗi nút lưu `key`, `val`, `left`, `right`, `count` → `O(N)`.

## 8. So sánh BST thường vs BinarySearchST

:::compare BST vs BinarySearchST
- **BST** ăn đứt `BinarySearchST` ở thao tác chèn `put()` (`O(log N)` trung bình thay vì `O(N)` dời mảng).
- Tuy nhiên BST **KHÔNG đảm bảo `O(log N)` trong trường hợp xấu nhất** nếu đầu vào đã sắp xếp sẵn! Để bảo hành `O(log N)` trong MỌI tình huống, ta nâng cấp lên **Bài 3.3: Cây tìm kiếm cân bằng (Red-Black BST)**!
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 bẫy hay gặp khi lập trình BST
1. **Quên gán lại kết quả đệ quy `x.left = put(x.left, ...)`**: Trong Java truyền tham trị, nếu bạn chỉ gọi `put(x.left, key, val)` mà không gán lại vào `x.left`, nút mới tạo ra sẽ bị rơi mất hoàn toàn!
2. **Chỉ kiểm tra `x.left.key < x.key < x.right.key` khi kiểm định BST**: Sai! Toàn bộ cây con trái (kể cả cháu chắt bên phải của `x.left`) đều phải `< x.key`.
3. **Tin rằng xóa nhiều lần bằng Hibbard Deletion vẫn giữ cây cân bằng**: Nghiên cứu chỉ ra sau hàng loạt phép xóa Hibbard, chiều cao BST giảm hiệu năng từ `O(log N)` xuống `O(√N)`.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz bst
:::

## 11. Tổng kết bài học

Bạn đã nắm trọn cấu trúc **BST**, cách cài đệ quy `get`/`put`, duyệt **In-order**, và nhận ra điểm yếu chí mạng khi cây bị lệch `O(N)`. Ở **3.3 Cây tìm kiếm cân bằng**, chúng ta sẽ giải quyết triệt để vấn đề này chỉ với 3 phép xoay & đổi màu!
