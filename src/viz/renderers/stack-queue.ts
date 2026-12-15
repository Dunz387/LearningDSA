import { RenderContext, StackQueueNode, StackQueueState } from '../types';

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

interface KeyedItem {
  g: SVGGElement;
  rect: SVGRectElement;
  subRect?: SVGRectElement;
  text: SVGTextElement;
  x: number;
  y: number;
}

interface StackQueueScene {
  viewKey: string;
  chromeLayer: SVGGElement;
  arrowsLayer: SVGGElement;
  itemsLayer: SVGGElement;
  pointersLayer: SVGGElement;
  effectsLayer: SVGGElement;
  items: Map<string, KeyedItem>;
  pointers: Map<string, SVGGElement>;
}

const SCENES = new WeakMap<SVGSVGElement, StackQueueScene>();

function initScene(svg: SVGSVGElement, viewKey: string): StackQueueScene {
  svg.innerHTML = '';
  const chromeLayer = el('g');
  const arrowsLayer = el('g');
  const itemsLayer = el('g');
  const pointersLayer = el('g');
  const effectsLayer = el('g');
  svg.appendChild(chromeLayer);
  svg.appendChild(arrowsLayer);
  svg.appendChild(itemsLayer);
  svg.appendChild(pointersLayer);
  svg.appendChild(effectsLayer);

  const scene: StackQueueScene = {
    viewKey,
    chromeLayer,
    arrowsLayer,
    itemsLayer,
    pointersLayer,
    effectsLayer,
    items: new Map(),
    pointers: new Map(),
  };
  SCENES.set(svg, scene);
  return scene;
}

function positionKeyedPointer(
  scene: StackQueueScene,
  key: string,
  x: number,
  y: number,
  label: string,
  color: string,
  visible: boolean,
  anchor: 'start' | 'middle' | 'end' = 'middle'
): void {
  let ptr = scene.pointers.get(key);
  if (!ptr) {
    ptr = el('g', { class: 'svg-glide' });
    const bg = el('rect', {
      x: anchor === 'middle' ? -28 : anchor === 'end' ? -56 : 0,
      y: -11,
      width: 56,
      height: 18,
      rx: 5,
      fill: 'var(--surface)',
      stroke: color,
      'stroke-width': 1.5,
    });
    const txt = el(
      'text',
      {
        x: anchor === 'middle' ? 0 : anchor === 'end' ? -28 : 28,
        y: 2,
        'text-anchor': 'middle',
        fill: color,
        'font-size': 10.5,
        'font-weight': 700,
        'font-family': 'var(--font-mono)',
      },
      label
    );
    ptr.appendChild(bg);
    ptr.appendChild(txt);
    ptr.style.transform = `translate(${x}px, ${y}px)`;
    ptr.style.opacity = visible ? '1' : '0';
    scene.pointersLayer.appendChild(ptr);
    scene.pointers.set(key, ptr);
    return;
  }

  const txt = ptr.querySelector('text');
  if (txt) txt.textContent = label;
  ptr.style.transform = `translate(${x}px, ${y}px)`;
  ptr.style.opacity = visible ? '1' : '0';
}

function upsertBoxItem(
  scene: StackQueueScene,
  node: StackQueueNode,
  targetX: number,
  targetY: number,
  spawnX: number,
  spawnY: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
  strokeWidth: number
): void {
  let entry = scene.items.get(node.id);
  if (!entry) {
    const g = el('g', { class: 'svg-glide', 'data-id': node.id });
    const rect = el('rect', {
      x: 0,
      y: 0,
      width: w,
      height: h,
      rx: 6,
      fill,
      stroke,
      'stroke-width': strokeWidth,
      class: 'svg-node-box',
    });
    const text = el(
      'text',
      {
        x: w / 2,
        y: Math.round(h / 2) + 5,
        'text-anchor': 'middle',
        fill: 'var(--text)',
        'font-size': 13,
        'font-weight': 700,
      },
      node.value
    );
    g.appendChild(rect);
    g.appendChild(text);
    g.style.transform = `translate(${spawnX}px, ${spawnY}px)`;
    g.style.opacity = spawnX === targetX && spawnY === targetY ? '1' : '0.15';
    scene.itemsLayer.appendChild(g);
    void g.getBoundingClientRect();
    g.style.transform = `translate(${targetX}px, ${targetY}px)`;
    g.style.opacity = '1';

    entry = { g, rect, text, x: targetX, y: targetY };
    scene.items.set(node.id, entry);
    return;
  }

  entry.rect.setAttribute('width', String(w));
  entry.rect.setAttribute('height', String(h));
  entry.rect.setAttribute('fill', fill);
  entry.rect.setAttribute('stroke', stroke);
  entry.rect.setAttribute('stroke-width', String(strokeWidth));
  entry.text.setAttribute('x', String(w / 2));
  entry.text.setAttribute('y', String(Math.round(h / 2) + 5));
  entry.text.textContent = node.value;
  entry.g.style.transform = `translate(${targetX}px, ${targetY}px)`;
  entry.g.style.opacity = '1';
  entry.x = targetX;
  entry.y = targetY;
}

function upsertLinkedNode(
  scene: StackQueueScene,
  node: StackQueueNode,
  targetX: number,
  targetY: number,
  spawnX: number,
  spawnY: number,
  fill: string,
  stroke: string,
  strokeWidth: number
): void {
  const w = 72;
  const h = 38;
  let entry = scene.items.get(node.id);
  if (!entry) {
    const g = el('g', { class: 'svg-glide', 'data-id': node.id });
    const rect = el('rect', {
      x: 0,
      y: 0,
      width: w,
      height: h,
      rx: 6,
      fill,
      stroke,
      'stroke-width': strokeWidth,
      class: 'svg-node-box',
    });
    const divider = el('line', {
      x1: 44,
      y1: 0,
      x2: 44,
      y2: h,
      stroke,
      'stroke-width': 1.5,
    });
    const text = el(
      'text',
      {
        x: 22,
        y: 24,
        'text-anchor': 'middle',
        fill: 'var(--text)',
        'font-size': 12.5,
        'font-weight': 700,
      },
      node.value
    );
    const nextTxt = el(
      'text',
      {
        x: 58,
        y: 23,
        'text-anchor': 'middle',
        fill: 'var(--text-subtle)',
        'font-size': 10,
        'font-family': 'var(--font-mono)',
      },
      'next'
    );
    g.appendChild(rect);
    g.appendChild(divider);
    g.appendChild(text);
    g.appendChild(nextTxt);
    g.style.transform = `translate(${spawnX}px, ${spawnY}px)`;
    g.style.opacity = spawnX === targetX && spawnY === targetY ? '1' : '0.1';
    scene.itemsLayer.appendChild(g);
    void g.getBoundingClientRect();
    g.style.transform = `translate(${targetX}px, ${targetY}px)`;
    g.style.opacity = '1';

    entry = { g, rect, text, x: targetX, y: targetY };
    scene.items.set(node.id, entry);
    return;
  }

  entry.rect.setAttribute('fill', fill);
  entry.rect.setAttribute('stroke', stroke);
  entry.rect.setAttribute('stroke-width', String(strokeWidth));
  entry.text.textContent = node.value;
  entry.g.style.transform = `translate(${targetX}px, ${targetY}px)`;
  entry.g.style.opacity = '1';
  entry.x = targetX;
  entry.y = targetY;
}

function pruneMissingItems(scene: StackQueueScene, activeIds: Set<string>): void {
  for (const [id, entry] of scene.items.entries()) {
    if (!activeIds.has(id)) {
      entry.g.remove();
      scene.items.delete(id);
    }
  }
}

function drawArrow(
  parent: SVGGElement,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  animateDraw: boolean
): void {
  const len = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1)));
  const line = el('line', {
    x1,
    y1,
    x2,
    y2,
    stroke: color,
    'stroke-width': 2,
    class: animateDraw ? 'anim-edge-draw' : '',
  });
  if (animateDraw) line.style.setProperty('--edge-len', String(len));
  parent.appendChild(line);

  // Small arrowhead pointing right
  parent.appendChild(
    el('polygon', {
      points: `${x2 - 6},${y2 - 4} ${x2},${y2} ${x2 - 6},${y2 + 4}`,
      fill: color,
    })
  );
}

function renderVisualMode(
  svg: SVGSVGElement,
  state: StackQueueState,
  ctx?: RenderContext<StackQueueState>
): void {
  svg.setAttribute('viewBox', '0 0 640 280');
  const viewKey = `visual:${state.mode}`;
  let scene = SCENES.get(svg);
  if (!scene || scene.viewKey !== viewKey || ctx?.resetScene) {
    scene = initScene(svg, viewKey);
  }

  scene.chromeLayer.innerHTML = '';
  scene.arrowsLayer.innerHTML = '';
  scene.effectsLayer.innerHTML = '';

  const showStack = state.mode === 'stack' || state.mode === 'both';
  const showQueue = state.mode === 'queue' || state.mode === 'both';
  const isForward = ctx?.direction === 'forward';
  const activeIds = new Set<string>();

  if (showStack) {
    const cx = showQueue ? 160 : 320;
    const boxW = 140;
    const boxX = cx - boxW / 2;
    const baseY = 232;
    const slotH = 34;

    const chromeStack = el('g');
    if (state.activeOp === 'error' && state.activeSide === 'stack') {
      chromeStack.setAttribute('class', 'anim-error-shake');
    }

    chromeStack.appendChild(
      el(
        'text',
        {
          x: cx,
          y: 22,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 14,
          'font-weight': 700,
        },
        'Ngăn xếp — Stack (LIFO)'
      )
    );

    chromeStack.appendChild(
      el('path', {
        d: `M ${boxX - 6} 44 L ${boxX - 6} ${baseY + 4} L ${boxX + boxW + 6} ${baseY + 4} L ${boxX + boxW + 6} 44`,
        fill: 'none',
        stroke: state.activeOp === 'error' && state.activeSide === 'stack' ? 'var(--danger)' : 'var(--border-strong)',
        'stroke-width': 3,
        'stroke-linecap': 'round',
      })
    );

    chromeStack.appendChild(
      el(
        'text',
        {
          x: cx,
          y: baseY + 24,
          'text-anchor': 'middle',
          fill: 'var(--text-subtle)',
          'font-size': 12,
        },
        `size = ${state.stackNodes.length}`
      )
    );

    if (state.stackNodes.length === 0) {
      chromeStack.appendChild(
        el(
          'text',
          {
            x: cx,
            y: 145,
            'text-anchor': 'middle',
            fill: 'var(--text-subtle)',
            'font-size': 12,
          },
          '(rỗng)'
        )
      );
    }

    scene.chromeLayer.appendChild(chromeStack);

    const visibleItems = state.stackNodes.slice(-5);
    visibleItems.forEach((node, idx) => {
      activeIds.add(node.id);
      const y = baseY - (idx + 1) * slotH + 2;
      const isTop = idx === visibleItems.length - 1;
      const highlight =
        isTop && state.activeSide !== 'queue' && (state.activeOp === 'push' || state.activeOp === 'pop');

      const fill = highlight
        ? 'var(--viz-active-fill)'
        : isTop
          ? 'var(--viz-compare-fill)'
          : 'var(--viz-default-fill)';
      const stroke = highlight
        ? 'var(--viz-active)'
        : isTop
          ? 'var(--viz-compare)'
          : 'var(--viz-default)';

      upsertBoxItem(
        scene!,
        node,
        boxX,
        y,
        boxX,
        isTop ? 26 : y,
        boxW,
        slotH - 5,
        fill,
        stroke,
        highlight || isTop ? 2 : 1.5
      );
    });

    const topIdx = visibleItems.length - 1;
    const topY = topIdx >= 0 ? baseY - (topIdx + 1) * slotH + 17 : baseY - 12;
    positionKeyedPointer(
      scene,
      'stack-first',
      boxX - 10,
      topY,
      'first →',
      'var(--primary)',
      visibleItems.length > 0,
      'end'
    );

    if (isForward && state.departed?.side === 'stack') {
      const ghostIdx = Math.min(visibleItems.length, 4);
      const ghostY = baseY - (ghostIdx + 1) * slotH + 2;
      const ghostG = el('g', { class: 'anim-stack-pop-out' });
      ghostG.appendChild(
        el('rect', {
          x: boxX,
          y: ghostY,
          width: boxW,
          height: slotH - 5,
          rx: 6,
          fill: 'var(--viz-swap-fill)',
          stroke: 'var(--viz-swap)',
          'stroke-width': 2,
        })
      );
      ghostG.appendChild(
        el(
          'text',
          {
            x: cx,
            y: ghostY + 19,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 13,
            'font-weight': 700,
          },
          `pop → ${state.departed.value}`
        )
      );
      scene.effectsLayer.appendChild(ghostG);
    }
  }

  if (showQueue) {
    const startX = showStack ? 330 : 120;
    const width = showStack ? 280 : 400;
    const pipeY = 112;
    const pipeH = 56;

    const chromeQueue = el('g');
    if (state.activeOp === 'error' && state.activeSide === 'queue') {
      chromeQueue.setAttribute('class', 'anim-error-shake');
    }

    chromeQueue.appendChild(
      el(
        'text',
        {
          x: startX + width / 2,
          y: 22,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 14,
          'font-weight': 700,
        },
        'Hàng đợi — Queue (FIFO)'
      )
    );

    const wallColor =
      state.activeOp === 'error' && state.activeSide === 'queue' ? 'var(--danger)' : 'var(--border-strong)';

    chromeQueue.appendChild(
      el('line', { x1: startX, y1: pipeY, x2: startX + width, y2: pipeY, stroke: wallColor, 'stroke-width': 3 })
    );
    chromeQueue.appendChild(
      el('line', {
        x1: startX,
        y1: pipeY + pipeH,
        x2: startX + width,
        y2: pipeY + pipeH,
        stroke: wallColor,
        'stroke-width': 3,
      })
    );

    chromeQueue.appendChild(
      el(
        'text',
        { x: startX, y: pipeY - 10, fill: 'var(--accent)', 'font-size': 11, 'font-weight': 700 },
        '← Ra (first / dequeue)'
      )
    );
    chromeQueue.appendChild(
      el(
        'text',
        {
          x: startX + width,
          y: pipeY - 10,
          'text-anchor': 'end',
          fill: 'var(--primary)',
          'font-size': 11,
          'font-weight': 700,
        },
        'Vào (last / enqueue) ←'
      )
    );

    chromeQueue.appendChild(
      el(
        'text',
        {
          x: startX + width / 2,
          y: 256,
          'text-anchor': 'middle',
          fill: 'var(--text-subtle)',
          'font-size': 12,
        },
        `size = ${state.queueNodes.length}`
      )
    );

    if (state.queueNodes.length === 0) {
      chromeQueue.appendChild(
        el(
          'text',
          {
            x: startX + width / 2,
            y: pipeY + 33,
            'text-anchor': 'middle',
            fill: 'var(--text-subtle)',
            'font-size': 12,
          },
          '(rỗng)'
        )
      );
    }

    scene.chromeLayer.appendChild(chromeQueue);

    const visibleQueue = state.queueNodes.slice(0, 5);
    const cellW = Math.min(58, (width - 20) / Math.max(visibleQueue.length, 1) - 6);
    visibleQueue.forEach((node, idx) => {
      activeIds.add(node.id);
      const x = startX + 10 + idx * (cellW + 6);
      const y = pipeY + 8;
      const isFirst = idx === 0;
      const isLast = idx === visibleQueue.length - 1;
      const highlight =
        state.activeSide !== 'stack' &&
        ((state.activeOp === 'enqueue' && isLast) || (state.activeOp === 'dequeue' && isFirst));

      const fill = highlight
        ? 'var(--viz-active-fill)'
        : isFirst
          ? 'var(--viz-done-fill)'
          : 'var(--viz-default-fill)';
      const stroke = highlight
        ? 'var(--viz-active)'
        : isFirst
          ? 'var(--viz-done)'
          : 'var(--viz-default)';

      upsertBoxItem(
        scene!,
        node,
        x,
        y,
        isLast ? startX + width + 18 : x,
        y,
        cellW,
        pipeH - 16,
        fill,
        stroke,
        highlight || isFirst ? 2 : 1.5
      );
    });

    const firstX = startX + 10 + cellW / 2;
    const lastX = startX + 10 + Math.max(0, visibleQueue.length - 1) * (cellW + 6) + cellW / 2;
    positionKeyedPointer(
      scene,
      'queue-first',
      firstX,
      pipeY + pipeH + 18,
      'first',
      'var(--viz-done)',
      visibleQueue.length > 0,
      'middle'
    );
    positionKeyedPointer(
      scene,
      'queue-last',
      lastX,
      pipeY + pipeH + (visibleQueue.length === 1 ? 38 : 18),
      'last',
      'var(--primary)',
      visibleQueue.length > 0,
      'middle'
    );

    if (isForward && state.departed?.side === 'queue') {
      const ghostG = el('g', { class: 'anim-queue-deq-out' });
      ghostG.appendChild(
        el('rect', {
          x: startX + 10,
          y: pipeY + 8,
          width: cellW,
          height: pipeH - 16,
          rx: 6,
          fill: 'var(--viz-swap-fill)',
          stroke: 'var(--viz-swap)',
          'stroke-width': 2,
        })
      );
      ghostG.appendChild(
        el(
          'text',
          {
            x: startX + 10 + cellW / 2,
            y: pipeY + 33,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 12.5,
            'font-weight': 700,
          },
          state.departed.value
        )
      );
      scene.effectsLayer.appendChild(ghostG);
    }
  }

  pruneMissingItems(scene, activeIds);

  if (state.lastOutput !== null) {
    scene.effectsLayer.appendChild(
      el(
        'text',
        {
          x: 320,
          y: 272,
          'text-anchor': 'middle',
          fill: 'var(--accent)',
          'font-size': 12,
          'font-weight': 700,
        },
        `Giá trị vừa lấy ra: ${state.lastOutput}`
      )
    );
  }
}

function renderLinkedMode(
  svg: SVGSVGElement,
  state: StackQueueState,
  ctx?: RenderContext<StackQueueState>
): void {
  svg.setAttribute('viewBox', '0 0 640 280');
  const viewKey = `linked:${state.mode}`;
  let scene = SCENES.get(svg);
  if (!scene || scene.viewKey !== viewKey || ctx?.resetScene) {
    scene = initScene(svg, viewKey);
  }

  scene.chromeLayer.innerHTML = '';
  scene.arrowsLayer.innerHTML = '';
  scene.effectsLayer.innerHTML = '';

  const showStack = state.mode === 'stack' || state.mode === 'both';
  const showQueue = state.mode === 'queue' || state.mode === 'both';
  const isForward = ctx?.direction === 'forward';
  const activeIds = new Set<string>();

  const nodeW = 72;
  const nodeGap = 28;
  const stepX = nodeW + nodeGap;

  if (showStack) {
    const rowY = showQueue ? 56 : 112;
    scene.chromeLayer.appendChild(
      el(
        'text',
        { x: 24, y: rowY - 26, fill: 'var(--text)', 'font-size': 13, 'font-weight': 700 },
        'Linked-list Stack (đỉnh first bên trái):'
      )
    );

    // Top of stack sits at first (leftmost), so reverse slice
    const topFirstNodes = [...state.stackNodes].reverse().slice(0, 5);
    const startX = 30;

    if (topFirstNodes.length === 0) {
      scene.chromeLayer.appendChild(
        el(
          'text',
          { x: startX, y: rowY + 24, fill: 'var(--text-subtle)', 'font-size': 12, 'font-family': 'var(--font-mono)' },
          'first → null (rỗng)'
        )
      );
      positionKeyedPointer(scene, 'ln-s-first', startX + 20, rowY + 52, 'first', 'var(--primary)', false);
      positionKeyedPointer(scene, 'ln-s-oldfirst', startX + 20, rowY + 52, 'oldfirst', 'var(--viz-compare)', false);
    } else {
      topFirstNodes.forEach((node, idx) => {
        activeIds.add(node.id);
        const x = startX + idx * stepX;
        const isFirst = idx === 0;
        const isOldFirst = state.oldPointerId === node.id;

        const fill = isFirst
          ? 'var(--viz-active-fill)'
          : isOldFirst
            ? 'var(--viz-compare-fill)'
            : 'var(--surface)';
        const stroke = isFirst
          ? 'var(--viz-active)'
          : isOldFirst
            ? 'var(--viz-compare)'
            : 'var(--border-strong)';

        upsertLinkedNode(
          scene!,
          node,
          x,
          rowY,
          isFirst ? x : x - 24,
          isFirst ? rowY - 28 : rowY,
          fill,
          stroke,
          isFirst || isOldFirst ? 2 : 1.5
        );

        if (idx < topFirstNodes.length - 1) {
          drawArrow(
            scene!.arrowsLayer,
            x + nodeW,
            rowY + 19,
            x + stepX,
            rowY + 19,
            isFirst && state.linkPhase === 'link-new' ? 'var(--primary)' : 'var(--text-muted)',
            Boolean(isForward && isFirst && state.linkPhase === 'link-new')
          );
        } else {
          drawArrow(scene!.arrowsLayer, x + nodeW, rowY + 19, x + nodeW + 24, rowY + 19, 'var(--text-muted)', false);
          scene!.chromeLayer.appendChild(
            el(
              'text',
              {
                x: x + nodeW + 28,
                y: rowY + 23,
                fill: 'var(--text-subtle)',
                'font-size': 11.5,
                'font-family': 'var(--font-mono)',
              },
              'null'
            )
          );
        }
      });

      const firstNodeX = startX + 36;
      positionKeyedPointer(scene, 'ln-s-first', firstNodeX, rowY + 52, 'first', 'var(--primary)', true);

      const oldIdx = topFirstNodes.findIndex((n) => n.id === state.oldPointerId);
      positionKeyedPointer(
        scene,
        'ln-s-oldfirst',
        oldIdx >= 0 ? startX + oldIdx * stepX + 36 : firstNodeX,
        rowY + (oldIdx === 0 ? 73 : 52),
        'oldfirst',
        'var(--viz-compare)',
        oldIdx >= 0 && state.activeSide === 'stack'
      );
    }

    if (isForward && state.departed?.side === 'stack') {
      const ghostG = el('g', { class: 'anim-stack-pop-out' });
      ghostG.appendChild(
        el('rect', {
          x: startX,
          y: rowY,
          width: nodeW,
          height: 38,
          rx: 6,
          fill: 'var(--viz-swap-fill)',
          stroke: 'var(--viz-swap)',
          'stroke-width': 2,
        })
      );
      ghostG.appendChild(
        el(
          'text',
          { x: startX + 36, y: rowY + 23, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': 12, 'font-weight': 700 },
          `pop: ${state.departed.value}`
        )
      );
      scene.effectsLayer.appendChild(ghostG);
    }
  }

  if (showQueue) {
    const rowY = showStack ? 176 : 112;
    scene.chromeLayer.appendChild(
      el(
        'text',
        { x: 24, y: rowY - 26, fill: 'var(--text)', 'font-size': 13, 'font-weight': 700 },
        'Linked-list Queue (first bên trái → last bên phải):'
      )
    );

    const visibleQueue = state.queueNodes.slice(0, 5);
    const startX = 30;

    if (visibleQueue.length === 0) {
      scene.chromeLayer.appendChild(
        el(
          'text',
          { x: startX, y: rowY + 24, fill: 'var(--text-subtle)', 'font-size': 12, 'font-family': 'var(--font-mono)' },
          'first = null, last = null (rỗng)'
        )
      );
      positionKeyedPointer(scene, 'ln-q-first', startX + 20, rowY + 52, 'first', 'var(--viz-done)', false);
      positionKeyedPointer(scene, 'ln-q-last', startX + 20, rowY + 52, 'last', 'var(--primary)', false);
      positionKeyedPointer(scene, 'ln-q-oldlast', startX + 20, rowY + 52, 'oldlast', 'var(--viz-compare)', false);
    } else {
      visibleQueue.forEach((node, idx) => {
        activeIds.add(node.id);
        const x = startX + idx * stepX;
        const isFirst = idx === 0;
        const isLast = idx === visibleQueue.length - 1;
        const isOldLast = state.oldPointerId === node.id && state.activeSide === 'queue';

        const fill = isLast && state.activeOp === 'enqueue'
          ? 'var(--viz-active-fill)'
          : isFirst
            ? 'var(--viz-done-fill)'
            : isOldLast
              ? 'var(--viz-compare-fill)'
              : 'var(--surface)';
        const stroke = isLast && state.activeOp === 'enqueue'
          ? 'var(--viz-active)'
          : isFirst
            ? 'var(--viz-done)'
            : isOldLast
              ? 'var(--viz-compare)'
              : 'var(--border-strong)';

        upsertLinkedNode(
          scene!,
          node,
          x,
          rowY,
          isLast ? x + 36 : x,
          rowY,
          fill,
          stroke,
          isFirst || isLast || isOldLast ? 2 : 1.5
        );

        if (idx < visibleQueue.length - 1) {
          const linkingLast = idx === visibleQueue.length - 2 && state.linkPhase === 'link-new' && state.activeSide === 'queue';
          drawArrow(
            scene!.arrowsLayer,
            x + nodeW,
            rowY + 19,
            x + stepX,
            rowY + 19,
            linkingLast ? 'var(--primary)' : 'var(--text-muted)',
            Boolean(isForward && linkingLast)
          );
        } else {
          drawArrow(scene!.arrowsLayer, x + nodeW, rowY + 19, x + nodeW + 24, rowY + 19, 'var(--text-muted)', false);
          scene!.chromeLayer.appendChild(
            el(
              'text',
              {
                x: x + nodeW + 28,
                y: rowY + 23,
                fill: 'var(--text-subtle)',
                'font-size': 11.5,
                'font-family': 'var(--font-mono)',
              },
              'null'
            )
          );
        }
      });

      const firstX = startX + 36;
      const lastX = startX + (visibleQueue.length - 1) * stepX + 36;
      positionKeyedPointer(scene, 'ln-q-first', firstX, rowY + 52, 'first', 'var(--viz-done)', true);
      positionKeyedPointer(
        scene,
        'ln-q-last',
        lastX,
        rowY + (visibleQueue.length === 1 ? 73 : 52),
        'last',
        'var(--primary)',
        true
      );
      const oldIdx = visibleQueue.findIndex((n) => n.id === state.oldPointerId);
      positionKeyedPointer(
        scene,
        'ln-q-oldlast',
        oldIdx >= 0 ? startX + oldIdx * stepX + 36 : lastX,
        rowY + (oldIdx >= 0 ? (oldIdx === 0 && visibleQueue.length === 1 ? 94 : 73) : 73),
        'oldlast',
        'var(--viz-compare)',
        oldIdx >= 0 && state.activeSide === 'queue' && state.activeOp === 'enqueue'
      );
    }

    if (isForward && state.departed?.side === 'queue') {
      const ghostG = el('g', { class: 'anim-queue-deq-out' });
      ghostG.appendChild(
        el('rect', {
          x: startX,
          y: rowY,
          width: nodeW,
          height: 38,
          rx: 6,
          fill: 'var(--viz-swap-fill)',
          stroke: 'var(--viz-swap)',
          'stroke-width': 2,
        })
      );
      ghostG.appendChild(
        el(
          'text',
          { x: startX + 36, y: rowY + 23, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': 12, 'font-weight': 700 },
          state.departed.value
        )
      );
      scene.effectsLayer.appendChild(ghostG);
    }
  }

  pruneMissingItems(scene, activeIds);
}

export function renderStackQueueSvg(
  svg: SVGSVGElement,
  state: StackQueueState,
  ctx?: RenderContext<StackQueueState>
): void {
  if (ctx?.viewMode === 'linked') {
    renderLinkedMode(svg, state, ctx);
  } else {
    renderVisualMode(svg, state, ctx);
  }
}
