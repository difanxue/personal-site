import { sitePath } from './paths';
type Result = { group: string; title: string; url: string; body: string; tags?: string[]; lang?: string };
const dialog = document.querySelector<HTMLDialogElement>('#search')!;
const openButton = document.querySelector<HTMLButtonElement>('#open-search')!;
const field = dialog.querySelector<HTMLInputElement>('#query')!;
const matches = dialog.querySelector<HTMLElement>('#matches')!;
const filters = [...dialog.querySelectorAll<HTMLButtonElement>('.search-filters button')];
const searchStatus = dialog.querySelector('.search-status span')!;
const message = dialog.querySelector<HTMLElement>('#search-message')!;
const retry = message.querySelector('button')!;
let index: Result[] | undefined;
let group = 'All';
let active = -1;
let loading = false;

function select(i: number, scroll = false) {
  const option = matches.children[i];
  if (!option) return;
  matches.children[active]?.setAttribute('aria-selected', 'false');
  active = i;
  option.setAttribute('aria-selected', 'true');
  field.setAttribute('aria-activedescendant', option.id);
  if (scroll) option.scrollIntoView({ block: 'nearest' });
}

function reset() {
  field.removeAttribute('aria-activedescendant');
  matches.replaceChildren();
  active = -1;
  message.hidden = true;
}

function notice(text: string, action?: string) {
  reset();
  message.hidden = false;
  message.querySelector('strong')!.textContent = searchStatus.textContent = text;
  retry.hidden = !action;
  retry.textContent = action || '';
}

// Match every term, favoring titles and tags over incidental mentions in the text.
function score(item: Result, terms: string[]) {
  const title = item.title.toLowerCase();
  const tags = item.tags?.join(' ').toLowerCase();
  const body = item.body.toLowerCase();
  let points = 0;
  for (const term of terms) {
    if (title.includes(term)) points += title === term ? 20 : 10;
    else if (tags?.includes(term.replace(/^#/, ''))) points += 6;
    else if (body.includes(term) || item.group.toLowerCase().includes(term)) points++;
    else return -1;
  }
  return points;
}

function highlighted(tag: string, text: string, pattern?: RegExp) {
  const element = document.createElement(tag);
  if (!pattern) element.textContent = text;
  else text.split(pattern).forEach((part, i) => {
    if (i % 2 === 0) element.append(part);
    else {
      const mark = document.createElement('mark');
      mark.textContent = part;
      element.append(mark);
    }
  });
  return element;
}

function render() {
  if (!index) return;
  reset();
  const terms = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const escaped = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = terms.length ? new RegExp('(' + escaped.join('|') + ')', 'gi') : undefined;
  const results = index.filter(item => group === 'All' || item.group === group)
    .map(item => ({ item, rank: score(item, terms) }))
    .filter(result => result.rank >= 0)
    .sort((a, b) => b.rank - a.rank);
  if (!results.length) {
    notice('No matches found', group === 'All' ? 'Clear search' : 'Search all categories');
    return;
  }
  searchStatus.textContent = results.length + (results.length === 1 ? ' result' : ' results');
  const fragment = document.createDocumentFragment();
  results.forEach(({ item }, i) => {
    const link = document.createElement('a');
    link.href = item.url;
    link.tabIndex = -1;
    link.id = 'match-' + i;
    link.dataset.group = item.group;
    link.setAttribute('role', 'option');
    link.setAttribute('aria-selected', 'false');
    const symbol = document.createElement('span');
    symbol.className = 'symbol';
    const template = filters.find(btn => btn.textContent === item.group)!.querySelector('template')!;
    symbol.append(template.content.cloneNode(true));
    const snippet = document.createElement('span');
    snippet.className = 'snippet';
    snippet.lang = item.lang || 'en';
    const tagMatch = item.tags?.some(tag => terms.some(t => tag.toLowerCase().includes(t.replace(/^#/, ''))));
    const body = (tagMatch ? item.tags!.map(t => '#' + t).join(' ') + ' · ' : '') + item.body;
    const offset = pattern ? body.search(pattern) : -1;
    const start = offset > 28 ? Math.max(0, body.lastIndexOf(' ', offset - 14) + 1, offset - 23) : 0;
    snippet.append(highlighted('strong', item.title, pattern),
      highlighted('small', (start ? '…' : '') + body.slice(start, start + 145), pattern));
    const kind = document.createElement('span');
    kind.textContent = item.group;
    kind.className = 'kind';
    link.append(symbol, snippet, kind);
    link.onpointermove = () => { if (active !== i) select(i); };
    link.onclick = () => dialog.close();
    fragment.append(link);
  });
  matches.append(fragment);
  matches.scrollTop = 0;
  select(0);
}

async function load() {
  if (index) return render();
  if (loading) return;
  loading = true;
  notice('Loading…');
  try {
    const response = await fetch(sitePath('/search.json'));
    if (!response.ok) throw Error();
    index = await response.json();
  } catch {
    notice('Search is unavailable', 'Try again');
  } finally {
    loading = false;
  }
  render();
}

function filter(button: HTMLButtonElement) {
  group = button.textContent!;
  filters.forEach(btn => btn.setAttribute('aria-pressed', String(button === btn)));
  field.focus();
  render();
}
filters.forEach(btn => btn.onclick = () => filter(btn));
retry.onclick = () => {
  if (group === 'All') field.value = '';
  filter(filters[0]);
  if (!index) load();
};
field.oninput = render;
field.onkeydown = event => {
  if (event.isComposing || !matches.childElementCount) return;
  if (event.key === 'Enter') {
    event.preventDefault();
    (matches.children[active] as HTMLAnchorElement)?.click();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const count = matches.childElementCount;
    select((active + (event.key === 'ArrowDown' ? 1 : -1) + count) % count, true);
  }
};

function fitKeyboard() {
  dialog.style.setProperty('--keyboard-room', (window.visualViewport?.height ?? innerHeight) - innerHeight * .05 + 'px');
}
window.visualViewport?.addEventListener('resize', fitKeyboard);
function openSearch() {
  field.value = '';
  dialog.showModal();
  fitKeyboard();
  filter(filters[0]);
  if (!index) load();
}
openButton.onclick = openSearch;
dialog.querySelector<HTMLButtonElement>('#dismiss')!.onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
document.addEventListener('keydown', event => {
  if (!event.isComposing && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!event.repeat) dialog.open ? dialog.close() : openSearch();
  }
});
if (!/Mac|iPhone|iPad/.test(navigator.platform)) openButton.querySelector('kbd')!.textContent = 'Ctrl K';
