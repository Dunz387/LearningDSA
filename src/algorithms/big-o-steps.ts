import { ArrayVizState, Step } from '../viz/types';

export function parseBigOInput(raw: string): { mode: 'linear' | 'quad'; arr: number[] } {
  const sections = raw.split('|').map((s) => s.trim());
  let mode: 'linear' | 'quad' = 'linear';
  let arrText = raw;

  for (const sec of sections) {
    const low = sec.toLowerCase();
    if (low === 'linear' || low === 'o(n)') mode = 'linear';
    else if (low === 'quad' || low === 'o(n2)' || low === 'pairs') mode = 'quad';
    else if (sec) arrText = sec;
  }

  const nums = arrText
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (nums.length < 2 || nums.some((n) => !Number.isInteger(n))) {
    throw new Error('Hãy nhập ít nhất 2 số nguyên (ví dụ: linear | 4, 9, 2, 11, 6).');
  }
  if (nums.length > 8) {
    throw new Error('Tối đa 8 phần tử để quan sát rõ sự khác biệt giữa N và N(N-1)/2.');
  }
  return { mode, arr: nums };
}

export function generateBigOSteps(raw: string): Step<ArrayVizState>[] {
  const { mode, arr } = parseBigOInput(raw);
  const ids = arr.map((_, idx) => idx);
  const steps: Step<ArrayVizState>[] = [];
  let compares = 0;

  if (mode === 'linear') {
    let maxVal = arr[0];
    let maxIdx = 0;
    steps.push({
      line: 'bo_linear_init',
      message: `O(N): Khởi tạo max = a[0] = ${maxVal}. Vòng lặp sẽ quét đúng ${arr.length - 1} bước.`,
      vars: { N: arr.length, max: maxVal, i: 0 },
      counters: { compares: 0, swaps: 0 },
      state: { values: [...arr], ids, fixed: [0], i: 0 },
    });

    for (let i = 1; i < arr.length; i++) {
      compares++;
      const updated = arr[i] > maxVal;
      if (updated) {
        maxVal = arr[i];
        maxIdx = i;
      }
      steps.push({
        line: updated ? 'bo_linear_update' : 'bo_linear_loop',
        message: updated
          ? `Bước ${i}: a[${i}] = ${arr[i]} > max cũ → cập nhật max = ${maxVal}.`
          : `Bước ${i}: a[${i}] = ${arr[i]} ≤ ${maxVal} → giữ nguyên max.`,
        vars: { N: arr.length, i, max: maxVal },
        counters: { compares, swaps: 0 },
        milestone: updated ? 'action' : undefined,
        state: {
          values: [...arr],
          ids,
          fixed: [maxIdx],
          i,
          compareBadge: {
            index: i,
            text: updated ? `max = ${maxVal} ✓` : `${arr[i]} ≤ ${maxVal}`,
            tone: updated ? 'done' : 'pass',
          },
        },
      });
    }

    steps.push({
      line: 'bo_linear_done',
      message: `Hoàn tất O(N)! Với N = ${arr.length}, tổng số phép so sánh đúng là ${compares} (tuyến tính).`,
      vars: { N: arr.length, max: maxVal, tongBuoc: compares },
      counters: { compares, swaps: 0 },
      milestone: 'done',
      state: { values: [...arr], ids, fixed: [maxIdx] },
    });
  } else {
    let count = 0;
    steps.push({
      line: 'bo_quad_init',
      message: `O(N²): Đếm cặp bằng nhau trên N = ${arr.length} phần tử → sẽ cần ${
        (arr.length * (arr.length - 1)) / 2
      } phép kiểm tra cặp.`,
      vars: { N: arr.length, count: 0 },
      counters: { compares: 0, swaps: 0 },
      state: { values: [...arr], ids, fixed: [] },
    });

    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        compares++;
        const same = arr[i] === arr[j];
        if (same) count++;
        steps.push({
          line: same ? 'bo_quad_match' : 'bo_quad_inner',
          message: same
            ? `Cặp (${i}, ${j}): a[${i}] == a[${j}] == ${arr[i]} → tăng count = ${count}!`
            : `Xét cặp (${i}, ${j}): ${arr[i]} ≠ ${arr[j]}.`,
          vars: { N: arr.length, i, j, count },
          counters: { compares, swaps: count },
          milestone: same ? 'swap' : undefined,
          state: {
            values: [...arr],
            ids,
            fixed: [],
            i,
            j,
            compareBadge: same ? { index: j, text: `Khớp (${i},${j})!`, tone: 'done' } : undefined,
          },
        });
      }
    }

    steps.push({
      line: 'bo_quad_done',
      message: `Hoàn tất O(N²)! Với N = ${arr.length}, đã phải duyệt tới N(N-1)/2 = ${compares} cặp.`,
      vars: { N: arr.length, count, tongCap: compares },
      counters: { compares, swaps: count },
      milestone: 'done',
      state: { values: [...arr], ids, fixed: arr.map((_, idx) => idx) },
    });
  }

  return steps;
}
