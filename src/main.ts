import './styles/tokens.css';
import './styles/layout.css';
import './styles/lesson.css';
import './styles/viz.css';

import { renderShell, ShellMount } from './layout/shell';
import { renderBigOPage } from './pages/big-o';
import { renderGlossaryPage } from './pages/glossary';
import { renderHomePage } from './pages/home';
import { renderLessonPage } from './pages/lesson';
import { renderProgressPage } from './pages/progress';
import { parseHash } from './router';
import { applyTheme, getStoredTheme } from './services/theme';
import { clearDemoControllers } from './viz/player';

applyTheme(getStoredTheme());

const appRoot = document.getElementById('app')!;
let currentShowToc: boolean | null = null;
let shell: ShellMount;

function ensureShell(showToc: boolean): ShellMount {
  if (currentShowToc !== showToc || !shell) {
    shell = renderShell(appRoot, showToc);
    currentShowToc = showToc;
  }
  return shell;
}

function renderRoute(): void {
  clearDemoControllers();
  const route = parseHash(window.location.hash);
  const showToc = route.name === 'lesson';
  const activeShell = ensureShell(showToc);

  activeShell.updateSidebarActive(route);
  activeShell.refreshSidebarProgress();

  if (route.name === 'home') {
    renderHomePage(activeShell.mainEl);
  } else if (route.name === 'lesson') {
    renderLessonPage(route.lessonId, activeShell);
  } else if (route.name === 'glossary') {
    renderGlossaryPage(activeShell.mainEl, route.query ?? '');
  } else if (route.name === 'big-o') {
    renderBigOPage(activeShell.mainEl);
  } else if (route.name === 'progress') {
    renderProgressPage(activeShell);
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
