import { AVAILABLE_LESSONS, CURRICULUM } from '../../content/curriculum';
import { generateQuicksortSteps } from '../algorithms/quicksort';
import { icon } from '../components/icons';
import { isLessonCompleted, loadProgress } from '../services/progress';
import { ArrayVizState, Step } from '../viz/types';

function renderHeroPreview(container: HTMLElement): void {
  const steps: Step<ArrayVizState>[] = generateQuicksortSteps([6, 2, 8, 4, 9, 1, 7, 3, 5]);
  // Start on the first partition comparison step so the visual proves itself immediately
  const initialIdx = Math.min(2, Math.max(0, steps.length - 1));
  let stepIdx = initialIdx;
  const reducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing = !reducedMotion;

  const svg = container.querySelector<SVGSVGElement>('#hero-preview-svg')!;
  const metaEl = container.querySelector<HTMLElement>('#hero-preview-meta')!;
  const toggleBtn = container.querySelector<HTMLButtonElement>('#hero-preview-toggle')!;

  const width = 340;
  const padX = 18;
  const baselineY = 136;
  const maxBarH = 108;
  const n = steps[0].state.values.length;
  const slotW = (width - padX * 2) / n;
  const barW = Math.round(slotW * 0.68);
  const barOffset = (slotW - barW) / 2;
  const maxVal = Math.max(...steps[0].state.values, 1);

  // Create persistent keyed <g> per stable element id so swaps glide horizontally
  const ns = 'http://www.w3.org/2000/svg';
  const baseline = document.createElementNS(ns, 'line');
  baseline.setAttribute('x1', String(padX));
  baseline.setAttribute('x2', String(width - padX));
  baseline.setAttribute('y1', String(baselineY));
  baseline.setAttribute('y2', String(baselineY));
  baseline.setAttribute('stroke', 'var(--border-strong)');
  baseline.setAttribute('stroke-width', '1');
  svg.appendChild(baseline);

  const barById = new Map<number, { rect: SVGRectElement; label: SVGTextElement }>();
  steps[0].state.ids.forEach((id, pos) => {
    const val = steps[0].state.values[pos];
    const barH = Math.max(14, Math.round((val / maxVal) * maxBarH));
    const x = padX + pos * slotW + barOffset;
    const y = baselineY - barH;

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('class', 'hero-preview-bar');
    rect.setAttribute('width', String(barW));
    rect.setAttribute('height', String(barH));
    rect.setAttribute('rx', '3');
    rect.setAttribute('x', String(x));
    rect.setAttribute('y', String(y));
    svg.appendChild(rect);

    const label = document.createElementNS(ns, 'text');
    label.setAttribute('x', String(x + barW / 2));
    label.setAttribute('y', String(baselineY + 14));
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('font-family', 'var(--font-mono)');
    label.setAttribute('font-size', '10');
    label.setAttribute('fill', 'var(--text-subtle)');
    label.textContent = String(val);
    svg.appendChild(label);

    barById.set(id, { rect, label });
  });

  const drawStep = (idx: number) => {
    const step = steps[idx];
    const st = step.state;
    const fixedSet = new Set(st.fixed ?? []);

    st.ids.forEach((id, pos) => {
      const node = barById.get(id);
      if (!node) return;
      const val = st.values[pos];
      const barH = Math.max(14, Math.round((val / maxVal) * maxBarH));
      const x = padX + pos * slotW + barOffset;
      const y = baselineY - barH;

      let fill = 'var(--viz-default-fill)';
      let stroke = 'var(--viz-default)';

      if (st.pivotIndex === pos) {
        fill = 'var(--viz-swap-fill)';
        stroke = 'var(--primary)';
      } else if (st.swapped && (st.swapped[0] === pos || st.swapped[1] === pos)) {
        fill = 'var(--viz-compare-fill)';
        stroke = 'var(--viz-compare)';
      } else if (st.i === pos || st.j === pos) {
        fill = 'var(--viz-active-fill)';
        stroke = 'var(--viz-active)';
      } else if (fixedSet.has(pos)) {
        fill = 'var(--viz-done-fill)';
        stroke = 'var(--viz-done)';
      }

      node.rect.setAttribute('x', String(x));
      node.rect.setAttribute('y', String(y));
      node.rect.setAttribute('height', String(barH));
      node.rect.setAttribute('fill', fill);
      node.rect.setAttribute('stroke', stroke);
      node.rect.setAttribute('stroke-width', '1.5');
      node.label.setAttribute('x', String(x + barW / 2));
      node.label.setAttribute('fill', st.pivotIndex === pos ? 'var(--primary)' : 'var(--text-subtle)');
    });

    const compares = step.counters?.compares ?? 0;
    metaEl.textContent = `Bước ${idx + 1}/${steps.length} · So sánh: ${compares}`;
  };

  const syncBtn = () => {
    toggleBtn.innerHTML = playing
      ? `${icon('pause', 13)}<span>Tạm dừng</span>`
      : `${icon('play', 13)}<span>Chạy</span>`;
    toggleBtn.setAttribute('aria-label', playing ? 'Tạm dừng xem trước' : 'Chạy xem trước');
  };

  drawStep(stepIdx);
  syncBtn();

  let timer: number | null = null;
  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  };
  const start = () => {
    stop();
    timer = window.setInterval(() => {
      if (!container.isConnected) {
        stop();
        return;
      }
      stepIdx = stepIdx + 1 >= steps.length ? 0 : stepIdx + 1;
      drawStep(stepIdx);
    }, 950);
  };

  if (playing) start();

  toggleBtn.addEventListener('click', () => {
    playing = !playing;
    if (playing) start();
    else stop();
    syncBtn();
  });
}

export function renderHomePage(mainEl: HTMLElement): void {
  const prog = loadProgress();
  const resumeLesson = prog.lastVisitedLessonId
    ? AVAILABLE_LESSONS.find((l) => l.id === prog.lastVisitedLessonId)
    : undefined;

  const primaryHref = resumeLesson ? `#/bai/${resumeLesson.id}` : '#/bai/0-1-intro-dsa';
  const primaryLabel = resumeLesson
    ? `Tiếp tục ${resumeLesson.number}: ${resumeLesson.title}`
    : 'Bắt đầu học từ 0.1';
  const secondaryHref = resumeLesson ? '#/bai/0-1-intro-dsa' : '#/big-o';
  const secondaryLabel = resumeLesson ? 'Bắt đầu từ đầu (0.1)' : 'Tra cứu Bảng Big-O';

  const cardsHtml = CURRICULUM.map((ch, idx) => {
    const listHtml = ch.lessons
      .map((l) => {
        const done = isLessonCompleted(l.id);
        if (l.available) {
          return `
            <li>
              <a class="lesson-list-link" href="#/bai/${l.id}">
                <span class="lesson-num">${l.number}</span>
                <span class="lesson-link-title">${l.title}</span>
              </a>
              <span class="lesson-meta-status ${done ? 'is-done' : ''}">
                ${done ? `${icon('check', 13)}<span>Xong</span>` : `${l.estimatedMinutes} phút`}
              </span>
            </li>
          `;
        }
        return `
          <li>
            <span class="lesson-list-link" style="color: var(--text-subtle);">
              <span class="lesson-num">${l.number}</span>
              <span>${l.title}</span>
            </span>
            <span class="lesson-meta-status">Sắp ra mắt</span>
          </li>
        `;
      })
      .join('');

    return `
      <div class="card chapter-card ${idx === 0 ? 'chapter-card-wide' : ''}">
        <div class="chapter-num">${ch.number}</div>
        <h3>${ch.title}</h3>
        <p class="chapter-desc">${ch.description}</p>
        <ul class="lesson-list-mini">${listHtml}</ul>
      </div>
    `;
  }).join('');

  mainEl.innerHTML = `
    <section class="home-hero">
      <div class="home-hero-copy">
        <div class="home-hero-kicker">Algorithms 4th Edition · Tiếng Việt</div>
        <h1>Học Cấu trúc dữ liệu & Giải thuật trực quan</h1>
        <p>
          Lộ trình 18 bài học theo giáo trình Sedgewick & Wayne, kết hợp thuật ngữ song ngữ Anh–Việt, mã nguồn Java giải thích từng khối và bộ mô phỏng chạy từng bước ngay trên trình duyệt.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${primaryHref}">
            <span>${primaryLabel}</span>
            ${icon('arrow-right', 15)}
          </a>
          <a class="btn" href="${secondaryHref}">${secondaryLabel}</a>
        </div>
      </div>

      <div class="hero-preview-frame" id="hero-preview-frame">
        <div class="hero-preview-head">
          <span class="hero-preview-title">
            <span class="lesson-num">2.4</span>
            <span>Quicksort · Partition</span>
          </span>
          <button type="button" class="btn btn-sm" id="hero-preview-toggle"></button>
        </div>
        <div class="hero-preview-body">
          <svg
            id="hero-preview-svg"
            class="hero-preview-svg"
            viewBox="0 0 340 160"
            role="img"
            aria-label="Xem trước mô phỏng phân hoạch Quicksort"
          ></svg>
        </div>
        <div class="hero-preview-foot">
          <span class="hero-preview-meta" id="hero-preview-meta"></span>
          <a class="hero-preview-link" href="#/bai/2-4-quicksort">
            <span>Mở bài 2.4</span>
            ${icon('arrow-right', 14)}
          </a>
        </div>
      </div>
    </section>

    <div class="syllabus-header">
      <h2>Lộ trình 5 Chương · 18 Bài học</h2>
      <p>
        Từ nền tảng Big-O, Stack & Queue, sắp xếp, cây tìm kiếm cân bằng, bảng băm đến các thuật toán đồ thị kinh điển.
      </p>
    </div>
    <div class="chapter-grid">${cardsHtml}</div>
  `;

  const previewEl = mainEl.querySelector<HTMLElement>('#hero-preview-frame');
  if (previewEl) {
    renderHeroPreview(previewEl);
  }
}
