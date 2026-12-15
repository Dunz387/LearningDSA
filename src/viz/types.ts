export type StepMilestone = 'action' | 'swap' | 'visit' | 'done' | 'error';

export interface Step<S> {
  /** Matches //@label in the associated .java file */
  line: string;
  /** Vietnamese explanation of what just happened at this step */
  message: string;
  /** Live variable inspector values */
  vars: Record<string, string | number>;
  /** Operation counters */
  counters?: {
    compares: number;
    swaps: number;
    accesses?: number;
  };
  /** Milestone category for timeline ticks */
  milestone?: StepMilestone;
  /** Visual snapshot for the SVG renderer */
  state: S;
}

export interface StackQueueNode {
  id: string;
  value: string;
}

export type StackQueueLinkPhase =
  | 'save-old'
  | 'link-new'
  | 'done'
  | 'save-pop'
  | 'move-head'
  | 'clear-last'
  | null;

export interface StackQueueState {
  stack: string[]; // bottom -> top
  queue: string[]; // front -> back
  stackNodes: StackQueueNode[]; // bottom -> top with stable node IDs
  queueNodes: StackQueueNode[]; // front -> back with stable node IDs
  mode: 'stack' | 'queue' | 'both';
  activeOp: 'init' | 'push' | 'pop' | 'enqueue' | 'dequeue' | 'error';
  activeSide: 'stack' | 'queue' | 'both';
  lastOutput: string | null;
  highlightItem?: string;
  oldPointerId?: string | null;
  linkPhase?: StackQueueLinkPhase;
  departed?: { id: string; value: string; side: 'stack' | 'queue' } | null;
}

export interface ArrayCompareBadge {
  index: number;
  text: string;
  tone: 'pass' | 'stop' | 'swap' | 'done';
}

export interface ArrayVizState {
  values: number[];
  /** Stable persistent IDs tracked across swaps */
  ids: number[];
  lo?: number;
  hi?: number;
  mid?: number;
  pivotIndex?: number;
  i?: number;
  j?: number;
  swapped?: [number, number];
  /** Indices whose final sorted positions are locked */
  fixed: number[];
  /** Indices outside active binary search window */
  dimmed?: number[];
  /** Parallel values[] array for BinarySearchST or key-value tables */
  secondaryValues?: string[];
  /** Optional linked-list comparison strip below array (for Lesson 0.3) */
  linkedView?: {
    items: Array<{ id: string; value: string }>;
    highlightIdx?: number;
    opLabel?: string;
  };
  compareBadge?: ArrayCompareBadge;
  callStack?: Array<{ lo: number; hi: number }>;
}

export interface TreeNodeViz {
  id: number;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  red?: boolean;
}

export interface TreeEdgeViz {
  from: number;
  to: number;
  red?: boolean;
  highlight?: boolean;
}

export interface TreeVizState {
  mode: 'forest' | 'heap' | 'bst' | 'rbtree';
  nodes: TreeNodeViz[];
  edges: TreeEdgeViz[];
  activeNodeId?: number | null;
  foundNodeId?: number | null;
  probePath?: number[];
  compareBadge?: {
    nodeId: number;
    text: string;
    tone: 'pass' | 'stop' | 'swap' | 'done';
  };
  swappedIds?: [number, number];
  /** 1-indexed array synchronized with Binary Heap */
  heapArray?: Array<{ id: number; value: number }>;
  /** Optional table rows on right side (e.g., Union-Find parent[] / sz[]) */
  tableHeader?: string;
  tableRows?: Array<{ id: number; cols: string[]; highlight?: boolean }>;
  banner?: string;
}

export interface HashEntryViz {
  id: string;
  key: string;
  val: string;
}

export interface HashVizState {
  mode: 'chaining' | 'probing';
  capacity: number;
  buckets?: HashEntryViz[][];
  slots?: Array<HashEntryViz | null>;
  hashFormula?: string;
  activeBucket?: number | null;
  probeTrail?: number[];
  collisionAt?: number | null;
  foundAt?: number | null;
  banner?: string;
}

export interface WeightedNodeViz {
  id: number;
  label?: string;
  x: number;
  y: number;
  highlight?: 'source' | 'current' | 'visited' | 'tree' | 'cycle' | null;
  badge?: string;
}

export interface WeightedEdgeViz {
  u: number;
  v: number;
  weight?: number;
  directed?: boolean;
  status: 'default' | 'tree' | 'probing' | 'rejected' | 'cycle';
}

export interface WeightedGraphVizState {
  mode: 'digraph' | 'mst' | 'sp';
  source: number;
  nodes: WeightedNodeViz[];
  edges: WeightedEdgeViz[];
  edgeTo: Array<number | null>;
  distTo?: Array<number | null>;
  activeFrom?: number | null;
  activeTo?: number | null;
  probeNote?: string;
  bottomLabel?: string;
  bottomItems?: string[];
  totalWeight?: number;
  banner?: string;
}

export interface GraphNodeState {
  id: number;
  x: number;
  y: number;
  marked: boolean;
  dist: number | null;
}

export interface GraphEdgeState {
  u: number;
  v: number;
  treeEdge: boolean;
  active: boolean;
}

export interface GraphVizState {
  mode: 'dfs' | 'bfs';
  source: number;
  nodes: GraphNodeState[];
  edges: GraphEdgeState[];
  current: number | null;
  neighbor: number | null;
  frontier: number[];
  frontierLabel: string;
  edgeTo: Array<number | null>;
  distTo: Array<number | null>;
  probeStatus?: 'discover' | 'already-visited' | 'backtrack' | null;
  backtrackFrom?: number | null;
  activeWaveDist?: number | null;
  frontierChange?: { type: 'push' | 'pop' | 'enqueue' | 'dequeue'; nodeId: number } | null;
}

export interface RenderContext<S> {
  prevState?: S;
  durationMs: number;
  direction: 'forward' | 'backward' | 'jump';
  viewMode?: string;
  resetScene?: boolean;
}

export type RendererFn<S> = (svg: SVGSVGElement, state: S, ctx?: RenderContext<S>) => void;
