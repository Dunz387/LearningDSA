import { ArrayVizState, Step, StepMilestone } from '../viz/types';

export function parseElementarySortInput(raw: string): {
  mode: 'selection' | 'insertion';
  arr: number[];
} {
  const sections = raw.split('|').map((s) => s.trim());
  let mode: 'selection' | 'insertion' = 'selection';
  let arrText = raw;

  for (const sec of sections) {
    const low = sec.toLowerCase();
    if (low === 'selection' || low === 'sel') mode = 'selection';
    else if (low === 'insertion' || low === 'ins') mode = 'insertion';
    else if (sec) arrText = sec;
  }

  const nums = arrText
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (nums.length < 2 || nums.some((n) => !Number.isInteger(n))) {
    throw new Error('Hãy nhập ít nhất 2 số nguyên (ví dụ: selection | 7, 3, 9, 1, 5, 2).');
  }
  if (nums.length > 12) {
    throw new Error('Tối đa 12 phần tử để hiển thị rõ.');
  }

  return { mode, arr: nums };
}

export function generateElementarySortSteps(raw: string): Step<ArrayVizState>[] {
  const { mode, arr } = parseElementarySortInput(raw);
  const a = [...arr];
  const ids = a.map((_, idx) => idx);
  const n = a.length;
  const steps: Step<ArrayVizState>[] = [];
  const fixed = new Set<number>();
  let compares = 0;
  let swaps = 0;

  const exch = (x: number, y: number) => {
    const tv = a[x];
    a[x] = a[y];
    a[y] = tv;
    const ti = ids[x];
    ids[x] = ids[y];
    ids[y] = ti;
  };

  const snap = (
    line: string,
    message: string,
    extra: {
      i?: number;
      j?: number;
      pivotIndex?: number;
      swapped?: [number, number];
      compareBadge?: ArrayVizState['compareBadge'];
      milestone?: StepMilestone;
    } = {}
  ) => {
    steps.push({
      line,
      message,
      vars: {
        mode: mode === 'selection' ? 'Selection' : 'Insertion',
        i: extra.i ?? '-',
        j: extra.j ?? '-',
      },
      counters: { compares, swaps },
      milestone: extra.milestone,
      state: {
        values: [...a],
        ids: [...ids],
        lo: mode === 'selection' ? extra.i : 0,
        hi: mode === 'selection' ? n - 1 : extra.i,
        i: extra.i,
        j: extra.j,
        pivotIndex: extra.pivotIndex,
        swapped: extra.swapped,
        fixed: Array.from(fixed).sort((x, y) => x - y),
        compareBadge: extra.compareBadge,
      },
    });
  };

  if (mode === 'selection') {
    snap('sel_outer', `Selection Sort: Bắt đầu tìm phần tử nhỏ nhất đưa dần về đầu mảng [${a.join(', ')}].`);

    for (let i = 0; i < n; i++) {
      let min = i;
      snap('sel_init_min', `Lượt i = ${i}: tạm coi min = a[${i}] = ${a[i]}.`, {
        i,
        pivotIndex: min,
      });

      for (let j = i + 1; j < n; j++) {
        compares++;
        const better = a[j] < a[min];
        if (better) min = j;
        snap(
          better ? 'sel_update_min' : 'sel_compare',
          better
            ? `a[${j}] (${a[j]}) < min cũ → cập nhật min tại chỉ số ${min}!`
            : `So sánh a[${j}] (${a[j]}) ≥ ${a[min]} → giữ min = @${min}.`,
          {
            i,
            j,
            pivotIndex: min,
            compareBadge: {
              index: j,
              text: better ? `min mới @${j}!` : `${a[j]} ≥ ${a[min]}`,
              tone: better ? 'done' : 'pass',
            },
          }
        );
      }

      if (min !== i) {
        exch(i, min);
        swaps++;
      }
      fixed.add(i);
      snap(
        'sel_swap',
        `Đổi a[${i}] và min @${min} → vị trí ${i} đã cố định giá trị ${a[i]}!`,
        {
          i,
          swapped: min !== i ? [i, min] : undefined,
          compareBadge: { index: i, text: `Xong @${i} ✓`, tone: min !== i ? 'swap' : 'done' },
          milestone: 'swap',
        }
      );
    }
    snap('sel_outer', `Hoàn tất Selection Sort! Mảng đã sắp xếp: [${a.join(', ')}].`, {
      milestone: 'done',
    });
  } else {
    fixed.add(0);
    snap('ins_outer', `Insertion Sort: Coi phần tử đầu a[0] = ${a[0]} là đoạn đã sắp xếp.`, {
      i: 0,
    });

    for (let i = 1; i < n; i++) {
      snap('ins_outer', `Xét a[${i}] = ${a[i]} để chèn lùi vào đoạn [0..${i - 1}] bên trái.`, {
        i,
        j: i,
      });

      for (let j = i; j > 0; j--) {
        compares++;
        const needSwap = a[j] < a[j - 1];
        if (needSwap) {
          exch(j, j - 1);
          swaps++;
          snap(
            'ins_swap',
            `Vì ${a[j - 1]} < ${a[j]}, đổi chỗ a[${j}] và a[${j - 1}] để tiến sang trái.`,
            {
              i,
              j: j - 1,
              swapped: [j - 1, j],
              compareBadge: { index: j - 1, text: `Chèn lùi ←`, tone: 'swap' },
              milestone: 'swap',
            }
          );
        } else {
          snap(
            'ins_compare',
            `Dừng sớm! Vì a[${j}] (${a[j]}) ≥ a[${j - 1}] (${a[j - 1]}), đã đứng đúng vị trí tương đối.`,
            {
              i,
              j,
              compareBadge: { index: j, text: `${a[j]} ≥ ${a[j - 1]} ✋`, tone: 'pass' },
            }
          );
          break;
        }
      }
      fixed.add(i);
    }

    snap('ins_outer', `Hoàn tất Insertion Sort! Mảng đã sắp xếp: [${a.join(', ')}].`, {
      milestone: 'done',
    });
  }

  return steps;
}
