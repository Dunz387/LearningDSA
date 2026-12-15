import { RenderContext, WeightedGraphVizState } from '../types';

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

interface WeightedScene {
  selectedTarget: number | null;
  lastState: WeightedGraphVizState | null;
  baseEdgesLayer: SVGGElement;
  animOverlayLayer: SVGGElement;
  pathOverlayLayer: SVGGElement;
  nodesLayer: SVGGElement;
  tableLayer: SVGGElement;
  bottomLayer: SVGGElement;
}

const SCENES = new WeakMap<SVGSVGElement, WeightedScene>();

function initScene(svg: SVGSVGElement): WeightedScene {
  svg.innerHTML = '';
  const baseEdgesLayer = el('g');
  const animOverlayLayer = el('g');
  const pathOverlayLayer = el('g');
  const nodesLayer = el('g');
  const tableLayer = el('g');
  const bottomLayer = el('g');

  svg.appendChild(baseEdgesLayer);
  svg.appendChild(animOverlayLayer);
  svg.appendChild(pathOverlayLayer);
  svg.appendChild(nodesLayer);
  svg.appendChild(tableLayer);
  svg.appendChild(bottomLayer);

  const scene: WeightedScene = {
    selectedTarget: null,
    lastState: null,
    baseEdgesLayer,
    animOverlayLayer,
    pathOverlayLayer,
    nodesLayer,
    tableLayer,
    bottomLayer,
  };
  SCENES.set(svg, scene);
  return scene;
}

function renderPathOverlay(scene: WeightedScene, state: WeightedGraphVizState): void {
  scene.pathOverlayLayer.innerHTML = '';
  if (state.mode !== 'sp') return;

  const target = scene.selectedTarget;
  const distArr = state.distTo ?? [];
  const reachableCount = distArr.filter((d) => d !== null && Number.isFinite(d)).length;
  const targetNode = target !== null ? state.nodes.find((n) => n.id === target) : undefined;
  const targetDist = target !== null ? distArr[target] : null;

  if (target === null || !targetNode || targetDist === null || !Number.isFinite(targetDist)) {
    scene.selectedTarget = null;
    if (reachableCount >= 2) {
      scene.pathOverlayLayer.appendChild(
        el(
          'text',
          { x: 16, y: 245, fill: 'var(--text-subtle)', 'font-size': 11 },
          'Gợi ý: bấm vào đỉnh đã có distTo để xem đường đi ngắn nhất'
        )
      );
    }
    return;
  }

  const path: number[] = [];
  const guard = new Set<number>();
  let curr: number | null = target;
  while (curr !== null && !guard.has(curr)) {
    guard.add(curr);
    path.push(curr);
    if (curr === state.source) break;
    curr = state.edgeTo[curr] ?? null;
  }
  path.reverse();

  const nodeById = new Map(state.nodes.map((n) => [n.id, n]));
  for (let i = 0; i < path.length - 1; i++) {
    const a = nodeById.get(path[i]);
    const b = nodeById.get(path[i + 1]);
    if (!a || !b) continue;
    const len = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y)));
    const pLine = el('line', {
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      stroke: 'var(--primary)',
      'stroke-width': 5,
      'stroke-linecap': 'round',
      opacity: '0.85',
      class: 'anim-path-draw',
    });
    pLine.style.setProperty('--edge-len', String(len));
    scene.pathOverlayLayer.appendChild(pLine);
  }

  scene.pathOverlayLayer.appendChild(
    el('circle', {
      cx: targetNode.x,
      cy: targetNode.y,
      r: 24,
      fill: 'none',
      stroke: 'var(--primary)',
      'stroke-width': 2.5,
      'stroke-dasharray': '4,3',
    })
  );

  scene.pathOverlayLayer.appendChild(
    el(
      'text',
      { x: 16, y: 245, fill: 'var(--primary)', 'font-size': 11.5, 'font-weight': 700 },
      `pathTo(${target}): ${path.join(' → ')} (tổng = ${targetDist}) — bấm lại để tắt`
    )
  );
}

function drawEdgeArrowhead(
  parent: SVGGElement,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  r = 19
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 1) return;
  const ux = dx / dist;
  const uy = dy / dist;
  const tipX = x2 - ux * (r + 2);
  const tipY = y2 - uy * (r + 2);
  const backX = tipX - ux * 9;
  const backY = tipY - uy * 9;
  const nx = -uy * 4.5;
  const ny = ux * 4.5;

  parent.appendChild(
    el('polygon', {
      points: `${tipX},${tipY} ${backX + nx},${backY + ny} ${backX - nx},${backY - ny}`,
      fill: color,
    })
  );
}

export function renderWeightedGraphSvg(
  svg: SVGSVGElement,
  state: WeightedGraphVizState,
  ctx?: RenderContext<WeightedGraphVizState>
): void {
  svg.setAttribute('viewBox', '0 0 640 310');

  let scene = SCENES.get(svg);
  if (!scene || ctx?.resetScene) {
    scene = initScene(svg);
  }
  scene.lastState = state;

  scene.baseEdgesLayer.innerHTML = '';
  scene.animOverlayLayer.innerHTML = '';
  scene.nodesLayer.innerHTML = '';
  scene.tableLayer.innerHTML = '';
  scene.bottomLayer.innerHTML = '';

  const nodeMap = new Map(state.nodes.map((n) => [n.id, n]));
  const isForward = ctx?.direction === 'forward';
  const prevEdges = ctx?.prevState?.edges ?? [];
  const prevEdgeStatus = new Map(prevEdges.map((e) => [`${e.u}-${e.v}`, e.status]));

  // 1. Edges
  for (const edge of state.edges) {
    const a = nodeMap.get(edge.u);
    const b = nodeMap.get(edge.v);
    if (!a || !b) continue;

    let stroke = 'var(--viz-default)';
    let strokeW = 2;
    let dash = '';
    if (edge.status === 'tree') {
      stroke = 'var(--viz-done)';
      strokeW = 3.5;
    } else if (edge.status === 'probing') {
      stroke = 'var(--viz-compare)';
      strokeW = 4;
    } else if (edge.status === 'cycle' || edge.status === 'rejected') {
      stroke = 'var(--viz-swap)';
      strokeW = 2.5;
      dash = '5,4';
    }

    const prevStatus = prevEdgeStatus.get(`${edge.u}-${edge.v}`);
    const becameTree = isForward && edge.status === 'tree' && prevStatus !== 'tree';
    const len = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y)));

    const lineAttrs: Record<string, string | number> = {
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      stroke,
      'stroke-width': strokeW,
    };
    if (dash) lineAttrs['stroke-dasharray'] = dash;
    if (becameTree) lineAttrs.class = 'anim-edge-draw';

    const lineEl = el('line', lineAttrs);
    if (becameTree) lineEl.style.setProperty('--edge-len', String(len));
    scene.baseEdgesLayer.appendChild(lineEl);

    if (edge.directed) {
      drawEdgeArrowhead(scene.baseEdgesLayer, a.x, a.y, b.x, b.y, stroke);
    }

    // Weight pill at midpoint (slightly shifted if directed)
    if (edge.weight !== undefined) {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      scene.baseEdgesLayer.appendChild(
        el('rect', {
          x: mx - 11,
          y: my - 9,
          width: 22,
          height: 17,
          rx: 5,
          fill: 'var(--surface)',
          stroke,
          'stroke-width': 1.2,
        })
      );
      scene.baseEdgesLayer.appendChild(
        el(
          'text',
          {
            x: mx,
            y: my + 3.5,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 10.5,
            'font-weight': 700,
            'font-family': 'var(--font-mono)',
          },
          String(edge.weight)
        )
      );
    }
  }

  // 2. Active probe animation between activeFrom -> activeTo
  if (state.activeFrom != null && state.activeTo != null) {
    const from = nodeMap.get(state.activeFrom);
    const to = nodeMap.get(state.activeTo);
    if (from && to && isForward) {
      const dot = el('circle', {
        cx: from.x,
        cy: from.y,
        r: 5.5,
        fill: 'var(--viz-compare)',
        stroke: 'var(--surface)',
        'stroke-width': 2,
        class: state.probeNote?.includes('bỏ qua') || state.probeNote?.includes('chu trình')
          ? 'anim-bounce-back'
          : 'anim-probe-dot',
      });
      dot.style.setProperty('--tx', `${to.x - from.x}px`);
      dot.style.setProperty('--ty', `${to.y - from.y}px`);
      scene.animOverlayLayer.appendChild(dot);
    }
    if (from && to && state.probeNote) {
      const mx = (from.x + to.x) / 2;
      const my = (from.y + to.y) / 2 - 18;
      const pillW = Math.max(70, state.probeNote.length * 6.5 + 14);
      const tagG = el('g', { class: 'anim-badge-pop' });
      tagG.appendChild(
        el('rect', {
          x: mx - pillW / 2,
          y: my - 9,
          width: pillW,
          height: 18,
          rx: 9,
          fill: 'var(--viz-compare-fill)',
          stroke: 'var(--viz-compare)',
          'stroke-width': 1.2,
        })
      );
      tagG.appendChild(
        el(
          'text',
          {
            x: mx,
            y: my + 3,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 10,
            'font-weight': 700,
          },
          state.probeNote
        )
      );
      scene.animOverlayLayer.appendChild(tagG);
    }
  }

  // 3. Path overlay (for Shortest Paths interactive pathTo)
  renderPathOverlay(scene, state);

  // 4. Nodes
  for (const node of state.nodes) {
    let fill = 'var(--viz-default-fill)';
    let stroke = 'var(--viz-default)';
    let strokeW = 2;

    if (node.highlight === 'visited' || node.highlight === 'tree') {
      fill = 'var(--viz-done-fill)';
      stroke = 'var(--viz-done)';
      strokeW = 2.5;
    } else if (node.highlight === 'current') {
      fill = 'var(--viz-active-fill)';
      stroke = 'var(--viz-active)';
      strokeW = 3.2;
    } else if (node.highlight === 'source') {
      fill = 'var(--viz-pivot-fill)';
      stroke = 'var(--viz-pivot)';
      strokeW = 2.8;
    } else if (node.highlight === 'cycle') {
      fill = 'var(--viz-swap-fill)';
      stroke = 'var(--viz-swap)';
      strokeW = 2.8;
    }

    const canClickPath =
      state.mode === 'sp' &&
      state.distTo &&
      state.distTo[node.id] !== null &&
      Number.isFinite(state.distTo[node.id]);

    const nodeG = el('g', {
      class: canClickPath ? 'graph-node-clickable' : '',
    });

    nodeG.appendChild(
      el('circle', {
        cx: node.x,
        cy: node.y,
        r: 19,
        fill,
        stroke,
        'stroke-width': strokeW,
        class: 'graph-node-core svg-node-box',
      })
    );

    nodeG.appendChild(
      el(
        'text',
        {
          x: node.x,
          y: node.y + 5,
          'text-anchor': 'middle',
          fill: 'var(--text)',
          'font-size': 13.5,
          'font-weight': 700,
        },
        node.label ?? String(node.id)
      )
    );

    if (node.badge) {
      nodeG.appendChild(
        el('rect', {
          x: node.x + 11,
          y: node.y - 23,
          width: 30,
          height: 15,
          rx: 7,
          fill: 'var(--surface)',
          stroke: 'var(--accent)',
          'stroke-width': 1.2,
        })
      );
      nodeG.appendChild(
        el(
          'text',
          {
            x: node.x + 26,
            y: node.y - 12.5,
            'text-anchor': 'middle',
            fill: 'var(--accent)',
            'font-size': 9.5,
            'font-weight': 800,
            'font-family': 'var(--font-mono)',
          },
          node.badge
        )
      );
    }

    if (canClickPath) {
      nodeG.addEventListener('click', () => {
        scene!.selectedTarget = scene!.selectedTarget === node.id ? null : node.id;
        if (scene!.lastState) renderPathOverlay(scene!, scene!.lastState);
      });
    }

    scene.nodesLayer.appendChild(nodeG);
  }

  // 5. Right-side summary table
  const tblX = 412;
  const headerText =
    state.mode === 'mst'
      ? `MST | tổng trọng số = ${state.totalWeight ?? 0}`
      : state.mode === 'digraph'
        ? 'v | edgeTo | trạng thái'
        : 'v | edgeTo | distTo';

  scene.tableLayer.appendChild(
    el(
      'text',
      { x: tblX, y: 22, fill: 'var(--text)', 'font-size': 12, 'font-weight': 700 },
      headerText
    )
  );

  state.nodes.forEach((n, idx) => {
    const ry = 32 + idx * 24;
    const isAct = state.activeFrom === n.id || state.activeTo === n.id;

    scene!.tableLayer.appendChild(
      el('rect', {
        x: tblX,
        y: ry,
        width: 214,
        height: 21,
        rx: 4,
        fill: isAct ? 'var(--primary-soft)' : 'var(--surface-alt)',
        stroke: isAct ? 'var(--primary)' : 'var(--border)',
      })
    );

    const eStr = state.edgeTo[n.id] === null || state.edgeTo[n.id] === undefined ? '—' : String(state.edgeTo[n.id]);
    const col3 =
      state.mode === 'sp'
        ? state.distTo?.[n.id] === null || state.distTo?.[n.id] === undefined || !Number.isFinite(state.distTo[n.id])
          ? '∞'
          : String(state.distTo[n.id])
        : n.highlight === 'visited' || n.highlight === 'tree'
          ? 'xong'
          : n.highlight === 'current'
            ? 'đang xét'
            : 'chưa';

    scene!.tableLayer.appendChild(
      el(
        'text',
        { x: tblX + 8, y: ry + 14.5, fill: 'var(--text)', 'font-size': 11, 'font-family': 'var(--font-mono)' },
        `${n.id} |   ${eStr.padEnd(2, ' ')}   | ${col3}`
      )
    );
  });

  // 6. Bottom bar (Topological order / PQ edges / Banner)
  scene.bottomLayer.appendChild(
    el('rect', {
      x: 16,
      y: 256,
      width: 608,
      height: 40,
      rx: 8,
      fill: 'var(--surface-alt)',
      stroke: 'var(--border-strong)',
    })
  );

  const label = state.bottomLabel ?? 'Trạng thái:';
  const itemsText = (state.bottomItems ?? []).join('  ');
  scene.bottomLayer.appendChild(
    el(
      'text',
      { x: 28, y: 280, fill: 'var(--primary)', 'font-size': 11.5, 'font-weight': 700, 'font-family': 'var(--font-mono)' },
      `${label} ${itemsText || state.banner || '(rỗng)'}`
    )
  );
}
