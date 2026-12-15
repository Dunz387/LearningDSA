import { CH0_2_FIGURES, FigureDef } from './ch0-2';
import { CH3_4_FIGURES } from './ch3-4';

export type { FigureDef };

const FIGURES: Record<string, FigureDef> = {
  ...CH0_2_FIGURES,
  ...CH3_4_FIGURES,
  'stack-lifo': {
    id: 'stack-lifo',
    defaultCaption: 'Minh họa Ngăn xếp (Stack — LIFO) và cấu trúc Danh sách liên kết với con trỏ first.',
    svg: `
      <svg viewBox="0 0 680 240" role="img" aria-label="Cấu trúc Ngăn xếp LIFO và Node liên kết">
        <!-- Left: Analogy Chồng đĩa -->
        <rect x="20" y="18" width="230" height="205" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="135" y="42" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Đời thực: Chồng sách / đĩa (LIFO)</text>
        <rect x="75" y="168" width="120" height="30" rx="5" fill="var(--viz-default-fill)" stroke="var(--viz-default)" />
        <text x="135" y="188" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">1. Cuốn cũ nhất</text>
        <rect x="75" y="132" width="120" height="30" rx="5" fill="var(--viz-default-fill)" stroke="var(--viz-default)" />
        <text x="135" y="152" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">2. Cuốn giữa</text>
        <rect x="75" y="96" width="120" height="30" rx="5" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="135" y="116" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">3. Đỉnh (Vào sau)</text>
        <text x="68" y="76" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">↓ push(x)</text>
        <text x="200" y="76" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">↑ pop() ra trước</text>

        <!-- Right: Linked List Stack -->
        <rect x="275" y="18" width="385" height="205" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="467" y="42" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Cài đặt Linked List: thao tác chỉ ở đầu danh sách (O(1))</text>

        <text x="305" y="95" fill="var(--primary)" font-size="12" font-weight="700">first</text>
        <line x1="336" y1="91" x2="364" y2="91" stroke="var(--primary)" stroke-width="2.5" />
        <polygon points="364,86 373,91 364,96" fill="var(--primary)" />

        <!-- Node 3 -->
        <rect x="375" y="72" width="70" height="38" rx="6" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <line x1="420" y1="72" x2="420" y2="110" stroke="var(--viz-active)" />
        <text x="397" y="96" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">"C"</text>
        <text x="433" y="95" text-anchor="middle" fill="var(--text-subtle)" font-size="10">next</text>
        <line x1="445" y1="91" x2="473" y2="91" stroke="var(--text-muted)" stroke-width="2" />
        <polygon points="473,86 481,91 473,96" fill="var(--text-muted)" />

        <!-- Node 2 -->
        <rect x="483" y="72" width="70" height="38" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5" />
        <line x1="528" y1="72" x2="528" y2="110" stroke="var(--border-strong)" />
        <text x="505" y="96" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">"B"</text>
        <text x="541" y="95" text-anchor="middle" fill="var(--text-subtle)" font-size="10">next</text>
        <line x1="553" y1="91" x2="581" y2="91" stroke="var(--text-muted)" stroke-width="2" />
        <polygon points="581,86 589,91 581,96" fill="var(--text-muted)" />

        <!-- Node 1 + null -->
        <rect x="591" y="72" width="52" height="38" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5" />
        <text x="617" y="96" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">"A"</text>

        <text x="467" y="152" text-anchor="middle" fill="var(--text-muted)" font-size="12">push("D"): tạo Node("D") → nối D.next = oldfirst → cập nhật first = D</text>
        <text x="467" y="176" text-anchor="middle" fill="var(--text-muted)" font-size="12">pop(): lấy first.item ("C") → dời first = first.next</text>
      </svg>
    `,
  },

  'queue-fifo': {
    id: 'queue-fifo',
    defaultCaption: 'Minh họa Hàng đợi (Queue — FIFO): thêm vào cuối (last) và lấy ra ở đầu (first).',
    svg: `
      <svg viewBox="0 0 680 210" role="img" aria-label="Cấu trúc Hàng đợi FIFO">
        <rect x="20" y="16" width="640" height="176" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="42" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Hàng đợi (Queue — FIFO): Vào trước ra trước</text>

        <text x="86" y="76" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700">← dequeue()</text>
        <text x="588" y="76" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">enqueue("D") ←</text>

        <!-- Node A -->
        <rect x="130" y="88" width="90" height="44" rx="7" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="175" y="115" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">"A" (1st)</text>
        <line x1="220" y1="110" x2="262" y2="110" stroke="var(--text-muted)" stroke-width="2" />
        <polygon points="262,105 270,110 262,115" fill="var(--text-muted)" />

        <!-- Node B -->
        <rect x="272" y="88" width="90" height="44" rx="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5" />
        <text x="317" y="115" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">"B"</text>
        <line x1="362" y1="110" x2="404" y2="110" stroke="var(--text-muted)" stroke-width="2" />
        <polygon points="404,105 412,110 404,115" fill="var(--text-muted)" />

        <!-- Node C -->
        <rect x="414" y="88" width="90" height="44" rx="7" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="459" y="115" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">"C" (last)</text>

        <text x="175" y="160" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700">↑ con trỏ first</text>
        <text x="459" y="160" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">↑ con trỏ last</text>
      </svg>
    `,
  },

  'resizing-array': {
    id: 'resizing-array',
    defaultCaption: 'Quy tắc Resizing Array: nhân đôi (×2) khi đầy 100%, chia đôi (÷2) khi chỉ còn 25% để tránh dao động.',
    svg: `
      <svg viewBox="0 0 680 190" role="img" aria-label="Mảng tự thay đổi kích thước">
        <rect x="20" y="14" width="640" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="38" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Chiến lược mở rộng & thu hẹp mảng (Amortized O(1))</text>

        <!-- Small full array -->
        <rect x="45" y="64" width="160" height="36" rx="6" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <text x="125" y="87" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Đầy: N = 4 / sức chứa 4</text>

        <line x1="215" y1="82" x2="275" y2="82" stroke="var(--primary)" stroke-width="2.5" />
        <polygon points="275,77 284,82 275,87" fill="var(--primary)" />
        <text x="245" y="72" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">resize(2×)</text>

        <!-- Doubled array -->
        <rect x="292" y="64" width="335" height="36" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5" />
        <rect x="292" y="64" width="168" height="36" rx="6" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="376" y="87" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">4 phần tử cũ</text>
        <text x="542" y="87" text-anchor="middle" fill="var(--text-subtle)" font-size="12">4 ô trống mới</text>

        <text x="340" y="136" text-anchor="middle" fill="var(--text)" font-size="12">Thu hẹp: chỉ giảm một nửa khi N == length / 4 (25%) → mảng luôn đầy 25%–100%</text>
        <text x="340" y="158" text-anchor="middle" fill="var(--warning)" font-size="11.5" font-weight="600">Cảnh báo: Không chia đôi ở 50% vì push-pop liên tiếp ngay ranh giới sẽ gây O(N) mỗi bước!</text>
      </svg>
    `,
  },

  'quicksort-partition': {
    id: 'quicksort-partition',
    defaultCaption: 'Cấu trúc bất biến trong hàm partition(a, lo, hi): i đi sang phải, j đi sang trái, rồi đưa chốt a[lo] vào vị trí j.',
    svg: `
      <svg viewBox="0 0 680 220" role="img" aria-label="Phân hoạch Quicksort với hai con trỏ i và j">
        <rect x="20" y="14" width="640" height="192" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="38" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Quá trình phân hoạch (Partitioning Invariant)</text>

        <!-- Before cross -->
        <rect x="60" y="60" width="54" height="38" rx="5" fill="var(--viz-pivot-fill)" stroke="var(--viz-pivot)" stroke-width="2" />
        <text x="87" y="84" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">v = a[lo]</text>

        <rect x="118" y="60" width="140" height="38" rx="5" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="188" y="84" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">Các phần tử ≤ v</text>

        <rect x="262" y="60" width="150" height="38" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-dasharray="4,3" />
        <text x="337" y="84" text-anchor="middle" fill="var(--text-subtle)" font-size="12">Chưa xét (i → ← j)</text>

        <rect x="416" y="60" width="160" height="38" rx="5" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" />
        <text x="496" y="84" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">Các phần tử ≥ v</text>

        <text x="262" y="114" text-anchor="middle" fill="var(--viz-compare)" font-size="11.5" font-weight="700">i →</text>
        <text x="416" y="114" text-anchor="middle" fill="var(--viz-swap)" font-size="11.5" font-weight="700">← j</text>

        <!-- Final result after swap(a, lo, j) -->
        <text x="340" y="142" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Khi i ≥ j: hoán đổi a[lo] với a[j] → chốt v đứng cố định tại chỉ số j</text>

        <rect x="60" y="156" width="240" height="34" rx="5" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="180" y="177" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">Tất cả ≤ v ([lo .. j-1])</text>

        <rect x="306" y="156" width="58" height="34" rx="5" fill="var(--viz-pivot-fill)" stroke="var(--viz-pivot)" stroke-width="2" />
        <text x="335" y="177" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">v @ j</text>

        <rect x="370" y="156" width="206" height="34" rx="5" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" />
        <text x="473" y="177" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">Tất cả ≥ v ([j+1 .. hi])</text>
      </svg>
    `,
  },

  'quicksort-tree': {
    id: 'quicksort-tree',
    defaultCaption: 'Cây đệ quy Quicksort: độ sâu trung bình ~ log N, mỗi tầng phân hoạch tốn tuyến tính ~ N → tổng ~ O(N log N).',
    svg: `
      <svg viewBox="0 0 680 220" role="img" aria-label="Cây đệ quy Quicksort và phân tích độ phức tạp">
        <rect x="20" y="14" width="640" height="192" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="270" y="38" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Cây đệ quy chia để trị (Chia tương đối cân bằng)</text>

        <!-- Root -->
        <rect x="210" y="52" width="120" height="28" rx="6" fill="var(--viz-active-fill)" stroke="var(--viz-active)" />
        <text x="270" y="70" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">N phần tử</text>
        <text x="565" y="70" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Tầng 0: ~ N bước</text>

        <!-- Level 1 -->
        <line x1="250" y1="80" x2="170" y2="106" stroke="var(--text-muted)" stroke-width="1.5" />
        <line x1="290" y1="80" x2="370" y2="106" stroke="var(--text-muted)" stroke-width="1.5" />
        <rect x="120" y="106" width="100" height="26" rx="5" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="170" y="123" text-anchor="middle" fill="var(--text)" font-size="11.5">≈ N/2</text>
        <rect x="320" y="106" width="100" height="26" rx="5" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="370" y="123" text-anchor="middle" fill="var(--text)" font-size="11.5">≈ N/2</text>
        <text x="565" y="123" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Tầng 1: ~ N bước</text>

        <!-- Level 2 -->
        <line x1="150" y1="132" x2="105" y2="156" stroke="var(--text-muted)" stroke-width="1.5" />
        <line x1="190" y1="132" x2="225" y2="156" stroke="var(--text-muted)" stroke-width="1.5" />
        <line x1="350" y1="132" x2="315" y2="156" stroke="var(--text-muted)" stroke-width="1.5" />
        <line x1="390" y1="132" x2="435" y2="156" stroke="var(--text-muted)" stroke-width="1.5" />

        <rect x="75" y="156" width="60" height="24" rx="4" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="105" y="172" text-anchor="middle" fill="var(--text)" font-size="11">≈ N/4</text>
        <rect x="195" y="156" width="60" height="24" rx="4" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="225" y="172" text-anchor="middle" fill="var(--text)" font-size="11">≈ N/4</text>
        <rect x="285" y="156" width="60" height="24" rx="4" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="315" y="172" text-anchor="middle" fill="var(--text)" font-size="11">≈ N/4</text>
        <rect x="405" y="156" width="60" height="24" rx="4" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="435" y="172" text-anchor="middle" fill="var(--text)" font-size="11">≈ N/4</text>
        <text x="565" y="172" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Tầng k: ~ N bước</text>
      </svg>
    `,
  },

  'graph-adjlist': {
    id: 'graph-adjlist',
    defaultCaption: 'Biểu diễn đồ thị 6 đỉnh bằng Danh sách kề (Adjacency List): chỉ lưu các cạnh thực sự tồn tại (bộ nhớ O(V + E)).',
    svg: `
      <svg viewBox="0 0 680 230" role="img" aria-label="Danh sách kề của đồ thị vô hướng">
        <rect x="20" y="14" width="640" height="202" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="165" y="38" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Đồ thị vô hướng (V = 6, E = 8)</text>
        <text x="485" y="38" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Mảng Danh sách kề adj[v]</text>

        <!-- Left graph edges -->
        <line x1="165" y1="68" x2="90" y2="120" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="165" y1="68" x2="165" y2="125" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="165" y1="68" x2="245" y2="120" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="90" y1="120" x2="165" y2="125" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="165" y1="125" x2="125" y2="184" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="165" y1="125" x2="205" y2="184" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="125" y1="184" x2="205" y2="184" stroke="var(--text-muted)" stroke-width="2" />
        <line x1="125" y1="184" x2="245" y2="120" stroke="var(--text-muted)" stroke-width="2" />

        <circle cx="165" cy="68" r="16" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="165" y="73" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">0</text>
        <circle cx="90" cy="120" r="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2" />
        <text x="90" y="125" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">1</text>
        <circle cx="165" cy="125" r="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2" />
        <text x="165" y="130" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">2</text>
        <circle cx="125" cy="184" r="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2" />
        <text x="125" y="189" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">3</text>
        <circle cx="205" cy="184" r="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2" />
        <text x="205" y="189" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">4</text>
        <circle cx="245" cy="120" r="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2" />
        <text x="245" y="125" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">5</text>

        <!-- Right Adjacency List Rows -->
        <text x="340" y="68" fill="var(--text)" font-size="12.5" font-family="var(--font-mono)">adj[0] → 1 → 2 → 5</text>
        <text x="340" y="95" fill="var(--text)" font-size="12.5" font-family="var(--font-mono)">adj[1] → 0 → 2</text>
        <text x="340" y="122" fill="var(--text)" font-size="12.5" font-family="var(--font-mono)">adj[2] → 0 → 1 → 3 → 4</text>
        <text x="340" y="149" fill="var(--text)" font-size="12.5" font-family="var(--font-mono)">adj[3] → 2 → 4 → 5</text>
        <text x="340" y="176" fill="var(--text)" font-size="12.5" font-family="var(--font-mono)">adj[4] → 2 → 3</text>
        <text x="340" y="203" fill="var(--text)" font-size="12.5" font-family="var(--font-mono)">adj[5] → 0 → 3</text>
      </svg>
    `,
  },

  'dfs-vs-bfs': {
    id: 'dfs-vs-bfs',
    defaultCaption: 'Sự khác biệt cốt lõi: DFS đi sâu hết một ngõ trước khi quay lại; BFS tỏa đều theo từng lớp khoảng cách.',
    svg: `
      <svg viewBox="0 0 680 215" role="img" aria-label="So sánh DFS và BFS">
        <!-- Left DFS -->
        <rect x="20" y="14" width="310" height="186" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="175" y="38" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">DFS: Đâm sâu vào 1 nhánh (Stack / Đệ quy)</text>

        <line x1="175" y1="68" x2="115" y2="116" stroke="var(--viz-active)" stroke-width="3" />
        <line x1="175" y1="68" x2="235" y2="116" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4,3" />
        <line x1="115" y1="116" x2="80" y2="168" stroke="var(--viz-active)" stroke-width="3" />
        <line x1="115" y1="116" x2="150" y2="168" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4,3" />

        <circle cx="175" cy="68" r="15" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="175" y="73" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">1</text>
        <circle cx="115" cy="116" r="15" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="115" y="121" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">2</text>
        <circle cx="80" cy="168" r="15" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="80" y="173" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">3</text>
        <circle cx="150" cy="168" r="15" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="150" y="173" text-anchor="middle" fill="var(--text)" font-size="11.5">4</text>
        <circle cx="235" cy="116" r="15" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="235" y="121" text-anchor="middle" fill="var(--text)" font-size="11.5">5</text>

        <!-- Right BFS -->
        <rect x="350" y="14" width="310" height="186" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="505" y="38" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="700">BFS: Lan tỏa từng lớp (Queue)</text>

        <line x1="505" y1="68" x2="445" y2="116" stroke="var(--viz-done)" stroke-width="3" />
        <line x1="505" y1="68" x2="565" y2="116" stroke="var(--viz-done)" stroke-width="3" />
        <line x1="445" y1="116" x2="410" y2="168" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4,3" />
        <line x1="445" y1="116" x2="480" y2="168" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4,3" />

        <circle cx="505" cy="68" r="15" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="505" y="73" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">d=0</text>
        <circle cx="445" cy="116" r="15" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="445" y="121" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">d=1</text>
        <circle cx="565" cy="116" r="15" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="565" y="121" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">d=1</text>
        <circle cx="410" cy="168" r="15" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="410" y="173" text-anchor="middle" fill="var(--text)" font-size="11.5">d=2</text>
        <circle cx="480" cy="168" r="15" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="480" y="173" text-anchor="middle" fill="var(--text)" font-size="11.5">d=2</text>
      </svg>
    `,
  },
};

export function getFigure(id: string): FigureDef | undefined {
  return FIGURES[id];
}

export function renderFigureInto(container: HTMLElement, figureId: string, customCaption?: string): void {
  const fig = FIGURES[figureId];
  if (!fig) {
    container.innerHTML = `<div class="callout callout-pitfall">Không tìm thấy hình minh họa: <code>${figureId}</code></div>`;
    return;
  }
  const caption = customCaption || fig.defaultCaption;
  container.innerHTML = `
    <figure class="figure-card">
      ${fig.svg}
      <figcaption class="figure-caption">${caption}</figcaption>
    </figure>
  `;
}
