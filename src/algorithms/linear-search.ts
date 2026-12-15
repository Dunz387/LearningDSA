import { ArrayVizState, Step } from '../viz/types';

export function parseLinearSearchInput(raw: string): { arr: number[]; target: number } {
  const sections = raw.split('|').map((s) => s.trim());
  let arrText = sections[0] ?? '';
  let target = 23;

  for (const sec of sections) {
    const m = sec.match(/^(?:t|target|key)\s*=\s*(-?\d+)$/i);
    if (m) target = Number(m[1]);
    else if (sec) arrText = sec;
  }

  const nums = arrText
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (nums.length === 0 || nums.some((n) => !Number.isInteger(n))) {
    throw new Error('Hãy nhập danh sách số nguyên (ví dụ: 14, 7, 23, 5, 19 | target=23).');
  }
  if (nums.length > 12) {
    throw new Error('Tối đa 12 phần tử để hiển thị rõ.');
  }
  return { arr: nums, target };
}

export function generateLinearSearchSteps(raw: string): Step<ArrayVizState>[] {
  const { arr, target } = parseLinearSearchInput(raw);
  const ids = arr.map((_, i) => i);
  const steps: Step<ArrayVizState>[] = [];
  let compares = 0;

  steps.push({
    line: 'ls_loop',
    message: `Bắt đầu tìm giá trị target = ${target} trên mảng ${arr.length} phần tử từ chỉ số i = 0.`,
    vars: { target, i: 0, 'a[i]': arr[0] },
    counters: { compares: 0, swaps: 0 },
    state: { values: [...arr], ids, fixed: [], i: 0 },
  });

  for (let i = 0; i < arr.length; i++) {
    compares++;
    const match = arr[i] === target;
    steps.push({
      line: 'ls_check',
      message: match
        ? `Kiểm tra a[${i}] = ${arr[i]} == ${target} → Đã tìm thấy!`
        : `Kiểm tra a[${i}] = ${arr[i]} ≠ ${target} → đi tiếp sang ô kế.`,
      vars: { target, i, 'a[i]': arr[i] },
      counters: { compares, swaps: 0 },
      milestone: match ? 'done' : undefined,
      state: {
        values: [...arr],
        ids,
        fixed: match ? [i] : [],
        i,
        compareBadge: {
          index: i,
          text: match ? `${arr[i]} == ${target} ✓` : `${arr[i]} ≠ ${target}`,
          tone: match ? 'done' : 'stop',
        },
      },
    });

    if (match) {
      steps.push({
        line: 'ls_found',
        message: `Trả về chỉ số ${i} (mất ${compares} lần so sánh).`,
        vars: { target, ketQua: i },
        counters: { compares, swaps: 0 },
        milestone: 'done',
        state: {
          values: [...arr],
          ids,
          fixed: [i],
          compareBadge: { index: i, text: `Trả về ${i}`, tone: 'done' },
        },
      });
      return steps;
    }
  }

  steps.push({
    line: 'ls_not_found',
    message: `Đã quét hết toàn bộ ${arr.length} phần tử mà không thấy ${target} → trả về -1.`,
    vars: { target, ketQua: -1 },
    counters: { compares, swaps: 0 },
    milestone: 'error',
    state: {
      values: [...arr],
      ids,
      fixed: [],
      dimmed: arr.map((_, idx) => idx),
    },
  });

  return steps;
}
