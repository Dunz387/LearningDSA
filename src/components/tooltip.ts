import { lookupGlossary } from '../../content/glossary';

let activePopover: HTMLElement | null = null;
let activeTrigger: HTMLElement | null = null;

function closePopover(): void {
  if (activePopover) {
    activePopover.remove();
    activePopover = null;
    activeTrigger = null;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function openPopoverFor(trigger: HTMLElement): void {
  const termKey = trigger.dataset.term ?? '';
  const entry = lookupGlossary(termKey);
  if (!entry) return;

  if (activeTrigger === trigger) {
    closePopover();
    return;
  }
  closePopover();

  const pop = document.createElement('div');
  pop.className = 'glossary-popover';
  pop.setAttribute('role', 'tooltip');
  pop.innerHTML = `
    <div class="glossary-popover-head">
      <span class="glossary-popover-en">${escapeHtml(entry.en)}</span>
      <span class="glossary-popover-vi">${escapeHtml(entry.vi)}</span>
    </div>
    <div>${escapeHtml(entry.shortDef)}</div>
  `;

  document.body.appendChild(pop);

  const rect = trigger.getBoundingClientRect();
  const popRect = pop.getBoundingClientRect();
  let left = rect.left;
  if (left + popRect.width > window.innerWidth - 16) {
    left = window.innerWidth - popRect.width - 16;
  }
  if (left < 12) left = 12;

  let top = rect.bottom + 8;
  if (top + popRect.height > window.innerHeight - 16) {
    top = rect.top - popRect.height - 8;
  }

  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;

  activePopover = pop;
  activeTrigger = trigger;
}

let listenersAttached = false;

export function attachGlossaryTooltips(container: HTMLElement): void {
  container.querySelectorAll<HTMLElement>('.glossary-term').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openPopoverFor(btn);
    });
  });

  if (!listenersAttached) {
    listenersAttached = true;
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (!target.closest('.glossary-popover') && !target.closest('.glossary-term')) {
        closePopover();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePopover();
    });
    window.addEventListener('scroll', () => {
      closePopover();
    }, true);
  }
}
