import { ArrayVizState, Step, StepMilestone } from '../viz/types';
import { parseQuicksortInput } from './quicksort';

export function parseMergesortInput(raw: string): number[] {
  return parseQuicksortInput(raw);
}

export function generateMergesortSteps(inputArr: number[]): Step<ArrayVizState>[] {
  const a = [...inputArr];
  const ids = a.map((_, idx) => idx);
  const auxVal = [...a];
  const auxId = [...ids];
  const callStack: Array<{ lo: number; hi: number }> = [];
  const fixed = new Set<number>();
  const steps: Step<ArrayVizState>[] = [];
  let compares = 0;
  let swaps = 0;

  const snap = (
    line: string,
    message: string,
    extra: {
      lo?: number;
      hi?: number;
      i?: number;
      j?: number;
      swapped?: [number, number];
      compareBadge?: ArrayVizState['compareBadge'];
      milestone?: StepMilestone;
    } = {}
  ) => {
    steps.push({
      line,
      message,
      vars: {
        lo: extra.lo ?? '-',
        hi: extra.hi ?? '-',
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
        i: extra.i,
        j: extra.j,
        swapped: extra.swapped,
        fixed: Array.from(fixed).sort((x, y) => x - y),
        compareBadge: extra.compareBadge,
        callStack: callStack.map((f) => ({ ...f })),
      },
    });
  };

  snap('mg_alloc', `Cấp phát mảng phụ aux[] một lần duy nhất kích thước ${a.length}.`);
  snap('mg_entry', `Gọi Merge.sort(a, aux, 0, ${a.length - 1}).`);

  function merge(lo: number, mid: number, hi: number): void {
    for (let k = lo; k <= hi; k++) {
      auxVal[k] = a[k];
      auxId[k] = ids[k];
    }
    snap('mg_copy', `Chép đoạn [${lo}..${hi}] vào aux[] để bắt đầu gộp 2 nửa [${lo}..${mid}] và [${mid + 1}..${hi}].`, {
      lo,
      hi,
    });

    let i = lo;
    let j = mid + 1;
    for (let k = lo; k <= hi; k++) {
      let pickedVal: number;
      let pickedId: number;
      let line = 'mg_pick_left';
      let note = '';

      if (i > mid) {
        pickedVal = auxVal[j];
        pickedId = auxId[j];
        j++;
        line = 'mg_take_right';
        note = `Nửa trái đã hết → lấy ${pickedVal} từ nửa phải đặt vào a[${k}].`;
      } else if (j > hi) {
        pickedVal = auxVal[i];
        pickedId = auxId[i];
        i++;
        line = 'mg_take_left';
        note = `Nửa phải đã hết → lấy ${pickedVal} từ nửa trái đặt vào a[${k}].`;
      } else {
        compares++;
        if (auxVal[j] < auxVal[i]) {
          pickedVal = auxVal[j];
          pickedId = auxId[j];
          j++;
          line = 'mg_pick_right';
          note = `So sánh: phải (${pickedVal}) < trái (${auxVal[i]}) → chọn ${pickedVal} đặt vào a[${k}].`;
        } else {
          pickedVal = auxVal[i];
          pickedId = auxId[i];
          i++;
          line = 'mg_pick_left';
          note = `So sánh: trái (${pickedVal}) ≤ phải (${auxVal[j]}) → chọn ${pickedVal} giữ ổn định tại a[${k}].`;
        }
      }

      a[k] = pickedVal;
      ids[k] = pickedId;
      swaps++;
      const isFinalMerge = lo === 0 && hi === a.length - 1;
      if (isFinalMerge) fixed.add(k);

      snap(line, note, {
        lo,
        hi,
        i: i <= mid ? i : undefined,
        j: j <= hi ? j : undefined,
        compareBadge: { index: k, text: `→ ${pickedVal}`, tone: 'done' },
        milestone: 'swap',
      });
    }
  }

  function sort(lo: number, hi: number): void {
    callStack.push({ lo, hi });
    if (hi <= lo) {
      snap('mg_base', `Đoạn [${lo}..${hi}] còn ≤ 1 phần tử → đã có thứ tự.`, { lo, hi });
      callStack.pop();
      return;
    }
    const mid = lo + Math.floor((hi - lo) / 2);
    snap('mg_mid', `Chia đoạn [${lo}..${hi}] tại mid = ${mid} thành [${lo}..${mid}] và [${mid + 1}..${hi}].`, {
      lo,
      hi,
    });
    sort(lo, mid);
    sort(mid + 1, hi);
    snap('mg_call_merge', `Trộn 2 nửa đã xếp [${lo}..${mid}] và [${mid + 1}..${hi}].`, { lo, hi });
    merge(lo, mid, hi);
    callStack.pop();
  }

  sort(0, a.length - 1);
  for (let k = 0; k < a.length; k++) fixed.add(k);
  snap('mg_entry', `Hoàn tất Mergesort! Mảng đã sắp xếp ổn định: [${a.join(', ')}].`, {
    milestone: 'done',
  });

  return steps;
}
