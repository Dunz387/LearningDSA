import MarkdownIt from 'markdown-it';
import container from 'markdown-it-container';
import { parse as parseYaml } from 'yaml';
import { lookupGlossary } from '../../content/glossary';
import { icon, IconName } from '../components/icons';
import { foldVietnamese } from '../services/search';
import type { TocItem } from '../layout/shell';

export interface LessonFrontmatter {
  id: string;
  title: string;
  chapter: string;
  pdf: string;
  order: number;
}

export interface RenderedLessonContent {
  frontmatter: LessonFrontmatter;
  html: string;
  toc: TocItem[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugifyHeading(text: string): string {
  const base = foldVietnamese(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'muc';
}

/** Replace [[term]] and [[term|display]] outside fenced code blocks and inline code. */
export function replaceGlossaryTokens(markdown: string): string {
  const lines = markdown.split('\n');
  let inFence = false;
  const out: string[] = [];

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    // Protect inline backtick code spans
    const segments = line.split(/(`[^`]*`)/g);
    const rebuilt = segments
      .map((seg, i) => {
        if (i % 2 === 1) return seg;
        return seg.replace(/\[\[([^\]]+)\]\]/g, (_full, inner: string) => {
          const [rawKey, rawDisplay] = inner.split('|');
          const key = rawKey.trim();
          const display = (rawDisplay ?? rawKey).trim();
          const entry = lookupGlossary(key);
          const titleAttr = entry ? `${entry.vi} (${entry.en}): ${entry.shortDef}` : display;
          return `<button type="button" class="glossary-term" data-term="${escapeHtml(key)}" title="${escapeHtml(titleAttr)}">${escapeHtml(display)}</button>`;
        });
      })
      .join('');
    out.push(rebuilt);
  }

  return out.join('\n');
}

const CALLOUT_DEFS: Array<{ name: string; defaultTitle: string; cssClass: string; iconName: IconName }> = [
  { name: 'prereq', defaultTitle: 'Bạn cần biết trước', cssClass: 'callout-prereq', iconName: 'bookmark' },
  { name: 'goals', defaultTitle: 'Mục tiêu bài học', cssClass: 'callout-goals', iconName: 'target' },
  { name: 'why', defaultTitle: 'Tại sao cần cấu trúc này', cssClass: 'callout-why', iconName: 'lightbulb' },
  { name: 'trace', defaultTitle: 'Chạy tay trên giấy', cssClass: 'callout-trace', iconName: 'pencil' },
  { name: 'compare', defaultTitle: 'So sánh nhanh', cssClass: 'callout-compare', iconName: 'scale' },
  { name: 'pitfall', defaultTitle: 'Lỗi thường gặp', cssClass: 'callout-pitfall', iconName: 'alert-triangle' },
];

function createMarkdownParser(toc: TocItem[]): MarkdownIt {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: false,
  });

  // Auto id + collect <h2> headings for right-hand TOC
  const usedIds = new Set<string>();
  const defaultHeadingOpen =
    md.renderer.rules.heading_open ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

  md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    if (token.tag === 'h2') {
      const inlineToken = tokens[idx + 1];
      const headingText = inlineToken?.content ?? '';
      let slug = slugifyHeading(headingText);
      let suffix = 2;
      while (usedIds.has(slug)) {
        slug = `${slug}-${suffix++}`;
      }
      usedIds.add(slug);
      token.attrSet('id', slug);
      toc.push({ id: slug, text: headingText });
    }
    return defaultHeadingOpen(tokens, idx, options, env, self);
  };

  for (const def of CALLOUT_DEFS) {
    md.use(container, def.name, {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      render(tokens: any[], idx: number) {
        if (tokens[idx].nesting === 1) {
          const info = tokens[idx].info.trim().slice(def.name.length).trim();
          const title = info || def.defaultTitle;
          return `<div class="callout ${def.cssClass}"><div class="callout-title"><span class="callout-icon">${icon(def.iconName, 16)}</span><span>${escapeHtml(title)}</span></div>\n`;
        }
        return '</div>\n';
      },
    });
  }

  // Self-closing or single-line widget containers:
  // :::figure <id> | <caption optional>
  // :::demo <id> | <title optional>
  // :::codewalk <filename.java>
  // :::code <filename.java>
  // :::check <quizId>:<questionId>
  // :::quiz <quizId>
  const widgetMount = (name: string, renderer: (arg: string) => string) => {
    md.use(container, name, {
      validate(params: string) {
        return params.trim().startsWith(name);
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      render(tokens: any[], idx: number) {
        if (tokens[idx].nesting === 1) {
          const arg = tokens[idx].info.trim().slice(name.length).trim();
          return renderer(arg);
        }
        return '';
      },
    });
  };

  widgetMount('figure', (arg) => {
    const [id, caption] = arg.split('|').map((s) => s.trim());
    return `<div class="mount-figure" data-figure-id="${escapeHtml(id)}" data-caption="${escapeHtml(caption ?? '')}"></div>\n`;
  });

  widgetMount('demo', (arg) => {
    const [id, title] = arg.split('|').map((s) => s.trim());
    return `<div class="mount-demo" id="demo-anchor-${escapeHtml(id)}" data-demo-id="${escapeHtml(id)}" data-demo-title="${escapeHtml(title ?? '')}"></div>\n`;
  });

  widgetMount('codewalk', (arg) => {
    return `<div class="mount-codewalk" data-code-file="${escapeHtml(arg)}"></div>\n`;
  });

  widgetMount('code', (arg) => {
    return `<div class="mount-code" data-code-file="${escapeHtml(arg)}"></div>\n`;
  });

  widgetMount('check', (arg) => {
    const [quizId, questionId] = arg.split(':').map((s) => s.trim());
    return `<div class="mount-check" data-quiz-id="${escapeHtml(quizId)}" data-question-id="${escapeHtml(questionId ?? '')}"></div>\n`;
  });

  widgetMount('quiz', (arg) => {
    return `<div class="mount-quiz" data-quiz-id="${escapeHtml(arg)}"></div>\n`;
  });

  return md;
}

export function extractFrontmatter(rawMarkdown: string): {
  frontmatter: LessonFrontmatter;
  body: string;
} {
  const normalized = rawMarkdown.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    return {
      frontmatter: { id: 'unknown', title: 'Bài học', chapter: '', pdf: '', order: 0 },
      body: normalized,
    };
  }

  const parsed = parseYaml(match[1]) as Partial<LessonFrontmatter>;
  return {
    frontmatter: {
      id: parsed.id ?? 'unknown',
      title: parsed.title ?? 'Bài học',
      chapter: parsed.chapter ?? '',
      pdf: parsed.pdf ?? '',
      order: typeof parsed.order === 'number' ? parsed.order : 0,
    },
    body: match[2],
  };
}

export function parseLessonMarkdown(rawMarkdown: string): RenderedLessonContent {
  const { frontmatter, body } = extractFrontmatter(rawMarkdown);
  const withGlossary = replaceGlossaryTokens(body);
  const toc: TocItem[] = [];
  const md = createMarkdownParser(toc);
  const html = md.render(withGlossary);
  return { frontmatter, html, toc };
}
