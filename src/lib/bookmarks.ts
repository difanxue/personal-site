const key = 'difan.bookmarks.v1';
export function savedPaths(): Set<string> {
  try {
    const paths = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(paths)) return new Set(paths.filter(p => typeof p === 'string'));
  } catch {}
  return new Set();
}

export function initBookmarks() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-bookmark]');
  const notice = document.querySelector<HTMLElement>('#bookmark-message')!;
  let timer: number;
  function feedback(message: string, showLink = false) {
    notice.querySelector('span')!.textContent = message;
    notice.querySelector('a')!.hidden = !showLink;
    notice.hidden = false;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (!notice.matches(':focus-within, :hover')) notice.hidden = true;
    }, 3400);
  }
  notice.onfocusout = notice.onmouseleave = () => {
    if (!notice.matches(':focus-within, :hover')) notice.hidden = true;
  };
  function refresh() {
    const saved = savedPaths();
    for (const button of buttons) {
      const pressed = saved.has(button.dataset.bookmark!);
      button.hidden = false;
      button.setAttribute('aria-pressed', String(pressed));
      button.title = pressed ? 'Remove from saved' : 'Save in this browser';
      const label = button.querySelector('span');
      if (label) label.textContent = pressed ? 'Saved' : 'Save';
    }
    document.dispatchEvent(new Event('bookmarkschange'));
  }
  for (const button of buttons) {
    button.onclick = () => {
      const path = button.dataset.bookmark!;
      const saved = savedPaths();
      const remove = saved.delete(path);
      if (!remove) saved.add(path);
      try {
        localStorage.setItem(key, JSON.stringify([...saved]));
      } catch {
        feedback('Unable to update bookmarks in this browser.');
        return;
      }
      refresh();
      feedback(remove ? 'Bookmark removed' : 'Saved in this browser', !remove);
    };
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === key) refresh(); });
  window.addEventListener('pageshow', refresh);
  refresh();
}
