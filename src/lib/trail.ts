import { sitePath } from './paths';
type Point = { x: number; y: number };
type Note = Point & { title: string; body: string; photo?: string; created?: number };
const samples: Note[] = [
  { x: 69, y: 62, title: 'Pine Bend', body: 'A fallen tree makes a perfect bench here. Bring a book next time and stay until sunset.', photo: sitePath('/covers/trail.svg') },
  { x: 24, y: 45, title: 'Fern Grove', body: 'The path turns soft underfoot. I stopped here to listen to the wind in the branches.' },
  { x: 75, y: 29, title: 'Sunset Ridge', body: 'One last turn and the whole lake comes into view. From here the creek looks like a piece of blue thread.' },
];
const key = 'difan.trail.v1';
const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const view = get('view');
const pins = get('pins');
const map = get('place');
const cursor = get('cursor');
const result = get('result');
const form = document.querySelector<HTMLFormElement>('.journal form')!;
const remove = get('remove');
let notes: Note[] = [];
let current = 0;
let point: Point;
let busy = false;
try {
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(saved)) notes = saved.filter(note =>
    note && typeof note.title === 'string' && typeof note.body === 'string' &&
    Number.isFinite(note.x) && Number.isFinite(note.y) &&
    (!note.photo || (typeof note.photo === 'string' && note.photo.startsWith('data:image/jpeg;base64,')))
  );
} catch { result.textContent = 'Could not load local notes. You can still explore the sample pins.'; }

function position(el: HTMLElement, {x,y}: Point) {
  el.style.left = x + '%';
  el.style.top = y + '%';
}
function show(index: number) {
  const all = [...notes, ...samples];
  current = (index + all.length) % all.length;
  const note = all[current];
  view.hidden = false;
  cursor.hidden = form.hidden = true;
  get('title').textContent = note.title;
  get('body').textContent = note.body;
  get('count').textContent = (current + 1) + ' / ' + all.length;
  get('stamp').textContent = note.created
    ? new Date(note.created).toLocaleDateString('en-US', { dateStyle: 'medium' }) + ' · Saved locally'
    : 'Sample note';
  const photo = get<HTMLImageElement>('photo');
  photo.hidden = !note.photo;
  if (note.photo) photo.src = note.photo;
  else photo.removeAttribute('src');
  remove.hidden = current >= notes.length;
  remove.textContent = 'Delete';
  pins.replaceChildren(...all.map((item, i) => {
    const pin = document.createElement('button');
    pin.title = item.title;
    pin.setAttribute('aria-label', item.title);
    pin.setAttribute('aria-pressed', String(current === i));
    position(pin, item);
    pin.onclick = () => {
      if (form.hidden) {
        show(i);
        pins.children[i].scrollIntoView({block:'nearest'});
        (pins.children[i] as HTMLElement).focus({preventScroll:true});
      } else move(item.x, item.y);
    };
    return pin;
  }));
}
function move(x: number, y: number) {
  if (busy) return;
  if (form.hidden) {
    form.reset();
    form.hidden = cursor.hidden = false;
    view.hidden = true;
    pins.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
  }
  result.textContent = '';
  const bounds = map.getBoundingClientRect();
  const margin = 1800 / bounds.width;
  point = { x: Math.min(100-margin, Math.max(margin, x)), y: Math.min(96,Math.max(3400/bounds.height, y)) };
  position(cursor, point);
}

get('next').onclick = () => show(current + 1);
get('prev').onclick = () => show(current - 1);
get('add').onclick = () => { move(50, 50); map.focus(); };
get('cancel').onclick = () => { result.textContent = ''; show(current); get('add').focus(); };
map.onclick = e => {
  if (!e.detail) { if (form.hidden) move(50,50); return; }
  const box = map.getBoundingClientRect();
  move((e.clientX - box.left) * 100 / box.width, (e.clientY - box.top) * 100 / box.height);
};
map.onkeydown = e => {
  const delta: Record<string,number[]> = {ArrowUp:[0,-2], ArrowDown:[0,2], ArrowLeft:[-2,0], ArrowRight:[2,0]};
  if (!delta[e.key]) return;
  e.preventDefault();
  const origin = form.hidden ? {x:50, y:50} : point;
  move(origin.x + delta[e.key][0], origin.y + delta[e.key][1]);
};

async function thumbnail(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', .8);
}
function persist(next: Note[]) {
  try {
    if (JSON.stringify(notes) !== (localStorage.getItem(key) || '[]')) {
      result.textContent = 'Notes changed in another tab. Copy any unsaved text and refresh before saving.';
      return false;
    }
    localStorage.setItem(key, JSON.stringify(next));
    notes = next;
    result.textContent = '';
    show(0);
    return true;
  } catch {
    result.textContent = 'Could not save changes. Check browser storage or try without a photo.';
    return false;
  }
}
form.onsubmit = async e => {
  e.preventDefault();
  if (busy) return;
  const fields = new FormData(form);
  const title = String(fields.get('place')).trim();
  const body = String(fields.get('body')).trim();
  if (!title || !body) {
    result.textContent = 'Please fill in the place and note.';
    return;
  }
  busy = true;
  const inputs = form.querySelectorAll('input, textarea, button');
  inputs.forEach(el => el.setAttribute('disabled', ''));
  try {
    const file = fields.get('photo') as File;
    const photo = file.size ? await thumbnail(file) : undefined;
    if (persist([{...point, title, body, photo, created: Date.now()}, ...notes])) form.reset();
  } catch { result.textContent = 'Could not read that photo. Try a JPG, PNG or WebP file.'; }
  finally {
    busy = false;
    inputs.forEach(el => el.removeAttribute('disabled'));
  }
};
remove.onclick = () => {
  if (current >= notes.length) return;
  if (remove.textContent === 'Delete') { remove.textContent = 'Confirm delete'; return; }
  persist(notes.filter((_,i) => i !== current));
};
show(0);
export {};
