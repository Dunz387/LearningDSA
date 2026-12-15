import { GraphVizState, RenderContext } from '../types';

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

interface FrontierPillEntry {
  g: SVGGElement;
  rect: SVGRectElement;
  text: SVGTextElement;
}

interface GraphScene {
  selectedTarget: number | null;
  lastState: GraphVizState | null;
  baseEdgesLayer: SVGGElement;
  animOverlayLayer: SVGGElement;
  pathOverlayLayer: SVGGElement;
  nodesLayer: SVGGElement;
  tableLayer: SVGGElement;
  frontierChromeLayer: SVGGElement;
  frontierPillsLayer: SVGGElement;
  frontierPills: Map<number, FrontierPillEntry>;
}

const SCENES = new WeakMap<SVGSVGElement, GraphScene>();

function initScene(svg: SVGSVGElement): GraphScene {
  svg.innerHTML = '';
  const baseEdgesLayer = el('g');
  const animOverlayLayer = el('g');
  const pathOverlayLayer = el('g');
  const nodesLayer = el('g');
  const tableLayer = el('g');
  const frontierChromeLayer = el('g');
  const frontierPillsLayer = el('g');

  svg.appendChild(baseEdgesLayer);
  svg.appendChild(animOverlayLayer);
  svg.appendChild(pathOverlayLayer);
  svg.appendChild(nodesLayer);
  svg.appendChild(tableLayer);
  svg.appendChild(frontierChromeLayer);
  svg.appendChild(frontierPillsLayer);

  const scene: GraphScene = {
    selectedTarget: null,
    lastState: null,
    baseEdgesLayer,
    animOverlayLayer,
    pathOverlayLayer,
    nodesLayer,
    tableLayer,
    frontierChromeLayer,
    frontierPillsLayer,
    frontierPills: new Map(),
  };
  SCENES.set(svg, scene);
  return scene;
}

function renderPathOverlay(scene: GraphScene, state: GraphVizState): void {
  scene.pathOverlayLayer.innerHTML = '';

  const target = scene.selectedTarget;
  const markedCount = state.nodes.filter((n) => n.marked).length;
  const targetNode = target !== null ? state.nodes.find((n) => n.id === target) : undefined;

  if (target === null || !targetNode || !targetNode.marked) {
    scene.selectedTarget = null;
    if (markedCount >= 2) {
      scene.pathOverlayLayer.appendChild(
        el(
          'text',
          {
            x: 16,
            y: 245,
            fill: 'var(--text-subtle)',
            'font-size': 11,
          },
          'Gợi ý: bấm vào đỉnh đã thăm (xanh) để xem đường đi pathTo(v)'
        )
      );
    }
    return;
  }

  // Reconstruct path s -> ... -> target via edgeTo[]
  const path: number[] = [];
  const visitedGuard = new Set<number>();
  let curr: number | null = target;
  while (curr !== null && !visitedGuard.has(curr)) {
    visitedGuard.add(curr);
    path.push(curr);
    if (curr === state.source) break;
    curr = state.edgeTo[curr] ?? null;
  }
  path.reverse();

  const nodeById = new Map(state.nodes.map((n) => [n.id, n]));
  for (let i = 0; i < path.length - 1; i++) {
    const from = nodeById.get(path[i]);
    const to = nodeById.get(path[i + 1]);
    if (!from || !to) continue;
    const len = Math.max(1, Math.round(Math.hypot(to.x - from.x, to.y - from.y)));
    const pLine = el('line', {
      x1: from.x,
      y1: from.y,
      x2: to.x,
      y2: to.y,
      stroke: 'var(--primary)',
      'stroke-width': 5,
      'stroke-linecap': 'round',
      opacity: '0.85',
      class: 'anim-path-draw',
    });
    pLine.style.setProperty('--edge-len', String(len));
    scene.pathOverlayLayer.appendChild(pLine);
  }

  // Highlight ring around selected target
  scene.pathOverlayLayer.appendChild(
    el('circle', {
      cx: targetNode.x,
      cy: targetNode.y,
      r: 25,
      fill: 'none',
      stroke: 'var(--primary)',
      'stroke-width': 2.5,
      'stroke-dasharray': '4,3',
    })
  );

  // Path summary banner at bottom-left of graph area
  const edgeCount = Math.max(0, path.length - 1);
  scene.pathOverlayLayer.appendChild(
    el(
      'text',
      {
        x: 16,
        y: 245,
        fill: 'var(--primary)',
        'font-size': 11.5,
        'font-weight': 700,
      },
      `pathTo(${target}): ${path.join(' → ')} (${edgeCount} cạnh) — bấm lại để tắt`
    )
  );
}

export function renderGraphSvg(
  svg: SVGSVGElement,
  state: GraphVizState,
  ctx?: RenderContext<GraphVizState>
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
  scene.frontierChromeLayer.innerHTML = '';

  const nodeById = new Map(state.nodes.map((n) => [n.id, n]));
  const isForward = ctx?.direction === 'forward';
  const prev = ctx?.prevState;

  const makeEdgeKey = (u: number, v: number) => `${Math.min(u, v)}-${Math.max(u, v)}`;
  const prevTreeEdges = new Set<string>(
    (prev?.edges ?? []).filter((e) => e.treeEdge).map((e) => makeEdgeKey(e.u, e.v))
  );
  const prevMarked = new Set<number>(
    (prev?.nodes ?? []).filter((n) => n.marked).map((n) => n.id)
  );

  // 1. Base edges + newly discovered tree edges
  for (const edge of state.edges) {
    const a = nodeById.get(edge.u);
    const b = nodeById.get(edge.v);
    if (!a || !b) continue;

    let stroke = 'var(--viz-default)';
    let strokeWidth = 2;
    if (edge.treeEdge) {
      stroke = 'var(--viz-done)';
      strokeWidth = 3.5;
    }
    if (edge.active) {
      stroke = 'var(--viz-compare)';
      strokeWidth = 4;
    }

    const key = makeEdgeKey(edge.u, edge.v);
    const isNewTreeEdge = isForward && edge.treeEdge && !prevTreeEdges.has(key);

    if (isNewTreeEdge) {
      scene.baseEdgesLayer.appendChild(
        el('line', {
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          stroke: 'var(--viz-default)',
          'stroke-width': 2,
        })
      );
      const aIsParent = state.edgeTo[edge.v] === edge.u;
      const from = aIsParent ? a : b;
      const to = aIsParent ? b : a;
      const len = Math.max(1, Math.round(Math.hypot(to.x - from.x, to.y - from.y)));
      const animLine = el('line', {
        x1: from.x,
        y1: from.y,
        x2: to.x,
        y2: to.y,
        stroke,
        'stroke-width': strokeWidth,
        class: 'anim-edge-draw',
      });
      animLine.style.setProperty('--edge-len', String(len));
      scene.baseEdgesLayer.appendChild(animLine);
    } else {
      scene.baseEdgesLayer.appendChild(
        el('line', {
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          stroke,
          'stroke-width': strokeWidth,
        })
      );
    }
  }

  // 2. Probing overlay (discover vs already-visited bounce-back) & DFS backtrack arrow
  if (state.current !== null && state.neighbor !== null) {
    const from = nodeById.get(state.current);
    const to = nodeById.get(state.neighbor);
    if (from && to) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const len = Math.max(1, Math.round(Math.hypot(dx, dy)));

      if (state.probeStatus === 'already-visited') {
        if (isForward) {
          const bounceDot = el('circle', {
            cx: from.x,
            cy: from.y,
            r: 5.5,
            fill: 'var(--viz-compare)',
            stroke: 'var(--surface)',
            'stroke-width': 2,
            class: 'anim-bounce-back',
          });
          bounceDot.style.setProperty('--tx', `${dx}px`);
          bounceDot.style.setProperty('--ty', `${dy}px`);
          scene.animOverlayLayer.appendChild(bounceDot);
        }
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2 - 10;
        const tagG = el('g', { class: 'anim-badge-pop' });
        tagG.appendChild(
          el('rect', {
            x: midX - 28,
            y: midY - 10,
            width: 56,
            height: 16,
            rx: 8,
            fill: 'var(--viz-compare-fill)',
            stroke: 'var(--viz-compare)',
            'stroke-width': 1.2,
          })
        );
        tagG.appendChild(
          el(
            'text',
            {
              x: midX,
              y: midY + 1.5,
              'text-anchor': 'middle',
              fill: 'var(--text)',
              'font-size': 9.5,
              'font-weight': 700,
            },
            'đã thăm'
          )
        );
        scene.animOverlayLayer.appendChild(tagG);
      } else if (isForward) {
        const probeLine = el('line', {
          x1: from.x,
          y1: from.y,
          x2: to.x,
          y2: to.y,
          stroke: 'var(--viz-compare)',
          'stroke-width': 4,
          class: 'anim-edge-draw',
        });
        probeLine.style.setProperty('--edge-len', String(len));
        scene.animOverlayLayer.appendChild(probeLine);

        const dot = el('circle', {
          cx: from.x,
          cy: from.y,
          r: 6,
          fill: 'var(--viz-compare)',
          stroke: 'var(--surface)',
          'stroke-width': 2,
          class: 'anim-probe-dot',
        });
        dot.style.setProperty('--tx', `${dx}px`);
        dot.style.setProperty('--ty', `${dy}px`);
        scene.animOverlayLayer.appendChild(dot);
      }
    }
  }

  // DFS backtrack curved arrow from backtrackFrom -> current
  if (state.probeStatus === 'backtrack' && state.backtrackFrom != null && state.current != null) {
    const from = nodeById.get(state.backtrackFrom);
    const to = nodeById.get(state.current);
    if (from && to) {
      const mx = (from.x + to.x) / 2;
      const my = (from.y + to.y) / 2;
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      // Offset control point perpendicular to edge for clean curve
      const nx = -dy / len;
      const ny = dx / len;
      const cx = mx + nx * 24;
      const cy = my + ny * 24;

      const backPath = el('path', {
        d: `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`,
        fill: 'none',
        stroke: 'var(--primary)',
        'stroke-width': 2.5,
        class: 'anim-backtrack-arrow',
      });
      backPath.style.setProperty('--edge-len', String(Math.round(len * 1.2)));
      scene.animOverlayLayer.appendChild(backPath);

      const labelG = el('g', { class: 'anim-badge-pop' });
      labelG.appendChild(
        el('rect', {
          x: cx - 26,
          y: cy - 9,
          width: 52,
          height: 16,
          rx: 8,
          fill: 'var(--primary-soft)',
          stroke: 'var(--primary)',
          'stroke-width': 1.2,
        })
      );
      labelG.appendChild(
        el(
          'text',
          {
            x: cx,
            y: cy + 2.5,
            'text-anchor': 'middle',
            fill: 'var(--primary)',
            'font-size': 9.5,
            'font-weight': 700,
          },
          'quay lui'
        )
      );
      scene.animOverlayLayer.appendChild(labelG);
    }
  }

  // 3. Interactive pathTo(v) overlay
  renderPathOverlay(scene, state);

  // 4. Graph Nodes (with BFS wave ring, pulse ring, distance badge, and click handler for pathTo)
  for (const node of state.nodes) {
    const isCurrent = state.current === node.id;
    const isNeighbor = state.neighbor === node.id;

    let fill = 'var(--viz-default-fill)';
    let stroke = 'var(--viz-default)';
    let strokeW = 2;

    if (node.marked) {
      fill = 'var(--viz-done-fill)';
      stroke = 'var(--viz-done)';
      strokeW = 2.5;
    }
    if (isNeighbor) {
      fill = 'var(--viz-compare-fill)';
      stroke = 'var(--viz-compare)';
      strokeW = 3;
    }
    if (isCurrent) {
      fill = 'var(--viz-active-fill)';
      stroke = 'var(--viz-active)';
      strokeW = 3.5;
    }

    const becameCurrent = isForward && isCurrent && prev?.current !== node.id;
    const newlyMarked = isForward && node.marked && !prevMarked.has(node.id);
    if (becameCurrent || newlyMarked) {
      scene.nodesLayer.appendChild(
        el('circle', {
          cx: node.x,
          cy: node.y,
          r: 20,
          fill: 'none',
          stroke: becameCurrent ? 'var(--viz-active)' : 'var(--viz-done)',
          'stroke-width': 3,
          class: 'anim-pulse-ring',
        })
      );
    }

    // BFS concentric distance wave when dequeuing/expanding a vertex
    if (isForward && state.mode === 'bfs' && isCurrent && state.neighbor === null) {
      scene.nodesLayer.appendChild(
        el('circle', {
          cx: node.x,
          cy: node.y,
          r: 22,
          fill: 'none',
          stroke: 'var(--accent)',
          'stroke-width': 2.5,
          'stroke-dasharray': '5,3',
          class: 'anim-wave-ring',
        })
      );
    }

    const nodeG = el('g', {
      class: node.marked ? 'graph-node-clickable' : '',
    });

    nodeG.appendChild(
      el('circle', {
        cx: node.x,
        cy: node.y,
        r: 20,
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
          'font-size': 14,
          'font-weight': 700,
        },
        String(node.id)
      )
    );

    // Distance pill for BFS on marked nodes
    if (state.mode === 'bfs' && node.marked && node.dist !== null) {
      nodeG.appendChild(
        el('rect', {
          x: node.x + 11,
          y: node.y - 23,
          width: 28,
          height: 15,
          rx: 7,
          fill: 'var(--surface)',
          stroke: 'var(--accent)',
          'stroke-width': 1.3,
        })
      );
      nodeG.appendChild(
        el(
          'text',
          {
            x: node.x + 25,
            y: node.y - 12.5,
            'text-anchor': 'middle',
            fill: 'var(--accent)',
            'font-size': 9.5,
            'font-weight': 800,
            'font-family': 'var(--font-mono)',
          },
          `d=${node.dist}`
        )
      );
    }

    if (node.id === state.source) {
      nodeG.appendChild(
        el(
          'text',
          {
            x: node.x,
            y: node.y - 25,
            'text-anchor': 'middle',
            fill: 'var(--primary)',
            'font-size': 11,
            'font-weight': 700,
          },
          'nguồn s'
        )
      );
    }

    if (node.marked) {
      nodeG.addEventListener('click', () => {
        scene!.selectedTarget = scene!.selectedTarget === node.id ? null : node.id;
        if (scene!.lastState) {
          renderPathOverlay(scene!, scene!.lastState);
        }
      });
    }

    scene.nodesLayer.appendChild(nodeG);
  }

  // 5. Right region: marked[], edgeTo[], distTo[] table (x: 405..625)
  const tblX = 405;
  scene.tableLayer.appendChild(
    el(
      'text',
      {
        x: tblX,
        y: 22,
        fill: 'var(--text)',
        'font-size': 12,
        'font-weight': 700,
      },
      'v | marked | edgeTo | distTo'
    )
  );

  state.nodes.forEach((n) => {
    const ry = 32 + n.id * 24;
    const isRowActive = state.current === n.id || state.neighbor === n.id;

    const prevNode = prev?.nodes.find((pn) => pn.id === n.id);
    const rowChanged =
      isForward &&
      prev !== undefined &&
      (prevNode?.marked !== n.marked ||
        prev.edgeTo[n.id] !== state.edgeTo[n.id] ||
        prev.distTo[n.id] !== state.distTo[n.id]);

    const rectAttrs: Record<string, string | number> = {
      x: tblX,
      y: ry,
      width: 220,
      height: 21,
      rx: 4,
      fill: isRowActive ? 'var(--primary-soft)' : 'var(--surface-alt)',
      stroke: isRowActive ? 'var(--primary)' : 'var(--border)',
    };
    if (rowChanged) {
      rectAttrs.class = 'anim-row-flash';
    }
    scene!.tableLayer.appendChild(el('rect', rectAttrs));

    const distStr = state.mode === 'bfs' ? (n.dist === null ? '∞' : String(n.dist)) : '—';
    const edgeStr = state.edgeTo[n.id] === null ? '—' : String(state.edgeTo[n.id]);
    const markStr = n.marked ? 'true' : 'false';

    scene!.tableLayer.appendChild(
      el(
        'text',
        {
          x: tblX + 8,
          y: ry + 14,
          fill: 'var(--text)',
          'font-size': 11.5,
          'font-family': 'var(--font-mono)',
        },
        `${n.id} | ${markStr.padEnd(5, ' ')} |   ${edgeStr.padEnd(2, ' ')}   |  ${distStr}`
      )
    );
  });

  // 6. Bottom bar: Frontier (Queue or Call Stack) with persistent keyed gliding pills
  scene.frontierChromeLayer.appendChild(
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

  scene.frontierChromeLayer.appendChild(
    el(
      'text',
      {
        x: 28,
        y: 280,
        fill: 'var(--primary)',
        'font-size': 12,
        'font-weight': 700,
      },
      `${state.frontierLabel}:`
    )
  );

  const pillsStartX = state.mode === 'bfs' ? 156 : 226;
  const pillW = 28;
  const pillGap = 6;
  const activeFrontierIds = new Set<number>();

  if (state.frontier.length === 0) {
    scene.frontierChromeLayer.appendChild(
      el(
        'text',
        {
          x: pillsStartX,
          y: 280,
          fill: 'var(--text-subtle)',
          'font-size': 12,
          'font-family': 'var(--font-mono)',
        },
        '(rỗng)'
      )
    );
  } else {
    state.frontier.forEach((vId, idx) => {
      const px = pillsStartX + idx * (pillW + pillGap);
      if (px + pillW > 616) return;
      activeFrontierIds.add(vId);

      const isFront = state.mode === 'bfs' ? idx === 0 : idx === state.frontier.length - 1;
      const fill = isFront ? 'var(--viz-active-fill)' : 'var(--surface)';
      const stroke = isFront ? 'var(--viz-active)' : 'var(--border-strong)';
      const strokeW = isFront ? 2 : 1.5;

      let pill = scene!.frontierPills.get(vId);
      if (!pill) {
        const g = el('g', { class: 'svg-glide', 'data-frontier-id': vId });
        const rect = el('rect', {
          x: 0,
          y: 0,
          width: pillW,
          height: 24,
          rx: 6,
          fill,
          stroke,
          'stroke-width': strokeW,
          class: 'svg-node-box',
        });
        const text = el(
          'text',
          {
            x: pillW / 2,
            y: 16,
            'text-anchor': 'middle',
            fill: 'var(--text)',
            'font-size': 12,
            'font-weight': 700,
            'font-family': 'var(--font-mono)',
          },
          String(vId)
        );
        g.appendChild(rect);
        g.appendChild(text);

        const spawnX = isForward ? px + 24 : px;
        g.style.transform = `translate(${spawnX}px, 264px)`;
        g.style.opacity = isForward ? '0.15' : '1';
        scene!.frontierPillsLayer.appendChild(g);
        if (isForward) {
          void g.getBoundingClientRect();
        }
        g.style.transform = `translate(${px}px, 264px)`;
        g.style.opacity = '1';

        pill = { g, rect, text };
        scene!.frontierPills.set(vId, pill);
      } else {
        pill.rect.setAttribute('fill', fill);
        pill.rect.setAttribute('stroke', stroke);
        pill.rect.setAttribute('stroke-width', String(strokeW));
        pill.g.style.transform = `translate(${px}px, 264px)`;
        pill.g.style.opacity = '1';
      }
    });
  }

  for (const [vId, entry] of scene.frontierPills.entries()) {
    if (!activeFrontierIds.has(vId)) {
      entry.g.remove();
      scene.frontierPills.delete(vId);
    }
  }
}
