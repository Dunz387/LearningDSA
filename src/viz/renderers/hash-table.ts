import { HashVizState, RenderContext } from '../types';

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

interface HashScene {
  mode: string;
  chromeLayer: SVGGElement;
  entriesLayer: SVGGElement;
  overlayLayer: SVGGElement;
  entries: Map<string, SVGGElement>;
}

const SCENES = new WeakMap<SVGSVGElement, HashScene>();

function initScene(svg: SVGSVGElement, mode: string): HashScene {
  svg.innerHTML = '';
  const chromeLayer = el('g');
  const entriesLayer = el('g');
  const overlayLayer = el('g');
  svg.appendChild(chromeLayer);
  svg.appendChild(entriesLayer);
  svg.appendChild(overlayLayer);

  const scene: HashScene = {
    mode,
    chromeLayer,
    entriesLayer,
    overlayLayer,
    entries: new Map(),
  };
  SCENES.set(svg, scene);
  return scene;
}

export function renderHashTableSvg(
  svg: SVGSVGElement,
  state: HashVizState,
  ctx?: RenderContext<HashVizState>
): void {
  svg.setAttribute('viewBox', '0 0 640 280');

  let scene = SCENES.get(svg);
  if (!scene || scene.mode !== state.mode || ctx?.resetScene) {
    scene = initScene(svg, state.mode);
  }

  scene.chromeLayer.innerHTML = '';
  scene.overlayLayer.innerHTML = '';

  const isForward = ctx?.direction === 'forward';
  const activeIds = new Set<string>();

  // Top hash calculation banner
  if (state.hashFormula) {
    const pillW = Math.min(580, Math.max(220, state.hashFormula.length * 7.2 + 24));
    const badgeG = el('g', { class: isForward ? 'anim-badge-pop' : '' });
    badgeG.appendChild(
      el('rect', {
        x: 320 - pillW / 2,
        y: 8,
        width: pillW,
        height: 24,
        rx: 12,
        fill: 'var(--primary-soft)',
        stroke: 'var(--primary)',
        'stroke-width': 1.5,
      })
    );
    badgeG.appendChild(
      el(
        'text',
        {
          x: 320,
          y: 23.5,
          'text-anchor': 'middle',
          fill: 'var(--primary)',
          'font-size': 11.5,
          'font-weight': 700,
          'font-family': 'var(--font-mono)',
        },
        state.hashFormula
      )
    );
    scene.overlayLayer.appendChild(badgeG);
  }

  if (state.mode === 'chaining' && state.buckets) {
    const m = state.buckets.length;
    const rowH = Math.min(36, Math.floor(215 / Math.max(m, 1)));
    const startY = 46;
    const bucketX = 28;
    const bucketW = 46;

    state.buckets.forEach((chain, bIdx) => {
      const y = startY + bIdx * rowH;
      const isAct = state.activeBucket === bIdx;
      const isCol = state.collisionAt === bIdx;

      scene!.chromeLayer.appendChild(
        el('rect', {
          x: bucketX,
          y,
          width: bucketW,
          height: rowH - 6,
          rx: 5,
          fill: isCol ? 'var(--viz-swap-fill)' : isAct ? 'var(--viz-active-fill)' : 'var(--surface-alt)',
          stroke: isCol ? 'var(--viz-swap)' : isAct ? 'var(--viz-active)' : 'var(--border-strong)',
          'stroke-width': isAct || isCol ? 2 : 1.3,
        })
      );
      scene!.chromeLayer.appendChild(
        el(
          'text',
          {
            x: bucketX + bucketW / 2,
            y: y + (rowH - 6) / 2 + 4,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 11.5,
            'font-weight': 700,
            'font-family': 'var(--font-mono)',
          },
          `[${bIdx}]`
        )
      );

      if (chain.length === 0) {
        scene!.chromeLayer.appendChild(
          el(
            'text',
            {
              x: bucketX + bucketW + 18,
              y: y + (rowH - 6) / 2 + 4,
              fill: 'var(--text-subtle)',
              'font-size': 11,
              'font-family': 'var(--font-mono)',
            },
            '→ null'
          )
        );
      }

      const nodeW = 92;
      const nodeGap = 20;
      chain.forEach((item, cIdx) => {
        activeIds.add(item.id);
        const nx = bucketX + bucketW + 18 + cIdx * (nodeW + nodeGap);
        const isFound = state.foundAt === bIdx && cIdx === chain.length - 1;

        scene!.chromeLayer.appendChild(
          el('line', {
            x1: nx - 16,
            y1: y + (rowH - 6) / 2,
            x2: nx,
            y2: y + (rowH - 6) / 2,
            stroke: isAct ? 'var(--primary)' : 'var(--text-muted)',
            'stroke-width': 1.8,
          })
        );

        let nodeG = scene!.entries.get(item.id);
        const fill = isFound
          ? 'var(--viz-done-fill)'
          : isAct && cIdx === 0
            ? 'var(--viz-active-fill)'
            : 'var(--surface)';
        const stroke = isFound
          ? 'var(--viz-done)'
          : isAct && cIdx === 0
            ? 'var(--viz-active)'
            : 'var(--border-strong)';

        if (!nodeG) {
          nodeG = el('g', { class: 'svg-glide', 'data-hash-id': item.id });
          nodeG.appendChild(
            el('rect', {
              x: 0,
              y: 0,
              width: nodeW,
              height: rowH - 6,
              rx: 6,
              fill,
              stroke,
              'stroke-width': 1.8,
              class: 'svg-node-box',
            })
          );
          nodeG.appendChild(
            el(
              'text',
              {
                x: nodeW / 2,
                y: (rowH - 6) / 2 + 4,
                'text-anchor': 'middle',
                fill: 'var(--text)',
                'font-size': 11.5,
                'font-weight': 700,
                'font-family': 'var(--font-mono)',
              },
              `${item.key}:${item.val}`
            )
          );
          nodeG.style.transform = `translate(${isForward ? nx - 20 : nx}px, ${y}px)`;
          nodeG.style.opacity = isForward ? '0.15' : '1';
          scene!.entriesLayer.appendChild(nodeG);
          if (isForward) void nodeG.getBoundingClientRect();
          nodeG.style.transform = `translate(${nx}px, ${y}px)`;
          nodeG.style.opacity = '1';
          scene!.entries.set(item.id, nodeG);
        } else {
          const r = nodeG.querySelector('rect');
          const t = nodeG.querySelector('text');
          if (r) {
            r.setAttribute('fill', fill);
            r.setAttribute('stroke', stroke);
          }
          if (t) t.textContent = `${item.key}:${item.val}`;
          nodeG.style.transform = `translate(${nx}px, ${y}px)`;
          nodeG.style.opacity = '1';
        }
      });
    });
  } else if (state.slots) {
    // Linear Probing horizontal array slots
    const m = state.slots.length;
    const gap = 6;
    const slotW = Math.min(54, (600 - gap * Math.max(m - 1, 0)) / Math.max(m, 1));
    const slotH = 58;
    const totalW = m * slotW + Math.max(0, m - 1) * gap;
    const startX = (640 - totalW) / 2;
    const y = 104;
    const trailSet = new Set(state.probeTrail ?? []);

    state.slots.forEach((entry, idx) => {
      const sx = startX + idx * (slotW + gap);
      const isCol = state.collisionAt === idx;
      const isFound = state.foundAt === idx;
      const onTrail = trailSet.has(idx);
      const isAct = state.activeBucket === idx;

      let fill = 'var(--surface-alt)';
      let stroke = 'var(--border-strong)';
      let strokeW = 1.5;

      if (onTrail) {
        fill = 'var(--viz-compare-fill)';
        stroke = 'var(--viz-compare)';
        strokeW = 2.2;
      }
      if (isAct) {
        fill = 'var(--viz-active-fill)';
        stroke = 'var(--viz-active)';
        strokeW = 2.5;
      }
      if (isCol) {
        fill = 'var(--viz-swap-fill)';
        stroke = 'var(--viz-swap)';
        strokeW = 2.5;
      }
      if (isFound) {
        fill = 'var(--viz-done-fill)';
        stroke = 'var(--viz-done)';
        strokeW = 2.5;
      }

      const slotRect = el('rect', {
        x: sx,
        y,
        width: slotW,
        height: slotH,
        rx: 6,
        fill,
        stroke,
        'stroke-width': strokeW,
        class: isCol && isForward ? 'anim-error-shake' : '',
      });
      scene!.chromeLayer.appendChild(slotRect);

      scene!.chromeLayer.appendChild(
        el(
          'text',
          {
            x: sx + slotW / 2,
            y: y + slotH + 16,
            'text-anchor': 'middle',
            fill: 'var(--text-subtle)',
            'font-size': 11,
            'font-family': 'var(--font-mono)',
          },
          `[${idx}]`
        )
      );

      if (entry) {
        activeIds.add(entry.id);
        let itemG = scene!.entries.get(entry.id);
        if (!itemG) {
          itemG = el('g', { class: 'svg-glide', 'data-hash-id': entry.id });
          itemG.appendChild(
            el(
              'text',
              {
                x: slotW / 2,
                y: 25,
                'text-anchor': 'middle',
                fill: 'var(--text)',
                'font-size': 12.5,
                'font-weight': 700,
                'font-family': 'var(--font-mono)',
              },
              entry.key
            )
          );
          itemG.appendChild(
            el(
              'text',
              {
                x: slotW / 2,
                y: 44,
                'text-anchor': 'middle',
                fill: 'var(--accent)',
                'font-size': 10.5,
                'font-weight': 600,
                'font-family': 'var(--font-mono)',
              },
              entry.val
            )
          );
          itemG.style.transform = `translate(${sx}px, ${isForward ? y - 24 : y}px)`;
          itemG.style.opacity = isForward ? '0.15' : '1';
          scene!.entriesLayer.appendChild(itemG);
          if (isForward) void itemG.getBoundingClientRect();
          itemG.style.transform = `translate(${sx}px, ${y}px)`;
          itemG.style.opacity = '1';
          scene!.entries.set(entry.id, itemG);
        } else {
          itemG.style.transform = `translate(${sx}px, ${y}px)`;
          itemG.style.opacity = '1';
        }
      }
    });

    // Draw probe trail hops above slots
    if (state.probeTrail && state.probeTrail.length >= 2) {
      for (let i = 0; i < state.probeTrail.length - 1; i++) {
        const aIdx = state.probeTrail[i];
        const bIdx = state.probeTrail[i + 1];
        const x1 = startX + aIdx * (slotW + gap) + slotW / 2;
        const x2 = startX + bIdx * (slotW + gap) + slotW / 2;
        const midX = (x1 + x2) / 2;
        const arcY = bIdx > aIdx ? y - 24 : y - 34;
        scene.overlayLayer.appendChild(
          el('path', {
            d: `M ${x1} ${y - 4} Q ${midX} ${arcY} ${x2} ${y - 4}`,
            fill: 'none',
            stroke: 'var(--viz-compare)',
            'stroke-width': 2,
            'stroke-dasharray': '4,3',
          })
        );
      }
    }
  }

  for (const [id, g] of scene.entries.entries()) {
    if (!activeIds.has(id)) {
      g.remove();
      scene.entries.delete(id);
    }
  }

  if (state.banner) {
    scene.overlayLayer.appendChild(
      el(
        'text',
        {
          x: 320,
          y: 266,
          'text-anchor': 'middle',
          fill: 'var(--text-muted)',
          'font-size': 11.5,
          'font-weight': 600,
        },
        state.banner
      )
    );
  }
}
