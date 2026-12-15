---
id: 0-1-intro-dsa
title: "0.1 Nhập môn Cấu trúc dữ liệu & Thuật toán"
chapter: "Chương 0: Nền tảng & Đánh giá độ phức tạp"
pdf: "14AnalysisOfAlgorithms.pdf"
order: 1
---

:::prereq Bạn cần biết trước
- Kiến thức Java nhập môn: khai báo biến (`int`, `boolean`), câu lệnh `if/else`, vòng lặp `for/while` và viết phương thức (method).
:::

:::goals Sau bài này bạn sẽ...
- Hiểu rõ **[[data structure|Cấu trúc dữ liệu]]** và **[[algorithm|Thuật toán]]** là gì, và vì sao chúng quyết định 90% tốc độ chương trình.
- Đọc hiểu cách truyền dữ liệu, phân tích trường hợp biên và tự tin sử dụng các bài học tương tác trên web.
- Nắm vững ví dụ khởi động **Tìm kiếm tuyến tính (`LinearSearch`)** kèm demo chạy từng bước.
:::

## 1. Tại sao phải học Cấu trúc dữ liệu & Giải thuật?

:::why Code chạy đúng thôi là chưa đủ!
Giả sử bạn viết chức năng tìm tên một người dùng trong mạng xã hội có 10 triệu tài khoản. Với 10 người thử nghiệm ở nhà, mọi đoạn code đều chạy mất chưa tới 1 mili-giây. Nhưng khi đưa lên hệ thống thật 10 triệu người, thuật toán kém có thể mất **hàng chục phút** hoặc làm sập server, còn thuật toán tốt chỉ mất **chưa tới 0,001 giây**!
:::

Lập trình giỏi không chỉ là thuộc cú pháp Java hay Python, mà là biết chọn **cách lưu dữ liệu thông minh** và **quy trình xử lý tối ưu** cho đúng bài toán.

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy hình dung căn bếp của một đầu bếp:
- **[[data structure|Cấu trúc dữ liệu (Data Structure)]]**: Là **cách bạn sắp xếp đồ đạc vào tủ, kệ, hộp gia vị**. Nếu xếp gia vị theo thứ tự bảng chữ cái trong ngăn kéo rõ ràng, bạn nhắm mắt cũng lấy đúng lọ muối trong 1 giây. Nếu vứt bừa tất cả vào một chiếc thùng lớn, mỗi lần tìm tiêu bạn phải bới tung cả thùng!
- **[[algorithm|Thuật toán (Algorithm)]]**: Là **công thức nấu ăn từng bước**. Công thức chuẩn phải có bước bắt đầu, số bước hữu hạn, mỗi bước rõ ràng không mơ hồ, và chắc chắn kết thúc để ra món ăn đúng vị.

:::figure dsa-recipe | Tổ chức dữ liệu tốt kết hợp quy trình xử lý gọn giúp chương trình vừa đúng vừa nhanh.
:::

## 3. Khởi động bằng bài toán Tìm kiếm tuyến tính

Cho một mảng chưa sắp xếp `a[]` gồm `N` số nguyên và một số `target` cần tìm. Ta làm như sau:
1. Bắt đầu từ ô đầu tiên `i = 0`.
2. So sánh `a[i]` với `target`: nếu trùng nhau thì trả về ngay vị trí `i`!
3. Nếu chưa khớp, tăng `i` lên `1` để sang ô tiếp theo.
4. Nếu đi hết mảng (`i == N`) mà vẫn chưa thấy, trả về `-1` (báo không tìm thấy).

## 4. Chạy tay trên giấy

:::trace Tìm target = 23 trên mảng a = [14, 7, 23, 5, 19, 31]
| Bước | Chỉ số `i` | Giá trị `a[i]` | So sánh `a[i] == 23` | Hành động |
| --- | --- | --- | --- | --- |
| 1 | `0` | `14` | `14 == 23` (Sai) | Tăng `i` |
| 2 | `1` | `7` | `7 == 23` (Sai) | Tăng `i` |
| 3 | `2` | `23` | **`23 == 23` (Đúng!)** | **Trả về `2` và dừng ngay** |
:::

:::check intro-dsa:chk1
:::

## 5. Mô phỏng trực quan đầu tiên

Hãy thử bấm **Tiến ▶** hoặc chỉnh tốc độ `0.5× / 1× / 2×` để xem cách thuật toán quét qua từng ô mảng và đối chiếu với code Java bên phải:

:::demo linear-search | Khởi động: Mô phỏng Tìm kiếm tuyến tính (Linear Search)
:::

## 6. Giải thích code Java từng khối

:::codewalk LinearSearch.java
:::

:::check intro-dsa:chk2
:::

## 7. Phân tích sơ bộ Thời gian & Không gian

- **[[time complexity|Độ phức tạp thời gian]]**: Trường hợp tốt nhất gặp ngay ở ô đầu (`a[0] == target` → 1 bước). Trường hợp xấu nhất (`target` ở cuối hoặc không tồn tại) phải kiểm tra đủ **`N` bước**.
- **[[space complexity|Độ phức tạp không gian]]**: Chỉ dùng thêm đúng 1 biến đếm `i` → bộ nhớ phụ cố định không đổi theo `N` (**`O(1)`**).

## 8. So sánh nhanh cách tiếp cận bài toán

:::compare Tại sao cùng một kết quả lại có cách chạy nhanh gấp hàng triệu lần?
Khi dữ liệu chưa có trật tự, bạn buộc phải kiểm tra lần lượt `O(N)`. Ở Bài 1.3 (Tìm kiếm nhị phân), chỉ cần dữ liệu được xếp sẵn tăng dần, bạn sẽ giảm số bước từ **1.000.000** xuống còn **20 bước**!
:::

## 9. Lỗi thường gặp cho người mới bắt đầu

:::pitfall 3 lỗi kinh điển khi viết thuật toán trên mảng Java
1. **Lỗi vượt biên mảng (`ArrayIndexOutOfBoundsException`)**: Mảng có `N` phần tử đánh chỉ số từ `0` đến `N - 1`. Điều kiện lặp phải là `i < a.length`, tuyệt đối không viết `i <= a.length`.
2. **Quên xét trường hợp mảng rỗng (`a.length == 0`) hoặc không tìm thấy**: Luôn đảm bảo có giá trị trả về an toàn (như `-1`).
3. **Tin rằng "code chạy ra kết quả đúng trên ví dụ nhỏ là xong"**: Luôn tự hỏi: *"Nếu N = 1.000.000 thì đoạn code này chạy bao lâu?"*
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz intro-dsa
:::

## 11. Tổng kết bài học

Bạn đã nắm được bức tranh lớn của DSA: **Cấu trúc dữ liệu** tổ chức thông tin, **Thuật toán** xử lý từng bước, và hiệu quả luôn đo bằng **Thời gian + Bộ nhớ**. Hãy bấm **Đánh dấu hoàn thành** rồi chuyển tiếp sang **0.2 Phân tích thuật toán & Ký hiệu Big-O**!
