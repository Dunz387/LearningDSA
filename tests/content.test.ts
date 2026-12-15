import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, AVAILABLE_LESSONS } from '../content/curriculum';
import { lookupGlossary } from '../content/glossary';
import { getQuizPack } from '../content/quizzes';
import { getParsedJavaFile } from '../src/components/code-block';
import { getFigure } from '../src/figures';
import { parseLessonMarkdown } from '../src/markdown/parser';
import { DEMO_REGISTRY } from '../src/viz/registry';

const RAW_LESSONS = import.meta.glob('../content/lessons/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('Lesson markdown, directives, glossary, and curriculum integrity', () => {
  it('curriculum has all 18 lessons enabled and each has matching markdown', () => {
    expect(ALL_LESSONS.length).toBe(18);
    expect(AVAILABLE_LESSONS.length).toBe(18);
    expect(Object.keys(RAW_LESSONS).length).toBe(18);

    const parsedIds = new Set(Object.values(RAW_LESSONS).map((raw) => parseLessonMarkdown(raw).frontmatter.id));
    for (const lesson of AVAILABLE_LESSONS) {
      expect(parsedIds.has(lesson.id), `Missing markdown for lesson ${lesson.id}`).toBe(true);
      for (const demoId of lesson.demos) {
        expect(DEMO_REGISTRY[demoId], `Missing demo ${demoId} for lesson ${lesson.id}`).toBeDefined();
      }
    }
  });

  it('resolves every [[term]], :::figure, :::demo, :::codewalk, :::check, and :::quiz in all 18 lessons', () => {
    for (const [path, raw] of Object.entries(RAW_LESSONS)) {
      const termMatches = raw.matchAll(/\[\[([^\]]+)\]\]/g);
      for (const m of termMatches) {
        const key = m[1].split('|')[0].trim();
        expect(lookupGlossary(key), `Missing glossary key "${key}" in ${path}`).toBeDefined();
      }

      const rendered = parseLessonMarkdown(raw);
      expect(rendered.toc.length, `Too few H2 sections in ${path}`).toBeGreaterThanOrEqual(8);

      for (const m of rendered.html.matchAll(/data-figure-id="([^"]+)"/g)) {
        expect(getFigure(m[1]), `Missing figure "${m[1]}" in ${path}`).toBeDefined();
      }
      for (const m of rendered.html.matchAll(/data-demo-id="([^"]+)"/g)) {
        expect(DEMO_REGISTRY[m[1]], `Missing demo "${m[1]}" in ${path}`).toBeDefined();
      }
      for (const m of rendered.html.matchAll(/data-code-file="([^"]+)"/g)) {
        expect(getParsedJavaFile(m[1]), `Missing Java file "${m[1]}" in ${path}`).toBeDefined();
      }
      for (const m of rendered.html.matchAll(/data-quiz-id="([^"]+)"/g)) {
        expect(getQuizPack(m[1]), `Missing quiz pack "${m[1]}" in ${path}`).toBeDefined();
      }
    }
  });
});
