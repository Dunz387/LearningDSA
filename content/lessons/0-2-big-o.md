---
id: 0-2-big-o
title: "0.2 Phân tích thuật toán & Ký hiệu Big-O"
chapter: "Chương 0: Nền tảng & Đánh giá độ phức tạp"
pdf: "14AnalysisOfAlgorithms.pdf"
order: 2
---

:::prereq Bạn cần biết trước
- Vòng lặp đơn `for`, vòng lặp lồng nhau và khái niệm lũy thừa/logarit cơ bản.
:::

:::goals Sau bài này bạn sẽ...
- Biết cách đếm số phép toán chủ chốt của một đoạn code Java để quy ra ký hiệu **[[big-o|Big-O]]**.
- Phân biệt được các lớp **[[growth rate|bậc tăng trưởng]]** phổ biến: `O(1)`, `O(log N)`, `O(N)`, `O(N log N)`, `O(N²)`.
- Áp dụng **phân tích tiệm cận ([[asymptotic]])** và **quy tắc nhân đôi** của Sedgewick để dự đoán thời gian chạy trước khi viết code.
:::

## 1. Tại sao không đo bằng giây trên đồng hồ?

:::why Đồng hồ bấm giờ dễ đánh lừa bạn!
Cùng một thuật toán nhưng chạy trên máy tính mới mua sẽ nhanh gấp 5 lần máy cũ; hay cùng một máy nhưng lúc mở thêm 20 tab trình duyệt thì chạy chậm lại. Do đó, các kỹ sư phần mềm không đo thuật toán bằng *"bao nhiêu giây"*, mà đo bằng **số phép toán tăng nhanh cỡ nào khi kích thước dữ liệu `N` tăng lên**!
:::

## 2. Hình dung đời thực & Khái niệm song ngữ

Hãy tưởng tượng bạn cần đếm số cuốn sách trên bàn:
- **`O(1)` — Hằng số**: Nhìn nhãn ghi sẵn "Tổng: 500 cuốn" ngoài hộp → mất 1 giây bất kể hộp chứa 10 hay 10.000 cuốn.
- **`O(log N)` — Logarit**: Tìm một từ trong từ điển dày 1.000 trang bằng cách mở đôi giữa sách liên tục → chỉ mất ~10 lần mở!
- **`O(N)` — Tuyến tính**: Đếm từng cuốn từ trái sang phải → sách tăng gấp đôi thì thời gian tăng gấp đôi.
- **`O(N²)` — Bình phương**: Cho từng cặp sách bắt tay/so sánh đôi một với nhau → sách tăng gấp 10 lần thì số cặp tăng gấp **100 lần**!

:::figure bigo-growth | Đồ thị so sánh tốc độ tăng số phép toán: chỉ cần N lớn, đường O(N²) bùng nổ vượt xa O(N log N) và O(N).
:::

## 3. Quy tắc rút gọn sang Big-O từng bước

Để biến biểu thức đếm phép toán thành ký hiệu **[[big-o|Big-O]]**, bạn làm đúng 3 bước:
1. **Đếm số phép toán chủ chốt** (ví dụ số lần so sánh hoặc gán trong vòng lặp).
2. **Giữ lại số hạng tăng nhanh nhất** khi `N → ∞`, bỏ toàn bộ số hạng bậc thấp (ví dụ `2N² + 50N + 9` → giữ `2N²`).
3. **Loại bỏ hệ số hằng số đứng trước** (`2N²` → **`O(N²)`**).

**Lưu ý 3 quy tắc kết hợp vòng lặp:**
- Hai đoạn code chạy **nối tiếp**: **Cộng** chi phí lại rồi lấy bậc lớn hơn (`O(N) + O(log N) = O(N)`).
- Hai vòng lặp **lồng nhau**: **Nhân** số lần lặp (`N × N = O(N²)`).
- Vòng lặp mà biến điều khiển **nhân đôi (`i *= 2`) hoặc chia đôi (`n /= 2`)**: chạy **`O(log N)`** lần.

## 4. Chạy tay so sánh O(N) vs O(N²)

:::trace Với N = 6 phần tử, hãy đếm số phép so sánh của 2 hàm trong BigOExamples.java
| Thuật toán | Vòng lặp | Số lần so sánh với `N = 6` | Công thức tổng quát | Big-O |
| --- | --- | --- | --- | --- |
| Tìm Max (`maxElement`) | 1 vòng `i = 1..N-1` | **`5`** | `N - 1` | **`O(N)`** |
| Đếm cặp (`countEqualPairs`) | 2 vòng lồng `(i < j)` | **`15`** | `N(N - 1)/2 ≈ N²/2` | **`O(N²)`** |

Nếu tăng `N = 1.000`: Tìm Max mất **999 bước**, còn Đếm cặp mất tới **499.500 bước**!
:::

:::check big-o:chk1
:::

## 5. Mô phỏng trực quan sự chênh lệch O(N) và O(N²)

Hãy chạy cả hai preset **O(N) Tìm Max** và **O(N²) Đếm cặp bằng nhau** trên cùng 6 phần tử rồi quan sát bộ đếm **Số phép so sánh** góc phải dưới:

:::demo big-o-steps | Trực quan hóa tốc độ O(N) vs O(N²)
:::

## 6. Giải thích code Java từng khối

:::codewalk BigOExamples.java
:::

:::check big-o:chk2
:::

## 7. Bảng quy mô dữ liệu & Quy tắc nhân đôi (Doubling Test)

Trong tài liệu `14AnalysisOfAlgorithms.pdf`, Sedgewick nhấn mạnh cách kiểm chứng thực nghiệm: chạy thử chương trình với `N = 1000, 2000, 4000, 8000` rồi tính tỉ lệ `T(2N) / T(N)`:
- Nếu tỉ lệ ≈ `1` → `O(1)` hoặc `O(log N)`.
- Nếu tỉ lệ ≈ `2` → `O(N)` hoặc `O(N log N)`.
- Nếu tỉ lệ ≈ `4` → `O(N²)`.
- Nếu tỉ lệ ≈ `8` → `O(N³)` (như thuật toán 3-SUM ngây thơ).

Với máy tính hiện đại (~10^8 phép toán/giây), giới hạn `N` chạy được dưới 1 giây:

| Độ phức tạp | Quy mô `N` chạy tốt dưới 1 giây | Ví dụ điển hình |
| --- | --- | --- |
| `O(1)` / `O(log N)` | `N > 10^9` | Binary Search, truy cập mảng |
| `O(N)` | `N ≈ 10^7 – 10^8` | Tìm Max, duyệt Linked List |
| `O(N log N)` | `N ≈ 10^6` | Mergesort, Quicksort |
| `O(N²)` | `N ≈ 5.000 – 10.000` | Selection/Insertion Sort, đếm cặp lồng |
| `O(2^N)` | `N ≤ 25` | Quay lui vét cạn tập con |

## 8. So sánh Big-O (Cận trên) & Ký hiệu Tilde (~)

:::compare Big-O vs Ký hiệu ~ của Sedgewick
Trong tài liệu Sedgewick thường viết `~ 1/2 N²` (ký hiệu Tilde — giữ lại hệ số đầu tiên của số hạng bậc cao nhất) để so sánh tinh tế hơn hai thuật toán cùng `O(N log N)`, ví dụ Mergesort (`~ N lg N`) vs Quicksort (`~ 1.39 N lg N`). Còn **Big-O** bỏ luôn hằng số để gom thành một lớp tăng trưởng chung (`O(N log N)`).
:::

## 9. Lỗi thường gặp & Mẹo nhớ

:::pitfall 3 ngộ nhận phổ biến về Big-O
1. **Thấy 2 vòng `for` là vội kết luận `O(N²)`**: Nếu hai vòng nằm NỐI TIẾP nhau thì vẫn là `O(N) + O(N) = O(N)`!
2. **Quên chi phí ẩn bên trong hàm thư viện**: Gọi `Arrays.sort()` hoặc `String.contains()` bên trong một vòng `for N` sẽ nhân độ phức tạp lên chứ không phải `O(1)`!
3. **Bỏ qua bộ nhớ phụ (`Space`)**: Một số thuật toán nhanh hơn nhờ dùng bảng băm hoặc mảng phụ `O(N)` (đánh đổi không gian lấy thời gian).
:::

## 10. Kiểm tra & Bài tập áp dụng

:::quiz big-o
:::

## 11. Tổng kết bài học

Bạn đã biết cách đọc nhanh độ phức tạp của một đoạn code Java qua quy tắc bỏ hằng số & giữ bậc cao nhất, hiểu thang đo `O(1) < O(log N) < O(N) < O(N log N) < O(N²)` và biết cách tối ưu 2-SUM/đếm cặp từ `O(N²)` xuống `O(N log N)` hoặc `O(N)`. Hãy đánh dấu hoàn thành để sang **0.3 Mảng & Danh sách liên kết**!
