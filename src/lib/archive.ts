import { savedPaths } from './bookmarks';

function initArchive() {
  const root = document.querySelector<HTMLElement>('.collection')!;
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const buttons = (selector: string) => [...root.querySelectorAll<HTMLButtonElement>(selector)];
  const types = buttons('[data-kind]');
  const topics = buttons('[data-topic]');
  const saved = find('#only-saved');
  const summary = find('#filter-summary');
  const empty = find('#no-entries');
  const month = find<HTMLSelectElement>('#month');
  const older = find<HTMLButtonElement>('#older');
  const newer = find<HTMLButtonElement>('#newer');
  const days = find('#days');
  const dateToggle = find('#show-filters');
  const filters = find('#date-topics');
  const compact = matchMedia('(max-width:850px)');
  const groups = [...root.querySelectorAll<HTMLElement>('.archive-month')];
  const entries = [...root.querySelectorAll<HTMLElement>('.archive-entry')].map(row => ({
    row, day: row.dataset.date!, kind: row.dataset.type!,
    path: row.querySelector('a')!.getAttribute('href')!,
    tags: JSON.parse(row.dataset.tags!) as string[],
  }));
  const dateLabel = (value: string) => new Date(value.length === 7 ? value + '-01' : value)
    .toLocaleDateString('en-US', {year:'numeric', month:'long', day:value.length === 7 ? undefined : 'numeric', timeZone:'UTC'});

  function setFiltersOpen(open: boolean) {
    filters.hidden = !open;
    dateToggle.setAttribute('aria-expanded', String(open));
  }
  function change(patch: Record<string,string>) {
    const url = new URL(location.href);
    for (const [name,value] of Object.entries(patch)) {
      if (value) url.searchParams.set(name,value);
      else url.searchParams.delete(name);
    }
    if (url.href !== location.href) history.pushState(null, '', url);
    render();
  }

  function chooseFilter(patch: Record<string,string>) {
    change(patch);
    if (compact.matches) {
      setFiltersOpen(false);
      dateToggle.focus();
      dateToggle.scrollIntoView({block:'nearest'});
    }
  }

  function calendar(date: string, available: Map<string,number>) {
    month.value = date.slice(0,7) || entries.find(entry => available.has(entry.day))?.day.slice(0,7) || month.options[0].value;
    older.disabled = month.selectedIndex === month.length - 1;
    newer.disabled = month.selectedIndex === 0;
    const start = new Date(month.value + '-01');
    const count = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth()+1, 0)).getUTCDate();
    const focused = document.activeElement;
    const activeDate = focused instanceof HTMLElement && days.contains(focused) ? focused.dataset.day : '';
    const fragment = document.createDocumentFragment();
    for (let n = 1; n <= count; n++) {
      const day = month.value + '-' + String(n).padStart(2, '0');
      const hits = available.get(day);
      const cell = document.createElement(hits ? 'button' : 'span');
      cell.textContent = String(n);
      if (n === 1) cell.style.gridColumnStart = String(start.getUTCDay() + 1);
      if (hits) {
        cell.dataset.day = day;
        cell.setAttribute('aria-pressed', String(date === day));
        cell.title = dateLabel(day) + ' · ' + hits + (hits === 1 ? ' entry' : ' entries');
        cell.setAttribute('aria-label', cell.title);
        cell.onclick = () => chooseFilter({date: date === day ? '' : day});
      }
      fragment.append(cell);
    }
    days.replaceChildren(fragment);
    if (activeDate) days.querySelector<HTMLButtonElement>('[data-day="' + activeDate + '"]')?.focus({preventScroll:true});
    const whole = find('#whole-month');
    whole.textContent = date === month.value ? 'Show all dates' : 'View ' + month.selectedOptions[0].text;
    whole.onclick = () => chooseFilter({date:date === month.value ? '' : month.value});
  }

  function render() {
    const query = new URLSearchParams(location.search);
    const kind = types.find(b => b.dataset.kind === query.get('type'))?.dataset.kind || '';
    const tag = topics.find(b => b.dataset.topic === query.get('tag'))?.dataset.topic || '';
    const requested = query.get('date') || '';
    const date = entries.some(e => e.day === requested || e.day.slice(0,7) === requested) ? requested : '';
    const onlySaved = query.get('saved') === '1';
    const bookmarks = savedPaths();
    const available = new Map<string,number>();
    const totals = new Map<string,number>();
    let count = 0;
    let savedCount = 0;
    for (const {row, path, day, kind: type, tags} of entries) {
      if (bookmarks.has(path)) savedCount++;
      const inScope = (!tag || tags.includes(tag)) && (!onlySaved || bookmarks.has(path));
      if (inScope && day.startsWith(date)) {
        totals.set(type, (totals.get(type) || 0) + 1);
        totals.set('', (totals.get('') || 0) + 1);
      }
      const match = inScope && (!kind || type === kind);
      if (match) available.set(day, (available.get(day) || 0) + 1);
      row.hidden = !match || !day.startsWith(date);
      if (!row.hidden) count++;
    }
    for (const group of groups) group.hidden = !group.querySelector('.archive-entry:not([hidden])');
    for (const b of types) {
      b.setAttribute('aria-pressed', String(kind === b.dataset.kind));
      b.querySelector('span')!.textContent = String(totals.get(b.dataset.kind!) || 0);
    }
    for (const b of topics) b.setAttribute('aria-pressed', String(tag === b.dataset.topic));
    saved.setAttribute('aria-pressed', String(onlySaved));
    saved.querySelector('span')!.textContent = String(savedCount);
    find('#saved-note').hidden = !onlySaved;
    summary.hidden = !(date || kind || tag || onlySaved);
    summary.querySelector('span')!.textContent = [
      count + (count === 1 ? ' entry' : ' entries'), tag && '#' + tag, date && dateLabel(date),
    ].filter(Boolean).join(' · ');
    empty.hidden = count > 0;
    const noBookmarks = onlySaved && !savedCount;
    empty.querySelector('h2')!.textContent = noBookmarks ? 'No bookmarks yet' : 'No matches';
    empty.querySelector('p')!.textContent = noBookmarks
      ? 'Tap a bookmark next to any entry to save it here.' : 'Try another date, tag or category.';
    calendar(date, available);
  }

  function clear() {
    change({date:'', tag:'', type:'', saved:''});
    types[0].focus({preventScroll:true});
  }
  for (const b of types) b.onclick = () => change({type:b.dataset.kind!});
  for (const b of topics) b.onclick = () => {
    chooseFilter({tag:b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.topic!});
  };
  month.onchange = () => change({date:month.value});
  older.onclick = () => change({date:month.options[month.selectedIndex + 1].value});
  newer.onclick = () => change({date:month.options[month.selectedIndex - 1].value});
  saved.onclick = () => change({saved:saved.getAttribute('aria-pressed') === 'true' ? '' : '1'});
  find('#bookmark-message a').onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    find('#bookmark-message').hidden = true;
    change({date:'', tag:'', type:'', saved:'1'});
    if (compact.matches) setFiltersOpen(false);
    saved.focus();
    saved.scrollIntoView({block:'nearest'});
  };
  find('#filter-summary button').onclick = clear;
  find('#no-entries button').onclick = clear;
  dateToggle.onclick = () => setFiltersOpen(filters.hidden);
  compact.addEventListener('change', () => setFiltersOpen(!compact.matches));
  window.addEventListener('popstate', render);
  document.addEventListener('bookmarkschange',render);
  find('.archive-tools').hidden = false;
  setFiltersOpen(!compact.matches);
  render();
}
if (document.querySelector('.archive-tools')) initArchive();
