import hljs from 'highlight.js/lib/core';
import java from 'highlight.js/lib/languages/java';

hljs.registerLanguage('java', java);

const RAW_JAVA_MODULES = import.meta.glob('../../content/code/*.java', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const JAVA_FILES = new Map<string, string>();
for (const [path, content] of Object.entries(RAW_JAVA_MODULES)) {
  const filename = path.split('/').pop() ?? path;
  JAVA_FILES.set(filename, content);
}

export interface CodeBlockSection {
  id: string;
  title: string;
  startLine: number;
  lines: string[];
  explanation: string;
}

export interface ParsedJavaFile {
  filename: string;
  cleanCode: string;
  lines: string[];
  labelMap: Record<string, number>;
  blocks: CodeBlockSection[];
}

export function getRawJavaFile(filename: string): string | undefined {
  return JAVA_FILES.get(filename);
}

export function listJavaFiles(): string[] {
  return Array.from(JAVA_FILES.keys());
}

/**
 * Parses a .java file:
 * - Lines starting with `//@block:<id> <title>` start a walkthrough block.
 * - Lines starting with `//@explain: <text>` attach Vietnamese explanation to the current block (multi-line supported if repeated).
 * - Trailing `//@<label>` on a code line registers `label -> 1-based line number` in the clean output.
 */
export function parseJavaSource(raw: string, filename = 'Code.java'): ParsedJavaFile {
  const rawLines = raw.replace(/\r\n/g, '\n').split('\n');
  const cleanLines: string[] = [];
  const labelMap: Record<string, number> = {};
  const blocks: CodeBlockSection[] = [];

  let currentBlock: CodeBlockSection | null = null;

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('//@block:')) {
      const rest = trimmed.slice('//@block:'.length).trim();
      const spaceIdx = rest.indexOf(' ');
      const id = spaceIdx === -1 ? rest : rest.slice(0, spaceIdx);
      const title = spaceIdx === -1 ? rest : rest.slice(spaceIdx + 1).trim();
      currentBlock = {
        id,
        title,
        startLine: cleanLines.length + 1,
        lines: [],
        explanation: '',
      };
      blocks.push(currentBlock);
      continue;
    }

    if (trimmed.startsWith('//@explain:')) {
      const text = trimmed.slice('//@explain:'.length).trim();
      if (currentBlock) {
        currentBlock.explanation = currentBlock.explanation
          ? `${currentBlock.explanation} ${text}`
          : text;
      }
      continue;
    }

    // Check inline trailing //@label
    let lineText = rawLine;
    const markerMatch = rawLine.match(/\s*\/\/@([a-zA-Z0-9_-]+)\s*$/);
    if (markerMatch) {
      const label = markerMatch[1];
      lineText = rawLine.slice(0, markerMatch.index);
      const lineNum = cleanLines.length + 1;
      labelMap[label] = lineNum;
    }

    cleanLines.push(lineText);
    if (currentBlock) {
      currentBlock.lines.push(lineText);
    }
  }

  // Trim trailing blank line from individual blocks for cleaner cards
  for (const blk of blocks) {
    while (blk.lines.length > 0 && blk.lines[blk.lines.length - 1].trim() === '') {
      blk.lines.pop();
    }
  }

  return {
    filename,
    cleanCode: cleanLines.join('\n'),
    lines: cleanLines,
    labelMap,
    blocks: blocks.filter((b) => b.lines.length > 0),
  };
}

export function getParsedJavaFile(filename: string): ParsedJavaFile | undefined {
  const raw = JAVA_FILES.get(filename);
  if (raw === undefined) return undefined;
  return parseJavaSource(raw, filename);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightJavaLine(line: string): string {
  if (!line) return '&nbsp;';
  try {
    return hljs.highlight(line, { language: 'java', ignoreIllegals: true }).value || '&nbsp;';
  } catch {
    return escapeHtml(line);
  }
}

export function renderCodeCard(
  lines: string[],
  options: {
    title: string;
    startLine?: number;
    activeLine?: number;
    showCopy?: boolean;
  }
): HTMLElement {
  const startLine = options.startLine ?? 1;
  const card = document.createElement('div');
  card.className = 'code-card';

  const header = document.createElement('div');
  header.className = 'code-header';

  const titleSpan = document.createElement('span');
  titleSpan.textContent = options.title;
  header.appendChild(titleSpan);

  if (options.showCopy !== false) {
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'code-copy-btn';
    copyBtn.textContent = 'Sao chép Java';
    copyBtn.addEventListener('click', async () => {
      const codeText = lines.join('\n');
      try {
        await navigator.clipboard.writeText(codeText);
        copyBtn.textContent = 'Đã sao chép';
      } catch {
        copyBtn.textContent = 'Đã chọn';
      }
      setTimeout(() => {
        copyBtn.textContent = 'Sao chép Java';
      }, 1600);
    });
    header.appendChild(copyBtn);
  }

  card.appendChild(header);

  const body = document.createElement('div');
  body.className = 'code-lines';

  lines.forEach((line, idx) => {
    const lineNum = startLine + idx;
    const row = document.createElement('div');
    row.className = 'code-line' + (options.activeLine === lineNum ? ' active-line' : '');
    row.dataset.line = String(lineNum);

    const ln = document.createElement('span');
    ln.className = 'code-ln';
    ln.textContent = String(lineNum);

    const src = document.createElement('span');
    src.className = 'code-src';
    src.innerHTML = highlightJavaLine(line);

    row.appendChild(ln);
    row.appendChild(src);
    body.appendChild(row);
  });

  card.appendChild(body);
  return card;
}

export function renderCodeWalkthrough(filename: string): HTMLElement {
  const parsed = getParsedJavaFile(filename);
  const wrapper = document.createElement('div');
  wrapper.className = 'codewalk-wrapper';

  if (!parsed) {
    wrapper.innerHTML = `<div class="callout callout-pitfall">Không tìm thấy file Java: <code>${escapeHtml(filename)}</code></div>`;
    return wrapper;
  }

  if (parsed.blocks.length === 0) {
    wrapper.appendChild(
      renderCodeCard(parsed.lines, {
        title: parsed.filename,
        startLine: 1,
        showCopy: true,
      })
    );
    return wrapper;
  }

  for (const blk of parsed.blocks) {
    const blockBox = document.createElement('div');
    blockBox.className = 'codewalk-block';

    blockBox.appendChild(
      renderCodeCard(blk.lines, {
        title: `${parsed.filename} — ${blk.title}`,
        startLine: blk.startLine,
        showCopy: false,
      })
    );

    if (blk.explanation) {
      const exp = document.createElement('div');
      exp.className = 'codewalk-explain';
      exp.innerHTML = `<strong>Giải thích:</strong> ${escapeHtml(blk.explanation)}`;
      blockBox.appendChild(exp);
    }

    wrapper.appendChild(blockBox);
  }

  const fullDetails = document.createElement('details');
  fullDetails.className = 'codewalk-full-details';
  const summary = document.createElement('summary');
  summary.textContent = `Xem toàn bộ mã nguồn ${parsed.filename} (sẵn sàng sao chép)`;
  fullDetails.appendChild(summary);
  fullDetails.appendChild(
    renderCodeCard(parsed.lines, {
      title: `${parsed.filename} (Đầy đủ)`,
      startLine: 1,
      showCopy: true,
    })
  );
  wrapper.appendChild(fullDetails);

  return wrapper;
}
