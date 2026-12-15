import { RenderContext, TreeVizState } from '../types';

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

interface TreeNodeEntry {
  g: SVGGElement;
  circle: SVGCircleElement;
  label: SVGTextElement;
  sublabel?: SVGTextElement;
  x: number;
  y: number;
}

interface TreeScene {
  mode: string;
  chromeLayer: SVGGElement;
  edgesLayer: SVGGElement;
  nodesLayer: SVGGElement;
  overlayLayer: SVGGElement;
  nodes: Map<number, TreeNodeEntry>;
}

const SCENES = new WeakMap<SVGSVGElement, TreeScene>();

function initScene(svg: SVGSVGElement, mode: string): TreeScene {
  svg.innerHTML = '';
  const chromeLayer = el('g');
  const edgesLayer = el('g');
  const nodesLayer = el('g');
  const overlayLayer = el('g');
  svg.appendChild(chromeLayer);
  svg.appendChild(edgesLayer);
  svg.appendChild(nodesLayer);
  svg.appendChild(overlayLayer);

  const scene: TreeScene = {
    mode,
    chromeLayer,
    edgesLayer,
    nodesLayer,
    overlayLayer,
    nodes: new Map(),
  };
  SCENES.set(svg, scene);
  return scene;
}

export function renderTreeSvg(
  svg: SVGSVGElement,
  state: TreeVizState,
  ctx?: RenderContext<TreeVizState>
): void {
  const hasHeapStrip = state.mode === 'heap' && Boolean(state.heapArray);
  const hasTable = Boolean(state.tableRows && state.tableRows.length > 0);
  svg.setAttribute('viewBox', hasHeapStrip ? '0 0 640 300' : '0 0 640 285');

  let scene = SCENES.get(svg);
  if (!scene || scene.mode !== state.mode || ctx?.resetScene) {
    scene = initScene(svg, state.mode);
  }

  scene.chromeLayer.innerHTML = '';
  scene.edgesLayer.innerHTML = '';
  scene.overlayLayer.innerHTML = '';

  const nodeMap = new Map(state.nodes.map((n) => [n.id, n]));
  const isForward = ctx?.direction === 'forward';
  const prevNodesMap = new Map((ctx?.prevState?.nodes ?? []).map((n) => [n.id, n]));
  const probeSet = new Set(state.probePath ?? []);
  const swappedSet = new Set(state.swappedIds ?? []);

  if (state.banner) {
    scene.chromeLayer.appendChild(
      el(
        'text',
        {
          x: hasTable ? 200 : 320,
          y: 20,
          'text-anchor': 'middle',
          fill: 'var(--primary)',
          'font-size': 12,
          'font-weight': 700,
        },
        state.banner
      )
    );
  }

  // 1. Render edges cleanly (supporting red links for Red-Black BST)
  const prevEdgeKeys = new Set(
    (ctx?.prevState?.edges ?? []).map((e) => `${e.from}-${e.to}`)
  );

  for (const edge of state.edges) {
    const a = nodeMap.get(edge.from);
    const b = nodeMap.get(edge.to);
    if (!a || !b) continue;

    const isProbeEdge = probeSet.has(edge.from) && probeSet.has(edge.to);
    const stroke = edge.red
      ? '#ef4444'
      : edge.highlight || isProbeEdge
        ? 'var(--viz-compare)'
        : 'var(--border-strong)';
    const strokeW = edge.red ? 4 : edge.highlight || isProbeEdge ? 3.5 : 2;
    const key = `${edge.from}-${edge.to}`;
    const isNewEdge = isForward && !prevEdgeKeys.has(key);

    const len = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y)));
    const lineAttrs: Record<string, string | number> = {
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      stroke,
      'stroke-width': strokeW,
    };
    if (isNewEdge) {
      lineAttrs.class = 'anim-edge-draw';
    }
    const lineEl = el('line', lineAttrs);
    if (isNewEdge) lineEl.style.setProperty('--edge-len', String(len));
    scene.edgesLayer.appendChild(lineEl);
  }

  // Animated probe dot along probePath if length >= 2 and forward
  if (isForward && state.probePath && state.probePath.length >= 2) {
    const lastIdx = state.probePath.length - 1;
    const fromN = nodeMap.get(state.probePath[lastIdx - 1]);
    const toN = nodeMap.get(state.probePath[lastIdx]);
    if (fromN && toN) {
      const dot = el('circle', {
        cx: fromN.x,
        cy: fromN.y,
        r: 5.5,
        fill: 'var(--viz-compare)',
        stroke: 'var(--surface)',
        'stroke-width': 2,
        class: 'anim-probe-dot',
      });
      dot.style.setProperty('--tx', `${toN.x - fromN.x}px`);
      dot.style.setProperty('--ty', `${toN.y - fromN.y}px`);
      scene.overlayLayer.appendChild(dot);
    }
  }

  // 2. Persistent keyed tree/forest nodes with smooth SVG glide
  const activeNodeIds = new Set<number>();
  const r = state.nodes.length > 8 ? 16 : 19;

  for (const node of state.nodes) {
    activeNodeIds.add(node.id);
    const isActive = state.activeNodeId === node.id;
    const isFound = state.foundNodeId === node.id;
    const isSwapped = swappedSet.has(node.id);
    const onProbe = probeSet.has(node.id);

    let fill = 'var(--surface)';
    let stroke = node.red ? '#ef4444' : 'var(--border-strong)';
    let strokeW = node.red ? 3 : 2;

    if (onProbe) {
      fill = 'var(--viz-compare-fill)';
      stroke = 'var(--viz-compare)';
      strokeW = 2.5;
    }
    if (isActive) {
      fill = 'var(--viz-active-fill)';
      stroke = 'var(--viz-active)';
      strokeW = 3;
    }
    if (isSwapped) {
      fill = 'var(--viz-swap-fill)';
      stroke = 'var(--viz-swap)';
      strokeW = 3;
    }
    if (isFound) {
      fill = 'var(--viz-done-fill)';
      stroke = 'var(--viz-done)';
      strokeW = 3;
    }

    let entry = scene.nodes.get(node.id);
    if (!entry) {
      const g = el('g', { class: 'svg-glide', 'data-tree-id': node.id });
      const circle = el('circle', {
        cx: 0,
        cy: 0,
        r,
        fill,
        stroke,
        'stroke-width': strokeW,
        class: 'svg-node-box',
      });
      const label = el(
        'text',
        {
          x: 0,
          y: 4.5,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 12.5,
          'font-weight': 700,
        },
        node.label
      );
      g.appendChild(circle);
      g.appendChild(label);

      let sublabel: SVGTextElement | undefined;
      if (node.sublabel !== undefined) {
        sublabel = el(
          'text',
          {
            x: 0,
            y: r + 13,
            'text-anchor': 'middle',
            fill: 'var(--text-subtle)',
            'font-size': 9.5,
            'font-family': 'var(--font-mono)',
          },
          node.sublabel
        );
        g.appendChild(sublabel);
      }

      const spawnY = isForward ? node.y - 24 : node.y;
      g.style.transform = `translate(${node.x}px, ${spawnY}px)`;
      g.style.opacity = isForward ? '0.15' : '1';
      scene.nodesLayer.appendChild(g);
      if (isForward) void g.getBoundingClientRect();
      g.style.transform = `translate(${node.x}px, ${node.y}px)`;
      g.style.opacity = '1';

      entry = { g, circle, label, sublabel, x: node.x, y: node.y };
      scene.nodes.set(node.id, entry);
    } else {
      entry.circle.setAttribute('r', String(r));
      entry.circle.setAttribute('fill', fill);
      entry.circle.setAttribute('stroke', stroke);
      entry.circle.setAttribute('stroke-width', String(strokeW));
      entry.label.textContent = node.label;
      if (node.sublabel !== undefined) {
        if (!entry.sublabel) {
          entry.sublabel = el(
            'text',
            {
              x: 0,
              y: r + 13,
              'text-anchor': 'middle',
              fill: 'var(--text-subtle)',
              'font-size': 9.5,
              'font-family': 'var(--font-mono)',
            },
            node.sublabel
          );
          entry.g.appendChild(entry.sublabel);
        }
        entry.sublabel.textContent = node.sublabel;
      } else if (entry.sublabel) {
        entry.sublabel.textContent = '';
      }

      entry.g.style.transform = `translate(${node.x}px, ${node.y}px)`;
      entry.g.style.opacity = '1';
      entry.x = node.x;
      entry.y = node.y;
    }

    if (isForward && (isActive || isFound) && prevNodesMap.get(node.id) === undefined) {
      scene.overlayLayer.appendChild(
        el('circle', {
          cx: node.x,
          cy: node.y,
          r,
          fill: 'none',
          stroke: isFound ? 'var(--viz-done)' : 'var(--viz-active)',
          'stroke-width': 2.5,
          class: 'anim-pulse-ring',
        })
      );
    }
  }

  for (const [id, entry] of scene.nodes.entries()) {
    if (!activeNodeIds.has(id)) {
      entry.g.remove();
      scene.nodes.delete(id);
    }
  }

  // Floating comparison badge on tree node
  if (state.compareBadge) {
    const target = nodeMap.get(state.compareBadge.nodeId);
    if (target) {
      const pillW = Math.max(66, state.compareBadge.text.length * 6.8 + 14);
      const bx = Math.max(pillW / 2 + 8, Math.min(632 - pillW / 2, target.x));
      const by = Math.max(22, target.y - r - 25);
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
          height: 19,
          rx: 9,
          fill: bgFill,
          stroke: bgStroke,
          'stroke-width': 1.4,
        })
      );
      badgeG.appendChild(
        el(
          'text',
          {
            x: bx,
            y: by + 13,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 10,
            'font-weight': 700,
            'font-family': 'var(--font-mono)',
          },
          state.compareBadge.text
        )
      );
      scene.overlayLayer.appendChild(badgeG);
    }
  }

  // 3. Optional synchronized Binary Heap 1-indexed array strip
  if (hasHeapStrip && state.heapArray) {
    const arr = state.heapArray;
    scene.chromeLayer.appendChild(
      el(
        'text',
        { x: 20, y: 268, fill: 'var(--primary)', 'font-size': 11, 'font-weight': 700 },
        'Mảng pq[1..N]:'
      )
    );
    const cellW = 36;
    const gap = 5;
    arr.slice(0, 11).forEach((item, idx) => {
      const cx = 112 + idx * (cellW + gap);
      const isSwapped = swappedSet.has(item.id);
      const isAct = state.activeNodeId === item.id;
      scene!.chromeLayer.appendChild(
        el('rect', {
          x: cx,
          y: 250,
          width: cellW,
          height: 26,
          rx: 5,
          fill: isSwapped ? 'var(--viz-swap-fill)' : isAct ? 'var(--viz-active-fill)' : 'var(--surface)',
          stroke: isSwapped ? 'var(--viz-swap)' : isAct ? 'var(--viz-active)' : 'var(--border-strong)',
          'stroke-width': isSwapped || isAct ? 2 : 1.2,
        })
      );
      scene!.chromeLayer.appendChild(
        el(
          'text',
          { x: cx + cellW / 2, y: 267, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': 12, 'font-weight': 700 },
          String(item.value)
        )
      );
      scene!.chromeLayer.appendChild(
        el(
          'text',
          { x: cx + cellW / 2, y: 289, 'text-anchor': 'middle', fill: 'var(--text-subtle)', 'font-size': 9.5, 'font-family': 'var(--font-mono)' },
          `[${idx + 1}]`
        )
      );
    });
  }

  // 4. Optional right-hand table (e.g. Union-Find parent[] / sz[])
  if (hasTable && state.tableRows) {
    const tblX = 415;
    scene.chromeLayer.appendChild(
      el(
        'text',
        {
          x: tblX,
          y: 22,
          fill: 'var(--text)',
          'font-size': 11.5,
          'font-weight': 700,
          'font-family': 'var(--font-mono)',
        },
        state.tableHeader ?? 'i | parent | size'
      )
    );
    state.tableRows.forEach((row, idx) => {
      const ry = 32 + idx * 24;
      scene!.chromeLayer.appendChild(
        el('rect', {
          x: tblX,
          y: ry,
          width: 210,
          height: 21,
          rx: 4,
          fill: row.highlight ? 'var(--primary-soft)' : 'var(--surface-alt)',
          stroke: row.highlight ? 'var(--primary)' : 'var(--border)',
          class: row.highlight && isForward ? 'anim-row-flash' : '',
        })
      );
      scene!.chromeLayer.appendChild(
        el(
          'text',
          {
            x: tblX + 8,
            y: ry + 14.5,
            fill: 'var(--text)',
            'font-size': 11,
            'font-family': 'var(--font-mono)',
          },
          row.cols.join(' | ')
        )
      );
    });
  }
}
