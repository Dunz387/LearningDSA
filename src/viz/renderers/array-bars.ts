import { ArrayVizState, RenderContext } from '../types';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  text?: string
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== undefined) node.textContent = text;
  return node;
}

interface BarEntry {
  g: SVGGElement;
  rect: SVGRectElement;
  valText: SVGTextElement;
  x: number;
}

interface ArrayBarsScene {
  n: number;
  chromeLayer: SVGGElement;
  barsLayer: SVGGElement;
  pointersLayer: SVGGElement;
  overlayLayer: SVGGElement;
  stackLayer: SVGGElement;
  bars: Map<number, BarEntry>;
  pointers: Map<string, SVGGElement>;
}

const SCENES = new WeakMap<SVGSVGElement, ArrayBarsScene>();

function initScene(svg: SVGSVGElement, n: number): ArrayBarsScene {
  svg.innerHTML = '';
  const chromeLayer = el('g');
  const barsLayer = el('g');
  const pointersLayer = el('g');
  const overlayLayer = el('g');
  const stackLayer = el('g');
  svg.appendChild(chromeLayer);
  svg.appendChild(barsLayer);
  svg.appendChild(pointersLayer);
  svg.appendChild(overlayLayer);
  svg.appendChild(stackLayer);

  const scene: ArrayBarsScene = {
    n,
    chromeLayer,
    barsLayer,
    pointersLayer,
    overlayLayer,
    stackLayer,
    bars: new Map(),
    pointers: new Map(),
  };
  SCENES.set(svg, scene);
  return scene;
}

function positionPointerTag(
  scene: ArrayBarsScene,
  key: string,
  x: number,
  y: number,
  label: string,
  color: string,
  visible: boolean
): void {
  let ptr = scene.pointers.get(key);
  if (!ptr) {
    ptr = el('g', { class: 'svg-glide' });
    const text = el(
      'text',
      {
        x: 0,
        y: 0,
        'text-anchor': 'middle',
        fill: color,
        'font-size': 11,
        'font-weight': 800,
      },
      label
    );
    ptr.appendChild(text);
    ptr.style.transform = `translate(${x}px, ${y}px)`;
    ptr.style.opacity = visible ? '1' : '0';
    scene.pointersLayer.appendChild(ptr);
    scene.pointers.set(key, ptr);
    return;
  }

  const text = ptr.querySelector('text');
  if (text) text.textContent = label;
  ptr.style.transform = `translate(${x}px, ${y}px)`;
  ptr.style.opacity = visible ? '1' : '0';
}

export function renderArrayBarsSvg(
  svg: SVGSVGElement,
  state: ArrayVizState,
  ctx?: RenderContext<ArrayVizState>
): void {
  svg.setAttribute('viewBox', '0 0 640 305');

  const n = state.values.length;
  if (n === 0) {
    svg.innerHTML = '';
    return;
  }

  let scene = SCENES.get(svg);
  if (!scene || scene.n !== n || ctx?.resetScene) {
    scene = initScene(svg, n);
  }

  scene.chromeLayer.innerHTML = '';
  scene.overlayLayer.innerHTML = '';
  scene.stackLayer.innerHTML = '';

  const maxVal = Math.max(...state.values, 1);
  const minVal = Math.min(...state.values, 0);
  const span = Math.max(maxVal - minVal, 1);

  const marginX = 32;
  const chartW = 640 - marginX * 2;
  const baseLineY = 200;
  const maxBarH = 140;
  const gap = 8;
  const barW = Math.min(54, (chartW - gap * (n - 1)) / n);
  const totalW = n * barW + (n - 1) * gap;
  const startX = (640 - totalW) / 2;

  const fixedSet = new Set(state.fixed);
  const prevFixed = new Set(ctx?.prevState?.fixed ?? []);
  const swappedSet = new Set(state.swapped ?? []);
  const isForward = ctx?.direction === 'forward';
  const durationMs = ctx?.durationMs ?? 420;
  const reducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getBarHeight = (val: number) => {
    const norm = (val - minVal) / span;
    return Math.max(22, Math.round(22 + norm * (maxBarH - 22)));
  };

  // Draw active subarray bracket [lo..hi]
  if (state.lo !== undefined && state.hi !== undefined && state.lo <= state.hi) {
    const bx1 = startX + state.lo * (barW + gap) - 4;
    const bx2 = startX + state.hi * (barW + gap) + barW + 4;
    scene.chromeLayer.appendChild(
      el('rect', {
        x: bx1,
        y: 26,
        width: bx2 - bx1,
        height: 182,
        rx: 8,
        fill: 'none',
        stroke: 'var(--primary)',
        'stroke-width': 1.5,
        'stroke-dasharray': '5,4',
      })
    );
    scene.chromeLayer.appendChild(
      el(
        'text',
        {
          x: (bx1 + bx2) / 2,
          y: 18,
          'text-anchor': 'middle',
          fill: 'var(--primary)',
          'font-size': 11,
          'font-weight': 700,
        },
        `Đoạn đang xét [${state.lo}..${state.hi}]`
      )
    );
  }

  // Horizontal dashed reference line at pivot height
  if (state.pivotIndex !== undefined && state.lo !== undefined && state.hi !== undefined && state.lo <= state.hi) {
    const pivotVal = state.values[state.pivotIndex];
    const pivotY = baseLineY - getBarHeight(pivotVal);
    const lx1 = startX + state.lo * (barW + gap) - 6;
    const lx2 = startX + state.hi * (barW + gap) + barW + 6;
    scene.chromeLayer.appendChild(
      el('line', {
        x1: lx1,
        y1: pivotY,
        x2: lx2,
        y2: pivotY,
        stroke: 'var(--viz-pivot)',
        'stroke-width': 1.5,
        'stroke-dasharray': '4,3',
        opacity: '0.8',
      })
    );
    scene.chromeLayer.appendChild(
      el(
        'text',
        {
          x: lx2 + 4,
          y: pivotY + 4,
          fill: 'var(--viz-pivot)',
          'font-size': 10,
          'font-weight': 700,
        },
        `v=${pivotVal}`
      )
    );
  }

  // Draw dashed swap arc when swapping
  if (state.swapped && ctx?.direction !== 'backward') {
    const [idxA, idxB] = state.swapped;
    const ax = startX + idxA * (barW + gap) + barW / 2;
    const bx = startX + idxB * (barW + gap) + barW / 2;
    const ay = baseLineY - getBarHeight(state.values[idxA]) - 18;
    const by = baseLineY - getBarHeight(state.values[idxB]) - 18;
    const midX = (ax + bx) / 2;
    const archY = Math.max(22, Math.min(ay, by) - 24);

    scene.overlayLayer.appendChild(
      el('path', {
        d: `M ${ax} ${ay} Q ${midX} ${archY} ${bx} ${by}`,
        fill: 'none',
        stroke: 'var(--viz-swap)',
        'stroke-width': 2,
        'stroke-dasharray': '4,3',
        class: 'anim-swap-arc',
      })
    );
  }

  // Upsert persistent keyed bars + static index labels
  state.values.forEach((val, idx) => {
    const x = startX + idx * (barW + gap);
    const h = getBarHeight(val);
    const y = baseLineY - h;
    const keyId = state.ids?.[idx] ?? idx;

    let fill = 'var(--viz-default-fill)';
    let stroke = 'var(--viz-default)';
    let strokeW = 1.5;

    if (fixedSet.has(idx)) {
      fill = 'var(--viz-done-fill)';
      stroke = 'var(--viz-done)';
      strokeW = 2;
    }
    if (state.pivotIndex === idx) {
      fill = 'var(--viz-pivot-fill)';
      stroke = 'var(--viz-pivot)';
      strokeW = 2.5;
    }
    if (state.i === idx || state.j === idx) {
      fill = 'var(--viz-compare-fill)';
      stroke = 'var(--viz-compare)';
      strokeW = 2.5;
    }
    if (swappedSet.has(idx)) {
      fill = 'var(--viz-swap-fill)';
      stroke = 'var(--viz-swap)';
      strokeW = 2.5;
    }

    let entry = scene!.bars.get(keyId);
    if (!entry) {
      const g = el('g', { 'data-id': keyId });
      const rect = el('rect', {
        x: 0,
        y,
        width: barW,
        height: h,
        rx: 5,
        fill,
        stroke,
        'stroke-width': strokeW,
        class: 'svg-node-box',
      });
      const valText = el(
        'text',
        {
          x: barW / 2,
          y: y - 6,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 12,
          'font-weight': 700,
        },
        String(val)
      );
      g.appendChild(rect);
      g.appendChild(valText);
      g.style.transform = `translate(${x}px, 0px)`;
      scene!.barsLayer.appendChild(g);
      entry = { g, rect, valText, x };
      scene!.bars.set(keyId, entry);
    } else {
      const prevX = entry.x;
      entry.rect.setAttribute('y', String(y));
      entry.rect.setAttribute('width', String(barW));
      entry.rect.setAttribute('height', String(h));
      entry.rect.setAttribute('fill', fill);
      entry.rect.setAttribute('stroke', stroke);
      entry.rect.setAttribute('stroke-width', String(strokeW));
      entry.valText.setAttribute('x', String(barW / 2));
      entry.valText.setAttribute('y', String(y - 6));
      entry.valText.textContent = String(val);

      if (prevX !== x && ctx?.direction !== 'jump' && !reducedMotion && typeof entry.g.animate === 'function') {
        if (typeof entry.g.getAnimations === 'function') {
          entry.g.getAnimations().forEach((a) => a.cancel());
        }
        const goingRight = x > prevX;
        const arcLift = goingRight ? -20 : 14;
        const midX = (prevX + x) / 2;
        entry.g.style.transform = `translate(${x}px, 0px)`;
        entry.g.animate(
          [
            { transform: `translate(${prevX}px, 0px)` },
            { transform: `translate(${midX}px, ${arcLift}px)` },
            { transform: `translate(${x}px, 0px)` },
          ],
          {
            duration: durationMs,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'none',
          }
        );
      } else {
        entry.g.style.transform = `translate(${x}px, 0px)`;
      }

      if (isForward && fixedSet.has(idx) && !prevFixed.has(idx) && prevX === x) {
        entry.rect.classList.remove('anim-bar-lock');
        void entry.rect.getBoundingClientRect();
        entry.rect.classList.add('anim-bar-lock');
      } else if (prevX !== x) {
        entry.rect.classList.remove('anim-bar-lock');
      }

      entry.x = x;
    }

    // Index label below baseline
    scene!.chromeLayer.appendChild(
      el(
        'text',
        {
          x: x + barW / 2,
          y: baseLineY + 17,
          'text-anchor': 'middle',
          fill: 'var(--text-subtle)',
          'font-size': 11,
        },
        String(idx)
      )
    );
  });

  // Position gliding pointer tags (chốt, i, j) stacked cleanly when sharing the same index
  const ptrSlots = new Map<number, number>();
  const placePtr = (key: string, idx: number | undefined, label: string, color: string) => {
    if (idx === undefined || idx < 0 || idx >= n) {
      positionPointerTag(scene!, key, 320, baseLineY + 34, label, color, false);
      return;
    }
    const stackCount = ptrSlots.get(idx) ?? 0;
    ptrSlots.set(idx, stackCount + 1);
    const px = startX + idx * (barW + gap) + barW / 2;
    const py = baseLineY + 33 + stackCount * 13;
    positionPointerTag(scene!, key, px, py, label, color, true);
  };

  placePtr('pivot', state.pivotIndex, 'chốt', 'var(--viz-pivot)');
  placePtr('i', state.i, 'i', 'var(--viz-compare)');
  placePtr('j', state.j, 'j', 'var(--viz-swap)');

  // Floating comparison callout badge
  if (state.compareBadge && state.compareBadge.index >= 0 && state.compareBadge.index < n) {
    const bIdx = state.compareBadge.index;
    const bx = Math.max(48, Math.min(592, startX + bIdx * (barW + gap) + barW / 2));
    const by = Math.max(30, baseLineY - getBarHeight(state.values[bIdx]) - 42);
    const pillW = Math.max(66, state.compareBadge.text.length * 7 + 16);

    const tone = state.compareBadge.tone;
    const bgFill =
      tone === 'pass' || tone === 'done'
        ? 'var(--viz-done-fill)'
        : tone === 'swap'
          ? 'var(--viz-swap-fill)'
          : 'var(--viz-compare-fill)';
    const bgStroke =
      tone === 'pass' || tone === 'done'
        ? 'var(--viz-done)'
        : tone === 'swap'
          ? 'var(--viz-swap)'
          : 'var(--viz-compare)';

    const badgeG = el('g', { class: 'anim-badge-pop' });
    badgeG.appendChild(
      el('rect', {
        x: bx - pillW / 2,
        y: by,
        width: pillW,
        height: 20,
        rx: 10,
        fill: bgFill,
        stroke: bgStroke,
        'stroke-width': 1.5,
      })
    );
    badgeG.appendChild(
      el(
        'text',
        {
          x: bx,
          y: by + 13.5,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 10.5,
          'font-weight': 700,
          'font-family': 'var(--font-mono)',
        },
        state.compareBadge.text
      )
    );
    scene.overlayLayer.appendChild(badgeG);
  }

  // Bottom strip: Recursion call stack frames
  scene.stackLayer.appendChild(
    el('rect', {
      x: 16,
      y: 266,
      width: 608,
      height: 32,
      rx: 7,
      fill: 'var(--surface-alt)',
      stroke: 'var(--border-strong)',
    })
  );
  scene.stackLayer.appendChild(
    el(
      'text',
      {
        x: 26,
        y: 286,
        fill: 'var(--primary)',
        'font-size': 11,
        'font-weight': 700,
      },
      'Call Stack:'
    )
  );

  const frames = state.callStack ?? [];
  if (frames.length === 0) {
    scene.stackLayer.appendChild(
      el(
        'text',
        {
          x: 98,
          y: 286,
          fill: 'var(--text-subtle)',
          'font-size': 11,
          'font-family': 'var(--font-mono)',
        },
        '(rỗng)'
      )
    );
  } else {
    let fx = 96;
    const visibleFrames = frames.slice(-5);
    if (frames.length > 5) {
      scene.stackLayer.appendChild(
        el('text', { x: fx, y: 286, fill: 'var(--text-subtle)', 'font-size': 11 }, '…')
      );
      fx += 16;
    }
    visibleFrames.forEach((f, idx) => {
      const label = `sort(${f.lo},${f.hi})`;
      const pw = Math.max(66, label.length * 6.8 + 12);
      if (fx + pw > 616) return;
      const isTop = idx === visibleFrames.length - 1;
      scene!.stackLayer.appendChild(
        el('rect', {
          x: fx,
          y: 271,
          width: pw,
          height: 22,
          rx: 5,
          fill: isTop ? 'var(--viz-active-fill)' : 'var(--surface)',
          stroke: isTop ? 'var(--viz-active)' : 'var(--border-strong)',
          'stroke-width': isTop ? 1.8 : 1.2,
        })
      );
      scene!.stackLayer.appendChild(
        el(
          'text',
          {
            x: fx + pw / 2,
            y: 285.5,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 10.5,
            'font-weight': 700,
            'font-family': 'var(--font-mono)',
          },
          label
        )
      );
      fx += pw + 6;
    });
  }
}
