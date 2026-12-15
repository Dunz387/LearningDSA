import { FigureDef } from './ch0-2';

export const CH3_4_FIGURES: Record<string, FigureDef> = {
  'symbol-table-compare': {
    id: 'symbol-table-compare',
    defaultCaption: 'Bảng ký hiệu ánh xạ Khóa → Giá trị: tìm kiếm nhị phân cho get() nhanh O(log N), nhưng put() vẫn phải dời mảng O(N).',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Bảng ký hiệu BinarySearchST">
        <rect x="20" y="14" width="640" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="40" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">BinarySearchST: hai mảng song song keys[] (đã sắp xếp) và vals[]</text>
        <rect x="110" y="62" width="460" height="34" rx="6" fill="var(--viz-active-fill)" stroke="var(--viz-active)" />
        <text x="340" y="84" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--font-mono)">keys[]:  [ A ]   [ C ]   [ E ]   [ H ]   [ M ]   [ S ]</text>
        <rect x="110" y="104" width="460" height="34" rx="6" fill="var(--viz-done-fill)" stroke="var(--viz-done)" />
        <text x="340" y="126" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--font-mono)">vals[]:  [ 8 ]   [ 4 ]   [ 12]   [ 5 ]   [ 9 ]   [ 0 ]</text>
      </svg>
    `,
  },

  'bst-structure': {
    id: 'bst-structure',
    defaultCaption: 'Tính chất đối xứng của BST: mọi khóa cây con trái < nút cha < mọi khóa cây con phải; duyệt In-order cho ra dãy tăng dần.',
    svg: `
      <svg viewBox="0 0 680 195" role="img" aria-label="Cây tìm kiếm nhị phân BST">
        <rect x="20" y="14" width="640" height="166" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <line x1="210" y1="54" x2="140" y2="108" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="210" y1="54" x2="280" y2="108" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="140" y1="108" x2="100" y2="152" stroke="var(--border-strong)" stroke-width="2" />
        <line x1="140" y1="108" x2="180" y2="152" stroke="var(--border-strong)" stroke-width="2" />
        <circle cx="210" cy="54" r="18" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="210" y="59" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">S</text>
        <circle cx="140" cy="108" r="16" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="140" y="113" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">E</text>
        <circle cx="280" cy="108" r="16" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <text x="280" y="113" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">X</text>
        <circle cx="100" cy="152" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="100" y="157" text-anchor="middle" fill="var(--text)" font-size="11.5">A</text>
        <circle cx="180" cy="152" r="14" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="180" y="157" text-anchor="middle" fill="var(--text)" font-size="11.5">R</text>

        <text x="485" y="64" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">Bất biến BST:</text>
        <text x="485" y="90" text-anchor="middle" fill="var(--text)" font-size="12">Trái (&lt; S)   •   Phải (&gt; S)</text>
        <text x="485" y="122" text-anchor="middle" fill="var(--accent)" font-size="12">Duyệt In-order (Trái-Gốc-Phải):</text>
        <text x="485" y="144" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--font-mono)">A → E → R → S → X</text>
      </svg>
    `,
  },

  'red-black-ops': {
    id: 'red-black-ops',
    defaultCaption: '3 phép biến đổi cơ bản của LLRB (Left-Leaning Red-Black BST): xoay trái liên kết đỏ lệch phải, xoay phải 2 đỏ liên tiếp, và đổi màu.',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Phép xoay và đổi màu Red-Black BST">
        <rect x="20" y="14" width="200" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="120" y="38" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">1. rotateLeft(h)</text>
        <text x="120" y="62" text-anchor="middle" fill="var(--text-muted)" font-size="11">Con phải ĐỎ →</text>
        <text x="120" y="80" text-anchor="middle" fill="var(--text-muted)" font-size="11">xoay sang trái!</text>
        <line x1="95" y1="110" x2="145" y2="140" stroke="#ef4444" stroke-width="3.5" />
        <circle cx="95" cy="110" r="12" fill="var(--surface)" stroke="var(--border-strong)" />
        <circle cx="145" cy="140" r="12" fill="var(--surface)" stroke="#ef4444" stroke-width="2.5" />

        <rect x="240" y="14" width="200" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="38" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700">2. rotateRight(h)</text>
        <text x="340" y="62" text-anchor="middle" fill="var(--text-muted)" font-size="11">Hai con trái ĐỎ liên tiếp →</text>
        <text x="340" y="80" text-anchor="middle" fill="var(--text-muted)" font-size="11">xoay sang phải!</text>
        <line x1="365" y1="102" x2="335" y2="128" stroke="#ef4444" stroke-width="3.5" />
        <line x1="335" y1="128" x2="305" y2="152" stroke="#ef4444" stroke-width="3.5" />
        <circle cx="365" cy="102" r="11" fill="var(--surface)" stroke="var(--border-strong)" />
        <circle cx="335" cy="128" r="11" fill="var(--surface)" stroke="#ef4444" stroke-width="2" />
        <circle cx="305" cy="152" r="11" fill="var(--surface)" stroke="#ef4444" stroke-width="2" />

        <rect x="460" y="14" width="200" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="560" y="38" text-anchor="middle" fill="var(--danger)" font-size="12" font-weight="700">3. flipColors(h)</text>
        <text x="560" y="62" text-anchor="middle" fill="var(--text-muted)" font-size="11">Cả 2 con đều ĐỎ →</text>
        <text x="560" y="80" text-anchor="middle" fill="var(--text-muted)" font-size="11">tách nút giữa lên trên!</text>
        <line x1="560" y1="108" x2="525" y2="146" stroke="#ef4444" stroke-width="3.5" />
        <line x1="560" y1="108" x2="595" y2="146" stroke="#ef4444" stroke-width="3.5" />
        <circle cx="560" cy="108" r="12" fill="var(--surface)" stroke="var(--border-strong)" />
        <circle cx="525" cy="146" r="11" fill="var(--surface)" stroke="#ef4444" stroke-width="2" />
        <circle cx="595" cy="146" r="11" fill="var(--surface)" stroke="#ef4444" stroke-width="2" />
      </svg>
    `,
  },

  'hash-collisions': {
    id: 'hash-collisions',
    defaultCaption: 'Xử lý đụng độ (Collision) trong Bảng băm: Separate Chaining nối danh sách ở mỗi ngăn; Linear Probing dò ô trống kế tiếp.',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Separate Chaining vs Linear Probing">
        <rect x="20" y="14" width="310" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="175" y="38" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">Separate Chaining (Nối dây chuyền)</text>
        <rect x="44" y="58" width="42" height="24" rx="4" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="65" y="74" text-anchor="middle" fill="var(--text)" font-size="11">[0]</text>
        <rect x="44" y="88" width="42" height="24" rx="4" fill="var(--viz-active-fill)" stroke="var(--viz-active)" />
        <text x="65" y="104" text-anchor="middle" fill="var(--text)" font-size="11">[1]</text>
        <line x1="86" y1="100" x2="112" y2="100" stroke="var(--primary)" stroke-width="2" />
        <rect x="114" y="88" width="66" height="24" rx="4" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="147" y="104" text-anchor="middle" fill="var(--text)" font-size="11">A : 1</text>
        <line x1="180" y1="100" x2="204" y2="100" stroke="var(--primary)" stroke-width="2" />
        <rect x="206" y="88" width="66" height="24" rx="4" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" />
        <text x="239" y="104" text-anchor="middle" fill="var(--text)" font-size="11">F : 5</text>

        <rect x="350" y="14" width="310" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="505" y="38" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">Linear Probing (Dò tuyến tính i+1)</text>
        <rect x="378" y="84" width="56" height="32" rx="4" fill="var(--surface)" stroke="var(--border-strong)" />
        <text x="406" y="104" text-anchor="middle" fill="var(--text)" font-size="11">A [1]</text>
        <rect x="442" y="84" width="56" height="32" rx="4" fill="var(--viz-swap-fill)" stroke="var(--viz-swap)" stroke-width="2" />
        <text x="470" y="104" text-anchor="middle" fill="var(--text)" font-size="11">đụng!</text>
        <rect x="506" y="84" width="56" height="32" rx="4" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="534" y="104" text-anchor="middle" fill="var(--text)" font-size="11">F → [3]</text>
        <path d="M 470 80 Q 502 58 534 80" fill="none" stroke="var(--viz-compare)" stroke-width="2" stroke-dasharray="4,3" />
      </svg>
    `,
  },

  'digraph-topological': {
    id: 'digraph-topological',
    defaultCaption: 'Sắp xếp Topo trên DAG (đồ thị có hướng không chu trình): mọi mũi tên chỉ đi từ trái sang phải.',
    svg: `
      <svg viewBox="0 0 680 180" role="img" aria-label="Topological Sort trên DAG">
        <rect x="20" y="14" width="640" height="152" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="38" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Thứ tự Topo (Reverse DFS Postorder): môn tiên quyết đứng trước môn nâng cao</text>
        <line x1="120" y1="96" x2="215" y2="96" stroke="var(--primary)" stroke-width="2.5" />
        <line x1="255" y1="96" x2="350" y2="96" stroke="var(--primary)" stroke-width="2.5" />
        <line x1="390" y1="96" x2="485" y2="96" stroke="var(--primary)" stroke-width="2.5" />
        <path d="M 100 76 Q 235 44 370 76" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4,3" />
        <circle cx="100" cy="96" r="19" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="100" y="101" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Môn 0</text>
        <circle cx="235" cy="96" r="19" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="235" y="101" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Môn 1</text>
        <circle cx="370" cy="96" r="19" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="370" y="101" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Môn 2</text>
        <circle cx="505" cy="96" r="19" fill="var(--viz-done-fill)" stroke="var(--viz-done)" stroke-width="2" />
        <text x="505" y="101" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Môn 3</text>
        <text x="340" y="144" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Nếu có chu trình có hướng (cycle) → KHÔNG tồn tại thứ tự Topo!</text>
      </svg>
    `,
  },

  'mst-cut-property': {
    id: 'mst-cut-property',
    defaultCaption: 'Tính chất Lát cắt (Cut Property): cạnh nhỏ nhất bắc qua bất kỳ lát cắt nào chia đồ thị thành 2 nhóm đều thuộc Cây khung nhỏ nhất (MST).',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Tính chất lát cắt MST">
        <rect x="20" y="14" width="640" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <rect x="46" y="42" width="230" height="104" rx="14" fill="var(--primary-soft)" stroke="var(--primary)" stroke-dasharray="5,3" />
        <rect x="404" y="42" width="230" height="104" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="5,3" />
        <text x="160" y="64" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">Nhóm A (Cut side 1)</text>
        <text x="520" y="64" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700">Nhóm B (Cut side 2)</text>
        <line x1="210" y1="88" x2="465" y2="88" stroke="var(--border-strong)" stroke-width="2" />
        <text x="340" y="80" text-anchor="middle" fill="var(--text-subtle)" font-size="11">cạnh nặng = 9</text>
        <line x1="210" y1="122" x2="465" y2="122" stroke="var(--viz-done)" stroke-width="4" />
        <text x="340" y="114" text-anchor="middle" fill="var(--viz-done)" font-size="12" font-weight="800">cạnh nhỏ nhất = 2 (thuộc MST!)</text>
        <circle cx="210" cy="88" r="11" fill="var(--surface)" stroke="var(--primary)" />
        <circle cx="210" cy="122" r="11" fill="var(--surface)" stroke="var(--primary)" />
        <circle cx="465" cy="88" r="11" fill="var(--surface)" stroke="var(--accent)" />
        <circle cx="465" cy="122" r="11" fill="var(--surface)" stroke="var(--accent)" />
      </svg>
    `,
  },

  'sp-relaxation': {
    id: 'sp-relaxation',
    defaultCaption: 'Kỹ thuật giãn cạnh (Edge Relaxation): nếu đi qua u rồi theo cạnh u→v ngắn hơn kỷ lục distTo[v] cũ thì cập nhật lại đường mới!',
    svg: `
      <svg viewBox="0 0 680 185" role="img" aria-label="Giãn cạnh Dijkstra">
        <rect x="20" y="14" width="640" height="156" rx="10" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <text x="340" y="38" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">Kiểm tra: distTo[u] + weight(u → v) &lt; distTo[v] ?</text>
        <line x1="170" y1="98" x2="480" y2="98" stroke="var(--viz-done)" stroke-width="3.5" />
        <polygon points="480,92 492,98 480,104" fill="var(--viz-done)" />
        <circle cx="150" cy="98" r="22" fill="var(--viz-active-fill)" stroke="var(--viz-active)" stroke-width="2" />
        <text x="150" y="103" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">u (d=4)</text>
        <text x="325" y="88" text-anchor="middle" fill="var(--viz-done)" font-size="12" font-weight="700">trọng số w = 3 → tổng = 7</text>
        <circle cx="515" cy="98" r="24" fill="var(--viz-compare-fill)" stroke="var(--viz-compare)" stroke-width="2" />
        <text x="515" y="95" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">v</text>
        <text x="515" y="110" text-anchor="middle" fill="var(--danger)" font-size="10.5" font-weight="700">cũ: 10 → 7!</text>
        <text x="340" y="150" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Vì 4 + 3 = 7 &lt; 10 nên ta đặt distTo[v] = 7 và edgeTo[v] = u.</text>
      </svg>
    `,
  },
};
