import { ALL_LESSONS } from '../../content/curriculum';
import { GLOSSARY } from '../../content/glossary';

export interface SearchResult {
  kind: 'lesson' | 'glossary';
  title: string;
  subtitle: string;
  route: string;
  available: boolean;
  score: number;
}

/** Remove Vietnamese diacritics so "ngan xep" matches "ngăn xếp". */
export function foldVietnamese(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchSite(query: string, limit = 10): SearchResult[] {
  const q = foldVietnamese(query);
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const lesson of ALL_LESSONS) {
    const titleFold = foldVietnamese(`${lesson.number} ${lesson.title}`);
    const subFold = foldVietnamese(lesson.subtitle);
    let score = 0;
    if (titleFold.includes(q)) score += lesson.available ? 10 : 4;
    else if (subFold.includes(q)) score += lesson.available ? 6 : 2;

    if (score > 0) {
      results.push({
        kind: 'lesson',
        title: `${lesson.number} ${lesson.title}`,
        subtitle: lesson.available ? lesson.subtitle : `${lesson.subtitle} (Sắp ra mắt)`,
        route: lesson.available ? `#/bai/${lesson.id}` : '#/tien-do',
        available: lesson.available,
        score,
      });
    }
  }

  for (const term of GLOSSARY) {
    const enFold = foldVietnamese(term.en);
    const viFold = foldVietnamese(term.vi);
    const defFold = foldVietnamese(term.shortDef);
    let score = 0;
    if (enFold.includes(q) || viFold.includes(q)) score += 8;
    else if (defFold.includes(q)) score += 3;

    if (score > 0) {
      results.push({
        kind: 'glossary',
        title: `${term.vi} (${term.en})`,
        subtitle: term.shortDef,
        route: `#/tu-dien?q=${encodeURIComponent(term.en)}`,
        available: true,
        score,
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}
