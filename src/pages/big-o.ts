export function renderBigOPage(mainEl: HTMLElement): void {
  mainEl.innerHTML = `
    <header class="lesson-header">
      <div class="lesson-kicker">Phân tích thuật toán</div>
      <h1 class="lesson-title">Bảng tra cứu độ phức tạp Big-O</h1>
      <p style="margin: 0; color: var(--text-muted);">
        So sánh tốc độ tăng trưởng của các lớp độ phức tạp phổ biến và chi phí của những cấu trúc dữ liệu, thuật toán cốt lõi.
      </p>
    </header>

    <div class="figure-card">
      <svg viewBox="0 0 640 240" role="img" aria-label="Biểu đồ tốc độ tăng trưởng Big-O">
        <rect x="30" y="16" width="580" height="196" rx="8" fill="var(--surface-alt)" stroke="var(--border-strong)" />
        <line x1="65" y1="190" x2="560" y2="190" stroke="var(--text-muted)" stroke-width="1.5" />
        <line x1="65" y1="30" x2="65" y2="190" stroke="var(--text-muted)" stroke-width="1.5" />
        <text x="560" y="206" text-anchor="end" fill="var(--text-subtle)" font-size="11">Kích thước đầu vào N →</text>
        <text x="58" y="34" text-anchor="end" fill="var(--text-subtle)" font-size="11">Thời gian</text>

        <!-- O(1) -->
        <line x1="65" y1="180" x2="550" y2="180" stroke="#1f7a4c" stroke-width="2" />
        <text x="556" y="183" fill="#1f7a4c" font-size="11" font-weight="600">O(1)</text>

        <!-- O(log N) -->
        <path d="M 65 180 Q 180 155 550 148" fill="none" stroke="#15803d" stroke-width="2" />
        <text x="556" y="151" fill="#15803d" font-size="11" font-weight="600">O(log N)</text>

        <!-- O(N) -->
        <line x1="65" y1="180" x2="550" y2="108" stroke="#1d5b8a" stroke-width="2" />
        <text x="556" y="111" fill="#1d5b8a" font-size="11" font-weight="600">O(N)</text>

        <!-- O(N log N) -->
        <path d="M 65 180 Q 280 130 550 62" fill="none" stroke="#c97a16" stroke-width="2" />
        <text x="556" y="65" fill="#c97a16" font-size="11" font-weight="600">O(N log N)</text>

        <!-- O(N^2) -->
        <path d="M 65 180 Q 180 165 255 32" fill="none" stroke="#922b1e" stroke-width="2" />
        <text x="262" y="38" fill="#922b1e" font-size="11" font-weight="600">O(N²)</text>
      </svg>
      <figcaption class="figure-caption">
        Khi N tăng lên hàng triệu phần tử, thuật toán O(N²) chậm hơn O(N log N) hàng chục nghìn lần.
      </figcaption>
    </div>

    <div class="lesson-body">
      <h2>1. Thứ tự tốc độ từ nhanh đến chậm</h2>
      <p><code>O(1)</code> &lt; <code>O(log N)</code> &lt; <code>O(N)</code> &lt; <code>O(N log N)</code> &lt; <code>O(N²)</code> &lt; <code>O(2^N)</code></p>

      <h2>2. Bảng độ phức tạp các cấu trúc & thuật toán đã học</h2>
      <table>
        <thead>
          <tr>
            <th>Cấu trúc / Thuật toán</th>
            <th>Tốt nhất</th>
            <th>Trung bình</th>
            <th>Xấu nhất</th>
            <th>Bộ nhớ phụ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><a href="#/bai/1-1-stack-queue">Stack & Queue (Linked List)</a></td>
            <td>O(1)</td>
            <td>O(1)</td>
            <td>O(1)</td>
            <td>O(N) (~40N bytes)</td>
          </tr>
          <tr>
            <td><a href="#/bai/1-1-stack-queue">Stack (Resizing Array)</a></td>
            <td>O(1)</td>
            <td>O(1) khấu hao</td>
            <td>O(N)</td>
            <td>O(N) (~8N–32N bytes)</td>
          </tr>
          <tr>
            <td><a href="#/bai/1-2-union-find">Union-Find (Weighted + Path Comp.)</a></td>
            <td>O(1)</td>
            <td>O(α(N)) ≈ O(1)</td>
            <td>O(α(N))</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/1-3-binary-search">Tìm kiếm nhị phân (Binary Search)</a></td>
            <td>O(1)</td>
            <td>O(log N)</td>
            <td>O(log N)</td>
            <td>O(1)</td>
          </tr>
          <tr>
            <td><a href="#/bai/2-1-elementary-sorts">Selection Sort / Insertion Sort</a></td>
            <td>O(N²) / O(N)</td>
            <td>O(N²)</td>
            <td>O(N²)</td>
            <td>O(1)</td>
          </tr>
          <tr>
            <td><a href="#/bai/2-2-mergesort">Mergesort</a></td>
            <td>O(N log N)</td>
            <td>O(N log N)</td>
            <td>O(N log N)</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/2-3-priority-queue">Binary Heap (insert / delMax)</a></td>
            <td>O(1)</td>
            <td>O(log N)</td>
            <td>O(log N)</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/2-4-quicksort">Quicksort (chuẩn, có shuffle)</a></td>
            <td>O(N log N)</td>
            <td>O(N log N) (~1.39 N lg N)</td>
            <td>O(N²)</td>
            <td>O(log N) stack đệ quy</td>
          </tr>
          <tr>
            <td><a href="#/bai/3-1-symbol-tables">BinarySearchST (get / put)</a></td>
            <td>get O(log N)</td>
            <td>get O(log N) / put O(N)</td>
            <td>put O(N)</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/3-2-bst">BST thường</a></td>
            <td>O(log N)</td>
            <td>O(log N)</td>
            <td>O(N)</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/3-3-balanced-trees">Red-Black BST (LLRB)</a></td>
            <td>O(log N)</td>
            <td>O(log N)</td>
            <td>O(log N)</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/3-4-hash-tables">Bảng băm (Hash Table)</a></td>
            <td>O(1)</td>
            <td>O(1)</td>
            <td>O(N)</td>
            <td>O(N)</td>
          </tr>
          <tr>
            <td><a href="#/bai/4-1-undirected-graphs">DFS, BFS & Topological Sort</a></td>
            <td>O(V + E)</td>
            <td>O(V + E)</td>
            <td>O(V + E)</td>
            <td>O(V)</td>
          </tr>
          <tr>
            <td><a href="#/bai/4-3-mst">MST (Kruskal / Prim)</a></td>
            <td>O(E log E)</td>
            <td>O(E log E)</td>
            <td>O(E log E)</td>
            <td>O(E + V)</td>
          </tr>
          <tr>
            <td><a href="#/bai/4-4-shortest-paths">Dijkstra / Bellman-Ford</a></td>
            <td>O(E log V) / O(V+E)</td>
            <td>O(E log V) / O(V·E)</td>
            <td>O(E log V) / O(V·E)</td>
            <td>O(V)</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}
