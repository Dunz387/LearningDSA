export type Route =
  | { name: 'home' }
  | { name: 'lesson'; lessonId: string }
  | { name: 'glossary'; query?: string }
  | { name: 'big-o' }
  | { name: 'progress' };

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#/, '');
  const [pathPart, queryPart] = cleaned.split('?');
  const path = pathPart || '/';

  if (path === '/' || path === '') {
    return { name: 'home' };
  }
  if (path.startsWith('/bai/')) {
    const lessonId = decodeURIComponent(path.slice('/bai/'.length));
    return { name: 'lesson', lessonId };
  }
  if (path === '/tu-dien') {
    const params = new URLSearchParams(queryPart || '');
    return { name: 'glossary', query: params.get('q') ?? undefined };
  }
  if (path === '/big-o') {
    return { name: 'big-o' };
  }
  if (path === '/tien-do') {
    return { name: 'progress' };
  }
  return { name: 'home' };
}

export function navigate(hash: string): void {
  window.location.hash = hash.startsWith('#') ? hash : `#${hash}`;
}
