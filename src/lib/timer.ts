const timer = document.querySelector<HTMLElement>('[data-focus-timer]')!;
const modes = [...timer.querySelectorAll<HTMLButtonElement>('.modes button')];
const start = timer.querySelector<HTMLButtonElement>('#start')!;
const sound = timer.querySelector<HTMLButtonElement>('#sound')!;
const digits = timer.querySelector<HTMLElement>('.digits')!;
const [minutes, seconds] = digits.querySelectorAll('span');
const notice = timer.querySelector<HTMLElement>('.notice')!;
const key = 'difan.timer.v1';
const pageTitle = document.title;
let audio: AudioContext | undefined;
function restore() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (saved && modes.some(b => Number(b.dataset.min) === saved.duration) &&
        Number.isFinite(saved.remaining) && Number.isFinite(saved.deadline)) return saved;
  } catch { /* Session storage can be disabled. */ }
  return { duration: 25, remaining: 1500000, deadline: 0, chime: true };
}
let state = restore();

function save() {
  try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
}

function enableSound() {
  if (!state.chime || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume().catch(() => {});
  } catch { /* The countdown also works without audio output. */ }
}

function ring() {
  if (!state.chime || !audio || audio.state !== 'running') return;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  const t = audio.currentTime;
  tone.frequency.value = 660;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(.12, t + .02);
  gain.gain.exponentialRampToValueAtTime(.0001, t + 1.35);
  tone.connect(gain).connect(audio.destination);
  tone.start(t);
  tone.stop(t + 1.4);
}

let lastSecond = -1;
function draw(tick = false) {
  const remaining = state.deadline ? state.deadline - Date.now() : state.remaining;
  if (state.deadline && remaining <= 0) {
    state.deadline = state.remaining = 0;
    save();
    ring();
  }
  const total = Math.ceil(Math.max(0, remaining) / 1000);
  if (tick && lastSecond === total && state.deadline) return;
  lastSecond = total;
  const mm = String(Math.floor(total / 60)).padStart(2, '0');
  const ss = String(total % 60).padStart(2, '0');
  minutes.textContent = mm;
  seconds.textContent = ss;
  digits.setAttribute('aria-label', Number(mm) + ' minutes ' + Number(ss) + ' seconds');
  document.title = (state.deadline ? mm + ':' + ss + ' · ' : '') + pageTitle;
  start.classList.toggle('running', !!state.deadline);
  start.querySelector('span')!.textContent = state.deadline ? 'Pause' : !total ? 'Again'
    : state.remaining < state.duration * 60000 ? 'Resume' : 'Start';
  sound.setAttribute('aria-pressed', String(state.chime));
  modes.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.min) === state.duration)));
  const message = total ? '' : state.duration === 25 ? 'Time to stretch!' : 'Break complete.';
  if (notice.textContent !== message) notice.textContent = message;
}

function reset(duration: number) {
  state = { ...state, duration, remaining: duration * 60000, deadline: 0 };
  notice.textContent = '';
  save();
  draw();
}
modes.forEach(b => b.addEventListener('click', () => {
  if (Number(b.dataset.min) !== state.duration) reset(Number(b.dataset.min));
}));
timer.querySelector('#reset')!.addEventListener('click', () => reset(state.duration));
start.addEventListener('click', () => {
  notice.textContent = '';
  if (state.deadline) {
    state.remaining = Math.max(0, state.deadline - Date.now());
    state.deadline = 0;
  } else {
    enableSound();
    state.remaining ||= state.duration * 60000;
    state.deadline = Date.now() + state.remaining;
  }
  save();
  draw();
});
sound.addEventListener('click', () => {
  state.chime = !state.chime;
  enableSound();
  save();
  draw();
});
// Read the clock on every tick so sleeping tabs don't lose time.
window.setInterval(() => { if (state.deadline) draw(true); }, 250);
window.addEventListener('pageshow', event => {
  if (event.persisted) state = restore();
  draw();
});
if (state.deadline && state.chime) {
  enableSound();
  document.addEventListener('click', enableSound, {once: true});
}
draw();
export {};
