---
id: 3-3-balanced-trees
title: "3.3 Cây tìm kiếm cân bằng (2-3 Tree & Red-Black BST)"
chapter: "Chương 3: Tìm kiếm & Cây, Bảng băm"
pdf: "33BalancedSearchTrees.pdf"
order: 3
---

:::prereq Bạn cần biết trước
- Cách hoạt động và nhược điểm bị lệch `O(N)` của **BST (Bài 3.2)**.
:::

:::goals Sau bài này bạn sẽ...
- Hiểu ý tưởng hoàn hảo của **cây 2-3 ([[2-3 tree|2-3 Search Tree]])** — mọi đường từ gốc đến lá có cùng chiều dài tuyệt đối!
- Biết cách biểu diễn Cây 2-3 gọn gàng thành **[[red-black BST|Cây Đỏ–Đen nghiêng trái (LLRB)]]** chỉ bằng cạnh màu đỏ.
- Thành thạo 3 phép biến đổi **`rotateLeft`**, **`rotateRight`**, và **`flipColors`** bảo đảm chiều cao **`≤ 2 log₂ N`** ngay cả khi chèn dãy tăng dần!
:::

## 1. Tại sao cần Cây cân bằng?

:::why Đảm bảo O(log N) 100% bất chấp thứ tự dữ liệu đầu vào!
Ở demo Bài 3.2, chỉ cần chèn `10, 20, 30, 40, 50` là BST sụp đổ thành đường thẳng dài `O(N)`. Nếu đó là cơ sở dữ liệu ngân hàng hay `TreeMap` của Java, tin tặc chỉ cần gửi dữ liệu tăng dần là làm treo toàn bộ hệ thống! **Cây Đỏ–Đen (Red-Black BST)** đảm bảo với **1 tỷ khóa**, chiều cao cây **không bao giờ quá ~60 bước**!
:::

## 2. Từ Cây 2-3 hoàn hảo đến Cây Đỏ–Đen nghiêng trái (LLRB)

Trong `33BalancedSearchTrees.pdf`, Sedgewick dạy Cây Đỏ–Đen qua một ý tưởng thiên tài:
- **Bước 1 — [[2-3 tree|Cây 2-3]]**: Cho phép một nút chứa **1 khóa (2-node, có 2 nhánh)** hoặc **2 khóa (3-node, có 3 nhánh)**. Khi nút bị nhồi lên 3 khóa (tạm thành 4-node), ta **tách khóa giữa đẩy lên nút cha**! Nhờ mọc lên phía trên từ gốc thay vì mọc xuống dưới, **mọi nút lá luôn nằm ở cùng một tầng**!
- **Bước 2 — [[red-black BST|LLRB]]**: Cài đặt trực tiếp nút 3-node rất rườm rà, nên ta mã hóa một nút 3-node `(a, b)` thành một BST thường với **cạnh ĐỎ nghiêng bên TRÁI** nối `b` xuống `a`! Mọi cạnh còn lại đều màu **ĐEN**.

**3 bất biến của LLRB:**
1. Cạnh đỏ chỉ được **nghiêng về bên trái**.
2. Không có nút nào dính **hai cạnh đỏ cùng lúc** (không có nút đỏ nối tiếp đỏ hoặc cả hai con đỏ lâu dài).
3. **Cân bằng đen hoàn hảo (Perfect Black Balance)**: mọi đường từ gốc tới lá đều đi qua **cùng một số lượng cạnh ĐEN**.

:::figure red-black-ops | 3 phép sửa sai cục bộ O(1) sau khi chèn nút đỏ mới vào LLRB: rotateLeft, rotateRight, và flipColors.
:::

## 3. Cơ chế hoạt động từng bước

Mỗi khi chèn khóa mới, ta luôn tạo nút với **cạnh ĐỎ** (giữ nguyên số cạnh đen tới mọi lá!). Trên đường đệ quy đi ngược trở về gốc, ta áp dụng đúng **3 quy tắc nối tiếp**:
1. **Con phải ĐỎ, con trái ĐEN** → gọi `rotateLeft(h)` để bẻ cạnh đỏ nghiêng sang trái.
2. **Con trái ĐỎ và cháu trái-trái ĐỎ** → gọi `rotateRight(h)` để xoay cân lại hai cạnh đỏ liên tiếp.
3. **Cả con trái lẫn con phải đều ĐỎ** → gọi `flipColors(h)`: đổi 2 con thành ĐEN và đẩy màu ĐỎ lên nút cha `h`.
4. Kết thúc `put`: ép **`root.color = BLACK`**!

## 4. Chạy tay chèn chuỗi tăng dần `10, 20, 30`

:::trace Chèn 10, 20, 30 vào RedBlackBST rỗng
1. Chèn `10`: làm gốc → ép đen (`root = 10 [ĐEN]`).
2. Chèn `20`: `20 > 10` → gắn con phải ĐỎ của `10`. Vì phải ĐỎ & trái ĐEN → gọi **`rotateLeft(10)`**: `20 [ĐEN]` lên làm gốc, `10 [ĐỎ]` ở con trái!
3. Chèn `30`: `30 > 20` → gắn con phải ĐỎ của `20`. Lúc này `20` có **CẢ 2 con (`10` và `30`) đều ĐỎ** → gọi **`flipColors(20)`**: `10` và `30` thành ĐEN, `20` thành ĐỎ, rồi cuối `put` ép `20` về ĐEN! Kết quả: cây hoàn toàn cân bằng `10 ← 20 → 30`!
:::

:::check balanced-trees:chk1
:::

## 5. Mô phỏng trực quan Cây Đỏ–Đen (LLRB)

Hãy chạy ngay preset **Chèn tăng dần (`10, 20, 30, 40, 50, 25, 15`)** — cùng dữ liệu từng làm BST thường lệch hoàn toàn, và xem `rotateLeft`, `rotateRight`, `flipColors` tự động giữ cây cân đối ra sao!

:::demo red-black | Trực quan hóa phép xoay & đổi màu trong RedBlackBST
:::

## 6. Giải thích code Java từng khối

:::codewalk RedBlackBST.java
:::

:::check balanced-trees:chk2
:::

## 7. Phân tích độ phức tạp từng bước

- Vì số cạnh ĐEN từ gốc tới mọi lá đều bằng nhau (`≤ log₂ N`) và không bao giờ có 2 cạnh ĐỎ liên tiếp nhau, chiều dài đường đi dài nhất từ gốc tới lá **không bao giờ vượt quá `2 log₂ N`**.
- Cả 3 trường hợp (tốt nhất, trung bình, xấu nhất) của `get`, `put`, `min`, `max`, `floor`, `ceiling`: **`O(log N)`** đảm bảo 100%!
- Thử nghiệm thực tế với 1 triệu nút ngẫu nhiên, chiều dài tìm kiếm trung bình chỉ khoảng **`1.00 log₂ N`** (nhanh hơn cả BST ngẫu nhiên!).

## 8. So sánh: BST thường vs Red-Black BST vs Java TreeMap

:::compare BST thường vs Red-Black BST
| Tiêu chí | **BST thường** | **Red-Black BST (LLRB)** |
| --- | --- | --- |
| Tìm & Chèn trung bình | `O(log N)` (~`1.39 lg N`) | `O(log N)` (~`1.00 lg N`) |
| Tìm & Chèn **xấu nhất** | **`O(N)`** (nếu đầu vào xếp sẵn) | **`O(log N)` đảm bảo tuyệt đối!** |
| Dùng trong thực tế | Hiếm khi dùng trực tiếp | **`java.util.TreeMap`**, **`TreeSet`**, Linux Kernel scheduler |
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 lưu ý quan trọng về Red-Black BST
1. **Đảo ngược thứ tự 3 lệnh `if` ở cuối `put`**: Phải kiểm tra `rotateLeft` → `rotateRight` → `flipColors` đúng thứ tự vì phép trước tạo điều kiện cho phép sau (ví dụ `rotateRight` sinh ra 2 con đỏ để `flipColors` xử lý ngay!).
2. **Quên `root.color = BLACK` sau `put`**: Khi `flipColors` đẩy màu đỏ lên đỉnh gốc, không chuyển gốc về ĐEN sẽ làm sai quy tắc đếm tầng đen.
3. **Nhầm vị trí lưu màu**: Trong code Sedgewick, biến `node.color` lưu màu của **cạnh từ cha trỏ xuống `node`**, chứ không phải màu bản thân nội tại tách rời.
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz balanced-trees
:::

## 11. Tổng kết bài học

Bạn vừa chinh phục một trong những cấu trúc cây đẹp nhất khoa học máy tính: **Red-Black BST** — bảo đảm `O(log N)` trong mọi trường hợp chỉ với vài phép xoay cục bộ. Cuối cùng ở Chương 3, **Bài 3.4 Bảng băm** sẽ cho bạn biết cách đạt **`O(1)` trung bình**!
