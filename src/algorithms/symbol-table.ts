import { ArrayVizState, Step } from '../viz/types';

export type StCommand =
  | { type: 'put'; key: number; val: string }
  | { type: 'get'; key: number };

export function parseSymbolTableInput(raw: string): StCommand[] {
  const tokens = raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập lệnh (ví dụ: put 10=A, put 30=C, put 50=E, put 25=B, get 30).');
  }
  if (tokens.length > 10) {
    throw new Error('Tối đa 10 lệnh để bảng hiển thị rõ.');
  }

  const cmds: StCommand[] = [];
  for (const tok of tokens) {
    const putMatch = tok.match(/^(?:put\s+)?(-?\d+)\s*[:=]\s*([a-zA-Z0-9_-]+)$/i);
    const getMatch = tok.match(/^get\s+(-?\d+)$/i);
    if (putMatch) {
      cmds.push({ type: 'put', key: Number(putMatch[1]), val: putMatch[2] });
    } else if (getMatch) {
      cmds.push({ type: 'get', key: Number(getMatch[1]) });
    } else {
      throw new Error(`Lệnh "${tok}" không đúng dạng (dùng "put 25=B" hoặc "get 30").`);
    }
  }
  return cmds;
}

export function generateSymbolTableSteps(raw: string): Step<ArrayVizState>[] {
  const cmds = parseSymbolTableInput(raw);
  const keys: number[] = [];
  const vals: string[] = [];
  const ids: number[] = [];
  let nextId = 1;
  let compares = 0;
  let shifts = 0;
  const steps: Step<ArrayVizState>[] = [];

  const snap = (
    line: string,
    message: string,
    extra: {
      lo?: number;
      hi?: number;
      mid?: number;
      fixed?: number[];
      dimmed?: number[];
      compareBadge?: ArrayVizState['compareBadge'];
      milestone?: Step<ArrayVizState>['milestone'];
    } = {}
  ) => {
    steps.push({
      line,
      message,
      vars: { size: keys.length, lo: extra.lo ?? '-', hi: extra.hi ?? '-', mid: extra.mid ?? '-' },
      counters: { compares, swaps: shifts },
      milestone: extra.milestone,
      state: {
        values: [...keys],
        ids: [...ids],
        secondaryValues: [...vals],
        lo: extra.lo,
        hi: extra.hi,
        mid: extra.mid,
        fixed: extra.fixed ?? [],
        dimmed: extra.dimmed ?? [],
        compareBadge: extra.compareBadge,
      },
    });
  };

  snap('st_rank_init', 'Khởi tạo BinarySearchST rỗng với hai mảng song song keys[] và vals[].');

  const runRank = (key: number): number => {
    let lo = 0;
    let hi = keys.length - 1;
    while (lo <= hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      compares++;
      const cmp = key - keys[mid];
      snap('st_rank_cmp', `rank(${key}): so sánh với keys[${mid}] = ${keys[mid]}.`, {
        lo,
        hi,
        mid,
        compareBadge: {
          index: mid,
          text: cmp < 0 ? `${key} < ${keys[mid]}` : cmp > 0 ? `${key} > ${keys[mid]}` : `${key} == ${keys[mid]} ✓`,
          tone: cmp === 0 ? 'done' : 'pass',
        },
      });
      if (cmp < 0) hi = mid - 1;
      else if (cmp > 0) lo = mid + 1;
      else return mid;
    }
    return lo;
  };

  for (const cmd of cmds) {
    if (cmd.type === 'get') {
      const i = runRank(cmd.key);
      const hit = i < keys.length && keys[i] === cmd.key;
      snap(
        hit ? 'st_get_hit' : 'st_get_miss',
        hit
          ? `get(${cmd.key}): Tìm thấy tại chỉ số ${i}, trả về vals[${i}] = "${vals[i]}".`
          : `get(${cmd.key}): Không có khóa ${cmd.key} trong bảng → trả về null.`,
        {
          fixed: hit ? [i] : [],
          compareBadge: hit ? { index: i, text: `val = ${vals[i]}`, tone: 'done' } : undefined,
          milestone: hit ? 'done' : 'error',
        }
      );
    } else {
      const i = runRank(cmd.key);
      if (i < keys.length && keys[i] === cmd.key) {
        vals[i] = cmd.val;
        snap(
          'st_put_update',
          `put(${cmd.key}, "${cmd.val}"): Khóa ${cmd.key} đã tồn tại tại [${i}] → ghi đè vals[${i}] = "${cmd.val}".`,
          {
            fixed: [i],
            compareBadge: { index: i, text: `Cập nhật ${cmd.val}`, tone: 'done' },
            milestone: 'action',
          }
        );
        continue;
      }

      if (keys.length >= 9) continue;

      keys.splice(i, 0, cmd.key);
      vals.splice(i, 0, cmd.val);
      ids.splice(i, 0, nextId++);
      const movedCount = keys.length - 1 - i;
      shifts += movedCount;

      snap(
        movedCount > 0 ? 'st_put_shift' : 'st_put_insert',
        movedCount > 0
          ? `put(${cmd.key}, "${cmd.val}"): Chưa có khóa ${cmd.key} → dời ${movedCount} phần tử sang phải rồi chèn vào [${i}]!`
          : `put(${cmd.key}, "${cmd.val}"): Chèn ngay vào cuối tại vị trí [${i}].`,
        {
          fixed: [i],
          compareBadge: { index: i, text: `Chèn @${i}`, tone: movedCount > 0 ? 'swap' : 'done' },
          milestone: movedCount > 0 ? 'swap' : 'action',
        }
      );
    }
  }

  return steps;
}
