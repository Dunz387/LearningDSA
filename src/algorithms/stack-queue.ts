import {
  StackQueueLinkPhase,
  StackQueueNode,
  StackQueueState,
  Step,
  StepMilestone,
} from '../viz/types';

export type StackQueueCommand =
  | { type: 'push'; value: string }
  | { type: 'pop' }
  | { type: 'enqueue'; value: string }
  | { type: 'dequeue' };

export function parseStackQueueCommands(input: string): {
  mode: 'stack' | 'queue' | 'both';
  commands: StackQueueCommand[];
} {
  const tokens = input
    .split(/[,;\n]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập ít nhất 1 lệnh (ví dụ: push 10, push 25, pop, push 40).');
  }
  if (tokens.length > 20) {
    throw new Error('Tối đa 20 lệnh mỗi lượt để dễ quan sát.');
  }

  const commands: StackQueueCommand[] = [];
  let hasStack = false;
  let hasQueue = false;

  for (const tok of tokens) {
    const parts = tok.split(/\s+/);
    const op = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (op === 'push' || op === 'p') {
      if (!arg) throw new Error(`Lệnh "${tok}" thiếu giá trị cần push.`);
      commands.push({ type: 'push', value: arg });
      hasStack = true;
    } else if (op === 'pop') {
      commands.push({ type: 'pop' });
      hasStack = true;
    } else if (op === 'enqueue' || op === 'enq' || op === 'e') {
      if (!arg) throw new Error(`Lệnh "${tok}" thiếu giá trị cần enqueue.`);
      commands.push({ type: 'enqueue', value: arg });
      hasQueue = true;
    } else if (op === 'dequeue' || op === 'deq' || op === 'd') {
      commands.push({ type: 'dequeue' });
      hasQueue = true;
    } else {
      // Plain value -> push & enqueue for side-by-side comparison
      commands.push({ type: 'push', value: tok });
      commands.push({ type: 'enqueue', value: tok });
      hasStack = true;
      hasQueue = true;
    }
  }

  const mode: 'stack' | 'queue' | 'both' =
    hasStack && hasQueue ? 'both' : hasStack ? 'stack' : 'queue';

  return { mode, commands };
}

export function generateStackQueueSteps(input: string): Step<StackQueueState>[] {
  const { mode, commands } = parseStackQueueCommands(input);
  const stack: string[] = [];
  const queue: string[] = [];
  const stackNodes: StackQueueNode[] = [];
  const queueNodes: StackQueueNode[] = [];
  const steps: Step<StackQueueState>[] = [];
  let ops = 0;
  let nextId = 1;

  const snap = (
    line: string,
    message: string,
    activeOp: StackQueueState['activeOp'],
    activeSide: StackQueueState['activeSide'],
    lastOutput: string | null = null,
    extra: {
      oldPointerId?: string | null;
      linkPhase?: StackQueueLinkPhase;
      departed?: { id: string; value: string; side: 'stack' | 'queue' } | null;
      milestone?: StepMilestone;
    } = {}
  ): void => {
    steps.push({
      line,
      message,
      vars: {
        stackSize: stack.length,
        queueSize: queue.length,
        top: stack.length > 0 ? stack[stack.length - 1] : 'null',
        front: queue.length > 0 ? queue[0] : 'null',
      },
      counters: { compares: 0, swaps: ops, accesses: ops },
      milestone: extra.milestone,
      state: {
        stack: [...stack],
        queue: [...queue],
        stackNodes: stackNodes.map((n) => ({ ...n })),
        queueNodes: queueNodes.map((n) => ({ ...n })),
        mode,
        activeOp,
        activeSide,
        lastOutput,
        oldPointerId: extra.oldPointerId ?? null,
        linkPhase: extra.linkPhase ?? null,
        departed: extra.departed ?? null,
      },
    });
  };

  snap(
    mode === 'queue' ? 'queue_init' : 'stack_init',
    'Khởi tạo cấu trúc rỗng (size = 0, con trỏ đều là null).',
    'init',
    mode
  );

  for (const cmd of commands) {
    ops++;
    if (cmd.type === 'push') {
      const oldTopNode = stackNodes.length > 0 ? stackNodes[stackNodes.length - 1] : null;
      const oldTop = oldTopNode ? oldTopNode.value : 'null';
      snap(
        'stack_push_save',
        `push("${cmd.value}"): Lưu đỉnh cũ oldfirst = ${oldTop}.`,
        'push',
        'stack',
        null,
        { oldPointerId: oldTopNode?.id ?? null, linkPhase: 'save-old' }
      );
      const newNode: StackQueueNode = { id: `s-${nextId++}`, value: cmd.value };
      stack.push(cmd.value);
      stackNodes.push(newNode);
      snap(
        'stack_push_link',
        `Tạo Node mới chứa "${cmd.value}", cho first trỏ vào Node mới và nối first.next → ${oldTop}.`,
        'push',
        'stack',
        null,
        { oldPointerId: oldTopNode?.id ?? null, linkPhase: 'link-new', milestone: 'action' }
      );
      snap(
        'stack_push_done',
        `Hoàn tất push("${cmd.value}"). Đỉnh mới của Stack là "${cmd.value}", size = ${stack.length}.`,
        'push',
        'stack',
        null,
        { linkPhase: 'done' }
      );
    } else if (cmd.type === 'pop') {
      if (stack.length === 0) {
        snap(
          'stack_pop_error',
          'pop(): Ngăn xếp đang rỗng! Ném ngoại lệ IllegalStateException.',
          'error',
          'stack',
          null,
          { milestone: 'error' }
        );
        continue;
      }
      const poppedNode = stackNodes[stackNodes.length - 1];
      const popped = poppedNode.value;
      snap(
        'stack_pop_save',
        `pop(): Lấy giá trị trên đỉnh first.item = "${popped}".`,
        'pop',
        'stack',
        null,
        { oldPointerId: poppedNode.id, linkPhase: 'save-pop' }
      );
      stack.pop();
      stackNodes.pop();
      snap(
        'stack_pop_return',
        `Cập nhật first = first.next và trả về "${popped}". Còn lại ${stack.length} phần tử.`,
        'pop',
        'stack',
        popped,
        {
          linkPhase: 'move-head',
          departed: { id: poppedNode.id, value: popped, side: 'stack' },
          milestone: 'action',
        }
      );
    } else if (cmd.type === 'enqueue') {
      const oldLastNode = queueNodes.length > 0 ? queueNodes[queueNodes.length - 1] : null;
      const wasEmpty = queue.length === 0;
      snap(
        'queue_enq_save',
        `enqueue("${cmd.value}"): Lưu nút cuối cũ oldlast = ${wasEmpty ? 'null' : oldLastNode?.value}.`,
        'enqueue',
        'queue',
        null,
        { oldPointerId: oldLastNode?.id ?? null, linkPhase: 'save-old' }
      );
      const newNode: StackQueueNode = { id: `q-${nextId++}`, value: cmd.value };
      queue.push(cmd.value);
      queueNodes.push(newNode);
      snap(
        wasEmpty ? 'queue_enq_first' : 'queue_enq_link',
        wasEmpty
          ? `Hàng đợi đang rỗng nên gán luôn first = last = Node("${cmd.value}").`
          : `Nối oldlast.next = last (Node("${cmd.value}")) ở cuối hàng đợi.`,
        'enqueue',
        'queue',
        null,
        { oldPointerId: oldLastNode?.id ?? null, linkPhase: 'link-new', milestone: 'action' }
      );
      snap(
        'queue_enq_done',
        `Hoàn tất enqueue("${cmd.value}"). Phần tử ở cuối hàng là "${cmd.value}", size = ${queue.length}.`,
        'enqueue',
        'queue',
        null,
        { linkPhase: 'done' }
      );
    } else if (cmd.type === 'dequeue') {
      if (queue.length === 0) {
        snap(
          'queue_deq_error',
          'dequeue(): Hàng đợi đang rỗng! Ném ngoại lệ IllegalStateException.',
          'error',
          'queue',
          null,
          { milestone: 'error' }
        );
        continue;
      }
      const firstNode = queueNodes[0];
      const out = firstNode.value;
      snap(
        'queue_deq_save',
        `dequeue(): Lấy giá trị đứng đầu hàng first.item = "${out}".`,
        'dequeue',
        'queue',
        null,
        { oldPointerId: firstNode.id, linkPhase: 'save-pop' }
      );
      queue.shift();
      queueNodes.shift();
      snap(
        queue.length === 0 ? 'queue_deq_clear_last' : 'queue_deq_return',
        queue.length === 0
          ? `Hàng đợi vừa trở về rỗng, gán last = null để tránh rò rỉ tham chiếu, trả về "${out}".`
          : `Cho first tiến sang nút kế tiếp và trả về "${out}". Còn ${queue.length} phần tử.`,
        'dequeue',
        'queue',
        out,
        {
          linkPhase: queue.length === 0 ? 'clear-last' : 'move-head',
          departed: { id: firstNode.id, value: out, side: 'queue' },
          milestone: 'action',
        }
      );
    }
  }

  return steps;
}
