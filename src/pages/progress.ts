import { AVAILABLE_LESSONS } from '../../content/curriculum';
import { icon } from '../components/icons';
import { getProgressSummary, loadProgress, resetProgress } from '../services/progress';
import { ShellMount } from '../layout/shell';

export function renderProgressPage(shell: ShellMount): void {
  const summary = getProgressSummary();
  const state = loadProgress();

  const rowsHtml = AVAILABLE_LESSONS.map((lesson) => {
    const done = state.completedLessons.includes(lesson.id);
    const quiz = state.quizScores[lesson.id];
    const scoreText = quiz ? `${quiz.correct} / ${quiz.total} câu đúng` : 'Chưa làm bài kiểm tra';

    return `
      <tr>
        <td><a class="lesson-list-link" href="#/bai/${lesson.id}"><span class="lesson-num">${lesson.number}</span><span>${lesson.title}</span></a></td>
        <td>${done ? `<span class="tag tag-ready">${icon('check', 13)}<span>Đã hoàn thành</span></span>` : '<span class="tag">Đang học</span>'}</td>
        <td>${scoreText}</td>
      </tr>
    `;
  }).join('');

  shell.mainEl.innerHTML = `
    <header class="lesson-header">
      <div class="lesson-kicker">Theo dõi học tập</div>
      <h1 class="lesson-title">Tiến độ học tập của bạn</h1>
      <p style="margin: 0; color: var(--text-muted);">
        Dữ liệu tiến độ và điểm trắc nghiệm được lưu tự động trên trình duyệt (<code>localStorage</code>).
      </p>
    </header>

    <div class="card" style="margin-bottom: 20px;">
      <div class="sidebar-progress-label" style="font-size: 0.92rem;">
        <span>Mức độ hoàn thành toàn khóa học</span>
        <span style="font-weight: 600; color: var(--text);">${summary.done} / ${summary.total} bài (${summary.percent}%)</span>
      </div>
      <div class="progress-bar-track" style="height: 8px;">
        <div class="progress-bar-fill" style="transform: scaleX(${(summary.percent / 100).toFixed(4)})"></div>
      </div>
    </div>

    <div class="lesson-body">
      <table>
        <thead>
          <tr>
            <th>Bài học</th>
            <th>Trạng thái</th>
            <th>Điểm trắc nghiệm</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>

    <div style="margin-top: 20px;">
      <button id="reset-progress-btn" type="button" class="btn">${icon('trash', 15)}<span>Xóa tiến độ đã lưu</span></button>
    </div>
  `;

  shell.mainEl.querySelector('#reset-progress-btn')?.addEventListener('click', () => {
    resetProgress();
    shell.refreshSidebarProgress();
    shell.updateSidebarActive({ name: 'progress' });
    renderProgressPage(shell);
  });
}
