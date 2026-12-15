import { setLessonQuizScore } from '../services/progress';
import { replayDemo } from '../viz/player';
import { renderCodeCard } from './code-block';
import { icon } from './icons';

export type QuizLevel = 'remember' | 'understand' | 'apply';
export type QuizType = 'single' | 'multi' | 'fill';

export interface QuizOption {
  id: string;
  text: string;
  wrongReason?: string;
}

export interface QuizQuestion {
  id: string;
  level: QuizLevel;
  type: QuizType;
  prompt: string;
  options?: QuizOption[];
  /** For 'single': option id; for 'multi': sorted option ids; for 'fill': accepted answers */
  correct: string | string[];
  explanation: string;
  demoReplay?: {
    demoId: string;
    input: string;
    step?: number;
  };
}

export interface CodingExercise {
  id: string;
  difficulty: 'Dễ' | 'Trung bình';
  title: string;
  prompt: string;
  starterJava: string;
  hints: [string, string, string];
  solutionJava: string;
  solutionExplanation: string;
}

export interface LessonQuizPack {
  quizId: string;
  lessonId: string;
  checks: QuizQuestion[];
  questions: QuizQuestion[];
  exercises: CodingExercise[];
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\[\]()]/g, '')
    .replace(/\s+/g, '');
}

export function checkQuestionAnswer(
  q: QuizQuestion,
  userValue: string | string[]
): boolean {
  if (q.type === 'single') {
    return typeof userValue === 'string' && userValue === q.correct;
  }
  if (q.type === 'multi') {
    if (!Array.isArray(userValue) || !Array.isArray(q.correct)) return false;
    const a = [...userValue].sort();
    const b = [...q.correct].sort();
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }
  // fill
  if (typeof userValue !== 'string') return false;
  const norm = normalizeAnswer(userValue);
  if (!norm) return false;
  const accepted = Array.isArray(q.correct) ? q.correct : [q.correct];
  return accepted.some((ans) => normalizeAnswer(ans) === norm);
}

const LEVEL_BADGE: Record<QuizLevel, { label: string; cls: string }> = {
  remember: { label: 'Nhớ', cls: 'level-remember' },
  understand: { label: 'Hiểu', cls: 'level-understand' },
  apply: { label: 'Vận dụng', cls: 'level-apply' },
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderQuestionCard(
  q: QuizQuestion,
  indexLabel: string,
  onAnswered?: (qId: string, ok: boolean) => void
): HTMLElement {
  const card = document.createElement('div');
  card.className = 'quiz-question-card';
  card.dataset.questionId = q.id;

  const header = document.createElement('div');
  header.className = 'quiz-q-header';
  const levelMeta = LEVEL_BADGE[q.level];
  header.innerHTML = `
    <span style="font-weight: 600;">${escapeHtml(indexLabel)}</span>
    <span class="quiz-level"><span class="quiz-level-dot ${levelMeta.cls}"></span>${levelMeta.label}</span>
  `;
  card.appendChild(header);

  const promptEl = document.createElement('div');
  promptEl.className = 'quiz-prompt';
  promptEl.innerHTML = q.prompt;
  card.appendChild(promptEl);

  const inputName = `q_${q.id}_${Math.random().toString(36).slice(2, 7)}`;

  if (q.type === 'fill') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'quiz-text-input';
    input.placeholder = 'Nhập đáp án';
    input.setAttribute('aria-label', 'Đáp án');
    card.appendChild(input);
  } else if (q.options) {
    const optsWrap = document.createElement('div');
    optsWrap.className = 'quiz-options';
    const inputType = q.type === 'multi' ? 'checkbox' : 'radio';

    for (const opt of q.options) {
      const label = document.createElement('label');
      label.className = 'quiz-option-label';
      label.innerHTML = `
        <input type="${inputType}" name="${inputName}" value="${escapeHtml(opt.id)}" />
        <span><strong>${escapeHtml(opt.id.toUpperCase())}.</strong> ${opt.text}</span>
      `;
      optsWrap.appendChild(label);
    }
    card.appendChild(optsWrap);
  }

  const actions = document.createElement('div');
  actions.className = 'quiz-actions';

  const checkBtn = document.createElement('button');
  checkBtn.type = 'button';
  checkBtn.className = 'btn btn-sm btn-primary';
  checkBtn.textContent = 'Kiểm tra đáp án';
  actions.appendChild(checkBtn);

  if (q.demoReplay) {
    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'btn btn-sm';
    replayBtn.innerHTML = `${icon('play', 14)}<span>Xem lại trong demo</span>`;
    replayBtn.addEventListener('click', () => {
      replayDemo(q.demoReplay!.demoId, q.demoReplay!.input, q.demoReplay!.step ?? 0);
    });
    actions.appendChild(replayBtn);
  }

  card.appendChild(actions);

  const feedbackEl = document.createElement('div');
  feedbackEl.className = 'quiz-feedback';
  feedbackEl.hidden = true;
  card.appendChild(feedbackEl);

  checkBtn.addEventListener('click', () => {
    let userVal: string | string[];
    if (q.type === 'fill') {
      const inp = card.querySelector<HTMLInputElement>('.quiz-text-input')!;
      userVal = inp.value;
      if (!userVal.trim()) {
        feedbackEl.hidden = false;
        feedbackEl.className = 'quiz-feedback wrong';
        feedbackEl.innerHTML = 'Bạn hãy nhập đáp án trước khi kiểm tra nhé.';
        return;
      }
    } else if (q.type === 'single') {
      const checked = card.querySelector<HTMLInputElement>(`input[name="${inputName}"]:checked`);
      if (!checked) {
        feedbackEl.hidden = false;
        feedbackEl.className = 'quiz-feedback wrong';
        feedbackEl.innerHTML = 'Bạn hãy chọn một phương án trước khi kiểm tra.';
        return;
      }
      userVal = checked.value;
    } else {
      const checked = Array.from(
        card.querySelectorAll<HTMLInputElement>(`input[name="${inputName}"]:checked`)
      ).map((el) => el.value);
      if (checked.length === 0) {
        feedbackEl.hidden = false;
        feedbackEl.className = 'quiz-feedback wrong';
        feedbackEl.innerHTML = 'Hãy chọn ít nhất một phương án.';
        return;
      }
      userVal = checked;
    }

    const ok = checkQuestionAnswer(q, userVal);
    onAnswered?.(q.id, ok);

    const correctSet = new Set(Array.isArray(q.correct) ? q.correct : [q.correct]);
    const wrongNotes = (q.options ?? [])
      .filter((o) => !correctSet.has(o.id) && o.wrongReason)
      .map(
        (o) =>
          `<li><strong>Vì sao ${escapeHtml(o.id.toUpperCase())} sai:</strong> ${o.wrongReason}</li>`
      )
      .join('');

    feedbackEl.hidden = false;
    feedbackEl.className = `quiz-feedback ${ok ? 'correct' : 'wrong'}`;
    feedbackEl.innerHTML = `
      <div><span class="quiz-feedback-head">${ok ? `${icon('check', 15)}<span>Chính xác.</span>` : `${icon('x', 15)}<span>Chưa chính xác.</span>`}</span> ${q.explanation}</div>
      ${wrongNotes ? `<ul class="quiz-wrong-list">${wrongNotes}</ul>` : ''}
    `;
  });

  return card;
}

export function renderInlineCheck(mountEl: HTMLElement, q: QuizQuestion): void {
  const box = document.createElement('div');
  box.className = 'quiz-box';
  box.appendChild(renderQuestionCard(q, 'Kiểm tra nhanh (Quick Check)'));
  mountEl.innerHTML = '';
  mountEl.appendChild(box);
}

export function renderQuizSection(mountEl: HTMLElement, pack: LessonQuizPack): void {
  const box = document.createElement('div');
  box.className = 'quiz-box';

  const summaryBar = document.createElement('div');
  summaryBar.style.display = 'flex';
  summaryBar.style.justifyContent = 'space-between';
  summaryBar.style.alignItems = 'center';
  summaryBar.style.marginBottom = '14px';

  const scoreText = document.createElement('span');
  scoreText.style.fontWeight = '600';
  scoreText.textContent = `Trắc nghiệm tổng hợp (${pack.questions.length} câu)`;
  const scoreBadge = document.createElement('span');
  scoreBadge.className = 'tag';
  scoreBadge.textContent = `Điểm: 0/${pack.questions.length}`;

  summaryBar.appendChild(scoreText);
  summaryBar.appendChild(scoreBadge);
  box.appendChild(summaryBar);

  const results = new Map<string, boolean>();
  const handleAnswer = (qId: string, ok: boolean) => {
    results.set(qId, ok);
    let correctCount = 0;
    for (const v of results.values()) {
      if (v) correctCount++;
    }
    scoreBadge.textContent = `Điểm: ${correctCount}/${pack.questions.length}`;
    setLessonQuizScore(pack.lessonId, correctCount, pack.questions.length);
  };

  pack.questions.forEach((q, idx) => {
    box.appendChild(renderQuestionCard(q, `Câu ${idx + 1}`, handleAnswer));
  });

  // Coding exercises (1 Dễ + 1 Trung bình)
  const exHeader = document.createElement('h3');
  exHeader.textContent = 'Bài tập lập trình Java tự luyện';
  box.appendChild(exHeader);

  pack.exercises.forEach((ex, idx) => {
    const exCard = document.createElement('div');
    exCard.className = 'exercise-card';

    exCard.innerHTML = `
      <div class="quiz-q-header">
        <strong>Bài ${idx + 1}: ${escapeHtml(ex.title)}</strong>
        <span class="tag">${escapeHtml(ex.difficulty)}</span>
      </div>
      <p>${ex.prompt}</p>
    `;

    exCard.appendChild(
      renderCodeCard(ex.starterJava.split('\n'), {
        title: 'Khung code Java gợi ý',
        showCopy: true,
      })
    );

    let revealedHints = 0;
    const hintBtn = document.createElement('button');
    hintBtn.type = 'button';
    hintBtn.className = 'btn btn-sm';
    hintBtn.innerHTML = `${icon('lightbulb', 14)}<span>Gợi ý (0/${ex.hints.length})</span>`;

    const hintsContainer = document.createElement('div');
    hintsContainer.className = 'hint-list';

    hintBtn.addEventListener('click', () => {
      if (revealedHints < ex.hints.length) {
        const hintEl = document.createElement('div');
        hintEl.className = 'hint-item';
        hintEl.innerHTML = `<strong>Gợi ý ${revealedHints + 1}:</strong> ${ex.hints[revealedHints]}`;
        hintsContainer.appendChild(hintEl);
        revealedHints++;
        hintBtn.innerHTML =
          revealedHints < ex.hints.length
            ? `${icon('lightbulb', 14)}<span>Gợi ý tiếp (${revealedHints}/${ex.hints.length})</span>`
            : `${icon('lightbulb', 14)}<span>Đã hiện đủ ${ex.hints.length} gợi ý</span>`;
        if (revealedHints >= ex.hints.length) hintBtn.disabled = true;
      }
    });

    exCard.appendChild(hintBtn);
    exCard.appendChild(hintsContainer);

    const solDetails = document.createElement('details');
    solDetails.className = 'solution-box';
    const solSummary = document.createElement('summary');
    solSummary.style.cursor = 'pointer';
    solSummary.style.fontWeight = '600';
    solSummary.style.color = 'var(--primary)';
    solSummary.textContent = 'Xem lời giải Java mẫu & giải thích';
    solDetails.appendChild(solSummary);

    const solExplain = document.createElement('p');
    solExplain.style.marginTop = '10px';
    solExplain.innerHTML = ex.solutionExplanation;
    solDetails.appendChild(solExplain);

    solDetails.appendChild(
      renderCodeCard(ex.solutionJava.split('\n'), {
        title: 'Lời giải tham khảo (.java)',
        showCopy: true,
      })
    );

    exCard.appendChild(solDetails);
    box.appendChild(exCard);
  });

  mountEl.innerHTML = '';
  mountEl.appendChild(box);
}
