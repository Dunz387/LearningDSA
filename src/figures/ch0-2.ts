export interface FigureDef {
  id: string;
  defaultCaption: string;
  svg: string;
}

export const CH0_2_FIGURES: Record<string, FigureDef> = {
  'dsa-recipe': {
    id: 'dsa-recipe',
    defaultCaption: 'Mối quan hệ giữa Cấu trúc dữ liệu (tổ chức ngăn tủ) và Thuật toán (quy trình nấu ăn / xử lý).',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Cấu trúc dữ liệu và Thuật toán">
        <rect x="20" y="14" width="640" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <rect x="44" y="42" width="175" height="98" rx="8" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8" />
        <text x="131" y="72" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">Đầu vào (Input)</text>
        <text x="131" y="96" text-anchor="middle" fill="var(--text)" font-size="11.5">Dữ liệu thô được lưu</text>
        <text x="131" y="114" text-anchor="middle" fill="var(--text)" font-size="11.5">trong Cấu trúc dữ liệu</text>

        <line x1="219" y1="91" x2="255" y2="91" stroke="var(--text-muted)" stroke-width="2" />
        <polygon points="255,86 263,91 255,96" fill="var(--text-muted)" />

        <rect x="265" y="42" width="160" height="98" rx="8" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="1.8" />
        <text x="345" y="72" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Thuật toán</text>
        <text x="345" y="96" text-anchor="middle" fill="var(--text)" font-size="11.5">Các bước hữu hạn,</text>
        <text x="345" y="114" text-anchor="middle" fill="var(--text)" font-size="11.5">chính xác, rõ ràng</text>

        <line x1="425" y1="91" x2="461" y2="91" stroke="var(--text-muted)" stroke-width="2" />
        <polygon points="461,86 469,91 461,96" fill="var(--text-muted)" />

        <rect x="471" y="42" width="165" height="98" rx="8" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="1.8" />
        <text x="553" y="72" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Đầu ra (Output)</text>
        <text x="553" y="96" text-anchor="middle" fill="var(--text)" font-size="11.5">Kết quả đúng và nhanh</text>
        <text x="553" y="114" text-anchor="middle" fill="var(--text)" font-size="11.5">(tối ưu Thời gian & RAM)</text>
      </svg>
    `,
  },

  'bigo-growth': {
    id: 'bigo-growth',
    defaultCaption: 'Tốc độ tăng số phép toán theo N: O(log N) và O(N) vẫn chạy mượt khi N lên tới hàng triệu, còn O(N²) tăng dựng đứng.',
    svg: `
      <svg viewBox="0 0 680 205" role="img" aria-label="Đồ thị tăng trưởng Big-O">
        <rect x="20" y="14" width="640" height="176" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <line x1="70" y1="166" x2="585" y2="166" stroke="var(--text-muted)" stroke-width="1.5" />
        <line x1="70" y1="30" x2="70" y2="166" stroke="var(--text-muted)" stroke-width="1.5" />
        <path d="M 70 158 L 570 158" stroke="#10b981" stroke-width="2.5" />
        <text x="578" y="162" fill="#10b981" font-size="11" font-weight="700">O(1)</text>
        <path d="M 70 158 Q 180 135 570 128" fill="none" stroke="#0d9488" stroke-width="2.5" />
        <text x="578" y="132" fill="#0d9488" font-size="11" font-weight="700">O(log N)</text>
        <line x1="70" y1="158" x2="570" y2="96" stroke="#3b82f6" stroke-width="2.5" />
        <text x="578" y="100" fill="#3b82f6" font-size="11" font-weight="700">O(N)</text>
        <path d="M 70 158 Q 290 112 570 54" fill="none" stroke="#f59e0b" stroke-width="2.5" />
        <text x="578" y="58" fill="#f59e0b" font-size="11" font-weight="700">O(N log N)</text>
        <path d="M 70 158 Q 170 144 250 32" fill="none" stroke="#ef4444" stroke-width="2.5" />
        <text x="258" y="38" fill="#ef4444" font-size="11" font-weight="700">O(N²)</text>
      </svg>
    `,
  },

  'array-vs-list': {
    id: 'array-vs-list',
    defaultCaption: 'Mảng nằm liền kề trong RAM nên đọc a[i] tức thì O(1); Linked List rời rạc và nối bằng next nên chèn đầu chỉ mất O(1).',
    svg: `
      <svg viewBox="0 0 680 200" role="img" aria-label="So sánh Mảng và Danh sách liên kết">
        <rect x="20" y="14" width="640" height="172" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="40" y="42" fill="var(--primary)" font-size="12.5" font-weight="700">1. Mảng (Array): các ô nhớ nằm sát nhau liên tiếp → đọc a[3] = base + 3*size trong O(1)</text>
        <rect x="44" y="54" width="70" height="34" rx="4" fill="var(--surface)" stroke="var(--border-strong)" />
        <rect x="114" y="54" width="70" height="34" rx="4" fill="var(--surface)" stroke="var(--border-strong)" />
        <rect x="184" y="54" width="70" height="34" rx="4" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <rect x="254" y="54" width="70" height="34" rx="4" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="79" y="76" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">10</text>
        <text x="149" y="76" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">20</text>
        <text x="219" y="76" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">30</text>
        <text x="289" y="76" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">40</text>
        <text x="470" y="75" fill="var(--danger)" font-size="11.5" font-weight="600">Chèn đầu mảng: phải dời tất cả sang phải → O(N)</text>

        <text x="40" y="118" fill="var(--accent)" font-size="12.5" font-weight="700">2. Danh sách liên kết (Linked List): các Node rời rạc nối qua tham chiếu next</text>
        <rect x="44" y="132" width="84" height="34" rx="6" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="86" y="153" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">10 | next</text>
        <line x1="128" y1="149" x2="162" y2="149" stroke="var(--text-muted)" stroke-width="2" />
        <rect x="164" y="132" width="84" height="34" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="206" y="153" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">20 | next</text>
        <line x1="248" y1="149" x2="282" y2="149" stroke="var(--text-muted)" stroke-width="2" />
        <rect x="284" y="132" width="84" height="34" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="326" y="153" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">30 | null</text>
        <text x="515" y="153" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="600">Chèn đầu / nối Node: O(1) — Đọc ô thứ k: O(N)</text>
      </svg>
    `,
  },

  'union-find-trees': {
    id: 'union-find-trees',
    defaultCaption: 'Weighted Quick-Union gắn gốc của cây nhỏ hơn vào gốc cây lớn hơn để chiều cao luôn ≤ log₂ N; Path Compression bẻ phẳng đường đi.',
    svg: `
      <svg viewBox="0 0 680 200" role="img" aria-label="Weighted Quick-Union và Path Compression">
        <rect x="20" y="14" width="640" height="172" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="175" y="38" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">Cây lớn (sz=4) làm cha của cây nhỏ (sz=2)</text>
        <line x1="150" y1="74" x2="95" y2="122" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="150" y1="74" x2="150" y2="122" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="150" y1="74" x2="235" y2="112" stroke="var(--primary)" stroke-width="2.5" stroke-dasharray="5,3" />
        <line x1="235" y1="112" x2="235" y2="156" stroke="var(--border-strong)" stroke-width="2" />
        <circle cx="150" cy="74" r="16" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="150" y="79" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">4</text>
        <circle cx="95" cy="122" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="95" y="127" text-anchor="middle" fill="var(--text)" font-size="11">3</text>
        <circle cx="150" cy="122" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="150" y="127" text-anchor="middle" fill="var(--text)" font-size="11">8</text>
        <circle cx="235" cy="112" r="15" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <text x="235" y="117" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">6</text>
        <circle cx="235" cy="156" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="235" y="161" text-anchor="middle" fill="var(--text)" font-size="11">5</text>

        <text x="500" y="38" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">Path Compression (Nén đường đi)</text>
        <text x="500" y="64" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">id[p] = id[id[p]] (bẻ nối thẳng lên ông)</text>
        <line x1="500" y1="90" x2="430" y2="145" stroke="var(--accent)" stroke-width="2.2" />
        <line x1="500" y1="90" x2="500" y2="145" stroke="var(--accent)" stroke-width="2.2" />
        <line x1="500" y1="90" x2="570" y2="145" stroke="var(--accent)" stroke-width="2.2" />
        <circle cx="500" cy="90" r="17" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="500" y="95" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">gốc</text>
        <circle cx="430" cy="145" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <circle cx="500" cy="145" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <circle cx="570" cy="145" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
      </svg>
    `,
  },

  'binary-search-halving': {
    id: 'binary-search-halving',
    defaultCaption: 'Mỗi lần so sánh a[mid], Binary Search loại bỏ lập tức một nửa mảng nên tối đa chỉ cần ⌊log₂ N⌋ + 1 bước.',
    svg: `
      <svg viewBox="0 0 680 175" role="img" aria-label="Tìm kiếm nhị phân chia đôi">
        <rect x="20" y="14" width="640" height="146" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="40" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Loại bỏ một nửa không gian tìm kiếm ở mỗi bước: N → N/2 → N/4 → ... → 1</text>
        <rect x="50" y="64" width="250" height="36" rx="6" fill="var(--surface)" stroke="var(--border)" opacity="0.45" />
        <text x="175" y="87" text-anchor="middle" fill="var(--text-subtle)" font-size="12">Đã loại bỏ (≤ a[mid])</text>
        <rect x="308" y="64" width="52" height="36" rx="6" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <text x="334" y="87" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">mid</text>
        <rect x="368" y="64" width="260" height="36" rx="6" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="498" y="87" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Giữ lại nửa này (nếu key &gt; a[mid])</text>
        <text x="340" y="134" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Với 1.000.000.000 phần tử, chỉ cần tối đa ~30 lần so sánh!</text>
      </svg>
    `,
  },

  'elementary-sorts-diagram': {
    id: 'elementary-sorts-diagram',
    defaultCaption: 'Selection Sort luôn quét phần còn lại tìm min (O(N²) kể cả khi mảng đã xếp); Insertion Sort dừng sớm khi gặp phần tử nhỏ hơn.',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Selection Sort và Insertion Sort">
        <rect x="20" y="14" width="305" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="172" y="38" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">Selection Sort: Tìm Min đổi về đầu</text>
        <rect x="45" y="60" width="90" height="34" rx="5" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="90" y="82" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Đã cố định</text>
        <rect x="142" y="60" width="155" height="34" rx="5" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="219" y="82" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Quét hết để tìm Min →</text>
        <text x="172" y="132" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Chỉ N lần đổi chỗ, nhưng ~N²/2 so sánh</text>

        <rect x="355" y="14" width="305" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="507" y="38" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">Insertion Sort: Chèn lùi vào phần đã xếp</text>
        <rect x="380" y="60" width="130" height="34" rx="5" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="445" y="82" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Có thứ tự tương đối</text>
        <rect x="518" y="60" width="44" height="34" rx="5" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <text x="540" y="82" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">← a[i]</text>
        <text x="507" y="132" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Ổn định (Stable) &amp; đạt O(N) nếu gần xếp!</text>
      </svg>
    `,
  },

  'mergesort-tree': {
    id: 'mergesort-tree',
    defaultCaption: 'Mergesort chia đôi đều log₂ N tầng và gộp 2 nửa đã xếp trong tuyến tính O(N) mỗi tầng → luôn đảm bảo O(N log N).',
    svg: `
      <svg viewBox="0 0 680 195" role="img" aria-label="Cây chia để trị Mergesort">
        <rect x="20" y="14" width="640" height="166" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <rect x="190" y="32" width="160" height="28" rx="6" fill="var(--viz-active-fill)" stroke="var(--viz-active)" />
        <text x="270" y="50" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Mảng cỡ N</text>
        <text x="550" y="50" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">Merge: N bước</text>

        <line x1="230" y1="60" x2="170" y2="86" stroke="var(--text-muted)" />
        <line x1="310" y1="60" x2="370" y2="86" stroke="var(--text-muted)" />
        <rect x="115" y="86" width="110" height="26" rx="5" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="170" y="103" text-anchor="middle" fill="var(--text)" font-size="11.5">N / 2</text>
        <rect x="315" y="86" width="110" height="26" rx="5" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="370" y="103" text-anchor="middle" fill="var(--text)" font-size="11.5">N / 2</text>
        <text x="550" y="103" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">2 × (N/2) = N</text>

        <rect x="85" y="132" width="370" height="32" rx="6" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="270" y="152" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">log₂ N tầng × N phép mỗi tầng = O(N log N) trong mọi trường hợp!</text>
      </svg>
    `,
  },

  'binary-heap-mapping': {
    id: 'binary-heap-mapping',
    defaultCaption: 'Binary Heap lưu gọn trong mảng pq[1..N]: con của nút k ở 2k và 2k+1; cha của k ở ⌊k/2⌋ — không cần con trỏ!',
    svg: `
      <svg viewBox="0 0 680 195" role="img" aria-label="Ánh xạ cây Binary Heap sang mảng pq[1..N]">
        <rect x="20" y="14" width="640" height="168" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <line x1="160" y1="54" x2="105" y2="102" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="160" y1="54" x2="215" y2="102" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="105" y1="102" x2="75" y2="148" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="105" y1="102" x2="135" y2="148" stroke="var(--border-strong)" stroke-width="2" />
        <circle cx="160" cy="54" r="16" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="160" y="59" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">90</text>
        <text x="184" y="50" fill="var(--primary)" font-size="10" font-weight="700">[1]</text>
        <circle cx="105" cy="102" r="15" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="105" y="107" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">70</text>
        <text x="78" y="96" fill="var(--primary)" font-size="10" font-weight="700">[2]</text>
        <circle cx="215" cy="102" r="15" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="215" y="107" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">80</text>
        <text x="234" y="96" fill="var(--primary)" font-size="10" font-weight="700">[3]</text>
        <circle cx="75" cy="148" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="75" y="153" text-anchor="middle" fill="var(--text)" font-size="11">40</text>
        <circle cx="135" cy="148" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="135" y="153" text-anchor="middle" fill="var(--text)" font-size="11">50</text>

        <text x="460" y="54" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Công thức chỉ số trên mảng pq[1..N]:</text>
        <text x="460" y="84" text-anchor="middle" fill="var(--primary)" font-size="12" font-family="var(--font-mono)">Cha của k = k / 2</text>
        <text x="460" y="108" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="var(--font-mono)">2 con của k = 2*k và 2*k + 1</text>
        <text x="460" y="142" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">insert() dùng swim(N) • delMax() dùng sink(1) → O(log N)</text>
      </svg>
    `,
  },
};
