import { findLesson, getPrevNextAvailable } from '../../content/curriculum';
import { getQuizPack } from '../../content/quizzes';
import { getParsedJavaFile, renderCodeCard, renderCodeWalkthrough } from '../components/code-block';
import { icon } from '../components/icons';
import { renderInlineCheck, renderQuizSection } from '../components/quiz';
import { attachGlossaryTooltips } from '../components/tooltip';
import { renderFigureInto } from '../figures';
import { ShellMount } from '../layout/shell';
import { parseLessonMarkdown } from '../markdown/parser';
import {
  isLessonCompleted,
  setLastVisitedLesson,
  toggleLessonCompleted,
} from '../services/progress';
import { clearDemoControllers, mountDemoPlayer } from '../viz/player';

const RAW_LESSONS = import.meta.glob('../../content/lessons/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const LESSON_BY_ID = new Map<string, string>();
for (const [path, raw] of Object.entries(RAW_LESSONS)) {
  const parsed = parseLessonMarkdown(raw);
  const fallbackId = (path.split('/').pop() ?? '').replace(/\.md$/, '');
  LESSON_BY_ID.set(parsed.frontmatter.id || fallbackId, raw);
}

function renderPagerHtml(lessonId: string): string {
  const { prev, next } = getPrevNextAvailable(lessonId);
  return `
    <div class="pager-bar">
      ${
        prev
          ? `<a class="pager-btn" href="#/bai/${prev.id}">${icon('arrow-left', 15)}<span>${prev.number} ${prev.title}</span></a>`
          : `<a class="pager-btn" href="#/">${icon('arrow-left', 15)}<span>Về Trang chủ</span></a>`
      }
      ${
        next
          ? `<a class="pager-btn" href="#/bai/${next.id}"><span>${next.number} ${next.title}</span>${icon('arrow-right', 15)}</a>`
          : `<a class="pager-btn" href="#/tien-do"><span>Xem tổng kết tiến độ</span>${icon('arrow-right', 15)}</a>`
      }
    </div>
  `;
}

export function renderLessonPage(
  lessonId: string,
  shell: ShellMount
): void {
  clearDemoControllers();
  const meta = findLesson(lessonId);
  const raw = LESSON_BY_ID.get(lessonId);

  if (!meta || !meta.available || !raw) {
    shell.setTocItems([]);
    shell.mainEl.innerHTML = `
      <div class="callout callout-pitfall">
        <div class="callout-title"><span class="callout-icon">${icon('bookmark', 16)}</span><span>Bài học đang được biên soạn</span></div>
        <p>Bài học <code>${lessonId}</code> hiện chưa mở khóa. Bạn có thể bắt đầu với các bài học cốt lõi:</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/bai/1-1-stack-queue">1.1 Stack & Queue</a>
          <a class="btn" href="#/bai/2-4-quicksort">2.4 Quicksort</a>
          <a class="btn" href="#/bai/4-1-undirected-graphs">4.1 Đồ thị DFS & BFS</a>
        </div>
      </div>
    `;
    return;
  }

  setLastVisitedLesson(lessonId);
  const { frontmatter, html, toc } = parseLessonMarkdown(raw);
  shell.setTocItems(toc);

  const pagerHtml = renderPagerHtml(lessonId);
  const doneNow = isLessonCompleted(lessonId);

  shell.mainEl.innerHTML = `
    ${pagerHtml}
    <article class="lesson-article">
      <header class="lesson-header">
        <div class="lesson-kicker">${frontmatter.chapter}</div>
        <h1 class="lesson-title">${frontmatter.title}</h1>
        <div class="lesson-meta">
          <span class="lesson-meta-item">${icon('book', 15)}<span>Tham chiếu: <code>${frontmatter.pdf}</code></span></span>
          <span class="lesson-meta-item">${icon('clock', 15)}<span>Thời lượng: ~${meta.estimatedMinutes} phút</span></span>
        </div>
      </header>
      <div class="lesson-body" id="lesson-body-root">
        ${html}
      </div>
    </article>

    <div class="lesson-complete-banner">
      <div>
        <div style="font-weight: 600;">Hoàn tất bài học này</div>
        <div style="font-size: 0.86rem; color: var(--text-muted);">
          Lưu trạng thái hoàn thành vào thanh bên và trang Tiến độ trên trình duyệt.
        </div>
      </div>
      <button id="toggle-complete-btn" type="button" class="btn ${doneNow ? 'btn-success' : 'btn-primary'}">
        ${doneNow ? `${icon('check', 15)}<span>Đã hoàn thành</span>` : 'Đánh dấu hoàn thành'}
      </button>
    </div>

    ${pagerHtml}
  `;

  const bodyRoot = shell.mainEl.querySelector<HTMLElement>('#lesson-body-root')!;

  // 1. Mount SVG figures
  bodyRoot.querySelectorAll<HTMLElement>('.mount-figure').forEach((el) => {
    renderFigureInto(el, el.dataset.figureId ?? '', el.dataset.caption);
  });

  // 2. Mount codewalk blocks
  bodyRoot.querySelectorAll<HTMLElement>('.mount-codewalk').forEach((el) => {
    const file = el.dataset.codeFile ?? '';
    el.replaceWith(renderCodeWalkthrough(file));
  });

  // 3. Mount standalone code blocks
  bodyRoot.querySelectorAll<HTMLElement>('.mount-code').forEach((el) => {
    const file = el.dataset.codeFile ?? '';
    const parsed = getParsedJavaFile(file);
    if (parsed) {
      el.replaceWith(renderCodeCard(parsed.lines, { title: parsed.filename, showCopy: true }));
    }
  });

  // 4. Mount interactive algorithm demos
  bodyRoot.querySelectorAll<HTMLElement>('.mount-demo').forEach((el) => {
    mountDemoPlayer(el, el.dataset.demoId ?? '', el.dataset.demoTitle);
  });

  // 5. Mount inline quick checks
  bodyRoot.querySelectorAll<HTMLElement>('.mount-check').forEach((el) => {
    const pack = getQuizPack(el.dataset.quizId ?? '');
    const q = pack?.checks.find((c) => c.id === el.dataset.questionId);
    if (q) renderInlineCheck(el, q);
  });

  // 6. Mount end-of-lesson quiz + coding exercises
  bodyRoot.querySelectorAll<HTMLElement>('.mount-quiz').forEach((el) => {
    const pack = getQuizPack(el.dataset.quizId ?? '');
    if (pack) renderQuizSection(el, pack);
  });

  // 7. Attach bilingual glossary tooltips
  attachGlossaryTooltips(bodyRoot);

  // 8. Wire "Đánh dấu hoàn thành" button
  const completeBtn = shell.mainEl.querySelector<HTMLButtonElement>('#toggle-complete-btn')!;
  completeBtn.addEventListener('click', () => {
    const nowDone = toggleLessonCompleted(lessonId);
    completeBtn.className = `btn ${nowDone ? 'btn-success' : 'btn-primary'}`;
    completeBtn.innerHTML = nowDone
      ? `${icon('check', 15)}<span>Đã hoàn thành</span>`
      : 'Đánh dấu hoàn thành';
    shell.refreshSidebarProgress();
    shell.updateSidebarActive({ name: 'lesson', lessonId });
  });
}
