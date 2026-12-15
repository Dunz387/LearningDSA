import { GLOSSARY } from '../../content/glossary';
import { icon } from '../components/icons';
import { foldVietnamese } from '../services/search';

export function renderGlossaryPage(mainEl: HTMLElement, initialQuery = ''): void {
  mainEl.innerHTML = `
    <header class="lesson-header">
      <div class="lesson-kicker">Tài liệu tra cứu</div>
      <h1 class="lesson-title">Từ điển thuật ngữ DSA (Anh – Việt)</h1>
      <p style="margin: 0; color: var(--text-muted);">
        Tra cứu nhanh các khái niệm song ngữ được dùng trong tài liệu Sedgewick & Wayne. Hỗ trợ gõ không dấu (ví dụ <code>ngan xep</code>).
      </p>
    </header>

    <div style="margin-bottom: 16px;">
      <input
        id="glossary-filter-input"
        type="search"
        class="quiz-text-input"
        style="max-width: 100%;"
        placeholder="Lọc thuật ngữ Anh hoặc Việt"
        value="${initialQuery.replace(/"/g, '&quot;')}"
      />
    </div>

    <div class="lesson-body">
      <table>
        <thead>
          <tr>
            <th style="width: 24%;">Thuật ngữ tiếng Anh</th>
            <th style="width: 22%;">Tiếng Việt</th>
            <th>Giải thích dễ hiểu</th>
            <th style="width: 14%;">Bài liên quan</th>
          </tr>
        </thead>
        <tbody id="glossary-tbody"></tbody>
      </table>
    </div>
  `;

  const filterInput = mainEl.querySelector<HTMLInputElement>('#glossary-filter-input')!;
  const tbody = mainEl.querySelector<HTMLElement>('#glossary-tbody')!;

  const renderRows = () => {
    const q = foldVietnamese(filterInput.value);
    const matched = GLOSSARY.filter((g) => {
      if (!q) return true;
      return (
        foldVietnamese(g.en).includes(q) ||
        foldVietnamese(g.vi).includes(q) ||
        foldVietnamese(g.shortDef).includes(q)
      );
    });

    if (matched.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-subtle);">Không có thuật ngữ nào khớp "${filterInput.value}".</td></tr>`;
      return;
    }

    tbody.innerHTML = matched
      .map(
        (g) => `
        <tr>
          <td><strong>${g.en}</strong></td>
          <td>${g.vi}</td>
          <td>${g.shortDef}</td>
          <td>${g.lessonId ? `<a class="hero-preview-link" href="#/bai/${g.lessonId}"><span>Xem bài</span>${icon('arrow-right', 14)}</a>` : 'Chung'}</td>
        </tr>
      `
      )
      .join('');
  };

  filterInput.addEventListener('input', renderRows);
  renderRows();
}
