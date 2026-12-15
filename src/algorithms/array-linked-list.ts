import { ArrayVizState, Step } from '../viz/types';

export function parseArrayListInput(raw: string): { arr: number[]; pos: number; val: number } {
  const sections = raw.split('|').map((s) => s.trim());
  let arrText = sections[0] ?? '';
  let pos = 0;
  let val = 99;

  for (const sec of sections) {
    const pm = sec.match(/^pos\s*=\s*(\d+)$/i);
    const vm = sec.match(/^val\s*=\s*(-?\d+)$/i);
    if (pm) pos = Number(pm[1]);
    else if (vm) val = Number(vm[1]);
    else if (sec) arrText = sec;
  }

  const nums = arrText
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (nums.length < 2 || nums.some((n) => !Number.isInteger(n))) {
    throw new Error('Hãy nhập mảng số nguyên (ví dụ: 10, 20, 30, 40 | pos=0 | val=99).');
  }
  if (nums.length > 7) {
    throw new Error('Tối đa 7 phần tử để hiển thị cả Mảng và Linked List rõ ràng.');
  }
  if (pos < 0 || pos > nums.length) {
    throw new Error(`Vị trí pos phải nằm trong [0..${nums.length}].`);
  }
  return { arr: nums, pos, val };
}

export function generateArrayListSteps(raw: string): Step<ArrayVizState>[] {
  const { arr, pos, val } = parseArrayListInput(raw);
  const steps: Step<ArrayVizState>[] = [];
  const baseIds = arr.map((_, idx) => idx + 1);
  const listItems = arr.map((v, idx) => ({ id: `ln-${idx + 1}`, value: String(v) }));
  let shifts = 0;

  // Show Array shifting step-by-step vs Linked List O(1) insert
  const curArr = [...arr, 0]; // extra slot at end
  const curIds = [...baseIds, 999];

  steps.push({
    line: 'al_arr_shift',
    message: `Chuẩn bị chèn ${val} vào vị trí pos = ${pos}. Mảng có ${arr.length} phần tử đang chứa (ô cuối đang trống).`,
    vars: { pos, val, dichChuyen: 0 },
    counters: { compares: 0, swaps: 0 },
    state: {
      values: [...curArr],
      ids: [...curIds],
      fixed: [],
      dimmed: [arr.length],
      i: pos,
      linkedView: {
        items: listItems.map((x) => ({ ...x })),
        opLabel: 'Linked List ban đầu:',
      },
    },
  });

  for (let i = arr.length; i > pos; i--) {
    curArr[i] = curArr[i - 1];
    curIds[i] = curIds[i - 1];
    shifts++;
    steps.push({
      line: 'al_arr_shift',
      message: `Mảng phải dời a[${i - 1}] (${curArr[i - 1]}) sang phải 1 ô tới [${i}] để nhường chỗ (O(N)).`,
      vars: { i, pos, dichChuyen: shifts },
      counters: { compares: 0, swaps: shifts },
      milestone: 'swap',
      state: {
        values: [...curArr],
        ids: [...curIds],
        fixed: [],
        i,
        swapped: [i - 1, i],
        compareBadge: { index: i, text: `Dời phải`, tone: 'swap' },
        linkedView: {
          items: listItems.map((x) => ({ ...x })),
          opLabel: 'Linked List chưa cần chạm vào bất kỳ nút nào...',
        },
      },
    });
  }

  curArr[pos] = val;
  curIds[pos] = 888;
  steps.push({
    line: 'al_arr_write',
    message: `Ghi giá trị ${val} vào a[${pos}]. Mảng đã tốn ${shifts} lần dời dữ liệu!`,
    vars: { pos, val, dichChuyen: shifts },
    counters: { compares: 0, swaps: shifts },
    milestone: 'action',
    state: {
      values: [...curArr],
      ids: [...curIds],
      fixed: [pos],
      compareBadge: { index: pos, text: `Ghi ${val}`, tone: 'done' },
      linkedView: {
        items: listItems.map((x) => ({ ...x })),
        opLabel: 'Bây giờ xem Linked List làm việc tương tự:',
      },
    },
  });

  // Linked list splice at pos in O(1) once located
  const nextList = [...listItems];
  nextList.splice(pos, 0, { id: 'ln-new', value: String(val) });
  steps.push({
    line: 'al_list_link',
    message: `Trên Linked List: chỉ tạo 1 Node(${val}) và nối lại 2 con trỏ next — KHÔNG một nút nào khác phải di chuyển trong RAM!`,
    vars: { pos, val, phepNoi: 2 },
    counters: { compares: 0, swaps: shifts },
    milestone: 'done',
    state: {
      values: [...curArr],
      ids: [...curIds],
      fixed: [pos],
      linkedView: {
        items: nextList,
        highlightIdx: pos,
        opLabel: `Linked List: chèn ${val} vào vị trí ${pos} chỉ bằng nối con trỏ!`,
      },
    },
  });

  return steps;
}
