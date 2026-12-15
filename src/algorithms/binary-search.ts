import { ArrayVizState, Step } from '../viz/types';

export function parseBinarySearchInput(raw: string): { arr: number[]; key: number } {
  const sections = raw.split('|').map((s) => s.trim());
  let arrText = sections[0] ?? '';
  let key = 23;

  for (const sec of sections) {
    const m = sec.match(/^(?:key|k|target|t)\s*=\s*(-?\d+)$/i);
    if (m) key = Number(m[1]);
    else if (sec) arrText = sec;
  }

  const nums = arrText
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (nums.length === 0 || nums.some((n) => !Number.isInteger(n))) {
    throw new Error('Hãy nhập mảng số nguyên đã sắp xếp (ví dụ: 2, 5, 8, 12, 16, 23, 38, 56, 72 | key=23).');
  }
  if (nums.length > 13) {
    throw new Error('Tối đa 13 phần tử để hiển thị rõ.');
  }
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < nums[i - 1]) {
      throw new Error('Tìm kiếm nhị phân yêu cầu mảng PHẢI ĐƯỢC SẮP XẾP TĂNG DẦN!');
    }
  }
  return { arr: nums, key };
}

export function generateBinarySearchSteps(raw: string): Step<ArrayVizState>[] {
  const { arr, key } = parseBinarySearchInput(raw);
  const ids = arr.map((_, i) => i);
  const steps: Step<ArrayVizState>[] = [];
  let compares = 0;

  let lo = 0;
  let hi = arr.length - 1;

  const getDimmed = (l: number, h: number) =>
    arr.map((_, idx) => idx).filter((idx) => idx < l || idx > h);

  steps.push({
    line: 'bs_init',
    message: `Khởi tạo tìm key = ${key} trên đoạn [0..${hi}] (${arr.length} phần tử đã sắp xếp).`,
    vars: { key, lo, hi, mid: '-' },
    counters: { compares: 0, swaps: 0 },
    state: { values: [...arr], ids, lo, hi, fixed: [], dimmed: [] },
  });

  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    compares++;
    steps.push({
      line: 'bs_mid',
      message: `Tính mid = ${mid} → giá trị chính giữa a[${mid}] = ${arr[mid]}. So sánh với key = ${key}.`,
      vars: { key, lo, hi, mid, 'a[mid]': arr[mid] },
      counters: { compares, swaps: 0 },
      state: {
        values: [...arr],
        ids,
        lo,
        hi,
        mid,
        fixed: [],
        dimmed: getDimmed(lo, hi),
        compareBadge: {
          index: mid,
          text:
            key < arr[mid]
              ? `${key} < ${arr[mid]}`
              : key > arr[mid]
                ? `${key} > ${arr[mid]}`
                : `${key} == ${arr[mid]} ✓`,
          tone: key === arr[mid] ? 'done' : 'pass',
        },
      },
    });

    if (key < arr[mid]) {
      hi = mid - 1;
      steps.push({
        line: 'bs_go_left',
        message: `Vì ${key} < a[${mid}] (${arr[mid]}), loại bỏ toàn bộ nửa phải! Thu hẹp còn [${lo}..${hi}].`,
        vars: { key, lo, hi, mid },
        counters: { compares, swaps: 0 },
        milestone: 'action',
        state: {
          values: [...arr],
          ids,
          lo,
          hi,
          fixed: [],
          dimmed: getDimmed(lo, hi),
        },
      });
    } else if (key > arr[mid]) {
      lo = mid + 1;
      steps.push({
        line: 'bs_go_right',
        message: `Vì ${key} > a[${mid}] (${arr[mid]}), loại bỏ toàn bộ nửa trái! Thu hẹp còn [${lo}..${hi}].`,
        vars: { key, lo, hi, mid },
        counters: { compares, swaps: 0 },
        milestone: 'action',
        state: {
          values: [...arr],
          ids,
          lo,
          hi,
          fixed: [],
          dimmed: getDimmed(lo, hi),
        },
      });
    } else {
      steps.push({
        line: 'bs_found',
        message: `Tìm thấy ${key} tại chỉ số mid = ${mid} chỉ sau ${compares} phép so sánh!`,
        vars: { key, lo, hi, mid, ketQua: mid },
        counters: { compares, swaps: 0 },
        milestone: 'done',
        state: {
          values: [...arr],
          ids,
          fixed: [mid],
          dimmed: arr.map((_, idx) => idx).filter((idx) => idx !== mid),
          compareBadge: { index: mid, text: `Thấy @${mid} ✓`, tone: 'done' },
        },
      });
      return steps;
    }
  }

  steps.push({
    line: 'bs_not_found',
    message: `lo (${lo}) > hi (${hi}) — không tìm thấy ${key} trong mảng! Trả về -1.`,
    vars: { key, lo, hi, ketQua: -1 },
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
