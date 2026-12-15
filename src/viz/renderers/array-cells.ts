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

interface CellEntry {
  g: SVGGElement;
  rect: SVGRectElement;
  valText: SVGTextElement;
  subRect?: SVGRectElement;
  subText?: SVGTextElement;
  x: number;
}

interface CellsScene {
  hasLinked: boolean;
  hasSecondary: boolean;
  chromeLayer: SVGGElement;
  cellsLayer: SVGGElement;
  pointersLayer: SVGGElement;
  overlayLayer: SVGGElement;
  linkedLayer: SVGGElement;
  cells: Map<number, CellEntry>;
  pointers: Map<string, SVGGElement>;
  linkedNodes: Map<string, SVGGElement>;
}

const SCENES = new WeakMap<SVGSVGElement, CellsScene>();

function initScene(svg: SVGSVGElement, hasLinked: boolean, hasSecondary: boolean): CellsScene {
  svg.innerHTML = '';
  const chromeLayer = el('g');
  const cellsLayer = el('g');
  const pointersLayer = el('g');
  const overlayLayer = el('g');
  const linkedLayer = el('g');
  svg.appendChild(chromeLayer);
  svg.appendChild(cellsLayer);
  svg.appendChild(pointersLayer);
  svg.appendChild(overlayLayer);
  svg.appendChild(linkedLayer);

  const scene: CellsScene = {
    hasLinked,
    hasSecondary,
    chromeLayer,
    cellsLayer,
    pointersLayer,
    overlayLayer,
    linkedLayer,
    cells: new Map(),
    pointers: new Map(),
    linkedNodes: new Map(),
  };
  SCENES.set(svg, scene);
  return scene;
}

function positionPointer(
  scene: CellsScene,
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
        'font-family': 'var(--font-mono)',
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

/** Persistent horizontal array-cell renderer (reusable for Linear Search, Array vs Linked List, Binary Search, BinarySearchST) */
export function renderArrayCellsSvg(
  svg: SVGSVGElement,
  state: ArrayVizState,
  ctx?: RenderContext<ArrayVizState>
): void {
  const hasLinked = Boolean(state.linkedView);
  const hasSecondary = Boolean(state.secondaryValues && state.secondaryValues.length > 0);
  svg.setAttribute('viewBox', hasLinked ? '0 0 640 270' : hasSecondary ? '0 0 640 220' : '0 0 640 190');

  const n = state.values.length;
  if (n === 0 && !hasLinked) {
    svg.innerHTML = '';
    return;
  }

  let scene = SCENES.get(svg);
  if (!scene || scene.hasLinked !== hasLinked || scene.hasSecondary !== hasSecondary || ctx?.resetScene) {
    scene = initScene(svg, hasLinked, hasSecondary);
  }

  scene.chromeLayer.innerHTML = '';
  scene.overlayLayer.innerHTML = '';

  const gap = 6;
  const cellW = Math.min(54, (580 - gap * Math.max(n - 1, 0)) / Math.max(n, 1));
  const cellH = 42;
  const totalW = n * cellW + Math.max(0, n - 1) * gap;
  const startX = (640 - totalW) / 2;
  const y = hasLinked ? 54 : 62;

  const fixedSet = new Set(state.fixed);
  const dimmedSet = new Set(state.dimmed ?? []);
  const swappedSet = new Set(state.swapped ?? []);
  const activeIds = new Set<number>();

  if (hasLinked) {
    scene.chromeLayer.appendChild(
      el(
        'text',
        { x: 24, y: 26, fill: 'var(--text)', 'font-size': 12.5, 'font-weight': 700 },
        'Mảng (Array — ô nhớ liền kề): chèn/xóa giữa phải dịch chuyển O(N)'
      )
    );
  } else if (hasSecondary) {
    scene.chromeLayer.appendChild(
      el(
        'text',
        { x: 24, y: 24, fill: 'var(--text)', 'font-size': 12, 'font-weight': 700 },
        'Bảng ký hiệu có thứ tự (keys[] song song với vals[])'
      )
    );
  }

  // Draw active bracket [lo..hi] if present
  if (state.lo !== undefined && state.hi !== undefined && state.lo <= state.hi && n > 0) {
    const bx1 = startX + state.lo * (cellW + gap) - 4;
    const bx2 = startX + state.hi * (cellW + gap) + cellW + 4;
    scene.chromeLayer.appendChild(
      el('rect', {
        x: bx1,
        y: y - 6,
        width: bx2 - bx1,
        height: cellH + (hasSecondary ? 48 : 12),
        rx: 8,
        fill: 'none',
        stroke: 'var(--primary)',
        'stroke-width': 1.5,
        'stroke-dasharray': '5,4',
      })
    );
  }

  state.values.forEach((val, idx) => {
    const x = startX + idx * (cellW + gap);
    const keyId = state.ids?.[idx] ?? idx;
    activeIds.add(keyId);

    let fill = 'var(--viz-default-fill)';
    let stroke = 'var(--viz-default)';
    let strokeW = 1.8;

    if (fixedSet.has(idx)) {
      fill = 'var(--viz-done-fill)';
      stroke = 'var(--viz-done)';
      strokeW = 2.2;
    }
    if (state.i === idx || state.j === idx || state.mid === idx) {
      fill = 'var(--viz-compare-fill)';
      stroke = 'var(--viz-compare)';
      strokeW = 2.4;
    }
    if (swappedSet.has(idx)) {
      fill = 'var(--viz-swap-fill)';
      stroke = 'var(--viz-swap)';
      strokeW = 2.4;
    }

    const isDimmed = dimmedSet.has(idx);
    const secVal = state.secondaryValues?.[idx];

    let entry = scene!.cells.get(keyId);
    if (!entry) {
      const g = el('g', { class: 'svg-glide', 'data-id': keyId });
      const rect = el('rect', {
        x: 0,
        y: 0,
        width: cellW,
        height: cellH,
        rx: 6,
        fill,
        stroke,
        'stroke-width': strokeW,
        class: 'svg-node-box',
      });
      const valText = el(
        'text',
        {
          x: cellW / 2,
          y: 26,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 13.5,
          'font-weight': 700,
        },
        String(val)
      );
      g.appendChild(rect);
      g.appendChild(valText);

      let subRect: SVGRectElement | undefined;
      let subText: SVGTextElement | undefined;
      if (hasSecondary) {
        subRect = el('rect', {
          x: 0,
          y: cellH + 4,
          width: cellW,
          height: 28,
          rx: 5,
          fill: 'var(--surface-alt)',
          stroke: 'var(--border-strong)',
          'stroke-width': 1.2,
        });
        subText = el(
          'text',
          {
            x: cellW / 2,
            y: cellH + 22,
            'text-anchor': 'middle',
            fill: 'var(--accent)',
            'font-size': 11.5,
            'font-weight': 700,
            'font-family': 'var(--font-mono)',
          },
          secVal ?? ''
        );
        g.appendChild(subRect);
        g.appendChild(subText);
      }

      const spawnY = ctx?.direction === 'forward' ? y - 24 : y;
      g.style.transform = `translate(${x}px, ${spawnY}px)`;
      g.style.opacity = ctx?.direction === 'forward' ? '0.15' : isDimmed ? '0.32' : '1';
      scene!.cellsLayer.appendChild(g);
      if (ctx?.direction === 'forward') void g.getBoundingClientRect();
      g.style.transform = `translate(${x}px, ${y}px)`;
      g.style.opacity = isDimmed ? '0.32' : '1';

      entry = { g, rect, valText, subRect, subText, x };
      scene!.cells.set(keyId, entry);
    } else {
      entry.rect.setAttribute('width', String(cellW));
      entry.rect.setAttribute('fill', fill);
      entry.rect.setAttribute('stroke', stroke);
      entry.rect.setAttribute('stroke-width', String(strokeW));
      entry.valText.setAttribute('x', String(cellW / 2));
      entry.valText.textContent = String(val);

      if (entry.subRect && entry.subText) {
        entry.subRect.setAttribute('width', String(cellW));
        entry.subText.setAttribute('x', String(cellW / 2));
        entry.subText.textContent = secVal ?? '';
      }

      entry.g.style.transform = `translate(${x}px, ${y}px)`;
      entry.g.style.opacity = isDimmed ? '0.32' : '1';
      entry.x = x;
    }

    scene!.chromeLayer.appendChild(
      el(
        'text',
        {
          x: x + cellW / 2,
          y: y + cellH + (hasSecondary ? 46 : 16),
          'text-anchor': 'middle',
          fill: 'var(--text-subtle)',
          'font-size': 10.5,
          'font-family': 'var(--font-mono)',
        },
        `[${idx}]`
      )
    );
  });

  for (const [id, entry] of scene.cells.entries()) {
    if (!activeIds.has(id)) {
      entry.g.remove();
      scene.cells.delete(id);
    }
  }

  // Gliding pointers (lo, mid, hi, i, j)
  const ptrBaseY = y + cellH + (hasSecondary ? 62 : 33);
  const ptrSlots = new Map<number, number>();
  const placePtr = (key: string, idx: number | undefined, label: string, color: string) => {
    if (idx === undefined || idx < 0 || idx >= n) {
      positionPointer(scene!, key, 320, ptrBaseY, label, color, false);
      return;
    }
    const stackCount = ptrSlots.get(idx) ?? 0;
    ptrSlots.set(idx, stackCount + 1);
    const px = startX + idx * (cellW + gap) + cellW / 2;
    positionPointer(scene!, key, px, ptrBaseY + stackCount * 13, label, color, true);
  };

  placePtr('lo', state.lo, 'lo', 'var(--primary)');
  placePtr('mid', state.mid, 'mid', 'var(--viz-compare)');
  placePtr('hi', state.hi, 'hi', 'var(--accent)');
  placePtr('i', state.i, 'i', 'var(--viz-compare)');
  placePtr('j', state.j, 'j', 'var(--viz-swap)');

  // Floating comparison callout badge
  if (state.compareBadge && state.compareBadge.index >= 0 && state.compareBadge.index < n) {
    const bIdx = state.compareBadge.index;
    const bx = Math.max(54, Math.min(586, startX + bIdx * (cellW + gap) + cellW / 2));
    const by = y - 28;
    const pillW = Math.max(70, state.compareBadge.text.length * 7 + 16);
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

  // Linked list parallel view (Lesson 0.3 Array vs Linked List)
  if (state.linkedView) {
    const lv = state.linkedView;
    const rowY = 186;
    scene.chromeLayer.appendChild(
      el(
        'text',
        { x: 24, y: rowY - 14, fill: 'var(--text)', 'font-size': 12.5, 'font-weight': 700 },
        lv.opLabel || 'Danh sách liên kết (Linked List): nối lại con trỏ next tại chỗ'
      )
    );

    const activeLinkedIds = new Set<string>();
    const nodeW = 68;
    const nodeGap = 24;
    const stepX = nodeW + nodeGap;
    const lx0 = 32;

    lv.items.slice(0, 6).forEach((item, idx) => {
      activeLinkedIds.add(item.id);
      const nx = lx0 + idx * stepX;
      const isHL = lv.highlightIdx === idx;
      const fill = isHL ? 'var(--viz-active-fill)' : 'var(--surface)';
      const stroke = isHL ? 'var(--viz-active)' : 'var(--border-strong)';

      let lNode = scene!.linkedNodes.get(item.id);
      if (!lNode) {
        lNode = el('g', { class: 'svg-glide', 'data-linked-id': item.id });
        lNode.appendChild(
          el('rect', {
            x: 0,
            y: 0,
            width: nodeW,
            height: 36,
            rx: 6,
            fill,
            stroke,
            'stroke-width': isHL ? 2.2 : 1.5,
            class: 'svg-node-box',
          })
        );
        lNode.appendChild(
          el('line', { x1: 42, y1: 0, x2: 42, y2: 36, stroke, 'stroke-width': 1.2 })
        );
        lNode.appendChild(
          el(
            'text',
            { x: 21, y: 22.5, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': 12.5, 'font-weight': 700 },
            item.value
          )
        );
        lNode.appendChild(
          el(
            'text',
            { x: 55, y: 22, 'text-anchor': 'middle', fill: 'var(--text-subtle)', 'font-size': 9.5, 'font-family': 'var(--font-mono)' },
            'next'
          )
        );

        lNode.style.transform = `translate(${nx}px, ${ctx?.direction === 'forward' ? rowY - 22 : rowY}px)`;
        lNode.style.opacity = ctx?.direction === 'forward' ? '0.15' : '1';
        scene!.linkedLayer.appendChild(lNode);
        if (ctx?.direction === 'forward') void lNode.getBoundingClientRect();
        lNode.style.transform = `translate(${nx}px, ${rowY}px)`;
        lNode.style.opacity = '1';
        scene!.linkedNodes.set(item.id, lNode);
      } else {
        const r = lNode.querySelector('rect');
        if (r) {
          r.setAttribute('fill', fill);
          r.setAttribute('stroke', stroke);
          r.setAttribute('stroke-width', isHL ? '2.2' : '1.5');
        }
        lNode.style.transform = `translate(${nx}px, ${rowY}px)`;
        lNode.style.opacity = '1';
      }

      if (idx < Math.min(lv.items.length, 6) - 1) {
        scene!.chromeLayer.appendChild(
          el('line', {
            x1: nx + nodeW,
            y1: rowY + 18,
            x2: nx + stepX,
            y2: rowY + 18,
            stroke: isHL ? 'var(--primary)' : 'var(--text-muted)',
            'stroke-width': 2,
          })
        );
        scene!.chromeLayer.appendChild(
          el('polygon', {
            points: `${nx + stepX - 6},${rowY + 14} ${nx + stepX},${rowY + 18} ${nx + stepX - 6},${rowY + 22}`,
            fill: isHL ? 'var(--primary)' : 'var(--text-muted)',
          })
        );
      }
    });

    for (const [lid, lg] of scene.linkedNodes.entries()) {
      if (!activeLinkedIds.has(lid)) {
        lg.remove();
        scene.linkedNodes.delete(lid);
      }
    }
  }
}
