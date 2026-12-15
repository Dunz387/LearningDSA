import { CURRICULUM, LessonMeta } from '../../content/curriculum';
import { brandMarkSvg, icon } from '../components/icons';
import { getProgressSummary, isLessonCompleted } from '../services/progress';
import { searchSite } from '../services/search';
import { getStoredTheme, toggleTheme } from '../services/theme';
import { Route } from '../router';

export interface TocItem {
  id: string;
  text: string;
}

export interface ShellMount {
  mainEl: HTMLElement;
  tocListEl: HTMLElement | null;
  updateSidebarActive: (route: Route) => void;
  refreshSidebarProgress: () => void;
  setTocItems: (items: TocItem[]) => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderShell(root: HTMLElement, showToc: boolean): ShellMount {
  const theme = getStoredTheme();
  const summary = getProgressSummary();

  root.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="topbar-left">
          <a class="brand" href="#/">
            <span class="brand-mark">${brandMarkSvg()}</span>
            <span>Học DSA Trực Quan</span>
          </a>
          <nav class="topbar-nav" aria-label="Điều hướng chính">
            <a class="topbar-nav-link" data-nav="home" href="#/">Trang chủ</a>
            <span class="topbar-divider" aria-hidden="true"></span>
            <a class="topbar-nav-link" data-nav="ch1" href="#/bai/1-1-stack-queue">CTDL</a>
            <a class="topbar-nav-link" data-nav="ch2" href="#/bai/2-1-elementary-sorts">Sắp xếp</a>
            <a class="topbar-nav-link" data-nav="ch3" href="#/bai/3-1-symbol-tables">Cây &amp; Băm</a>
            <a class="topbar-nav-link" data-nav="ch4" href="#/bai/4-1-undirected-graphs">Đồ thị</a>
            <span class="topbar-divider" aria-hidden="true"></span>
            <a class="topbar-nav-link" data-nav="big-o" href="#/big-o">Big-O</a>
            <a class="topbar-nav-link" data-nav="glossary" href="#/tu-dien">Từ điển</a>
            <a class="topbar-nav-link" data-nav="progress" href="#/tien-do">Tiến độ</a>
          </nav>
        </div>
        <div class="topbar-right">
          <div class="search-box">
            <span class="search-icon">${icon('search', 15)}</span>
            <input
              id="site-search-input"
              class="search-input"
              type="search"
              placeholder="Tìm bài học hoặc thuật ngữ"
              aria-label="Tìm bài học hoặc thuật ngữ"
              autocomplete="off"
            />
            <span class="search-kbd">/</span>
            <div id="site-search-dropdown" class="search-dropdown" hidden></div>
          </div>
          <a id="topbar-progress-chip" class="topbar-progress-chip" href="#/tien-do" title="Tiến độ khóa học">
            ${icon('check', 13)}
            <span id="topbar-progress-text">${summary.done}/${summary.total}</span>
          </a>
          <button id="theme-toggle-btn" class="theme-btn" type="button" aria-label="Đổi giao diện sáng tối">
            ${theme === 'dark' ? `${icon('sun', 15)}<span>Sáng</span>` : `${icon('moon', 15)}<span>Tối</span>`}
          </button>
        </div>
      </header>

      <div class="workspace-body ${showToc ? 'with-toc' : ''}">
        <aside class="sidebar" aria-label="Danh sách bài học">
          <div class="sidebar-progress-card" id="sidebar-progress-card">
            <div class="sidebar-progress-label">
              <span>Tiến độ khóa học</span>
              <span id="sidebar-progress-text">${summary.done}/${summary.total} bài (${summary.percent}%)</span>
            </div>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" id="sidebar-progress-fill" style="transform: scaleX(${(summary.percent / 100).toFixed(4)})"></div>
            </div>
          </div>
          <div id="sidebar-chapters"></div>
        </aside>

        <main class="main-content" id="main-content"></main>

        ${
          showToc
            ? `<aside class="toc-panel" aria-label="Trong bài này">
                <div>
                  <h2 class="toc-title">Trong bài này</h2>
                  <ul class="toc-list" id="toc-list"></ul>
                </div>
                <div class="toc-shortcuts" id="toc-shortcuts"></div>
              </aside>`
            : ''
        }
      </div>
    </div>
  `;

  const tocShortcutsEl = root.querySelector<HTMLElement>('#toc-shortcuts');
  const sidebarChaptersEl = root.querySelector<HTMLElement>('#sidebar-chapters')!;
  const renderSidebarLinks = (activeLessonId?: string) => {
    sidebarChaptersEl.innerHTML = CURRICULUM.map((chapter) => {
      let chapterDone = 0;
      const linksHtml = chapter.lessons
        .map((lesson: LessonMeta) => {
          const isActive = lesson.id === activeLessonId;
          const done = isLessonCompleted(lesson.id);
          if (done) chapterDone++;
          if (!lesson.available) {
            return `
              <span class="sidebar-lesson-link upcoming" title="Nội dung đang được cập nhật">
                <span class="sidebar-lesson-main">
                  <span class="lesson-num">${escapeHtml(lesson.number)}</span>
                  <span class="lesson-link-title">${escapeHtml(lesson.title)}</span>
                </span>
                <span class="lesson-badge-soon">Sắp ra mắt</span>
              </span>
            `;
          }
          return `
            <a class="sidebar-lesson-link ${isActive ? 'active' : ''}" href="#/bai/${lesson.id}" data-lesson-id="${lesson.id}">
              <span class="sidebar-lesson-main">
                <span class="lesson-num">${escapeHtml(lesson.number)}</span>
                <span class="lesson-link-title">${escapeHtml(lesson.title)}</span>
              </span>
              ${done ? `<span class="lesson-badge-done" title="Đã hoàn thành">${icon('check', 14)}</span>` : ''}
            </a>
          `;
        })
        .join('');

      return `
        <div class="sidebar-chapter">
          <div class="sidebar-chapter-title">
            <span>${escapeHtml(chapter.number)}: ${escapeHtml(chapter.title)}</span>
            <span class="sidebar-chapter-count">${chapterDone}/${chapter.lessons.length}</span>
          </div>
          ${linksHtml}
        </div>
      `;
    }).join('');
  };

  const mainEl = root.querySelector<HTMLElement>('#main-content')!;
  const tocListEl = root.querySelector<HTMLElement>('#toc-list');

  // Wire theme toggle
  const themeBtn = root.querySelector<HTMLButtonElement>('#theme-toggle-btn')!;
  themeBtn.addEventListener('click', () => {
    const next = toggleTheme();
    themeBtn.innerHTML = next === 'dark' ? `${icon('sun', 15)}<span>Sáng</span>` : `${icon('moon', 15)}<span>Tối</span>`;
  });

  // Wire search box + `/` shortcut
  const searchInput = root.querySelector<HTMLInputElement>('#site-search-input')!;
  const searchDropdown = root.querySelector<HTMLElement>('#site-search-dropdown')!;

  const updateSearchResults = () => {
    const val = searchInput.value.trim();
    if (!val) {
      searchDropdown.hidden = true;
      searchDropdown.innerHTML = '';
      return;
    }
    const results = searchSite(val, 8);
    if (results.length === 0) {
      searchDropdown.innerHTML = `<div class="search-empty">Không tìm thấy kết quả cho "${escapeHtml(val)}"</div>`;
    } else {
      searchDropdown.innerHTML = results
        .map(
          (r) => `
          <a class="search-result-item" href="${r.route}">
            <div class="search-result-title">
              <span>${escapeHtml(r.title)}</span>
              <span class="search-result-type">${r.kind === 'lesson' ? 'Bài học' : 'Thuật ngữ'}</span>
            </div>
            <div class="search-result-sub">${escapeHtml(r.subtitle)}</div>
          </a>
        `
        )
        .join('');
    }
    searchDropdown.hidden = false;
  };

  searchInput.addEventListener('input', updateSearchResults);
  searchInput.addEventListener('focus', updateSearchResults);

  searchDropdown.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest('a');
    if (link) {
      searchDropdown.hidden = true;
      searchInput.blur();
    }
  });

  document.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('.search-box')) {
      searchDropdown.hidden = true;
    }
  });

  const handleGlobalSlash = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    const isTyping =
      target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
    if (e.key === '/' && !isTyping) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchDropdown.hidden = true;
      searchInput.blur();
    }
  };
  window.addEventListener('keydown', handleGlobalSlash);

  const updateSidebarActive = (route: Route) => {
    const activeLessonId = route.name === 'lesson' ? route.lessonId : undefined;
    renderSidebarLinks(activeLessonId);

    root.querySelectorAll<HTMLAnchorElement>('.topbar-nav-link').forEach((link) => {
      const nav = link.dataset.nav;
      let active = false;
      if (route.name === 'home' && nav === 'home') active = true;
      else if (route.name === 'glossary' && nav === 'glossary') active = true;
      else if (route.name === 'big-o' && nav === 'big-o') active = true;
      else if (route.name === 'progress' && nav === 'progress') active = true;
      else if (route.name === 'lesson') {
        if (nav === 'ch1' && route.lessonId.startsWith('1-')) active = true;
        else if (nav === 'ch2' && route.lessonId.startsWith('2-')) active = true;
        else if (nav === 'ch3' && route.lessonId.startsWith('3-')) active = true;
        else if (nav === 'ch4' && route.lessonId.startsWith('4-')) active = true;
      }
      link.classList.toggle('active', active);
    });
  };

  const refreshSidebarProgress = () => {
    const next = getProgressSummary();
    const txt = root.querySelector('#sidebar-progress-text');
    const topTxt = root.querySelector('#topbar-progress-text');
    const fill = root.querySelector<HTMLElement>('#sidebar-progress-fill');
    if (txt) txt.textContent = `${next.done}/${next.total} bài (${next.percent}%)`;
    if (topTxt) topTxt.textContent = `${next.done}/${next.total}`;
    if (fill) fill.style.transform = `scaleX(${(next.percent / 100).toFixed(4)})`;
  };

  const setTocItems = (items: TocItem[]) => {
    if (!tocListEl) return;
    tocListEl.innerHTML = items
      .map(
        (item) =>
          `<li><a class="toc-link" href="#${escapeHtml(item.id)}" data-toc-target="${escapeHtml(item.id)}">${escapeHtml(item.text)}</a></li>`
      )
      .join('');

    tocListEl.querySelectorAll<HTMLAnchorElement>('.toc-link').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = a.dataset.tocTarget;
        if (!targetId) return;
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    if (tocShortcutsEl) {
      if (items.length === 0) {
        tocShortcutsEl.innerHTML = '';
        return;
      }
      tocShortcutsEl.innerHTML = `
        <div class="toc-shortcuts-title">Lối tắt trong bài</div>
        <button type="button" class="toc-shortcut-btn" data-jump="top">${icon('arrow-up', 14)}<span>Đầu bài</span></button>
        <button type="button" class="toc-shortcut-btn" data-jump="demo">${icon('play', 14)}<span>Mô phỏng trực quan</span></button>
        <button type="button" class="toc-shortcut-btn" data-jump="quiz">${icon('help-circle', 14)}<span>Trắc nghiệm &amp; Bài tập</span></button>
      `;
      tocShortcutsEl.querySelector('[data-jump="top"]')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      tocShortcutsEl.querySelector('[data-jump="demo"]')?.addEventListener('click', () => {
        mainEl.querySelector('.demo-panel, .mount-demo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      tocShortcutsEl.querySelector('[data-jump="quiz"]')?.addEventListener('click', () => {
        mainEl.querySelector('.mount-quiz, .quiz-box')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  renderSidebarLinks();

  return {
    mainEl,
    tocListEl,
    updateSidebarActive,
    refreshSidebarProgress,
    setTocItems,
  };
}
