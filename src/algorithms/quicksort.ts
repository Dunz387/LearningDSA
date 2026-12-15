import { ArrayCompareBadge, ArrayVizState, Step, StepMilestone } from '../viz/types';

export function parseQuicksortInput(input: string): number[] {
  const parts = input
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    throw new Error('Hãy nhập ít nhất 2 số nguyên (ví dụ: 5, 3, 8, 1, 9, 2, 7, 4).');
  }
  if (parts.length > 14) {
    throw new Error('Tối đa 14 phần tử để hình cột hiển thị rõ ràng.');
  }

  const nums = parts.map((p) => {
    const n = Number(p);
    if (!Number.isFinite(n) || !Number.isInteger(n)) {
      throw new Error(`Giá trị "${p}" không phải số nguyên hợp lệ.`);
    }
    return n;
  });

  return nums;
}

export function generateQuicksortSteps(inputArr: number[]): Step<ArrayVizState>[] {
  const a = [...inputArr];
  const ids = a.map((_, idx) => idx);
  const steps: Step<ArrayVizState>[] = [];
  const fixed = new Set<number>();
  const callStack: Array<{ lo: number; hi: number }> = [];
  let compares = 0;
  let swaps = 0;

  const exch = (x: number, y: number) => {
    const tmpVal = a[x];
    a[x] = a[y];
    a[y] = tmpVal;
    const tmpId = ids[x];
    ids[x] = ids[y];
    ids[y] = tmpId;
  };

  const snap = (
    line: string,
    message: string,
    extra: {
      lo?: number;
      hi?: number;
      pivotIndex?: number;
      i?: number;
      j?: number;
      swapped?: [number, number];
      compareBadge?: ArrayCompareBadge;
      milestone?: StepMilestone;
    } = {}
  ): void => {
    steps.push({
      line,
      message,
      vars: {
        lo: extra.lo ?? '-',
        hi: extra.hi ?? '-',
        pivot: extra.pivotIndex !== undefined ? `${a[extra.pivotIndex]} (@${extra.pivotIndex})` : '-',
        i: extra.i ?? '-',
        j: extra.j ?? '-',
      },
      counters: { compares, swaps },
      milestone: extra.milestone,
      state: {
        values: [...a],
        ids: [...ids],
        lo: extra.lo,
        hi: extra.hi,
        pivotIndex: extra.pivotIndex,
        i: extra.i,
        j: extra.j,
        swapped: extra.swapped,
        fixed: Array.from(fixed).sort((x, y) => x - y),
        compareBadge: extra.compareBadge,
        callStack: callStack.map((frame) => ({ ...frame })),
      },
    });
  };

  snap(
    'qs_shuffle',
    `Mảng ban đầu: [${a.join(', ')}]. Trong code thực tế ta xáo trộn ngẫu nhiên trước; ở demo này giữ nguyên mảng bạn nhập để dễ đối chiếu.`
  );

  snap('qs_entry', `Gọi sort(a, 0, ${a.length - 1}) để bắt đầu sắp xếp toàn bộ mảng.`);

  function partition(lo: number, hi: number): number {
    let i = lo;
    let j = hi + 1;
    const pivot = a[lo];

    snap('qs_pivot', `Phân hoạch đoạn [${lo}..${hi}]: chọn chốt pivot = a[${lo}] = ${pivot}.`, {
      lo,
      hi,
      pivotIndex: lo,
      i,
      j: hi + 1,
    });

    while (true) {
      // Scan i rightward
      while (true) {
        i++;
        compares++;
        const lt = a[i] < pivot;
        snap(
          'qs_scan_i',
          lt
            ? `Quét i = ${i}: a[${i}] = ${a[i]} < ${pivot} → tiếp tục sang phải.`
            : `Quét i = ${i}: a[${i}] = ${a[i]} ≥ ${pivot} → i dừng lại.`,
          {
            lo,
            hi,
            pivotIndex: lo,
            i,
            j,
            compareBadge: {
              index: i,
              text: lt ? `${a[i]} < ${pivot} ✓` : `${a[i]} ≥ ${pivot} ✋`,
              tone: lt ? 'pass' : 'stop',
            },
          }
        );
        if (!lt || i === hi) break;
      }

      // Scan j leftward
      while (true) {
        j--;
        compares++;
        const gt = pivot < a[j];
        snap(
          'qs_scan_j',
          gt
            ? `Quét j = ${j}: a[${j}] = ${a[j]} > ${pivot} → tiếp tục sang trái.`
            : `Quét j = ${j}: a[${j}] = ${a[j]} ≤ ${pivot} → j dừng lại.`,
          {
            lo,
            hi,
            pivotIndex: lo,
            i,
            j,
            compareBadge: {
              index: j,
              text: gt ? `${a[j]} > ${pivot} ✓` : `${a[j]} ≤ ${pivot} ✋`,
              tone: gt ? 'pass' : 'stop',
            },
          }
        );
        if (!gt || j === lo) break;
      }

      if (i >= j) {
        snap('qs_cross_check', `Hai con trỏ đã chạm/vượt nhau (i=${i} ≥ j=${j}) → dừng phân hoạch.`, {
          lo,
          hi,
          pivotIndex: lo,
          i,
          j,
          compareBadge: {
            index: j,
            text: `i ≥ j`,
            tone: 'stop',
          },
        });
        break;
      }

      exch(i, j);
      swaps++;
      snap(
        'qs_swap_ij',
        `Đổi chỗ a[${i}] (${a[j]}) và a[${j}] (${a[i]}) để đưa nhỏ sang trái, lớn sang phải.`,
        {
          lo,
          hi,
          pivotIndex: lo,
          i,
          j,
          swapped: [i, j],
          compareBadge: { index: j, text: `Đổi chỗ`, tone: 'swap' },
          milestone: 'swap',
        }
      );
    }

    if (lo !== j) {
      exch(lo, j);
      swaps++;
    }
    fixed.add(j);
    snap(
      'qs_swap_pivot',
      `Đổi chỗ chốt a[${lo}] với a[${j}]: chốt ${pivot} đã nằm ĐÚNG VỊ TRÍ cuối cùng tại chỉ số ${j}!`,
      {
        lo,
        hi,
        pivotIndex: j,
        i,
        j,
        swapped: lo !== j ? [lo, j] : undefined,
        compareBadge: { index: j, text: `Chốt @${j} ✓`, tone: 'done' },
        milestone: 'swap',
      }
    );

    return j;
  }

  function sort(lo: number, hi: number): void {
    callStack.push({ lo, hi });
    if (hi <= lo) {
      if (lo === hi && lo >= 0 && lo < a.length) {
        fixed.add(lo);
      }
      snap(
        'qs_base',
        `Đoạn [${lo}..${hi}] có ≤ 1 phần tử → dừng đệ quy (đã đúng vị trí).`,
        { lo, hi }
      );
      callStack.pop();
      return;
    }

    snap('qs_call_partition', `Phân hoạch đoạn [${lo}..${hi}] quanh chốt a[${lo}] = ${a[lo]}.`, {
      lo,
      hi,
      pivotIndex: lo,
    });
    const j = partition(lo, hi);

    snap('qs_recurse_left', `Đệ quy sắp xếp nửa trái [${lo}..${j - 1}].`, { lo, hi: j - 1 });
    sort(lo, j - 1);

    snap('qs_recurse_right', `Đệ quy sắp xếp nửa phải [${j + 1}..${hi}].`, { lo: j + 1, hi });
    sort(j + 1, hi);
    callStack.pop();
  }

  sort(0, a.length - 1);

  for (let k = 0; k < a.length; k++) fixed.add(k);
  snap('qs_entry', `Hoàn tất! Mảng đã được sắp xếp tăng dần: [${a.join(', ')}].`, {
    milestone: 'done',
  });

  return steps;
}
