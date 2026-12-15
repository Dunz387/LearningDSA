import { getParsedJavaFile, ParsedJavaFile, renderCodeCard } from '../components/code-block';
import { icon } from '../components/icons';
import { DEMO_REGISTRY, DemoConfig } from './registry';
import { Step } from './types';

export interface DemoController {
  loadInput: (inputString: string, targetStep?: number) => boolean;
  goToStep: (idx: number) => void;
  destroy: () => void;
}

const activeControllers = new Map<string, DemoController>();

const SPEED_OPTIONS = [
  { label: '0.5×', ms: 1300 },
  { label: '1×', ms: 700 },
  { label: '1.5×', ms: 460 },
  { label: '2×', ms: 300 },
];

export function clearDemoControllers(): void {
  for (const ctrl of activeControllers.values()) {
    ctrl.destroy();
  }
  activeControllers.clear();
}

export function replayDemo(demoId: string, inputString: string, targetStep = 0): void {
  const ctrl = activeControllers.get(demoId);
  if (!ctrl) return;
  ctrl.loadInput(inputString, targetStep);
  const anchor = document.getElementById(`demo-anchor-${demoId}`);
  if (anchor) {
    anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function mountDemoPlayer(mountEl: HTMLElement, demoId: string, customTitle?: string): void {
  const config: DemoConfig | undefined = DEMO_REGISTRY[demoId];
  if (!config) {
    mountEl.innerHTML = `<div class="callout callout-pitfall">Không tìm thấy mô phỏng: <code>${escapeHtml(demoId)}</code></div>`;
    return;
  }

  let steps: Step<unknown>[] = config.generate(config.defaultInput);
  let currentStep = 0;
  let timer: number | null = null;
  let speedMs = 700;
  let currentViewMode = config.viewModes?.[0]?.id;

  const parsedJavaCache = new Map<string, ParsedJavaFile>();
  for (const fname of config.javaFiles) {
    const parsed = getParsedJavaFile(fname);
    if (parsed) parsedJavaCache.set(fname, parsed);
  }

  const viewModesHtml = config.viewModes
    ? `
      <div class="demo-view-toggle" role="group" aria-label="Chế độ hiển thị">
        ${config.viewModes
          .map(
            (m, i) =>
              `<button type="button" class="view-mode-btn ${i === 0 ? 'active' : ''}" data-view-mode="${escapeHtml(m.id)}">${escapeHtml(m.label)}</button>`
          )
          .join('')}
      </div>
    `
    : '';

  const speedButtonsHtml = SPEED_OPTIONS.map(
    (opt) =>
      `<button type="button" class="speed-pill ${opt.ms === speedMs ? 'active' : ''}" data-speed-ms="${opt.ms}">${opt.label}</button>`
  ).join('');

  const panel = document.createElement('section');
  panel.className = 'demo-panel';
  panel.tabIndex = 0;
  panel.setAttribute('aria-label', customTitle || config.title);

  panel.innerHTML = `
    <div class="demo-topbar">
      <div class="demo-title-wrap">
        <div class="demo-title">${escapeHtml(customTitle || config.title)}</div>
        ${viewModesHtml}
      </div>
      <div class="demo-controls">
        <button type="button" class="btn btn-sm" data-action="first" title="Bước đầu tiên">${icon('skip-back', 14)}<span>Đầu</span></button>
        <button type="button" class="btn btn-sm" data-action="prev" title="Lùi 1 bước (←)">${icon('chevron-left', 14)}<span>Lùi</span></button>
        <button type="button" class="btn btn-sm btn-primary" data-action="play" title="Chạy / Tạm dừng (Space)">${icon('play', 14)}<span>Chạy</span></button>
        <button type="button" class="btn btn-sm" data-action="next" title="Tiến 1 bước (→)"><span>Tiến</span>${icon('chevron-right', 14)}</button>
        <button type="button" class="btn btn-sm" data-action="last" title="Bước cuối cùng"><span>Cuối</span>${icon('skip-forward', 14)}</button>
        <span class="demo-controls-divider" aria-hidden="true"></span>
        <div class="speed-group" role="group" aria-label="Tốc độ phát">
          <span class="speed-label">Tốc độ</span>
          ${speedButtonsHtml}
        </div>
      </div>
    </div>

    <div class="demo-input-bar">
      <label>${escapeHtml(config.inputLabel)}</label>
      <input type="text" class="demo-input-field" value="${escapeHtml(config.defaultInput)}" />
      <button type="button" class="btn btn-sm btn-primary" data-action="apply">Áp dụng</button>
      <button type="button" class="btn btn-sm" data-action="random">${icon('shuffle', 14)}<span>Ngẫu nhiên</span></button>
      ${config.presets
        .map(
          (p, i) =>
            `<button type="button" class="btn btn-sm" data-preset-idx="${i}">${escapeHtml(p.label)}</button>`
        )
        .join('')}
      <span class="demo-input-error" hidden></span>
    </div>

    <div class="demo-stage-grid">
      <div class="demo-canvas-pane">
        <svg class="demo-svg" role="img" aria-label="Biểu đồ minh họa thuật toán"></svg>
        <div class="demo-legend">
          ${config.legend
            .map(
              (item) => `
              <span class="legend-item">
                <span class="legend-dot" style="background: ${item.colorVar}"></span>
                <span>${escapeHtml(item.label)}</span>
              </span>
            `
            )
            .join('')}
        </div>
      </div>
      <div class="demo-code-pane"></div>
    </div>

    <div class="demo-timeline">
      <span class="timeline-label">Tiến trình</span>
      <div class="timeline-track-wrap">
        <div class="timeline-track">
          <div class="timeline-fill" style="transform: scaleX(0)"></div>
        </div>
        <div class="timeline-ticks"></div>
        <input
          type="range"
          class="timeline-scrubber"
          min="0"
          max="${Math.max(0, steps.length - 1)}"
          value="0"
          aria-label="Thanh tua từng bước thuật toán"
        />
      </div>
      <span class="timeline-step-badge">1/${steps.length}</span>
    </div>

    <div class="demo-status-bar">
      <div class="demo-message-box">
        <div class="demo-step-counter"></div>
        <div class="demo-step-text"></div>
        <div class="demo-kbd-hint">Phím tắt: <code>Space</code> chạy/dừng · <code>←</code>/<code>→</code> từng bước</div>
      </div>
      <div class="demo-metrics-box">
        <div class="demo-counters"></div>
        <div class="demo-vars-grid"></div>
      </div>
    </div>
  `;

  mountEl.innerHTML = '';
  mountEl.appendChild(panel);

  const svg = panel.querySelector<SVGSVGElement>('.demo-svg')!;
  const codePane = panel.querySelector<HTMLElement>('.demo-code-pane')!;
  const stepCounterEl = panel.querySelector<HTMLElement>('.demo-step-counter')!;
  const stepTextEl = panel.querySelector<HTMLElement>('.demo-step-text')!;
  const countersEl = panel.querySelector<HTMLElement>('.demo-counters')!;
  const varsEl = panel.querySelector<HTMLElement>('.demo-vars-grid')!;
  const playBtn = panel.querySelector<HTMLButtonElement>('[data-action="play"]')!;
  const firstBtn = panel.querySelector<HTMLButtonElement>('[data-action="first"]')!;
  const prevBtn = panel.querySelector<HTMLButtonElement>('[data-action="prev"]')!;
  const nextBtn = panel.querySelector<HTMLButtonElement>('[data-action="next"]')!;
  const lastBtn = panel.querySelector<HTMLButtonElement>('[data-action="last"]')!;
  const inputField = panel.querySelector<HTMLInputElement>('.demo-input-field')!;
  const errorEl = panel.querySelector<HTMLElement>('.demo-input-error')!;
  const timelineFill = panel.querySelector<HTMLElement>('.timeline-fill')!;
  const timelineTicks = panel.querySelector<HTMLElement>('.timeline-ticks')!;
  const timelineScrubber = panel.querySelector<HTMLInputElement>('.timeline-scrubber')!;
  const timelineBadge = panel.querySelector<HTMLElement>('.timeline-step-badge')!;

  let currentRenderedJavaFile = '';
  let prevStepIndex: number | null = null;

  const rebuildTimeline = () => {
    const maxIdx = Math.max(0, steps.length - 1);
    timelineScrubber.max = String(maxIdx);
    if (maxIdx === 0) {
      timelineTicks.innerHTML = '';
      return;
    }
    timelineTicks.innerHTML = steps
      .map((s, idx) => {
        if (!s.milestone) return '';
        const pct = (idx / maxIdx) * 100;
        return `<span class="timeline-tick tick-${s.milestone}" style="left: ${pct.toFixed(2)}%" title="Bước ${idx + 1}"></span>`;
      })
      .join('');
  };

  const stopAutoPlay = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    playBtn.innerHTML = `${icon('play', 14)}<span>Chạy</span>`;
  };

  const renderStep = (forceResetScene = false) => {
    if (steps.length === 0) return;
    const step = steps[currentStep];

    const direction: 'forward' | 'backward' | 'jump' =
      forceResetScene || prevStepIndex === null
        ? 'jump'
        : currentStep === prevStepIndex + 1
          ? 'forward'
          : currentStep === prevStepIndex - 1
            ? 'backward'
            : 'jump';

    const durationMs = Math.max(180, Math.min(560, Math.round(speedMs * 0.72)));
    svg.style.setProperty('--anim-ms', `${durationMs}ms`);

    config.render(svg, step.state, {
      prevState: !forceResetScene && prevStepIndex !== null ? steps[prevStepIndex]?.state : undefined,
      durationMs,
      direction,
      viewMode: currentViewMode,
      resetScene: forceResetScene || prevStepIndex === null,
    });
    prevStepIndex = currentStep;

    // Update Java code pane & active line highlight
    const targetFile = config.getJavaFile(step);
    const parsedJava = parsedJavaCache.get(targetFile);
    const activeLineNum = parsedJava?.labelMap[step.line];

    if (targetFile !== currentRenderedJavaFile && parsedJava) {
      codePane.innerHTML = '';
      codePane.appendChild(
        renderCodeCard(parsedJava.lines, {
          title: parsedJava.filename,
          startLine: 1,
          activeLine: activeLineNum,
          showCopy: false,
        })
      );
      currentRenderedJavaFile = targetFile;
    } else {
      codePane.querySelectorAll<HTMLElement>('.code-line').forEach((row) => {
        const isAct = activeLineNum !== undefined && Number(row.dataset.line) === activeLineNum;
        row.classList.toggle('active-line', isAct);
        if (isAct && typeof row.scrollIntoView === 'function') {
          const paneTop = codePane.scrollTop;
          const paneBottom = paneTop + codePane.clientHeight;
          const rowTop = row.offsetTop;
          const rowBottom = rowTop + row.offsetHeight;
          if (rowTop < paneTop + 24 || rowBottom > paneBottom - 24) {
            codePane.scrollTop = Math.max(0, rowTop - codePane.clientHeight / 2);
          }
        }
      });
    }

    // Update step info, timeline & buttons
    stepCounterEl.textContent = `Bước ${currentStep + 1} / ${steps.length}`;
    stepTextEl.textContent = step.message;
    stepTextEl.classList.remove('anim-step-msg');
    void stepTextEl.offsetWidth;
    stepTextEl.classList.add('anim-step-msg');

    const ratio = steps.length > 1 ? currentStep / (steps.length - 1) : 1;
    timelineFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    timelineScrubber.value = String(currentStep);
    timelineBadge.textContent = `${currentStep + 1}/${steps.length}`;

    firstBtn.disabled = currentStep === 0;
    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep >= steps.length - 1;
    lastBtn.disabled = currentStep >= steps.length - 1;

    // Update counters
    const c = step.counters;
    countersEl.innerHTML = c
      ? `
        <span class="counter-pill">${escapeHtml(config.counterLabels.compares)}: ${c.compares}</span>
        <span class="counter-pill">${escapeHtml(config.counterLabels.swaps)}: ${c.swaps}</span>
      `
      : '';

    // Update variables
    varsEl.innerHTML = Object.entries(step.vars)
      .map(([k, v]) => `<span class="var-chip">${escapeHtml(k)} = ${escapeHtml(String(v))}</span>`)
      .join('');
  };

  const goToStep = (idx: number, forceResetScene = false) => {
    currentStep = Math.max(0, Math.min(steps.length - 1, idx));
    renderStep(forceResetScene);
  };

  const loadInput = (raw: string, targetStep = 0): boolean => {
    stopAutoPlay();
    try {
      const nextSteps = config.generate(raw);
      steps = nextSteps;
      inputField.value = raw;
      errorEl.hidden = true;
      errorEl.textContent = '';
      currentRenderedJavaFile = '';
      prevStepIndex = null;
      rebuildTimeline();
      goToStep(targetStep, true);
      return true;
    } catch (err) {
      errorEl.hidden = false;
      errorEl.textContent = err instanceof Error ? err.message : 'Đầu vào không hợp lệ.';
      return false;
    }
  };

  const startAutoPlay = () => {
    if (currentStep >= steps.length - 1) {
      currentStep = 0;
      prevStepIndex = null;
      renderStep(true);
    }
    playBtn.innerHTML = `${icon('pause', 14)}<span>Tạm dừng</span>`;
    timer = window.setInterval(() => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        renderStep();
      } else {
        stopAutoPlay();
      }
    }, speedMs);
  };

  playBtn.addEventListener('click', () => {
    if (timer !== null) stopAutoPlay();
    else startAutoPlay();
  });

  firstBtn.addEventListener('click', () => {
    stopAutoPlay();
    goToStep(0, true);
  });
  prevBtn.addEventListener('click', () => {
    stopAutoPlay();
    goToStep(currentStep - 1);
  });
  nextBtn.addEventListener('click', () => {
    stopAutoPlay();
    goToStep(currentStep + 1);
  });
  lastBtn.addEventListener('click', () => {
    stopAutoPlay();
    goToStep(steps.length - 1, true);
  });

  // View mode toggle buttons (if configured)
  panel.querySelectorAll<HTMLButtonElement>('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.viewMode;
      if (!mode || mode === currentViewMode) return;
      currentViewMode = mode;
      panel.querySelectorAll<HTMLButtonElement>('[data-view-mode]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderStep(true);
    });
  });

  // Speed multiplier pills (0.5x, 1x, 1.5x, 2x)
  panel.querySelectorAll<HTMLButtonElement>('[data-speed-ms]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMs = Number(btn.dataset.speedMs);
      if (!Number.isFinite(nextMs) || nextMs <= 0) return;
      speedMs = nextMs;
      panel.querySelectorAll<HTMLButtonElement>('[data-speed-ms]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      if (timer !== null) {
        stopAutoPlay();
        startAutoPlay();
      }
    });
  });

  // Timeline scrubber
  timelineScrubber.addEventListener('input', () => {
    stopAutoPlay();
    goToStep(Number(timelineScrubber.value));
  });

  // Keyboard shortcuts when focus is inside the demo panel (outside text inputs)
  panel.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      ((target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'range') ||
        target.tagName === 'TEXTAREA')
    ) {
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (timer !== null) stopAutoPlay();
      else startAutoPlay();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stopAutoPlay();
      goToStep(currentStep - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stopAutoPlay();
      goToStep(currentStep + 1);
    }
  });

  panel.querySelector('[data-action="apply"]')?.addEventListener('click', () => {
    loadInput(inputField.value, 0);
  });

  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      loadInput(inputField.value, 0);
    }
  });

  panel.querySelector('[data-action="random"]')?.addEventListener('click', () => {
    const rnd = config.randomInput();
    loadInput(rnd, 0);
  });

  panel.querySelectorAll<HTMLButtonElement>('[data-preset-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.presetIdx);
      const preset = config.presets[idx];
      if (preset) loadInput(preset.input, 0);
    });
  });

  activeControllers.set(demoId, {
    loadInput,
    goToStep,
    destroy: stopAutoPlay,
  });

  rebuildTimeline();
  renderStep(true);
}
