import { HashEntryViz, HashVizState, Step, StepMilestone } from '../viz/types';

export type HashCmd =
  | { type: 'put'; key: string; val: string }
  | { type: 'get'; key: string };

export function parseHashInput(raw: string): {
  mode: 'chaining' | 'probing';
  capacity: number;
  commands: HashCmd[];
} {
  const sections = raw.split('|').map((s) => s.trim());
  let mode: 'chaining' | 'probing' = 'chaining';
  let capacity = 5;
  let cmdText = raw;

  for (const sec of sections) {
    const low = sec.toLowerCase();
    if (low === 'chaining' || low === 'sc') mode = 'chaining';
    else if (low === 'probing' || low === 'lp') mode = 'probing';
    else {
      const mm = sec.match(/^m\s*=\s*(\d+)$/i);
      if (mm) capacity = Number(mm[1]);
      else if (sec) cmdText = sec;
    }
  }

  if (capacity < 3 || capacity > 10) {
    throw new Error('Kích thước bảng M phải nằm trong [3..10].');
  }

  const tokens = cmdText
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error('Hãy nhập lệnh băm (ví dụ: chaining | m=5 | put 12=A, put 7=B, put 22=C, get 7).');
  }

  const commands: HashCmd[] = [];
  for (const tok of tokens) {
    const pm = tok.match(/^(?:put\s+)?([a-zA-Z0-9_-]+)\s*[:=]\s*([a-zA-Z0-9_-]+)$/i);
    const gm = tok.match(/^get\s+([a-zA-Z0-9_-]+)$/i);
    if (pm) commands.push({ type: 'put', key: pm[1], val: pm[2] });
    else if (gm) commands.push({ type: 'get', key: gm[1] });
    else throw new Error(`Lệnh "${tok}" không hợp lệ (dùng "put 12=A" hoặc "get 12").`);
  }

  return { mode, capacity, commands };
}

function simpleHash(key: string, m: number): { raw: number; idx: number } {
  const asNum = Number(key);
  if (Number.isInteger(asNum) && asNum >= 0) {
    return { raw: asNum, idx: asNum % m };
  }
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) & 0x7fffffff;
  }
  return { raw: h, idx: h % m };
}

export function generateHashTableSteps(raw: string): Step<HashVizState>[] {
  const { mode, capacity, commands } = parseHashInput(raw);
  const buckets: HashEntryViz[][] = Array.from({ length: capacity }, () => []);
  const slots: Array<HashEntryViz | null> = Array<HashEntryViz | null>(capacity).fill(null);
  let nextId = 1;
  let collisions = 0;
  let ops = 0;
  const steps: Step<HashVizState>[] = [];

  const snap = (
    line: string,
    message: string,
    extra: {
      hashFormula?: string;
      activeBucket?: number | null;
      probeTrail?: number[];
      collisionAt?: number | null;
      foundAt?: number | null;
      banner?: string;
      milestone?: StepMilestone;
    } = {}
  ) => {
    steps.push({
      line,
      message,
      vars: { mode: mode === 'chaining' ? 'Chaining' : 'Probing', M: capacity, dungDo: collisions },
      counters: { compares: ops, swaps: collisions },
      milestone: extra.milestone,
      state: {
        mode,
        capacity,
        buckets: mode === 'chaining' ? buckets.map((b) => b.map((e) => ({ ...e }))) : undefined,
        slots: mode === 'probing' ? slots.map((s) => (s ? { ...s } : null)) : undefined,
        hashFormula: extra.hashFormula,
        activeBucket: extra.activeBucket,
        probeTrail: extra.probeTrail,
        collisionAt: extra.collisionAt,
        foundAt: extra.foundAt,
        banner: extra.banner,
      },
    });
  };

  snap('ht_hash', `Khởi tạo Bảng băm cỡ M = ${capacity} (${mode === 'chaining' ? 'Separate Chaining' : 'Linear Probing'}).`);

  for (const cmd of commands) {
    ops++;
    const h = simpleHash(cmd.key, capacity);
    const formula = `hash("${cmd.key}") = ${h.raw} % ${capacity} = [${h.idx}]`;

    if (mode === 'chaining') {
      snap('ht_chain_hash', `Băm khóa "${cmd.key}" → vào ngăn [${h.idx}].`, {
        hashFormula: formula,
        activeBucket: h.idx,
      });

      const chain = buckets[h.idx];
      const existing = chain.find((e) => e.key === cmd.key);

      if (cmd.type === 'get') {
        snap(
          'ht_chain_scan',
          existing
            ? `Dò trong chuỗi st[${h.idx}]: tìm thấy "${cmd.key}" → trả về "${existing.val}".`
            : `Dò hết chuỗi st[${h.idx}]: không thấy "${cmd.key}" → trả về null.`,
          {
            hashFormula: formula,
            activeBucket: h.idx,
            foundAt: existing ? h.idx : null,
            milestone: existing ? 'done' : 'error',
          }
        );
      } else if (existing) {
        existing.val = cmd.val;
        snap('ht_chain_scan', `Khóa "${cmd.key}" đã có trong ngăn [${h.idx}] → cập nhật val = "${cmd.val}".`, {
          hashFormula: formula,
          activeBucket: h.idx,
          foundAt: h.idx,
          milestone: 'action',
        });
      } else {
        if (chain.length > 0) collisions++;
        chain.unshift({ id: `hc-${nextId++}`, key: cmd.key, val: cmd.val });
        snap(
          'ht_chain_insert',
          chain.length > 1
            ? `Đụng độ tại ngăn [${h.idx}]! Nối thêm "${cmd.key}:${cmd.val}" vào đầu dây chuyền.`
            : `Ngăn [${h.idx}] đang trống → đặt "${cmd.key}:${cmd.val}" vào st[${h.idx}].`,
          {
            hashFormula: formula,
            activeBucket: h.idx,
            collisionAt: chain.length > 1 ? h.idx : null,
            foundAt: h.idx,
            milestone: chain.length > 1 ? 'swap' : 'action',
          }
        );
      }
    } else {
      // Linear probing
      let idx = h.idx;
      const trail = [idx];
      let stepped = 0;

      while (slots[idx] !== null && slots[idx]!.key !== cmd.key && stepped < capacity) {
        collisions++;
        snap(
          'ht_probe_loop',
          `Đụng độ tại ô [${idx}] (đang chứa "${slots[idx]!.key}") → dò tuyến tính sang (${idx} + 1) % ${capacity}!`,
          {
            hashFormula: formula,
            activeBucket: idx,
            collisionAt: idx,
            probeTrail: [...trail],
            milestone: 'swap',
          }
        );
        idx = (idx + 1) % capacity;
        trail.push(idx);
        stepped++;
      }

      if (cmd.type === 'get') {
        const hit = slots[idx] !== null && slots[idx]!.key === cmd.key;
        snap(
          'ht_probe_hit',
          hit
            ? `get("${cmd.key}"): Tìm thấy tại ô [${idx}] sau ${trail.length} lần kiểm tra → trả về "${slots[idx]!.val}".`
            : `get("${cmd.key}"): Gặp ô trống [${idx}] → chắc chắn không có "${cmd.key}" trong bảng!`,
          {
            hashFormula: formula,
            foundAt: hit ? idx : null,
            probeTrail: [...trail],
            milestone: hit ? 'done' : 'error',
          }
        );
      } else {
        const existing = slots[idx] !== null && slots[idx]!.key === cmd.key;
        if (existing) {
          slots[idx]!.val = cmd.val;
          snap('ht_probe_hit', `Cập nhật khóa "${cmd.key}" tại ô [${idx}] thành "${cmd.val}".`, {
            hashFormula: formula,
            foundAt: idx,
            probeTrail: [...trail],
            milestone: 'action',
          });
        } else if (stepped >= capacity) {
          snap('ht_probe_loop', 'Bảng băm đã đầy hoàn toàn! (Thực tế cần resize 2× trước khi đầy).', {
            hashFormula: formula,
            milestone: 'error',
          });
        } else {
          slots[idx] = { id: `hp-${nextId++}`, key: cmd.key, val: cmd.val };
          snap('ht_probe_place', `Đặt ("${cmd.key}", "${cmd.val}") vào ô trống [${idx}].`, {
            hashFormula: formula,
            foundAt: idx,
            probeTrail: [...trail],
            milestone: 'action',
          });
        }
      }
    }
  }

  return steps;
}
